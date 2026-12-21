export const ConteudoPerfilStyles = {
  falha: { flex: 1, display: 'grid', placeItems: 'center' },
  aviso: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 2.5,
    py: 2,
    px: 3.5,
    borderRadius: 1,
    border: 1,
    borderColor: 'divider',
    bgcolor: 'background.paper',
    color: 'text.secondary',
  },
  avisoIcone: { color: 'error.main' },
  avisoTexto: { flex: 1, minWidth: 180, fontSize: '0.875rem' },
  avisoBotao: { minHeight: 44 },
};
