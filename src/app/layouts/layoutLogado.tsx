import { Box } from '@mui/material';
import { Outlet } from 'react-router';
import { BarraNavegacao } from './barraNavegacao';
import { LayoutLogadoStyles } from './layoutLogado.styles';
import type { LayoutLogadoProps } from './layouts.types';

/** Moldura das telas de quem entrou: a barra de navegação e o conteúdo, até 1080 px no desktop. */
export const LayoutLogado = ({ sub = false }: LayoutLogadoProps) => (
  <Box sx={LayoutLogadoStyles.moldura}>
    <BarraNavegacao sub={sub} />
    <Box component="main" sx={LayoutLogadoStyles.conteudo(sub)}>
      <Outlet />
    </Box>
  </Box>
);
