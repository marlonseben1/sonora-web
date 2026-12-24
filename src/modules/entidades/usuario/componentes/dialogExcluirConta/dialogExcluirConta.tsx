import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormLabel,
  TextField,
} from '@mui/material';
import { DialogExcluirContaTextos } from './dialogExcluirConta.static';
import { DialogExcluirContaStyles } from './dialogExcluirConta.styles';
import type { DialogExcluirContaProps } from './dialogExcluirConta.types';
import { useDialogExcluirConta } from './useDialogExcluirConta';

/** Excluir a conta: texto da carência, o nome de usuário digitado e a ação em vermelho. */
export const DialogExcluirConta = ({
  nomeUsuario,
  aberto,
  fechar,
  aoSair,
}: DialogExcluirContaProps) => {
  const {
    erro,
    campo,
    valor,
    idCampo,
    idTexto,
    confere,
    digitar,
    excluir,
    cancelar,
    excluindo,
  } = useDialogExcluirConta({ nomeUsuario, fechar });

  return (
    <Dialog
      open={aberto}
      role="alertdialog"
      aria-describedby={idTexto}
      onClose={cancelar}
      slotProps={{
        paper: { sx: DialogExcluirContaStyles.papel },
        transition: { onExited: aoSair },
      }}
    >
      <Box
        component="form"
        noValidate
        onSubmit={(evento) => void excluir(evento)}
        sx={DialogExcluirContaStyles.formulario}
      >
        <DialogTitle variant="h2" sx={DialogExcluirContaStyles.titulo}>
          {DialogExcluirContaTextos.titulo}
        </DialogTitle>
        <DialogContent sx={DialogExcluirContaStyles.conteudo}>
          <DialogContentText id={idTexto}>
            {DialogExcluirContaTextos.texto}
          </DialogContentText>
          <Box sx={DialogExcluirContaStyles.campo}>
            <FormLabel htmlFor={idCampo}>
              {DialogExcluirContaTextos.digite.antes}
              <Box component="b" sx={DialogExcluirContaStyles.nome}>
                {nomeUsuario}
              </Box>
              {DialogExcluirContaTextos.digite.depois}
            </FormLabel>
            <TextField
              id={idCampo}
              inputRef={campo}
              value={valor}
              onChange={digitar}
              autoFocus
              fullWidth
              disabled={excluindo}
              error={Boolean(erro)}
              helperText={erro}
              slotProps={{
                htmlInput: {
                  autoComplete: 'off',
                  autoCapitalize: 'off',
                  spellCheck: false,
                },
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={DialogExcluirContaStyles.botoes}>
          <Button variant="outlined" disabled={excluindo} onClick={cancelar}>
            {DialogExcluirContaTextos.cancelar}
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={!confere}
            loading={excluindo}
            sx={DialogExcluirContaStyles.excluir}
          >
            {DialogExcluirContaTextos.confirmar}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
