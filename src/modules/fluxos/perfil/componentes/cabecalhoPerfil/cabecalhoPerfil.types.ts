import type { DadosPerfil } from '../../perfil.types';

export type CabecalhoPerfilProps = {
  perfil: Pick<DadosPerfil, 'nomeExibicao' | 'nomeUsuario' | 'bio' | 'ehVoce'>;
};
