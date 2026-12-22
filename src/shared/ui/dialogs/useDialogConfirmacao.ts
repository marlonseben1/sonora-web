import { useId } from 'react';

/** O título já se liga ao dialog pelo `DialogTitle`; o texto precisa de um id para o aria-describedby. */
export const useDialogConfirmacao = () => {
  const idTexto = useId();

  return { idTexto };
};
