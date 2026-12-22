import { CatalogoDialogs } from 'modules/entidades/catalogo';
import { normalize } from 'shared/errors';
import { Loading } from 'shared/ui/loading';
import { Notify } from 'shared/ui/notify';
import { Perfil } from '../../perfil';
import { PerfilTextos } from '../../perfil.static';
import type { Top4Props } from './top4.types';

/**
 * O "+" de uma posição livre abre o Escolher álbum e salva na hora, sem passar pelo Editar perfil.
 * Um álbum que já está no top 4 não muda nada.
 */
export const useTop4 = ({ nomeUsuario, favoritos }: Top4Props) => {
  const adicionar = async () => {
    const album = await CatalogoDialogs.escolherAlbum();

    if (!album || favoritos.some((favorito) => favorito.mbid === album.mbid)) {
      return;
    }
    try {
      // A API copia o álbum do MusicBrainz se ninguém o abriu ainda: pode levar alguns segundos.
      await Loading.while(
        Perfil.adicionarAoTop4(nomeUsuario, favoritos, album),
      );
      Notify.sucesso(PerfilTextos.top4Atualizado);
    } catch (erro) {
      const { title, description } = normalize(erro);

      Notify.erro(title, { descricao: description });
    }
  };

  return { adicionar };
};
