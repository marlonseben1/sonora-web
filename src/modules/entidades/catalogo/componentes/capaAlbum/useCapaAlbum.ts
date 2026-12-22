import { useEffect, useRef, useState } from 'react';
import { http } from 'shared/lib';
import { MARGEM_ANTES_DE_APARECER } from './capaAlbum.constants';
import type { CapaAlbumProps, ResultadoCapa } from './capaAlbum.types';
import { getCapaNoTamanho } from './capaAlbum.utils';

const SEM_RESULTADO = { blob: null, falhou: false };

/**
 * A capa guardada na API (`/v1/albuns/…/capa`) exige login: é baixada com o token quando chega perto
 * da tela e mostrada como blob, liberado ao sair. A do Cover Art Archive vai direto no `<img>`.
 * Sem capa, ou se o download ou a imagem falharem, a tela mostra o placeholder.
 */
export const useCapaAlbum = (
  capaDe250: string | null,
  tamanho: NonNullable<CapaAlbumProps['tamanho']>,
) => {
  const capaUrl = getCapaNoTamanho(capaDe250, tamanho);
  const guardada = capaUrl?.startsWith('/') ?? false;
  const caixa = useRef<HTMLDivElement>(null);
  // O resultado guarda de qual endereço veio: se o perfil voltar com outra capa (ou outra versão),
  // a anterior deixa de valer sem precisar limpar nada.
  const [resultado, setResultado] = useState<ResultadoCapa>({
    de: null,
    ...SEM_RESULTADO,
  });
  const { blob, falhou } = resultado.de === capaUrl ? resultado : SEM_RESULTADO;
  const src = guardada ? blob : capaUrl;
  const semCapa = !capaUrl || falhou;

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
        setResultado({ de: capaUrl, blob: url, falhou: false });
      } catch {
        if (!cancelar.signal.aborted) {
          setResultado({ de: capaUrl, blob: null, falhou: true });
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

  const aoFalhar = () =>
    setResultado({ de: capaUrl, blob: null, falhou: true });

  return { src, caixa, semCapa, aoFalhar };
};
