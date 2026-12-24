import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded';
import DescriptionRounded from '@mui/icons-material/DescriptionRounded';
import { Box, IconButton, Typography } from '@mui/material';
import { EmptyState } from 'shared/ui/emptyState';
import { DocumentoTextos } from './documento.static';
import { DocumentoStyles } from './documento.styles';
import type { DocumentoProps } from './documento.types';
import { useDocumento } from './useDocumento';

/** Termos de Uso ou Política de Privacidade; por enquanto, só o aviso de que o texto vem aí. */
export const Documento = ({ documento }: DocumentoProps) => {
  const { voltar } = useDocumento();

  return (
    <Box component="main" sx={DocumentoStyles.pagina}>
      <Box component="header" sx={DocumentoStyles.cabecalho}>
        <IconButton
          aria-label={DocumentoTextos.voltar}
          onClick={voltar}
          sx={DocumentoStyles.voltar}
        >
          <ArrowBackRounded />
        </IconButton>
        <Typography variant="h1" sx={DocumentoStyles.titulo}>
          {DocumentoTextos.titulos[documento]}
        </Typography>
      </Box>
      <EmptyState
        icone={<DescriptionRounded />}
        titulo={DocumentoTextos.emBreve}
        texto={DocumentoTextos.textos[documento]}
      />
    </Box>
  );
};
