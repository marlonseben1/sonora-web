export type CapaAlbumProps = {
  album: { mbid: string; titulo: string; capaUrl: string | null };
};

export type ResultadoCapa = {
  /** Endereço da capa que produziu este resultado. */
  de: string | null;
  /** Object URL da capa guardada já baixada. */
  blob: string | null;
  falhou: boolean;
};
