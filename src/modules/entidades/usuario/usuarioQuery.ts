import { createQuery } from 'shared/queries';
import { UsuarioApi } from './usuarioApi';

export const UsuarioQuery = {
  // A conta só muda pelas escritas deste site (onboarding, editar perfil, aceitar termos), que
  // atualizam o cache com a conta que a API devolve: buscar de novo a cada tela seria repetido.
  useMinhaConta: createQuery('minhaConta', UsuarioApi.minhaConta, {
    staleTime: Number.POSITIVE_INFINITY,
  }),

  // Outra pessoa pode escolher o nome a qualquer momento: a resposta vale só por um tempo curto.
  useNomeUsuarioDisponivel: createQuery(
    'nomeUsuarioDisponivel',
    UsuarioApi.nomeUsuarioDisponivel,
    { staleTime: 30_000 },
  ),

  /** Meu top 4, em ordem e sem buracos. */
  useFavoritos: createQuery('favoritos', UsuarioApi.favoritos),
};
