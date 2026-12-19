# Sonora — Requisitos do site

> Só os requisitos que dizem respeito à tela, com os mesmos IDs do `sonora-api/docs/api-02-requisitos.md`; os de produto, API, segurança e operação ficam lá.
> Prioridade: **M** = MVP, **v2** = depois.

## Requisitos funcionais

| ID | Requisito | Prio |
|---|---|---|
| RF-PERF-06 | Compartilhar o link do perfil (Web Share API no celular, copiar no desktop). | M |
| RF-CAT-05 | Álbum sem capa mostra um placeholder com a cor derivada do MBID e a inicial do título. | M |
| RF-ESC-07 | Duplo toque em Salvar não cria escuta duplicada: o botão fica travado enquanto a requisição está em andamento (sem `idCliente`). | M |

## Requisitos não funcionais

### Usabilidade e acessibilidade (A11Y)
| ID | Requisito | Prio |
|---|---|---|
| RNF-A11Y-01 | WCAG 2.2 AA: contraste 4,5:1 em texto, alvos de toque de 44 px, foco visível. | M |
| RNF-A11Y-02 | A nota em estrelas funciona com teclado e leitor de tela (anuncia "3,5 de 5"). | M |
| RNF-A11Y-03 | Respeita "reduzir movimento". | M |
| RNF-A11Y-04 | Funciona de 320 px de largura até desktop. | M |
| RNF-A11Y-05 | Textos em arquivos separados, prontos para i18n. | M |
