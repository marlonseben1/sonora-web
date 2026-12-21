/** Primeira letra em maiúscula; `Array.from` para não partir um emoji ao meio. */
export const getInicial = (texto: string) =>
  Array.from(texto)[0]?.toLocaleUpperCase('pt-BR') ?? '';
