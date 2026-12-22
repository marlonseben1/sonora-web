import { useEffect, useState } from 'react';
import {
  CODIGO_DO_MOTIVO,
  ESPERA_DISPONIBILIDADE_MS,
  FORMATO_NOME_USUARIO,
} from './usuario.constants';
import { UsuarioTextos } from './usuario.static';
import type {
  OpcoesDisponibilidade,
  SituacaoNomeUsuario,
} from './usuario.types';
import { UsuarioQuery } from './usuarioQuery';

/**
 * Pergunta à API se o nome de usuário está livre, depois de a pessoa parar de digitar, e diz o que
 * mostrar embaixo do campo. `indisponivel` traz o motivo quando a resposta vale para o que está no
 * campo agora: com ele, o envio nem precisa ir à API.
 */
export const useDisponibilidadeNomeUsuario = (
  nomeUsuario: string,
  { erro, atual }: OpcoesDisponibilidade,
) => {
  const [consultado, setConsultado] = useState(nomeUsuario);
  const consultar =
    FORMATO_NOME_USUARIO.test(consultado) && consultado !== atual;
  const {
    data: disponibilidade,
    isError,
    isFetching,
  } = UsuarioQuery.useNomeUsuarioDisponivel(consultado, { enabled: consultar });

  useEffect(() => {
    const espera = setTimeout(
      () => setConsultado(nomeUsuario),
      ESPERA_DISPONIBILIDADE_MS,
    );

    return () => clearTimeout(espera);
  }, [nomeUsuario]);

  // A resposta só vale para o que está no campo agora, depois da espera e sem consulta em andamento.
  const respondido = consultado === nomeUsuario && consultar && !isFetching;
  const indisponivel =
    respondido && disponibilidade?.motivo
      ? UsuarioTextos.nomeUsuario.erros[
          CODIGO_DO_MOTIVO[disponibilidade.motivo]
        ]
      : undefined;
  const textoErro = erro ?? indisponivel;

  let situacao: SituacaoNomeUsuario = { tom: 'neutro' };
  if (textoErro) {
    situacao = { texto: textoErro, tom: 'erro' };
  } else if (nomeUsuario === atual) {
    situacao = { texto: UsuarioTextos.nomeUsuario.seuNomeAtual, tom: 'neutro' };
  } else if (FORMATO_NOME_USUARIO.test(nomeUsuario) && !respondido) {
    situacao = { texto: UsuarioTextos.nomeUsuario.verificando, tom: 'neutro' };
  } else if (respondido && isError) {
    // Sem resposta da checagem, o envio ainda confere o nome na API.
    situacao = { texto: UsuarioTextos.nomeUsuario.naoVerificou, tom: 'neutro' };
  } else if (respondido && disponibilidade?.disponivel) {
    situacao = { texto: UsuarioTextos.nomeUsuario.disponivel, tom: 'ok' };
  }

  return { situacao, indisponivel };
};
