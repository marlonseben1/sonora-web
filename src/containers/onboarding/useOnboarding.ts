import { useSair } from 'modules/entidades/sessao';
import {
  Usuario,
  UsuarioQuery,
  UsuarioTextos,
  useDisponibilidadeNomeUsuario,
} from 'modules/entidades/usuario';
import { useForm, useWatch } from 'react-hook-form';
import { getTextoDoCodigo, normalize } from 'shared/errors';
import { Loading } from 'shared/ui/loading';
import { Notify } from 'shared/ui/notify';
import { OnboardingTextos } from './onboarding.static';
import type { OnboardingCampos } from './onboarding.types';

const { nomeUsuario: TextosUsuario, nomeExibicao: TextosExibicao } =
  UsuarioTextos;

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
  const { situacao: situacaoUsuario, indisponivel } =
    useDisponibilidadeNomeUsuario(nomeUsuario, {
      erro: formState.errors.nomeUsuario?.message,
    });
  const enviando = formState.isSubmitting;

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
      [
        'nomeUsuario',
        getTextoDoCodigo(TextosUsuario.erros, campos.nomeUsuario),
      ],
      [
        'nomeExibicao',
        getTextoDoCodigo(TextosExibicao.erros, campos.nomeExibicao),
      ],
      [
        'aceite',
        getTextoDoCodigo(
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
