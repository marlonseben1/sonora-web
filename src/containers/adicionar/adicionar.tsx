import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import SearchOffRounded from '@mui/icons-material/SearchOffRounded';
import SearchRounded from '@mui/icons-material/SearchRounded';
import WarningRounded from '@mui/icons-material/WarningRounded';
import WifiOffRounded from '@mui/icons-material/WifiOffRounded';
import {
  Box,
  Button,
  InputAdornment,
  Skeleton,
  TextField,
  Typography,
} from '@mui/material';
import { CapaAlbum } from 'modules/entidades/catalogo';
import { Link } from 'react-router';
import { EmptyState } from 'shared/ui/emptyState';
import { TextoOculto } from 'shared/ui/textoOculto';
import {
  LINHAS_ESQUELETO,
  ORIGEM,
  TAMANHO_MAX_BUSCA,
} from './adicionar.constants';
import { AdicionarTextos } from './adicionar.static';
import { AdicionarStyles } from './adicionar.styles';
import { getLinhaDoResultado } from './adicionar.utils';
import { useAdicionar } from './useAdicionar';

/** Busca de álbuns no catálogo; tocar num resultado abre o Álbum. */
export const Adicionar = () => {
  const {
    busca,
    campo,
    falha,
    texto,
    enviar,
    digitar,
    situacao,
    isFetching,
    resultados,
    hasNextPage,
    tentarDeNovo,
    maisResultados,
    isFetchingNextPage,
  } = useAdicionar();

  const botaoTentarDeNovo = (
    <Button variant="contained" disabled={isFetching} onClick={tentarDeNovo}>
      {AdicionarTextos.tentarDeNovo}
    </Button>
  );

  return (
    <Box sx={AdicionarStyles.pagina}>
      <Typography variant="h1" sx={AdicionarStyles.titulo}>
        {AdicionarTextos.titulo}
      </Typography>
      <Box component="form" role="search" onSubmit={enviar}>
        <TextField
          fullWidth
          autoFocus
          type="search"
          value={texto}
          onChange={digitar}
          inputRef={campo}
          placeholder={AdicionarTextos.placeholder}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRounded />
                </InputAdornment>
              ),
            },
            htmlInput: {
              maxLength: TAMANHO_MAX_BUSCA,
              enterKeyHint: 'search',
              autoComplete: 'off',
              'aria-label': AdicionarTextos.campo,
            },
          }}
          sx={AdicionarStyles.campo}
        />
      </Box>

      {situacao === 'dica' && (
        <Typography sx={AdicionarStyles.dica}>
          {AdicionarTextos.dica}
        </Typography>
      )}
      {situacao === 'carregando' && (
        <Box role="status">
          <TextoOculto>{AdicionarTextos.carregando}</TextoOculto>
          {LINHAS_ESQUELETO.map((linha) => (
            <Box key={linha} sx={AdicionarStyles.esqueletoLinha}>
              <Skeleton
                animation="wave"
                width={48}
                height={48}
                sx={AdicionarStyles.esqueleto}
              />
              <Box sx={AdicionarStyles.esqueletoTextos}>
                <Skeleton animation="wave" width="55%" />
                <Skeleton animation="wave" width="35%" />
              </Box>
            </Box>
          ))}
        </Box>
      )}
      {situacao === 'foraDoAr' && (
        <Box role="status" sx={AdicionarStyles.aviso}>
          <WarningRounded aria-hidden="true" sx={AdicionarStyles.avisoIcone} />
          {AdicionarTextos.foraDoAr}
        </Box>
      )}
      {situacao === 'semConexao' && (
        <EmptyState
          icone={<WifiOffRounded />}
          titulo={AdicionarTextos.semConexao.titulo}
          texto={AdicionarTextos.semConexao.texto}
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
          titulo={AdicionarTextos.vazio.titulo(busca)}
          texto={AdicionarTextos.vazio.texto}
        />
      )}
      {situacao === 'resultados' && (
        <>
          <Box component="ul" sx={AdicionarStyles.lista}>
            {resultados.map((album) => (
              <li key={album.mbid}>
                <Box
                  component={Link}
                  to={`/album/${album.mbid}`}
                  state={ORIGEM}
                  sx={AdicionarStyles.linha}
                >
                  <Box sx={AdicionarStyles.capa}>
                    <CapaAlbum album={album} />
                  </Box>
                  <Box sx={AdicionarStyles.textos}>
                    <Typography sx={AdicionarStyles.nome}>
                      {album.titulo}
                    </Typography>
                    <Typography sx={AdicionarStyles.detalhe}>
                      {getLinhaDoResultado(album)}
                    </Typography>
                  </Box>
                  <ChevronRightRounded
                    aria-hidden="true"
                    sx={AdicionarStyles.seta}
                  />
                </Box>
              </li>
            ))}
          </Box>
          {hasNextPage && (
            <Button
              variant="outlined"
              loading={isFetchingNextPage}
              onClick={() => void maisResultados()}
              sx={AdicionarStyles.maisResultados}
            >
              {AdicionarTextos.maisResultados}
            </Button>
          )}
          <Typography sx={AdicionarStyles.atribuicao}>
            {AdicionarTextos.atribuicao}
          </Typography>
        </>
      )}
    </Box>
  );
};
