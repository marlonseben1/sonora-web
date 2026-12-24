import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { getTextoDoCodigo, normalize } from 'shared/errors';
import { Notify } from 'shared/ui/notify';
import { Usuario } from '../../usuario';
import { DialogExcluirContaTextos } from './dialogExcluirConta.static';
import type { DialogExcluirContaProps } from './dialogExcluirConta.types';

/**
 * Confirma a exclusão com o nome de usuário digitado: o botão só libera quando ele confere. A
 * própria chamada à API acontece aqui, e o dialog só fecha quando ela agenda a exclusão; erro do
 * campo fica no campo, o resto vira toast e o dialog continua aberto.
 */
export const useDialogExcluirConta = ({
  nomeUsuario,
  fechar,
}: Pick<DialogExcluirContaProps, 'nomeUsuario' | 'fechar'>) => {
  const [valor, setValor] = useState('');
  const [erro, setErro] = useState<string>();
  const [excluindo, setExcluindo] = useState(false);
  const campo = useRef<HTMLInputElement>(null);
  // O campo fica desabilitado durante o envio: o foco só volta a ele quando o envio acaba.
  const focarCampo = useRef(false);
  const idTexto = useId();
  const idCampo = useId();
  const confere = valor.trim() === nomeUsuario;

  useEffect(() => {
    if (!excluindo && focarCampo.current) {
      focarCampo.current = false;
      campo.current?.focus();
    }
  }, [excluindo]);

  const digitar = (evento: ChangeEvent<HTMLInputElement>) => {
    setValor(evento.target.value);
    setErro(undefined);
  };

  const excluir = async (evento: FormEvent) => {
    evento.preventDefault();
    if (!confere || excluindo) {
      return;
    }
    setExcluindo(true);
    try {
      await Usuario.excluirConta(valor.trim());
      fechar(true);
    } catch (falha) {
      const { payload, title, description } = normalize(falha);
      const doCampo = getTextoDoCodigo(
        DialogExcluirContaTextos.erros,
        payload?.campos?.confirmacao,
      );

      if (doCampo) {
        setErro(doCampo);
        focarCampo.current = true;
      } else {
        Notify.erro(title, { descricao: description });
      }
      setExcluindo(false);
    }
  };

  // Esc, fundo ou Cancelar: durante o envio, o dialog espera a resposta.
  const cancelar = () => {
    if (!excluindo) {
      fechar(false);
    }
  };

  return {
    erro,
    campo,
    valor,
    idCampo,
    idTexto,
    confere,
    digitar,
    excluir,
    cancelar,
    excluindo,
  };
};
