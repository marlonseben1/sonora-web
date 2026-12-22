import type { EstadoRotaAlbum } from 'modules/entidades/catalogo';

// Espera depois da última tecla antes de buscar: cada busca vai ao MusicBrainz, que é lento e tem
// limite por minuto.
export const ESPERA_BUSCA_MS = 400;
export const MIN_LETRAS = 2;
// O mesmo limite da API para o texto da busca.
export const TAMANHO_MAX_BUSCA = 100;
// Linhas do esqueleto enquanto a primeira página chega.
export const LINHAS_ESQUELETO = [1, 2, 3, 4, 5];

// O Álbum aberto daqui marca "Registrar escuta" na barra lateral.
export const ORIGEM: EstadoRotaAlbum = { origem: 'adicionar' };
