import type { SxProps, Theme } from '@mui/material/styles';

export const DialogConfirmacaoStyles = {
  papel: {
    width: 1,
    maxWidth: 440,
    m: 6,
    p: 5,
    gap: 3,
    borderRadius: '18px',
    border: 1,
    borderColor: 'divider',
    backgroundImage: 'none',
  },
  titulo: { p: 0, fontSize: '1.25rem' },
  texto: { p: 0 },
  botoes: {
    p: 0,
    pt: 1,
    gap: 2.5,
    '& > *': { flex: 1 },
    // O DialogActions separa os botões com margem; aqui quem separa é o gap.
    '& > :not(style) ~ :not(style)': { ml: 0 },
  },
  /** Ação destrutiva no fundo de erro; as outras no primário do tema. */
  confirmar: (perigo = false): SxProps<Theme> =>
    perigo
      ? {
          bgcolor: 'error.main',
          color: 'background.default',
          '&:hover': { bgcolor: 'error.main' },
        }
      : {},
};
