export type CapaAlbumProps = {
  album: { mbid: string; titulo: string; capaUrl: string | null };
  /** Lado da imagem pedida, em px: 500 só onde a capa aparece grande (o Álbum). */
  tamanho?: 250 | 500;
};

export type ResultadoCapa = {
  /** Endereço da capa que produziu este resultado. */
  de: string | null;
  /** Object URL da capa guardada já baixada. */
  blob: string | null;
  falhou: boolean;
};
