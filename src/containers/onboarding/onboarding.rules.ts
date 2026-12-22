import { createRule } from 'shared/rules';
import { OnboardingTextos } from './onboarding.static';

export const OnboardingRules = {
  aceite: createRule('obrigatorio', (valor: boolean) =>
    valor ? undefined : OnboardingTextos.aceite.erros.obrigatorio,
  ),
};
