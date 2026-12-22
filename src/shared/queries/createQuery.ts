import { useQuery } from '@tanstack/react-query';

type Opcoes = {
  staleTime?: number;
  retry?: (falhas: number, erro: Error) => boolean;
};
type Uso = { enabled?: boolean };

/**
 * Cria o hook de uma query: `const useMinhaConta = createQuery('minhaConta', buscar)`. Com parâmetro,
 * cada valor tem o seu cache (`useDisponivel(valor, { enabled })`). `queryKey(params)` dá a chave,
 * para escritas atualizarem o cache com o que a API devolveu.
 */
export const createQuery = <T, P = void>(
  chave: string,
  buscar: (params: P) => Promise<T>,
  opcoes: Opcoes = {},
) => {
  const queryKey = (params: P) =>
    params === undefined ? [chave] : [chave, params];

  return Object.assign(
    (params: P, uso: Uso = {}) =>
      useQuery({
        queryKey: queryKey(params),
        queryFn: () => buscar(params),
        ...opcoes,
        ...uso,
      }),
    { queryKey },
  );
};
