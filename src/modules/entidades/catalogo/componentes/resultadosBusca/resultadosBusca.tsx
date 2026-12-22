import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import SearchOffRounded from '@mui/icons-material/SearchOffRounded';
import WarningRounded from '@mui/icons-material/WarningRounded';
import WifiOffRounded from '@mui/icons-material/WifiOffRounded';
import { Box, Button, ButtonBase, Skeleton, Typography } from '@mui/material';
import { Link } from 'react-router';
import { EmptyState } from 'shared/ui/emptyState';
import { TextoOculto } from 'shared/ui/textoOculto';
import type { AlbumResumo } from '../../catalogo.types';
import { CapaAlbum } from '../capaAlbum/capaAlbum';
import { LINHAS_ESQUELETO } from './resultadosBusca.constants';
import { ResultadosBuscaTextos } from './resultadosBusca.static';
import { ResultadosBuscaStyles } from './resultadosBusca.styles';
import type { ResultadosBuscaProps } from './resultadosBusca.types';
import { getLinhaDoResultado } from './resultadosBusca.utils';
import { useResultadosBusca } from './useResultadosBusca';

const conteudoDaLinha = (album: AlbumResumo) => (
  <>
    <Box component="span" sx={ResultadosBuscaStyles.capa}>
      <CapaAlbum album={album} />
    </Box>
    <Box component="span" sx={ResultadosBuscaStyles.textos}>
      <Box component="span" sx={ResultadosBuscaStyles.nome}>
        {album.titulo}
      </Box>
      <Box component="span" sx={ResultadosBuscaStyles.detalhe}>
        {getLinhaDoResultado(album)}
      </Box>
    </Box>
    <ChevronRightRounded aria-hidden="true" sx={ResultadosBuscaStyles.seta} />
  </>
);

/** O que a busca no catálogo encontrou, com os estados de carregando, vazio e erro. */
export const ResultadosBusca = (props: ResultadosBuscaProps) => {
  const {
    falha,
    situacao,
    isFetching,
    resultados,
    hasNextPage,
    tentarDeNovo,
    maisResultados,
    isFetchingNextPage,
  } = useResultadosBusca(props);
  const { aoEscolher } = props;

  const botaoTentarDeNovo = (
    <Button variant="contained" disabled={isFetching} onClick={tentarDeNovo}>
      {ResultadosBuscaTextos.tentarDeNovo}
    </Button>
  );

  return (
    <>
      {situacao === 'dica' && (
        <Typography sx={ResultadosBuscaStyles.dica}>
          {ResultadosBuscaTextos.dica}
        </Typography>
      )}
      {situacao === 'carregando' && (
        <Box role="status">
          <TextoOculto>{ResultadosBuscaTextos.carregando}</TextoOculto>
          {LINHAS_ESQUELETO.map((linha) => (
            <Box key={linha} sx={ResultadosBuscaStyles.esqueletoLinha}>
              <Skeleton
                animation="wave"
                width={48}
                height={48}
                sx={ResultadosBuscaStyles.esqueleto}
              />
              <Box sx={ResultadosBuscaStyles.esqueletoTextos}>
                <Skeleton animation="wave" width="55%" />
                <Skeleton animation="wave" width="35%" />
              </Box>
            </Box>
          ))}
        </Box>
      )}
      {situacao === 'foraDoAr' && (
        <Box role="status" sx={ResultadosBuscaStyles.aviso}>
          <WarningRounded
            aria-hidden="true"
            sx={ResultadosBuscaStyles.avisoIcone}
          />
          {ResultadosBuscaTextos.foraDoAr}
        </Box>
      )}
      {situacao === 'semConexao' && (
        <EmptyState
          icone={<WifiOffRounded />}
          titulo={ResultadosBuscaTextos.semConexao.titulo}
          texto={ResultadosBuscaTextos.semConexao.texto}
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
      {situacao === 'vazio' && (
        <EmptyState
          icone={<SearchOffRounded />}
          titulo={ResultadosBuscaTextos.vazio.titulo(props.busca)}
          texto={ResultadosBuscaTextos.vazio.texto}
        />
      )}
      {situacao === 'resultados' && (
        <Box sx={ResultadosBuscaStyles.resultados}>
          <Box component="ul" sx={ResultadosBuscaStyles.lista}>
            {resultados.map((album) => (
              <li key={album.mbid}>
                {aoEscolher ? (
                  <ButtonBase
                    onClick={() => aoEscolher(album)}
                    sx={ResultadosBuscaStyles.linha}
                  >
                    {conteudoDaLinha(album)}
                  </ButtonBase>
                ) : (
                  <Box
                    component={Link}
                    to={`/album/${album.mbid}`}
                    sx={ResultadosBuscaStyles.linha}
                  >
                    {conteudoDaLinha(album)}
                  </Box>
                )}
              </li>
            ))}
          </Box>
          {hasNextPage && (
            <Button
              variant="outlined"
              loading={isFetchingNextPage}
              onClick={() => void maisResultados()}
              sx={ResultadosBuscaStyles.maisResultados}
            >
              {ResultadosBuscaTextos.maisResultados}
            </Button>
          )}
          <Typography sx={ResultadosBuscaStyles.atribuicao}>
            {ResultadosBuscaTextos.atribuicao}
          </Typography>
        </Box>
      )}
    </>
  );
};
