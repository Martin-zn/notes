import { f as createComponent, j as renderComponent, r as renderTemplate, i as createAstro, m as maybeRenderHead } from '../chunks/astro/server_5CbLVaOW.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_8rXFu_4p.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const error = Astro2.url.searchParams.get("error");
  const registered = Astro2.url.searchParams.get("registered");
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$Layout, { "title": "Iniciar Sesi\xF3n", "centered": true, "data-astro-cid-j7pv25f6": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="auth-container animate-fadeIn" data-astro-cid-j7pv25f6> <div class="auth-card" data-astro-cid-j7pv25f6> <div class="auth-header" data-astro-cid-j7pv25f6> <div class="logo" data-astro-cid-j7pv25f6> <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-j7pv25f6> <path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z" data-astro-cid-j7pv25f6></path> <path d="M15 3v6h6" data-astro-cid-j7pv25f6></path> <line x1="10" x2="14" y1="12" y2="12" data-astro-cid-j7pv25f6></line> <line x1="12" x2="12" y1="10" y2="14" data-astro-cid-j7pv25f6></line> </svg> </div> <h1 data-astro-cid-j7pv25f6>Bienvenido</h1> <p data-astro-cid-j7pv25f6>Inicia sesión para gestionar tus notas</p> </div> ${registered === "1" && renderTemplate`<div class="alert alert-success animate-fadeIn" data-astro-cid-j7pv25f6> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-j7pv25f6> <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" data-astro-cid-j7pv25f6></path> <polyline points="22 4 12 14.01 9 11.01" data-astro-cid-j7pv25f6></polyline> </svg>
Cuenta creada exitosamente. Ahora puedes iniciar sesión.
</div>`} ${error === "1" && renderTemplate`<div class="alert alert-error" data-astro-cid-j7pv25f6> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-j7pv25f6> <circle cx="12" cy="12" r="10" data-astro-cid-j7pv25f6></circle> <line x1="12" x2="12" y1="8" y2="12" data-astro-cid-j7pv25f6></line> <line x1="12" x2="12.01" y1="16" y2="16" data-astro-cid-j7pv25f6></line> </svg>
Correo electrónico o contraseña incorrectos.
</div>`} <div class="test-user" data-astro-cid-j7pv25f6> <span class="test-badge" data-astro-cid-j7pv25f6>Demo</span> <span data-astro-cid-j7pv25f6>prueba@prueba.cl / 123456</span> </div> <form method="POST" action="/api/login" class="auth-form" data-astro-cid-j7pv25f6> <div class="form-group" data-astro-cid-j7pv25f6> <label for="username" data-astro-cid-j7pv25f6> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-j7pv25f6> <circle cx="12" cy="12" r="10" data-astro-cid-j7pv25f6></circle> <path d="M12 8v4l3 3" data-astro-cid-j7pv25f6></path> </svg>
Correo electrónico
</label> <input type="email" id="username" name="username" placeholder="tu@email.com" required autocomplete="email" data-astro-cid-j7pv25f6> </div> <div class="form-group" data-astro-cid-j7pv25f6> <label for="password" data-astro-cid-j7pv25f6> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-j7pv25f6> <rect width="18" height="11" x="3" y="11" rx="2" ry="2" data-astro-cid-j7pv25f6></rect> <path d="M7 11V7a5 5 0 0 1 10 0v4" data-astro-cid-j7pv25f6></path> </svg>
Contraseña
</label> <input type="password" id="password" name="password" placeholder="••••••••" required autocomplete="current-password" data-astro-cid-j7pv25f6> </div> <button type="submit" class="btn-primary" data-astro-cid-j7pv25f6> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-j7pv25f6> <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" data-astro-cid-j7pv25f6></path> <polyline points="10 17 15 12 10 7" data-astro-cid-j7pv25f6></polyline> <line x1="15" x2="3" y1="12" y2="12" data-astro-cid-j7pv25f6></line> </svg>
Iniciar Sesión
</button> </form> <div class="auth-footer" data-astro-cid-j7pv25f6> <p data-astro-cid-j7pv25f6>¿No tienes cuenta?</p> <a href="/register" class="btn-secondary" data-astro-cid-j7pv25f6> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-j7pv25f6> <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" data-astro-cid-j7pv25f6></path> <circle cx="9" cy="7" r="4" data-astro-cid-j7pv25f6></circle> <line x1="19" x2="19" y1="8" y2="14" data-astro-cid-j7pv25f6></line> <line x1="22" x2="16" y1="11" y2="11" data-astro-cid-j7pv25f6></line> </svg>
Crear Cuenta
</a> </div> </div> <div class="auth-decoration" data-astro-cid-j7pv25f6> <div class="decoration-card" data-astro-cid-j7pv25f6> <div class="dec-icon" data-astro-cid-j7pv25f6>📝</div> <h3 data-astro-cid-j7pv25f6>NotasSeguras</h3> <p data-astro-cid-j7pv25f6>Tus notas, tu privacidad</p> </div> </div> </div>  ` })}`;
}, "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/pages/index.astro", void 0);

const $$file = "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
