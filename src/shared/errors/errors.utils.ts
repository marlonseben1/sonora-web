/**
 * O texto de um código que a API devolveu (de erro ou de campo), quando o site conhece o código.
 * hasOwn, e não `in`: um código vindo da API não pode cair numa propriedade herdada do objeto.
 */
export const getTextoDoCodigo = <T>(
  textos: Record<string, T>,
  codigo?: string,
) => (codigo && Object.hasOwn(textos, codigo) ? textos[codigo] : undefined);
