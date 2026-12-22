import { queryClient } from 'shared/lib';
import type { AlteracaoConta, DadosOnboarding } from './usuario.types';
import { UsuarioApi } from './usuarioApi';
import { UsuarioQuery } from './usuarioQuery';

export const Usuario = {
  /**
   * Grava as escolhas do onboarding e põe no cache a conta que a API devolveu: as guardas de rota
   * leem esse cache e já levam a pessoa adiante.
   */
  concluirOnboarding: async (dados: DadosOnboarding) => {
    const conta = await UsuarioApi.concluirOnboarding(dados);

    queryClient.setQueryData(UsuarioQuery.useMinhaConta.queryKey(), conta);
  },

  /** Grava nomes e bio e põe no cache a conta que a API devolveu. */
  alterarConta: async (alteracao: AlteracaoConta) => {
    const conta = await UsuarioApi.alterarConta(alteracao);

    queryClient.setQueryData(UsuarioQuery.useMinhaConta.queryKey(), conta);
  },

  /** Troca o top 4 inteiro pelos álbuns na ordem dada e guarda o que a API devolveu. */
  salvarFavoritos: async (mbids: string[]) => {
    const favoritos = await UsuarioApi.salvarFavoritos(mbids);

    queryClient.setQueryData(UsuarioQuery.useFavoritos.queryKey(), favoritos);
  },

  /** Busca a conta de novo, para quando o cache ficou para trás (onboarding já concluído). */
  recarregarConta: () =>
    queryClient.invalidateQueries({
      queryKey: UsuarioQuery.useMinhaConta.queryKey(),
    }),

  /**
   * O envio descobriu que o nome foi escolhido por outra pessoa depois da checagem: sem isto, o
   * "Disponível" guardado voltaria a aparecer ao redigitar o mesmo nome.
   */
  marcarNomeEmUso: (nomeUsuario: string) =>
    queryClient.setQueryData(
      UsuarioQuery.useNomeUsuarioDisponivel.queryKey(nomeUsuario),
      { disponivel: false, motivo: 'emUso' as const },
    ),
};
