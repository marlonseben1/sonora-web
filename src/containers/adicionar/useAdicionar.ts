import { ESPERA_BUSCA_MS } from 'modules/entidades/catalogo';
import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from 'react';
import { useSearchParams } from 'react-router';

/**
 * Busca no catálogo enquanto a pessoa digita. O texto buscado fica na URL (`?q=`), trocando a
 * entrada do histórico em vez de criar outra: voltar do Álbum reabre a mesma busca.
 */
export const useAdicionar = () => {
  const [parametros, setParametros] = useSearchParams();
  const q = parametros.get('q') ?? '';
  const [texto, setTexto] = useState(q);
  const campo = useRef<HTMLInputElement>(null);
  // O último texto que esta tela pôs na URL: um `q` diferente veio de fora (tocar em Adicionar de
  // novo, por exemplo), e o campo passa a mostrá-lo. Vazio, o campo ganha o foco, como ao abrir.
  const escrito = useRef(q);
  const busca = q.trim();
  // Voltando do Álbum com a busca na tela, o foco abriria o teclado por cima dos resultados.
  const focar = !q;
  const escrever = (valor: string) => {
    escrito.current = valor;
    setParametros(valor ? { q: valor } : {}, { replace: true });
  };

  useEffect(() => {
    if (q !== escrito.current) {
      escrito.current = q;
      setTexto(q);
      if (!q) {
        campo.current?.focus();
      }
    }
  }, [q]);

  const escreverDepois = useEffectEvent(escrever);

  useEffect(() => {
    if (texto === q) {
      return;
    }
    const espera = setTimeout(() => escreverDepois(texto), ESPERA_BUSCA_MS);

    return () => clearTimeout(espera);
  }, [texto, q]);

  const digitar = (evento: ChangeEvent<HTMLInputElement>) =>
    setTexto(evento.target.value);

  // Enter busca na hora e fecha o teclado do celular, para ver os resultados.
  const enviar = (evento: FormEvent) => {
    evento.preventDefault();
    escrever(texto);
    campo.current?.blur();
  };

  return {
    busca,
    campo,
    focar,
    texto,
    enviar,
    digitar,
  };
};
