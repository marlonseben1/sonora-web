import { Box, Button, Stack, Typography } from '@mui/material';
import { useSair } from 'modules/entidades/sessao';
import { PrimeiroAcessoTextos } from './primeiroAcesso.static';

// Provisória: a API manda quem ainda não escolheu o nome de usuário para cá.
export const PrimeiroAcesso = () => {
  const { sair, saindo } = useSair();

  return (
    <Box
      component="main"
      sx={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', p: 6 }}
    >
      <Stack spacing={4} sx={{ maxWidth: 360, textAlign: 'center' }}>
        <Typography variant="h1">{PrimeiroAcessoTextos.titulo}</Typography>
        <Typography sx={{ color: 'text.secondary' }}>
          {PrimeiroAcessoTextos.provisorio}
        </Typography>
        <Button
          variant="outlined"
          disabled={saindo}
          onClick={() => void sair()}
        >
          {saindo ? PrimeiroAcessoTextos.saindo : PrimeiroAcessoTextos.sair}
        </Button>
      </Stack>
    </Box>
  );
};
