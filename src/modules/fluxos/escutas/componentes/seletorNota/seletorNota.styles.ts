import type { SxProps, Theme } from '@mui/material/styles';

export const SeletorNotaStyles = {
  caixa: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
  },
  estrelas: {
    display: 'flex',
    borderRadius: 1,
    cursor: 'pointer',
    // Toque rápido seguido não vira zoom no celular.
    touchAction: 'manipulation',
  },
  dica: (erro: boolean): SxProps<Theme> => ({
    textAlign: 'center',
    fontSize: '0.8125rem',
    color: erro ? 'error.main' : 'text.secondary',
  }),
};
