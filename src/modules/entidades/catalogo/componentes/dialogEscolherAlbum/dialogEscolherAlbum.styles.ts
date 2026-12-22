export const DialogEscolherAlbumStyles = {
  // Celular: tela cheia. Desktop: dialog centralizado de até 560 px, com a altura da tela.
  papel: {
    width: 1,
    maxWidth: { xs: 1, md: 560 },
    height: { md: 'calc(100% - 64px)' },
    m: { xs: 0, md: 8 },
    borderRadius: { xs: 0, md: '20px' },
    border: { md: 1 },
    borderColor: { md: 'divider' },
    backgroundImage: 'none',
  },
  topo: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    pt: { xs: 'calc(12px + env(safe-area-inset-top))', md: 4 },
    pb: 2,
    pl: { xs: 5, md: 6 },
    pr: { xs: 3, md: 4 },
  },
  titulo: { flex: 1, p: 0, fontSize: '1.375rem' },
  fechar: { width: 44, height: 44 },
  conteudo: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    pt: '4px !important',
    px: { xs: 5, md: 6 },
    pb: { xs: 'calc(24px + env(safe-area-inset-bottom))', md: 6 },
  },
};
