import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './auth';

// 1. Definimos a interface para as props
interface RequireAuthProps {
  children: React.ReactNode;
}

export const RequireAuth = ({ children }: RequireAuthProps) => {
  const location = useLocation();
  const auth = useAuth();

  if (!auth.user) {
    // Redireciona para login, mas salva a localização atual para voltar depois
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};