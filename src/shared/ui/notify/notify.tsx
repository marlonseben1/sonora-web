import { useMediaQuery, useTheme } from '@mui/material';
import { Toaster, toast } from 'sonner';

type NotifyHostProps = {
  /**
   * Distância do fundo, em px, enquanto o site está no tamanho celular (abaixo do `md`): o toast
   * fica acima do que estiver preso embaixo da tela.
   */
  distanciaDoFundo: number;
};

type OpcoesErro = {
  id?: string;
  descricao?: string;
};

export const Notify = {
  sucesso: (texto: string) => toast.success(texto),
  erro: (texto: string, { id, descricao }: OpcoesErro = {}) =>
    toast.error(texto, { id, description: descricao }),
};

/** Onde os toasts aparecem: embaixo no celular, no canto inferior direito no desktop. */
export const NotifyHost = ({ distanciaDoFundo }: NotifyHostProps) => {
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up('md'));
  // O sonner usa `mobileOffset` abaixo de 600 px e `offset` acima: os dois valem até o `md`.
  const celular = {
    bottom: `calc(${distanciaDoFundo}px + env(safe-area-inset-bottom))`,
  };

  return (
    <Toaster
      theme="dark"
      position={desktop ? 'bottom-right' : 'bottom-center'}
      offset={desktop ? undefined : celular}
      mobileOffset={celular}
      toastOptions={{
        style: {
          background: theme.palette.background.paper,
          color: theme.palette.text.primary,
          border: `1px solid ${theme.palette.divider}`,
          fontFamily: theme.typography.fontFamily,
        },
      }}
    />
  );
};
