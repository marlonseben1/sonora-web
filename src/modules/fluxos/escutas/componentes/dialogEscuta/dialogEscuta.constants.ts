export const TAMANHO_MAX_COMENTARIO = 500;

// A API não aceita escuta antes disto.
export const DATA_MINIMA = '1900-01-01';

/**
 * Marca, no `history.state`, a entrada que o modal empurra ao abrir: o Voltar do celular tira essa
 * entrada e fecha o modal, em vez de sair da página.
 */
export const CHAVE_HISTORICO = 'dialogEscuta';
