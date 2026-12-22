import { queryClient } from 'shared/lib';
import type { AlteracaoEscuta, NovaEscuta } from './escutas.types';
import { EscutasApi } from './escutasApi';
import { EscutasQuery } from './escutasQuery';

/**
 * Busca de novo as suas escutas do álbum (e a nota atual, que a API calcula) e o diário. O perfil
 * não precisa: ele é buscado de novo sempre que a tela abre.
 */
const recarregar = (mbid: string) => {
  void queryClient.invalidateQueries({
    queryKey: EscutasQuery.useDoAlbum.queryKey(mbid),
  });
  void queryClient.invalidateQueries({
    queryKey: EscutasQuery.useDiario.queryKey,
  });
};

export const Escutas = {
  recarregar,

  registrar: async (nova: NovaEscuta) => {
    await EscutasApi.registrar(nova);
    recarregar(nova.albumMbid);
  },

  alterar: async (id: string, mbid: string, alteracao: AlteracaoEscuta) => {
    await EscutasApi.alterar(id, alteracao);
    recarregar(mbid);
  },

  excluir: async (id: string, mbid: string) => {
    await EscutasApi.excluir(id);
    recarregar(mbid);
  },
};
