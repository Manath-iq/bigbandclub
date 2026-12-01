import { readFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { render, routes } from "../.prerender/entry-server.js";

const template = await readFile("dist/index.html", "utf8");
const origin = "https://manath-iq.github.io/bigbandclub";
const escape = (text) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

for (const route of routes) {
  const page = render(route);
  const canonical = `${origin}${route}`;
  const head = `<title>${escape(page.title)}</title>
    <meta name="description" content="${escape(page.description)}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:title" content="${escape(page.title)}" />
    <meta property="og:description" content="${escape(page.description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="ru_RU" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${origin}/images/original/club.webp" />
    ${route === "/404.html" ? '<meta name="robots" content="noindex" />' : ""}`;
  const file = route.endsWith(".html")
    ? route.slice(1)
    : join(route.slice(1), "index.html");
  const destination = join("dist", file);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(
    destination,
    template
      .replace("<!--page-head-->", head)
      .replace("<!--app-html-->", page.html),
  );
}

const sitemap = routes
  .filter((route) => route !== "/404.html")
  .map((route) => `<url><loc>${origin}${route}</loc></url>`)
  .join("");
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemap}</urlset>`,
);
console.log(`Prerendered ${routes.length} React pages.`);
