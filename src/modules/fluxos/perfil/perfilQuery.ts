import { createQuery } from 'shared/queries';
import { CHAVE_PERFIL } from './perfil.constants';
import { PerfilApi } from './perfilApi';

export const PerfilQuery = {
  usePerfil: createQuery(CHAVE_PERFIL, PerfilApi.buscar),
};
