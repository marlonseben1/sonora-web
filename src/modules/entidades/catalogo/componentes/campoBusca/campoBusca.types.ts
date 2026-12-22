import type { ChangeEvent, FormEvent, Ref } from 'react';

export type CampoBuscaProps = {
  valor: string;
  aoDigitar: (evento: ChangeEvent<HTMLInputElement>) => void;
  /** Enter: busca na hora, sem esperar. */
  aoEnviar: (evento: FormEvent) => void;
  campoRef: Ref<HTMLInputElement>;
  /** Foco no campo ao aparecer. */
  focar: boolean;
};
