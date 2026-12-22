import { type ButtonProps, useMediaQuery, useTheme } from '@mui/material';
import { SessaoStore } from 'modules/entidades/sessao';
import {
  TAMANHO_MAX_BIO,
  Usuario,
  UsuarioQuery,
  UsuarioTextos,
  useDisponibilidadeNomeUsuario,
} from 'modules/entidades/usuario';
import { Perfil } from 'modules/fluxos/perfil';
import {
  type BaseSyntheticEvent,
  useEffect,
  useEffectEvent,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useBlocker, useLocation, useNavigate } from 'react-router';
import { getTextoDoCodigo, normalize } from 'shared/errors';
import { Dialogs } from 'shared/ui/dialogs';
import { Notify } from 'shared/ui/notify';
import { CAMPOS_VAZIOS } from './editarPerfil.constants';
import { EditarPerfilTextos } from './editarPerfil.static';
import type {
  Aviso,
  CamposPerfil,
  SituacaoEditarPerfil,
} from './editarPerfil.types';
import {
  getAlteracaoConta,
  getTop4Alterado,
  getTrocaLiberadaEm,
  getValores,
} from './editarPerfil.utils';

/**
 * Editar nomes, bio e top 4. Salvar manda só o que mudou, nas duas rotas da API ao mesmo tempo; se
 * uma falhar, a outra já ficou salva e vira a nova base do formulário, e salvar de novo manda só o
 * que falta. Sair com mudanças (Cancelar, Voltar ou um link) pergunta antes de descartar; enquanto
 * salva, sair fica travado.
 */
