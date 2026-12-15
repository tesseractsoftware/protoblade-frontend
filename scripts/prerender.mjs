// Runs after `vite build` and the SSR build: renders "/" into dist/index.html.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const indexPath = `${root}dist/index.html`;
const ssrDir = `${root}dist-ssr`;

const { render, faqSchema } = await import(
  pathToFileURL(`${ssrDir}/entry-server.js`).href
);

let html = await readFile(indexPath, "utf8");
if (!html.includes("<!--app-html-->")) {
  throw new Error("prerender: <!--app-html--> placeholder missing from index.html");
}

html = html.replace("<!--app-html-->", () => render("/"));
html = html.replace(
  "<!--faq-schema-->",
  () =>
    `<script type="application/ld+json">${JSON.stringify(faqSchema()).replace(/</g, "\\u003c")}</script>`,
);

await writeFile(indexPath, html);
await rm(ssrDir, { recursive: true, force: true });
console.log("prerender: wrote landing page HTML into dist/index.html");
