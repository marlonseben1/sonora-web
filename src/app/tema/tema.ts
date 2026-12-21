import { createTheme } from '@mui/material/styles';

// Cor própria das estrelas da nota e das barras da distribuição (fora das cores padrão do MUI).
declare module '@mui/material/styles' {
  interface Palette {
    nota: Palette['primary'];
  }
  interface PaletteOptions {
    nota?: PaletteOptions['primary'];
  }
}

const display = '"Space Grotesk", system-ui, sans-serif';
const primaria = '#F26B3A';

export const tema = createTheme({
  palette: {
    mode: 'dark',
    background: { default: '#14120F', paper: '#211D18' },
    divider: '#2E2922',
    text: { primary: '#F4EFE6', secondary: '#A89F90' },
    primary: { main: primaria, contrastText: '#14120F' },
    error: { main: '#FF7A6B' },
    success: { main: '#7BCB8A' },
    nota: { main: '#E9B949' },
  },
  shape: { borderRadius: 12 },
  spacing: 4,
  typography: {
    fontFamily: '"Inter Variable", system-ui, sans-serif',
    h1: {
      fontFamily: display,
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.05,
      letterSpacing: '-0.02em',
    },
    h2: { fontFamily: display, fontWeight: 700, fontSize: '1.75rem' },
    // Título de seção (Top 4, Notas, Escutas recentes).
    h3: { fontFamily: display, fontWeight: 500, fontSize: '1.125rem' },
    body1: { lineHeight: 1.45 },
    button: { textTransform: 'none', fontWeight: 600, fontSize: '0.9375rem' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*:focus-visible': {
          outline: `2px solid ${primaria}`,
          outlineOffset: 2,
        },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            transitionDuration: '0.01ms !important',
            scrollBehavior: 'auto !important',
          },
          '.MuiTouchRipple-childPulsate': { animation: 'none !important' },
        },
      },
    },
    // O ButtonBase zera o outline e ganharia do anel de foco global: aqui ele volta.
    MuiButtonBase: {
      styleOverrides: {
        root: {
          '&:focus-visible': {
            outline: `2px solid ${primaria}`,
            outlineOffset: 2,
          },
        },
      },
    },
    MuiSkeleton: {
      styleOverrides: {
        root: {
          '@media (prefers-reduced-motion: reduce)': {
            '&::after': { animation: 'none' },
          },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { minHeight: 48 } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.palette.background.paper,
          minHeight: 50,
          '&:hover:not(.Mui-focused):not(.Mui-error) .MuiOutlinedInput-notchedOutline':
            { borderColor: theme.palette.divider },
        }),
        notchedOutline: ({ theme }) => ({ borderColor: theme.palette.divider }),
        input: { fontSize: '1rem' },
      },
    },
    // Rótulo acima do campo (o papel "rotulo" do design system).
    MuiFormLabel: {
      styleOverrides: {
        root: ({ theme }) => ({
          fontSize: '0.8125rem',
          fontWeight: 600,
          color: theme.palette.text.secondary,
        }),
      },
    },
    MuiFormHelperText: {
      styleOverrides: { root: { marginInline: 0, fontSize: '0.78rem' } },
    },
  },
});
