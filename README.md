# sonora-web

Site da **Sonora**, um diário de álbuns: entre com Google, registre o que você escutou com nota e
comentário, monte seu top 4 e acompanhe tudo num diário. Instalável como app (PWA) no celular.

> Em desenvolvimento.

## Rodando localmente

Precisa de Node 24 e da [API](https://github.com/marlonseben1/sonora-api) rodando em `http://localhost:8080`.

```bash
corepack enable
pnpm install
cp .env.example .env
pnpm dev        # http://localhost:5173
```

## Documentação

- [Arquitetura do site](docs/web-01-arquitetura.md)
- [Telas](docs/web-02-telas.md) e [protótipo navegável](docs/prototipo/index.html)
- [Design system](docs/web-03-design-system.md) e [logo](docs/brand/)
- [Requisitos do site](docs/web-04-requisitos.md)

Produto, requisitos, API e as demais decisões ficam no repositório da API,
[`sonora-api`](https://github.com/marlonseben1/sonora-api), em `docs/`.

## Stack

React, TypeScript, Vite, MUI com tema próprio, Zustand, TanStack Query, React Hook Form, dayjs e
vite-plugin-pwa. Cada biblioteca entra quando for usada.
