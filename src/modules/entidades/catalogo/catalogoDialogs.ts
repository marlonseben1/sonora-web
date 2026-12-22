import { Dialogs } from 'shared/ui/dialogs';
import { DialogEscolherAlbum } from './componentes/dialogEscolherAlbum/dialogEscolherAlbum';

export const CatalogoDialogs = {
  /** Busca no catálogo e devolve o álbum escolhido (`undefined` se fechar sem escolher). */
  escolherAlbum: () => Dialogs.open(DialogEscolherAlbum, {}),
};
