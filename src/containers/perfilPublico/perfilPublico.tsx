import { ConteudoPerfil } from 'modules/fluxos/perfil';
import { Navigate } from 'react-router';
import { usePerfilPublico } from './usePerfilPublico';

/** Perfil em `/@usuario`. Abrir o próprio `/@usuario` mostra o seu perfil, com Editar. */
export const PerfilPublico = () => {
  const { nomeUsuario } = usePerfilPublico();

  return nomeUsuario ? (
    <ConteudoPerfil nomeUsuario={nomeUsuario} />
  ) : (
    <Navigate to="/" replace />
  );
};
