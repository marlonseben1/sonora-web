import { Box } from '@mui/material';
import { TextoOcultoStyles } from './textoOculto.styles';
import type { TextoOcultoProps } from './textoOculto.types';

/**
 * Texto fora da tela, mas lido pelo leitor de tela: aria-label num elemento vazio nem sempre é
 * anunciado.
 */
export const TextoOculto = ({ children }: TextoOcultoProps) => (
  <Box component="span" sx={TextoOcultoStyles.texto}>
    {children}
  </Box>
);
