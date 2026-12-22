import { Box, Typography } from '@mui/material';
import { CampoBusca, ResultadosBusca } from 'modules/entidades/catalogo';
import { AdicionarTextos } from './adicionar.static';
import { AdicionarStyles } from './adicionar.styles';
import { useAdicionar } from './useAdicionar';

/** Busca de álbuns no catálogo; tocar num resultado abre o Álbum. */
export const Adicionar = () => {
  const { busca, campo, focar, texto, enviar, digitar } = useAdicionar();

  return (
    <Box sx={AdicionarStyles.pagina}>
      <Typography variant="h1" sx={AdicionarStyles.titulo}>
        {AdicionarTextos.titulo}
      </Typography>
      <CampoBusca
        valor={texto}
        aoDigitar={digitar}
        aoEnviar={enviar}
        campoRef={campo}
        focar={focar}
      />
      <ResultadosBusca texto={texto} busca={busca} />
    </Box>
  );
};
