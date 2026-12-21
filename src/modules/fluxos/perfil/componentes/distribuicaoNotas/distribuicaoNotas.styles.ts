import type { SxProps, Theme } from '@mui/material/styles';
import { ALTURA_HISTOGRAMA } from './distribuicaoNotas.constants';

export const DistribuicaoNotasStyles = {
  secao: { display: 'flex', flexDirection: 'column', gap: 3 },
  quadro: {
    display: 'grid',
    gridTemplateColumns: 'auto auto 1fr',
    alignItems: 'end',
    gap: 4,
    p: 4,
    borderRadius: 1,
    bgcolor: 'background.paper',
    border: 1,
    borderColor: 'divider',
  },
  numero: {
    display: 'block',
    fontFamily: (tema) => tema.typography.h1.fontFamily,
    fontSize: '1.625rem',
    fontWeight: 700,
    lineHeight: 1.1,
    fontVariantNumeric: 'tabular-nums',
  } satisfies SxProps<Theme>,
  legenda: { fontSize: '0.75rem', color: 'text.secondary' },
  histograma: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '3px',
    height: ALTURA_HISTOGRAMA,
  },
  barra: (altura: number): SxProps<Theme> => ({
    flex: 1,
    height: altura,
    borderRadius: '3px 3px 0 0',
    bgcolor: 'nota.main',
    opacity: 0.9,
  }),
  escala: {
    display: 'flex',
    justifyContent: 'space-between',
    mt: 1,
    fontSize: '0.6875rem',
    color: 'text.secondary',
  },
};
