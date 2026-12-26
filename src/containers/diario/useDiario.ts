import {
  type Escuta,
  EscutasDialogs,
  EscutasQuery,
} from 'modules/fluxos/escutas';

/** Meu diário. Tocar numa escuta abre a edição; salvar ou excluir busca o diário de novo. */
export const useDiario = () => {
  const diario = EscutasQuery.useDiario();

  const editar = (escuta: Escuta) => void EscutasDialogs.editar(escuta);

  return { diario, editar };
};
