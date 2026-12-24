import { ErroHttp, queryClient } from 'shared/lib';
import { Dialogs } from 'shared/ui/dialogs';
import { SessaoApi } from './sessaoApi';
import { SessaoStore } from './sessaoStore';

const pedirRenovacao = async () => {
  try {
    const { accessToken } = await SessaoApi.renovar();

    SessaoStore.setState({ status: 'logado', accessToken, saiu: false });
    return accessToken;
  } catch (erro) {
    if (erro instanceof ErroHttp && erro.statusCode === 401) {
      return null;
    }
    throw erro;
  }
};

let renovacao: Promise<string | null> | null = null;

/**
 * Troca o cookie de refresh por um access token novo. Cada refresh só pode ser usado uma vez (usar
 * de novo derruba a sessão), então várias abas renovam uma de cada vez pelo Web Locks e, na mesma
 * aba, chamadas simultâneas esperam a mesma renovação.
 */
const renovar = (): Promise<string | null> => {
  if (renovacao) {
    return renovacao;
  }

  // O async desembrulha a promise devolvida pelo lock: o tipo de navigator.locks.request em algumas
  // versões do TypeScript diz Promise<Promise<…>>, embora o navegador já entregue o valor final.
  const atual = (async () =>
    'locks' in navigator
      ? navigator.locks.request('sonora-renovar-sessao', pedirRenovacao)
      : pedirRenovacao())().finally(() => {
    renovacao = null;
  });
  renovacao = atual;

  return atual;
};

const encerrar = (saiu: boolean) => {
  SessaoStore.setState({ status: 'deslogado', accessToken: null, saiu });
  queryClient.clear();
  Dialogs.fecharTodos();
};

/**
 * Caminho do site para onde voltar depois do login: só caminho relativo, nunca outro site. As mesmas
 * regras da API (barra invertida, tab e quebra de linha podem virar outro host no navegador).
 */
const voltarParaSeguro = (valor: string | null) => {
  if (
    !valor ||
    valor.length > 512 ||
    !valor.startsWith('/') ||
    valor.startsWith('//') ||
    /[\\\r\n\t]/.test(valor)
  ) {
    return null;
  }
  const mesmaOrigem =
    new URL(valor, window.location.origin).origin === window.location.origin;

  return mesmaOrigem ? valor : null;
};

export const Sessao = {
  renovar,
  voltarParaSeguro,

  /** Ao abrir o site: tenta voltar à sessão pelo cookie. */
  restaurar: async () => {
    SessaoStore.setState({ status: 'verificando', erro: null });
    try {
      const token = await renovar();

      if (!token) {
        SessaoStore.setState({ status: 'deslogado' });
      }
    } catch (erro) {
      SessaoStore.setState({ status: 'falhou', erro });
    }
  },

  /** A sessão acabou no meio do uso (refresh recusado). */
  expirar: () => encerrar(false),

  /**
   * Só a API apaga o cookie da sessão (HttpOnly). Se ela não responder, a sessão continua: encerrar só
   * aqui faria a pessoa voltar logada ao recarregar, achando que saiu.
   */
  sair: async () => {
    await SessaoApi.sair();
    encerrar(true);
  },

  /** Revoga as sessões de todos os aparelhos, inclusive esta, e encerra aqui. */
  sairDeTodos: async () => {
    await SessaoApi.sairDeTodos();
    encerrar(true);
  },

  /**
   * A conta foi excluída e a API já revogou as sessões: encerra aqui e pede para a API apagar o
   * cookie, que ficou com uma sessão revogada. Sem esperar: com ou sem cookie, entrar de novo
   * funciona (e cancela a exclusão).
   */
  encerrarContaExcluida: () => {
    void SessaoApi.sair().catch(() => undefined);
    encerrar(true);
  },

  urlEntrarComGoogle: (voltarPara: string | null) => {
    const url = new URL(
      `${import.meta.env.VITE_API_URL}/v1/auth/google/iniciar`,
    );
    const caminho = voltarParaSeguro(voltarPara);

    if (caminho) {
      url.searchParams.set('voltarPara', caminho);
    }
    return url.toString();
  },
};
