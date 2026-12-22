import type { AlbumResumo } from '../../catalogo.types';

export type ResultadosBuscaProps = {
  /** O que está no campo agora (para a dica de "pelo menos 2 letras"). */
  texto: string;
  /** O texto já buscado, depois da espera. */
  busca: string;
  /** Sem ele, cada resultado abre o Álbum; com ele, tocar escolhe o álbum. */
  aoEscolher?: (album: AlbumResumo) => void;
};

/** O que aparece embaixo do campo de busca. */
export type SituacaoBusca =
  | 'dica'
  | 'carregando'
  | 'semConexao'
  | 'foraDoAr'
  | 'erro'
  | 'vazio'
  | 'resultados';
