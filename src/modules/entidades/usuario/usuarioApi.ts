import type { components } from 'shared/api';
import { http } from 'shared/lib';

type Conta = components['schemas']['Conta'];

export const UsuarioApi = {
  minhaConta: () =>
    http.get<Conta>('/minha-conta').then((resposta) => resposta.data),
};
