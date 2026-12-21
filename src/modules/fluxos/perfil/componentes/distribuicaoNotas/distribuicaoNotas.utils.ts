import { formatarNota } from 'modules/fluxos/escutas';
import type { DadosPerfil } from '../../perfil.types';
import {
  ALTURA_HISTOGRAMA,
  ALTURA_MIN_BARRA,
} from './distribuicaoNotas.constants';
import { DistribuicaoNotasTextos } from './distribuicaoNotas.static';

type Estatisticas = DadosPerfil['estatisticas'];

/** Média em estrelas com uma casa ("3,8"), ou um traço sem escutas. */
export const getMediaTexto = (media: Estatisticas['media']) =>
  media === null
    ? DistribuicaoNotasTextos.semMedia
    : media.toLocaleString('pt-BR', { maximumFractionDigits: 1 });

/**
 * Uma barra por nota, da 1 (½ estrela) à 10 (5 estrelas), com a altura proporcional à nota mais
 * comum.
 */
export const getBarras = (distribuicao: Estatisticas['distribuicao']) => {
  const maior = Math.max(1, ...distribuicao);

  return distribuicao.map((quantas, indice) => ({
    nota: indice + 1,
    quantas,
    altura: Math.max(
      ALTURA_MIN_BARRA,
      Math.round((quantas / maior) * ALTURA_HISTOGRAMA),
    ),
  }));
};

/** O que o leitor de tela lê no lugar das barras. */
export const getResumo = ({
  distribuicao,
  media,
  totalEscutas,
}: Estatisticas) =>
  DistribuicaoNotasTextos.resumo(
    totalEscutas,
    getMediaTexto(media),
    distribuicao
      .map((quantas, indice) =>
        DistribuicaoNotasTextos.barra(quantas, formatarNota(indice + 1)),
      )
      .join(', '),
  );
