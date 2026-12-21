export const ContaStyles = {
  pagina: {
    width: 1,
    maxWidth: 680,
    mx: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  cabecalho: { display: 'flex', alignItems: 'center', gap: 2, ml: -3 },
  voltar: { width: 44, height: 44, color: 'text.primary' },
  titulo: { fontSize: '1.375rem' },
  lista: {
    display: 'flex',
    flexDirection: 'column',
    borderRadius: 1,
    border: 1,
    borderColor: 'divider',
    bgcolor: 'background.paper',
    overflow: 'hidden',
  },
  sair: {
    justifyContent: 'flex-start',
    gap: 3,
    minHeight: 54,
    px: 4,
    fontSize: '0.9375rem',
    fontWeight: 500,
    '&:hover': { bgcolor: 'action.hover' },
    // A lista corta o que passa da borda: o anel de foco fica por dentro.
    '&:focus-visible': { outlineOffset: -2 },
    '&.Mui-disabled': { color: 'text.secondary' },
  },
};
