import CalendarTodayRounded from '@mui/icons-material/CalendarTodayRounded';
import DeleteRounded from '@mui/icons-material/DeleteRounded';
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  FormHelperText,
  InputBase,
  TextField,
  Typography,
} from '@mui/material';
import { Controller } from 'react-hook-form';
import { SeletorNota } from '../seletorNota/seletorNota';
import { DATA_MINIMA, TAMANHO_MAX_COMENTARIO } from './dialogEscuta.constants';
import { DialogEscutaRules } from './dialogEscuta.rules';
import { DialogEscutaTextos } from './dialogEscuta.static';
import { DialogEscutaStyles } from './dialogEscuta.styles';
import type { DialogEscutaProps } from './dialogEscuta.types';
import { useDialogEscuta } from './useDialogEscuta';

/**
 * Registrar ou editar uma escuta: dia, nota (obrigatória) e comentário. Folha que sobe de baixo no
 * celular e dialog centralizado no desktop. Abra pelo `EscutasDialogs`.
 */
export const DialogEscuta = (props: DialogEscutaProps) => {
  const {
    hoje,
    titulo,
    salvar,
    control,
    excluir,
    ocupado,
    semNota,
    contador,
    editando,
    salvando,
    subtitulo,
    idErroData,
    transicao,
    excluindo,
    pedirFechar,
    rotuloSalvar,
  } = useDialogEscuta(props);

  return (
    <Dialog
      open={props.aberto}
      onClose={() => void pedirFechar()}
      slots={{ transition: transicao.componente }}
      slotProps={{
        container: { sx: DialogEscutaStyles.container },
        paper: { sx: DialogEscutaStyles.papel },
        transition: transicao.props,
      }}
    >
      <Box
        component="form"
        noValidate
        onSubmit={salvar}
        sx={DialogEscutaStyles.formulario}
      >
        <Box aria-hidden="true" sx={DialogEscutaStyles.alca} />
        <div>
          <DialogTitle variant="h2" sx={DialogEscutaStyles.titulo}>
            {titulo}
          </DialogTitle>
          <Typography sx={DialogEscutaStyles.subtitulo}>{subtitulo}</Typography>
        </div>
        <Controller
          name="ouvidaEm"
          control={control}
          rules={DialogEscutaRules.ouvidaEm}
          render={({ field, fieldState }) => (
            <>
              <Box component="label" sx={DialogEscutaStyles.data}>
                <CalendarTodayRounded aria-hidden="true" />
                <Box component="span" sx={DialogEscutaStyles.dataTexto}>
                  <Box component="small" sx={DialogEscutaStyles.dataRotulo}>
                    {DialogEscutaTextos.ouvidoEm}
                  </Box>
                  <InputBase
                    type="date"
                    name={field.name}
                    value={field.value}
                    inputRef={field.ref}
                    onBlur={field.onBlur}
                    onChange={field.onChange}
                    disabled={ocupado}
                    error={Boolean(fieldState.error)}
                    inputProps={{
                      min: DATA_MINIMA,
                      max: hoje,
                      'aria-describedby': fieldState.error
                        ? idErroData
                        : undefined,
                    }}
                    sx={DialogEscutaStyles.dataCampo}
                  />
                </Box>
              </Box>
              {fieldState.error && (
                <FormHelperText
                  error
                  id={idErroData}
                  sx={DialogEscutaStyles.erroCampo}
                >
                  {fieldState.error.message}
                </FormHelperText>
              )}
            </>
          )}
        />
        <Controller
          name="nota"
          control={control}
          render={({ field, fieldState }) => (
            <SeletorNota
              nota={field.value}
              campoRef={field.ref}
              aoMudar={field.onChange}
              desabilitado={ocupado}
              erro={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="comentario"
          control={control}
          render={({ field, fieldState }) => (
            <TextField
              multiline
              minRows={3}
              name={field.name}
              value={field.value}
              inputRef={field.ref}
              onBlur={field.onBlur}
              onChange={field.onChange}
              disabled={ocupado}
              placeholder={DialogEscutaTextos.comentario}
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message ?? contador}
              slotProps={{
                htmlInput: {
                  maxLength: TAMANHO_MAX_COMENTARIO,
                  'aria-label': DialogEscutaTextos.comentario,
                },
              }}
              sx={DialogEscutaStyles.comentario}
            />
          )}
        />
        <Box sx={DialogEscutaStyles.botoes}>
          <Button
            variant="outlined"
            disabled={ocupado}
            onClick={() => void pedirFechar()}
            sx={DialogEscutaStyles.cancelar}
          >
            {DialogEscutaTextos.cancelar}
          </Button>
          <Button
            type="submit"
            variant="contained"
            loading={salvando}
            loadingPosition="start"
            disabled={semNota || ocupado}
            sx={DialogEscutaStyles.salvar}
          >
            {rotuloSalvar}
          </Button>
        </Box>
        {editando && (
          <Button
            variant="outlined"
            loading={excluindo}
            loadingPosition="start"
            disabled={ocupado}
            startIcon={<DeleteRounded />}
            onClick={() => void excluir()}
            sx={DialogEscutaStyles.excluir}
          >
            {DialogEscutaTextos.excluir}
          </Button>
        )}
      </Box>
    </Dialog>
  );
};
