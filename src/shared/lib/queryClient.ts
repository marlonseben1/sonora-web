import { QueryClient } from '@tanstack/react-query';
import { ErroHttp } from './http';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      networkMode: 'always',
      retry: (falhas, erro) => {
        const erroDoCliente =
          erro instanceof ErroHttp &&
          erro.statusCode !== undefined &&
          erro.statusCode < 500;

        return falhas < 2 && !erroDoCliente;
      },
    },
  },
});
