import ChatBubbleOutlineRounded from '@mui/icons-material/ChatBubbleOutlineRounded';
import { Box, ButtonBase, Typography } from '@mui/material';
import { CapaAlbum } from 'modules/entidades/catalogo';
import { Link } from 'react-router';
import { NotaEstrelas } from '../notaEstrelas/notaEstrelas';
import { ORIGEM_DIARIO_DE_OUTRO } from './listaDiario.constants';
import { ListaDiarioTextos } from './listaDiario.static';
import { ListaDiarioStyles } from './listaDiario.styles';
import type { LinhaDiarioProps } from './listaDiario.types';

/**
 * Uma escuta do diário. No meu, abre a edição, e o comentário (que aparece lá) vira só um ícone. No
 * de outra pessoa, abre o Álbum, e o comentário aparece inteiro embaixo.
 */
export const LinhaDiario = ({ escuta, editar }: LinhaDiarioProps) => {
  const conteudo = (
    <>
      <Box component="span" aria-hidden="true" sx={ListaDiarioStyles.capa}>
        <CapaAlbum album={escuta.album} />
      </Box>
      <Box component="span" sx={ListaDiarioStyles.textos}>
        <Box component="span" sx={ListaDiarioStyles.nome}>
          {escuta.album.titulo}
        </Box>
        <Box component="span" sx={ListaDiarioStyles.artista}>
          {escuta.album.credito}
        </Box>
      </Box>
      {editar && escuta.comentario && (
        <ChatBubbleOutlineRounded
          titleAccess={ListaDiarioTextos.comComentario}
          sx={ListaDiarioStyles.temComentario}
        />
      )}
      <NotaEstrelas nota={escuta.nota} tamanho={13} />
    </>
  );

  if (editar) {
    return (
      <ButtonBase onClick={() => editar(escuta)} sx={ListaDiarioStyles.linha}>
        {conteudo}
      </ButtonBase>
    );
  }
  return (
    <>
      <ButtonBase
        component={Link}
        to={`/album/${escuta.album.mbid}`}
        state={ORIGEM_DIARIO_DE_OUTRO}
        sx={ListaDiarioStyles.linha}
      >
        {conteudo}
      </ButtonBase>
      {escuta.comentario && (
        <Typography sx={ListaDiarioStyles.comentario}>
          {escuta.comentario}
        </Typography>
      )}
    </>
  );
};
