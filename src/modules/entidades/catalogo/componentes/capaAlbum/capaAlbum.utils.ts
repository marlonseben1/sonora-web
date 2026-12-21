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
