import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import { DialogConfirmacaoStyles } from './dialogConfirmacao.styles';
import { DialogsTextos } from './dialogs.static';
import type { DialogConfirmacaoProps } from './dialogs.types';
import { useDialogConfirmacao } from './useDialogConfirmacao';

/** Pergunta com Cancelar e a ação; fechar por fora (Esc, fundo) conta como Cancelar. */
export const DialogConfirmacao = ({
  texto,
  titulo,
  aberto,
  fechar,
  aoSair,
  perigo,
  cancelar,
  confirmar,
}: DialogConfirmacaoProps) => {
  const { idTexto } = useDialogConfirmacao();

  return (
    <Dialog
      open={aberto}
      role="alertdialog"
      aria-describedby={idTexto}
      onClose={() => fechar(false)}
      slotProps={{
        paper: { sx: DialogConfirmacaoStyles.papel },
        transition: { onExited: aoSair },
      }}
    >
      <DialogTitle variant="h2" sx={DialogConfirmacaoStyles.titulo}>
        {titulo}
      </DialogTitle>
      <DialogContent sx={DialogConfirmacaoStyles.texto}>
        <DialogContentText id={idTexto}>{texto}</DialogContentText>
      </DialogContent>
      <DialogActions sx={DialogConfirmacaoStyles.botoes}>
        <Button variant="outlined" onClick={() => fechar(false)}>
          {cancelar ?? DialogsTextos.cancelar}
        </Button>
        <Button
          variant="contained"
          onClick={() => fechar(true)}
          sx={DialogConfirmacaoStyles.confirmar(perigo)}
        >
          {confirmar}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
