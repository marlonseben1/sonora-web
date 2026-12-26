import { Catalogo, CatalogoQuery } from 'modules/entidades/catalogo';
import {
  type Escuta,
  EscutasDialogs,
  EscutasQuery,
} from 'modules/fluxos/escutas';
import { useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router';
import { normalize } from 'shared/errors';
import { useVoltar } from 'shared/hooks';
import type { FalhaAlbum } from './album.types';
import { getDiscos, getTipoEAno } from './album.utils';

/**
 * O álbum do catálogo e as suas escutas dele. Um álbum mesclado no MusicBrainz responde pelo MBID
 * antigo com o novo: a URL passa a usar o novo, sem criar entrada no histórico.
 */
export const useAlbum = () => {
  const { mbid = '' } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const voltar = useVoltar();
  const {
    data: album,
    error,
    refetch,
    isFetching,
  } = CatalogoQuery.useAlbum(mbid);
  const {
    data: minhas,
    error: erroEscutas,
    refetch: refetchEscutas,
    isFetching: buscandoEscutas,
  } = EscutasQuery.useDoAlbum(mbid);
  const erro = error ? normalize(error) : undefined;

  // Aberto do meio de uma lista longa (diário, busca), o navegador manteria a rolagem dela.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (album && album.mbid !== mbid) {
      Catalogo.guardarAlbum(album);
      navigate(`/album/${album.mbid}`, { replace: true, state });
    }
  }, [album, mbid, navigate, state]);

  let falha: FalhaAlbum | undefined;
  if (erro && !album) {
    falha = 'erro';
    if (erro.kind === 'rede') {
      falha = 'semConexao';
    }
    if (erro.statusCode === 404) {
      falha = 'naoEncontrado';
    }
    if (erro.payload?.codigo === 'catalogoIndisponivel') {
      falha = 'foraDoAr';
    }
  }
  const escutas = minhas?.escutas ?? [];
  const notaAtual = minhas?.notaAtual ?? null;
  const discos = album ? getDiscos(album.faixas) : [];
  const variosDiscos = discos.length > 1;
  const tipoEAno = album ? getTipoEAno(album) : '';
  const falhaEscutas = Boolean(erroEscutas) && !minhas;

  const registrar = () => {
    if (album) {
      void EscutasDialogs.registrar(album);
    }
  };

  const editar = (escuta: Escuta) => void EscutasDialogs.editar(escuta);

  const tentarDeNovo = () => void refetch();

  const recarregarEscutas = () => void refetchEscutas();

  return {
    erro,
    album,
    falha,
    discos,
    editar,
    voltar,
    escutas,
    tipoEAno,
    notaAtual,
    registrar,
    isFetching,
    falhaEscutas,
    tentarDeNovo,
    variosDiscos,
    buscandoEscutas,
    recarregarEscutas,
  };
};
