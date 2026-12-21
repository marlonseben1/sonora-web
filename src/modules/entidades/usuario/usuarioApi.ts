import type { components } from 'shared/api';
import { http } from 'shared/lib';

type Conta = components['schemas']['Conta'];
type Disponibilidade = components['schemas']['Disponibilidade'];
// Na API, o onboarding se chama primeiro acesso.
export type DadosOnboarding = components['schemas']['PrimeiroAcesso'];

export const UsuarioApi = {
  minhaConta: () =>
    http.get<Conta>('/minha-conta').then((resposta) => resposta.data),

  nomeUsuarioDisponivel: (valor: string) =>
    http
      .get<Disponibilidade>('/minha-conta/nome-usuario-disponivel', {
        params: { valor },
      })
      .then((resposta) => resposta.data),

  concluirOnboarding: (dados: DadosOnboarding) =>
    http
      .post<Conta>('/minha-conta/primeiro-acesso', dados)
      .then((resposta) => resposta.data),
};
