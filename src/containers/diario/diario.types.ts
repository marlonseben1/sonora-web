import type { Escuta } from 'modules/fluxos/escutas';

/** O que a tela mostra embaixo do título. */
export type SituacaoDiario =
  'carregando' | 'semConexao' | 'erro' | 'vazio' | 'lista';

export type DiaDoDiario = { dia: string; titulo: string; escutas: Escuta[] };
export type MesDoDiario = { mes: string; titulo: string; dias: DiaDoDiario[] };
