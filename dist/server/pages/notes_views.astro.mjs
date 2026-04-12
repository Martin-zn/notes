import { f as createComponent, j as renderComponent, r as renderTemplate, i as createAstro, m as maybeRenderHead, h as addAttribute } from '../chunks/astro/server_5CbLVaOW.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_8rXFu_4p.mjs';
import { g as getSession, d as getNotes, e as deleteNote } from '../chunks/auth_D6O6Wu5e.mjs';
import { p as parseTags, g as getPreview } from '../chunks/utils_5R0JWsdf.mjs';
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
  const searchQuery = Astro2.url.searchParams.get("q") || "";
  const notes = searchQuery ? getNotes(session.userId).filter(
    (n) => n.title.toLowerCase().includes(searchQuery.toLowerCase()) || n.content && n.content.toLowerCase().includes(searchQuery.toLowerCase())
  ) : getNotes(session.userId);
  const success = Astro2.url.searchParams.get("success");
  if (Astro2.request.method === "POST") {
    const formData = await Astro2.request.formData();
    const action = formData.get("action");
    if (action === "delete") {
      const noteId = Number(formData.get("noteId"));
      deleteNote(noteId, session.userId);
      return Astro2.redirect("/notes_views?success=deleted");
    }
  }
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$Layout, { "title": "Mis Notas", "data-astro-cid-nasj32jx": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="page" data-astro-cid-nasj32jx> <header class="header" data-astro-cid-nasj32jx> <div class="header-content" data-astro-cid-nasj32jx> <div class="logo-section" data-astro-cid-nasj32jx> <div class="logo" data-astro-cid-nasj32jx> <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-nasj32jx> <path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z" data-astro-cid-nasj32jx></path> <path d="M15 3v6h6" data-astro-cid-nasj32jx></path> </svg> </div> <div data-astro-cid-nasj32jx> <h1 data-astro-cid-nasj32jx>Mis Notas</h1> <p class="greeting" data-astro-cid-nasj32jx>Hola, <strong data-astro-cid-nasj32jx>${session.username}</strong></p> </div> </div> <div class="header-actions" data-astro-cid-nasj32jx> <a href="/notes_views/new" class="btn-add" data-astro-cid-nasj32jx> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-nasj32jx> <line x1="12" x2="12" y1="5" y2="19" data-astro-cid-nasj32jx></line><line x1="5" x2="19" y1="12" y2="12" data-astro-cid-nasj32jx></line> </svg> </a> <form method="POST" action="/api/logout" data-astro-cid-nasj32jx> <button type="submit" class="btn-logout" data-astro-cid-nasj32jx> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-nasj32jx> <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" data-astro-cid-nasj32jx></path><polyline points="16 17 21 12 16 7" data-astro-cid-nasj32jx></polyline><line x1="21" x2="9" y1="12" y2="12" data-astro-cid-nasj32jx></line> </svg> </button> </form> </div> </div> </header> <main class="main" data-astro-cid-nasj32jx> ${success === "created" && renderTemplate`<div class="alert success" data-astro-cid-nasj32jx>Nota creada exitosamente</div>`} ${success === "deleted" && renderTemplate`<div class="alert success" data-astro-cid-nasj32jx>Nota eliminada exitosamente</div>`} <form method="GET" action="/notes" class="search" data-astro-cid-nasj32jx> <input type="search" name="q" placeholder="Buscar notas..."${addAttribute(searchQuery, "value")} class="search-input" data-astro-cid-nasj32jx> </form> ${notes.length === 0 ? renderTemplate`<div class="empty" data-astro-cid-nasj32jx> <div class="empty-icon" data-astro-cid-nasj32jx>📝</div> <h2 data-astro-cid-nasj32jx>Sin notas aún</h2> <p data-astro-cid-nasj32jx>Crea tu primera nota para empezar</p> <a href="/notes_views/new" class="btn-primary" data-astro-cid-nasj32jx>Crear nota</a> </div>` : renderTemplate`<div class="notes-header" data-astro-cid-nasj32jx> <span class="count" data-astro-cid-nasj32jx>${notes.length} nota${notes.length !== 1 ? "s" : ""}</span> </div>`} ${notes.length > 0 && renderTemplate`<div class="notes-grid" data-astro-cid-nasj32jx> ${notes.map((note) => {
    const tags = parseTags(note.tags);
    return renderTemplate`<article class="note-card" data-astro-cid-nasj32jx> ${note.is_pinned === 1 && renderTemplate`<span class="pinned" data-astro-cid-nasj32jx>📌</span>`} <h3 data-astro-cid-nasj32jx>${note.title}</h3> <p class="preview" data-astro-cid-nasj32jx>${getPreview(note.content)}</p> ${tags.length > 0 && renderTemplate`<div class="tags" data-astro-cid-nasj32jx> ${tags.slice(0, 3).map((tag) => renderTemplate`<span class="tag" data-astro-cid-nasj32jx>${tag}</span>`)} </div>`} <div class="meta" data-astro-cid-nasj32jx> <time data-astro-cid-nasj32jx>${new Date(note.created_at).toLocaleDateString("es-ES", { day: "numeric", month: "short" })}</time> </div> <div class="actions" data-astro-cid-nasj32jx> <a${addAttribute(`/notes/${note.id}`, "href")} class="btn-view" data-astro-cid-nasj32jx>Ver</a> <form method="POST" data-astro-cid-nasj32jx> <input type="hidden" name="action" value="delete" data-astro-cid-nasj32jx> <input type="hidden" name="noteId"${addAttribute(note.id, "value")} data-astro-cid-nasj32jx> <button type="submit" class="btn-delete" data-astro-cid-nasj32jx>Eliminar</button> </form> </div> </article>`;
  })} </div>`} </main> </div> ` })} `;
}, "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/pages/notes_views/index.astro", void 0);

const $$file = "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/pages/notes_views/index.astro";
const $$url = "/notes_views";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
