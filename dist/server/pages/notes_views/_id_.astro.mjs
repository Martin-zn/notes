import { f as createComponent, j as renderComponent, r as renderTemplate, i as createAstro, m as maybeRenderHead, h as addAttribute, u as unescapeHTML } from '../../chunks/astro/server_5CbLVaOW.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../../chunks/Layout_8rXFu_4p.mjs';
import { g as getSession, b as getNote, u as updateNote } from '../../chunks/auth_D6O6Wu5e.mjs';
import { p as parseTags, r as renderMarkdown } from '../../chunks/utils_5R0JWsdf.mjs';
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
    return Astro2.redirect("/notes_views");
  }
  if (Astro2.request.method === "POST") {
    const formData = await Astro2.request.formData();
    const title = formData.get("title");
    const content = formData.get("content");
    formData.get("tags");
    formData.get("is_reminder") === "on";
    formData.get("reminder_date");
    formData.get("reminder_time");
    formData.get("is_pinned") === "on";
    if (title?.trim()) {
      updateNote(noteId, session.userId, title.trim(), content?.trim() || "");
      return Astro2.redirect("/notes_views?success=updated");
    }
  }
  const tags = parseTags(note.tags);
  const contentHtml = renderMarkdown(note.content || "");
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$Layout, { "title": note.title, "data-astro-cid-xcglspt5": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="page" data-astro-cid-xcglspt5> <header class="header" data-astro-cid-xcglspt5> <div class="header-content" data-astro-cid-xcglspt5> <a href="/notes_views" class="back" data-astro-cid-xcglspt5> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-xcglspt5> <path d="m12 19-7-7 7-7" data-astro-cid-xcglspt5></path><path d="M19 12H5" data-astro-cid-xcglspt5></path> </svg> </a> <div class="header-info" data-astro-cid-xcglspt5> <h1 data-astro-cid-xcglspt5>${note.title}</h1> <p class="date" data-astro-cid-xcglspt5>Creada ${new Date(note.created_at).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}</p> </div> <a${addAttribute(`/notes/${note.id}/edit`, "href")} class="btn-edit" data-astro-cid-xcglspt5> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-xcglspt5> <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" data-astro-cid-xcglspt5></path> </svg> </a> </div> </header> <main class="main" data-astro-cid-xcglspt5> <article class="note-view" data-astro-cid-xcglspt5> ${note.is_pinned === 1 && renderTemplate`<span class="pinned-badge" data-astro-cid-xcglspt5>📌 Fijada</span>`} ${note.is_reminder === 1 && note.reminder_date && renderTemplate`<div class="reminder-badge" data-astro-cid-xcglspt5> <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-xcglspt5> <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" data-astro-cid-xcglspt5></path><path d="M13.73 21a2 2 0 0 1-3.46 0" data-astro-cid-xcglspt5></path> </svg>
Recordatorio: ${new Date(note.reminder_date).toLocaleDateString("es-ES", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} </div>`} ${tags.length > 0 && renderTemplate`<div class="tags" data-astro-cid-xcglspt5> ${tags.map((tag) => renderTemplate`<span class="tag" data-astro-cid-xcglspt5>${tag}</span>`)} </div>`} <div class="content" data-astro-cid-xcglspt5>${unescapeHTML(contentHtml)}</div> <div class="actions" data-astro-cid-xcglspt5> <a${addAttribute(`/notes/${note.id}/edit`, "href")} class="btn-primary" data-astro-cid-xcglspt5>Editar</a> <form method="POST" action="/notes" data-astro-cid-xcglspt5> <input type="hidden" name="action" value="delete" data-astro-cid-xcglspt5> <input type="hidden" name="noteId"${addAttribute(note.id, "value")} data-astro-cid-xcglspt5> <button type="submit" class="btn-delete" onclick="return confirm('¿Eliminar nota?')" data-astro-cid-xcglspt5>Eliminar</button> </form> </div> </article> </main> </div> ` })} `;
}, "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/pages/notes_views/[id].astro", void 0);

const $$file = "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/pages/notes_views/[id].astro";
const $$url = "/notes_views/[id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$id,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
