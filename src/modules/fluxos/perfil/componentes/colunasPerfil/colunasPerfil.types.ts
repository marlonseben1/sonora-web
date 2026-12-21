import type { ReactNode } from 'react';

export type ColunasPerfilProps = {
  /** Cabeçalho, ações, top 4 e notas. */
  esquerda: ReactNode;
  /** Escutas recentes, ou a mensagem do perfil sem escutas. */
  direita: ReactNode;
};
