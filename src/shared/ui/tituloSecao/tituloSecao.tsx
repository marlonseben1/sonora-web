import { Box, Typography } from '@mui/material';
import { TituloSecaoStyles } from './tituloSecao.styles';
import type { TituloSecaoProps } from './tituloSecao.types';

export const TituloSecao = ({ titulo, lateral }: TituloSecaoProps) => (
  <Box sx={TituloSecaoStyles.titulo}>
    <Typography variant="h3" component="h2">
      {titulo}
    </Typography>
    {lateral}
  </Box>
);
