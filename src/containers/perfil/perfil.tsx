import { UsuarioQuery } from 'modules/entidades/usuario';
import { ConteudoPerfil } from 'modules/fluxos/perfil';

/**
 * Meu perfil, na página inicial. A conta já está carregada e com nome de usuário: as guardas de
 * rota esperam por ela e mandam para o onboarding quem ainda não escolheu o nome.
 */
export const Perfil = () => {
  const { data: conta } = UsuarioQuery.useMinhaConta();

  return (
    conta?.nomeUsuario && <ConteudoPerfil nomeUsuario={conta.nomeUsuario} />
  );
};
