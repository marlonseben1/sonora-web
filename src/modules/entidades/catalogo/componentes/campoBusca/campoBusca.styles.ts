export const CampoBuscaStyles = {
  campo: {
    '& .MuiOutlinedInput-root': { minHeight: 52 },
    '& .MuiInputAdornment-root': { color: 'text.secondary' },
    // O "x" nativo do campo de busca vem azul e fora do tema.
    '& input::-webkit-search-cancel-button': { appearance: 'none' },
  },
};
