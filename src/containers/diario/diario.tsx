import AlbumRounded from '@mui/icons-material/AlbumRounded';
import ChatBubbleOutlineRounded from '@mui/icons-material/ChatBubbleOutlineRounded';
import WarningRounded from '@mui/icons-material/WarningRounded';
import WifiOffRounded from '@mui/icons-material/WifiOffRounded';
import { Box, Button, ButtonBase, Skeleton, Typography } from '@mui/material';
import { CapaAlbum } from 'modules/entidades/catalogo';
import { NotaEstrelas } from 'modules/fluxos/escutas';
import { Link } from 'react-router';
import { EmptyState } from 'shared/ui/emptyState';
import { TextoOculto } from 'shared/ui/textoOculto';
import { LINHAS_CARREGANDO_MAIS, LINHAS_ESQUELETO } from './diario.constants';
import { DiarioTextos } from './diario.static';
import { DiarioStyles } from './diario.styles';
import { useDiario } from './useDiario';

const linhaEsqueleto = (linha: number) => (
  <Box key={linha} sx={DiarioStyles.esqueletoLinha}>
    <Skeleton
      animation="wave"
      width={48}
      height={48}
      sx={DiarioStyles.esqueleto}
    />
    <Box sx={DiarioStyles.esqueletoTextos}>
      <Skeleton animation="wave" width="55%" />
      <Skeleton animation="wave" width="35%" />
    </Box>
  </Box>
);

/** Minhas escutas por mês e dia, da mais recente; tocar numa abre a edição. */
export const Diario = () => {
  const {
    fim,
    meses,
    falha,
    editar,
    situacao,
    falhouMais,
    isFetching,
    tentarMais,
    hasNextPage,
    tentarDeNovo,
    isFetchingNextPage,
  } = useDiario();

  const botaoTentarDeNovo = (
    <Button variant="contained" disabled={isFetching} onClick={tentarDeNovo}>
      {DiarioTextos.tentarDeNovo}
    </Button>
  );

  return (
    <Box sx={DiarioStyles.pagina}>
      <Typography variant="h1" sx={DiarioStyles.titulo}>
        {DiarioTextos.titulo}
      </Typography>

      {situacao === 'carregando' && (
        <Box role="status">
          <TextoOculto>{DiarioTextos.carregando}</TextoOculto>
          {LINHAS_ESQUELETO.map(linhaEsqueleto)}
        </Box>
      )}
      {situacao === 'semConexao' && (
        <EmptyState
          icone={<WifiOffRounded />}
          titulo={DiarioTextos.semConexao.titulo}
          texto={DiarioTextos.semConexao.texto}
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
        <Box sx={DiarioStyles.vazio}>
          <EmptyState
            icone={<AlbumRounded />}
            titulo={DiarioTextos.vazio.titulo}
            texto={DiarioTextos.vazio.texto}
            acoes={
              <Button variant="contained" component={Link} to="/adicionar">
                {DiarioTextos.vazio.acao}
              </Button>
            }
          />
        </Box>
      )}
      {situacao === 'lista' && (
        <Box sx={DiarioStyles.meses}>
          {meses.map((mes) => (
            <section key={mes.mes}>
              <Typography variant="h2" sx={DiarioStyles.mes}>
                {mes.titulo}
              </Typography>
              {mes.dias.map((dia) => (
                <section key={dia.dia}>
                  <Typography variant="h3" sx={DiarioStyles.dia}>
                    {dia.titulo}
                  </Typography>
                  <Box component="ul" sx={DiarioStyles.lista}>
                    {dia.escutas.map((escuta) => (
                      <li key={escuta.id}>
                        <ButtonBase
                          onClick={() => editar(escuta)}
                          sx={DiarioStyles.linha}
                        >
                          <Box
                            component="span"
                            aria-hidden="true"
                            sx={DiarioStyles.capa}
                          >
                            <CapaAlbum album={escuta.album} />
                          </Box>
                          <Box component="span" sx={DiarioStyles.textos}>
                            <Box component="span" sx={DiarioStyles.nome}>
                              {escuta.album.titulo}
                            </Box>
                            <Box component="span" sx={DiarioStyles.artista}>
                              {escuta.album.credito}
                            </Box>
                          </Box>
                          {escuta.comentario && (
                            <ChatBubbleOutlineRounded
                              titleAccess={DiarioTextos.comComentario}
                              sx={DiarioStyles.comentario}
                            />
                          )}
                          <NotaEstrelas nota={escuta.nota} tamanho={13} />
                        </ButtonBase>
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
          <TextoOculto>{DiarioTextos.carregandoMais}</TextoOculto>
          {LINHAS_CARREGANDO_MAIS.map(linhaEsqueleto)}
        </Box>
      )}
      {situacao === 'lista' && falhouMais && (
        <Box role="status" sx={DiarioStyles.avisoMais}>
          {DiarioTextos.maisNaoCarregaram}
          <Button variant="outlined" onClick={tentarMais}>
            {DiarioTextos.tentarDeNovo}
          </Button>
        </Box>
      )}
      {situacao === 'lista' && hasNextPage && <div ref={fim} />}
    </Box>
  );
};
