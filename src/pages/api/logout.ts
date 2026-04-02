import type { APIRoute } from 'astro';
import { logout } from '../../lib/auth';

export const POST: APIRoute = async ({ cookies }) => {
  const sessionId = cookies.get('session')?.value;
  
  if (sessionId) {
    logout(sessionId);
  }

  cookies.delete('session', { path: '/' });

  return new Response(null, {
    status: 302,
    headers: { Location: '/' }
  });
};
