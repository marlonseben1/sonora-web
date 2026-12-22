import { UsuarioQuery } from 'modules/entidades/usuario';
import { useLocation } from 'react-router';
import { getOrigemAlbum } from './layouts.utils';

/** A conta do rodapé e o item que fica marcado por ser a origem do Álbum aberto. */
export const useBarraNavegacao = () => {
  const { data: conta } = UsuarioQuery.useMinhaConta();
  const { pathname, state } = useLocation();
  const origem = getOrigemAlbum(pathname, state);
  // undefined tira o atributo do HTML; o estilo marca quem tem `data-origem`.
  const doPerfil = origem === 'perfil' || undefined;
  const doDiario = origem === 'diario' || undefined;

  return { conta, doPerfil, doDiario };
};
