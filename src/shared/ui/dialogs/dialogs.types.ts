import type { ReactNode } from 'react';

/** O que todo dialog aberto pelo `Dialogs.open` recebe, além das próprias props. */
export type DialogControle<R> = {
  /** Vira false ao fechar: o dialog anima a saída e só então some. */
  aberto: boolean;
  /** Fecha e resolve a promessa do `Dialogs.open` com o resultado. */
  fechar: (resultado?: R) => void;
  /** Chame quando a animação de saída terminar (`onExited` da transição). */
  aoSair: () => void;
};

export type DialogAberto = {
  id: number;
  aberto: boolean;
  fechar: () => void;
  renderizar: (aberto: boolean) => ReactNode;
};

export type OpcoesConfirmacao = {
  titulo: string;
  texto: string;
  /** Rótulo do botão que confirma. */
  confirmar: string;
  /** Rótulo do botão que desiste (padrão: "Cancelar"). */
  cancelar?: string;
  /** Ação destrutiva: o botão de confirmar fica na cor de erro. */
  perigo?: boolean;
};

export type DialogConfirmacaoProps = OpcoesConfirmacao &
  DialogControle<boolean>;
