import type { SxProps, Theme } from '@mui/material/styles';

const linhaTexto: SxProps<Theme> = {
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
};

export const AdicionarStyles = {
  pagina: {
    width: 1,
    maxWidth: 680,
    mx: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  titulo: { fontSize: '1.75rem' },
  campo: {
    '& .MuiOutlinedInput-root': { minHeight: 52 },
    '& .MuiInputAdornment-root': { color: 'text.secondary' },
    // O "x" nativo do campo de busca vem azul e fora do tema.
    '& input::-webkit-search-cancel-button': { appearance: 'none' },
  },
  dica: { textAlign: 'center', color: 'text.secondary', my: 6 },
  lista: {
    m: 0,
    p: 0,
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
  },
  linha: {
    display: 'flex',
    alignItems: 'center',
    gap: 3,
    minHeight: 64,
    py: 2,
    px: { md: 3 },
    mx: { md: -3 },
    borderRadius: { md: 1 },
    color: 'text.primary',
    textDecoration: 'none',
    '@media (hover: hover)': {
      '&:hover': { bgcolor: 'action.hover' },
    },
  },
  capa: { width: 48, flex: 'none' },
  textos: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  nome: [linhaTexto, { fontWeight: 600 }] satisfies SxProps<Theme>,
  detalhe: [
    linhaTexto,
    { fontSize: '0.8125rem', color: 'text.secondary' },
  ] satisfies SxProps<Theme>,
  seta: { color: 'text.secondary' },
  esqueletoLinha: { display: 'flex', alignItems: 'center', gap: 3, py: 2 },
  esqueletoTextos: { flex: 1 },
  esqueleto: { bgcolor: 'background.paper', transform: 'none' },
  aviso: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 2.5,
    py: 3,
    px: 3.5,
    borderRadius: 1,
    border: 1,
    borderColor: 'divider',
    bgcolor: 'background.paper',
    color: 'text.secondary',
    fontSize: '0.875rem',
  },
  avisoIcone: { color: 'error.main', fontSize: 20, mt: '1px' },
  maisResultados: { alignSelf: 'center', minWidth: 220 },
  atribuicao: {
    textAlign: 'center',
    fontSize: '0.75rem',
    color: 'text.secondary',
  },
};
