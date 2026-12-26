export const DiarioPublicoTextos = {
  voltar: 'Voltar',
  titulo: 'Diário',
  vazio: {
    titulo: 'Nenhuma escuta ainda',
    texto: (nomeUsuario: string) =>
      `Quando @${nomeUsuario} registrar um álbum, as escutas aparecem aqui.`,
  },
  naoEncontrado: {
    titulo: 'Perfil não encontrado',
    texto:
      'Esse link não leva a ninguém. Pode ter um erro de digitação ou a conta foi excluída.',
    acao: 'Voltar ao início',
  },
};
