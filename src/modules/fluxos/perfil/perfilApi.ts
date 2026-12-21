import { http } from 'shared/lib';
import type { DadosPerfil } from './perfil.types';

export const PerfilApi = {
  buscar: (nomeUsuario: string) =>
    http
      .get<DadosPerfil>(`/perfis/${encodeURIComponent(nomeUsuario)}`)
      .then((resposta) => resposta.data),
};
