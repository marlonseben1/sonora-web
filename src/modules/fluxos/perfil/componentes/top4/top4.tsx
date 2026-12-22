import AddRounded from '@mui/icons-material/AddRounded';
import { Box, Typography } from '@mui/material';
import { CapaAlbum } from 'modules/entidades/catalogo';
import { Link } from 'react-router';
import { TituloSecao } from 'shared/ui/tituloSecao';
import { ORIGEM_PERFIL } from '../../perfil.constants';
import { TAMANHO_TOP4 } from './top4.constants';
import { Top4Textos } from './top4.static';
import { Top4Styles } from './top4.styles';
import type { Top4Props } from './top4.types';
import { getPosicoesLivres } from './top4.utils';

/**
 * Os favoritos em ordem; as posições livres ficam tracejadas. No seu perfil cada uma tem um "+"
 * que abre o Editar perfil, onde o top 4 é montado.
 */
export const Top4 = ({ favoritos, ehVoce }: Top4Props) => {
  return (
    <Box component="section" sx={Top4Styles.secao}>
      <TituloSecao
        titulo={Top4Textos.titulo}
        lateral={
          <span>{Top4Textos.contagem(favoritos.length, TAMANHO_TOP4)}</span>
        }
      />
      <Box component="ol" sx={Top4Styles.lista}>
        {favoritos.map((album) => (
          <li key={album.mbid}>
            <Box
              component={Link}
              to={`/album/${album.mbid}`}
              state={ORIGEM_PERFIL}
              sx={Top4Styles.album}
            >
              <CapaAlbum album={album} />
              <Typography sx={Top4Styles.albumTitulo}>
                {album.titulo}
              </Typography>
            </Box>
          </li>
        ))}
        {getPosicoesLivres(favoritos.length).map((posicao) =>
          ehVoce ? (
            <li key={posicao}>
              <Box
                component={Link}
                to="/perfil/editar"
                aria-label={Top4Textos.adicionar}
                sx={Top4Styles.livreAdicionar}
              >
                <AddRounded />
              </Box>
            </li>
          ) : (
            <Box
              component="li"
              key={posicao}
              aria-hidden="true"
              sx={Top4Styles.livre}
            />
          ),
        )}
      </Box>
    </Box>
  );
};
