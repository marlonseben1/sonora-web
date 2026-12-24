import { Dialogs } from 'shared/ui/dialogs';
import { DialogExcluirConta } from './componentes/dialogExcluirConta/dialogExcluirConta';

export const UsuarioDialogs = {
  /** `true` quando a exclusão foi agendada; `false` se a pessoa desistiu. */
  excluirConta: async (nomeUsuario: string) =>
    (await Dialogs.open(DialogExcluirConta, { nomeUsuario })) === true,
};
