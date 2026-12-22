import { Box, Typography } from '@mui/material';
import { NotaEstrelas } from '../notaEstrelas/notaEstrelas';
import { NOTA_MAX, TAMANHO_ESTRELA } from './seletorNota.constants';
import { SeletorNotaTextos } from './seletorNota.static';
import { SeletorNotaStyles } from './seletorNota.styles';
import type { SeletorNotaProps } from './seletorNota.types';
import { useSeletorNota } from './useSeletorNota';

/**
 * As cinco estrelas para escolher a nota: tocar na metade esquerda de uma estrela dá meia. Por trás
 * há um controle deslizante nativo ("Sua nota, 3,5 de 5"), que o teclado e os leitores de tela do
 * celular sabem mudar meia estrela por vez; as estrelas são só o desenho dele.
 */
export const SeletorNota = (props: SeletorNotaProps) => {
  const {
    dica,
    idDica,
    cheias,
    aoTocar,
    temErro,
    descricao,
    aoDeslizar,
    valorTexto,
  } = useSeletorNota(props);

  return (
    <Box sx={SeletorNotaStyles.caixa}>
      <Box
        component="input"
        type="range"
        min={0}
        max={NOTA_MAX}
        step={1}
        value={cheias}
        ref={props.campoRef}
        disabled={props.desabilitado}
        onChange={aoDeslizar}
        aria-label={SeletorNotaTextos.rotulo}
        aria-valuetext={valorTexto}
        aria-invalid={temErro}
        aria-describedby={descricao}
        sx={SeletorNotaStyles.controle}
      />
      <Box
        aria-hidden="true"
        onClick={aoTocar}
        sx={SeletorNotaStyles.estrelas(props.desabilitado)}
      >
        <NotaEstrelas nota={cheias} tamanho={TAMANHO_ESTRELA} />
      </Box>
      <Typography id={idDica} sx={SeletorNotaStyles.dica(temErro)}>
        {dica}
      </Typography>
    </Box>
  );
};
