import { Notify } from 'shared/ui/notify';
import { PerfilTextos } from './perfil.static';

export const Perfil = {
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
