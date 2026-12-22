import type { ReactNode } from 'react';

export type OnboardingCampos = {
  nomeUsuario: string;
  nomeExibicao: string;
  aceite: boolean;
};

export type CampoProps = { id: string; rotulo: string; children: ReactNode };
