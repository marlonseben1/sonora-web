import { useVoltar } from 'shared/hooks';

/** Volta para onde a pessoa estava; aberta por link direto, vai ao início (perfil ou Entrar). */
export const useDocumento = () => {
  const voltar = useVoltar();

  return { voltar };
};
