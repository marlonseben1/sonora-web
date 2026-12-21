import { useParams } from 'react-router';

/**
 * O roteador não casa um pedaço fixo dentro do segmento (`/@:nome`), então a rota pega o segmento
 * inteiro e aqui se confere o "@". Devolve o nome sem o "@", ou null quando o link não é de perfil.
 */
export const usePerfilPublico = () => {
  const { perfil = '' } = useParams();
  const nomeUsuario =
    perfil.startsWith('@') && perfil.length > 1 ? perfil.slice(1) : null;

  return { nomeUsuario };
};
