import { Box, Skeleton, Stack } from '@mui/material';
import { TextoOculto } from 'shared/ui/textoOculto';
import { ColunasPerfil } from '../colunasPerfil/colunasPerfil';
import { EsqueletoPerfilTextos } from './esqueletoPerfil.static';
import { EsqueletoPerfilStyles } from './esqueletoPerfil.styles';

/** Formato do perfil enquanto ele chega na primeira vez, nas mesmas colunas da tela pronta. */
export const EsqueletoPerfil = () => (
  <Box role="status">
    <TextoOculto>{EsqueletoPerfilTextos.carregando}</TextoOculto>
    <ColunasPerfil
      esquerda={
        <>
          <Box sx={EsqueletoPerfilStyles.cabecalho}>
            <Skeleton
              variant="circular"
              animation="wave"
              width={72}
              height={72}
              sx={EsqueletoPerfilStyles.bloco}
            />
            <Stack spacing={2} sx={EsqueletoPerfilStyles.nomes}>
              <Skeleton
                animation="wave"
                height={22}
                width="60%"
                sx={EsqueletoPerfilStyles.bloco}
              />
              <Skeleton
                animation="wave"
                height={14}
                width="35%"
                sx={EsqueletoPerfilStyles.bloco}
              />
            </Stack>
          </Box>
          <Skeleton
            animation="wave"
            height={40}
            sx={EsqueletoPerfilStyles.pilula}
          />
          <Stack spacing={3}>
            <Skeleton
              animation="wave"
              height={18}
              width="30%"
              sx={EsqueletoPerfilStyles.bloco}
            />
            <Box sx={EsqueletoPerfilStyles.top4}>
              {[1, 2, 3, 4].map((posicao) => (
                <Skeleton
                  key={posicao}
                  variant="rounded"
                  animation="wave"
                  height="auto"
                  sx={EsqueletoPerfilStyles.capaTop4}
                />
              ))}
            </Box>
          </Stack>
          <Skeleton
            variant="rounded"
            animation="wave"
            height={104}
            sx={EsqueletoPerfilStyles.bloco}
          />
        </>
      }
      direita={
        <Stack spacing={3}>
          <Skeleton
            animation="wave"
            height={18}
            width="45%"
            sx={EsqueletoPerfilStyles.bloco}
          />
          <Box sx={EsqueletoPerfilStyles.recentes}>
            {[1, 2, 3, 4].map((posicao) => (
              <Skeleton
                key={posicao}
                variant="rounded"
                animation="wave"
                height="auto"
                sx={EsqueletoPerfilStyles.capaRecente}
              />
            ))}
          </Box>
        </Stack>
      }
    />
  </Box>
);
