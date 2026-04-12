import type { APIRoute } from 'astro';
import { register } from '../../lib/auth';

function sanitizeInput(input: string): string {
  return input.trim().slice(0, 255);
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export const POST: APIRoute = async ({ request }) => {
  const formData = await request.formData();
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  if (!username || !password) {
    return new Response(null, {
      status: 302,
      headers: { Location: '/register?error=1' }
    });
  }

  const sanitizedUsername = sanitizeInput(username);
  
  if (!isValidEmail(sanitizedUsername) || password.length < 3 || password.length > 100) {
    return new Response(null, {
      status: 302,
      headers: { Location: '/register?error=2' }
    });
  }

  const success = register(sanitizedUsername, password);
  
  if (!success) {
    return new Response(null, {
      status: 302,
      headers: { Location: '/register?error=1' }
    });
  }

  return new Response(null, {
    status: 302,
    headers: { Location: '/?registered=1' }
  });
};
