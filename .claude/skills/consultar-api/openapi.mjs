#!/usr/bin/env node
// Consulta o OpenAPI gerado pela sonora-api (swaggo) e devolve só o trecho pedido.
// Aceita Swagger 2.0 e OpenAPI 3. Uso: node .claude/skills/consultar-api/openapi.mjs <comando> [...]

import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const AJUDA = `Uso: node .claude/skills/consultar-api/openapi.mjs <comando>

  tags                                  áreas (tags) e quantas rotas cada uma tem
  buscar <termos...> [--tag <tag>]      rotas que contêm todos os termos (caminho, resumo, descrição, tag)
  endpoint [METODO] <caminho>           contrato completo: params, body, respostas e schemas
  schema <Nome>                         um schema e os que ele referencia

Opções: --profundidade <n> (schemas aninhados expandidos, padrão 2)
Fonte: SONORA_OPENAPI (arquivo ou URL) ou ../sonora-api/docs/swagger/openapi.json`;

const args = process.argv.slice(2);
const opcao = (nome) => {
  const i = args.indexOf(nome);
  if (i === -1) {
    return undefined;
  }
  const [, valor] = args.splice(i, 2);
  return valor;
};
const tagFiltro = opcao('--tag');
const profundidade = Number(opcao('--profundidade') ?? 2);
const [comando, ...resto] = args;

if (!comando || comando === 'ajuda' || comando === '--help') {
  console.log(AJUDA);
  process.exit(0);
}

const spec = await carregarSpec();
const v3 = Boolean(spec.openapi);
const schemas = (v3 ? spec.components?.schemas : spec.definitions) ?? {};
const prefixos = [spec.basePath, ...(spec.servers ?? []).map((s) => new URL(s.url, 'http://x').pathname)]
  .filter((p) => p && p !== '/')
  .map((p) => p.replace(/\/$/, ''));
const METODOS = ['get', 'post', 'put', 'patch', 'delete'];
const rotas = Object.entries(spec.paths ?? {}).flatMap(([caminho, item]) =>
  METODOS.filter((m) => item[m]).map((m) => ({ caminho, metodo: m, op: item[m], comuns: item.parameters ?? [] })),
);

const comandos = { tags, buscar, endpoint, schema };
if (!comandos[comando]) {
  console.error(`Comando desconhecido: ${comando}\n\n${AJUDA}`);
  process.exit(1);
}
comandos[comando](resto);

async function carregarSpec() {
  const fonte = process.env.SONORA_OPENAPI ?? resolve(process.cwd(), '../sonora-api/docs/swagger/openapi.json');
  try {
    if (/^https?:\/\//.test(fonte)) {
      const resposta = await fetch(fonte);
      if (!resposta.ok) {
        throw new Error(`HTTP ${resposta.status}`);
      }
      return await resposta.json();
    }
    if (!existsSync(fonte)) {
      throw new Error('arquivo não encontrado');
    }
    return JSON.parse(readFileSync(fonte, 'utf8'));
  } catch (erro) {
    console.error(
      `Não consegui ler o OpenAPI em ${fonte} (${erro.message}).\n` +
        'Se a API ainda não gera o contrato, use sonora-api/docs/api-05-endpoints.md. ' +
        'Para outra fonte, defina SONORA_OPENAPI com o caminho do arquivo ou a URL.',
    );
    process.exit(1);
  }
}

