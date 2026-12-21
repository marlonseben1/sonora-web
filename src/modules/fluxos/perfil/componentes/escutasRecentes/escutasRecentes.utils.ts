import dayjs from 'dayjs';
import { EscutasRecentesTextos } from './escutasRecentes.static';

/** "Hoje", "Ontem" ou "3 dez"; de outro ano, com o ano ("3 dez 2025"). */
export const getDataCurta = (ouvidaEm: string) => {
  const dia = dayjs(ouvidaEm);
  const hoje = dayjs();

  if (dia.isSame(hoje, 'day')) {
    return EscutasRecentesTextos.hoje;
  }
  if (dia.isSame(hoje.subtract(1, 'day'), 'day')) {
    return EscutasRecentesTextos.ontem;
  }
  return dia.format(dia.isSame(hoje, 'year') ? 'D MMM' : 'D MMM YYYY');
};
