export const DiarioPublicoStyles = {
  pagina: {
    width: 1,
    maxWidth: 680,
    mx: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    // O vazio ocupa o resto da tela, com a mensagem no meio.
    flex: 1,
  },
  naoEncontrado: { flex: 1, display: 'grid', placeItems: 'center' },
  cabecalho: { display: 'flex', alignItems: 'center', gap: 2, ml: -3 },
  voltar: { width: 44, height: 44, color: 'text.primary' },
  titulo: { fontSize: '1.375rem' },
  pessoa: {
    position: 'relative',
    fontSize: '0.875rem',
    // Área de toque de 44 px sem mudar o tamanho do texto no cabeçalho.
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: '-4px -8px -20px',
    },
  },
};
