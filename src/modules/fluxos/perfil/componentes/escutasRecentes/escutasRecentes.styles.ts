import type { SxProps, Theme } from '@mui/material/styles';
import {
  LARGURA_CARTAO_CELULAR,
  RECENTES_NO_CELULAR,
} from './escutasRecentes.constants';

const linha: SxProps<Theme> = {
  fontSize: '0.75rem',
  color: 'text.secondary',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
};

export const EscutasRecentesStyles = {
  secao: { display: 'flex', flexDirection: 'column', gap: 3 },
  verDiario: {
    position: 'relative',
    fontSize: '0.875rem',
    fontWeight: 500,
    // Área de toque de 44 px sem mudar o tamanho do texto no título.
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: '-12px -8px',
    },
  },
  lista: {
    m: 0,
    listStyle: 'none',
    display: { xs: 'flex', md: 'grid' },
    // Celular: encosta nas bordas da tela e para cartão a cartão.
    gap: { xs: 3, md: '20px 16px' },
    overflowX: { xs: 'auto', md: 'visible' },
    // Folga em volta para o anel de foco não ser cortado pela rolagem.
    mx: { xs: -5, md: 0 },
    px: { xs: 5, md: 0 },
    my: { xs: -1, md: 0 },
    py: { xs: 1, md: 0 },
    scrollSnapType: { xs: 'x mandatory', md: 'none' },
    scrollPaddingInline: { xs: 20 },
    scrollbarWidth: 'none',
    '&::-webkit-scrollbar': { display: 'none' },
    gridTemplateColumns: { md: 'repeat(auto-fill, minmax(110px, 1fr))' },
  },
  item: (posicao: number): SxProps<Theme> => ({
    flex: 'none',
    width: { xs: LARGURA_CARTAO_CELULAR, md: 'auto' },
    scrollSnapAlign: 'start',
    display: {
      xs: posicao < RECENTES_NO_CELULAR ? 'block' : 'none',
      md: 'block',
    },
  }),
  cartao: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    color: 'text.primary',
    textDecoration: 'none',
    '& > :first-of-type': {
      mb: 1,
      transition: 'transform .15s',
    },
    '@media (hover: hover)': {
      '&:hover > :first-of-type': { transform: 'translateY(-2px)' },
    },
  },
  titulo: {
    fontSize: '0.875rem',
    fontWeight: 600,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  linha,
  linhaNota: [
    linha,
    { display: 'flex', alignItems: 'center', gap: 1.5 },
  ] satisfies SxProps<Theme>,
};
