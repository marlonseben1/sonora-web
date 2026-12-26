import { http } from 'shared/lib';
import type {
  AlteracaoEscuta,
  Escuta,
  EscutasDoAlbum,
  NovaEscuta,
  PaginaEscutas,
} from './escutas.types';

export const EscutasApi = {
  diario: (cursor: string | undefined) =>
    http
      .get<PaginaEscutas>('/minha-conta/escutas', { params: { cursor } })
      .then((resposta) => resposta.data),

  diarioDe: (nomeUsuario: string, cursor: string | undefined) =>
    http
      .get<PaginaEscutas>(
        `/perfis/${encodeURIComponent(nomeUsuario)}/escutas`,
        { params: { cursor } },
      )
      .then((resposta) => resposta.data),

  doAlbum: (mbid: string) =>
    http
      .get<EscutasDoAlbum>(`/albuns/${encodeURIComponent(mbid)}/minhas-escutas`)
      .then((resposta) => resposta.data),

  registrar: (nova: NovaEscuta) =>
    http.post<Escuta>('/escutas', nova).then((resposta) => resposta.data),

  alterar: (id: string, alteracao: AlteracaoEscuta) =>
    http
      .patch<Escuta>(`/escutas/${encodeURIComponent(id)}`, alteracao)
      .then((resposta) => resposta.data),

  excluir: (id: string) =>
    http.delete(`/escutas/${encodeURIComponent(id)}`).then(() => undefined),
};
