import type { AlbumFavorito } from 'modules/entidades/usuario';
import { TAMANHO_TOP4 } from '../top4/top4.constants';

/** As 4 posições, com `null` nas vazias (sempre no fim). */
export const getPosicoes = (albuns: AlbumFavorito[]) =>
  Array.from({ length: TAMANHO_TOP4 }, (_, indice) => albuns[indice] ?? null);

/** A lista com o álbum da posição `de` trocado com o da posição `para`. */
export const trocar = (albuns: AlbumFavorito[], de: number, para: number) => {
  const nova = [...albuns];

  [nova[de], nova[para]] = [nova[para], nova[de]];
  return nova;
};
