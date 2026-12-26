import type { DadosPerfil } from '../../perfil.types';

export type EscutasRecentesProps = Pick<
  DadosPerfil,
  'escutasRecentes' | 'ehVoce' | 'nomeUsuario'
>;
