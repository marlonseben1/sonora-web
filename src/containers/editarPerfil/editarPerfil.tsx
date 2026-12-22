import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import WarningRounded from '@mui/icons-material/WarningRounded';
import WifiOffRounded from '@mui/icons-material/WifiOffRounded';
import {
  Box,
  Button,
  ButtonBase,
  FormLabel,
  InputAdornment,
  Skeleton,
  TextField,
  Typography,
} from '@mui/material';
import {
  COR_DO_TOM,
  TAMANHO_MAX_NOME_USUARIO,
  UsuarioRules,
  UsuarioTextos,
} from 'modules/entidades/usuario';
import { EditorTop4 } from 'modules/fluxos/perfil';
import { Controller } from 'react-hook-form';
import { Link } from 'react-router';
import { EmptyState } from 'shared/ui/emptyState';
import { TextoOculto } from 'shared/ui/textoOculto';
import { LINHAS_ESQUELETO } from './editarPerfil.constants';
import { EditarPerfilRules } from './editarPerfil.rules';
import { EditarPerfilTextos } from './editarPerfil.static';
import { EditarPerfilStyles } from './editarPerfil.styles';
import { useEditarPerfil } from './useEditarPerfil';

/** Nomes, bio e top 4 da pessoa; Salvar volta ao perfil. */
export const EditarPerfil = () => {
  const {
    falha,
    voltar,
    salvar,
    control,
    situacao,
    salvando,
    contador,
    isFetching,
    nomeTravado,
    idFormulario,
    tentarDeNovo,
    ajudaUsuario,
    varianteSalvar,
    situacaoUsuario,
  } = useEditarPerfil();

  const botaoTentarDeNovo = (
    <Button variant="contained" disabled={isFetching} onClick={tentarDeNovo}>
      {EditarPerfilTextos.tentarDeNovo}
    </Button>
  );

  // Nos campos, o ref do React Hook Form vai só para o input (inputRef), para o foco no campo com
  // erro funcionar.
  return (
    <Box sx={EditarPerfilStyles.pagina}>
      <Box component="header" sx={EditarPerfilStyles.cabecalho}>
        <Button
          variant="text"
          onClick={voltar}
          disabled={salvando}
          sx={EditarPerfilStyles.cancelar}
        >
          {EditarPerfilTextos.cancelar}
        </Button>
        <Typography variant="h1" sx={EditarPerfilStyles.titulo}>
          {EditarPerfilTextos.titulo}
        </Typography>
        <Button
          type="submit"
          form={idFormulario}
          variant={varianteSalvar}
          loading={salvando}
          disabled={situacao !== 'pronto'}
          sx={EditarPerfilStyles.salvar}
        >
          {EditarPerfilTextos.salvar}
        </Button>
      </Box>

      {situacao === 'carregando' && (
        <Box role="status" sx={EditarPerfilStyles.esqueletos}>
          <TextoOculto>{EditarPerfilTextos.carregando}</TextoOculto>
          <Box sx={EditarPerfilStyles.esqueletoColuna}>
            <Skeleton animation="wave" sx={EditarPerfilStyles.esqueletoCampo} />
            <Skeleton animation="wave" sx={EditarPerfilStyles.esqueletoCampo} />
            <Skeleton animation="wave" sx={EditarPerfilStyles.esqueletoBio} />
          </Box>
          <Box sx={EditarPerfilStyles.esqueletoColuna}>
            {LINHAS_ESQUELETO.map((linha) => (
              <Skeleton
                key={linha}
                animation="wave"
                sx={EditarPerfilStyles.esqueletoTop4}
              />
            ))}
          </Box>
        </Box>
      )}
      {situacao === 'semConexao' && (
        <EmptyState
          icone={<WifiOffRounded />}
          titulo={EditarPerfilTextos.semConexao.titulo}
          texto={EditarPerfilTextos.semConexao.texto}
          acoes={botaoTentarDeNovo}
        />
      )}
      {situacao === 'erro' && falha && (
        <EmptyState
          icone={<WarningRounded />}
          titulo={falha.title}
          texto={falha.description}
          acoes={botaoTentarDeNovo}
        />
      )}
      {situacao === 'pronto' && (
        <Box
          component="form"
          id={idFormulario}
          noValidate
          onSubmit={(evento) => void salvar(evento)}
          sx={EditarPerfilStyles.formulario}
        >
          <Box sx={EditarPerfilStyles.campos}>
            <Controller
              name="nomeExibicao"
              control={control}
              rules={UsuarioRules.nomeExibicao}
              render={({ field: { ref, ...field }, fieldState }) => (
                <Box sx={EditarPerfilStyles.campo}>
                  <FormLabel htmlFor="nomeExibicao">
                    {UsuarioTextos.nomeExibicao.rotulo}
                  </FormLabel>
                  <TextField
                    {...field}
                    id="nomeExibicao"
                    inputRef={ref}
                    fullWidth
                    disabled={salvando}
                    error={Boolean(fieldState.error)}
                    helperText={fieldState.error?.message}
                  />
                </Box>
              )}
            />
            <Controller
              name="nomeUsuario"
              control={control}
              rules={UsuarioRules.nomeUsuario}
              render={({ field: { ref, onChange, ...field } }) => (
                <Box sx={EditarPerfilStyles.campo}>
                  <FormLabel htmlFor="nomeUsuario">
                    {UsuarioTextos.nomeUsuario.rotulo}
                  </FormLabel>
                  <TextField
                    {...field}
                    id="nomeUsuario"
                    inputRef={ref}
                    // O nome de usuário só aceita minúsculas: a maiúscula digitada já vira minúscula.
                    onChange={(evento) =>
                      onChange(evento.target.value.toLowerCase())
                    }
                    fullWidth
                    disabled={salvando || nomeTravado}
                    error={situacaoUsuario.tom === 'erro'}
                    helperText={
                      <Box
                        component="span"
                        aria-live="polite"
                        sx={EditarPerfilStyles.situacaoUsuario(
                          COR_DO_TOM[situacaoUsuario.tom],
                        )}
                      >
                        {ajudaUsuario}
                      </Box>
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
                </Box>
              )}
            />
            <Controller
              name="bio"
              control={control}
              rules={EditarPerfilRules.bio}
              render={({ field: { ref, ...field }, fieldState }) => (
                <Box sx={EditarPerfilStyles.campo}>
                  <FormLabel htmlFor="bio">
                    {EditarPerfilTextos.bio.rotulo}
                  </FormLabel>
                  <TextField
                    {...field}
                    id="bio"
                    inputRef={ref}
                    fullWidth
                    multiline
                    minRows={3}
                    disabled={salvando}
                    error={Boolean(fieldState.error)}
                    helperText={fieldState.error?.message ?? contador}
                    sx={EditarPerfilStyles.contador}
                  />
                </Box>
              )}
            />
          </Box>
          <Box sx={EditarPerfilStyles.top4}>
            <Controller
              name="top4"
              control={control}
              render={({ field }) => (
                <EditorTop4
                  albuns={field.value}
                  aoMudar={field.onChange}
                  desabilitado={salvando}
                />
              )}
            />
          </Box>
          <ButtonBase
            component={Link}
            to="/conta"
            disabled={salvando}
            sx={EditarPerfilStyles.conta}
          >
            {EditarPerfilTextos.conta}
            <ChevronRightRounded
              aria-hidden="true"
              sx={EditarPerfilStyles.contaSeta}
            />
          </ButtonBase>
        </Box>
      )}
    </Box>
  );
};
