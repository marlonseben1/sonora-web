import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource-variable/inter';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router';
import { queryClient } from 'shared/lib';
import { DialogsHost } from 'shared/ui/dialogs';
import { LoadingHost } from 'shared/ui/loading';
import { NotifyHost } from 'shared/ui/notify';
import { ALTURA_BARRA_INFERIOR } from './layouts/layouts.constants';
import { rotas } from './rotas';
import { tema } from './tema';

export const App = () => (
  <ThemeProvider theme={tema}>
    <CssBaseline />
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={rotas} />
      <DialogsHost />
      <NotifyHost distanciaDoFundo={ALTURA_BARRA_INFERIOR + 16} />
      <LoadingHost />
    </QueryClientProvider>
  </ThemeProvider>
);
