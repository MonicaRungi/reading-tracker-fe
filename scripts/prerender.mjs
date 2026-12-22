// Dopo `vite build`: scrive un file HTML per pagina con il testo già dentro, così
// privacy e termini si leggono anche senza JavaScript.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { notFoundRoute, render, routes } from "../dist-ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");
const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const { path, title, description } of [...routes, notFoundRoute]) {
  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace("<!--meta-->", () => `<meta name="description" content="${escape(description)}" />`)
    .replace("<!--app-->", () => render(path));
  writeFileSync(`dist/${path === "/" ? "index" : path.slice(1)}.html`, html);
}
rmSync("dist-ssr", { recursive: true });
