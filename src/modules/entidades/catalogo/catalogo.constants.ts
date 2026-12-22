// O catálogo do MusicBrainz quase não muda: rever a mesma busca ou o mesmo álbum dentro deste
// tempo não chama a API de novo (e não gasta o limite de buscas por minuto).
export const VALIDADE_CATALOGO_MS = 5 * 60_000;
