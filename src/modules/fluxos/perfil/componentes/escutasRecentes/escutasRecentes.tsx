import { Box, Link, Typography } from '@mui/material';
import { CapaAlbum } from 'modules/entidades/catalogo';
import { NotaEstrelas } from 'modules/fluxos/escutas';
import { Link as RouterLink } from 'react-router';
import { TituloSecao } from 'shared/ui/tituloSecao';
import { ORIGEM_PERFIL } from '../../perfil.constants';
import { EscutasRecentesTextos } from './escutasRecentes.static';
import { EscutasRecentesStyles } from './escutasRecentes.styles';
import type { EscutasRecentesProps } from './escutasRecentes.types';
import { getDataCurta } from './escutasRecentes.utils';

/** Fileira que rola para o lado no celular e grade no desktop, com "Ver diário" (o seu ou o da pessoa). */
export const EscutasRecentes = ({
  escutasRecentes,
  ehVoce,
  nomeUsuario,
}: EscutasRecentesProps) => (
  <Box component="section" sx={EscutasRecentesStyles.secao}>
    <TituloSecao
      titulo={EscutasRecentesTextos.titulo}
      lateral={
        <Link
          component={RouterLink}
          to={ehVoce ? '/diario' : `/@${nomeUsuario}/diario`}
          underline="none"
          sx={EscutasRecentesStyles.verDiario}
        >
          {EscutasRecentesTextos.verDiario}
        </Link>
      }
    />
    <Box component="ul" sx={EscutasRecentesStyles.lista}>
      {escutasRecentes.map((escuta, posicao) => (
        <Box
          component="li"
          key={escuta.id}
          sx={EscutasRecentesStyles.item(posicao)}
        >
          <Box
            component={RouterLink}
            to={`/album/${escuta.album.mbid}`}
            state={ORIGEM_PERFIL}
            sx={EscutasRecentesStyles.cartao}
          >
            <CapaAlbum album={escuta.album} />
            <Typography sx={EscutasRecentesStyles.titulo}>
              {escuta.album.titulo}
            </Typography>
            <Typography sx={EscutasRecentesStyles.linha}>
              {escuta.album.credito}
            </Typography>
            <Typography component="span" sx={EscutasRecentesStyles.linhaNota}>
              {getDataCurta(escuta.ouvidaEm)}
              <NotaEstrelas nota={escuta.nota} tamanho={11} />
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  </Box>
);
