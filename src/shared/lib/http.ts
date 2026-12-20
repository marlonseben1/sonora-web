import axios from 'axios';

/** Falha de uma chamada à API. Sem `statusCode`, a requisição nem chegou a ter resposta (rede). */
export class ErroHttp extends Error {
  statusCode: number | undefined;
  corpo: unknown;

  constructor(
    mensagem: string,
    statusCode: number | undefined,
    corpo: unknown,
  ) {
    super(mensagem);
    this.name = 'ErroHttp';
    this.statusCode = statusCode;
    this.corpo = corpo;
  }
}

declare module 'axios' {
  interface InternalAxiosRequestConfig {
    jaRenovou?: boolean;
  }
}

type LigacaoSessao = {
  obterToken: () => string | null;
  /** Novo access token, ou null quando a sessão acabou. Lança em falha de rede. */
  renovar: () => Promise<string | null>;
  aoExpirar: () => void;
};

// O shared não conhece a sessão: o app liga as duas pontas em configurarDependencias.
let sessao: LigacaoSessao = {
  obterToken: () => null,
  renovar: async () => null,
  aoExpirar: () => undefined,
};

export const configurarHttp = (ligacao: LigacaoSessao) => {
  sessao = ligacao;
};

export const http = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/v1`,
  // Sem limite, um refresh pendurado (rede ruim) seguraria a trava de renovação de todas as abas.
  timeout: 20_000,
});

// Rotas que usam o cookie da sessão, não o access token: um 401 delas não se resolve renovando.
const ROTAS_DO_COOKIE = ['/auth/refresh', '/auth/sair'];

const paraErroHttp = (erro: unknown) => {
  if (erro instanceof ErroHttp) {
    return erro;
  }
  if (axios.isAxiosError(erro)) {
    return new ErroHttp(
      erro.message,
      erro.response?.status,
      erro.response?.data,
    );
  }
  return erro instanceof Error ? erro : new Error(String(erro));
};

http.interceptors.request.use((config) => {
  const token = sessao.obterToken();

  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

http.interceptors.response.use(undefined, async (erro: unknown) => {
  const config = axios.isAxiosError(erro) ? erro.config : undefined;
  const status = axios.isAxiosError(erro) ? erro.response?.status : undefined;
  const podeRenovar =
    config && !config.jaRenovou && !ROTAS_DO_COOKIE.includes(config.url ?? '');

  if (status === 401 && config && podeRenovar) {
    config.jaRenovou = true;

    const enviado = String(config.headers.Authorization ?? '');
    const atual = sessao.obterToken();
    let token: string | null;
    try {
      // Outra requisição já renovou enquanto esta estava no ar: repete com o token novo, sem gastar
      // outro refresh.
      token =
        atual && enviado !== `Bearer ${atual}` ? atual : await sessao.renovar();
    } catch (falha) {
      throw paraErroHttp(falha);
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      return http.request(config);
    }
    sessao.aoExpirar();
  }
  throw paraErroHttp(erro);
});
