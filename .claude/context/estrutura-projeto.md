# Estrutura do projeto

O `src/` é organizado **por domínio**, com quatro pastas e uma regra: os imports só descem.
Plano completo em `docs/web-01-arquitetura.md`.

## As 4 pastas

```
src/
  app/          bootstrap: rotas, layouts, providers, configurarDependencias, carregamento após login, reset das stores
  containers/   telas: montam os componentes dos módulos
  modules/      tudo de um domínio: api, queries, store, regras, componentes, dialogs
    entidades/  dados base que os fluxos consomem
    fluxos/     processos do produto
  shared/       genérico, não conhece nenhum domínio
```

## A regra principal: os imports só descem

```
app/ → containers/ → modules/fluxos/ → modules/entidades/ → shared/
```

- **Entidades**: `sessao`, `catalogo`, `usuario`
- **Fluxos**: `escutas`, `perfil`
- **Containers**: `entrar`, `entrarConcluido`, `onboarding`, `perfil`, `perfilPublico`, `adicionar`, `album`,
  `diario`, `diarioPublico`, `editarPerfil`, `conta`, `documento`

`shared/` nunca importa de `modules/`. Uma entidade nunca importa um fluxo. Entre fluxos, só
**`perfil → escutas`** (o perfil mostra as estrelas e as notas das escutas, pelo `index.ts`);
`escutas` nunca importa `perfil`. Na dúvida se um
domínio é entidade ou fluxo: **se é consumido por vários fluxos e não depende de nenhum, é
entidade.**

## Onde coloco meu código?

| É… | Vai para |
|---|---|
| Uma tela, rota ou layout de página | `containers/` (layouts em `app/layouts`) |
| Estado só da tela (aba ativa, filtro aberto) | `containers/` |
| Constante ou enum | `<nome>.constants.ts` ao lado de quem usa, mesmo com um consumidor; de um domínio, que outras telas do domínio vão usar, no `<dominio>.constants.ts` do módulo |
| Tipo | `<nome>.types.ts` ao lado do dono, mesmo com um consumidor (menos o apelido local de um tipo da API) |
| Estilo (`sx`) de um componente | `<nome>.styles.ts` ao lado, objeto `<Nome>Styles` (`barraNavegacao.styles.ts`); o que depende de prop vira função; o `.tsx` não tem estilo solto |
| Função auxiliar pura (calcula, formata, sem estado) | `<nome>.utils.ts` ao lado de quem usa, mesmo com um consumidor (`capaAlbum.utils.ts` → `getCorDoMbid`) |
| Regras de formulário | `<nome>.rules.ts` com `createRule`/`composeRules` de `shared/rules` (objeto `<Nome>Rules`) |
| Lógica de um componente (estado, efeitos, refs, queries, chamadas, decisões) | hook próprio `use<Componente>.ts` ao lado dele, de container ou de módulo (`useOnboarding.ts`, `useCapaAlbum.ts`); o componente só monta a tela, nunca tem lógica |
| Chamada à API, query, store, regra | `modules/<nivel>/<dominio>/` |
| Texto de interface | `<nome>.static.ts` do container ou módulo que o mostra (`entrar.static.ts` → `EntrarTextos`) |
| Componente ou dialog de um domínio | `modules/<nivel>/<dominio>/componentes/` |
| Algo genérico usado por **dois ou mais** módulos | `shared/` (pasta pelo que faz: `ui/loading`, `errors`, `hooks`…) |
| Algo que conhece vários módulos (carregar dados após login, reset de stores) | `app/` |
| Na dúvida | No módulo que usa. Só sobe para `shared/` quando um segundo módulo precisar |

## Importando de outro módulo ou do shared

Cada módulo e cada pasta do `shared/` expõe o que é público pelo seu `index.ts`.

```ts
// ✅ pela API pública
import { CapaAlbum } from 'modules/entidades/catalogo';
import { Loading } from 'shared/ui/loading';

// ❌ arquivo interno
import { CapaAlbum } from 'modules/entidades/catalogo/componentes/capaAlbum/capaAlbum';
```

- Importe a partir de `src/`, sem prefixo (`modules/...`, `shared/...`, nunca `src/modules/...` nem `@/`).
- Dentro do próprio módulo, imports relativos; nunca importe o próprio `index.ts`.
- Só **named exports** (`export const X`), nunca `export default`.
- Precisou de uma direção nova entre módulos do mesmo nível ou apareceu um ciclo? Discuta com o
  agente `cto` e com o dono antes.

O Biome verifica a hierarquia (`noRestrictedImports` no `biome.json`) no `pnpm lint`, no
pre-commit e no CI: import que sobe de camada (sem prefixo ou relativo), com prefixo `src/` ou `@/`,
ou sem prefixo entrando num arquivo interno de outro módulo (`modules/<nivel>/<dominio>/...`). Não
verifica import relativo entrando no interior de outro módulo nem import do próprio `index.ts`:
isso fica para a revisão.

## Peças do `shared/` previstas (`docs/web-03-design-system.md`, seção 5)

| Peça | O que faz |
|---|---|
| `shared/ui/loading` | Pilha de bloqueios de tela com o disco girando: `Loading.while(promise)`, `Loading.show()` → `{ hide }` |
| `shared/ui/dialogs` | `Dialogs.confirm(...)` e `Dialogs.open(Componente, payload)`, dentro ou fora do React; `useVoltarFechaDialog` para o Voltar do celular fechar o dialog |
| `shared/ui/notify` | Toast (`sonner`): sucesso curto, erro com o texto do `normalize` |
| `shared/ui/emptyState` | `EmptyState`: vazio, sem conexão, erro, não encontrado (ícone na bola, título, texto, ações) |
| `shared/ui/avatar` | `AvatarInicial`: círculo com a inicial do nome (perfil e rodapé da barra lateral) |
| `shared/ui/tituloSecao` | `TituloSecao`: título de seção com uma contagem ou um link ao lado |
| `shared/ui/textoOculto` | `TextoOculto`: texto só para o leitor de tela |
| `shared/errors` | `normalize(erro)` → `{ title, description, kind, recognized, statusCode, payload }` a partir do envelope `{ erro: { codigo, mensagem, tipo, campos } }`; `getTextoDoCodigo(textos, codigo)` para o texto de um código conhecido |
| `shared/hooks` | `useVoltar`: Voltar das telas sem barra inferior (volta à anterior no site; se for a primeira do site na aba, vai ao início com replace) |
| `shared/lib` | Cliente axios (interceptor: erro vira `Error` com `statusCode`, 401 chama o handler de sessão) e `queryClient` |
| `shared/rules` | `createRule(nome, regra)` e `composeRules([...])` para as `rules` do React Hook Form |
| `shared/queries` | `createQuery` (TanStack Query): `useX(params, { enabled })` e `useX.queryKey(params)` |

Cada peça só nasce quando a primeira tela precisar dela.
