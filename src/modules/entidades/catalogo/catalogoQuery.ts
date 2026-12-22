import { useInfiniteQuery } from '@tanstack/react-query';
import { createQuery } from 'shared/queries';
import { VALIDADE_CATALOGO_MS } from './catalogo.constants';
import { podeRepetirCatalogo } from './catalogo.utils';
import { CatalogoApi } from './catalogoApi';

export const CatalogoQuery = {
  useAlbum: createQuery('album', CatalogoApi.album, {
    staleTime: VALIDADE_CATALOGO_MS,
    retry: podeRepetirCatalogo,
  }),

  /** Busca paginada: cada "Mais resultados" pede a página seguinte enquanto a API disser que há. */
  useBusca: (q: string, { enabled }: { enabled: boolean }) =>
    useInfiniteQuery({
      queryKey: ['busca', q],
      queryFn: ({ pageParam }) => CatalogoApi.buscar(q, pageParam),
      initialPageParam: 1,
      getNextPageParam: (ultima) =>
        ultima.temMais ? ultima.pagina + 1 : undefined,
      staleTime: VALIDADE_CATALOGO_MS,
      retry: podeRepetirCatalogo,
      enabled,
    }),
};
