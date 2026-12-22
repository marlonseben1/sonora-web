import AddRounded from '@mui/icons-material/AddRounded';
import MenuBookRounded from '@mui/icons-material/MenuBookRounded';
import PersonRounded from '@mui/icons-material/PersonRounded';
import { Box, Typography } from '@mui/material';
import { NavLink } from 'react-router';
import { AvatarInicial } from 'shared/ui/avatar';
import { BarraNavegacaoStyles } from './barraNavegacao.styles';
import { LayoutsTextos } from './layouts.static';
import type { BarraNavegacaoProps } from './layouts.types';
import { useBarraNavegacao } from './useBarraNavegacao';

/**
 * Barra inferior no celular (Perfil, Adicionar, Diário) e barra lateral fixa no desktop (marca,
 * Registrar escuta, Perfil, Diário e a pessoa no rodapé, que abre a Conta). A ordem no HTML é a
 * mesma que se vê: o que é só de um tamanho fica escondido no outro. No Álbum, fica marcado o item
 * de onde ele foi aberto.
 */
export const BarraNavegacao = ({ sub }: BarraNavegacaoProps) => {
  const { conta, doPerfil, doDiario } = useBarraNavegacao();

  return (
    <Box
      component="nav"
      aria-label={LayoutsTextos.navegacao}
      sx={BarraNavegacaoStyles.barra(sub)}
    >
      <Typography aria-hidden="true" sx={BarraNavegacaoStyles.marca}>
        <Box component="span" sx={BarraNavegacaoStyles.disco} />
        {LayoutsTextos.marca}
      </Typography>
      <Box
        component={NavLink}
        to="/adicionar"
        sx={BarraNavegacaoStyles.registrar}
      >
        <AddRounded />
        {LayoutsTextos.registrarEscuta}
      </Box>
      <Box
        component={NavLink}
        to="/"
        end
        data-origem={doPerfil}
        sx={BarraNavegacaoStyles.item}
      >
        <PersonRounded />
        {LayoutsTextos.perfil}
      </Box>
      <Box
        component={NavLink}
        to="/adicionar"
        sx={BarraNavegacaoStyles.itemCelular}
      >
        <AddRounded />
        {LayoutsTextos.adicionar}
      </Box>
      <Box
        component={NavLink}
        to="/diario"
        data-origem={doDiario}
        sx={BarraNavegacaoStyles.item}
      >
        <MenuBookRounded />
        {LayoutsTextos.diario}
      </Box>
      {conta && (
        <Box
          component={NavLink}
          to="/conta"
          aria-label={LayoutsTextos.contaDe(conta.nomeExibicao)}
          sx={BarraNavegacaoStyles.eu}
        >
          <AvatarInicial nome={conta.nomeExibicao} tamanho={36} />
          <Box component="span" sx={BarraNavegacaoStyles.euTexto}>
            <Box component="b" sx={BarraNavegacaoStyles.euNome}>
              {conta.nomeExibicao}
            </Box>
            <Box component="small" sx={BarraNavegacaoStyles.euUsuario}>
              @{conta.nomeUsuario}
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};
