import type { SxProps, Theme } from '@mui/material/styles';
import { getCorDoMbid } from './capaAlbum.utils';

export const CapaAlbumStyles = {
  caixa: (mbid: string): SxProps<Theme> => ({
    width: 1,
    aspectRatio: '1',
    flex: 'none',
    overflow: 'hidden',
    borderRadius: '6px',
    bgcolor: getCorDoMbid(mbid),
    display: 'grid',
    placeItems: 'center',
    containerType: 'inline-size',
  }),
  inicial: {
    fontFamily: (tema) => tema.typography.h1.fontFamily,
    fontWeight: 700,
    fontSize: '42cqw',
    lineHeight: 1,
    color: 'rgb(255 255 255 / 0.85)',
  } satisfies SxProps<Theme>,
  imagem: { width: 1, height: 1, objectFit: 'cover', display: 'block' },
};
