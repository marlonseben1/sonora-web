# Sonora — Arquitetura do site (`sonora-web`)

> Este documento é o plano; o scaffold já existe e o resto entra por issue. Detalhes do dia a dia (regras do Biome, agents do Claude, fluxo de git) ficam no `CLAUDE.md` e no `.claude/` deste repo.

## 1. Stack

Cada pacote entra **no commit que o usa pela primeira vez**, não num scaffold com tudo.

| Necessidade | Pacote | Entra quando |
|---|---|---|
| Base | React + React DOM + TypeScript + Vite (`@vitejs/plugin-react`), **pnpm**, SPA sem SSR | Scaffold |
| Lint e formatação | **Biome** (com a regra de imports por camada) | Scaffold |
| Hooks de git | husky + lint-staged | Scaffold |
| Rotas | `react-router` | Primeira tela |
| UI | `@mui/material` + `@emotion/react` + `@emotion/styled`, **tema próprio** | Primeira tela |
| Estado de UI/domínio | Zustand | Primeira store (sessão) |
| Estado do servidor | TanStack Query (`createQuery` em `shared/queries`, sem `useMutation`; com parâmetro, cada valor tem o seu cache, e `queryKey(params)` dá a chave para as escritas atualizarem o cache com o que a API devolveu). Padrões: repete só falha de rede ou 5xx (até 2 vezes), não recarrega ao voltar à aba e falha na hora quando está offline (`networkMode: 'always'`), para a tela mostrar "Sem conexão". Exceção: o catálogo (busca e álbum) só repete falha de rede, porque a API já repete as chamadas ao MusicBrainz | Primeira chamada à API |
| HTTP | axios (interceptor + `shared/errors/normalize`) + tipos gerados do OpenAPI da API (`openapi-typescript`, pelo `pnpm api:tipos`) | Primeira chamada à API |
| Fontes | `@fontsource/space-grotesk` e `@fontsource-variable/inter` (servidas pelo site, sem Google Fonts) | Primeira tela |
| Formulários | React Hook Form + `rules` (sem zod/yup), com `createRule`/`composeRules` de `shared/rules` no `<tela>.rules.ts` | Onboarding / Editar perfil |
| Datas | dayjs (locale pt-br, ligado no `configurarDependencias`) | Perfis (escutas recentes), Diário e Registrar escuta |
| Toasts | `sonner` (via `Notify` em `shared/ui`) | Primeiro feedback de ação |
| PWA | `vite-plugin-pwa` (manifest + service worker) | Antes do primeiro teste no celular |
| Testes | Vitest (+ Testing Library quando houver componente com regra) | Primeiro `utils/` com regra |
| Ícones | `@mui/icons-material`, só os `*Rounded` | Moldura logada e perfis |
| SVG como componente | `vite-plugin-svgr` | Logo (`docs/brand/simbolo.svg`) |

Não entram: React Final Form, moment, Sentry e PostHog (por ora). `Loading`, `Dialogs`, `Notify` e os estados de tela são peças nossas em `shared/ui`.

## 2. Estrutura

```
sonora-web/
├── src/
│   ├── app/                     # rotas, layouts, providers, configurarDependencias.ts,
│   │                            #   carregamento após login, reset das stores
│   ├── containers/              # telas: entrar, entrarConcluido, onboarding, perfil, perfilPublico,
│   │                            #   adicionar, album, diario, diarioPublico, editarPerfil, conta, documento
│   ├── modules/
│   │   ├── entidades/
│   │   │   ├── sessao/          # token na memória, refresh com Web Locks, login, logout
│   │   │   ├── catalogo/        # AlbumApi, AlbumQuery, CapaAlbum, busca
│   │   │   └── usuario/         # minha conta, nome de usuário, top 4, exportar e excluir a conta
│   │   └── fluxos/
│   │       ├── escutas/         # registrar, editar, excluir, NotaEstrelas, diário
│   │       └── perfil/          # cabeçalho, estatísticas, perfil de outra pessoa
│   └── shared/                  # ui (loading, dialogs, notify, estados), lib (axios, queryClient),
│                                #   api (tipos gerados do OpenAPI), errors, hooks (useVoltar),
│                                #   queries, rules, utils
├── public/                      # ícones da PWA
├── Dockerfile                   # build em Node → nginx
├── deploy/nginx.conf
├── biome.json
├── CLAUDE.md
└── .claude/                     # agents, skills e context do Claude Code
```

Regras (detalhes no `.claude/context/estrutura-projeto.md`):
- **Imports só descem**: `app → containers → modules/fluxos → modules/entidades → shared`.
- Entre módulos, só pelo `index.ts` do módulo; dentro do módulo, imports relativos.
- Só named exports em `modules/` e `shared/`.
- Objetos PascalCase por módulo: `AlbumApi`, `AlbumQuery`, `EscutaStore`, `EscutaUtils`, `EscutaRules`.
- Código nasce no módulo que usa e só sobe para `shared/` quando um segundo módulo precisar.

## 3. PWA e celular

- `manifest.webmanifest`: nome, ícones 192/512 + maskable, `display: standalone`, `start_url: /`, cores do tema.
- Service worker (`vite-plugin-pwa`, Workbox): app shell em cache, capas com `CacheFirst` (limite de entradas; a URL vem sempre de `capaUrl`; as capas guardadas na API exigem login e o `CapaAlbum` as baixa com o token e mostra como `blob`), API com `NetworkOnly` no MVP.
- Aviso de nova versão: "Atualização disponível" com botão de recarregar, sem recarregar sozinho no meio de um registro.
- **iPhone**: não existe o prompt de instalar; a tela de entrada mostra como "Adicionar à Tela de Início" quando detecta Safari no iOS fora do modo standalone.
- Área segura (`env(safe-area-inset-*)`) na barra inferior.
- **Desktop**: o mesmo app, sem rotas separadas. A partir de `md` (900 px) o `LayoutLogado` troca a barra inferior pela lateral e as telas usam duas colunas; o modal de escuta vira `Dialog` centralizado. Layout em `docs/web-02-telas.md`, seção 4.

## 4. Docker do site

```dockerfile
FROM node:24-slim AS build
RUN corepack enable
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
ARG VITE_API_URL
RUN pnpm build

FROM nginxinc/nginx-unprivileged:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
```

`nginx.conf`: fallback de SPA (`try_files $uri /index.html`), `no-cache` em `index.html`, `sw.js` e manifest, `immutable` em `/assets/*`, headers de segurança e CSP.

