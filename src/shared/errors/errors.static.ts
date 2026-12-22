type Texto = { title: string; description: string };

export const ErrosTextos = {
  rede: {
    title: 'Sem conexão',
    description: 'Confira sua internet e tente de novo.',
  },
  desconhecido: {
    title: 'Algo deu errado',
    description: 'Tente de novo em alguns instantes.',
  },
  codigos: {
    naoAutenticado: {
      title: 'Sua sessão acabou',
      description: 'Entre de novo para continuar.',
    },
    sessaoRevogada: {
      title: 'Sua sessão acabou',
      description: 'Entre de novo para continuar.',
    },
    origemNaoPermitida: {
      title: 'Acesso bloqueado',
      description: 'Abra a Sonora pelo endereço oficial e tente de novo.',
    },
    limiteRequisicoes: {
      title: 'Muitas tentativas',
      description: 'Espere um pouco e tente de novo.',
    },
    catalogoIndisponivel: {
      title: 'Catálogo fora do ar',
      description:
        'O MusicBrainz não respondeu agora. Tente em alguns minutos.',
    },
    erroInterno: {
      title: 'Algo deu errado',
      description: 'Tente de novo em alguns instantes.',
    },
  } satisfies Record<string, Texto>,
};
