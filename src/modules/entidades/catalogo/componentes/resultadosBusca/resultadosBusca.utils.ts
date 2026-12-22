import type { AlbumResumo, PaginaBusca } from '../../catalogo.types';
import { getNomeDoTipo } from '../../catalogo.utils';

/** "Álbum · Radiohead · 1997" (sem o ano quando ele não é conhecido). */
export const getLinhaDoResultado = ({
  tipoPrimario,
  credito,
  ano,
}: AlbumResumo) =>
  [getNomeDoTipo(tipoPrimario), credito, ano].filter(Boolean).join(' · ');

/** Os álbuns de todas as páginas, sem repetir: o catálogo pode mudar entre uma página e outra. */
export const getResultados = (paginas: PaginaBusca[] = []) => {
  const vistos = new Set<string>();

  return paginas
    .flatMap((pagina) => pagina.itens)
    .filter((album) => {
      const repetido = vistos.has(album.mbid);

      vistos.add(album.mbid);
      return !repetido;
    });
};
