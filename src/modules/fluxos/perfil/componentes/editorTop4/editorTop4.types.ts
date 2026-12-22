import type { AlbumFavorito } from 'modules/entidades/usuario';

export type EditorTop4Props = {
  /** Os álbuns em ordem, sem buracos (de 0 a 4). */
  albuns: AlbumFavorito[];
  aoMudar: (albuns: AlbumFavorito[]) => void;
  desabilitado: boolean;
};

/** O botão que recebe o foco depois de uma mudança: a ação e a posição. */
export type Foco = `${'subir' | 'descer' | 'remover' | 'adicionar'}-${number}`;
