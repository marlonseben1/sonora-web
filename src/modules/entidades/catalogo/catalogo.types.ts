import type { components } from 'shared/api';

export type Album = components['schemas']['Album'];
export type PaginaBusca = components['schemas']['PaginaBusca'];
export type AlbumResumo = components['schemas']['AlbumResumo'];

/**
 * O que um link para o Álbum leva no `state` da rota: de onde a pessoa veio, para a barra lateral
 * marcar o item certo. Só o perfil marca: da busca, o "Registrar escuta" já é o destaque.
 */
export type EstadoRotaAlbum = { origem: 'perfil' };
