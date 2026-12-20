import { Sessao, SessaoStore } from 'modules/entidades/sessao';
import { UsuarioQuery } from 'modules/entidades/usuario';
import { Navigate, Outlet, useLocation } from 'react-router';
import { LoadingAtivo } from 'shared/ui/loading';
import { TelaErro } from './telaErro';

const PRIMEIRO_ACESSO = '/primeiro-acesso';

/** Raiz de todas as rotas: nenhuma tela aparece antes de saber se há sessão, para não piscar a errada. */
export const SessaoVerificada = () => {
  const status = SessaoStore((estado) => estado.status);
  const erro = SessaoStore((estado) => estado.erro);

  if (status === 'verificando') {
    return <LoadingAtivo />;
  }
  if (status === 'falhou') {
    return (
      <TelaErro erro={erro} tentarDeNovo={() => void Sessao.restaurar()} />
    );
  }
  return <Outlet />;
};

/** Rotas de quem já entrou: sem sessão vai para Entrar; com o primeiro acesso pendente, só ele. */
export const SoLogado = () => {
  const status = SessaoStore((estado) => estado.status);
  const saiu = SessaoStore((estado) => estado.saiu);
  const { search, pathname } = useLocation();

  if (status !== 'logado') {
    const voltarPara = Sessao.voltarParaSeguro(`${pathname}${search}`);
    const lembrar = !saiu && voltarPara && voltarPara !== '/';
    const destino = lembrar
      ? `/entrar?voltarPara=${encodeURIComponent(voltarPara)}`
      : '/entrar';

    return <Navigate to={destino} replace />;
  }
  return <ContaCarregada pathname={pathname} />;
};

const ContaCarregada = ({ pathname }: { pathname: string }) => {
  const { data, error, refetch } = UsuarioQuery.useMinhaConta();

  if (error) {
    return <TelaErro erro={error} tentarDeNovo={() => void refetch()} />;
  }
  if (!data) {
    return <LoadingAtivo />;
  }
  if (data.primeiroAcessoPendente && pathname !== PRIMEIRO_ACESSO) {
    return <Navigate to={PRIMEIRO_ACESSO} replace />;
  }
  if (!data.primeiroAcessoPendente && pathname === PRIMEIRO_ACESSO) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
};

/** Entrar só para quem não está logado. */
export const SoDeslogado = () => {
  const status = SessaoStore((estado) => estado.status);

  return status === 'logado' ? <Navigate to="/" replace /> : <Outlet />;
};
