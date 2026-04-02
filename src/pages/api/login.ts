import type { APIRoute } from 'astro';
import { login } from '../../lib/auth';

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

  const sessionId = login(username, password);
  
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
    maxAge: 60 * 60 * 24 * 7
  });

  return new Response(null, {
    status: 302,
    headers: { Location: '/notes' }
  });
};
