import type { ReactNode } from 'react';
import type { Escuta } from '../../escutas.types';
import type { EscutasQuery } from '../../escutasQuery';

/** O que a lista mostra. */
export type SituacaoDiario =
  'carregando' | 'semConexao' | 'erro' | 'vazio' | 'lista';

export type DiaDoDiario = { dia: string; titulo: string; escutas: Escuta[] };
export type MesDoDiario = { mes: string; titulo: string; dias: DiaDoDiario[] };

export type ListaDiarioProps = {
  /** A query do diário, o meu ou o de outra pessoa. */
  diario: ReturnType<typeof EscutasQuery.useDiario>;
  /** A mensagem de quando não há nenhuma escuta. */
  vazio: ReactNode;
  /** Só no meu diário. Sem ela, a lista é só leitura e tocar numa escuta abre o Álbum. */
  editar?: (escuta: Escuta) => void;
};

export type LinhaDiarioProps = Pick<ListaDiarioProps, 'editar'> & {
  escuta: Escuta;
};