export const useEditarPerfil = () => {
  const navigate = useNavigate();
  const { key } = useLocation();
  const tema = useTheme();
  const desktop = useMediaQuery(tema.breakpoints.up('md'));
  // No celular o Salvar é texto, como o Cancelar; no desktop, o botão primário.
  const varianteSalvar: ButtonProps['variant'] = desktop ? 'contained' : 'text';
  // As guardas de rota só abrem a tela com a conta já carregada.
  const { data: conta } = UsuarioQuery.useMinhaConta();
  const {
    data: favoritos,
    error,
    refetch,
    isFetching,
  } = UsuarioQuery.useFavoritos();
  const valores = useMemo(
    () =>
      conta && favoritos ? getValores(conta, favoritos.albuns) : undefined,
    [conta, favoritos],
  );
  // Com `values`, o que a API devolve ao salvar vira a nova base; o que a pessoa mudou e ainda não
  // foi salvo continua nos campos, e os erros dos campos que falharam ficam.
  const { control, setError, setFocus, formState, resetField, handleSubmit } =
    useForm<CamposPerfil>({
      mode: 'onChange',
      defaultValues: CAMPOS_VAZIOS,
      values: valores,
      resetOptions: { keepDirtyValues: true, keepErrors: true },
    });
  const [nomeExibicao, nomeUsuario, bio, top4] = useWatch({
    control,
    name: ['nomeExibicao', 'nomeUsuario', 'bio', 'top4'],
  });
  const { situacao: situacaoUsuario, indisponivel } =
    useDisponibilidadeNomeUsuario(nomeUsuario, {
      erro: formState.errors.nomeUsuario?.message,
      atual: conta?.nomeUsuario ?? undefined,
    });
  const idFormulario = useId();
  // Salvo: a volta ao perfil não pode perguntar se descarta.
  const saiu = useRef(false);
  // O campo que a API recusou: o foco só vai para ele quando o envio acaba, porque até lá os campos
  // estão desabilitados e o navegador não foca um campo desabilitado.
  const campoComErro = useRef<keyof CamposPerfil | null>(null);
  // Estado próprio, e não o `isSubmitting`: o reset do formulário quando a API devolve a conta o
  // zera no meio do envio. O ref barra um segundo envio antes de o estado chegar à tela.
  const [salvando, setSalvando] = useState(false);
  const enviando = useRef(false);
  // A tela pode sair no meio do envio (a sessão acabou): aí não há para onde navegar.
  const montado = useRef(false);
  // Com `values`, o formulário recebe os valores salvos um render depois de eles chegarem: até lá
  // os campos estariam vazios por um instante.
  const [carregado, setCarregado] = useState(false);
  // Comparado com o que está salvo, e não com o `isDirty`: depois de salvar só uma das partes, o
  // reset do formulário zera o `isDirty` mesmo com a outra parte ainda diferente.
  const alterado = Boolean(
    conta &&
      favoritos &&
      (getAlteracaoConta({ nomeExibicao, nomeUsuario, bio, top4 }, conta) ||
        getTop4Alterado(top4, favoritos.albuns)),
  );
  const trocaLiberadaEm = getTrocaLiberadaEm(
    conta?.nomeUsuarioTrocavelEm ?? null,
  );
  // Conta como a API: caracteres (um emoji é um só), sem os espaços das pontas, que ela corta.
  const contador = `${[...bio.trim()].length}/${TAMANHO_MAX_BIO}`;
  const nomeTravado = Boolean(trocaLiberadaEm);
  const ajudaUsuario = trocaLiberadaEm
    ? EditarPerfilTextos.trocarEm(trocaLiberadaEm)
    : situacaoUsuario.texto;
  const falha = error ? normalize(error) : undefined;

  let situacao: SituacaoEditarPerfil = 'pronto';
  if ((!favoritos && !error) || (favoritos && !carregado)) {
    situacao = 'carregando';
  } else if (!favoritos && falha?.kind === 'rede') {
    situacao = 'semConexao';
  } else if (!favoritos) {
    situacao = 'erro';
  }

  // Sem página anterior no app (link aberto direto), volta para o perfil.
  const voltar = () =>
    key === 'default' ? navigate('/', { replace: true }) : navigate(-1);

  useEffect(() => {
    montado.current = true;

    return () => {
      montado.current = false;
    };
  }, []);

  useEffect(() => {
    if (valores) {
      setCarregado(true);
    }
  }, [valores]);

  // Quando a sessão acaba, a ida para Entrar não pergunta nada.
  const bloqueio = useBlocker(
    ({ currentLocation, nextLocation }) =>
      !saiu.current &&
      (enviando.current || alterado) &&
      SessaoStore.getState().status === 'logado' &&
      currentLocation.pathname !== nextLocation.pathname,
  );

  const perguntarAoSair = useEffectEvent(async () => {
    // Saindo no meio do envio (o Voltar do navegador), a pessoa fica: o que está indo não é desfeito.
    if (enviando.current) {
      bloqueio.reset?.();
      return;
    }
    if (await Dialogs.confirm(EditarPerfilTextos.descartar)) {
      bloqueio.proceed?.();
    } else {
      bloqueio.reset?.();
    }
  });

  useEffect(() => {
    if (bloqueio.state === 'blocked') {
      void perguntarAoSair();
    }
  }, [bloqueio.state]);

  useEffect(() => {
    if (!salvando && campoComErro.current) {
      setFocus(campoComErro.current);
      campoComErro.current = null;
    }
  }, [salvando, setFocus]);

  // Erro de campo vai para o campo; o resto volta como aviso para um toast.
  const tratarErroConta = (erro: unknown, enviado: string): Aviso | null => {
    const { payload, title, description } = normalize(erro);

    if (payload?.codigo === 'nomeUsuarioEmUso') {
      Usuario.marcarNomeEmUso(enviado);
    }
    if (payload?.campos?.nomeUsuario === 'trocaNomeUsuarioCedo') {
      // A conta guardada achava que o nome já podia trocar: com ela de novo, o campo trava e mostra a
      // data, e volta ao nome atual para salvar de novo não insistir na troca.
      void Usuario.recarregarConta().then(() => resetField('nomeUsuario'));
    }
    const campos =
      payload?.codigo === 'nomeUsuarioEmUso'
        ? { nomeUsuario: 'nomeUsuarioEmUso' }
        : (payload?.campos ?? {});
    const mensagens: [keyof CamposPerfil, string | undefined][] = [
      [
        'nomeExibicao',
        getTextoDoCodigo(UsuarioTextos.nomeExibicao.erros, campos.nomeExibicao),
      ],
      [
        'nomeUsuario',
        getTextoDoCodigo(UsuarioTextos.nomeUsuario.erros, campos.nomeUsuario),
      ],
      ['bio', getTextoDoCodigo(EditarPerfilTextos.bio.erros, campos.bio)],
    ];
    const comErro = mensagens.filter(([, mensagem]) => mensagem);

    if (comErro.length === 0) {
      return { titulo: title, texto: description };
    }
    for (const [campo, mensagem] of comErro) {
      setError(campo, { message: mensagem });
    }
    campoComErro.current = comErro[0][0];
    return null;
  };

  const tratarErroTop4 = (erro: unknown): Aviso => {
    const { payload, title, description } = normalize(erro);

    if (payload?.codigo === 'albumNaoEncontrado') {
      return EditarPerfilTextos.top4.albumNaoEncontrado;
    }
    if (payload?.campos?.albuns === 'favoritoRepetido') {
      return EditarPerfilTextos.top4.favoritoRepetido;
    }
    return { titulo: title, texto: description };
  };

  const enviar = async (campos: CamposPerfil) => {
    if (!conta || !favoritos) {
      return;
    }
    if (indisponivel) {
      setFocus('nomeUsuario');
      return;
    }
    setSalvando(true);
    const alteracao = getAlteracaoConta(campos, conta);
    const mbidsTop4 = getTop4Alterado(campos.top4, favoritos.albuns);
    const [salvouConta, salvouTop4] = await Promise.allSettled([
      alteracao && Usuario.alterarConta(alteracao),
      mbidsTop4 && Usuario.salvarFavoritos(mbidsTop4),
    ]);

    if (
      salvouConta.status === 'fulfilled' &&
      salvouTop4.status === 'fulfilled'
    ) {
      if (alteracao || mbidsTop4) {
        await Perfil.recarregar(campos.nomeUsuario);
      }
      if (!montado.current) {
        return;
      }
      saiu.current = true;
      if (alteracao || mbidsTop4) {
        Notify.sucesso(EditarPerfilTextos.salvo);
      }
      // Sempre para o Meu perfil, e no lugar desta tela: o Voltar de lá não reabre o formulário.
      navigate('/', { replace: true });
      return;
    }
    const avisos = [
      salvouConta.status === 'rejected' &&
        tratarErroConta(salvouConta.reason, campos.nomeUsuario),
      salvouTop4.status === 'rejected' && tratarErroTop4(salvouTop4.reason),
    ].filter((aviso): aviso is Aviso => Boolean(aviso));

    // Sem rede, as duas falham do mesmo jeito: um toast só.
    for (const aviso of avisos.filter(
      (aviso, indice) =>
        avisos.findIndex((outro) => outro.titulo === aviso.titulo) === indice,
    )) {
      Notify.erro(aviso.titulo, { descricao: aviso.texto });
    }
  };

  const salvar = async (evento?: BaseSyntheticEvent) => {
    if (enviando.current) {
      evento?.preventDefault();
      return;
    }
    enviando.current = true;
    try {
      await handleSubmit(enviar)(evento);
    } finally {
      enviando.current = false;
      if (montado.current) {
        setSalvando(false);
      }
    }
  };

  const tentarDeNovo = () => void refetch();

  return {
    falha,
    voltar,
    salvar,
    control,
    situacao,
    salvando,
    contador,
    isFetching,
    nomeTravado,
    idFormulario,
    tentarDeNovo,
    ajudaUsuario,
    varianteSalvar,
    situacaoUsuario,
  };
};
