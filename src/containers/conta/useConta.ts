import { Sessao, useSair } from 'modules/entidades/sessao';
import {
  Usuario,
  UsuarioDialogs,
  UsuarioQuery,
} from 'modules/entidades/usuario';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { normalize } from 'shared/errors';
import { Dialogs } from 'shared/ui/dialogs';
import { Notify } from 'shared/ui/notify';
import { ContaTextos } from './conta.static';

/**
 * Sessões, exportação e exclusão da conta. Sair, sair de todos e excluir terminam na tela de Entrar
 * (a sessão acaba e as guardas levam até lá); enquanto uma saída está a caminho, as outras travam.
 */
export const useConta = () => {
  const navigate = useNavigate();
  const { key } = useLocation();
  // As guardas de rota só abrem a tela com a conta já carregada.
  const { data: conta } = UsuarioQuery.useMinhaConta();
  const { sair, saindo } = useSair();
  const [saindoDeTodos, setSaindoDeTodos] = useState(false);
  const [exportando, setExportando] = useState(false);
  const ocupado = saindo || saindoDeTodos;
  const entrouComo = conta ? ContaTextos.entrouComo(conta.email) : undefined;

  // Volta para onde a pessoa estava (Editar perfil ou, no desktop, a tela de onde abriu a Conta);
  // aberta por link direto, vai ao perfil.
  const voltar = () =>
    key === 'default' ? navigate('/', { replace: true }) : navigate(-1);

  const sairDeTodos = async () => {
    if (ocupado || !(await Dialogs.confirm(ContaTextos.confirmarSairDeTodos))) {
      return;
    }
    setSaindoDeTodos(true);
    try {
      await Sessao.sairDeTodos();
    } catch (erro) {
      const { description } = normalize(erro);

      Notify.erro(ContaTextos.naoSaiuDeTodos, { descricao: description });
      setSaindoDeTodos(false);
    }
  };

  const exportar = async () => {
    if (exportando) {
      return;
    }
    setExportando(true);
    try {
      Notify.sucesso(ContaTextos.exportado(await Usuario.exportar()));
    } catch (erro) {
      const { payload, title, description } = normalize(erro);
      const { titulo, texto } =
        payload?.codigo === 'limiteRequisicoes'
          ? ContaTextos.limiteExportacao
          : { titulo: title, texto: description };

      Notify.erro(titulo, { descricao: texto });
    } finally {
      setExportando(false);
    }
  };

  const excluir = async () => {
    if (!conta?.nomeUsuario || ocupado) {
      return;
    }
    if (await UsuarioDialogs.excluirConta(conta.nomeUsuario)) {
      Sessao.encerrarContaExcluida();
      Notify.sucesso(ContaTextos.exclusaoAgendada);
    }
  };

  return {
    sair,
    voltar,
    saindo,
    excluir,
    ocupado,
    exportar,
    entrouComo,
    exportando,
    sairDeTodos,
    saindoDeTodos,
  };
};
