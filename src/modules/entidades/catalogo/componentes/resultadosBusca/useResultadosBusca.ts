import { normalize } from 'shared/errors';
import { Notify } from 'shared/ui/notify';
import { MIN_LETRAS } from '../../catalogo.constants';
import { CatalogoQuery } from '../../catalogoQuery';
import type {
  ResultadosBuscaProps,
  SituacaoBusca,
} from './resultadosBusca.types';
import { getResultados } from './resultadosBusca.utils';

/** A busca no catálogo de um texto, com "Mais resultados"; quem usa cuida do campo e da espera. */
export const useResultadosBusca = ({ texto, busca }: ResultadosBuscaProps) => {
  const curto = texto.trim().length < MIN_LETRAS;
  const pronta = busca.length >= MIN_LETRAS;
  const {
    data,
    error,
    refetch,
    isFetching,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = CatalogoQuery.useBusca(busca, { enabled: pronta });
  const resultados = getResultados(data?.pages);
  const falha = error ? normalize(error) : undefined;

  // Uma falha ao pedir mais resultados não tira da tela os que já vieram.
  let situacao: SituacaoBusca = 'resultados';
  if (curto) {
    situacao = 'dica';
  } else if (!pronta || (!data && !error)) {
    situacao = 'carregando';
  } else if (!data && falha?.kind === 'rede') {
    situacao = 'semConexao';
  } else if (!data && falha?.payload?.codigo === 'catalogoIndisponivel') {
    situacao = 'foraDoAr';
  } else if (!data) {
    situacao = 'erro';
  } else if (resultados.length === 0) {
    situacao = 'vazio';
  }

  const tentarDeNovo = () => void refetch();

  const maisResultados = async () => {
    const resposta = await fetchNextPage();

    if (resposta.isError) {
      const { title, description } = normalize(resposta.error);

      Notify.erro(title, { descricao: description });
    }
  };

  return {
    falha,
    situacao,
    isFetching,
    resultados,
    hasNextPage,
    tentarDeNovo,
    maisResultados,
    isFetchingNextPage,
  };
};
