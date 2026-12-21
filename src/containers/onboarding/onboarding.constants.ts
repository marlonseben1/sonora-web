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
