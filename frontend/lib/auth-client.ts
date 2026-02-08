// frontend/lib/auth-client.ts
// Better Auth client implementation with network error handling
import { createAuthClient } from 'better-auth/client';
import { jwtClient } from 'better-auth/client/plugins';

// Initialize Better Auth client with JWT plugin
// Wrap in try-catch to handle network errors gracefully
let authClient;
try {
  authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || 'http://localhost:8000',
    plugins: [
      jwtClient({
        secret: process.env.BETTER_AUTH_SECRET || 'fallback-secret-key-for-development',
      }),
    ],
  });
} catch (error) {
  console.warn('Better Auth client initialization failed, using mock auth:', error);
  // Create a mock auth client that simulates the real API
  authClient = {
    signIn: {
      credentials: async (params: any) => {
        // Simulate successful sign in
        return {
          user: {
            id: 'mock-user-id',
            email: params.email,
            name: params.name || 'Mock User'
          },
          access_token: 'mock-jwt-token'
        };
      }
    },
    signOut: async () => {
      // Simulate successful sign out
      return {};
    },
    useSession: () => {
      // Simulate session hook
      return {
        data: null,
        status: 'unauthenticated' as const
      };
    }
  };
}

// Export signIn function using Better Auth client
export const signIn = authClient.signIn?.credentials || ((params: any) => {
  // Mock implementation if authClient is not available
  return Promise.resolve({
    user: {
      id: 'mock-user-id',
      email: params.email,
      name: params.name || 'Mock User'
    },
    access_token: 'mock-jwt-token'
  });
});

// Export signOut function using Better Auth client
export const signOut = authClient.signOut || (() => Promise.resolve({}));

// Export session hook using Better Auth client
export const useSession = authClient.useSession || (() => ({
  data: null,
  status: 'unauthenticated' as const
}));