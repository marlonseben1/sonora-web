export const DialogExcluirContaStyles = {
  papel: {
    width: 1,
    maxWidth: 440,
    m: 6,
    p: 5,
    borderRadius: '18px',
    border: 1,
    borderColor: 'divider',
    backgroundImage: 'none',
  },
  formulario: { display: 'flex', flexDirection: 'column', gap: 3 },
  titulo: { p: 0, fontSize: '1.25rem' },
  conteudo: { p: 0, display: 'flex', flexDirection: 'column', gap: 4 },
  campo: { display: 'flex', flexDirection: 'column', gap: 2 },
  nome: { fontWeight: 700, color: 'text.primary' },
  botoes: {
    p: 0,
    pt: 1,
    gap: 2.5,
    '& > *': { flex: 1 },
    // O DialogActions separa os botões com margem; aqui quem separa é o gap.
    '& > :not(style) ~ :not(style)': { ml: 0 },
  },
  excluir: {
    bgcolor: 'error.main',
    color: 'background.default',
    '&:hover': { bgcolor: 'error.main' },
  },
};
