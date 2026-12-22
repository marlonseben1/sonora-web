import { Fade, Slide, useMediaQuery, useTheme } from '@mui/material';
import { useEffect, useEffectEvent, useId, useRef, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { normalize } from 'shared/errors';
import { Dialogs } from 'shared/ui/dialogs';
import { Notify } from 'shared/ui/notify';
import { Escutas } from '../../escutas';
import {
  CHAVE_HISTORICO,
  TAMANHO_MAX_COMENTARIO,
} from './dialogEscuta.constants';
import { DialogEscutaTextos } from './dialogEscuta.static';
import type { CamposEscuta, DialogEscutaProps } from './dialogEscuta.types';
import {
  ehCampoEscuta,
  getHoje,
  getMensagemDoCampo,
  getTextoDoErro,
} from './dialogEscuta.utils';

type Pergunta = Parameters<typeof Dialogs.confirm>[0];

const naEntradaDoModal = () => Boolean(window.history.state?.[CHAVE_HISTORICO]);

// Sem empurrar duas vezes: no StrictMode o efeito roda de novo, e o Voltar tem de fechar de primeira.
const marcarEntrada = () => {
  if (!naEntradaDoModal()) {
    window.history.pushState(
      { ...window.history.state, [CHAVE_HISTORICO]: true },
      '',
    );
  }
};

/**
 * Registrar ou editar uma escuta. Abrir o modal empurra uma entrada no histórico, para o Voltar do
 * celular fechá-lo; fechar pelos botões tira a entrada. Com algo alterado, fechar (por onde for)
 * pergunta antes de descartar. Enquanto salva ou exclui, o modal não fecha.
 */
export const useDialogEscuta = ({
  album,
  escuta,
  fechar,
  aoSair,
}: DialogEscutaProps) => {
  const tema = useTheme();
  const desktop = useMediaQuery(tema.breakpoints.up('md'));
  const { control, setError, setFocus, formState, handleSubmit } =
    useForm<CamposEscuta>({
      defaultValues: {
        ouvidaEm: escuta?.ouvidaEm ?? getHoje(),
        nota: escuta?.nota ?? null,
        comentario: escuta?.comentario ?? '',
      },
    });
  const nota = useWatch({ control, name: 'nota' });
  const comentario = useWatch({ control, name: 'comentario' });
  const [excluindo, setExcluindo] = useState(false);
  const idErroData = useId();
  // Já fechando: o Voltar que a saída provoca não pode ser tratado como um pedido de fechar.
  const saindo = useRef(false);
  const perguntando = useRef(false);
  // O campo que a API recusou: o foco só vai para ele quando o envio acaba, porque até lá os campos
  // estão desabilitados e o navegador não foca um campo desabilitado.
  const campoComErro = useRef<keyof CamposEscuta | null>(null);
  const alterado = formState.isDirty;
  const salvando = formState.isSubmitting;
  const ocupado = salvando || excluindo;
  const titulo = escuta
    ? DialogEscutaTextos.editar
    : DialogEscutaTextos.registrar;
  const subtitulo = `${album.titulo} · ${album.credito}`;
  const contador = DialogEscutaTextos.contador(
    comentario.length,
    TAMANHO_MAX_COMENTARIO,
  );
  const transicao = desktop
    ? { componente: Fade, props: { onExited: aoSair } }
    : {
        componente: Slide,
        props: { direction: 'up' as const, onExited: aoSair },
      };

  const sair = () => {
    saindo.current = true;
    fechar();
    if (naEntradaDoModal()) {
      window.history.back();
    }
  };

  const perguntar = async (pergunta: Pergunta) => {
    perguntando.current = true;
    try {
      return await Dialogs.confirm(pergunta);
    } finally {
      perguntando.current = false;
    }
  };

  const pedirFechar = async () => {
    if (ocupado || perguntando.current) {
      return;
    }
    if (!alterado || (await perguntar(DialogEscutaTextos.descartar))) {
      sair();
    }
  };

  const aoVoltar = useEffectEvent(() => {
    if (saindo.current) {
      return;
    }
    if (!alterado && !ocupado && !perguntando.current) {
      saindo.current = true;
      fechar();
      return;
    }
    // O modal continua aberto: a entrada volta, para o próximo Voltar ainda cair nele.
    marcarEntrada();
    void pedirFechar();
  });

  useEffect(() => {
    const ouvir = () => aoVoltar();

    marcarEntrada();
    window.addEventListener('popstate', ouvir);
    return () => window.removeEventListener('popstate', ouvir);
  }, []);

  // Erro de campo vai para o campo; o resto vira toast. A escuta que sumiu (excluída em outro
  // aparelho) fecha o modal e atualiza a lista.
  const tratarErro = (erro: unknown) => {
    const { payload } = normalize(erro);
    const campos = Object.entries(payload?.campos ?? {}).filter(
      (par): par is [keyof CamposEscuta, string] => ehCampoEscuta(par[0]),
    );

    if (campos.length > 0) {
      for (const [campo, codigo] of campos) {
        setError(campo, { message: getMensagemDoCampo(campo, codigo) });
      }
      campoComErro.current = campos[0][0];
      return;
    }
    const { titulo: tituloErro, texto } = getTextoDoErro(erro);

    Notify.erro(tituloErro, { descricao: texto });
    if (payload?.codigo === 'escutaNaoEncontrada') {
      Escutas.recarregarDoAlbum(album.mbid);
      sair();
    }
  };

  const salvar = handleSubmit(async (campos) => {
    if (campos.nota === null) {
      return;
    }
    const dados = {
      ouvidaEm: campos.ouvidaEm,
      nota: campos.nota,
      // A API corta os espaços das pontas e guarda o vazio como "sem comentário".
      comentario: campos.comentario.trim() || null,
    };

    try {
      if (escuta) {
        await Escutas.alterar(escuta.id, album.mbid, dados);
        Notify.sucesso(DialogEscutaTextos.atualizada);
      } else {
        await Escutas.registrar({ albumMbid: album.mbid, ...dados });
        Notify.sucesso(DialogEscutaTextos.salva);
      }
      sair();
    } catch (erro) {
      tratarErro(erro);
    }
  });

  useEffect(() => {
    if (!ocupado && campoComErro.current) {
      setFocus(campoComErro.current);
      campoComErro.current = null;
    }
  }, [ocupado, setFocus]);

  const excluir = async () => {
    if (
      !escuta ||
      ocupado ||
      !(await perguntar(DialogEscutaTextos.confirmarExclusao))
    ) {
      return;
    }
    setExcluindo(true);
    try {
      await Escutas.excluir(escuta.id, album.mbid);
      Notify.sucesso(DialogEscutaTextos.excluida);
      sair();
    } catch (erro) {
      setExcluindo(false);
      tratarErro(erro);
    }
  };

  const hoje = getHoje();
  const semNota = nota === null;
  const editando = Boolean(escuta);
  const rotuloSalvar = salvando
    ? DialogEscutaTextos.salvando
    : DialogEscutaTextos.salvar;

  return {
    hoje,
    titulo,
    salvar,
    control,
    excluir,
    ocupado,
    semNota,
    contador,
    editando,
    salvando,
    subtitulo,
    idErroData,
    transicao,
    excluindo,
    pedirFechar,
    rotuloSalvar,
  };
};
