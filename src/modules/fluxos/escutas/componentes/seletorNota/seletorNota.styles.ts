import type { SxProps, Theme } from '@mui/material/styles';

export const SeletorNotaStyles = {
  caixa: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
  },
  // O controle real fica fora da vista; o anel de foco dele aparece em volta das estrelas.
  controle: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    m: '-1px',
    p: 0,
    border: 0,
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    '&:focus-visible + *': {
      outline: (tema) => `2px solid ${tema.palette.primary.main}`,
      outlineOffset: 2,
    },
  } satisfies SxProps<Theme>,
  estrelas: (desabilitado = false): SxProps<Theme> => ({
    display: 'flex',
    borderRadius: 1,
    cursor: desabilitado ? 'default' : 'pointer',
    opacity: desabilitado ? 0.6 : 1,
    // Toque rápido seguido não vira zoom no celular.
    touchAction: 'manipulation',
  }),
  dica: (erro: boolean): SxProps<Theme> => ({
    textAlign: 'center',
    fontSize: '0.8125rem',
    color: erro ? 'error.main' : 'text.secondary',
  }),
};
