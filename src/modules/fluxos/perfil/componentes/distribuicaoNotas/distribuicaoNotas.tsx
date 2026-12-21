import { Box, Typography } from '@mui/material';
import { TituloSecao } from '../tituloSecao/tituloSecao';
import { DistribuicaoNotasTextos } from './distribuicaoNotas.static';
import { DistribuicaoNotasStyles } from './distribuicaoNotas.styles';
import type { DistribuicaoNotasProps } from './distribuicaoNotas.types';
import { getBarras, getMediaTexto, getResumo } from './distribuicaoNotas.utils';

/**
 * Total, média e as 10 barras (½ a 5 estrelas). Para o leitor de tela a caixa é uma imagem com o
 * resumo em texto, em vez de dez barras sem sentido.
 */
export const DistribuicaoNotas = ({ estatisticas }: DistribuicaoNotasProps) => {
  const { distribuicao, media, totalEscutas } = estatisticas;

  return (
    <Box component="section" sx={DistribuicaoNotasStyles.secao}>
      <TituloSecao titulo={DistribuicaoNotasTextos.titulo} />
      <Box
        role="img"
        aria-label={getResumo(estatisticas)}
        sx={DistribuicaoNotasStyles.quadro}
      >
        <div>
          <Box component="b" sx={DistribuicaoNotasStyles.numero}>
            {totalEscutas}
          </Box>
          <Typography component="small" sx={DistribuicaoNotasStyles.legenda}>
            {DistribuicaoNotasTextos.escutas}
          </Typography>
        </div>
        <div>
          <Box component="b" sx={DistribuicaoNotasStyles.numero}>
            {getMediaTexto(media)}
          </Box>
          <Typography component="small" sx={DistribuicaoNotasStyles.legenda}>
            {DistribuicaoNotasTextos.media}
          </Typography>
        </div>
        <div>
          <Box sx={DistribuicaoNotasStyles.histograma}>
            {getBarras(distribuicao).map(({ nota, altura }) => (
              <Box key={nota} sx={DistribuicaoNotasStyles.barra(altura)} />
            ))}
          </Box>
          <Box sx={DistribuicaoNotasStyles.escala}>
            <span>{DistribuicaoNotasTextos.meia}</span>
            <span>{DistribuicaoNotasTextos.cinco}</span>
          </Box>
        </div>
      </Box>
    </Box>
  );
};
