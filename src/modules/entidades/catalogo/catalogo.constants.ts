// O catálogo do MusicBrainz quase não muda: rever a mesma busca ou o mesmo álbum dentro deste
// tempo não chama a API de novo (e não gasta o limite de buscas por minuto).
export const VALIDADE_CATALOGO_MS = 5 * 60_000;

// Espera depois da última tecla antes de buscar: cada busca vai ao MusicBrainz, que é lento e tem
// limite por minuto.
export const ESPERA_BUSCA_MS = 400;
export const MIN_LETRAS = 2;
// O mesmo limite da API para o texto da busca.
export const TAMANHO_MAX_BUSCA = 100;
