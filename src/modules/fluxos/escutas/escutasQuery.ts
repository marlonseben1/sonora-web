import { useInfiniteQuery } from '@tanstack/react-query';
import { createQuery } from 'shared/queries';
import { EscutasApi } from './escutasApi';

const CHAVE_DIARIO = ['diario'];

export const EscutasQuery = {
  /** Suas escutas de um álbum e a nota atual (a da escuta mais recente). */
  useDoAlbum: createQuery('escutasDoAlbum', EscutasApi.doAlbum),

  /** Meu diário, da escuta mais recente para a mais antiga; cada página traz o cursor da seguinte. */
  useDiario: Object.assign(
    () =>
      useInfiniteQuery({
        queryKey: CHAVE_DIARIO,
        queryFn: ({ pageParam }) => EscutasApi.diario(pageParam),
        initialPageParam: undefined as string | undefined,
        getNextPageParam: (ultima) => ultima.proximoCursor ?? undefined,
      }),
    { queryKey: CHAVE_DIARIO },
  ),

  /** O diário de outra pessoa, nas mesmas páginas do meu. */
  useDiarioDe: (nomeUsuario: string) =>
    useInfiniteQuery({
      queryKey: ['diarioDe', nomeUsuario],
      queryFn: ({ pageParam }) => EscutasApi.diarioDe(nomeUsuario, pageParam),
      initialPageParam: undefined as string | undefined,
      getNextPageParam: (ultima) => ultima.proximoCursor ?? undefined,
    }),
};
