import { http } from 'shared/lib';
import type { Album, PaginaBusca } from './catalogo.types';

export const CatalogoApi = {
  buscar: (q: string, pagina: number) =>
    http
      .get<PaginaBusca>('/albuns/busca', { params: { q, pagina } })
      .then((resposta) => resposta.data),

  album: (mbid: string) =>
    http
      .get<Album>(`/albuns/${encodeURIComponent(mbid)}`)
      .then((resposta) => resposta.data),
};
