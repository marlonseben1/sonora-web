import { type ChangeEvent, type MouseEvent, useId } from 'react';
import { formatarNota } from '../../formatarNota';
import { NOTA_MIN } from './seletorNota.constants';
import { SeletorNotaTextos } from './seletorNota.static';
import type { SeletorNotaProps } from './seletorNota.types';
import { getNotaDoToque } from './seletorNota.utils';

export const useSeletorNota = ({
  nota,
  erro,
  aoMudar,
  desabilitado,
}: SeletorNotaProps) => {
  const idDica = useId();
  const deCinco = nota && SeletorNotaTextos.deCinco(formatarNota(nota));
  const valorTexto = deCinco || SeletorNotaTextos.semNota;
  const dica = erro ?? (deCinco || SeletorNotaTextos.dica);
  // Sem nota, as estrelas ficam vazias e o controle no zero (o leitor de tela diz "Sem nota").
  const cheias = nota ?? 0;
  const temErro = Boolean(erro);
  // Com a nota escolhida, a dica repete o valor que o controle já anuncia.
  const descricao = erro || !nota ? idDica : undefined;

  const aoTocar = (evento: MouseEvent<HTMLElement>) => {
    if (desabilitado) {
      return;
    }
    const { left, width } = evento.currentTarget.getBoundingClientRect();

    aoMudar(getNotaDoToque((evento.clientX - left) / width));
  };

  // O zero é só o "sem nota" do começo: voltar até ele fica em meia estrela.
  const aoDeslizar = (evento: ChangeEvent<HTMLInputElement>) =>
    aoMudar(Math.max(NOTA_MIN, Number(evento.target.value)));

  return {
    dica,
    idDica,
    cheias,
    aoTocar,
    temErro,
    descricao,
    aoDeslizar,
    valorTexto,
  };
};
