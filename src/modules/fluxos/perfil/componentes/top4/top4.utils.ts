import { TAMANHO_TOP4 } from './top4.constants';

/** Posições do top 4 ainda sem álbum (os favoritos vêm em ordem, sem buracos). */
export const getPosicoesLivres = (ocupadas: number) =>
  Array.from(
    { length: TAMANHO_TOP4 - ocupadas },
    (_, indice) => ocupadas + indice,
  );
