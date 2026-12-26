import WarningRounded from '@mui/icons-material/WarningRounded';
import WifiOffRounded from '@mui/icons-material/WifiOffRounded';
import { Box, Button, Skeleton, Typography } from '@mui/material';
import { EmptyState } from 'shared/ui/emptyState';
import { TextoOculto } from 'shared/ui/textoOculto';
import { LinhaDiario } from './linhaDiario';
import {
  LINHAS_CARREGANDO_MAIS,
  LINHAS_ESQUELETO,
} from './listaDiario.constants';
import { ListaDiarioTextos } from './listaDiario.static';
import { ListaDiarioStyles } from './listaDiario.styles';
import type { ListaDiarioProps } from './listaDiario.types';
import { useListaDiario } from './useListaDiario';

const linhaEsqueleto = (linha: number) => (
  <Box key={linha} sx={ListaDiarioStyles.esqueletoLinha}>
    <Skeleton
      animation="wave"
      width={48}
      height={48}
      sx={ListaDiarioStyles.esqueleto}
    />
    <Box sx={ListaDiarioStyles.esqueletoTextos}>
      <Skeleton animation="wave" width="55%" />
      <Skeleton animation="wave" width="35%" />
    </Box>
  </Box>
);

/** Escutas por mês e dia, da mais recente, com a rolagem infinita e todos os estados. */
export const ListaDiario = ({ diario, vazio, editar }: ListaDiarioProps) => {
  const {
    fim,
    meses,
    falha,
    situacao,
    falhouMais,
    isFetching,
    tentarMais,
    hasNextPage,
    tentarDeNovo,
    isFetchingNextPage,
  } = useListaDiario(diario);

  const botaoTentarDeNovo = (
    <Button variant="contained" disabled={isFetching} onClick={tentarDeNovo}>
      {ListaDiarioTextos.tentarDeNovo}
    </Button>
  );

  return (
    <>
      {situacao === 'carregando' && (
        <Box role="status">
          <TextoOculto>{ListaDiarioTextos.carregando}</TextoOculto>
          {LINHAS_ESQUELETO.map(linhaEsqueleto)}
        </Box>
      )}
      {situacao === 'semConexao' && (
        <EmptyState
          icone={<WifiOffRounded />}
          titulo={ListaDiarioTextos.semConexao.titulo}
          texto={ListaDiarioTextos.semConexao.texto}
          acoes={botaoTentarDeNovo}
        />
      )}
      {situacao === 'erro' && falha && (
        <EmptyState
          icone={<WarningRounded />}
          titulo={falha.title}
          texto={falha.description}
          acoes={botaoTentarDeNovo}
        />
      )}
      {situacao === 'vazio' && <Box sx={ListaDiarioStyles.vazio}>{vazio}</Box>}
      {situacao === 'lista' && (
        <Box sx={ListaDiarioStyles.meses}>
          {meses.map((mes) => (
            <section key={mes.mes}>
              <Typography variant="h2" sx={ListaDiarioStyles.mes}>
                {mes.titulo}
              </Typography>
              {mes.dias.map((dia) => (
                <section key={dia.dia}>
                  <Typography variant="h3" sx={ListaDiarioStyles.dia}>
                    {dia.titulo}
                  </Typography>
                  <Box component="ul" sx={ListaDiarioStyles.lista}>
                    {dia.escutas.map((escuta) => (
                      <li key={escuta.id}>
                        <LinhaDiario escuta={escuta} editar={editar} />
                      </li>
                    ))}
                  </Box>
                </section>
              ))}
            </section>
          ))}
        </Box>
      )}
      {situacao === 'lista' && isFetchingNextPage && (
        <Box role="status">
          <TextoOculto>{ListaDiarioTextos.carregandoMais}</TextoOculto>
          {LINHAS_CARREGANDO_MAIS.map(linhaEsqueleto)}
        </Box>
      )}
      {situacao === 'lista' && falhouMais && (
        <Box role="status" sx={ListaDiarioStyles.avisoMais}>
          {ListaDiarioTextos.maisNaoCarregaram}
          <Button variant="outlined" onClick={tentarMais}>
            {ListaDiarioTextos.tentarDeNovo}
          </Button>
        </Box>
      )}
      {situacao === 'lista' && hasNextPage && <div ref={fim} />}
    </>
  );
};
