import dayjs from 'dayjs';
import type { Escuta, PaginaEscutas } from '../../escutas.types';
import { ListaDiarioTextos } from './listaDiario.static';
import type { MesDoDiario } from './listaDiario.types';

/** "Dezembro de 2026". */
export const getTituloMes = (ouvidaEm: string) => {
  const titulo = dayjs(ouvidaEm).format('MMMM [de] YYYY');

  return titulo.charAt(0).toUpperCase() + titulo.slice(1);
};

/** "Hoje · 15 dez", "Ontem · 14 dez", "12 dez" (o ano já está no título do mês). */
export const getTituloDia = (ouvidaEm: string) => {
  const dia = dayjs(ouvidaEm);
  const hoje = dayjs();
  const base = dia.format('D MMM');

  if (dia.isSame(hoje, 'day')) {
    return `${ListaDiarioTextos.hoje} · ${base}`;
  }
  if (dia.isSame(hoje.subtract(1, 'day'), 'day')) {
    return `${ListaDiarioTextos.ontem} · ${base}`;
  }
  return base;
};

/**
 * As escutas de todas as páginas, sem repetir: uma escuta editada enquanto as páginas chegam pode
 * mudar de lugar e vir duas vezes.
 */
export const getEscutas = (paginas: PaginaEscutas[] = []) => {
  const vistas = new Set<string>();

  return paginas
    .flatMap((pagina) => pagina.itens)
    .filter((escuta) => !vistas.has(escuta.id) && vistas.add(escuta.id));
};

/** As escutas (já da mais recente para a mais antiga) separadas por mês e, dentro dele, por dia. */
export const getMeses = (escutas: Escuta[]) =>
  escutas.reduce<MesDoDiario[]>((meses, escuta) => {
    const mes = escuta.ouvidaEm.slice(0, 7);
    let doMes = meses.at(-1);

    if (doMes?.mes !== mes) {
      doMes = { mes, titulo: getTituloMes(escuta.ouvidaEm), dias: [] };
      meses.push(doMes);
    }
    let doDia = doMes.dias.at(-1);

    if (doDia?.dia !== escuta.ouvidaEm) {
      doDia = {
        dia: escuta.ouvidaEm,
        titulo: getTituloDia(escuta.ouvidaEm),
        escutas: [],
      };
      doMes.dias.push(doDia);
    }
    doDia.escutas.push(escuta);
    return meses;
  }, []);
