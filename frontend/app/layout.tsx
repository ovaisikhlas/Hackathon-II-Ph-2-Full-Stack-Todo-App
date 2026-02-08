import './globals.css';
import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { Toaster } from 'sonner';
import ClientHeaderWrapper from '../components/ClientHeaderWrapper';

export const metadata: Metadata = {
  title: 'Todo App - Phase II',
  description: 'A secure, multi-user todo application with persistent storage',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ClientHeaderWrapper />
        <main className="container mx-auto px-4 py-6">
          {children}
        </main>
        <Toaster position="top-right" />
        <footer className="bg-white">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm text-gray-500">
              © {new Date().getFullYear()} Todo App. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}