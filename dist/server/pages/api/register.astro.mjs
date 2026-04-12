import { r as register } from '../../chunks/auth_D6O6Wu5e.mjs';
export { renderers } from '../../renderers.mjs';

function sanitizeInput(input) {
  return input.trim().slice(0, 255);
}
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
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
  const sanitizedUsername = sanitizeInput(username);
  if (!isValidEmail(sanitizedUsername) || password.length < 3 || password.length > 100) {
    return new Response(null, {
      status: 302,
      headers: { Location: "/register?error=2" }
    });
  }
  const success = register(sanitizedUsername, password);
  if (!success) {
    return new Response(null, {
      status: 302,
      headers: { Location: "/register?error=1" }
    });
  }
  return new Response(null, {
    status: 302,
    headers: { Location: "/?registered=1" }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
