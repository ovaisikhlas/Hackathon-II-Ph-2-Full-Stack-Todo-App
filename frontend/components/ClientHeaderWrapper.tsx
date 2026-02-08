'use client';

import { useEffect, useState } from 'react';
import { getUserSession, isAuthenticated } from '../lib/auth';
import Header from './Header';

export default function ClientHeaderWrapper() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check authentication status on component mount
    if (typeof window !== 'undefined') {
      if (isAuthenticated()) {
        const session = getUserSession();
        setUser(session);
      }
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    // Reset user state after logout
    setUser(null);
  };

  if (loading) {
    return null; // Or a loading spinner
  }

  return <Header user={user} onLogout={handleLogout} />;
}