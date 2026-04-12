import { a as logout } from '../../chunks/auth_D6O6Wu5e.mjs';
export { renderers } from '../../renderers.mjs';

const POST = async ({ cookies }) => {
  const sessionId = cookies.get("session")?.value;
  if (sessionId) {
    logout(sessionId);
  }
  cookies.delete("session", { path: "/" });
  return new Response(null, {
    status: 302,
    headers: { Location: "/" }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
