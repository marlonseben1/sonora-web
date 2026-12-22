import type { CamposPerfil } from './editarPerfil.types';

// O formulário antes de o top 4 chegar; ele só aparece na tela com os valores salvos.
export const CAMPOS_VAZIOS: CamposPerfil = {
  nomeExibicao: '',
  nomeUsuario: '',
  bio: '',
  top4: [],
};

// Linhas do esqueleto do top 4 enquanto ele chega.
export const LINHAS_ESQUELETO = [1, 2, 3, 4];
