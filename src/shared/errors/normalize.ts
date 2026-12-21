import type { components } from 'shared/api';
import { ErroHttp } from 'shared/lib';
import { ErrosTextos } from './errors.static';

type CorpoErro = components['schemas']['RespostaErro'];

export type ErroNormalizado = {
  title: string;
  description: string;
  /** rede: sem resposta; api: resposta de erro da API; desconhecido: o resto. */
  kind: 'rede' | 'api' | 'desconhecido';
  /** O código veio da API e tem texto próprio no mapa. */
  recognized: boolean;
  statusCode: number | undefined;
  payload: CorpoErro['erro'] | undefined;
};

const ehCorpoErro = (corpo: unknown): corpo is CorpoErro =>
  typeof corpo === 'object' && corpo !== null && 'erro' in corpo;

const ehCodigoConhecido = (
  codigo: string,
): codigo is keyof typeof ErrosTextos.codigos =>
  Object.hasOwn(ErrosTextos.codigos, codigo);

/** Transforma qualquer falha num texto para a tela. Nunca usa a `mensagem` crua da API. */
export const normalize = (erro: unknown): ErroNormalizado => {
  if (!(erro instanceof ErroHttp)) {
    return {
      ...ErrosTextos.desconhecido,
      kind: 'desconhecido',
      recognized: false,
      statusCode: undefined,
      payload: undefined,
    };
  }

  if (erro.statusCode === undefined) {
    return {
      ...ErrosTextos.rede,
      kind: 'rede',
      recognized: false,
      statusCode: undefined,
      payload: undefined,
    };
  }

  const payload = ehCorpoErro(erro.corpo) ? erro.corpo.erro : undefined;
  const codigo = payload?.codigo ?? '';
  const recognized = ehCodigoConhecido(codigo);
  const texto = recognized
    ? ErrosTextos.codigos[codigo]
    : ErrosTextos.desconhecido;

  return {
    ...texto,
    kind: 'api',
    recognized,
    statusCode: erro.statusCode,
    payload,
  };
};
