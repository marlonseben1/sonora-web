import AlbumRounded from '@mui/icons-material/AlbumRounded';
import { Box, Button, Typography } from '@mui/material';
import { ListaDiario } from 'modules/fluxos/escutas';
import { Link } from 'react-router';
import { EmptyState } from 'shared/ui/emptyState';
import { DiarioTextos } from './diario.static';
import { DiarioStyles } from './diario.styles';
import { useDiario } from './useDiario';

/** Minhas escutas por mês e dia, da mais recente; tocar numa abre a edição. */
export const Diario = () => {
  const { diario, editar } = useDiario();

  return (
    <Box sx={DiarioStyles.pagina}>
      <Typography variant="h1" sx={DiarioStyles.titulo}>
        {DiarioTextos.titulo}
      </Typography>
      <ListaDiario
        diario={diario}
        editar={editar}
        vazio={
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
        }
      />
    </Box>
  );
};
