// Pre-render: schrijft na `vite build` voor elke pagina een eigen HTML-bestand
// met de echte inhoud, titel, description en canonical. Zo ziet Google elke
// pagina als een losse, volledige pagina, ook zonder JavaScript uit te voeren.
// Maakt ook sitemap.xml opnieuw aan uit dezelfde lijst met pagina's.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const SITE_URL = "https://marijnvanveggel.com";

const { render, routes } = await import(
  pathToFileURL(path.join(root, ".ssr-build", "entry-server.js")).href
);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

// React 19 zet <title>, <meta> en <link> uit <Helmet> in de HTML zelf;
// die verplaatsen we naar <head>.
const HEAD_TAG = /<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*rel="canonical"[^>]*>/g;

function page(url) {
  let body = render(url);
  const head = body.match(HEAD_TAG) ?? [];
  body = body.replace(HEAD_TAG, "");

  return template
    .replace(/<title>[\s\S]*?<\/title>/, head.join("\n    "))
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

// Cloudflare Pages serveert "about.html" op "/about" (zonder redirect)
function fileFor(url) {
  if (url === "/") return path.join(dist, "index.html");
  return path.join(dist, `${url.slice(1)}.html`);
}

for (const url of routes) {
  const file = fileFor(url);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(url));
}

// Echte 404-pagina: onbekende adressen krijgen nu status 404 i.p.v. 200
fs.writeFileSync(path.join(dist, "404.html"), page("/404"));

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((url) => `  <url><loc>${SITE_URL}${url}</loc></url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);

fs.rmSync(path.join(root, ".ssr-build"), { recursive: true, force: true });
console.log(`Pre-rendered ${routes.length} pages + 404.html, sitemap.xml updated.`);
