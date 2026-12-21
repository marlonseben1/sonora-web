import { Box, Button, Stack, Typography } from '@mui/material';
import { normalize } from 'shared/errors';
import { AppTextos } from './app.static';

type Props = { erro: unknown; tentarDeNovo: () => void };

/** Tela inteira para quando a sessão ou a conta não carregam (sem conexão ou erro geral). */
export const TelaErro = ({ erro, tentarDeNovo }: Props) => {
  const { title, description } = normalize(erro);

  return (
    <Box
      component="main"
      sx={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', p: 6 }}
    >
      <Stack spacing={3} sx={{ maxWidth: 360, textAlign: 'center' }}>
        <Typography variant="h2" component="h1">
          {title}
        </Typography>
        <Typography sx={{ color: 'text.secondary' }}>{description}</Typography>
        <Button variant="contained" onClick={tentarDeNovo}>
          {AppTextos.tentarDeNovo}
        </Button>
      </Stack>
    </Box>
  );
};
