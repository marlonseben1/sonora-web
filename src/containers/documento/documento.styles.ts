export const DocumentoStyles = {
  // Fora da moldura logada: abre também para quem ainda não entrou.
  pagina: {
    width: 1,
    maxWidth: 680,
    minHeight: '100dvh',
    mx: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    px: 5,
    pt: { xs: 'calc(28px + env(safe-area-inset-top))', md: 10 },
    pb: { xs: 'calc(28px + env(safe-area-inset-bottom))', md: 12 },
  },
  cabecalho: { display: 'flex', alignItems: 'center', gap: 2, ml: -3 },
  voltar: { width: 44, height: 44, color: 'text.primary' },
  titulo: { fontSize: '1.375rem' },
};
