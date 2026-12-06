import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  SITE_URL,
  INDEXABLE_ROUTES,
  PAGE_METADATA,
  getRouteStructuredData,
} from '../src/seo/routeMeta.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteHeadAndBody(templateHtml, route, appHtml) {
  const meta = PAGE_METADATA[route];
  const canonicalUrl = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;
  const schemaData = getRouteStructuredData(route, meta);

  let html = templateHtml;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(meta.title)}</title>`
  );

  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/?>/i,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`
  );

  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/?>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`
  );

  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/?>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`
  );

  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/?>/i,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`
  );

  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/?>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
  );

  if (schemaData) {
    const safeJson = JSON.stringify(schemaData).replace(/</g, '\\u003c');
    const schemaScript = `  <script id="route-schema" type="application/ld+json">${safeJson}</script>\n</head>`;
    html = html.replace(/<\/head>/i, schemaScript);
  }

  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );

  return html;
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const templateHtml = fs.readFileSync(templatePath, 'utf-8');

  const ssrEntryPath = path.join(SSR_DIR, 'entry-server.js');
  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  for (const route of INDEXABLE_ROUTES) {
    const appHtml = await render(route);
    const fullHtml = injectRouteHeadAndBody(templateHtml, route, appHtml);

    if (route === '/') {
      fs.writeFileSync(path.join(DIST_DIR, 'index.html'), fullHtml, 'utf-8');
    } else {
      const slug = route.replace(/^\//, '');
      const cleanFilePath = path.join(DIST_DIR, `${slug}.html`);
      const dirIndexPath = path.join(DIST_DIR, slug, 'index.html');

      fs.mkdirSync(path.dirname(dirIndexPath), { recursive: true });
      fs.writeFileSync(cleanFilePath, fullHtml, 'utf-8');
      fs.writeFileSync(dirIndexPath, fullHtml, 'utf-8');
    }
  }

  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log(`[SSR Prerender] Generated static HTML for ${INDEXABLE_ROUTES.length} routes in ${DIST_DIR}`);
}

main().catch((err) => {
  console.error('[SSR Prerender] Failed:', err);
  process.exit(1);
});
