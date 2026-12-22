export const EditarPerfilTextos = {
  titulo: 'Editar perfil',
  cancelar: 'Cancelar',
  salvar: 'Salvar',
  carregando: 'Carregando o perfil',
  trocarEm: (data: string) => `Você pode trocar de novo a partir de ${data}`,
  bio: {
    rotulo: 'Bio',
    erros: {
      muitoLongo: 'Até 160 caracteres',
      caractereInvalido: 'A bio tem um caractere que não dá para salvar',
    },
  },
  conta: 'Conta e privacidade',
  salvo: 'Perfil atualizado',
  top4: {
    albumNaoEncontrado: {
      titulo: 'Um álbum do top 4 não foi encontrado',
      texto: 'Remova-o e escolha de novo.',
    },
    favoritoRepetido: {
      titulo: 'Há um álbum repetido no top 4',
      texto: 'Remova um deles e salve de novo.',
    },
  },
  descartar: {
    titulo: 'Descartar as mudanças?',
    texto: 'O que você mudou no perfil vai se perder.',
    confirmar: 'Descartar',
    cancelar: 'Continuar editando',
    perigo: true,
  },
  semConexao: {
    titulo: 'Sem conexão',
    texto:
      'Não conseguimos falar com o servidor. Confira sua internet e tente de novo.',
  },
  tentarDeNovo: 'Tentar de novo',
};
