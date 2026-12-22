import { queryClient } from 'shared/lib';
import type { Album } from './catalogo.types';
import { CatalogoQuery } from './catalogoQuery';

export const Catalogo = {
  /**
   * Guarda o álbum no cache com o MBID dele. Um álbum mesclado no MusicBrainz responde pelo MBID
   * antigo com o novo: guardado assim, a rota com o MBID novo abre sem buscar de novo.
   */
  guardarAlbum: (album: Album) =>
    queryClient.setQueryData(
      CatalogoQuery.useAlbum.queryKey(album.mbid),
      album,
    ),
};
