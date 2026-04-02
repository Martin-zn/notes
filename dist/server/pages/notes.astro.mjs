import { f as createComponent, j as renderComponent, r as renderTemplate, i as createAstro, m as maybeRenderHead, h as addAttribute } from '../chunks/astro/server_CUVSL_N1.mjs';
import 'kleur/colors';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_CR4t-do1.mjs';
import { g as getSession, d as getNotes, e as deleteNote } from '../chunks/auth_D7DMjvyK.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const sessionId = Astro2.cookies.get("session")?.value;
  const session = getSession(sessionId);
  if (!session) {
    return Astro2.redirect("/");
  }
  const notes = getNotes(session.userId);
  if (Astro2.request.method === "POST") {
    const formData = await Astro2.request.formData();
    const action = formData.get("action");
    if (action === "delete") {
      const noteId = Number(formData.get("noteId"));
      deleteNote(noteId, session.userId);
      return Astro2.redirect("/notes");
    }
  }
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Mis Notas", "data-astro-cid-mejek24l": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="dashboard" data-astro-cid-mejek24l> <header class="header" data-astro-cid-mejek24l> <div class="header-content" data-astro-cid-mejek24l> <div class="logo-section" data-astro-cid-mejek24l> <div class="logo" data-astro-cid-mejek24l> <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-mejek24l> <path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z" data-astro-cid-mejek24l></path> <path d="M15 3v6h6" data-astro-cid-mejek24l></path> </svg> </div> <div data-astro-cid-mejek24l> <h1 data-astro-cid-mejek24l>Mis Notas</h1> <p class="greeting" data-astro-cid-mejek24l>Hola, <strong data-astro-cid-mejek24l>${session.username}</strong></p> </div> </div> <div class="header-actions" data-astro-cid-mejek24l> <a href="/notes/new" class="btn btn-primary" data-astro-cid-mejek24l> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-mejek24l> <line x1="12" x2="12" y1="5" y2="19" data-astro-cid-mejek24l></line> <line x1="5" x2="19" y1="12" y2="12" data-astro-cid-mejek24l></line> </svg>
Nueva Nota
</a> <form method="POST" action="/api/logout" data-astro-cid-mejek24l> <button type="submit" class="btn btn-logout" data-astro-cid-mejek24l> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-mejek24l> <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" data-astro-cid-mejek24l></path> <polyline points="16 17 21 12 16 7" data-astro-cid-mejek24l></polyline> <line x1="21" x2="9" y1="12" y2="12" data-astro-cid-mejek24l></line> </svg>
Cerrar Sesión
</button> </form> </div> </div> </header> <main class="main" data-astro-cid-mejek24l> ${notes.length === 0 ? renderTemplate`<div class="empty-state animate-fadeIn" data-astro-cid-mejek24l> <div class="empty-icon" data-astro-cid-mejek24l>📝</div> <h2 data-astro-cid-mejek24l>¡Aún no tienes notas!</h2> <p data-astro-cid-mejek24l>Crea tu primera nota para empezar a organizar tus ideas.</p> <a href="/notes/new" class="btn btn-primary btn-large" data-astro-cid-mejek24l> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-mejek24l> <line x1="12" x2="12" y1="5" y2="19" data-astro-cid-mejek24l></line> <line x1="5" x2="19" y1="12" y2="12" data-astro-cid-mejek24l></line> </svg>
Crear mi primera nota
</a> </div>` : renderTemplate`<div class="notes-header" data-astro-cid-mejek24l> <div class="notes-count" data-astro-cid-mejek24l> <span class="count-badge" data-astro-cid-mejek24l>${notes.length}</span> ${notes.length === 1 ? "nota" : "notas"} guardadas
</div> </div>`} <div class="notes-grid" data-astro-cid-mejek24l> ${notes.map((note, index) => renderTemplate`<div class="note-card animate-fadeIn"${addAttribute(`animation-delay: ${index * 50}ms`, "style")} data-astro-cid-mejek24l> <div class="note-header" data-astro-cid-mejek24l> <h3 class="note-title" data-astro-cid-mejek24l>${note.title}</h3> <span class="note-date" data-astro-cid-mejek24l> ${new Date(note.created_at).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric"
  })} </span> </div> <p class="note-content" data-astro-cid-mejek24l> ${note.content?.substring(0, 150)} ${(note.content?.length || 0) > 150 ? "..." : ""} ${!note.content && renderTemplate`<span class="no-content" data-astro-cid-mejek24l>Sin contenido</span>`} </p> <div class="note-actions" data-astro-cid-mejek24l> <a${addAttribute(`/notes/${note.id}`, "href")} class="btn-icon btn-edit" title="Editar" data-astro-cid-mejek24l> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-mejek24l> <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" data-astro-cid-mejek24l></path> <path d="m15 5 4 4" data-astro-cid-mejek24l></path> </svg> </a> <form method="POST" class="delete-form" data-astro-cid-mejek24l> <input type="hidden" name="action" value="delete" data-astro-cid-mejek24l> <input type="hidden" name="noteId"${addAttribute(note.id, "value")} data-astro-cid-mejek24l> <button type="submit" class="btn-icon btn-delete" title="Eliminar" onclick="return confirm('¿Eliminar esta nota?')" data-astro-cid-mejek24l> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-mejek24l> <path d="M3 6h18" data-astro-cid-mejek24l></path> <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" data-astro-cid-mejek24l></path> <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" data-astro-cid-mejek24l></path> <line x1="10" x2="10" y1="11" y2="17" data-astro-cid-mejek24l></line> <line x1="14" x2="14" y1="11" y2="17" data-astro-cid-mejek24l></line> </svg> </button> </form> </div> </div>`)} </div> </main> </div>  ` })}`;
}, "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/pages/notes/index.astro", void 0);

const $$file = "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/pages/notes/index.astro";
const $$url = "/notes";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
