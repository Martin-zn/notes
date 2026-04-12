import { f as createComponent, r as renderTemplate, k as renderSlot, l as renderHead, h as addAttribute, i as createAstro } from './astro/server_5CbLVaOW.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                         */

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const { title, description = "Gestiona tus notas personales de forma segura", centered = false, currentPath = "" } = Astro2.props;
  return renderTemplate(_a || (_a = __template(['<html lang="es" data-theme="system" data-astro-cid-sckkx6r4> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"><meta name="description"', '><meta name="theme-color" content="#6366f1"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="NotasApp"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="apple-touch-icon" href="/icon-192.png"><title>', ' - NotasApp</title><link rel="manifest" href="/manifest.json"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">', "</head> <body data-astro-cid-sckkx6r4> ", " <script>\n  (function() {\n    const savedTheme = localStorage.getItem('theme') || 'system';\n    const html = document.documentElement;\n    \n    function applyTheme(theme) {\n      if (theme === 'system') {\n        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;\n        html.setAttribute('data-theme', prefersDark ? 'dark' : 'light');\n      } else {\n        html.setAttribute('data-theme', theme);\n      }\n    }\n    \n    applyTheme(savedTheme);\n    \n    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {\n      if (localStorage.getItem('theme') === 'system') {\n        applyTheme('system');\n      }\n    });\n\n    window.setTheme = function(theme) {\n      localStorage.setItem('theme', theme);\n      applyTheme(theme);\n    };\n\n    window.getTheme = function() {\n      return localStorage.getItem('theme') || 'system';\n    };\n  })();\n<\/script> </body></html>"])), addAttribute(description, "content"), title, renderHead(), centered ? renderTemplate`<main class="centered-container" data-astro-cid-sckkx6r4> ${renderSlot($$result, $$slots["default"])} </main>` : renderTemplate`<div class="app-container" data-astro-cid-sckkx6r4> ${renderSlot($$result, $$slots["default"])} ${currentPath && renderTemplate`${renderSlot($$result, $$slots["bottom-nav"], renderTemplate` <nav class="bottom-nav-placeholder" data-astro-cid-sckkx6r4></nav> `)}`} </div>`);
}, "/Volumes/OsvaldoSD/Martin/Duoc/QA/src/layouts/Layout.astro", void 0);

export { $$Layout as $ };
