export const ContaTextos = {
  titulo: 'Conta',
  voltar: 'Voltar',
  sair: 'Sair',
  saindo: 'Saindo…',
  sairDeTodos: 'Sair de todos os dispositivos',
  confirmarSairDeTodos: {
    titulo: 'Sair de todos os dispositivos?',
    texto:
      'Você vai precisar entrar de novo em todos os aparelhos, inclusive neste.',
    confirmar: 'Sair de todos',
    perigo: true,
  },
  naoSaiuDeTodos: 'Não foi possível sair dos dispositivos agora',
  exportar: 'Exportar meus dados',
  exportando: 'Exportando…',
  exportado: (arquivo: string) => `Arquivo ${arquivo} baixado`,
  limiteExportacao: {
    titulo: 'Limite de exportações',
    texto: 'Dá para exportar até 5 vezes por dia. Tente de novo mais tarde.',
  },
  excluir: 'Excluir conta',
  exclusaoAgendada: 'Exclusão agendada para daqui a 7 dias',
  termos: 'Termos de Uso',
  privacidade: 'Política de Privacidade',
  sobreCatalogo: 'Sobre o catálogo (MusicBrainz)',
  novaAba: ' (abre em nova aba)',
  entrouComo: (email: string) => `Entrou como ${email}`,
};
