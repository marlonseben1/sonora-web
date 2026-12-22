import type { KeyboardEvent, MouseEvent } from 'react';
import { formatarNota } from '../../formatarNota';
import { SeletorNotaTextos } from './seletorNota.static';
import type { SeletorNotaProps } from './seletorNota.types';
import { getNotaDaTecla, getNotaDoToque } from './seletorNota.utils';

export const useSeletorNota = ({ nota, aoMudar, erro }: SeletorNotaProps) => {
  const deCinco = nota && SeletorNotaTextos.deCinco(formatarNota(nota));
  const valorTexto = deCinco || SeletorNotaTextos.semNota;
  const dica = erro ?? (deCinco || SeletorNotaTextos.dica);
  // Sem nota, as estrelas ficam vazias e o slider no zero (o leitor de tela diz "Sem nota").
  const cheias = nota ?? 0;
  const valorAgora = cheias / 2;
  const temErro = Boolean(erro);

  const aoTocar = (evento: MouseEvent<HTMLElement>) => {
    const { left, width } = evento.currentTarget.getBoundingClientRect();

    aoMudar(getNotaDoToque((evento.clientX - left) / width));
  };

  const aoTeclar = (evento: KeyboardEvent<HTMLElement>) => {
    const nova = getNotaDaTecla(nota, evento.key);

    if (nova !== null) {
      evento.preventDefault();
      aoMudar(nova);
    }
  };

  return {
    dica,
    cheias,
    aoTocar,
    temErro,
    aoTeclar,
    valorAgora,
    valorTexto,
  };
};
