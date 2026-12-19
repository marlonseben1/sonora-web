---
name: code-review
description: Revisa código do sonora-web antes do merge: checklist React, TypeScript, React Hook Form, TanStack Query, Zustand, MUI e PWA, sessão e erros, acessibilidade, severidade e formato do relatório. Use ao revisar branch, PR ou diff.
---

# Code review: sonora-web

Site React (PWA) do diário de álbuns Sonora. A revisão é **somente leitura**: não edite arquivos nem
rode comandos que alterem o repositório; o resultado é um relatório, nunca correções aplicadas.
Oportunidades de limpeza estrutural fora do escopo: aponte como Ponto de atenção seguindo a skill
`tidying`, sem aplicar.

## Contexto técnico

- React + TypeScript + Vite, SPA sem SSR, PWA (`vite-plugin-pwa`)
- MUI com tema próprio (direção Original, só escuro), ícones Material Rounded
- React Hook Form com `rules` (sem zod/yup), TanStack Query (`createQuery`), Zustand, axios, dayjs
- Biome (lint e formatação), Vitest
- Estrutura `app → containers → modules (entidades, fluxos) → shared`: `.claude/context/estrutura-projeto.md`
- Arquitetura em `docs/web-01-arquitetura.md`; telas em `docs/web-02-telas.md`

## Como revisar

1. Entenda o objetivo (issue e PR) antes de ler linha por linha.
2. Liste os arquivos alterados e a camada de cada um.
3. Procure o que deveria ter mudado junto: tipos gerados, mapa de códigos de erro, estados da tela.
4. Confira se reaproveita `shared/ui`, `shared/errors` e o que já existe no módulo.
5. Compare com o protótipo (celular e desktop) e com as decisões registradas nos docs.

## Checklist

### Estrutura

- Import que sobe na hierarquia ou entra em arquivo interno de outro módulo (fora do `index.ts`)
- `export default`, import com `src/` ou `@/`
- Código genérico em módulo ou código de domínio em `shared/`

### React e TypeScript

- Dependências de `useEffect`/`useMemo`/`useCallback`; `useEffect` que deveria ser estado derivado
- Keys estáveis em listas; renders desnecessários
- `any`, `as` escondendo incompatibilidade, nullable sem tratamento
- Valor calculado dentro do `return` de um hook; propriedades fora da ordem em pirâmide

### Formulários

- Estado do formulário duplicado em `useState`
- Erro de `campos` da API não ligado ao `setError`
- Botão de envio sem travar durante a requisição
- Limites dos docs (nome 1–50, bio 300, comentário 500, nota obrigatória)

### TanStack Query e Zustand

- Query key inconsistente; invalidação faltando depois de uma escrita (diário, perfil, álbum)
- Estado do servidor copiado para store
- Store sem reset no logout

### Sessão, erros e segurança

- Token fora da memória (localStorage, sessionStorage, cookie lido pelo JS)
- Erro mostrado com a `mensagem` crua da API em vez do `normalize`
- `dangerouslySetInnerHTML` ou texto de usuário tratado como HTML
- `voltarPara` montado com URL absoluta

### UI, acessibilidade e PWA

- Cor ou tamanho de fonte fora do tema; ícone fora do Material Rounded
- Contraste, foco visível, alvo de 44 px, `aria-label` em botão só com ícone, `alt` da capa
- Layout quebrado no celular (320 px) ou no desktop (a partir de 900 px)
- Estado faltando: carregando, vazio, erro, sem conexão, catálogo fora do ar
- Service worker cacheando resposta autenticada da API

## Severidade

| Severidade | Critério | Ação |
|---|---|---|
| Blocker | Vazamento de token ou dado pessoal, perda de dado, crash em fluxo principal | Bloquear merge |
| Alto | Fluxo principal degradado (registrar, diário, perfil), quebra no celular, decisão alterada sem confirmação | Bloquear merge |
| Médio | Edge case raro, estado faltando, UX ruim | Aprovar com ressalva |
| Baixo | Cosmético, texto | Registrar para depois |

## Formato obrigatório da resposta

**Resultado da revisão:** APROVADO / APROVADO COM RESSALVAS / NECESSITA CORREÇÕES

**Problemas encontrados** (um por item): severidade; arquivo e componente/função; problema; por que
é um problema; como corrigir.

**Pontos de atenção** (não bloqueantes)

**O que está correto** (breve)

**Cenários para testar manualmente** (celular e desktop)

**Resumo** (2 a 3 frases)
