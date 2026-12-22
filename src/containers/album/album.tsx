import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded';
import CloudOffRounded from '@mui/icons-material/CloudOffRounded';
import SearchOffRounded from '@mui/icons-material/SearchOffRounded';
import WarningRounded from '@mui/icons-material/WarningRounded';
import WifiOffRounded from '@mui/icons-material/WifiOffRounded';
import {
  Box,
  Button,
  ButtonBase,
  IconButton,
  Skeleton,
  Typography,
} from '@mui/material';
import { CapaAlbum } from 'modules/entidades/catalogo';
import { formatarNota, NotaEstrelas } from 'modules/fluxos/escutas';
import { Link } from 'react-router';
import { EmptyState } from 'shared/ui/emptyState';
import { TextoOculto } from 'shared/ui/textoOculto';
import { TituloSecao } from 'shared/ui/tituloSecao';
import { FAIXAS_ESQUELETO } from './album.constants';
import { AlbumTextos } from './album.static';
import { AlbumStyles } from './album.styles';
import { getDataEscuta, getDuracao } from './album.utils';
import { useAlbum } from './useAlbum';

/**
 * Um álbum do catálogo: capa, "Registrar escuta", as suas escutas dele (tocar numa abre a edição) e
 * as faixas. No desktop, duas colunas.
 */
