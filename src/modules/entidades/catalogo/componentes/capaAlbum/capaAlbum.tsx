import { Box } from '@mui/material';
import { getInicial } from 'shared/utils';
import { CapaAlbumTextos } from './capaAlbum.static';
import { CapaAlbumStyles } from './capaAlbum.styles';
import type { CapaAlbumProps } from './capaAlbum.types';
import { useCapaAlbum } from './useCapaAlbum';

/** Capa quadrada que ocupa a largura do pai; sem capa, a inicial sobre a cor do álbum. */
export const CapaAlbum = ({ album, tamanho = 250 }: CapaAlbumProps) => {
  const { mbid, titulo, capaUrl } = album;
  const { src, caixa, semCapa, aoFalhar } = useCapaAlbum(capaUrl, tamanho);

  return (
    <Box
      ref={caixa}
      role={semCapa ? 'img' : undefined}
      aria-label={semCapa ? CapaAlbumTextos.semCapa(titulo) : undefined}
      sx={CapaAlbumStyles.caixa(mbid)}
    >
      {semCapa && (
        <Box component="span" aria-hidden="true" sx={CapaAlbumStyles.inicial}>
          {getInicial(titulo)}
        </Box>
      )}
      {!semCapa && src && (
        <Box
          component="img"
          src={src}
          alt={CapaAlbumTextos.capaDe(titulo)}
          loading="lazy"
          decoding="async"
          onError={aoFalhar}
          sx={CapaAlbumStyles.imagem}
        />
      )}
    </Box>
  );
};
