import { r as register } from '../../chunks/auth_D7DMjvyK.mjs';
export { renderers } from '../../renderers.mjs';

const POST = async ({ request }) => {
  const formData = await request.formData();
  const username = formData.get("username");
  const password = formData.get("password");
  if (!username || !password) {
    return new Response(null, {
      status: 302,
      headers: { Location: "/register?error=1" }
    });
  }
  if (username.length < 3 || password.length < 3) {
    return new Response(null, {
      status: 302,
      headers: { Location: "/register?error=2" }
    });
  }
  const success = register(username, password);
  if (!success) {
    return new Response(null, {
      status: 302,
      headers: { Location: "/register?error=1" }
    });
  }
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
