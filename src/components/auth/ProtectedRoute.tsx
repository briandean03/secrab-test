import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

interface Props {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: Props) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    toast.error('Please sign in to continue to checkout', { duration: 5000 });
    return <Navigate to={`/?auth=signin&redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  return <>{children}</>;
}