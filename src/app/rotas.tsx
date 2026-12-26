import { Adicionar } from 'containers/adicionar';
import { Album } from 'containers/album';
import { Conta } from 'containers/conta';
import { Diario } from 'containers/diario';
import { DiarioPublico } from 'containers/diarioPublico';
import { Documento } from 'containers/documento';
import { EditarPerfil } from 'containers/editarPerfil';
import { Entrar } from 'containers/entrar';
import { EntrarConcluido } from 'containers/entrarConcluido';
import { Onboarding } from 'containers/onboarding';
import { Perfil } from 'containers/perfil';
import { PerfilPublico } from 'containers/perfilPublico';
import { createBrowserRouter, Navigate } from 'react-router';
import { ROTA_ONBOARDING } from './app.constants';
import { SessaoVerificada, SoDeslogado, SoLogado } from './guardas';
import { LayoutLogado } from './layouts';

export const rotas = createBrowserRouter([
  {
    element: <SessaoVerificada />,
    children: [
      {
        element: <SoDeslogado />,
        children: [{ path: '/entrar', element: <Entrar /> }],
      },
      { path: '/entrar/concluido', element: <EntrarConcluido /> },
      // Os documentos abrem com e sem login: precisam ser lidos antes de entrar.
      { path: '/termos', element: <Documento documento="termos" /> },
      { path: '/privacidade', element: <Documento documento="privacidade" /> },
      {
        element: <SoLogado />,
        children: [
          { path: ROTA_ONBOARDING, element: <Onboarding /> },
          {
            element: <LayoutLogado />,
            children: [
              { path: '/', element: <Perfil /> },
              // As rotas fixas ganham da dinâmica: só o que sobrar cai aqui (`/@usuario`).
              { path: '/:perfil', element: <PerfilPublico /> },
              { path: '/adicionar', element: <Adicionar /> },
              { path: '/diario', element: <Diario /> },
            ],
          },
          {
            element: <LayoutLogado sub />,
            children: [
              { path: '/:perfil/diario', element: <DiarioPublico /> },
              { path: '/album/:mbid', element: <Album /> },
              { path: '/perfil/editar', element: <EditarPerfil /> },
              { path: '/conta', element: <Conta /> },
            ],
          },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
