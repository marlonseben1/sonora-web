import { UsuarioQuery, useNomeUsuarioDaRota } from 'modules/entidades/usuario';
import { EscutasQuery } from 'modules/fluxos/escutas';
import { normalize } from 'shared/errors';
import { useVoltar } from 'shared/hooks';

/**
 * De quem é o diário da rota. Sem `nomeUsuario`, a rota não é do diário de outra pessoa e leva a
 * `redirecionar`: o meu diário, se o nome for o meu, ou o início, se faltar o "@".
 */
export const useDonoDoDiario = () => {
  // As guardas de rota só abrem a tela com a conta já carregada.
  const { data: conta } = UsuarioQuery.useMinhaConta();
  // A API ignora maiúsculas no link; os nomes são sempre minúsculos.
  const daRota = useNomeUsuarioDaRota()?.toLowerCase();
  const nomeUsuario = daRota === conta?.nomeUsuario ? undefined : daRota;
  const redirecionar = daRota ? '/diario' : '/';

  return { nomeUsuario, redirecionar };
};

/** O diário da pessoa; se ela não existe (ou está excluindo a conta), a tela mostra só isso. */
export const useDiarioPublico = (nomeUsuario: string) => {
  const diario = EscutasQuery.useDiarioDe(nomeUsuario);
  const voltar = useVoltar();
  const { data, error } = diario;
  const naoEncontrado =
    !data && error !== null && normalize(error).statusCode === 404;

  return { diario, voltar, naoEncontrado };
};
