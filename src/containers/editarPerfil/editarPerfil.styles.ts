import type { SxProps, Theme } from '@mui/material/styles';

const esqueleto: SxProps<Theme> = {
  bgcolor: 'background.paper',
  transform: 'none',
  borderRadius: 1,
};

export const EditarPerfilStyles = {
  pagina: {
    width: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: { xs: 6, md: 8 },
    flex: 1,
  },
  // Celular: Cancelar, título no meio e Salvar. Desktop: título à esquerda, Cancelar e Salvar
  // (botão primário) à direita.
  cabecalho: {
    display: 'grid',
    gridTemplateColumns: { xs: '1fr auto 1fr', md: '1fr auto auto' },
    gridTemplateAreas: {
      xs: '"cancelar titulo salvar"',
      md: '"titulo cancelar salvar"',
    },
    alignItems: 'center',
    gap: { xs: 2, md: 3 },
  },
  cancelar: {
    gridArea: 'cancelar',
    justifySelf: 'start',
    color: 'text.primary',
    px: { xs: 2, md: 4 },
  },
  titulo: {
    gridArea: 'titulo',
    fontSize: { xs: '1.125rem', md: '1.75rem' },
    textAlign: { xs: 'center', md: 'left' },
  },
  salvar: { gridArea: 'salvar', justifySelf: 'end', px: { xs: 2, md: 5 } },
  // Celular: campos, top 4 e Conta, um embaixo do outro. Desktop: campos e Conta à esquerda, top 4
  // à direita.
  formulario: {
    display: 'grid',
    gap: { xs: 8, md: 10 },
    // minmax(0, …): sem ele, o título comprido de um álbum alarga a coluna além da tela.
    gridTemplateColumns: {
      xs: 'minmax(0, 1fr)',
      md: 'minmax(0, 1fr) minmax(0, 1fr)',
    },
    gridTemplateAreas: {
      xs: '"campos" "top4" "conta"',
      md: '"campos top4" "conta top4"',
    },
    alignContent: 'start',
    alignItems: 'start',
  },
  campos: {
    gridArea: 'campos',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  campo: { display: 'flex', flexDirection: 'column', gap: 1.5 },
  situacaoUsuario: (cor: string | undefined): SxProps<Theme> => ({
    display: 'block',
    color: cor,
  }),
  contador: { '& .MuiFormHelperText-root': { textAlign: 'right' } },
  top4: { gridArea: 'top4' },
  conta: {
    gridArea: 'conta',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 56,
    px: 4,
    borderRadius: 1,
    border: 1,
    borderColor: 'divider',
    bgcolor: 'background.paper',
    color: 'text.primary',
    font: 'inherit',
    fontWeight: 600,
    textDecoration: 'none',
    '@media (hover: hover)': {
      '&:hover': { bgcolor: 'action.hover' },
    },
  },
  contaSeta: { color: 'text.secondary' },
  esqueletos: {
    display: 'grid',
    gap: { xs: 8, md: 10 },
    gridTemplateColumns: {
      xs: 'minmax(0, 1fr)',
      md: 'minmax(0, 1fr) minmax(0, 1fr)',
    },
  },
  esqueletoColuna: { display: 'flex', flexDirection: 'column', gap: 6 },
  esqueletoCampo: [esqueleto, { height: 56 }] satisfies SxProps<Theme>,
  esqueletoBio: [esqueleto, { height: 104 }] satisfies SxProps<Theme>,
  esqueletoTop4: [esqueleto, { height: 60 }] satisfies SxProps<Theme>,
};
