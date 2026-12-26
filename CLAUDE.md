# CLAUDE.md

Este arquivo orienta o Claude Code ao trabalhar neste repositório.

## O que é este projeto

Site da **Sonora**, um diário de álbuns ("Letterboxd de álbuns"), instalável como **PWA** no celular
e usado também no desktop. A pessoa entra com Google, registra os álbuns que escutou com nota de
meia em meia estrela e comentário, monta um top 4 e vê tudo num diário. A API em Go fica no
repositório separado `sonora-api`; um app Flutter vem depois.

Estado: scaffold, **Entrar + sessão** (login com Google, sessão restaurada pelo cookie, rotas de
logado e deslogado, tema do MUI) e **Onboarding** (nome de usuário com checagem de
disponibilidade, nome de exibição e aceite dos termos), **moldura logada** (barra inferior no
celular, barra lateral no desktop) e **perfis** (Meu perfil e `/@usuario`, com top 4, notas,
escutas recentes, compartilhar e os estados), **Adicionar** (busca no catálogo com "Mais
resultados"), **Álbum** (capa, suas escutas e faixas) e o **modal da escuta** (registrar, editar e
excluir, com o `Dialogs` do `shared/ui`), o **Diário** (por mês e dia, com rolagem infinita; o de outra pessoa em `/@usuario/diario`, só leitura) e o
**Editar perfil** (nomes, bio e top 4, com o Escolher álbum) e a **Conta** (sair, sair de todos, exportar e excluir a conta; Termos e Política ainda com "Em breve"). Cada biblioteca entra só na issue que a usa.

## Documentação

Os docs do site ficam aqui em `docs/`; os do produto e da API, em `sonora-api/docs/` (os dois
repos lado a lado).

| Doc | Para quê |
|---|---|
| `docs/web-01-arquitetura.md` | Plano do site: stack, estrutura, PWA, Docker |
| `docs/web-02-telas.md` | Telas e estados (seção 4: desktop) |
| `docs/web-03-design-system.md` | Tokens, contraste, componentes, regras de UI |
| `docs/web-04-requisitos.md` | Requisitos só de tela: acessibilidade, compartilhar, placeholder de capa, Salvar travado |
| `docs/prototipo/index.html` | Protótipo navegável (celular e desktop): referência visual |
| `docs/brand/` | Logo e ícone da PWA |
| `sonora-api/docs/api-05-endpoints.md` | Rotas, objetos e códigos de erro |

Decisão nova ou mudada: atualize os docs afetados no mesmo PR, no repo a que ela pertence.

## Nada é assumido

O dono do projeto decide. Qualquer escolha de produto ou técnica que não esteja nos docs vira
**pergunta**, com opções e uma recomendação, antes de implementar.

## Subagents

- **frontend**: lógica, estado (Zustand/TanStack Query), API, sessão, formulários, rotas, PWA.
- **ui**: visual com MUI e o tema próprio, layout celular/desktop, ícones, acessibilidade.
- **cto**: decisões de arquitetura, dependências e padrões novos. Não modifica arquivos.

Antes de introduzir uma dependência, criar um padrão novo de estado, formulário, dialog ou erro, ou
mudar o que o site consome da API, consulte o **cto**. Nenhum subagent pode commitar, dar push,
resetar ou mergear. Podem criar branch.

## Arquitetura em camadas

```
app/ → containers/ → modules/fluxos/ → modules/entidades/ → shared/
```

Imports só descem, a partir de `src/` sem prefixo, pelo `index.ts` de cada módulo, só named
exports. Regras e onde colocar cada coisa: [`.claude/context/estrutura-projeto.md`](./.claude/context/estrutura-projeto.md).

Contrato da API: skill `consultar-api` (lê o OpenAPI gerado pela API).

## Comandos

Primeira vez: Node 24 e `corepack enable` (o pnpm vem do campo `packageManager`), depois
`pnpm install`, que também liga o hook de pre-commit, e `cp .env.example .env`. A API roda à parte
(`sonora-api`, `make dev`), com o `SITE_URL` dela apontando para `http://localhost:5173`.

| Comando          | O que faz                                                             |
| ---------------- | --------------------------------------------------------------------- |
| `pnpm dev`       | Site em `http://localhost:5173`, recarregando ao salvar               |
| `pnpm build`     | `tsc` e build de produção em `dist/`                                  |
| `pnpm preview`   | Serve o `dist/` localmente                                            |
| `pnpm typecheck` | `tsc -b`                                                              |
| `pnpm lint`      | Biome (lint, formatação e regra de imports por camada)                |
| `pnpm format`    | Biome corrigindo o que dá                                             |
| `pnpm api:tipos` | Gera `src/shared/api/openapi.ts` do `../sonora-api/docs/swagger/openapi.json` |

Rode `pnpm api:tipos` quando o contrato da API mudar e commite o arquivo gerado (o CI não tem o repo
da API). Ele roda o `openapi-typescript` pelo `pnpm dlx` com o TypeScript 5, porque a ferramenta usa a
API JavaScript do TypeScript, que o TS 7 do projeto não tem.

