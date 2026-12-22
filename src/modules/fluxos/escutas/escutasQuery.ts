import { createQuery } from 'shared/queries';
import { EscutasApi } from './escutasApi';

export const EscutasQuery = {
  /** Suas escutas de um álbum e a nota atual (a da escuta mais recente). */
  useDoAlbum: createQuery('escutasDoAlbum', EscutasApi.doAlbum),
};
