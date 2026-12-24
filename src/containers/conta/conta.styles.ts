import type { SxProps, Theme } from '@mui/material/styles';

const item: SxProps<Theme> = {
  width: 1,
  justifyContent: 'flex-start',
  gap: 3,
  minHeight: 54,
  px: 4,
  fontSize: '0.9375rem',
  fontWeight: 500,
  color: 'text.primary',
  textAlign: 'left',
  // A borda fica no item, e não na lista: o ButtonBase zera a borda e ganharia de um seletor da lista.
  borderBottom: 1,
  borderColor: 'divider',
  '&:last-of-type': { borderBottom: 0 },
  // A lista corta o que passa da borda: o anel de foco fica por dentro.
  '&:focus-visible': { outlineOffset: -2 },
  '&.Mui-disabled': { color: 'text.secondary' },
  '@media (hover: hover)': { '&:hover': { bgcolor: 'action.hover' } },
};

export const ContaStyles = {
  pagina: {
    width: 1,
    maxWidth: 680,
    mx: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  cabecalho: { display: 'flex', alignItems: 'center', gap: 2, ml: -3 },
  voltar: { width: 44, height: 44, color: 'text.primary' },
  titulo: { fontSize: '1.375rem' },
  lista: {
    display: 'flex',
    flexDirection: 'column',
    borderRadius: 1,
    border: 1,
    borderColor: 'divider',
    bgcolor: 'background.paper',
    overflow: 'hidden',
  },
  item,
  perigo: [item, { color: 'error.main' }] satisfies SxProps<Theme>,
  rotulo: { flex: 1 },
  seta: { color: 'text.secondary' },
  email: {
    m: 0,
    fontSize: '0.8125rem',
    color: 'text.secondary',
    textAlign: 'center',
    overflowWrap: 'anywhere',
  },
};
