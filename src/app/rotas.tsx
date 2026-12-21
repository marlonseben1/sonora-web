import { Entrar } from 'containers/entrar';
import { EntrarConcluido } from 'containers/entrarConcluido';
import { Onboarding } from 'containers/onboarding';
import { Perfil } from 'containers/perfil';
import { createBrowserRouter, Navigate } from 'react-router';
import { ROTA_ONBOARDING } from './app.constants';
import { SessaoVerificada, SoDeslogado, SoLogado } from './guardas';

export const rotas = createBrowserRouter([
  {
    element: <SessaoVerificada />,
    children: [
      {
        element: <SoDeslogado />,
        children: [{ path: '/entrar', element: <Entrar /> }],
      },
      { path: '/entrar/concluido', element: <EntrarConcluido /> },
      {
        element: <SoLogado />,
        children: [
          { path: ROTA_ONBOARDING, element: <Onboarding /> },
          { path: '/', element: <Perfil /> },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
