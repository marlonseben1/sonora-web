import type { SxProps, Theme } from '@mui/material/styles';
import { TAMANHO_TOP4 } from './top4.constants';

const livre: SxProps<Theme> = {
  aspectRatio: '1',
  display: 'grid',
  placeItems: 'center',
  borderRadius: '6px',
  border: '1.5px dashed',
  borderColor: 'divider',
  color: 'text.secondary',
};

export const Top4Styles = {
  secao: { display: 'flex', flexDirection: 'column', gap: 3 },
  lista: {
    m: 0,
    p: 0,
    listStyle: 'none',
    display: 'grid',
    gridTemplateColumns: `repeat(${TAMANHO_TOP4}, minmax(0, 1fr))`,
    gap: '10px',
  },
  album: {
    display: 'block',
    color: 'inherit',
    textDecoration: 'none',
  },
  albumTitulo: {
    mt: 1.5,
    fontSize: '0.75rem',
    lineHeight: 1.3,
    maxHeight: 32,
    overflow: 'hidden',
  },
  livre,
  livreAdicionar: [
    livre,
    {
      width: 1,
      '&:hover': {
        borderColor: 'text.secondary',
        color: 'text.primary',
      },
    },
  ] satisfies SxProps<Theme>,
};