O pre-commit roda o Biome nos arquivos do commit. O CI (`.github/workflows/ci.yml`) roda Biome,
`tsc` e build em todo PR para a `main` e em push na `main`.

## Padrões técnicos

### Hooks: valores derivados fora do `return`

Nunca calcule um valor dentro do objeto do `return` de um hook. Declare antes e só referencie.

```ts
// Evite
return { titulo: escutas.length > 1 ? `${escutas.length} escutas` : 'Uma escuta' };

// Prefira
const titulo = escutas.length > 1 ? `${escutas.length} escutas` : 'Uma escuta';

return { titulo };
```

### Hooks: ordem das propriedades (pirâmide)

No `return` de um hook e na desestruturação de quem consome, ordene as propriedades pelo tamanho do
nome, da menor para a maior.

```ts
return { nota, abrir, salvar, comentario, excluirEscuta };
```

### Textos

Nenhum texto de interface direto no JSX: cada container ou módulo com texto tem um `<nome>.static.ts`
(nome da pasta) com um objeto `<Nome>Textos` (`entrar.static.ts` → `EntrarTextos`). Sem biblioteca de
i18n por enquanto.

### Arquivos por sufixo

Ao lado do dono, com o nome da pasta: `<nome>.static.ts` (textos e dados fixos de UI),
`<nome>.constants.ts` (constantes e enums, valores em runtime), `<nome>.types.ts` (tipos),
`<nome>.rules.ts` (regras de formulário), `<nome>.utils.ts` (funções auxiliares puras, como
`getCorDoMbid` no `capaAlbum.utils.ts`) e `<nome>.styles.ts` (os `sx` do componente num objeto
`<Nome>Styles`; o que depende de prop vira função, como `BarraNavegacaoStyles.barra(sub)`), mesmo
com um consumidor só. O `.tsx` fica só com o componente pronto: sem estilo solto, sem lógica. Constante de um domínio, que
outras telas do domínio vão usar, fica no `<dominio>.constants.ts` do módulo (`usuario.constants.ts`:
formato do nome de usuário, para o onboarding e o editar perfil).

### Regras de formulário

React Hook Form com `rules` (sem zod/yup). Cada regra é um `createRule(nome, (valor) => mensagem |
undefined)` de `shared/rules`, e `composeRules([...])` junta as de um campo. As regras da tela ficam
num objeto `<Nome>Rules` no `<nome>.rules.ts` (`rules={OnboardingRules.nomeUsuario}`), com as
mensagens do `.static.ts`.

### Sessão e erros

Access token só em memória; erros sempre pelo `shared/errors/normalize` (detalhes no agente `frontend`).

## Componente não tem lógica

O componente só monta a tela. Estado, efeitos, refs, queries, chamadas e decisões ficam num hook
próprio `use<Componente>.ts` ao lado dele, mesmo com um chamador só (`useOnboarding.ts` no
container, `useCapaAlbum.ts` no componente do módulo). Cálculo puro (formatar, derivar valores) fica
numa função do `<nome>.utils.ts` ao lado, chamada dentro do componente (`getCorDoMbid`). Isso vale
para todo componente, de container ou de módulo.

## Sem abstração especulativa

- Função ou componente para **um chamador só** fica inline (o hook `use<Componente>` e o
  `.utils.ts` da regra acima são a exceção). Constantes e tipos de uma tela ou
  módulo não: vão no `.constants.ts` e no `.types.ts` mesmo com um consumidor (veja "Arquivos por
  sufixo"); só o apelido local de um tipo da API (`type Conta = components['schemas']['Conta']`)
  fica no arquivo que o usa.
  Exceção: seção de tela com nome próprio (Top 4, Escutas recentes, o esqueleto da tela) pode ser
  componente em `componentes/` mesmo com um chamador, para a tela não virar um arquivo enorme.
- Função auxiliar pura de um componente ou tela vai no `<nome>.utils.ts` ao lado, mesmo com um
  consumidor; usada por vários arquivos do módulo, vira arquivo próprio do módulo.
- Prop opcional que nenhum chamador usa não entra.

## Git: issue, branch, commit e pull request

Antes de criar issue, branch, commit ou PR, leia [`.claude/context/fluxo-git.md`](./.claude/context/fluxo-git.md). Resumo:

1. Toda mudança começa com uma issue no GitHub
2. Branch `<nº da issue>/<descricao-kebab>` a partir da `main` atualizada
3. Commit `tipo(escopo): :emoji: descrição (#nº da issue)`
4. PR para a `main` com `gh`, **sem nunca mergear** (só o dono mergeia)

Mensagens de commit, PR e issue **sem** `Co-Authored-By`, `Generated with Claude Code` ou qualquer
assinatura de IA, mesmo que a ferramenta peça.

## Idioma

Conversa, docs e commits em português (PT-BR). No código: domínio em português, React e
infraestrutura em inglês.
