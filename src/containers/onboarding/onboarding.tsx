import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {
  COR_DO_TOM,
  TAMANHO_MAX_NOME_USUARIO,
  UsuarioRules,
  UsuarioTextos,
} from 'modules/entidades/usuario';
import { Controller } from 'react-hook-form';
import { Link as RouterLink } from 'react-router';
import { TextoOculto } from 'shared/ui/textoOculto';
import { OnboardingRules } from './onboarding.rules';
import { OnboardingTextos } from './onboarding.static';
import type { CampoProps } from './onboarding.types';
import { useOnboarding } from './useOnboarding';

const {
  aceite: Aceite,
  nomeUsuario: AjudaUsuario,
  nomeExibicao: AjudaExibicao,
} = OnboardingTextos;

const Campo = (props: CampoProps) => (
  <Stack spacing={1.5}>
    <FormLabel htmlFor={props.id}>{props.rotulo}</FormLabel>
    {props.children}
  </Stack>
);

export const Onboarding = () => {
  const {
    sair,
    conta,
    aceite,
    saindo,
    comecar,
    control,
    enviando,
    sugerido,
    situacaoUsuario,
  } = useOnboarding();

  if (!conta) {
    return null;
  }
  // Nos campos, o ref do React Hook Form vai só para o input (inputRef): espalhado com {...field},
  // ele parava no div de fora do TextField e o foco no campo com erro não funcionava.
  return (
    <Box
      component="main"
      sx={{
        minHeight: '100dvh',
        maxWidth: { md: 680 + 2 * 48 },
        mx: 'auto',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: { md: 'center' },
        gap: { xs: 6, md: 8 },
        px: { xs: 5, md: 12 },
        py: { xs: 7, md: 10 },
      }}
    >
      <Stack spacing={3}>
        <Typography variant="h2" component="h1">
          {OnboardingTextos.titulo}
        </Typography>
        <Typography sx={{ color: 'text.secondary' }}>
          {OnboardingTextos.frase}
        </Typography>
      </Stack>
      <Box
        component="form"
        noValidate
        onSubmit={(evento) => void comecar(evento)}
        sx={{
          flex: { xs: 1, md: 'none' },
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        <Controller
          name="nomeUsuario"
          control={control}
          rules={UsuarioRules.nomeUsuario}
          render={({ field: { ref, onChange, ...field } }) => (
            <Campo id="nomeUsuario" rotulo={UsuarioTextos.nomeUsuario.rotulo}>
              <TextField
                {...field}
                id="nomeUsuario"
                inputRef={ref}
                // O nome de usuário só aceita minúsculas: a maiúscula digitada já vira minúscula.
                onChange={(evento) =>
                  onChange(evento.target.value.toLowerCase())
                }
                fullWidth
                error={situacaoUsuario.tom === 'erro'}
                helperText={
                  <>
                    <Box
                      component="span"
                      aria-live="polite"
                      sx={{
                        display: 'block',
                        color: COR_DO_TOM[situacaoUsuario.tom],
                      }}
                    >
                      {situacaoUsuario.texto}
                    </Box>
                    <Box
                      component="span"
                      sx={{ display: 'block', color: 'text.secondary' }}
                    >
                      {sugerido && AjudaUsuario.sugerido}
                      {AjudaUsuario.trocaEm30Dias}
                    </Box>
                  </>
                }
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">@</InputAdornment>
                    ),
                  },
                  htmlInput: {
                    maxLength: TAMANHO_MAX_NOME_USUARIO,
                    autoComplete: 'off',
                    autoCapitalize: 'off',
                    spellCheck: false,
                  },
                }}
              />
            </Campo>
          )}
        />
        <Controller
          name="nomeExibicao"
          control={control}
          rules={UsuarioRules.nomeExibicao}
          render={({ field: { ref, ...field }, fieldState }) => (
            <Campo id="nomeExibicao" rotulo={UsuarioTextos.nomeExibicao.rotulo}>
              <TextField
                {...field}
                id="nomeExibicao"
                inputRef={ref}
                fullWidth
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message ?? AjudaExibicao.ajuda}
              />
            </Campo>
          )}
        />
        <Controller
          name="aceite"
          control={control}
          rules={OnboardingRules.aceite}
          render={({ field, fieldState }) => (
            <Box>
              <FormControlLabel
                sx={{ alignItems: 'flex-start', mx: 0, gap: 3 }}
                control={
                  <Checkbox
                    name={field.name}
                    checked={field.value}
                    onBlur={field.onBlur}
                    onChange={(evento) => field.onChange(evento.target.checked)}
                    slotProps={{
                      input: {
                        ref: field.ref,
                        'aria-invalid': Boolean(fieldState.error),
                        'aria-describedby': fieldState.error
                          ? 'aceite-erro'
                          : undefined,
                      },
                    }}
                    sx={{ p: 0 }}
                  />
                }
                label={
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {Aceite.antes}
                    {/* Nova aba: voltar daqui perderia o que já foi digitado. */}
                    <Link
                      component={RouterLink}
                      to="/termos"
                      target="_blank"
                      rel="noreferrer"
                      color="inherit"
                    >
                      {Aceite.termos}
                      <TextoOculto>{Aceite.novaAba}</TextoOculto>
                    </Link>
                    {Aceite.meio}
                    <Link
                      component={RouterLink}
                      to="/privacidade"
                      target="_blank"
                      rel="noreferrer"
                      color="inherit"
                    >
                      {Aceite.privacidade}
                      <TextoOculto>{Aceite.novaAba}</TextoOculto>
                    </Link>
                    {Aceite.depois}
                  </Typography>
                }
              />
              {fieldState.error && (
                <FormHelperText id="aceite-erro" error>
                  {fieldState.error.message}
                </FormHelperText>
              )}
            </Box>
          )}
        />
        {/* No celular, Começar e Sair ficam no pé da tela. */}
        <Box sx={{ flex: 1, display: { md: 'none' } }} />
        <Stack spacing={2}>
          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={!aceite || enviando || saindo}
          >
            {OnboardingTextos.comecar}
          </Button>
          <Button
            variant="text"
            fullWidth
            disabled={saindo || enviando}
            onClick={() => void sair()}
            sx={{ color: 'text.secondary' }}
          >
            {saindo ? OnboardingTextos.saindo : OnboardingTextos.sair}
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};
