import type { components } from 'shared/api';
import { http } from 'shared/lib';

type RespostaRenovar = components['schemas']['RespostaRenovar'];

// As rotas de /auth usam o cookie HttpOnly da sessão, por isso levam withCredentials.
export const SessaoApi = {
  renovar: () =>
    http
      .post<RespostaRenovar>('/auth/refresh', undefined, {
        withCredentials: true,
      })
      .then((resposta) => resposta.data),
  sair: () =>
    http
      .post('/auth/sair', undefined, { withCredentials: true })
      .then(() => undefined),
};
