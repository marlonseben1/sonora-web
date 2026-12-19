---
name: consultar-api
description: Consulta o contrato das rotas da sonora-api (OpenAPI gerado pelo swaggo) sob demanda: método, caminho, parâmetros, body, respostas e schemas. Use sempre que a tarefa envolver criar ou alterar chamadas à API, tipar request/response, conferir se um campo existe ou é obrigatório, ou descobrir qual rota faz algo.
---

# Consultar API (OpenAPI)

O contrato da API é **gerado do código Go** e fica em
`sonora-api/docs/swagger/swagger.json`. Não leia o arquivo inteiro: use o script, que devolve só o
trecho necessário.

```bash
node .claude/skills/consultar-api/openapi.mjs <comando>
```

| Comando | Para quê |
|---|---|
| `tags` | Áreas (tags) e quantas rotas cada uma tem |
| `buscar <termos...> [--tag <tag>]` | Descobrir rotas. Todos os termos precisam aparecer (caminho, resumo, descrição ou tag; sem acento nem caixa). Máx. 30 linhas |
| `endpoint [METODO] <caminho>` | Contrato completo: params, body, respostas e schemas usados |
| `schema <Nome>` | Um schema e os que ele referencia. Aceita nome parcial se for único |

Opção: `--profundidade <n>` (níveis de schemas aninhados expandidos, padrão 2).

## De onde vem o contrato

1. `SONORA_OPENAPI`, se definida: caminho de arquivo ou URL (ex.: a API rodando em dev).
2. Senão, `../sonora-api/docs/swagger/swagger.json` (os dois repos lado a lado).

Se nenhum dos dois existir (a API ainda não gera o contrato), a fonte é
`sonora-api/docs/api-05-endpoints.md`. Avise o usuário em vez de inventar a rota.

## Fluxo recomendado

1. `buscar` com 1 ou 2 termos curtos (`buscar escutas`, `buscar perfil diario`).
2. `endpoint` no caminho escolhido. Pode colar como está no código: `/v1/escutas/${id}`,
   `/escutas/123` e `/escutas/{id}` funcionam. Sem método, mostra todos os métodos da rota.
3. Se a saída listar "Não expandidos", use `schema <Nome>` só no que precisar.

## Lendo a saída

```
escutas.EntradaRegistrar (object)
  albumMbid: string, obrigatório
  nota: integer enum [1, …, 10], obrigatório
  comentario: string — até 500
```

- `obrigatório` = campo no `required`. Sem a marca, é opcional.
- Tipos: `string`, `integer`, `number`, `boolean`, `object`, `array<X>`, `map<string, X>`, `A + B`
  (allOf), `A | B` (oneOf), ou o nome de outro schema. O `format` vem entre parênteses.
- O prefixo de pacote do Go (`escutas.`, `httpx.`) não vai para o nome do tipo no site; os tipos do
  site vêm do `openapi-typescript`.

## Cuidados

- O contrato reflete o código da API na branch em que o arquivo foi gerado. Se uma rota usada pelo
  site não aparece, avise o usuário em vez de presumir que ela não existe.
- O script só lê o contrato. Ele não chama nenhuma rota da API.
