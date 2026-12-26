import { useEffect, useEffectEvent, useRef } from 'react';
import { normalize } from 'shared/errors';
import { MARGEM_ANTES_DO_FIM } from './listaDiario.constants';
import type { ListaDiarioProps, SituacaoDiario } from './listaDiario.types';
import { getEscutas, getMeses } from './listaDiario.utils';

/**
 * Diário com rolagem infinita: quando o fim da lista se aproxima, pede a página seguinte. Se ela
 * falhar, para de pedir sozinho e mostra "Tentar de novo" no fim.
 */
export const useListaDiario = (diario: ListaDiarioProps['diario']) => {
  const {
    data,
    error,
    refetch,
    isFetching,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = diario;
  const fim = useRef<HTMLDivElement>(null);
  const escutas = getEscutas(data?.pages);
  const meses = getMeses(escutas);
  const falha = error ? normalize(error) : undefined;
  // Só com nada a caminho: pedir a página seguinte cancelaria a busca do diário inteiro que uma
  // edição dispara, e a lista ficaria com os dados de antes.
  const esperandoFim = hasNextPage && !isFetching && !isFetchNextPageError;
  // Ao tentar de novo, o erro anterior só sai quando a página chega: até lá, só o esqueleto.
  const falhouMais = isFetchNextPageError && !isFetchingNextPage;

  const carregarMais = useEffectEvent(() => void fetchNextPage());

  // Recriado a cada página: se o fim ainda estiver à vista, o observador já avisa de cara.
  useEffect(() => {
    const elemento = fim.current;

    if (!esperandoFim || !elemento) {
      return;
    }
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada?.isIntersecting) {
          carregarMais();
        }
      },
      { rootMargin: MARGEM_ANTES_DO_FIM },
    );

    observador.observe(elemento);
    return () => observador.disconnect();
  }, [esperandoFim]);

  // Uma falha ao buscar de novo não tira da tela o que já veio.
  let situacao: SituacaoDiario = 'lista';
  if (!data && !error) {
    situacao = 'carregando';
  } else if (!data && falha?.kind === 'rede') {
    situacao = 'semConexao';
  } else if (!data) {
    situacao = 'erro';
  } else if (escutas.length === 0) {
    situacao = 'vazio';
  }

  const tentarDeNovo = () => void refetch();

  const tentarMais = () => void fetchNextPage();

  return {
    fim,
    meses,
    falha,
    situacao,
    falhouMais,
    isFetching,
    tentarMais,
    hasNextPage,
    tentarDeNovo,
    isFetchingNextPage,
  };
};
