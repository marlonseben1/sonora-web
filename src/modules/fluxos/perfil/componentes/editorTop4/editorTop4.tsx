import AddRounded from '@mui/icons-material/AddRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded';
import KeyboardArrowUpRounded from '@mui/icons-material/KeyboardArrowUpRounded';
import { Box, Button, IconButton } from '@mui/material';
import { CapaAlbum } from 'modules/entidades/catalogo';
import { TituloSecao } from 'shared/ui/tituloSecao';
import { EditorTop4Textos } from './editorTop4.static';
import { EditorTop4Styles } from './editorTop4.styles';
import type { EditorTop4Props } from './editorTop4.types';
import { useEditorTop4 } from './useEditorTop4';

/** As 4 posições do top 4 para editar: subir, descer, remover e adicionar pela busca. */
export const EditorTop4 = (props: EditorTop4Props) => {
  const { lista, subir, ultimo, descer, remover, posicoes, adicionar } =
    useEditorTop4(props);
  const { desabilitado } = props;

  return (
    <Box component="section" sx={EditorTop4Styles.secao}>
      <TituloSecao
        titulo={EditorTop4Textos.titulo}
        lateral={<span>{EditorTop4Textos.dica}</span>}
      />
      <Box component="ol" ref={lista} sx={EditorTop4Styles.lista}>
        {posicoes.map((album, indice) => (
          <Box
            component="li"
            key={album?.mbid ?? `vazia-${indice}`}
            sx={EditorTop4Styles.posicao}
          >
            <Box
              component="span"
              aria-hidden="true"
              sx={EditorTop4Styles.numero}
            >
              {indice + 1}
            </Box>
            {album ? (
              <>
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={EditorTop4Styles.capa}
                >
                  <CapaAlbum album={album} />
                </Box>
                <Box sx={EditorTop4Styles.textos}>
                  <Box component="span" sx={EditorTop4Styles.nome}>
                    {album.titulo}
                  </Box>
                  <Box component="span" sx={EditorTop4Styles.artista}>
                    {album.credito}
                  </Box>
                </Box>
                <IconButton
                  data-foco={`subir-${indice}`}
                  aria-label={EditorTop4Textos.subir(album.titulo)}
                  disabled={desabilitado || indice === 0}
                  onClick={() => subir(indice)}
                  sx={EditorTop4Styles.acao}
                >
                  <KeyboardArrowUpRounded />
                </IconButton>
                <IconButton
                  data-foco={`descer-${indice}`}
                  aria-label={EditorTop4Textos.descer(album.titulo)}
                  disabled={desabilitado || indice === ultimo}
                  onClick={() => descer(indice)}
                  sx={EditorTop4Styles.acao}
                >
                  <KeyboardArrowDownRounded />
                </IconButton>
                <IconButton
                  data-foco={`remover-${indice}`}
                  aria-label={EditorTop4Textos.remover(album.titulo)}
                  disabled={desabilitado}
                  onClick={() => remover(indice)}
                  sx={EditorTop4Styles.acao}
                >
                  <CloseRounded />
                </IconButton>
              </>
            ) : (
              <Button
                data-foco={`adicionar-${indice}`}
                disabled={desabilitado}
                onClick={() => void adicionar()}
                startIcon={<AddRounded />}
                sx={EditorTop4Styles.adicionar}
              >
                {EditorTop4Textos.adicionar}
              </Button>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
};
