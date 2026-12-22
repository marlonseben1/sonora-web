import type { EstadoRotaAlbum } from 'modules/entidades/catalogo';

/**
 * De onde a pessoa abriu o Álbum (o link guarda no `state` da rota), para a barra marcar esse item.
 * Fora do Álbum, ou sem `state` (link aberto direto), não há origem.
 */
export const getOrigemAlbum = (pathname: string, state: unknown) =>
  pathname.startsWith('/album/')
    ? (state as Partial<EstadoRotaAlbum> | null)?.origem
    : undefined;
