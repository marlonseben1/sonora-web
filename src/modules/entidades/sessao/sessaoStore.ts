import { create } from 'zustand';

type SessaoEstado = {
  /** verificando: restaurando pelo cookie ao abrir o site; falhou: a restauração não teve resposta. */
  status: 'verificando' | 'logado' | 'deslogado' | 'falhou';
  /** Só em memória: nunca vai para localStorage, sessionStorage ou cookie. */
  accessToken: string | null;
  /** A pessoa tocou em Sair (não volta para a tela de onde saiu ao entrar de novo). */
  saiu: boolean;
  erro: unknown;
};

export const SessaoStore = create<SessaoEstado>()(() => ({
  status: 'verificando',
  accessToken: null,
  saiu: false,
  erro: null,
}));
