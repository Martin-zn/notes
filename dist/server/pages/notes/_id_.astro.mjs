import { f as createComponent, j as renderComponent, r as renderTemplate, i as createAstro, m as maybeRenderHead, h as addAttribute } from '../../chunks/astro/server_CUVSL_N1.mjs';
import 'kleur/colors';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_CR4t-do1.mjs';
import { g as getSession, b as getNote, u as updateNote } from '../../chunks/auth_D7DMjvyK.mjs';
/* empty css                                   */
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$id = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$id;
  const sessionId = Astro2.cookies.get("session")?.value;
  const session = getSession(sessionId);
  if (!session) {
    return Astro2.redirect("/");
  }
  const noteId = Number(Astro2.params.id);
  const note = getNote(noteId, session.userId);
  if (!note) {
    return Astro2.redirect("/notes");
  }
  if (Astro2.request.method === "POST") {
    const formData = await Astro2.request.formData();
    const title = formData.get("title");
    const content = formData.get("content");
    if (title?.trim()) {
      updateNote(noteId, session.userId, title.trim(), content?.trim() || "");
      return Astro2.redirect("/notes");
    }
  }
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Editar Nota", "data-astro-cid-hhdr4bp3": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="form-page" data-astro-cid-hhdr4bp3> <header class="header" data-astro-cid-hhdr4bp3> <div class="header-content" data-astro-cid-hhdr4bp3> <a href="/notes" class="back-btn" data-astro-cid-hhdr4bp3> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-hhdr4bp3> <path d="m12 19-7-7 7-7" data-astro-cid-hhdr4bp3></path> <path d="M19 12H5" data-astro-cid-hhdr4bp3></path> </svg>
Volver
</a> <div class="logo" data-astro-cid-hhdr4bp3> <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-hhdr4bp3> <path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z" data-astro-cid-hhdr4bp3></path> <path d="M15 3v6h6" data-astro-cid-hhdr4bp3></path> </svg> </div> </div> </header> <main class="main" data-astro-cid-hhdr4bp3> <div class="form-card animate-fadeIn" data-astro-cid-hhdr4bp3> <div class="form-header" data-astro-cid-hhdr4bp3> <div class="icon-wrapper" data-astro-cid-hhdr4bp3> <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-hhdr4bp3> <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" data-astro-cid-hhdr4bp3></path> <path d="m15 5 4 4" data-astro-cid-hhdr4bp3></path> </svg> </div> <h1 data-astro-cid-hhdr4bp3>Editar Nota</h1> <p data-astro-cid-hhdr4bp3>Modifica los detalles de tu nota</p> </div> <form method="POST" class="note-form" data-astro-cid-hhdr4bp3> <div class="form-group" data-astro-cid-hhdr4bp3> <label for="title" data-astro-cid-hhdr4bp3> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-hhdr4bp3> <path d="M4 7V4h16v3" data-astro-cid-hhdr4bp3></path> <path d="M9 20h6" data-astro-cid-hhdr4bp3></path> <path d="M12 4v16" data-astro-cid-hhdr4bp3></path> </svg>
Título
</label> <input type="text" id="title" name="title"${addAttribute(note.title, "value")} placeholder="¿De qué trata esta nota?" required autofocus data-astro-cid-hhdr4bp3> </div> <div class="form-group" data-astro-cid-hhdr4bp3> <label for="content" data-astro-cid-hhdr4bp3> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-hhdr4bp3> <path d="M17 6.1H3" data-astro-cid-hhdr4bp3></path> <path d="M21 12.1H3" data-astro-cid-hhdr4bp3></path> <path d="M15.1 18H3" data-astro-cid-hhdr4bp3></path> </svg>
Contenido
</label> <textarea id="content" name="content" placeholder="Escribe el contenido de tu nota aquí..." rows="10" data-astro-cid-hhdr4bp3>${note.content}</textarea> </div> <div class="form-info" data-astro-cid-hhdr4bp3> <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-hhdr4bp3> <circle cx="12" cy="12" r="10" data-astro-cid-hhdr4bp3></circle> <path d="M12 16v-4" data-astro-cid-hhdr4bp3></path> <path d="M12 8h.01" data-astro-cid-hhdr4bp3></path> </svg>
Creada el ${new Date(note.created_at).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  })} </div> <div class="form-actions" data-astro-cid-hhdr4bp3> <a href="/notes" class="btn btn-secondary" data-astro-cid-hhdr4bp3> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-hhdr4bp3> <path d="M18 6 6 18" data-astro-cid-hhdr4bp3></path> <path d="m6 6 12 12" data-astro-cid-hhdr4bp3></path> </svg>
Cancelar
</a> <button type="submit" class="btn btn-primary" data-astro-cid-hhdr4bp3> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-hhdr4bp3> <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" data-astro-cid-hhdr4bp3></path> <polyline points="17 21 17 13 7 13 7 21" data-astro-cid-hhdr4bp3></polyline> <polyline points="7 3 7 8 15 8" data-astro-cid-hhdr4bp3></polyline> </svg>
Guardar Cambios
</button> </div> </form> </div> </main> </div>  ` })}`;
}, "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/pages/notes/[id].astro", void 0);

const $$file = "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/pages/notes/[id].astro";
const $$url = "/notes/[id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$id,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
