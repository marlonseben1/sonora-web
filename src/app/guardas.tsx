import { Sessao, SessaoStore } from 'modules/entidades/sessao';
import { UsuarioQuery } from 'modules/entidades/usuario';
import { Navigate, Outlet, useLocation } from 'react-router';
import { LoadingAtivo } from 'shared/ui/loading';
import { ROTA_ONBOARDING } from './app.constants';
import { TelaErro } from './telaErro';

/** Destino que guarda a página aberta, para voltar a ela depois (menos a inicial, que é o padrão). */
const guardandoPagina = (destino: string, pagina: string) => {
  const voltarPara = Sessao.voltarParaSeguro(pagina);

  return voltarPara && voltarPara !== '/'
    ? `${destino}?voltarPara=${encodeURIComponent(voltarPara)}`
    : destino;
};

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

/** Rotas de quem já entrou: sem sessão vai para Entrar; com o onboarding pendente, só ele. */
export const SoLogado = () => {
  const status = SessaoStore((estado) => estado.status);
  const saiu = SessaoStore((estado) => estado.saiu);
  const { search, pathname } = useLocation();

  if (status !== 'logado') {
    // Depois de Sair, entrar de novo começa do perfil, não da última página.
    const destino = saiu
      ? '/entrar'
      : guardandoPagina('/entrar', `${pathname}${search}`);

    return <Navigate to={destino} replace />;
  }
  return <ContaCarregada pathname={pathname} search={search} />;
};

type PropsConta = { pathname: string; search: string };

const ContaCarregada = ({ pathname, search }: PropsConta) => {
  const { data, error, refetch } = UsuarioQuery.useMinhaConta();

  if (error) {
    return <TelaErro erro={error} tentarDeNovo={() => void refetch()} />;
  }
  if (!data) {
    return <LoadingAtivo />;
  }
  if (data.primeiroAcessoPendente && pathname !== ROTA_ONBOARDING) {
    const destino = guardandoPagina(ROTA_ONBOARDING, `${pathname}${search}`);

    return <Navigate to={destino} replace />;
  }
  if (!data.primeiroAcessoPendente && pathname === ROTA_ONBOARDING) {
    // Depois do onboarding, segue para a página que a pessoa abriu antes.
    const voltarPara = new URLSearchParams(search).get('voltarPara');

    return <Navigate to={Sessao.voltarParaSeguro(voltarPara) ?? '/'} replace />;
  }
  return <Outlet />;
};

/** Entrar só para quem não está logado. */
export const SoDeslogado = () => {
  const status = SessaoStore((estado) => estado.status);

  return status === 'logado' ? <Navigate to="/" replace /> : <Outlet />;
};
