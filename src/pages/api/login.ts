import type { APIRoute } from 'astro';
import { login } from '../../lib/auth';

function sanitizeInput(input: string): string {
  return input.trim().slice(0, 255);
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export const POST: APIRoute = async ({ request, cookies }) => {
  const formData = await request.formData();
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  if (!username || !password) {
    return new Response(null, {
      status: 302,
      headers: { Location: '/?error=1' }
    });
  }

  const sanitizedUsername = sanitizeInput(username);
  
  if (!isValidEmail(sanitizedUsername) || password.length < 3 || password.length > 100) {
    return new Response(null, {
      status: 302,
      headers: { Location: '/?error=1' }
    });
  }

  const sessionId = login(sanitizedUsername, password);
  
  if (!sessionId) {
    return new Response(null, {
      status: 302,
      headers: { Location: '/?error=1' }
    });
  }

  cookies.set('session', sessionId, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 8
  });

  return new Response(null, {
    status: 302,
    headers: { Location: '/notes_views' }
  });
};
