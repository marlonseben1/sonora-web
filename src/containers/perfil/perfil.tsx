import { Box, Button, Stack, Typography } from '@mui/material';
import { useSair } from 'modules/entidades/sessao';
import { UsuarioQuery } from 'modules/entidades/usuario';
import { PerfilTextos } from './perfil.static';

// Provisória: confirma que a sessão funciona até a tela Meu perfil existir.
export const Perfil = () => {
  const { data } = UsuarioQuery.useMinhaConta();
  const { sair, saindo } = useSair();

  return (
    <Box
      component="main"
      sx={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', p: 6 }}
    >
      <Stack spacing={4} sx={{ maxWidth: 360, textAlign: 'center' }}>
        <Typography variant="h1">
          {PerfilTextos.ola(data?.nomeExibicao ?? '')}
        </Typography>
        <Typography sx={{ color: 'text.secondary' }}>
          {PerfilTextos.provisorio}
        </Typography>
        <Button
          variant="outlined"
          disabled={saindo}
          onClick={() => void sair()}
        >
          {saindo ? PerfilTextos.saindo : PerfilTextos.sair}
        </Button>
      </Stack>
    </Box>
  );
};
