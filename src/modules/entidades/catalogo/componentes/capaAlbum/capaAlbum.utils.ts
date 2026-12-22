/**
 * Cor do placeholder de um álbum sem capa: o mesmo álbum tem a mesma cor em qualquer tela. O tom
 * sai de uma soma simples do MBID; saturação e luz são fixas para a inicial branca sempre ler bem.
 */
export const getCorDoMbid = (mbid: string) => {
  let soma = 0;

  for (const letra of mbid) {
    soma = (soma * 31 + letra.charCodeAt(0)) % 360;
  }
  return `hsl(${soma} 32% 34%)`;
};

/**
 * A API devolve sempre o endereço da capa de 250 px, guardada (`/v1/albuns/…/capa/250?v=…`) ou do
 * Cover Art Archive (`…/front-250`); os dois têm a de 500 px no mesmo endereço, trocando o tamanho.
 */
export const getCapaNoTamanho = (capaUrl: string | null, tamanho: 250 | 500) =>
  capaUrl?.replace(/(\/capa\/|\/front-)250\b/, `$1${tamanho}`) ?? null;
