import { ErroHttp } from 'shared/lib';
import { CatalogoTextos } from './catalogo.static';
import type { Album } from './catalogo.types';

/** Nome do tipo do álbum na tela ("Álbum", "EP"). */
export const getNomeDoTipo = (tipo: Album['tipoPrimario']) =>
  CatalogoTextos.tipos[tipo];

/**
 * Tentar de novo só quando a API nem respondeu (rede). Ela já repete as chamadas ao MusicBrainz;
 * repetir um 503 aqui só faria a pessoa esperar mais e encheria a fila que já está cheia.
 */
export const podeRepetirCatalogo = (falhas: number, erro: Error) =>
  falhas < 2 && erro instanceof ErroHttp && erro.statusCode === undefined;
