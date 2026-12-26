import AlbumRounded from '@mui/icons-material/AlbumRounded';
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded';
import PersonOffRounded from '@mui/icons-material/PersonOffRounded';
import { Box, Button, IconButton, Link, Typography } from '@mui/material';
import { ListaDiario } from 'modules/fluxos/escutas';
import { Navigate, Link as RouterLink } from 'react-router';
import { EmptyState } from 'shared/ui/emptyState';
import { DiarioPublicoTextos } from './diarioPublico.static';
import { DiarioPublicoStyles } from './diarioPublico.styles';
import type { DiarioDeProps } from './diarioPublico.types';
import { useDiarioPublico, useDonoDoDiario } from './useDiarioPublico';

/** Diário em `/@usuario/diario`. Abrir o próprio leva ao meu diário, com a edição. */
export const DiarioPublico = () => {
  const { nomeUsuario, redirecionar } = useDonoDoDiario();

  return nomeUsuario ? (
    <DiarioDe nomeUsuario={nomeUsuario} />
  ) : (
    <Navigate to={redirecionar} replace />
  );
};

/** As escutas de outra pessoa, só leitura: tocar numa abre o Álbum. */
const DiarioDe = ({ nomeUsuario }: DiarioDeProps) => {
  const { diario, voltar, naoEncontrado } = useDiarioPublico(nomeUsuario);

  if (naoEncontrado) {
    return (
      <Box sx={DiarioPublicoStyles.naoEncontrado}>
        <EmptyState
          nivel="h1"
          icone={<PersonOffRounded />}
          titulo={DiarioPublicoTextos.naoEncontrado.titulo}
          texto={DiarioPublicoTextos.naoEncontrado.texto}
          acoes={
            <Button variant="outlined" component={RouterLink} to="/">
              {DiarioPublicoTextos.naoEncontrado.acao}
            </Button>
          }
        />
      </Box>
    );
  }

  return (
    <Box sx={DiarioPublicoStyles.pagina}>
      <Box component="header" sx={DiarioPublicoStyles.cabecalho}>
        <IconButton
          aria-label={DiarioPublicoTextos.voltar}
          onClick={voltar}
          sx={DiarioPublicoStyles.voltar}
        >
          <ArrowBackRounded />
        </IconButton>
        <div>
          <Typography variant="h1" sx={DiarioPublicoStyles.titulo}>
            {DiarioPublicoTextos.titulo}
          </Typography>
          <Link
            component={RouterLink}
            to={`/@${nomeUsuario}`}
            underline="hover"
            sx={DiarioPublicoStyles.pessoa}
          >
            @{nomeUsuario}
          </Link>
        </div>
      </Box>
      <ListaDiario
        diario={diario}
        vazio={
          <EmptyState
            icone={<AlbumRounded />}
            titulo={DiarioPublicoTextos.vazio.titulo}
            texto={DiarioPublicoTextos.vazio.texto(nomeUsuario)}
          />
        }
      />
    </Box>
  );
};
