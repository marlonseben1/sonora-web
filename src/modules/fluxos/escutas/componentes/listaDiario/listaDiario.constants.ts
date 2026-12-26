import type { EstadoRotaAlbum } from 'modules/entidades/catalogo';

// Linhas do esqueleto enquanto a primeira página chega.
export const LINHAS_ESQUELETO = [1, 2, 3, 4, 5, 6];
// Linhas do esqueleto no fim da lista, enquanto a próxima página chega.
export const LINHAS_CARREGANDO_MAIS = [1, 2];
// A próxima página começa a ser pedida antes de o fim da lista aparecer, para a rolagem não parar.
export const MARGEM_ANTES_DO_FIM = '600px';
// O Álbum aberto do diário de outra pessoa marca "Perfil" na barra lateral, como o aberto do perfil dela.
export const ORIGEM_DIARIO_DE_OUTRO: EstadoRotaAlbum = { origem: 'perfil' };
