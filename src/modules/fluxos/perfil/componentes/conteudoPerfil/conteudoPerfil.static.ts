export const ConteudoPerfilTextos = {
  vazioVoce: {
    titulo: 'Comece pelo primeiro álbum',
    texto:
      'Registre o que você ouvir e seu perfil ganha notas, estatísticas e um diário.',
    acao: 'Registrar minha primeira escuta',
  },
  vazioOutro: {
    titulo: 'Nenhuma escuta ainda',
    texto: (nome: string) =>
      `Quando ${nome} registrar um álbum, as notas e as escutas aparecem aqui.`,
  },
  avisoSemConexao: 'Sem conexão. Mostrando o que já estava carregado.',
  semConexao: {
    titulo: 'Sem conexão',
    texto:
      'Não conseguimos falar com o servidor. Confira sua internet e tente de novo.',
  },
  erro: {
    titulo: 'Algo deu errado',
    texto: 'O problema foi do nosso lado. Tente de novo em instantes.',
  },
  naoEncontrado: {
    titulo: 'Perfil não encontrado',
    texto:
      'Esse link não leva a ninguém. Pode ter um erro de digitação ou a conta foi excluída.',
  },
  tentarDeNovo: 'Tentar de novo',
  voltarAoInicio: 'Voltar ao início',
};
