export const CabecalhoPerfilStyles = {
  cabecalho: { display: 'flex', alignItems: 'center', gap: 4 },
  nomes: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
  },
  nome: { fontSize: '1.5rem', lineHeight: 1.15, letterSpacing: 0 },
  usuario: { fontSize: '0.875rem', color: 'text.secondary' },
  bio: {
    mt: 1,
    fontSize: '0.875rem',
    color: 'text.secondary',
    whiteSpace: 'pre-line',
    overflowWrap: 'anywhere',
  },
  acoes: { display: 'flex', gap: 2 },
  pilula: {
    flex: 1,
    minHeight: 44,
    px: 3.5,
    borderRadius: 999,
    fontSize: '0.875rem',
    color: 'text.primary',
    borderColor: 'divider',
    '&:hover': { borderColor: 'divider', bgcolor: 'background.paper' },
  },
};
