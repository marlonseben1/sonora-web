import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded';
import LogoutRounded from '@mui/icons-material/LogoutRounded';
import { Box, ButtonBase, IconButton, Typography } from '@mui/material';
import { useSair } from 'modules/entidades/sessao';
import { Link } from 'react-router';
import { ContaTextos } from './conta.static';
import { ContaStyles } from './conta.styles';

// Provisória: por enquanto só Sair. Sair de todos os dispositivos, exportar e excluir a conta
// chegam com a tela de verdade.
export const Conta = () => {
  const { sair, saindo } = useSair();

  return (
    <Box sx={ContaStyles.pagina}>
      <Box component="header" sx={ContaStyles.cabecalho}>
        <IconButton
          component={Link}
          to="/"
          aria-label={ContaTextos.voltar}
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
          disabled={saindo}
          onClick={() => void sair()}
          sx={ContaStyles.sair}
        >
          <LogoutRounded aria-hidden="true" />
          {saindo ? ContaTextos.saindo : ContaTextos.sair}
        </ButtonBase>
      </Box>
    </Box>
  );
};
