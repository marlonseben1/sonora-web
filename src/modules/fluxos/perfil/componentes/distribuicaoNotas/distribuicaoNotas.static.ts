export const DistribuicaoNotasTextos = {
  titulo: 'Notas',
  escutas: 'escutas',
  media: 'média',
  semMedia: '–',
  meia: '½',
  cinco: '5',
  resumo: (total: number, media: string, barras: string) =>
    `${total} ${total === 1 ? 'escuta' : 'escutas'}, média ${media}. Distribuição das notas: ${barras}.`,
  barra: (quantas: number, estrelas: string) => `${quantas} com ${estrelas}`,
};
