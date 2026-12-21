import type { SxProps, Theme } from '@mui/material/styles';
import {
  ALTURA_BARRA_INFERIOR,
  LARGURA_BARRA_LATERAL,
  LARGURA_MAX_CONTEUDO,
} from './layouts.constants';

export const LayoutLogadoStyles = {
  moldura: {
    minHeight: '100dvh',
    display: { md: 'grid' },
    gridTemplateColumns: {
      md: `${LARGURA_BARRA_LATERAL}px minmax(0, 1fr)`,
    },
  },
  conteudo: (sub: boolean): SxProps<Theme> => ({
    minHeight: '100dvh',
    display: 'flex',
    flexDirection: 'column',
    gap: { xs: 6, md: 8 },
    pt: { xs: 7, md: 10 },
    // No celular, o fim da página não pode ficar atrás da barra inferior.
    pb: {
      xs: sub
        ? 7
        : `calc(${ALTURA_BARRA_INFERIOR + 28}px + env(safe-area-inset-bottom))`,
      md: 12,
    },
    px: {
      xs: 5,
      md: `max(48px, calc((100% - ${LARGURA_MAX_CONTEUDO}px) / 2))`,
    },
  }),
};
