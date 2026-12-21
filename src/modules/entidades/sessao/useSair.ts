import { useState } from 'react';
import { normalize } from 'shared/errors';
import { Notify } from 'shared/ui/notify';
import { Sessao } from './sessao';
import { SessaoTextos } from './sessao.static';

/** Botão Sair: trava enquanto a API responde; se falhar, avisa e a sessão continua. */
export const useSair = () => {
  const [saindo, setSaindo] = useState(false);

  const sair = async () => {
    setSaindo(true);
    try {
      await Sessao.sair();
    } catch (erro) {
      const { description } = normalize(erro);

      Notify.erro(SessaoTextos.naoSaiu, { descricao: description });
      setSaindo(false);
    }
  };

  return { sair, saindo };
};
