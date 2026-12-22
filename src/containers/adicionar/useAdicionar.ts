import { CatalogoQuery } from 'modules/entidades/catalogo';
import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useSearchParams } from 'react-router';
import { normalize } from 'shared/errors';
import { Notify } from 'shared/ui/notify';
import { ESPERA_BUSCA_MS, MIN_LETRAS } from './adicionar.constants';
import type { SituacaoBusca } from './adicionar.types';
import { getResultados } from './adicionar.utils';

/**
 * Busca no catálogo enquanto a pessoa digita. O texto buscado fica na URL (`?q=`), trocando a
 * entrada do histórico em vez de criar outra: voltar do Álbum reabre a mesma busca.
 */
export const useAdicionar = () => {
  const [parametros, setParametros] = useSearchParams();
  const q = parametros.get('q') ?? '';
  const [texto, setTexto] = useState(q);
  const campo = useRef<HTMLInputElement>(null);
  const busca = q.trim();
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

  useEffect(() => {
    if (texto === q) {
      return;
    }
    const espera = setTimeout(
      () => setParametros(texto ? { q: texto } : {}, { replace: true }),
      ESPERA_BUSCA_MS,
    );

    return () => clearTimeout(espera);
  }, [texto, q, setParametros]);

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

  const digitar = (evento: ChangeEvent<HTMLInputElement>) =>
    setTexto(evento.target.value);

  // Enter busca na hora e fecha o teclado do celular, para ver os resultados.
  const enviar = (evento: FormEvent) => {
    evento.preventDefault();
    setParametros(texto ? { q: texto } : {}, { replace: true });
    campo.current?.blur();
  };

  const tentarDeNovo = () => void refetch();

  const maisResultados = async () => {
    const resposta = await fetchNextPage();

    if (resposta.isError) {
      const { title, description } = normalize(resposta.error);

      Notify.erro(title, { descricao: description });
    }
  };

  return {
    busca,
    campo,
    falha,
    texto,
    enviar,
    digitar,
    situacao,
    isFetching,
    resultados,
    hasNextPage,
    tentarDeNovo,
    maisResultados,
    isFetchingNextPage,
  };
};
