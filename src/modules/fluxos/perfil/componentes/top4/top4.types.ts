import type { DadosPerfil } from '../../perfil.types';

export type Top4Props = Pick<DadosPerfil, 'favoritos' | 'ehVoce'> & {
  /** Como a tela pediu o perfil (é a chave da consulta, buscada de novo ao adicionar). */
  nomeUsuario: string;
};
