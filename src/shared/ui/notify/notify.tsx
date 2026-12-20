import { useMediaQuery, useTheme } from '@mui/material';
import { Toaster, toast } from 'sonner';

type OpcoesErro = {
  id?: string;
  descricao?: string;
};

export const Notify = {
  erro: (texto: string, { id, descricao }: OpcoesErro = {}) =>
    toast.error(texto, { id, description: descricao }),
};

/** Onde os toasts aparecem: embaixo no celular, no canto inferior direito no desktop. */
export const NotifyHost = () => {
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up('md'));

  return (
    <Toaster
      theme="dark"
      position={desktop ? 'bottom-right' : 'bottom-center'}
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
