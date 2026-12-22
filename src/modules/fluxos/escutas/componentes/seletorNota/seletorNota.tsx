import { Box, Typography } from '@mui/material';
import { NotaEstrelas } from '../notaEstrelas/notaEstrelas';
import { NOTA_MAX, TAMANHO_ESTRELA } from './seletorNota.constants';
import { SeletorNotaTextos } from './seletorNota.static';
import { SeletorNotaStyles } from './seletorNota.styles';
import type { SeletorNotaProps } from './seletorNota.types';
import { useSeletorNota } from './useSeletorNota';

/**
 * As cinco estrelas para escolher a nota: tocar na metade esquerda de uma estrela dá meia. Para o
 * teclado e o leitor de tela é um slider ("Sua nota, 3,5 de 5"), que anda meia estrela por seta.
 */
export const SeletorNota = (props: SeletorNotaProps) => {
  const { dica, cheias, aoTocar, temErro, aoTeclar, valorAgora, valorTexto } =
    useSeletorNota(props);

  return (
    <Box sx={SeletorNotaStyles.caixa}>
      <Box
        role="slider"
        tabIndex={0}
        aria-label={SeletorNotaTextos.rotulo}
        aria-valuemin={0}
        aria-valuemax={NOTA_MAX / 2}
        aria-valuenow={valorAgora}
        aria-valuetext={valorTexto}
        aria-invalid={temErro}
        onClick={aoTocar}
        onKeyDown={aoTeclar}
        sx={SeletorNotaStyles.estrelas}
      >
        <NotaEstrelas nota={cheias} tamanho={TAMANHO_ESTRELA} />
      </Box>
      <Typography sx={SeletorNotaStyles.dica(temErro)}>{dica}</Typography>
    </Box>
  );
};
