import type { SxProps, Theme } from '@mui/material/styles';
import {
  ALTURA_BARRA_INFERIOR,
  LARGURA_BARRA_LATERAL,
} from './layouts.constants';

// Tudo o que muda por tamanho vai como valor { xs, md }. Uma chave de media query solta teria o
// mesmo nome da que o MUI gera para esses valores, e uma apagaria a outra; pelo mesmo motivo, quem
// sobrescreve um valor { md } do `item` também usa { md }.

const soCelular: SxProps<Theme> = { display: { md: 'none' } };
const soDesktop: SxProps<Theme> = { display: { xs: 'none', md: 'flex' } };

// O NavLink marca o item da página aberta com aria-current="page"; o estilo segue esse atributo e
// o `data-origem` (no Álbum, o item de onde ele foi aberto).
const item: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  color: 'text.secondary',
  textDecoration: 'none',
  flexDirection: { xs: 'column', md: 'row' },
  justifyContent: { xs: 'center', md: 'flex-start' },
  flex: { xs: 1, md: 'none' },
  gap: { xs: 1, md: 3 },
  minHeight: { md: 44 },
  px: { md: 3 },
  borderRadius: { md: 1 },
  fontSize: { xs: '0.75rem', md: '0.9375rem' },
  fontWeight: { xs: 600, md: 500 },
  '& svg': { fontSize: { xs: 24, md: 22 } },
  '&:hover': {
    bgcolor: { md: 'background.paper' },
    color: { md: 'text.primary' },
  },
  '&[aria-current="page"], &[data-origem]': {
    color: { xs: 'primary.main', md: 'text.primary' },
    bgcolor: { md: 'background.paper' },
    fontWeight: { md: 600 },
  },
  '&[aria-current="page"] svg, &[data-origem] svg': {
    color: { md: 'primary.main' },
  },
};

export const BarraNavegacaoStyles = {
  /** Celular: presa embaixo, acima da área do gesto do iPhone. Desktop: coluna fixa à esquerda. */
  barra: (sub: boolean): SxProps<Theme> => ({
    display: { xs: sub ? 'none' : 'flex', md: 'flex' },
    zIndex: 'appBar',
    bgcolor: 'background.default',
    position: { xs: 'fixed', md: 'sticky' },
    insetInline: { xs: 0, md: 'auto' },
    bottom: { xs: 0, md: 'auto' },
    top: { md: 0 },
    height: {
      xs: `calc(${ALTURA_BARRA_INFERIOR}px + env(safe-area-inset-bottom))`,
      md: '100dvh',
    },
    width: { md: LARGURA_BARRA_LATERAL },
    flexDirection: { md: 'column' },
    gap: { md: '2px' },
    pt: { md: 6 },
    px: { md: 4 },
    pb: { xs: 'env(safe-area-inset-bottom)', md: 4 },
    // Só a largura muda por tamanho: o atalho `borderTop: 1` reescreveria a cor da linha.
    borderStyle: 'solid',
    borderColor: 'divider',
    borderWidth: 0,
    borderTopWidth: { xs: 1, md: 0 },
    borderRightWidth: { md: 1 },
  }),
  marca: [
    soDesktop,
    {
      alignItems: 'center',
      gap: 2.5,
      px: 3,
      mb: 5,
      fontFamily: (tema) => tema.typography.h1.fontFamily,
      fontSize: '1.375rem',
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
  ] satisfies SxProps<Theme>,
  disco: {
    width: 18,
    height: 18,
    borderRadius: '50%',
    bgcolor: 'primary.main',
    boxShadow: (tema) =>
      `inset 0 0 0 5px ${tema.palette.primary.main}, inset 0 0 0 9px ${tema.palette.background.default}`,
  } satisfies SxProps<Theme>,
  item,
  itemCelular: [item, soCelular] satisfies SxProps<Theme>,
  registrar: [
    item,
    soDesktop,
    {
      justifyContent: { md: 'center' },
      mb: 4,
      fontWeight: { md: 600 },
      '&&': { bgcolor: 'primary.main', color: 'primary.contrastText' },
      '&& svg': { color: 'inherit' },
    },
  ] satisfies SxProps<Theme>,
  eu: [
    item,
    soDesktop,
    { mt: 'auto', minHeight: { md: 56 }, px: { md: 2 } },
  ] satisfies SxProps<Theme>,
  euTexto: { display: 'flex', flexDirection: 'column', minWidth: 0 },
  euNome: { color: 'text.primary', fontSize: '0.875rem' },
  euUsuario: { fontSize: '0.78125rem', color: 'text.secondary' },
};
