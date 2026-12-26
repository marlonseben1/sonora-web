import { useParams } from 'react-router';

/**
 * O nome de usuário das rotas `/@usuario`. O roteador não casa um pedaço fixo dentro do segmento
 * (`/@:nome`), então a rota (`/:perfil`) pega o segmento inteiro e aqui se confere o "@". Devolve o
 * nome sem o "@", ou null quando o link não é de perfil.
 */
export const useNomeUsuarioDaRota = () => {
  const { perfil = '' } = useParams();

  return perfil.startsWith('@') && perfil.length > 1 ? perfil.slice(1) : null;
};
