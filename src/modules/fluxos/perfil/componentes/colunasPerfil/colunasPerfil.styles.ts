export const ColunasPerfilStyles = {
  colunas: {
    display: 'grid',
    // minmax(0, …): sem isso a fileira de escutas, que rola para o lado, alarga a coluna.
    gridTemplateColumns: {
      xs: 'minmax(0, 1fr)',
      md: 'minmax(300px, 360px) minmax(0, 1fr)',
    },
    alignItems: 'start',
    rowGap: 6,
    columnGap: 14,
  },
};
