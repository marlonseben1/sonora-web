import { Box, Stack, Typography } from '@mui/material';
import { EmptyStateStyles } from './emptyState.styles';
import type { EmptyStateProps } from './emptyState.types';

/** Vazio, erro, sem conexão e não encontrado: ícone numa bola, título, uma frase e as ações. */
export const EmptyState = ({
  icone,
  titulo,
  texto,
  acoes,
  nivel = 'h2',
}: EmptyStateProps) => (
  <Stack spacing={3} sx={EmptyStateStyles.caixa}>
    <Box aria-hidden="true" sx={EmptyStateStyles.icone}>
      {icone}
    </Box>
    <Typography variant="h2" component={nivel} sx={EmptyStateStyles.titulo}>
      {titulo}
    </Typography>
    <Typography sx={EmptyStateStyles.texto}>{texto}</Typography>
    {acoes && (
      <Stack spacing={2} sx={EmptyStateStyles.acoes}>
        {acoes}
      </Stack>
    )}
  </Stack>
);
