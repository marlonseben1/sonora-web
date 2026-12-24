import AlbumRounded from '@mui/icons-material/AlbumRounded';
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import DeleteRounded from '@mui/icons-material/DeleteRounded';
import DescriptionRounded from '@mui/icons-material/DescriptionRounded';
import DevicesRounded from '@mui/icons-material/DevicesRounded';
import DownloadRounded from '@mui/icons-material/DownloadRounded';
import LogoutRounded from '@mui/icons-material/LogoutRounded';
import OpenInNewRounded from '@mui/icons-material/OpenInNewRounded';
import { Box, ButtonBase, IconButton, Typography } from '@mui/material';
import { Link } from 'react-router';
import { TextoOculto } from 'shared/ui/textoOculto';
import { URL_SOBRE_CATALOGO } from './conta.constants';
import { ContaTextos } from './conta.static';
import { ContaStyles } from './conta.styles';
import { useConta } from './useConta';

/** Sessões, dados (exportar e excluir) e os documentos e o catálogo. */
export const Conta = () => {
  const {
    sair,
    voltar,
    saindo,
    excluir,
    ocupado,
    exportar,
    entrouComo,
    exportando,
    sairDeTodos,
    saindoDeTodos,
  } = useConta();

  return (
    <Box sx={ContaStyles.pagina}>
      <Box component="header" sx={ContaStyles.cabecalho}>
        <IconButton
          aria-label={ContaTextos.voltar}
          onClick={voltar}
          sx={ContaStyles.voltar}
        >
          <ArrowBackRounded />
        </IconButton>
        <Typography variant="h1" sx={ContaStyles.titulo}>
          {ContaTextos.titulo}
        </Typography>
      </Box>

      <Box sx={ContaStyles.lista}>
        <ButtonBase
          disabled={ocupado}
          onClick={() => void sair()}
          sx={ContaStyles.item}
        >
          <LogoutRounded aria-hidden="true" />
          {saindo ? ContaTextos.saindo : ContaTextos.sair}
        </ButtonBase>
        <ButtonBase
          disabled={ocupado}
          onClick={() => void sairDeTodos()}
          sx={ContaStyles.item}
        >
          <DevicesRounded aria-hidden="true" />
          {saindoDeTodos ? ContaTextos.saindo : ContaTextos.sairDeTodos}
        </ButtonBase>
      </Box>

      <Box sx={ContaStyles.lista}>
        <ButtonBase
          disabled={exportando || ocupado}
          onClick={() => void exportar()}
          sx={ContaStyles.item}
        >
          <DownloadRounded aria-hidden="true" />
          {exportando ? ContaTextos.exportando : ContaTextos.exportar}
        </ButtonBase>
        <ButtonBase
          disabled={ocupado}
          onClick={() => void excluir()}
          sx={ContaStyles.perigo}
        >
          <DeleteRounded aria-hidden="true" />
          {ContaTextos.excluir}
        </ButtonBase>
      </Box>

      <Box sx={ContaStyles.lista}>
        <ButtonBase component={Link} to="/termos" sx={ContaStyles.item}>
          <DescriptionRounded aria-hidden="true" />
          <Box component="span" sx={ContaStyles.rotulo}>
            {ContaTextos.termos}
          </Box>
          <ChevronRightRounded aria-hidden="true" sx={ContaStyles.seta} />
        </ButtonBase>
        <ButtonBase component={Link} to="/privacidade" sx={ContaStyles.item}>
          <DescriptionRounded aria-hidden="true" />
          <Box component="span" sx={ContaStyles.rotulo}>
            {ContaTextos.privacidade}
          </Box>
          <ChevronRightRounded aria-hidden="true" sx={ContaStyles.seta} />
        </ButtonBase>
        <ButtonBase
          component="a"
          href={URL_SOBRE_CATALOGO}
          target="_blank"
          rel="noreferrer"
          sx={ContaStyles.item}
        >
          <AlbumRounded aria-hidden="true" />
          <Box component="span" sx={ContaStyles.rotulo}>
            {ContaTextos.sobreCatalogo}
            <TextoOculto>{ContaTextos.novaAba}</TextoOculto>
          </Box>
          <OpenInNewRounded aria-hidden="true" sx={ContaStyles.seta} />
        </ButtonBase>
      </Box>

      {entrouComo && (
        <Typography component="p" sx={ContaStyles.email}>
          {entrouComo}
        </Typography>
      )}
    </Box>
  );
};
