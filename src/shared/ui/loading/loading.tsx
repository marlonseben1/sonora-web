import { alpha, Box } from '@mui/material';
import { useEffect } from 'react';
import { create } from 'zustand';
import { DiscoLoading } from './discoLoading';
import { LoadingTextos } from './loading.static';

// Pilha de bloqueios: a tela fica bloqueada enquanto houver pelo menos um aberto.
const LoadingStore = create<{ abertos: number }>()(() => ({ abertos: 0 }));

const show = () => {
  LoadingStore.setState(({ abertos }) => ({ abertos: abertos + 1 }));

  let fechado = false;
  const hide = () => {
    if (!fechado) {
      fechado = true;
      LoadingStore.setState(({ abertos }) => ({ abertos: abertos - 1 }));
    }
  };

  return { hide };
};

export const Loading = {
  /** Bloqueia a tela até chamar `hide` (use num `finally`). */
  show,
  /** Bloqueia a tela enquanto a promessa não termina. */
  while: async <T,>(promessa: Promise<T>) => {
    const { hide } = show();

    try {
      return await promessa;
    } finally {
      hide();
    }
  },
};

/** Bloqueia a tela enquanto estiver montado: para quando a própria rota está esperando um dado. */
export const LoadingAtivo = () => {
  useEffect(() => show().hide, []);

  return null;
};

export const LoadingHost = () => {
  const aberto = LoadingStore(({ abertos }) => abertos > 0);

  if (!aberto) {
    return null;
  }
  return (
    <Box
      role="status"
      sx={(theme) => ({
        position: 'fixed',
        inset: 0,
        zIndex: theme.zIndex.modal + 1,
        display: 'grid',
        placeItems: 'center',
        bgcolor: alpha(theme.palette.background.default, 0.72),
      })}
    >
      {/* Fora da tela, mas lido pelo leitor de tela: aria-label num elemento vazio nem sempre é anunciado. */}
      <Box
        component="span"
        sx={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
          clip: 'rect(0 0 0 0)',
          whiteSpace: 'nowrap',
        }}
      >
        {LoadingTextos.carregando}
      </Box>
      <DiscoLoading />
    </Box>
  );
};
