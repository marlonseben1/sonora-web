import { Box } from '@mui/material';
import { getInicial } from 'shared/utils';
import { AvatarInicialStyles } from './avatarInicial.styles';
import type { AvatarInicialProps } from './avatarInicial.types';

/** Círculo com a inicial do nome (a Sonora não guarda foto). Decorativo: o nome aparece ao lado. */
export const AvatarInicial = ({ nome, tamanho }: AvatarInicialProps) => (
  <Box aria-hidden="true" sx={AvatarInicialStyles.circulo(tamanho)}>
    {getInicial(nome)}
  </Box>
);
