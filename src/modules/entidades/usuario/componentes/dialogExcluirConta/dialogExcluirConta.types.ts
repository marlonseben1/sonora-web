import type { DialogControle } from 'shared/ui/dialogs';

/** Fecha com `true` quando a API agendou a exclusão. */
export type DialogExcluirContaProps = {
  nomeUsuario: string;
} & DialogControle<boolean>;
