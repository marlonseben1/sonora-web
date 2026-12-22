import type { components } from 'shared/api';

export type Faixa = components['schemas']['Faixa'];

/** Por que o álbum não pôde aparecer (só quando ainda não há álbum na tela). */
export type FalhaAlbum = 'semConexao' | 'naoEncontrado' | 'foraDoAr' | 'erro';

export type DiscoDoAlbum = { disco: number; faixas: Faixa[] };
