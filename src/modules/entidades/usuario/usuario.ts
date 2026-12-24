import { queryClient } from 'shared/lib';
import { ESPERA_LIBERAR_ARQUIVO_MS } from './usuario.constants';
import type { AlteracaoConta, DadosOnboarding } from './usuario.types';
import { getNomeDoArquivo } from './usuario.utils';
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

  /**
   * Baixa o JSON com tudo o que a Sonora guarda da pessoa e devolve o nome do arquivo. O download
   * sai de um link temporário para o arquivo que já veio da API (ela exige o token, que um link
   * direto não leva).
   */
  exportar: async () => {
    const { dados, disposicao } = await UsuarioApi.exportar();
    const nome = getNomeDoArquivo(disposicao);
    const arquivo = new Blob([JSON.stringify(dados, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(arquivo);
    const link = document.createElement('a');

    link.href = url;
    link.download = nome;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), ESPERA_LIBERAR_ARQUIVO_MS);
    return nome;
  },

  /** Agenda a exclusão da conta; a API já revoga as sessões. */
  excluirConta: (confirmacao: string) => UsuarioApi.excluirConta(confirmacao),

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
