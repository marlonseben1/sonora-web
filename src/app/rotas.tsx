import { Entrar } from 'containers/entrar';
import { EntrarConcluido } from 'containers/entrarConcluido';
import { Perfil } from 'containers/perfil';
import { PrimeiroAcesso } from 'containers/primeiroAcesso';
import { createBrowserRouter, Navigate } from 'react-router';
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
          { path: '/primeiro-acesso', element: <PrimeiroAcesso /> },
          { path: '/', element: <Perfil /> },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
