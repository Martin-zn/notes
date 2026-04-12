import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_CfMv_gv7.mjs';
import { manifest } from './manifest_CKA0-ptK.mjs';

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/api/login.astro.mjs');
const _page2 = () => import('./pages/api/logout.astro.mjs');
const _page3 = () => import('./pages/api/register.astro.mjs');
const _page4 = () => import('./pages/notes_views/new.astro.mjs');
const _page5 = () => import('./pages/notes_views/_id_.astro.mjs');
const _page6 = () => import('./pages/notes_views.astro.mjs');
const _page7 = () => import('./pages/register.astro.mjs');
const _page8 = () => import('./pages/index.astro.mjs');

const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/node.js", _page0],
    ["src/pages/api/login.ts", _page1],
    ["src/pages/api/logout.ts", _page2],
    ["src/pages/api/register.ts", _page3],
    ["src/pages/notes_views/new.astro", _page4],
    ["src/pages/notes_views/[id].astro", _page5],
    ["src/pages/notes_views/index.astro", _page6],
    ["src/pages/register.astro", _page7],
    ["src/pages/index.astro", _page8]
]);
const serverIslandMap = new Map();
const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "mode": "standalone",
    "client": "file:///Volumes/OsvaldoSD/Martin/Duoc/QA/dist/client/",
    "server": "file:///Volumes/OsvaldoSD/Martin/Duoc/QA/dist/server/",
    "host": false,
    "port": 4321,
    "assets": "_astro"
};
const _exports = createExports(_manifest, _args);
const handler = _exports['handler'];
const startServer = _exports['startServer'];
const options = _exports['options'];
const _start = 'start';
{
	serverEntrypointModule[_start](_manifest, _args);
}

export { handler, options, pageMap, startServer };
