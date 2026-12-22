import { composeRules, createRule } from 'shared/rules';
import { DATA_MINIMA } from './dialogEscuta.constants';
import { DialogEscutaTextos } from './dialogEscuta.static';
import { getHoje } from './dialogEscuta.utils';

const { ouvidaEm } = DialogEscutaTextos.campos;

// As datas vêm como AAAA-MM-DD: comparar o texto é comparar o dia.
export const DialogEscutaRules = {
  ouvidaEm: composeRules([
    createRule('obrigatorio', (valor: string) =>
      valor ? undefined : ouvidaEm.obrigatorio,
    ),
    createRule('dataNoFuturo', (valor: string) =>
      valor > getHoje() ? ouvidaEm.dataNoFuturo : undefined,
    ),
    createRule('foraDoIntervalo', (valor: string) =>
      valor && valor < DATA_MINIMA ? ouvidaEm.foraDoIntervalo : undefined,
    ),
  ]),
};
