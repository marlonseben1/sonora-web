import { useQuery } from '@tanstack/react-query';

type Opcoes = { staleTime?: number };

/** Cria o hook de uma query sem parâmetros: `const useMinhaConta = createQuery('minhaConta', buscar)`. */
export const createQuery = <T>(
  chave: string,
  buscar: () => Promise<T>,
  opcoes: Opcoes = {},
) => {
  const queryKey = [chave];

  return () => useQuery({ queryKey, queryFn: buscar, ...opcoes });
};
