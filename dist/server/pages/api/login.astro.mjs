import { l as login } from '../../chunks/auth_D7DMjvyK.mjs';
export { renderers } from '../../renderers.mjs';

const POST = async ({ request, cookies }) => {
  const formData = await request.formData();
  const username = formData.get("username");
  const password = formData.get("password");
  if (!username || !password) {
    return new Response(null, {
      status: 302,
      headers: { Location: "/?error=1" }
    });
  }
  const sessionId = login(username, password);
  if (!sessionId) {
    return new Response(null, {
      status: 302,
      headers: { Location: "/?error=1" }
    });
  }
  cookies.set("session", sessionId, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7
  });
  return new Response(null, {
    status: 302,
    headers: { Location: "/notes" }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
