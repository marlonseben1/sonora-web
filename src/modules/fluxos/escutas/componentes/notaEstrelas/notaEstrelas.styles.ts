import type { SxProps, Theme } from '@mui/material/styles';

export const NotaEstrelasStyles = {
  cincoEstrelas: { display: 'flex' },
  estrelas: (tamanho: number): SxProps<Theme> => ({
    position: 'relative',
    display: 'inline-flex',
    lineHeight: 0,
    verticalAlign: 'middle',
    '& svg': {
      width: tamanho,
      height: tamanho,
      strokeWidth: 1.6,
      strokeLinejoin: 'round',
      fill: 'none',
      stroke: (tema) => tema.palette.text.secondary,
    },
  }),
  cheias: (nota: number): SxProps<Theme> => ({
    position: 'absolute',
    insetBlock: 0,
    left: 0,
    width: `${nota * 10}%`,
    overflow: 'hidden',
    '&& svg': {
      flex: 'none',
      fill: (tema) => tema.palette.nota.main,
      stroke: (tema) => tema.palette.nota.main,
    },
  }),
};
