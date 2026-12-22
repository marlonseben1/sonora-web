import { TAMANHO_MAX_BIO } from 'modules/entidades/usuario';
import { createRule } from 'shared/rules';
import { EditarPerfilTextos } from './editarPerfil.static';

export const EditarPerfilRules = {
  // Conta como a API: sem os espaços das pontas e cada caractere vale um (emoji também).
  bio: createRule('tamanho', (valor: string) =>
    [...valor.trim()].length <= TAMANHO_MAX_BIO
      ? undefined
      : EditarPerfilTextos.bio.erros.muitoLongo,
  ),
};
