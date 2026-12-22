import { NOTA_MAX, NOTA_MIN, PASSO_DA_TECLA } from './seletorNota.constants';

const limitar = (nota: number) => Math.min(NOTA_MAX, Math.max(NOTA_MIN, nota));

/** Nota do toque: `fracao` é onde ele caiu na largura das estrelas (0 a 1); cada décimo é meia. */
export const getNotaDoToque = (fracao: number) =>
  limitar(Math.ceil(fracao * NOTA_MAX));

/**
 * Nota depois de uma tecla, ou null se a tecla não muda a nota. Setas andam meia estrela; Home e
 * End vão às pontas. Sem nota, qualquer seta começa em meia estrela.
 */
export const getNotaDaTecla = (nota: number | null, tecla: string) => {
  if (tecla === 'Home') {
    return NOTA_MIN;
  }
  if (tecla === 'End') {
    return NOTA_MAX;
  }
  const passo = PASSO_DA_TECLA[tecla];

  if (passo === undefined) {
    return null;
  }
  return nota === null ? NOTA_MIN : limitar(nota + passo);
};
