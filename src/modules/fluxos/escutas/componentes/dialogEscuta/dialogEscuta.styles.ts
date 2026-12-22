import type { SxProps, Theme } from '@mui/material/styles';

export const DialogEscutaStyles = {
  // Celular: folha presa embaixo. Desktop: dialog centralizado de até 480 px.
  container: { alignItems: { xs: 'flex-end', md: 'center' } },
  papel: {
    width: 1,
    maxWidth: { xs: 1, md: 480 },
    m: { xs: 0, md: 8 },
    maxHeight: { xs: '92%', md: 'calc(100% - 64px)' },
    borderRadius: { xs: '24px 24px 0 0', md: '20px' },
    borderStyle: 'solid',
    borderColor: 'divider',
    borderWidth: { xs: '1px 0 0', md: '1px' },
    backgroundImage: 'none',
  },
  formulario: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    pt: { xs: 3, md: 6 },
    px: { xs: 5, md: 6 },
    pb: { xs: 'calc(24px + env(safe-area-inset-bottom))', md: 6 },
  },
  alca: {
    display: { md: 'none' },
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: '2px',
    bgcolor: 'divider',
  },
  titulo: { p: 0, fontSize: '1.375rem' },
  subtitulo: { fontSize: '0.875rem', color: 'text.secondary' },
  data: {
    display: 'flex',
    alignItems: 'center',
    gap: 2.5,
    minHeight: 60,
    px: 3.5,
    borderRadius: 1,
    border: 1,
    borderColor: 'divider',
    bgcolor: 'background.default',
    cursor: 'pointer',
    '&:focus-within': { borderColor: 'primary.main' },
    '& > svg': { color: 'text.secondary' },
  },
  dataTexto: { flex: 1, display: 'flex', flexDirection: 'column' },
  dataRotulo: { fontSize: '0.75rem', color: 'text.secondary' },
  dataCampo: {
    fontSize: '0.9375rem',
    fontWeight: 600,
    colorScheme: 'dark',
    '& input': { p: 0 },
  },
  erroCampo: { mt: -2 },
  comentario: {
    '& .MuiOutlinedInput-root': { bgcolor: 'background.default' },
    // Sem erro, o texto embaixo é o contador, à direita.
    '& .MuiFormHelperText-root:not(.Mui-error)': {
      textAlign: 'right',
      color: 'text.secondary',
    },
  },
  botoes: { display: 'flex', gap: 2.5 },
  cancelar: { flex: 1 },
  salvar: { flex: 1.3 },
  excluir: {
    borderColor: 'divider',
    color: 'error.main',
    '&:hover': { borderColor: 'error.main' },
  } satisfies SxProps<Theme>,
};