export const Album = () => {
  const {
    erro,
    album,
    falha,
    discos,
    editar,
    voltar,
    escutas,
    tipoEAno,
    notaAtual,
    registrar,
    isFetching,
    falhaEscutas,
    tentarDeNovo,
    variosDiscos,
    buscandoEscutas,
    recarregarEscutas,
  } = useAlbum();

  const botaoTentarDeNovo = (
    <Button variant="contained" disabled={isFetching} onClick={tentarDeNovo}>
      {AlbumTextos.tentarDeNovo}
    </Button>
  );

  return (
    <Box sx={AlbumStyles.pagina}>
      <Box component="header" sx={AlbumStyles.topo}>
        <IconButton
          aria-label={AlbumTextos.voltar}
          onClick={voltar}
          sx={AlbumStyles.voltar}
        >
          <ArrowBackRounded />
        </IconButton>
        <Typography sx={AlbumStyles.topoTitulo}>{AlbumTextos.topo}</Typography>
        <Box sx={AlbumStyles.topoEspaco} />
      </Box>

      {falha && (
        <Box sx={AlbumStyles.falha}>
          {falha === 'semConexao' && (
            <EmptyState
              nivel="h1"
              icone={<WifiOffRounded />}
              titulo={AlbumTextos.semConexao.titulo}
              texto={AlbumTextos.semConexao.texto}
              acoes={botaoTentarDeNovo}
            />
          )}
          {falha === 'naoEncontrado' && (
            <EmptyState
              nivel="h1"
              icone={<SearchOffRounded />}
              titulo={AlbumTextos.naoEncontrado.titulo}
              texto={AlbumTextos.naoEncontrado.texto}
              acoes={
                <Button variant="outlined" component={Link} to="/">
                  {AlbumTextos.voltarAoInicio}
                </Button>
              }
            />
          )}
          {falha === 'foraDoAr' && (
            <EmptyState
              nivel="h1"
              icone={<CloudOffRounded />}
              titulo={AlbumTextos.foraDoAr.titulo}
              texto={AlbumTextos.foraDoAr.texto}
              acoes={botaoTentarDeNovo}
            />
          )}
          {falha === 'erro' && erro && (
            <EmptyState
              nivel="h1"
              icone={<WarningRounded />}
              titulo={erro.title}
              texto={erro.description}
              acoes={
                <>
                  {botaoTentarDeNovo}
                  <Button variant="outlined" component={Link} to="/">
                    {AlbumTextos.voltarAoInicio}
                  </Button>
                </>
              }
            />
          )}
        </Box>
      )}

      {!falha && !album && (
        <Box role="status" sx={AlbumStyles.colunas}>
          <TextoOculto>{AlbumTextos.carregando}</TextoOculto>
          <Box sx={AlbumStyles.coluna}>
            <Skeleton animation="wave" sx={AlbumStyles.esqueletoCapa} />
            <Skeleton
              animation="wave"
              width="70%"
              height={30}
              sx={AlbumStyles.esqueletoTitulo}
            />
            <Skeleton animation="wave" height={48} sx={AlbumStyles.esqueleto} />
          </Box>
          <Box sx={AlbumStyles.coluna}>
            <Skeleton
              animation="wave"
              width="30%"
              height={22}
              sx={AlbumStyles.esqueleto}
            />
            <Box>
              {FAIXAS_ESQUELETO.map((linha) => (
                <Skeleton key={linha} animation="wave" height={40} />
              ))}
            </Box>
          </Box>
        </Box>
      )}

      {album && (
        <Box sx={AlbumStyles.colunas}>
          <Box sx={AlbumStyles.coluna}>
            <Box sx={AlbumStyles.cabecalho}>
              <Box sx={AlbumStyles.capa}>
                <CapaAlbum album={album} tamanho={500} />
              </Box>
              <Typography variant="h1" sx={AlbumStyles.titulo}>
                {album.titulo}
              </Typography>
              <Typography>{album.credito}</Typography>
              <Typography sx={AlbumStyles.tipo}>{tipoEAno}</Typography>
            </Box>
            <Button variant="contained" fullWidth onClick={registrar}>
              {AlbumTextos.registrar}
            </Button>
          </Box>

          <Box sx={AlbumStyles.coluna}>
            {escutas.length > 0 && (
              <Box component="section" sx={AlbumStyles.secao}>
                <TituloSecao
                  titulo={AlbumTextos.suasEscutas}
                  lateral={<span>{escutas.length}</span>}
                />
                {notaAtual && (
                  <Box sx={AlbumStyles.notaAtual}>
                    <Typography sx={AlbumStyles.notaAtualRotulo}>
                      {AlbumTextos.notaAtual}
                    </Typography>
                    <Box sx={AlbumStyles.notaAtualValor}>
                      <NotaEstrelas nota={notaAtual} tamanho={18} />
                      <span aria-hidden="true">{formatarNota(notaAtual)}</span>
                    </Box>
                  </Box>
                )}
                <Box component="ul" sx={AlbumStyles.lista}>
                  {escutas.map((escuta) => (
                    <li key={escuta.id}>
                      <ButtonBase
                        onClick={() => editar(escuta)}
                        sx={AlbumStyles.escuta}
                      >
                        <Box component="span" sx={AlbumStyles.escutaTextos}>
                          <Box component="span" sx={AlbumStyles.escutaData}>
                            {getDataEscuta(escuta.ouvidaEm)}
                          </Box>
                          {escuta.comentario && (
                            <Box
                              component="span"
                              sx={AlbumStyles.escutaComentario}
                            >
                              {escuta.comentario}
                            </Box>
                          )}
                        </Box>
                        <NotaEstrelas nota={escuta.nota} tamanho={14} />
                      </ButtonBase>
                    </li>
                  ))}
                </Box>
              </Box>
            )}
            {falhaEscutas && (
              <Box role="status" sx={AlbumStyles.avisoEscutas}>
                {AlbumTextos.escutasNaoCarregaram}
                <Button
                  size="small"
                  disabled={buscandoEscutas}
                  onClick={recarregarEscutas}
                >
                  {AlbumTextos.tentarDeNovo}
                </Button>
              </Box>
            )}
            {discos.length > 0 && (
              <Box component="section" sx={AlbumStyles.secao}>
                <TituloSecao titulo={AlbumTextos.faixas} />
                {discos.map(({ disco, faixas }) => (
                  <div key={disco}>
                    {variosDiscos && (
                      <Typography component="h3" sx={AlbumStyles.disco}>
                        {AlbumTextos.disco(disco)}
                      </Typography>
                    )}
                    <Box component="ol" sx={AlbumStyles.lista}>
                      {faixas.map((faixa) => (
                        <Box
                          component="li"
                          key={faixa.posicao}
                          sx={AlbumStyles.faixa}
                        >
                          <Box component="span" sx={AlbumStyles.faixaNumero}>
                            {faixa.posicao}
                          </Box>
                          <Box component="span" sx={AlbumStyles.faixaTitulo}>
                            {faixa.titulo}
                          </Box>
                          <Box component="span" sx={AlbumStyles.faixaDuracao}>
                            {getDuracao(faixa.duracaoMs)}
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  </div>
                ))}
              </Box>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
};
