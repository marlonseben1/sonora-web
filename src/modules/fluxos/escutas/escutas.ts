import { queryClient } from 'shared/lib';
import type { AlteracaoEscuta, NovaEscuta } from './escutas.types';
import { EscutasApi } from './escutasApi';
import { EscutasQuery } from './escutasQuery';

/**
 * Busca de novo as suas escutas do álbum (e a nota atual, que a API calcula). O perfil não precisa:
 * ele é buscado de novo sempre que a tela abre.
 */
const recarregarDoAlbum = (mbid: string) =>
  void queryClient.invalidateQueries({
    queryKey: EscutasQuery.useDoAlbum.queryKey(mbid),
  });

export const Escutas = {
  recarregarDoAlbum,

  registrar: async (nova: NovaEscuta) => {
    await EscutasApi.registrar(nova);
    recarregarDoAlbum(nova.albumMbid);
  },

  alterar: async (id: string, mbid: string, alteracao: AlteracaoEscuta) => {
    await EscutasApi.alterar(id, alteracao);
    recarregarDoAlbum(mbid);
  },

  excluir: async (id: string, mbid: string) => {
    await EscutasApi.excluir(id);
    recarregarDoAlbum(mbid);
  },
};
