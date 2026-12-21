import IosShareRounded from '@mui/icons-material/IosShareRounded';
import { Box, Button, Typography } from '@mui/material';
import { Link } from 'react-router';
import { AvatarInicial } from 'shared/ui/avatar';
import { Perfil } from '../../perfil';
import { CabecalhoPerfilTextos } from './cabecalhoPerfil.static';
import { CabecalhoPerfilStyles } from './cabecalhoPerfil.styles';
import type { CabecalhoPerfilProps } from './cabecalhoPerfil.types';

/** Avatar, nomes e bio, e as ações: Editar perfil (só no seu) e Compartilhar. */
export const CabecalhoPerfil = ({ perfil }: CabecalhoPerfilProps) => {
  const { nomeExibicao, nomeUsuario, bio, ehVoce } = perfil;

  return (
    <>
      <Box sx={CabecalhoPerfilStyles.cabecalho}>
        <AvatarInicial nome={nomeExibicao} tamanho={72} />
        <Box sx={CabecalhoPerfilStyles.nomes}>
          <Typography variant="h1" sx={CabecalhoPerfilStyles.nome}>
            {nomeExibicao}
          </Typography>
          <Typography sx={CabecalhoPerfilStyles.usuario}>
            @{nomeUsuario}
          </Typography>
          {bio && <Typography sx={CabecalhoPerfilStyles.bio}>{bio}</Typography>}
        </Box>
      </Box>
      <Box sx={CabecalhoPerfilStyles.acoes}>
        {ehVoce && (
          <Button
            variant="outlined"
            component={Link}
            to="/perfil/editar"
            sx={CabecalhoPerfilStyles.pilula}
          >
            {CabecalhoPerfilTextos.editarPerfil}
          </Button>
        )}
        <Button
          variant="outlined"
          startIcon={<IosShareRounded />}
          onClick={() => void Perfil.compartilhar(nomeUsuario)}
          sx={CabecalhoPerfilStyles.pilula}
        >
          {CabecalhoPerfilTextos.compartilhar}
        </Button>
      </Box>
    </>
  );
};
