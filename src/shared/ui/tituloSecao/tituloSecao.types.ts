import type { ReactNode } from 'react';

export type TituloSecaoProps = {
  titulo: string;
  /** À direita do título: uma contagem ou um link. */
  lateral?: ReactNode;
};
