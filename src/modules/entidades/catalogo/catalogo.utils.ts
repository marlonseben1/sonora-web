import { CatalogoTextos } from './catalogo.static';
import type { Album } from './catalogo.types';

/** Nome do tipo do álbum na tela ("Álbum", "EP"). */
export const getNomeDoTipo = (tipo: Album['tipoPrimario']) =>
  CatalogoTextos.tipos[tipo];
