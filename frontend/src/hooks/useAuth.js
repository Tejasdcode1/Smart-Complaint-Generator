import { useContext } from 'react';
import AdminAuthContext from '../context/AuthContext';

export const useAdminAuth = () => {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be within AdminAuthProvider');
  return ctx;
};

export const useAuth = useAdminAuth;
