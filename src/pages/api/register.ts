import type { APIRoute } from 'astro';
import { register } from '../../lib/auth';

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

  if (username.length < 3 || password.length < 3) {
    return new Response(null, {
      status: 302,
      headers: { Location: '/register?error=2' }
    });
  }

  const success = register(username, password);
  
  if (!success) {
    return new Response(null, {
      status: 302,
      headers: { Location: '/register?error=1' }
    });
  }

  return new Response(null, {
    status: 302,
    headers: { Location: '/' }
  });
};
