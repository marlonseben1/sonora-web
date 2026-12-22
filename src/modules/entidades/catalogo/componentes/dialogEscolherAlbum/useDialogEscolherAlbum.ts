import { useMediaQuery, useTheme } from '@mui/material';
import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { useVoltarFechaDialog } from 'shared/ui/dialogs';
import { ESPERA_BUSCA_MS } from '../../catalogo.constants';
import type { AlbumResumo } from '../../catalogo.types';
import { CHAVE_HISTORICO } from './dialogEscolherAlbum.constants';
import type { DialogEscolherAlbumProps } from './dialogEscolherAlbum.types';

/**
 * Busca no catálogo para escolher um álbum: tocar num resultado fecha o modal com ele. Abrir empurra
 * uma entrada no histórico, para o Voltar do celular fechar o modal em vez de sair da tela.
 */
export const useDialogEscolherAlbum = ({
  fechar,
}: DialogEscolherAlbumProps) => {
  const tema = useTheme();
  const celular = useMediaQuery(tema.breakpoints.down('md'));
  const [texto, setTexto] = useState('');
  const [busca, setBusca] = useState('');
  const campo = useRef<HTMLInputElement>(null);
  const idTitulo = useId();
  const { sair } = useVoltarFechaDialog({ chave: CHAVE_HISTORICO, fechar });

  useEffect(() => {
    const espera = setTimeout(() => setBusca(texto.trim()), ESPERA_BUSCA_MS);

    return () => clearTimeout(espera);
  }, [texto]);

  const digitar = (evento: ChangeEvent<HTMLInputElement>) =>
    setTexto(evento.target.value);

  // Enter busca na hora e fecha o teclado do celular, para ver os resultados.
  const enviar = (evento: FormEvent) => {
    evento.preventDefault();
    setBusca(texto.trim());
    campo.current?.blur();
  };

  const escolher = (album: AlbumResumo) => sair(album);

  const cancelar = () => sair();

  return {
    busca,
    campo,
    texto,
    enviar,
    celular,
    digitar,
    cancelar,
    escolher,
    idTitulo,
  };
};
