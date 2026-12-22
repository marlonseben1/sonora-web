import dayjs from 'dayjs';
import type {
  AlbumFavorito,
  AlteracaoConta,
  Conta,
} from 'modules/entidades/usuario';
import type { CamposPerfil } from './editarPerfil.types';

/** O formulário com o que está salvo. */
export const getValores = (
  conta: Conta,
  favoritos: AlbumFavorito[],
): CamposPerfil => ({
  nomeExibicao: conta.nomeExibicao,
  nomeUsuario: conta.nomeUsuario ?? '',
  bio: conta.bio,
  top4: favoritos,
});

/** Só o que mudou nos nomes e na bio; `null` quando nada mudou. */
export const getAlteracaoConta = (
  campos: CamposPerfil,
  conta: Conta,
): AlteracaoConta | null => {
  const alteracao: AlteracaoConta = {};
  const nomeExibicao = campos.nomeExibicao.trim();
  const bio = campos.bio.trim();

  if (nomeExibicao !== conta.nomeExibicao) {
    alteracao.nomeExibicao = nomeExibicao;
  }
  if (campos.nomeUsuario !== conta.nomeUsuario) {
    alteracao.nomeUsuario = campos.nomeUsuario;
  }
  if (bio !== conta.bio) {
    alteracao.bio = bio;
  }
  return Object.keys(alteracao).length > 0 ? alteracao : null;
};

/** Os MBIDs do top 4 quando ele mudou (ordem também conta); `null` quando está igual ao salvo. */
export const getTop4Alterado = (
  top4: AlbumFavorito[],
  salvos: AlbumFavorito[],
) => {
  const mbids = top4.map((album) => album.mbid);
  const igual =
    mbids.length === salvos.length &&
    mbids.every((mbid, indice) => mbid === salvos[indice]?.mbid);

  return igual ? null : mbids;
};

/**
 * A data a partir da qual o nome de usuário pode ser trocado, quando ainda não pode ("15 jan";
 * de outro ano, com o ano). `undefined` quando já pode.
 */
export const getTrocaLiberadaEm = (trocavelEm: string | null) => {
  if (!trocavelEm || !dayjs(trocavelEm).isAfter(dayjs())) {
    return undefined;
  }
  const data = dayjs(trocavelEm);

  return data.format(data.isSame(dayjs(), 'year') ? 'D MMM' : 'D MMM YYYY');
};
