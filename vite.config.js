import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { DOMAIN, SEO } from "./src/data/seo.js";

/* GitHub Pages answers "404 not found" for any address without a file, which
   keeps those pages out of Google. This writes a real file for every page in
   src/data/seo.js, with its own title and description, plus the sitemap. */
function pagesForSearch() {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  let out;
  return {
    name: "pages-for-search",
    apply: "build",
    configResolved(config) {
      out = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const shell = readFileSync(resolve(out, "index.html"), "utf8");
      const write = (file, text) => {
        mkdirSync(dirname(resolve(out, file)), { recursive: true });
        writeFileSync(resolve(out, file), text);
      };

      for (const [path, [title, description]] of Object.entries(SEO)) {
        const swap = (html, pattern, value) => {
          if (!pattern.test(html)) throw new Error(`index.html is missing ${pattern}`);
          return html.replace(pattern, (_, before, after) => before + esc(value) + after);
        };
        let html = shell;
        html = swap(html, /(<title>)[^<]*(<\/title>)/, title);
        html = swap(html, /(<meta name="description" content=")[^"]*(")/, description);
        html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, title);
        html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, description);
        html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, DOMAIN + path);
        html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, DOMAIN + path);

        if (path === "/") write("index.html", html);
        else write(`${path.slice(1)}.html`, html);
        // /blogs is also a folder, so cover both ways a host may look it up.
        if (path === "/blogs") write("blogs/index.html", html);
      }

      const urls = Object.keys(SEO).map((p) => `    <url><loc>${DOMAIN}${p}</loc></url>`).join("\n");
      write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
    },
  };
}

export default defineConfig({
  plugins: [react(), pagesForSearch()],
  base: "/",   // correct for custom domain
});
