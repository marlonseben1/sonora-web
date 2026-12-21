import { useMatch } from 'react-router';
import { normalize } from 'shared/errors';
import { PerfilQuery } from '../../perfilQuery';
import type { FalhaPerfil } from './conteudoPerfil.types';

/**
 * Busca o perfil e diz o que mostrar. Uma falha ao recarregar um perfil que já está na tela não o
 * tira dali: sem rede, ele ganha um aviso no topo.
 */
export const useConteudoPerfil = (nomeUsuario: string) => {
  const {
    data: perfil,
    error,
    refetch,
    isFetching,
  } = PerfilQuery.usePerfil(nomeUsuario);
  // No Meu perfil, "Voltar ao início" levaria à mesma página.
  const noInicio = useMatch('/') !== null;
  const { kind, statusCode } = error ? normalize(error) : {};

  let falha: FalhaPerfil | undefined;
  if (error && !perfil) {
    falha = 'erro';
    if (kind === 'rede') {
      falha = 'semConexao';
    }
    if (statusCode === 404) {
      falha = 'naoEncontrado';
    }
  }
  const avisoSemConexao = Boolean(perfil) && kind === 'rede';
  const semEscutas = perfil?.estatisticas.totalEscutas === 0;
  const tentarDeNovo = () => void refetch();

  return {
    falha,
    perfil,
    noInicio,
    semEscutas,
    isFetching,
    tentarDeNovo,
    avisoSemConexao,
  };
};
