import { useEffect, useEffectEvent, useRef } from 'react';
import type { OpcoesVoltarFechaDialog } from './dialogs.types';

const naEntradaDoDialog = (chave: string) =>
  Boolean(window.history.state?.[chave]);

// Sem empurrar duas vezes: no StrictMode o efeito roda de novo, e o Voltar tem de fechar de primeira.
const marcarEntrada = (chave: string) => {
  if (!naEntradaDoDialog(chave)) {
    window.history.pushState({ ...window.history.state, [chave]: true }, '');
  }
};

/**
 * Abrir o dialog empurra uma entrada no histórico, para o Voltar do celular fechá-lo em vez de sair
 * da tela. `sair` é o fechar dos botões: fecha e tira a entrada.
 */
export const useVoltarFechaDialog = <R>({
  chave,
  fechar,
  podeFechar,
  aoRecusar,
}: OpcoesVoltarFechaDialog<R>) => {
  // Já fechando: o Voltar que a saída provoca não pode ser tratado como um pedido de fechar.
  const saindo = useRef(false);

  const aoVoltar = useEffectEvent(() => {
    if (saindo.current) {
      return;
    }
    if (!podeFechar || podeFechar()) {
      saindo.current = true;
      fechar();
      return;
    }
    // O dialog continua aberto: a entrada volta, para o próximo Voltar ainda cair nele.
    marcarEntrada(chave);
    aoRecusar?.();
  });

  useEffect(() => {
    const ouvir = () => aoVoltar();

    marcarEntrada(chave);
    window.addEventListener('popstate', ouvir);
    return () => window.removeEventListener('popstate', ouvir);
  }, [chave]);

  const sair = (resultado?: R) => {
    // Um segundo toque antes de o Voltar da saída acontecer voltaria mais uma página.
    if (saindo.current) {
      return;
    }
    saindo.current = true;
    fechar(resultado);
    if (naEntradaDoDialog(chave)) {
      window.history.back();
    }
  };

  return { sair };
};
