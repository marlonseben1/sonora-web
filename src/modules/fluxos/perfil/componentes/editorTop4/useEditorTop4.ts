import { Catalogo, CatalogoDialogs } from 'modules/entidades/catalogo';
import type { AlbumFavorito } from 'modules/entidades/usuario';
import { useEffect, useRef } from 'react';
import type { EditorTop4Props, Foco } from './editorTop4.types';
import { getPosicoes, trocar } from './editorTop4.utils';

/**
 * Reordena, tira e põe álbuns no top 4, sempre sem buracos. Cada mudança leva o foco ao botão que
 * faz sentido depois dela: o álbum muda de linha, e o botão que a pessoa usou mostraria outro.
 */
export const useEditorTop4 = ({ albuns, aoMudar }: EditorTop4Props) => {
  const lista = useRef<HTMLOListElement>(null);
  const focoDepois = useRef<Foco | null>(null);
  const posicoes = getPosicoes(albuns);
  const ultimo = albuns.length - 1;

  // Sem dependências: roda depois de cada renderização, e só age quando há um foco pendente.
  useEffect(() => {
    if (focoDepois.current) {
      lista.current
        ?.querySelector<HTMLElement>(`[data-foco="${focoDepois.current}"]`)
        ?.focus();
      focoDepois.current = null;
    }
  });

  const mudar = (nova: AlbumFavorito[], foco: Foco) => {
    focoDepois.current = foco;
    aoMudar(nova);
  };

  // No topo, "Subir" fica desabilitado: o foco passa para o "Descer" da mesma linha.
  const subir = (indice: number) =>
    mudar(
      trocar(albuns, indice, indice - 1),
      indice - 1 === 0 ? 'descer-0' : `subir-${indice - 1}`,
    );

  const descer = (indice: number) =>
    mudar(
      trocar(albuns, indice, indice + 1),
      indice + 1 === ultimo ? `subir-${ultimo}` : `descer-${indice + 1}`,
    );

  // Os de baixo sobem; sem ninguém embaixo, o foco vai para a primeira posição vazia.
  const remover = (indice: number) =>
    mudar(
      albuns.filter((_, posicao) => posicao !== indice),
      indice < ultimo ? `remover-${indice}` : `adicionar-${ultimo}`,
    );

  // Escolher um álbum que já está no top 4 leva ele para o fim, como as outras escolhas.
  const adicionar = async () => {
    const album = await CatalogoDialogs.escolherAlbum();

    if (!album) {
      return;
    }
    Catalogo.copiarEmSegundoPlano(album.mbid);
    const { mbid, titulo, credito, ano, capaUrl } = album;
    const nova = [
      ...albuns.filter((favorito) => favorito.mbid !== mbid),
      { mbid, titulo, credito, ano, capaUrl },
    ];

    mudar(nova, `remover-${nova.length - 1}`);
  };

  return {
    lista,
    subir,
    ultimo,
    descer,
    remover,
    posicoes,
    adicionar,
  };
};
