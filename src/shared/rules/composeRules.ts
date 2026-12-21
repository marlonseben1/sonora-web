import type { createRule } from './createRule';

type Regra<TValor> = ReturnType<typeof createRule<TValor>>;

/** Junta regras de um campo; o React Hook Form roda na ordem e mostra a primeira que falhar. */
export const composeRules = <TValor>(
  regras: Regra<TValor>[],
): Regra<TValor> => ({
  validate: Object.assign({}, ...regras.map((regra) => regra.validate)),
});
