// frontend/app/api/auth/logout/route.ts
import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // In a real implementation, this would call the Better Auth logout API
    // For now, we'll just return a success response
    
    // Clear any server-side session data if needed
    // In a real app, you would invalidate the session/token on the server
    
    return NextResponse.json({
      message: 'Successfully logged out',
    });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}