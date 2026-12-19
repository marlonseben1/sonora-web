#!/usr/bin/env node
// Hook PreToolUse do agente cto (somente leitura): o Bash dele só pode rodar consultas ao OpenAPI.
// Qualquer outro comando é bloqueado (exit 2).

import { readFileSync } from 'node:fs';

const PERMITIDO = /^node \.claude\/skills\/consultar-api\/openapi\.mjs (buscar|endpoint|schema|tags)( |$)/;
// Sem encadeamento, redirecionamento, subshell ou expansão: o comando inteiro tem que ser a consulta.
const PERIGOSO = /[;&|<>`$\\\n\r]/;

const entrada = JSON.parse(readFileSync(0, 'utf8'));
const comando = entrada.tool_input?.command?.trim() ?? '';

if (!PERMITIDO.test(comando) || PERIGOSO.test(comando)) {
  console.error(
    'Bloqueado: este agente é somente leitura e o Bash dele só roda consultas ao OpenAPI, por exemplo ' +
      '`node .claude/skills/consultar-api/openapi.mjs endpoint /v1/escutas/{id}`. ' +
      'Sem ;, &&, |, >, $ ou crases. Escreva parâmetros de rota como {id}, sem cifrão.',
  );
  process.exit(2);
}
