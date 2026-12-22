export type SeletorNotaProps = {
  /** 1 a 10 (meia estrela cada), ou null antes de escolher. */
  nota: number | null;
  aoMudar: (nota: number) => void;
  /** Mensagem de erro do campo, no lugar da dica. */
  erro?: string;
};
