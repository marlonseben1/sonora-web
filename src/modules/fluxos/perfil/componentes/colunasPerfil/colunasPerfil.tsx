import { Box, Stack } from '@mui/material';
import { ColunasPerfilStyles } from './colunasPerfil.styles';
import type { ColunasPerfilProps } from './colunasPerfil.types';

/** Uma coluna no celular; no desktop, a esquerda até 360 px e as escutas na direita. */
export const ColunasPerfil = ({ esquerda, direita }: ColunasPerfilProps) => (
  <Box sx={ColunasPerfilStyles.colunas}>
    <Stack spacing={{ xs: 6, md: 7 }}>{esquerda}</Stack>
    <Stack spacing={{ xs: 6, md: 7 }}>{direita}</Stack>
  </Box>
);
