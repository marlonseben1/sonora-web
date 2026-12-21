import 'dayjs/locale/pt-br';
import dayjs from 'dayjs';
import { Sessao, SessaoStore } from 'modules/entidades/sessao';
import { configurarHttp } from 'shared/lib';

/**
 * Liga o cliente HTTP à sessão, põe as datas em português e tenta voltar à sessão pelo cookie.
 * Roda uma vez, antes do React.
 */
export const configurarDependencias = () => {
  dayjs.locale('pt-br');
  configurarHttp({
    obterToken: () => SessaoStore.getState().accessToken,
    renovar: Sessao.renovar,
    aoExpirar: Sessao.expirar,
  });
  void Sessao.restaurar();
};
