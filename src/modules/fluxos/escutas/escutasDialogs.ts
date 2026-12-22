import { Dialogs } from 'shared/ui/dialogs';
import { DialogEscuta } from './componentes/dialogEscuta/dialogEscuta';
import type { AlbumDaEscuta, Escuta } from './escutas.types';

/** Abre o modal da escuta de qualquer tela (Álbum, Diário). */
export const EscutasDialogs = {
  registrar: (album: AlbumDaEscuta) => Dialogs.open(DialogEscuta, { album }),
  editar: (escuta: Escuta) =>
    Dialogs.open(DialogEscuta, { album: escuta.album, escuta }),
};
