import type { components } from 'shared/api';

export type Escuta = components['schemas']['Escuta'];
export type NovaEscuta = components['schemas']['NovaEscuta'];
export type AlteracaoEscuta = components['schemas']['AlteracaoEscuta'];
export type EscutasDoAlbum = components['schemas']['EscutasDoAlbum'];
export type PaginaEscutas = components['schemas']['PaginaEscutas'];

/** O álbum que aparece no topo do modal da escuta. */
export type AlbumDaEscuta = { mbid: string; titulo: string; credito: string };
