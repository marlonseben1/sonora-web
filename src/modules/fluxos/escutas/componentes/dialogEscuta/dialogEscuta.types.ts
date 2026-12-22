import type { DialogControle } from 'shared/ui/dialogs';
import type { AlbumDaEscuta, Escuta } from '../../escutas.types';

export type DialogEscutaProps = {
  album: AlbumDaEscuta;
  /** A escuta a editar; sem ela, o modal registra uma nova. */
  escuta?: Escuta;
} & DialogControle<void>;

export type CamposEscuta = {
  /** AAAA-MM-DD, como o `<input type="date">` e a API. */
  ouvidaEm: string;
  nota: number | null;
  comentario: string;
};

export type TextoErro = { titulo: string; texto: string };
