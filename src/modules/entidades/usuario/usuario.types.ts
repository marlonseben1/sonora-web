import type { components } from 'shared/api';

export type Conta = components['schemas']['Conta'];
export type AlteracaoConta = components['schemas']['AlteracaoConta'];
export type AlbumFavorito = components['schemas']['AlbumFavorito'];
export type Favoritos = components['schemas']['Favoritos'];
export type Exportacao = components['schemas']['Exportacao'];
export type Disponibilidade = components['schemas']['Disponibilidade'];
// Na API, o onboarding se chama primeiro acesso.
export type DadosOnboarding = components['schemas']['PrimeiroAcesso'];

/** Texto embaixo do nome de usuário e o tom dele (erro em vermelho, disponível em verde). */
export type SituacaoNomeUsuario = {
  texto?: string;
  tom: 'erro' | 'ok' | 'neutro';
};

/** O que o formulário sabe do nome de usuário além do valor do campo. */
export type OpcoesDisponibilidade = {
  /** Erro do formulário no campo (formato, obrigatório ou vindo da API), que ganha da checagem. */
  erro?: string;
  /** O nome que a pessoa já tem: ele não é consultado e aparece como "Seu nome atual". */
  atual?: string;
};
