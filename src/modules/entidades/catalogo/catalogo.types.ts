import type { components } from 'shared/api';

export type Album = components['schemas']['Album'];
export type PaginaBusca = components['schemas']['PaginaBusca'];

/**
 * O que um link para o Álbum leva no `state` da rota: de onde a pessoa veio, para a barra lateral
 * marcar o item certo (Perfil, Diário ou Registrar escuta).
 */
export type EstadoRotaAlbum = { origem: 'perfil' | 'diario' | 'adicionar' };
