import { queryClient } from 'shared/lib';
import { VALIDADE_CATALOGO_MS } from './catalogo.constants';
import type { Album } from './catalogo.types';
import { podeRepetirCatalogo } from './catalogo.utils';
import { CatalogoApi } from './catalogoApi';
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

  /**
   * Pede o detalhe do álbum sem esperar nem avisar de erro: a API copia o álbum do MusicBrainz ao
   * responder, e quem grava o álbum depois (o top 4) não espera a cópia na hora de salvar.
   */
  copiarEmSegundoPlano: (mbid: string) =>
    void queryClient.prefetchQuery({
      queryKey: CatalogoQuery.useAlbum.queryKey(mbid),
      queryFn: () => CatalogoApi.album(mbid),
      staleTime: VALIDADE_CATALOGO_MS,
      retry: podeRepetirCatalogo,
    }),
};
