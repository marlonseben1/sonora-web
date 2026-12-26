import { useNomeUsuarioDaRota } from 'modules/entidades/usuario';
import { ConteudoPerfil } from 'modules/fluxos/perfil';
import { Navigate } from 'react-router';

/** Perfil em `/@usuario`. Abrir o próprio `/@usuario` mostra o seu perfil, com Editar. */
export const PerfilPublico = () => {
  const nomeUsuario = useNomeUsuarioDaRota();

  return nomeUsuario ? (
    <ConteudoPerfil nomeUsuario={nomeUsuario} />
  ) : (
    <Navigate to="/" replace />
  );
};
