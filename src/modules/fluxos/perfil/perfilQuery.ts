import { createQuery } from 'shared/queries';
import { PerfilApi } from './perfilApi';

export const PerfilQuery = {
  usePerfil: createQuery('perfil', PerfilApi.buscar),
};
