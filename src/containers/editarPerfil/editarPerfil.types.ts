import type { AlbumFavorito } from 'modules/entidades/usuario';

export type CamposPerfil = {
  nomeExibicao: string;
  nomeUsuario: string;
  bio: string;
  top4: AlbumFavorito[];
};

/** O que a tela mostra enquanto o top 4 não chega. */
export type SituacaoEditarPerfil =
  'carregando' | 'semConexao' | 'erro' | 'pronto';

/** Falha ao salvar que não é de um campo: vira toast. */
export type Aviso = { titulo: string; texto: string };
