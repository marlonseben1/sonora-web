// Lado de cada estrela, em px: cada metade fica com 25 × 50, acima dos 44 px de toque.
export const TAMANHO_ESTRELA = 50;
export const NOTA_MIN = 1;
export const NOTA_MAX = 10;

/** Quanto cada tecla muda a nota (1 = meia estrela). */
export const PASSO_DA_TECLA: Record<string, number> = {
  ArrowRight: 1,
  ArrowUp: 1,
  ArrowLeft: -1,
  ArrowDown: -1,
};
