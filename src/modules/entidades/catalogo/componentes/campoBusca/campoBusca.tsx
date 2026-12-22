import SearchRounded from '@mui/icons-material/SearchRounded';
import { Box, InputAdornment, TextField } from '@mui/material';
import { TAMANHO_MAX_BUSCA } from '../../catalogo.constants';
import { CampoBuscaTextos } from './campoBusca.static';
import { CampoBuscaStyles } from './campoBusca.styles';
import type { CampoBuscaProps } from './campoBusca.types';

/** Campo da busca no catálogo; quem usa guarda o texto e decide quando buscar. */
export const CampoBusca = (props: CampoBuscaProps) => (
  <Box component="form" role="search" onSubmit={props.aoEnviar}>
    <TextField
      fullWidth
      autoFocus={props.focar}
      type="search"
      value={props.valor}
      onChange={props.aoDigitar}
      inputRef={props.campoRef}
      placeholder={CampoBuscaTextos.placeholder}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchRounded />
            </InputAdornment>
          ),
        },
        htmlInput: {
          maxLength: TAMANHO_MAX_BUSCA,
          enterKeyHint: 'search',
          autoComplete: 'off',
          'aria-label': CampoBuscaTextos.campo,
        },
      }}
      sx={CampoBuscaStyles.campo}
    />
  </Box>
);
