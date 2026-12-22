import { composeRules, createRule } from 'shared/rules';
import {
  FORMATO_NOME_USUARIO,
  TAMANHO_MAX_NOME_EXIBICAO,
} from './usuario.constants';
import { UsuarioTextos } from './usuario.static';

const { nomeUsuario, nomeExibicao } = UsuarioTextos;

export const UsuarioRules = {
  nomeUsuario: composeRules([
    createRule('obrigatorio', (valor: string) =>
      valor ? undefined : nomeUsuario.erros.obrigatorio,
    ),
    createRule('formato', (valor: string) =>
      !valor || FORMATO_NOME_USUARIO.test(valor)
        ? undefined
        : nomeUsuario.erros.nomeUsuarioInvalido,
    ),
  ]),
  nomeExibicao: composeRules([
    createRule('obrigatorio', (valor: string) =>
      valor.trim() ? undefined : nomeExibicao.erros.obrigatorio,
    ),
    // Conta como a API: sem os espaços das pontas e cada caractere vale um (emoji também).
    createRule('tamanho', (valor: string) =>
      [...valor.trim()].length <= TAMANHO_MAX_NOME_EXIBICAO
        ? undefined
        : nomeExibicao.erros.muitoLongo,
    ),
  ]),
};
