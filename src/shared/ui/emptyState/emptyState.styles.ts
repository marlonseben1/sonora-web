export const EmptyStateStyles = {
  caixa: { alignItems: 'center', textAlign: 'center', p: 4 },
  icone: {
    width: 104,
    height: 104,
    mb: 2,
    display: 'grid',
    placeItems: 'center',
    borderRadius: '50%',
    bgcolor: 'background.paper',
    border: 1,
    borderColor: 'divider',
    color: 'text.secondary',
    '& svg': { fontSize: 44 },
  },
  titulo: { fontSize: '1.5rem' },
  texto: { color: 'text.secondary', maxWidth: { xs: 290, md: 360 } },
  acoes: { pt: 3, minWidth: 220 },
};
