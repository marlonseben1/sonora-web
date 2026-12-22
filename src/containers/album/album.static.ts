export const AlbumTextos = {
  topo: 'Álbum',
  voltar: 'Voltar',
  carregando: 'Carregando o álbum',
  registrar: 'Registrar escuta',
  suasEscutas: 'Suas escutas',
  notaAtual: 'Sua nota atual',
  escutasNaoCarregaram: 'Não deu para carregar suas escutas deste álbum.',
  faixas: 'Faixas',
  disco: (numero: number) => `Disco ${numero}`,
  semDuracao: '–',
  hoje: 'Hoje',
  ontem: 'Ontem',
  tentarDeNovo: 'Tentar de novo',
  voltarAoInicio: 'Voltar ao início',
  semConexao: {
    titulo: 'Sem conexão',
    texto:
      'Não conseguimos falar com o servidor. Confira sua internet e tente de novo.',
  },
  naoEncontrado: {
    titulo: 'Álbum não encontrado',
    texto:
      'Esse link não leva a nenhum álbum. Pode ter um erro de digitação ou ele saiu do catálogo.',
  },
  foraDoAr: {
    titulo: 'Catálogo fora do ar',
    texto: 'O MusicBrainz não respondeu agora. Tente em alguns minutos.',
  },
};
