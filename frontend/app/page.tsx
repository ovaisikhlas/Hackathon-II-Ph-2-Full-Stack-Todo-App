'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated } from '../lib/auth';

export default function HomePage() {
  const router = useRouter();
  const [checkedAuth, setCheckedAuth] = useState(false);

  useEffect(() => {
    const checkAuthAndRedirect = async () => {
      try {
        // Small delay to ensure everything is loaded
        await new Promise(resolve => setTimeout(resolve, 100));

        // Check authentication status and redirect accordingly
        if (isAuthenticated()) {
          router.push('/dashboard');
        } else {
          router.push('/login');
        }
      } catch (error) {
        console.error('Error during auth check:', error);
        // If there's an error, default to login
        router.push('/login');
      } finally {
        setCheckedAuth(true);
      }
    };

    checkAuthAndRedirect();
  }, [router]);

  // Show a loading state while redirecting
  if (!checkedAuth) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
        <p className="ml-3">Checking authentication...</p>
      </div>
    );
  }

  // If for some reason the redirect didn't happen, show a message
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="text-center">
        <p>Redirecting...</p>
      </div>
    </div>
  );
}