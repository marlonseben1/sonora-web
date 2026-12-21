import type { ReactNode } from 'react';

export type EmptyStateProps = {
  icone: ReactNode;
  titulo: string;
  texto: string;
  /** Botões da mensagem (a ação principal primeiro). */
  acoes?: ReactNode;
  /** Nível do título: h1 quando a mensagem é a tela inteira, h2 dentro de uma tela. */
  nivel?: 'h1' | 'h2';
};
