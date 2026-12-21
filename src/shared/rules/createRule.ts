/**
 * Regra de campo do React Hook Form com nome, para juntar várias no mesmo campo:
 * `createRule('formato', (valor: string) => (valido ? undefined : 'mensagem'))`.
 */
export const createRule = <TValor>(
  nome: string,
  regra: (valor: TValor) => string | undefined,
) => ({ validate: { [nome]: regra } });
