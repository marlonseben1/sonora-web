import type { SxProps, Theme } from '@mui/material/styles';

const linhaTexto: SxProps<Theme> = {
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
};

export const EditorTop4Styles = {
  secao: { display: 'flex', flexDirection: 'column', gap: 3 },
  lista: {
    m: 0,
    p: 0,
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  posicao: {
    display: 'flex',
    alignItems: 'center',
    gap: 3,
    minHeight: 68,
  },
  numero: {
    width: 16,
    flex: 'none',
    textAlign: 'center',
    fontWeight: 700,
    color: 'text.secondary',
  },
  capa: { width: 52, flex: 'none' },
  textos: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  nome: [linhaTexto, { fontWeight: 600 }] satisfies SxProps<Theme>,
  artista: [
    linhaTexto,
    { fontSize: '0.8125rem', color: 'text.secondary' },
  ] satisfies SxProps<Theme>,
  acao: { width: 44, height: 44, color: 'text.secondary' },
  adicionar: {
    flex: 1,
    minHeight: 52,
    gap: 2,
    justifyContent: 'flex-start',
    px: 4,
    borderRadius: 1,
    border: '1.5px dashed',
    borderColor: 'divider',
    color: 'text.secondary',
    font: 'inherit',
    '@media (hover: hover)': {
      '&:hover': { borderColor: 'text.secondary', color: 'text.primary' },
    },
  },
};
