import { f as createComponent, r as renderTemplate, j as renderComponent, i as createAstro, m as maybeRenderHead, h as addAttribute } from '../../chunks/astro/server_5CbLVaOW.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../../chunks/Layout_8rXFu_4p.mjs';
import { g as getSession, c as createNote } from '../../chunks/auth_D6O6Wu5e.mjs';
/* empty css                                  */
export { renderers } from '../../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$New = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$New;
  const sessionId = Astro2.cookies.get("session")?.value;
  const session = getSession(sessionId);
  if (!session) {
    return Astro2.redirect("/");
  }
  if (Astro2.request.method === "POST") {
    const formData = await Astro2.request.formData();
    const title = formData.get("title");
    const content = formData.get("content");
    const tagsInput = formData.get("tags");
    const isReminder = formData.get("is_reminder") === "on";
    const reminderDate = formData.get("reminder_date");
    const reminderTime = formData.get("reminder_time");
    const isPinned = formData.get("is_pinned") === "on";
    const tags = tagsInput ? JSON.stringify(tagsInput.split(",").map((t) => t.trim()).filter((t) => t)) : null;
    const reminderDateTime = isReminder && reminderDate && reminderTime ? `${reminderDate}T${reminderTime}` : null;
    if (title?.trim()) {
      createNote(session.userId, title.trim(), content?.trim() || "", isReminder, reminderDateTime, tags, isPinned);
      return Astro2.redirect("/notes_views?success=created");
    }
  }
  return renderTemplate(_a || (_a = __template(["", " <script>\n  const toggle = document.getElementById('reminder-toggle');\n  const fields = document.getElementById('reminder-fields');\n  toggle?.addEventListener('change', () => {\n    fields.style.display = toggle.checked ? 'block' : 'none';\n  });\n\n  document.querySelectorAll('.tab').forEach(tab => {\n    tab.addEventListener('click', function() {\n      const mode = this.dataset.tab;\n      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));\n      this.classList.add('active');\n      \n      if (mode === 'write') {\n        document.querySelector('.content-editor').style.display = 'block';\n        document.getElementById('preview').style.display = 'none';\n      } else {\n        const content = document.querySelector('.content-editor').value;\n        document.getElementById('preview').innerHTML = marked.parse(content);\n        document.querySelector('.content-editor').style.display = 'none';\n        document.getElementById('preview').style.display = 'block';\n      }\n    });\n  });\n<\/script>  "])), renderComponent($$result, "BaseLayout", $$Layout, { "title": "Nueva Nota", "data-astro-cid-cjx4eaul": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="page" data-astro-cid-cjx4eaul> <header class="header" data-astro-cid-cjx4eaul> <div class="header-content" data-astro-cid-cjx4eaul> <a href="/notes_views" class="back" data-astro-cid-cjx4eaul> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-cjx4eaul> <path d="m12 19-7-7 7-7" data-astro-cid-cjx4eaul></path><path d="M19 12H5" data-astro-cid-cjx4eaul></path> </svg> </a> <h1 data-astro-cid-cjx4eaul>Nueva Nota</h1> <button type="submit" form="note-form" class="btn-save" data-astro-cid-cjx4eaul>Guardar</button> </div> </header> <main class="main" data-astro-cid-cjx4eaul> <form id="note-form" method="POST" class="form" data-astro-cid-cjx4eaul> <div class="form-group" data-astro-cid-cjx4eaul> <input type="text" name="title" placeholder="Título de la nota" class="title-input" required autofocus data-astro-cid-cjx4eaul> </div> <div class="options" data-astro-cid-cjx4eaul> <label class="option" data-astro-cid-cjx4eaul> <input type="checkbox" name="is_pinned" data-astro-cid-cjx4eaul> <span data-astro-cid-cjx4eaul>📌 Fijar</span> </label> <label class="option" data-astro-cid-cjx4eaul> <input type="checkbox" name="is_reminder" id="reminder-toggle" data-astro-cid-cjx4eaul> <span data-astro-cid-cjx4eaul>🔔 Recordatorio</span> </label> </div> <div id="reminder-fields" class="reminder-fields" style="display: none;" data-astro-cid-cjx4eaul> <div class="datetime" data-astro-cid-cjx4eaul> <input type="date" name="reminder_date"${addAttribute((/* @__PURE__ */ new Date()).toISOString().split("T")[0], "min")} data-astro-cid-cjx4eaul> <input type="time" name="reminder_time" value="09:00" data-astro-cid-cjx4eaul> </div> </div> <div class="form-group" data-astro-cid-cjx4eaul> <input type="text" name="tags" placeholder="Etiquetas (separadas por coma)" class="tags-input" data-astro-cid-cjx4eaul> </div> <div class="editor-wrapper" data-astro-cid-cjx4eaul> <div class="editor-tabs" data-astro-cid-cjx4eaul> <button type="button" class="tab active" data-tab="write" data-astro-cid-cjx4eaul>Escribir</button> <button type="button" class="tab" data-tab="preview" data-astro-cid-cjx4eaul>Vista previa</button> </div> <textarea name="content" placeholder="Contenido de la nota (soporta Markdown)" class="content-editor" rows="10" data-astro-cid-cjx4eaul></textarea> <div class="preview-content" id="preview" style="display: none;" data-astro-cid-cjx4eaul></div> </div> <p class="help" data-astro-cid-cjx4eaul>Markdown: **negrita**, *cursiva*, # título, - lista</p> </form> </main> </div> ` }));
}, "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/pages/notes_views/new.astro", void 0);

const $$file = "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/pages/notes_views/new.astro";
const $$url = "/notes_views/new";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$New,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
