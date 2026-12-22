import type { SxProps, Theme } from '@mui/material/styles';

const linhaTexto: SxProps<Theme> = {
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
};

const lista: SxProps<Theme> = {
  m: 0,
  p: 0,
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
};

export const DiarioStyles = {
  pagina: {
    width: 1,
    maxWidth: 680,
    mx: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    // O vazio ocupa o resto da tela, com a mensagem no meio.
    flex: 1,
  },
  titulo: { fontSize: '1.75rem' },
  vazio: { flex: 1, display: 'flex', alignItems: 'center' },
  meses: { display: 'flex', flexDirection: 'column', gap: 6 },
  mes: {
    fontSize: '1.25rem',
    fontWeight: 700,
    mb: 1,
  },
  dia: {
    // Título para o leitor de tela, mas com a fonte do texto, não a dos títulos.
    fontFamily: 'inherit',
    fontSize: '0.8125rem',
    fontWeight: 600,
    color: 'text.secondary',
    mt: 2,
  },
  lista,
  linha: {
    width: 1,
    display: 'flex',
    alignItems: 'center',
    gap: 3,
    minHeight: 64,
    py: 2,
    px: { md: 3 },
    mx: { md: -3 },
    borderRadius: { md: 1 },
    // O <button> não herda a fonte da página.
    font: 'inherit',
    color: 'text.primary',
    textAlign: 'left',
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
  artista: [
    linhaTexto,
    { fontSize: '0.8125rem', color: 'text.secondary' },
  ] satisfies SxProps<Theme>,
  comentario: { fontSize: 16, color: 'text.secondary', flex: 'none' },
  esqueletoLinha: { display: 'flex', alignItems: 'center', gap: 3, py: 2 },
  esqueletoTextos: { flex: 1 },
  esqueleto: { bgcolor: 'background.paper', transform: 'none' },
  avisoMais: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 3,
    py: 3,
    color: 'text.secondary',
    fontSize: '0.875rem',
    textAlign: 'center',
  },
};
