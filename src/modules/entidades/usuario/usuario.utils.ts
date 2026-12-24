import { ARQUIVO_EXPORTACAO_PADRAO } from './usuario.constants';

/** O nome do arquivo no `Content-Disposition` (`attachment; filename="sonora-ana-2026-12-21.json"`). */
export const getNomeDoArquivo = (disposicao: string) =>
  /filename="?([^";]+)"?/.exec(disposicao)?.[1] ?? ARQUIVO_EXPORTACAO_PADRAO;
