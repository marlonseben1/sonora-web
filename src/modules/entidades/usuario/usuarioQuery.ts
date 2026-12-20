import { createQuery } from 'shared/queries';
import { UsuarioApi } from './usuarioApi';

export const UsuarioQuery = {
  // A conta só muda pelas escritas deste site (primeiro acesso, editar perfil, aceitar termos), que
  // atualizam o cache com a conta que a API devolve: buscar de novo a cada tela seria repetido.
  useMinhaConta: createQuery('minhaConta', UsuarioApi.minhaConta, {
    staleTime: Number.POSITIVE_INFINITY,
  }),
};
