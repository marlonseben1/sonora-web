import { Alert, Box, Button, Link, Stack, Typography } from '@mui/material';
import { Sessao } from 'modules/entidades/sessao';
import { Link as RouterLink, useSearchParams } from 'react-router';
import { EntrarTextos } from './entrar.static';

type CodigoErro = keyof typeof EntrarTextos.erros;

// hasOwn, e não `in`: ?erro=constructor não pode cair numa propriedade herdada do objeto.
const ehCodigoErro = (codigo: string): codigo is CodigoErro =>
  Object.hasOwn(EntrarTextos.erros, codigo);

// A API devolve o motivo da falha do login em ?erro=. Código desconhecido conta como erro interno.
const textoDoErro = (codigo: string | null) => {
  if (!codigo) {
    return null;
  }
  return ehCodigoErro(codigo)
    ? EntrarTextos.erros[codigo]
    : EntrarTextos.erros.erroInterno;
};

// O iPhone não tem o aviso de instalar: no navegador (fora do app instalado) a tela ensina o caminho.
// O iPad se apresenta como Mac, mas tem toque.
const ehIPhoneForaDoApp = () => {
  const ios =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1);
  const instalado = 'standalone' in navigator && navigator.standalone === true;

  return ios && !instalado;
};

const Vinil = () => {
  const anel = {
    borderRadius: '50%',
    border: 1,
    borderColor: 'divider',
    display: 'grid',
    placeItems: 'center',
  };

  return (
    <Box
      aria-hidden="true"
      sx={{
        ...anel,
        width: { xs: 260, md: 380 },
        height: { xs: 260, md: 380 },
        bgcolor: 'background.paper',
      }}
    >
      <Box sx={{ ...anel, width: '80%', height: '80%' }}>
        <Box sx={{ ...anel, width: '72%', height: '72%' }}>
          <Box
            sx={{
              ...anel,
              width: '62%',
              height: '62%',
              border: 0,
              bgcolor: 'primary.main',
            }}
          >
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                bgcolor: 'background.default',
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export const Entrar = () => {
  const [params] = useSearchParams();
  const erro = textoDoErro(params.get('erro'));
  const urlGoogle = Sessao.urlEntrarComGoogle(params.get('voltarPara'));
  const dicaIPhone = ehIPhoneForaDoApp();

  return (
    <Box
      component="main"
      sx={{
        minHeight: '100dvh',
        // No celular, o disco fica centralizado no espaço acima do texto; no desktop, duas colunas.
        display: { xs: 'flex', md: 'grid' },
        flexDirection: 'column',
        gridTemplateColumns: '1fr 1fr',
        alignContent: 'center',
        alignItems: { md: 'center' },
        gap: { xs: 6, md: 18 },
        px: { xs: 6, md: 16 },
        py: { xs: 8, md: 12 },
        maxWidth: 1128,
        mx: 'auto',
      }}
    >
      <Box sx={{ flex: 1, display: 'grid', placeItems: 'center' }}>
        <Vinil />
      </Box>
      <Stack spacing={{ xs: 6, md: 8 }} sx={{ maxWidth: { md: 420 } }}>
        <Stack spacing={3}>
          <Typography variant="h1" sx={{ fontSize: { md: '3.5rem' } }}>
            {EntrarTextos.nome}
          </Typography>
          <Typography sx={{ color: 'text.secondary' }}>
            {EntrarTextos.frase}
          </Typography>
        </Stack>
        <Stack spacing={3}>
          {erro && (
            <Alert severity="error" variant="outlined" icon={false}>
              {erro}
            </Alert>
          )}
          <Button variant="contained" fullWidth href={urlGoogle}>
            {EntrarTextos.continuar}
          </Button>
          <Typography
            variant="caption"
            sx={{ color: 'text.secondary', textAlign: 'center' }}
          >
            {EntrarTextos.aceite.antes}
            <Link component={RouterLink} to="/termos" color="inherit">
              {EntrarTextos.aceite.termos}
            </Link>
            {EntrarTextos.aceite.meio}
            <Link component={RouterLink} to="/privacidade" color="inherit">
              {EntrarTextos.aceite.privacidade}
            </Link>
            {EntrarTextos.aceite.depois}
          </Typography>
          {dicaIPhone && (
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                display: { md: 'none' },
                p: 3,
                borderRadius: 1,
                bgcolor: 'background.paper',
                border: 1,
                borderColor: 'divider',
              }}
            >
              {EntrarTextos.dicaIPhone.antes}
              <strong>{EntrarTextos.dicaIPhone.acao}</strong>
              {EntrarTextos.dicaIPhone.depois}
            </Typography>
          )}
        </Stack>
      </Stack>
    </Box>
  );
};
