import { NOTA_MAX, NOTA_MIN } from './seletorNota.constants';

/** Nota do toque: `fracao` é onde ele caiu na largura das estrelas (0 a 1); cada décimo é meia. */
export const getNotaDoToque = (fracao: number) =>
  Math.min(NOTA_MAX, Math.max(NOTA_MIN, Math.ceil(fracao * NOTA_MAX)));
