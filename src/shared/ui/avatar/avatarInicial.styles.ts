import type { SxProps, Theme } from '@mui/material/styles';

export const AvatarInicialStyles = {
  circulo: (tamanho: number): SxProps<Theme> => ({
    width: tamanho,
    height: tamanho,
    flex: 'none',
    display: 'grid',
    placeItems: 'center',
    borderRadius: '50%',
    bgcolor: 'background.paper',
    border: 1,
    borderColor: 'divider',
    color: 'text.secondary',
    fontFamily: (tema) => tema.typography.h1.fontFamily,
    fontWeight: 700,
    fontSize: tamanho * 0.4,
    lineHeight: 1,
  }),
};
