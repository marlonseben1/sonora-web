import type { TextoErro } from './dialogEscuta.types';

export const DialogEscutaTextos = {
  registrar: 'Registrar escuta',
  editar: 'Editar escuta',
  ouvidoEm: 'Ouvido em',
  comentario: 'Comentário (opcional)',
  contador: (usados: number, maximo: number) => `${usados}/${maximo}`,
  cancelar: 'Cancelar',
  salvar: 'Salvar escuta',
  salvando: 'Salvando…',
  excluir: 'Excluir escuta',
  salva: 'Escuta salva',
  atualizada: 'Escuta atualizada',
  excluida: 'Escuta excluída',
  descartar: {
    titulo: 'Descartar as mudanças?',
    texto: 'O que você preencheu nesta escuta vai se perder.',
    confirmar: 'Descartar',
    cancelar: 'Continuar editando',
    perigo: true,
  },
  confirmarExclusao: {
    titulo: 'Excluir esta escuta?',
    texto: 'A nota e o comentário somem do seu diário. Não dá para desfazer.',
    confirmar: 'Excluir',
    perigo: true,
  },
  campos: {
    ouvidaEm: {
      obrigatorio: 'Escolha o dia em que você ouviu.',
      dataNoFuturo: 'A data não pode ser no futuro.',
      foraDoIntervalo: 'Escolha uma data a partir de 1900.',
    },
    nota: {
      obrigatorio: 'Escolha uma nota.',
      foraDoIntervalo: 'Escolha uma nota.',
    },
    comentario: {
      muitoLongo: 'Use até 500 caracteres.',
      caractereInvalido:
        'O comentário tem um caractere que não dá para salvar.',
    },
  } satisfies Record<string, Record<string, string>>,
  campoInvalido: 'Confira este campo.',
  erros: {
    escutaNaoEncontrada: {
      titulo: 'Essa escuta não existe mais',
      texto: 'Ela pode ter sido excluída em outro aparelho.',
    },
    albumNaoEncontrado: {
      titulo: 'Álbum não encontrado',
      texto: 'Ele pode ter saído do catálogo.',
    },
  } satisfies Record<string, TextoErro>,
};
