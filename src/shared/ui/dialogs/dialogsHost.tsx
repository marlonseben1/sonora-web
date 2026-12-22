import { Fragment } from 'react';
import { DialogsStore } from './dialogs';

/** Onde os dialogs do `Dialogs.open` aparecem: fica uma vez na raiz do app. */
export const DialogsHost = () => {
  const abertos = DialogsStore((estado) => estado.abertos);

  return abertos.map(({ id, aberto, renderizar }) => (
    <Fragment key={id}>{renderizar(aberto)}</Fragment>
  ));
};
