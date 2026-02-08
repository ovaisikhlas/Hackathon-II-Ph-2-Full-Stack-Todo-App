'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Home, Plus, User, LogOut } from 'lucide-react';
import { isAuthenticated, getUserSession } from '../lib/auth';

export default function MobileNav() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated()) {
      const session = getUserSession();
      if (session) {
        setCurrentUser(session);
      }
    }
  }, []);

  const handleLogout = () => {
    // In a real app, this would call the Better Auth logout API
    // For now, we'll just redirect to login
    router.push('/login');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden">
      <div className="grid grid-cols-3 gap-1">
        <Link
          href="/dashboard"
          className="flex flex-col items-center justify-center py-3 px-4 text-sm font-medium text-gray-700 hover:text-indigo-600"
        >
          <Home className="h-6 w-6 mb-1" />
          <span>Home</span>
        </Link>
        <Link
          href="/dashboard"
          className="flex flex-col items-center justify-center py-3 px-4 text-sm font-medium text-gray-700 hover:text-indigo-600"
          onClick={(e) => {
            e.preventDefault();
            // This would open the add task form
            router.push('/dashboard');
          }}
        >
          <Plus className="h-6 w-6 mb-1" />
          <span>Add</span>
        </Link>
        <div className="flex flex-col items-center justify-center py-3 px-4 text-sm font-medium text-gray-700">
          {currentUser ? (
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-indigo-100 text-indigo-800">
                  <User className="h-5 w-5" />
                </div>
                <button
                  onClick={handleLogout}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                  aria-label="Logout"
                >
                  <LogOut className="h-3 w-3" />
                </button>
              </div>
              <span className="text-xs mt-1">
                {currentUser.name || currentUser.email?.split('@')[0]}
              </span>
            </div>
          ) : (
            <Link href="/login" className="flex flex-col items-center">
              <User className="h-6 w-6 mb-1" />
              <span>Login</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}