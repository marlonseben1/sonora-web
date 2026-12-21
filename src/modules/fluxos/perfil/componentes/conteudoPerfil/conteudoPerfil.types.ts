export type ConteudoPerfilProps = {
  /** Sem o "@". Maiúsculas não importam: a API ignora. */
  nomeUsuario: string;
};

/** Por que o perfil não pôde aparecer (só quando ainda não há perfil na tela). */
export type FalhaPerfil = 'semConexao' | 'naoEncontrado' | 'erro';
