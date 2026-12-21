import { useSair } from 'modules/entidades/sessao';
import {
  FORMATO_NOME_USUARIO,
  Usuario,
  UsuarioQuery,
} from 'modules/entidades/usuario';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { normalize } from 'shared/errors';
import { Loading } from 'shared/ui/loading';
import { Notify } from 'shared/ui/notify';
import {
  CODIGO_DO_MOTIVO,
  ESPERA_DISPONIBILIDADE_MS,
} from './onboarding.constants';
import { OnboardingTextos } from './onboarding.static';
import type { OnboardingCampos, SituacaoNomeUsuario } from './onboarding.types';

const { nomeUsuario: TextosUsuario, nomeExibicao: TextosExibicao } =
  OnboardingTextos;

// hasOwn, e não `in`: um código vindo da API não pode cair numa propriedade herdada do objeto.
const textoDoCodigo = (erros: Record<string, string>, codigo?: string) =>
  codigo && Object.hasOwn(erros, codigo) ? erros[codigo] : undefined;

/**
 * Onboarding (na API, "primeiro acesso"): escolher nome de usuário e de exibição e aceitar os
 * termos. Ao concluir não navega: com a conta nova no cache, as guardas levam ao perfil ou ao
 * voltarPara.
 */
export const useOnboarding = () => {
  // As guardas só abrem a rota com a conta já carregada e o onboarding pendente.
  const { data: conta } = UsuarioQuery.useMinhaConta();
  const { sair, saindo } = useSair();
  const sugerido = conta?.nomeUsuarioSugerido ?? '';
  const { control, setError, setFocus, formState, handleSubmit } =
    useForm<OnboardingCampos>({
      mode: 'onChange',
      defaultValues: {
        nomeUsuario: sugerido,
        nomeExibicao: conta?.nomeExibicao ?? '',
        aceite: false,
      },
    });
  const aceite = useWatch({ control, name: 'aceite' });
  const nomeUsuario = useWatch({ control, name: 'nomeUsuario' });
  const [consultado, setConsultado] = useState(nomeUsuario);
  const formatoConsultado = FORMATO_NOME_USUARIO.test(consultado);
  const {
    data: disponibilidade,
    isError,
    isFetching,
  } = UsuarioQuery.useNomeUsuarioDisponivel(consultado, {
    enabled: formatoConsultado,
  });

  useEffect(() => {
    const espera = setTimeout(
      () => setConsultado(nomeUsuario),
      ESPERA_DISPONIBILIDADE_MS,
    );

    return () => clearTimeout(espera);
  }, [nomeUsuario]);

  // A resposta só vale para o que está no campo agora, depois da espera e sem consulta em andamento.
  const respondido =
    consultado === nomeUsuario && formatoConsultado && !isFetching;
  const indisponivel =
    respondido && disponibilidade?.motivo
      ? TextosUsuario.erros[CODIGO_DO_MOTIVO[disponibilidade.motivo]]
      : undefined;
  const erroUsuario = formState.errors.nomeUsuario?.message ?? indisponivel;
  const enviando = formState.isSubmitting;

  let situacaoUsuario: SituacaoNomeUsuario = { tom: 'neutro' };
  if (erroUsuario) {
    situacaoUsuario = { texto: erroUsuario, tom: 'erro' };
  } else if (FORMATO_NOME_USUARIO.test(nomeUsuario) && !respondido) {
    situacaoUsuario = { texto: TextosUsuario.verificando, tom: 'neutro' };
  } else if (respondido && isError) {
    // Sem resposta da checagem, o envio ainda confere o nome na API.
    situacaoUsuario = { texto: TextosUsuario.naoVerificou, tom: 'neutro' };
  } else if (respondido && disponibilidade?.disponivel) {
    situacaoUsuario = { texto: TextosUsuario.disponivel, tom: 'ok' };
  }

  const tratarErro = async (erro: unknown, enviado: string) => {
    const { payload, description } = normalize(erro);

    if (payload?.codigo === 'primeiroAcessoJaConcluido') {
      // Concluído em outra aba: com a conta recarregada, as guardas levam adiante.
      await Loading.while(Usuario.recarregarConta());
      return;
    }
    if (payload?.codigo === 'nomeUsuarioEmUso') {
      Usuario.marcarNomeEmUso(enviado);
    }
    const campos =
      payload?.codigo === 'nomeUsuarioEmUso'
        ? { nomeUsuario: 'nomeUsuarioEmUso' }
        : (payload?.campos ?? {});
    const mensagens: [keyof OnboardingCampos, string | undefined][] = [
      ['nomeUsuario', textoDoCodigo(TextosUsuario.erros, campos.nomeUsuario)],
      [
        'nomeExibicao',
        textoDoCodigo(TextosExibicao.erros, campos.nomeExibicao),
      ],
      [
        'aceite',
        textoDoCodigo(
          OnboardingTextos.aceite.erros,
          campos.aceites ?? campos.declaroIdadeMinima,
        ),
      ],
    ];
    const comErro = mensagens.filter(([, mensagem]) => mensagem);

    if (comErro.length === 0) {
      Notify.erro(OnboardingTextos.naoConcluiu, { descricao: description });
      return;
    }
    comErro.forEach(([campo, mensagem], indice) => {
      setError(campo, { message: mensagem }, { shouldFocus: indice === 0 });
    });
  };

  const comecar = handleSubmit(async (campos) => {
    if (!conta) {
      return;
    }
    if (indisponivel) {
      setFocus('nomeUsuario');
      return;
    }
    try {
      await Loading.while(
        Usuario.concluirOnboarding({
          nomeUsuario: campos.nomeUsuario,
          nomeExibicao: campos.nomeExibicao.trim(),
          aceites: conta.termosPendentes,
          declaroIdadeMinima: campos.aceite,
        }),
      );
    } catch (erro) {
      await tratarErro(erro, campos.nomeUsuario);
    }
  });

  return {
    sair,
    conta,
    aceite,
    saindo,
    comecar,
    control,
    enviando,
    sugerido,
    situacaoUsuario,
  };
};
