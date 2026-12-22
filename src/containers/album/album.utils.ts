import dayjs from 'dayjs';
import { type Album, getNomeDoTipo } from 'modules/entidades/catalogo';
import { AlbumTextos } from './album.static';
import type { DiscoDoAlbum, Faixa } from './album.types';

/** "Álbum · 1997" (só o tipo quando o ano não é conhecido). */
export const getTipoEAno = ({ tipoPrimario, ano }: Album) =>
  [getNomeDoTipo(tipoPrimario), ano].filter(Boolean).join(' · ');

/** Duração da faixa em m:ss; "–" quando o catálogo não sabe. */
export const getDuracao = (duracaoMs: number | null) => {
  if (duracaoMs === null) {
    return AlbumTextos.semDuracao;
  }
  const segundos = Math.round(duracaoMs / 1000);

  return `${Math.floor(segundos / 60)}:${String(segundos % 60).padStart(2, '0')}`;
};

/** As faixas separadas por disco, na ordem em que vieram. */
export const getDiscos = (faixas: Faixa[]) =>
  faixas.reduce<DiscoDoAlbum[]>((discos, faixa) => {
    const atual = discos.at(-1);

    if (atual?.disco === faixa.disco) {
      atual.faixas.push(faixa);
    } else {
      discos.push({ disco: faixa.disco, faixas: [faixa] });
    }
    return discos;
  }, []);

/** "Hoje · 3 dez", "Ontem · 2 dez", "3 dez"; de outro ano, com o ano ("3 dez 2025"). */
export const getDataEscuta = (ouvidaEm: string) => {
  const dia = dayjs(ouvidaEm);
  const hoje = dayjs();
  const base = dia.format(dia.isSame(hoje, 'year') ? 'D MMM' : 'D MMM YYYY');

  if (dia.isSame(hoje, 'day')) {
    return `${AlbumTextos.hoje} · ${base}`;
  }
  if (dia.isSame(hoje.subtract(1, 'day'), 'day')) {
    return `${AlbumTextos.ontem} · ${base}`;
  }
  return base;
};
