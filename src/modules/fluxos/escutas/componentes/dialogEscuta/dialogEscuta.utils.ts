import dayjs from 'dayjs';
import { getTextoDoCodigo, normalize } from 'shared/errors';
import { DialogEscutaTextos } from './dialogEscuta.static';
import type { CamposEscuta, TextoErro } from './dialogEscuta.types';

const CAMPOS: (keyof CamposEscuta)[] = ['ouvidaEm', 'nota', 'comentario'];

/** O dia de hoje no aparelho, no formato do `<input type="date">`. */
export const getHoje = () => dayjs().format('YYYY-MM-DD');

export const ehCampoEscuta = (campo: string): campo is keyof CamposEscuta =>
  CAMPOS.includes(campo as keyof CamposEscuta);

/** Texto de um erro de campo que a API devolveu (`campos: { ouvidaEm: 'dataNoFuturo' }`). */
export const getMensagemDoCampo = (
  campo: keyof CamposEscuta,
  codigo: string,
) => {
  const doCampo: Record<string, string> = DialogEscutaTextos.campos[campo];

  return getTextoDoCodigo(doCampo, codigo) ?? DialogEscutaTextos.campoInvalido;
};

/** Título e texto do toast de uma falha ao salvar ou excluir. */
export const getTextoDoErro = (erro: unknown): TextoErro => {
  const { title, payload, description } = normalize(erro);
  const erros: Record<string, TextoErro> = DialogEscutaTextos.erros;

  return (
    getTextoDoCodigo(erros, payload?.codigo) ?? {
      titulo: title,
      texto: description,
    }
  );
};
