import type { SxProps, Theme } from '@mui/material/styles';
import { LARGURA_CARTAO_CELULAR } from '../escutasRecentes/escutasRecentes.constants';

const bloco: SxProps<Theme> = {
  bgcolor: 'background.paper',
  transform: 'none',
};

export const EsqueletoPerfilStyles = {
  cabecalho: { display: 'flex', alignItems: 'center', gap: 4 },
  nomes: { flex: 1 },
  bloco,
  pilula: [bloco, { borderRadius: 999 }] satisfies SxProps<Theme>,
  top4: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    gap: '10px',
  },
  capaTop4: [bloco, { aspectRatio: '1' }] satisfies SxProps<Theme>,
  recentes: {
    display: { xs: 'flex', md: 'grid' },
    gap: { xs: 3, md: '20px 16px' },
    overflow: 'hidden',
    gridTemplateColumns: {
      md: 'repeat(auto-fill, minmax(110px, 1fr))',
    },
  },
  capaRecente: [
    bloco,
    {
      flex: 'none',
      width: { xs: LARGURA_CARTAO_CELULAR, md: 'auto' },
      aspectRatio: '1',
    },
  ] satisfies SxProps<Theme>,
};
