import type { AlbumResumo } from 'modules/entidades/catalogo';
import { Usuario } from 'modules/entidades/usuario';
import { queryClient } from 'shared/lib';
import { Notify } from 'shared/ui/notify';
import { CHAVE_PERFIL } from './perfil.constants';
import { PerfilTextos } from './perfil.static';
import type { DadosPerfil } from './perfil.types';
import { PerfilApi } from './perfilApi';
import { PerfilQuery } from './perfilQuery';

export const Perfil = {
  /**
   * Põe o álbum no fim do top 4 e busca o perfil de novo, para ele já aparecer na tela. Os outros
   * ficam onde estão: o top 4 é sempre trocado inteiro na API.
   */
  adicionarAoTop4: async (
    nomeUsuario: string,
    favoritos: DadosPerfil['favoritos'],
    album: AlbumResumo,
  ) => {
    await Usuario.salvarFavoritos([
      ...favoritos.map((favorito) => favorito.mbid),
      album.mbid,
    ]);
    await queryClient.invalidateQueries({
      queryKey: PerfilQuery.usePerfil.queryKey(nomeUsuario),
    });
  },

  /**
   * Depois de salvar nomes, bio ou top 4: busca o perfil da pessoa já com o nome salvo, para o Meu
   * perfil abrir com os dados novos, e marca os outros guardados como velhos (eles só são buscados
   * de novo se forem abertos). Falhar aqui não trava nada: o Meu perfil busca ao abrir.
   */
  recarregar: async (nomeUsuario: string) => {
    void queryClient.invalidateQueries({ queryKey: [CHAVE_PERFIL] });
    await queryClient.prefetchQuery({
      queryKey: PerfilQuery.usePerfil.queryKey(nomeUsuario),
      queryFn: () => PerfilApi.buscar(nomeUsuario),
    });
  },

  /**
   * No celular abre a folha de compartilhar do sistema; no computador, onde ela é pouco usada,
   * copia o link. O link `/@usuario` só abre o perfil para quem está logado.
   */
  compartilhar: async (nomeUsuario: string) => {
    const url = `${window.location.origin}/@${nomeUsuario}`;
    const toque = window.matchMedia('(pointer: coarse)').matches;

    if (toque && navigator.share) {
      try {
        await navigator.share({ url });
      } catch {
        // Fechar a folha sem escolher também cai aqui: não há o que avisar.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      Notify.sucesso(PerfilTextos.linkCopiado);
    } catch {
      Notify.erro(PerfilTextos.naoCopiou);
    }
  },
};
