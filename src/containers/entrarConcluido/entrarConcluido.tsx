import { Sessao, SessaoStore } from 'modules/entidades/sessao';
import { Navigate, useSearchParams } from 'react-router';

/**
 * A API volta para cá depois do Google, com o cookie da sessão já gravado. O site só abre as rotas
 * depois de restaurar a sessão por esse cookie, então aqui ela já está resolvida.
 */
export const EntrarConcluido = () => {
  const status = SessaoStore((estado) => estado.status);
  const [params] = useSearchParams();
  const destino = Sessao.voltarParaSeguro(params.get('voltarPara')) ?? '/';

  if (status !== 'logado') {
    return <Navigate to="/entrar?erro=erroInterno" replace />;
  }
  return <Navigate to={destino} replace />;
};
