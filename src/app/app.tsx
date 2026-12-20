import '@fontsource/space-grotesk/700.css';
import '@fontsource-variable/inter';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router';
import { queryClient } from 'shared/lib';
import { LoadingHost } from 'shared/ui/loading';
import { NotifyHost } from 'shared/ui/notify';
import { rotas } from './rotas';
import { tema } from './tema';

export const App = () => (
  <ThemeProvider theme={tema}>
    <CssBaseline />
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={rotas} />
      <NotifyHost />
      <LoadingHost />
    </QueryClientProvider>
  </ThemeProvider>
);
