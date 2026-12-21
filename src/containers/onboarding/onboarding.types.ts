import type { ReactNode } from 'react';

export type OnboardingCampos = {
  nomeUsuario: string;
  nomeExibicao: string;
  aceite: boolean;
};

/** Texto embaixo do nome de usuário e o tom dele (erro em vermelho, disponível em verde). */
export type SituacaoNomeUsuario = {
  texto?: string;
  tom: 'erro' | 'ok' | 'neutro';
};

export type CampoProps = { id: string; rotulo: string; children: ReactNode };
