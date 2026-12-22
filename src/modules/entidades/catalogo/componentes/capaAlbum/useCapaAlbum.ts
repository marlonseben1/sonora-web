import { useEffect, useRef, useState } from 'react';
import { http } from 'shared/lib';
import { MARGEM_ANTES_DE_APARECER } from './capaAlbum.constants';
import type { CapaAlbumProps, ResultadoCapa } from './capaAlbum.types';
import { getCapaNoTamanho } from './capaAlbum.utils';

/**
 * A capa guardada na API (`/v1/albuns/…/capa`) exige login: é baixada com o token quando chega perto
 * da tela e mostrada como blob, liberado ao sair. A do Cover Art Archive vai direto no `<img>`.
 * Se a capa grande falhar, tenta a de 250 px; sem capa, ou se a de 250 também falhar, a tela mostra
 * o placeholder.
 */
export const useCapaAlbum = (
  capaDe250: string | null,
  tamanho: NonNullable<CapaAlbumProps['tamanho']>,
) => {
  const caixa = useRef<HTMLDivElement>(null);
  // Endereços que já falharam: a capa passa para o próximo da lista.
  const [falhas, setFalhas] = useState<string[]>([]);
  // O resultado guarda de qual endereço veio: se o perfil voltar com outra capa (ou outra versão),
  // a anterior deixa de valer sem precisar limpar nada.
  const [resultado, setResultado] = useState<ResultadoCapa>({
    de: null,
    blob: null,
  });
  const capaUrl =
    [getCapaNoTamanho(capaDe250, tamanho), capaDe250].find(
      (endereco) => endereco && !falhas.includes(endereco),
    ) ?? null;
  const guardada = capaUrl?.startsWith('/') ?? false;
  const blob = resultado.de === capaUrl ? resultado.blob : null;
  const src = guardada ? blob : capaUrl;
  const semCapa = !capaUrl;

  useEffect(() => {
    const elemento = caixa.current;

    if (!guardada || !capaUrl || !elemento) {
      return;
    }
    let url: string | null = null;
    const cancelar = new AbortController();
    const baixar = async () => {
      try {
        const { data } = await http.get<Blob>(
          `${import.meta.env.VITE_API_URL}${capaUrl}`,
          { responseType: 'blob', signal: cancelar.signal },
        );
        // Desmontou enquanto a resposta chegava: sem isto o blob nunca seria liberado.
        if (cancelar.signal.aborted) {
          return;
        }
        url = URL.createObjectURL(data);
        setResultado({ de: capaUrl, blob: url });
      } catch {
        if (!cancelar.signal.aborted) {
          setFalhas((anteriores) => [...anteriores, capaUrl]);
        }
      }
    };
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada?.isIntersecting) {
          observador.disconnect();
          void baixar();
        }
      },
      { rootMargin: MARGEM_ANTES_DE_APARECER },
    );

    observador.observe(elemento);
    return () => {
      cancelar.abort();
      observador.disconnect();
      if (url) {
        URL.revokeObjectURL(url);
      }
    };
  }, [capaUrl, guardada]);

  const aoFalhar = () => {
    if (capaUrl) {
      setFalhas((anteriores) => [...anteriores, capaUrl]);
    }
  };

  return { src, caixa, semCapa, aoFalhar };
};
