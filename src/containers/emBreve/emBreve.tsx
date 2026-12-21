import AlbumRounded from '@mui/icons-material/AlbumRounded';
import { Box, Button } from '@mui/material';
import { Link } from 'react-router';
import { EmptyState } from 'shared/ui/emptyState';
import { EmBreveTextos } from './emBreve.static';
import { EmBreveStyles } from './emBreve.styles';

// Provisória: ocupa as rotas das telas que ainda não existem, para os botões já apontarem para o
// lugar certo.
export const EmBreve = () => (
  <Box sx={EmBreveStyles.pagina}>
    <EmptyState
      nivel="h1"
      icone={<AlbumRounded />}
      titulo={EmBreveTextos.titulo}
      texto={EmBreveTextos.texto}
      acoes={
        <Button variant="outlined" component={Link} to="/">
          {EmBreveTextos.voltarAoInicio}
        </Button>
      }
    />
  </Box>
);
