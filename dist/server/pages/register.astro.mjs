import { f as createComponent, j as renderComponent, r as renderTemplate, i as createAstro, m as maybeRenderHead } from '../chunks/astro/server_CUVSL_N1.mjs';
import 'kleur/colors';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_CR4t-do1.mjs';
/* empty css                                    */
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Register = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Register;
  const error = Astro2.url.searchParams.get("error");
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Crear Cuenta", "centered": true, "data-astro-cid-qraosrxq": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="auth-container animate-fadeIn" data-astro-cid-qraosrxq> <div class="auth-card" data-astro-cid-qraosrxq> <div class="auth-header" data-astro-cid-qraosrxq> <div class="logo" data-astro-cid-qraosrxq> <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-qraosrxq> <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" data-astro-cid-qraosrxq></path> <circle cx="9" cy="7" r="4" data-astro-cid-qraosrxq></circle> <line x1="19" x2="19" y1="8" y2="14" data-astro-cid-qraosrxq></line> <line x1="22" x2="16" y1="11" y2="11" data-astro-cid-qraosrxq></line> </svg> </div> <h1 data-astro-cid-qraosrxq>Crea tu Cuenta</h1> <p data-astro-cid-qraosrxq>Únete y empieza a gestionar tus notas</p> </div> ${error === "1" && renderTemplate`<div class="alert alert-error" data-astro-cid-qraosrxq> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-qraosrxq> <circle cx="12" cy="12" r="10" data-astro-cid-qraosrxq></circle> <line x1="12" x2="12" y1="8" y2="12" data-astro-cid-qraosrxq></line> <line x1="12" x2="12.01" y1="16" y2="16" data-astro-cid-qraosrxq></line> </svg>
El usuario ya existe. Intenta con otro correo.
</div>`} ${error === "2" && renderTemplate`<div class="alert alert-error" data-astro-cid-qraosrxq> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-qraosrxq> <circle cx="12" cy="12" r="10" data-astro-cid-qraosrxq></circle> <line x1="12" x2="12" y1="8" y2="12" data-astro-cid-qraosrxq></line> <line x1="12" x2="12.01" y1="16" y2="16" data-astro-cid-qraosrxq></line> </svg>
El usuario y contraseña deben tener al menos 3 caracteres.
</div>`} <form method="POST" action="/api/register" class="auth-form" data-astro-cid-qraosrxq> <div class="form-group" data-astro-cid-qraosrxq> <label for="username" data-astro-cid-qraosrxq> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-qraosrxq> <rect width="20" height="16" x="2" y="4" rx="2" data-astro-cid-qraosrxq></rect> <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" data-astro-cid-qraosrxq></path> </svg>
Correo electrónico
</label> <input type="email" id="username" name="username" placeholder="tu@email.com" required autocomplete="email" data-astro-cid-qraosrxq> </div> <div class="form-group" data-astro-cid-qraosrxq> <label for="password" data-astro-cid-qraosrxq> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-qraosrxq> <rect width="18" height="11" x="3" y="11" rx="2" ry="2" data-astro-cid-qraosrxq></rect> <path d="M7 11V7a5 5 0 0 1 10 0v4" data-astro-cid-qraosrxq></path> </svg>
Contraseña
</label> <input type="password" id="password" name="password" placeholder="Mínimo 3 caracteres" required autocomplete="new-password" minlength="3" data-astro-cid-qraosrxq> </div> <button type="submit" class="btn-primary" data-astro-cid-qraosrxq> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-qraosrxq> <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" data-astro-cid-qraosrxq></path> <circle cx="9" cy="7" r="4" data-astro-cid-qraosrxq></circle> <line x1="19" x2="19" y1="8" y2="14" data-astro-cid-qraosrxq></line> <line x1="22" x2="16" y1="11" y2="11" data-astro-cid-qraosrxq></line> </svg>
Crear Cuenta
</button> </form> <div class="auth-footer" data-astro-cid-qraosrxq> <p data-astro-cid-qraosrxq>¿Ya tienes cuenta?</p> <a href="/" class="btn-secondary" data-astro-cid-qraosrxq> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-qraosrxq> <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" data-astro-cid-qraosrxq></path> <polyline points="10 17 15 12 10 7" data-astro-cid-qraosrxq></polyline> <line x1="15" x2="3" y1="12" y2="12" data-astro-cid-qraosrxq></line> </svg>
Iniciar Sesión
</a> </div> </div> <div class="auth-decoration" data-astro-cid-qraosrxq> <div class="decoration-card" data-astro-cid-qraosrxq> <div class="dec-icon" data-astro-cid-qraosrxq>🚀</div> <h3 data-astro-cid-qraosrxq>¡Únete Hoy!</h3> <p data-astro-cid-qraosrxq>Crea notas, organízalas y mantén tu vida en orden</p> </div> </div> </div>  ` })}`;
}, "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/pages/register.astro", void 0);

const $$file = "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/pages/register.astro";
const $$url = "/register";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Register,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