function semAcento(texto) {
  return String(texto ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

function tags() {
  const contagem = {};
  for (const r of rotas) {
    for (const t of r.op.tags ?? ['(sem tag)']) {
      contagem[t] = (contagem[t] ?? 0) + 1;
    }
  }
  for (const [t, n] of Object.entries(contagem).sort()) {
    console.log(`${t}: ${n}`);
  }
}

function buscar(termos) {
  const procurados = termos.map(semAcento);
  const achadas = rotas.filter((r) => {
    if (tagFiltro && !(r.op.tags ?? []).some((t) => semAcento(t) === semAcento(tagFiltro))) {
      return false;
    }
    const texto = semAcento([r.caminho, r.op.summary, r.op.description, ...(r.op.tags ?? [])].join(' '));
    return procurados.every((p) => texto.includes(p));
  });
  if (!achadas.length) {
    console.log('Nenhuma rota encontrada. Tente menos termos ou veja `tags`.');
    return;
  }
  for (const r of achadas.slice(0, 30)) {
    console.log(`${r.metodo.toUpperCase().padEnd(6)} ${r.caminho}  ${r.op.summary ?? ''}`);
  }
  if (achadas.length > 30) {
    console.log(`… e mais ${achadas.length - 30}. Refine a busca.`);
  }
}

// /v1/escutas/${id}, /escutas/123 e /escutas/{id} viram a mesma forma
function formaDoCaminho(caminho) {
  let c = caminho.split('?')[0].replace(/\/$/, '');
  for (const p of prefixos) {
    if (c.startsWith(`${p}/`)) {
      c = c.slice(p.length);
    }
  }
  return c
    .split('/')
    .map((s) => (/^(\$\{.*\}|\{.*\}|:\w+|\d+|[0-9a-f-]{32,36})$/i.test(s) ? '{}' : s))
    .join('/');
}

function endpoint(partes) {
  const metodo = partes.length > 1 ? partes[0].toLowerCase() : undefined;
  const caminho = partes.at(-1);
  if (!caminho) {
    console.error('Informe o caminho. Ex.: endpoint POST /v1/escutas');
    process.exit(1);
  }
  const alvo = formaDoCaminho(caminho);
  const achadas = rotas.filter((r) => formaDoCaminho(r.caminho) === alvo && (!metodo || r.metodo === metodo));
  if (!achadas.length) {
    console.log(`Rota não encontrada: ${caminho}. Use \`buscar\` para achar o caminho certo.`);
    return;
  }
  const usados = new Set();
  for (const r of achadas) {
    console.log(`\n${r.metodo.toUpperCase()} ${r.caminho}${r.op.summary ? `  ${r.op.summary}` : ''}`);
    if (r.op.description) {
      console.log(`  ${r.op.description}`);
    }
    const params = [...r.comuns, ...(r.op.parameters ?? [])].map(resolverRef);
    for (const p of params.filter((p) => p.in !== 'body')) {
      const tipo = p.schema ? descreverTipo(p.schema, usados) : descreverTipo(p, usados);
      console.log(`  param ${p.in} ${p.name}: ${tipo}${p.required ? ', obrigatório' : ''}${p.description ? ` — ${p.description}` : ''}`);
    }
    const corpo = v3 ? jsonDe(r.op.requestBody?.content) : params.find((p) => p.in === 'body')?.schema;
    if (corpo) {
      console.log(`  body: ${descreverTipo(corpo, usados)}`);
    }
    for (const [status, resposta] of Object.entries(r.op.responses ?? {})) {
      const s = v3 ? jsonDe(resolverRef(resposta).content) : resolverRef(resposta).schema;
      console.log(`  ${status}: ${s ? descreverTipo(s, usados) : '(sem corpo)'}${resposta.description ? ` — ${resposta.description}` : ''}`);
    }
  }
  imprimirSchemas([...usados], profundidade);
}

function schema([nome]) {
  const nomes = Object.keys(schemas);
  const exato = nomes.find((n) => n === nome);
  const parciais = nomes.filter((n) => semAcento(n).includes(semAcento(nome)));
  const escolhido = exato ?? (parciais.length === 1 ? parciais[0] : undefined);
  if (!escolhido) {
    console.log(parciais.length ? `Mais de um schema: ${parciais.join(', ')}` : `Schema não encontrado: ${nome}`);
    return;
  }
  imprimirSchemas([escolhido], profundidade);
}

function resolverRef(objeto) {
  let atual = objeto;
  while (atual?.$ref) {
    atual = atual.$ref
      .replace(/^#\//, '')
      .split('/')
      .reduce((o, chave) => o?.[chave], spec);
  }
  return atual ?? {};
}

function jsonDe(content) {
  return content?.['application/json']?.schema ?? Object.values(content ?? {})[0]?.schema;
}

function nomeDaRef(ref) {
  return ref.split('/').at(-1);
}

function descreverTipo(s, usados) {
  if (s.$ref) {
    usados.add(nomeDaRef(s.$ref));
    return nomeDaRef(s.$ref);
  }
  if (s.allOf) {
    return s.allOf.map((p) => descreverTipo(p, usados)).join(' + ');
  }
  if (s.oneOf || s.anyOf) {
    return (s.oneOf ?? s.anyOf).map((p) => descreverTipo(p, usados)).join(' | ');
  }
  if (s.type === 'array') {
    return `array<${descreverTipo(s.items ?? {}, usados)}>`;
  }
  if (s.type === 'object' && s.additionalProperties && typeof s.additionalProperties === 'object') {
    return `map<string, ${descreverTipo(s.additionalProperties, usados)}>`;
  }
  const tipo = `${s.type ?? 'object'}${s.format ? `(${s.format})` : ''}`;
  const enumerado = s.enum ? ` enum [${s.enum.join(', ')}]` : '';
  const anulavel = s.nullable || s['x-nullable'] ? ' | null' : '';
  return `${tipo}${enumerado}${anulavel}`;
}

function imprimirCampos(s, usados, recuo) {
  const obrigatorios = new Set(s.required ?? []);
  for (const [campo, def] of Object.entries(s.properties ?? {})) {
    const descricao = def.description ? ` — ${def.description}` : '';
    console.log(`${recuo}${campo}: ${descreverTipo(def, usados)}${obrigatorios.has(campo) ? ', obrigatório' : ''}${descricao}`);
    if (def.properties) {
      imprimirCampos(def, usados, `${recuo}  `);
    }
  }
}

function imprimirSchemas(fila, nivel) {
  const impressos = new Set();
  let atual = fila;
  for (let n = 0; n < nivel && atual.length; n++) {
    const proximos = new Set();
    for (const nome of atual) {
      if (impressos.has(nome) || !schemas[nome]) {
        continue;
      }
      impressos.add(nome);
      const s = schemas[nome];
      console.log(`\n${nome} (${descreverTipo({ ...s, $ref: undefined }, proximos)})${s.description ? ` — ${s.description}` : ''}`);
      imprimirCampos(s, proximos, '  ');
    }
    atual = [...proximos].filter((x) => !impressos.has(x));
  }
  if (atual.length) {
    console.log(`\nNão expandidos: ${atual.join(', ')} (use \`schema <Nome>\`)`);
  }
}
