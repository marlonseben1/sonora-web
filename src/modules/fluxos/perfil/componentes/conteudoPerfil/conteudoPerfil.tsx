import AlbumRounded from '@mui/icons-material/AlbumRounded';
import PersonOffRounded from '@mui/icons-material/PersonOffRounded';
import WarningRounded from '@mui/icons-material/WarningRounded';
import WifiOffRounded from '@mui/icons-material/WifiOffRounded';
import { Box, Button, Typography } from '@mui/material';
import { Link } from 'react-router';
import { EmptyState } from 'shared/ui/emptyState';
import { CabecalhoPerfil } from '../cabecalhoPerfil/cabecalhoPerfil';
import { ColunasPerfil } from '../colunasPerfil/colunasPerfil';
import { DistribuicaoNotas } from '../distribuicaoNotas/distribuicaoNotas';
import { EscutasRecentes } from '../escutasRecentes/escutasRecentes';
import { EsqueletoPerfil } from '../esqueletoPerfil/esqueletoPerfil';
import { Top4 } from '../top4/top4';
import { ConteudoPerfilTextos } from './conteudoPerfil.static';
import { ConteudoPerfilStyles } from './conteudoPerfil.styles';
import type { ConteudoPerfilProps } from './conteudoPerfil.types';
import { useConteudoPerfil } from './useConteudoPerfil';

/**
 * O perfil de alguém (o seu ou de outra pessoa) com todos os estados: esqueleto na primeira
 * carga, sem conexão, erro, não encontrado e perfil sem escutas.
 */
export const ConteudoPerfil = ({ nomeUsuario }: ConteudoPerfilProps) => {
  const {
    falha,
    perfil,
    noInicio,
    semEscutas,
    isFetching,
    tentarDeNovo,
    avisoSemConexao,
  } = useConteudoPerfil(nomeUsuario);

  const botaoTentarDeNovo = (
    <Button variant="contained" disabled={isFetching} onClick={tentarDeNovo}>
      {ConteudoPerfilTextos.tentarDeNovo}
    </Button>
  );
  const botaoVoltarAoInicio = !noInicio && (
    <Button variant="outlined" component={Link} to="/">
      {ConteudoPerfilTextos.voltarAoInicio}
    </Button>
  );

  if (falha) {
    return (
      <Box sx={ConteudoPerfilStyles.falha}>
        {falha === 'semConexao' && (
          <EmptyState
            nivel="h1"
            icone={<WifiOffRounded />}
            titulo={ConteudoPerfilTextos.semConexao.titulo}
            texto={ConteudoPerfilTextos.semConexao.texto}
            acoes={botaoTentarDeNovo}
          />
        )}
        {falha === 'naoEncontrado' && (
          <EmptyState
            nivel="h1"
            icone={<PersonOffRounded />}
            titulo={ConteudoPerfilTextos.naoEncontrado.titulo}
            texto={ConteudoPerfilTextos.naoEncontrado.texto}
            acoes={botaoVoltarAoInicio}
          />
        )}
        {falha === 'erro' && (
          <EmptyState
            nivel="h1"
            icone={<WarningRounded />}
            titulo={ConteudoPerfilTextos.erro.titulo}
            texto={ConteudoPerfilTextos.erro.texto}
            acoes={
              <>
                {botaoTentarDeNovo}
                {botaoVoltarAoInicio}
              </>
            }
          />
        )}
      </Box>
    );
  }
  if (!perfil) {
    return <EsqueletoPerfil />;
  }

  return (
    <>
      {avisoSemConexao && (
        <Box role="status" sx={ConteudoPerfilStyles.aviso}>
          <WifiOffRounded
            aria-hidden="true"
            sx={ConteudoPerfilStyles.avisoIcone}
          />
          <Typography sx={ConteudoPerfilStyles.avisoTexto}>
            {ConteudoPerfilTextos.avisoSemConexao}
          </Typography>
          <Button
            size="small"
            disabled={isFetching}
            onClick={tentarDeNovo}
            sx={ConteudoPerfilStyles.avisoBotao}
          >
            {ConteudoPerfilTextos.tentarDeNovo}
          </Button>
        </Box>
      )}
      <ColunasPerfil
        esquerda={
          <>
            <CabecalhoPerfil perfil={perfil} />
            <Top4
              nomeUsuario={nomeUsuario}
              favoritos={perfil.favoritos}
              ehVoce={perfil.ehVoce}
            />
            {!semEscutas && (
              <DistribuicaoNotas estatisticas={perfil.estatisticas} />
            )}
          </>
        }
        direita={
          semEscutas ? (
            <EmptyState
              icone={<AlbumRounded />}
              titulo={
                perfil.ehVoce
                  ? ConteudoPerfilTextos.vazioVoce.titulo
                  : ConteudoPerfilTextos.vazioOutro.titulo
              }
              texto={
                perfil.ehVoce
                  ? ConteudoPerfilTextos.vazioVoce.texto
                  : ConteudoPerfilTextos.vazioOutro.texto(perfil.nomeExibicao)
              }
              acoes={
                perfil.ehVoce && (
                  <Button variant="contained" component={Link} to="/adicionar">
                    {ConteudoPerfilTextos.vazioVoce.acao}
                  </Button>
                )
              }
            />
          ) : (
            <EscutasRecentes
              escutasRecentes={perfil.escutasRecentes}
              ehVoce={perfil.ehVoce}
              nomeUsuario={perfil.nomeUsuario}
            />
          )
        }
      />
    </>
  );
};
