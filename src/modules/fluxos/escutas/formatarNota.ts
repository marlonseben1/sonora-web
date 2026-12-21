/** Nota da API (1 a 10, meia estrela cada) em estrelas, no jeito brasileiro: 7 → "3,5". */
export const formatarNota = (nota: number) =>
  (nota / 2).toLocaleString('pt-BR');
