import CloseRounded from '@mui/icons-material/CloseRounded';
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
} from '@mui/material';
import { CampoBusca } from '../campoBusca/campoBusca';
import { ResultadosBusca } from '../resultadosBusca/resultadosBusca';
import { DialogEscolherAlbumTextos } from './dialogEscolherAlbum.static';
import { DialogEscolherAlbumStyles } from './dialogEscolherAlbum.styles';
import type { DialogEscolherAlbumProps } from './dialogEscolherAlbum.types';
import { useDialogEscolherAlbum } from './useDialogEscolherAlbum';

/** Tela cheia no celular, com a busca do catálogo; devolve o álbum tocado. */
export const DialogEscolherAlbum = (props: DialogEscolherAlbumProps) => {
  const {
    busca,
    campo,
    texto,
    enviar,
    celular,
    digitar,
    cancelar,
    escolher,
    idTitulo,
  } = useDialogEscolherAlbum(props);

  return (
    <Dialog
      open={props.aberto}
      onClose={cancelar}
      fullScreen={celular}
      aria-labelledby={idTitulo}
      slotProps={{
        paper: { sx: DialogEscolherAlbumStyles.papel },
        transition: { onExited: props.aoSair },
      }}
    >
      <Box sx={DialogEscolherAlbumStyles.topo}>
        <DialogTitle
          id={idTitulo}
          variant="h2"
          sx={DialogEscolherAlbumStyles.titulo}
        >
          {DialogEscolherAlbumTextos.titulo}
        </DialogTitle>
        <IconButton
          aria-label={DialogEscolherAlbumTextos.fechar}
          onClick={cancelar}
          sx={DialogEscolherAlbumStyles.fechar}
        >
          <CloseRounded />
        </IconButton>
      </Box>
      <DialogContent sx={DialogEscolherAlbumStyles.conteudo}>
        <CampoBusca
          valor={texto}
          aoDigitar={digitar}
          aoEnviar={enviar}
          campoRef={campo}
          focar
        />
        <ResultadosBusca texto={texto} busca={busca} aoEscolher={escolher} />
      </DialogContent>
    </Dialog>
  );
};
