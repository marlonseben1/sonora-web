import { http } from 'shared/lib';
import type {
  AlteracaoConta,
  Conta,
  DadosOnboarding,
  Disponibilidade,
  Exportacao,
  Favoritos,
} from './usuario.types';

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

  alterarConta: (alteracao: AlteracaoConta) =>
    http
      .patch<Conta>('/minha-conta', alteracao)
      .then((resposta) => resposta.data),

  favoritos: () =>
    http
      .get<Favoritos>('/minha-conta/favoritos')
      .then((resposta) => resposta.data),

  salvarFavoritos: (mbids: string[]) =>
    http
      .put<Favoritos>('/minha-conta/favoritos', { albuns: mbids })
      .then((resposta) => resposta.data),

  // O nome do arquivo vem no Content-Disposition, que a API expõe ao site.
  exportar: () =>
    http.get<Exportacao>('/minha-conta/exportacao').then((resposta) => ({
      dados: resposta.data,
      disposicao: String(resposta.headers['content-disposition'] ?? ''),
    })),

  excluirConta: (confirmacao: string) =>
    http
      .delete('/minha-conta', { data: { confirmacao } })
      .then(() => undefined),
};
