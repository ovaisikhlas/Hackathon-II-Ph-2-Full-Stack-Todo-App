'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated } from '../lib/auth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  redirectTo?: string;
}

export default function ProtectedRoute({
  children,
  fallback = null,
  redirectTo = '/login'
}: ProtectedRouteProps) {
  const [isAuthenticatedState, setIsAuthenticatedState] = useState<boolean | null>(null);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const auth = isAuthenticated();
      setIsAuthenticatedState(auth);

      if (!auth) {
        router.replace(redirectTo);
      }
    };

    checkAuth();
  }, [router, redirectTo]);

  if (isAuthenticatedState === null) {
    // Loading state while checking authentication
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!isAuthenticatedState) {
    return fallback;
  }

  return <>{children}</>;
}