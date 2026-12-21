import { Box } from '@mui/material';
import { formatarNota } from '../../formatarNota';
import { CONTORNO_ESTRELA } from './notaEstrelas.constants';
import { NotaEstrelasTextos } from './notaEstrelas.static';
import { NotaEstrelasStyles } from './notaEstrelas.styles';
import type { NotaEstrelasProps } from './notaEstrelas.types';

const cincoEstrelas = (
  <Box component="span" sx={NotaEstrelasStyles.cincoEstrelas}>
    {[1, 2, 3, 4, 5].map((posicao) => (
      <svg key={posicao} viewBox="-1.5 -1.5 27 27" aria-hidden="true">
        <path d={CONTORNO_ESTRELA} />
      </svg>
    ))}
  </Box>
);

/**
 * Nota em estrelas, só para ler. Cinco estrelas vazias por baixo e as cheias por cima, cortadas na
 * largura da nota: como as estrelas encostam umas nas outras, cada meia estrela é 10% da largura.
 */
export const NotaEstrelas = ({ nota, tamanho }: NotaEstrelasProps) => (
  <Box
    component="span"
    role="img"
    aria-label={NotaEstrelasTextos.deCinco(formatarNota(nota))}
    sx={NotaEstrelasStyles.estrelas(tamanho)}
  >
    {cincoEstrelas}
    <Box component="span" sx={NotaEstrelasStyles.cheias(nota)}>
      {cincoEstrelas}
    </Box>
  </Box>
);
