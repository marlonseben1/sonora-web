import type { EstadoRotaAlbum } from 'modules/entidades/catalogo';

// Começo da chave dos perfis no cache: com ela, todos os perfis guardados são buscados de novo.
export const CHAVE_PERFIL = 'perfil';

// O Álbum aberto do perfil (o seu ou o de outra pessoa) marca "Perfil" na barra lateral.
export const ORIGEM_PERFIL: EstadoRotaAlbum = { origem: 'perfil' };
