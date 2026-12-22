import { getNomeDoTipo } from 'modules/entidades/catalogo';
import type { components } from 'shared/api';

type AlbumResumo = components['schemas']['AlbumResumo'];
type PaginaBusca = components['schemas']['PaginaBusca'];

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
