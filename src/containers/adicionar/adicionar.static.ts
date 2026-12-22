export const AdicionarTextos = {
  titulo: 'Adicionar',
  campo: 'Buscar álbuns',
  placeholder: 'Busque um álbum ou artista',
  dica: 'Digite pelo menos 2 letras.',
  carregando: 'Buscando',
  foraDoAr: 'A busca está fora do ar agora. Tente em alguns minutos.',
  vazio: {
    titulo: (busca: string) => `Nada encontrado para “${busca}”`,
    texto: 'Confira a grafia ou busque pelo artista.',
  },
  semConexao: {
    titulo: 'Sem conexão',
    texto:
      'Não conseguimos falar com o servidor. Confira sua internet e tente de novo.',
  },
  tentarDeNovo: 'Tentar de novo',
  maisResultados: 'Mais resultados',
  atribuicao:
    'Resultados do catálogo MusicBrainz. Capas via Cover Art Archive.',
};
