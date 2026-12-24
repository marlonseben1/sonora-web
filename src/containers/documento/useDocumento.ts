import { useLocation, useNavigate } from 'react-router';

/** Volta para onde a pessoa estava; aberta por link direto, vai ao início (perfil ou Entrar). */
export const useDocumento = () => {
  const navigate = useNavigate();
  const { key } = useLocation();

  const voltar = () =>
    key === 'default' ? navigate('/', { replace: true }) : navigate(-1);

  return { voltar };
};
