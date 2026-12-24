import { useNavigate } from 'react-router';

/**
 * Voltar das telas sem barra inferior: volta para onde a pessoa estava no site. Quando a tela é a
 * primeira entrada do site na aba (link aberto direto, ou a volta do login com o Google), não há
 * para onde voltar sem sair do site: vai ao início, trocando a entrada do histórico.
 *
 * O roteador guarda em `history.state.idx` a posição da entrada desde que o site foi carregado na
 * aba. Recarregar e a troca por redirecionamento mantêm a posição; abrir outra URL do site pela
 * barra de endereço recomeça do zero. A `key` da rota não serve para isso: ela deixa de ser
 * `default` assim que a primeira entrada é trocada por um redirecionamento.
 */
export const useVoltar = () => {
  const navigate = useNavigate();

  return () =>
    window.history.state?.idx ? navigate(-1) : navigate('/', { replace: true });
};
