import { type ComponentType, createElement } from 'react';
import { create } from 'zustand';
import { DialogConfirmacao } from './dialogConfirmacao';
import type {
  DialogAberto,
  DialogControle,
  OpcoesConfirmacao,
} from './dialogs.types';

// Pilha dos dialogs na tela; o último aberto fica por cima.
export const DialogsStore = create<{ abertos: DialogAberto[] }>()(() => ({
  abertos: [],
}));

let ultimoId = 0;

const alterar = (mudanca: (lista: DialogAberto[]) => DialogAberto[]) =>
  DialogsStore.setState(({ abertos }) => ({ abertos: mudanca(abertos) }));

/**
 * Abre `Componente` com `props` e devolve uma promessa com o que ele passar ao `fechar` (ou
 * `undefined`, se fechar sem resultado). Funciona dentro e fora do React.
 */
const open = <P extends object, R>(
  Componente: ComponentType<P & DialogControle<R>>,
  props: P,
) =>
  new Promise<R | undefined>((resolver) => {
    ultimoId += 1;
    const id = ultimoId;
    const fechar = (resultado?: R) => {
      alterar((lista) =>
        lista.map((dialog) =>
          dialog.id === id ? { ...dialog, aberto: false } : dialog,
        ),
      );
      resolver(resultado);
    };
    const aoSair = () =>
      alterar((lista) => lista.filter((dialog) => dialog.id !== id));
    const renderizar = (aberto: boolean) =>
      createElement(Componente, { ...props, aberto, fechar, aoSair });

    alterar((lista) => [
      ...lista,
      { id, aberto: true, fechar: () => fechar(), renderizar },
    ]);
  });

export const Dialogs = {
  open,
  /** Pergunta antes de uma ação: `true` só se a pessoa confirmar. */
  confirm: async (opcoes: OpcoesConfirmacao) =>
    (await open(DialogConfirmacao, opcoes)) === true,
  /** Fecha tudo sem resultado: quando a sessão acaba, nada pode ficar por cima da tela de Entrar. */
  fecharTodos: () => {
    for (const dialog of DialogsStore.getState().abertos) {
      if (dialog.aberto) {
        dialog.fechar();
      }
    }
  },
};
