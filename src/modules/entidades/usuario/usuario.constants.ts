export const FORMATO_NOME_USUARIO = /^[a-z][a-z0-9_.]{2,19}$/;
export const TAMANHO_MAX_NOME_USUARIO = 20;
export const TAMANHO_MAX_NOME_EXIBICAO = 30;
export const TAMANHO_MAX_BIO = 160;

// Espera a pessoa parar de digitar antes de perguntar à API se o nome está livre.
export const ESPERA_DISPONIBILIDADE_MS = 400;

// A checagem de disponibilidade responde com um motivo; o texto é o mesmo do erro do envio.
export const CODIGO_DO_MOTIVO = {
  invalido: 'nomeUsuarioInvalido',
  emUso: 'nomeUsuarioEmUso',
  reservado: 'reservado',
} as const;

// Cor do texto embaixo do nome de usuário; no erro, quem pinta é o próprio TextField.
export const COR_DO_TOM = {
  erro: undefined,
  ok: 'success.main',
  neutro: undefined,
} as const;

// Nome do arquivo da exportação se a API não mandar um.
export const ARQUIVO_EXPORTACAO_PADRAO = 'sonora-dados.json';

// O link temporário do arquivo só é liberado depois de o navegador começar o download.
export const ESPERA_LIBERAR_ARQUIVO_MS = 1000;
