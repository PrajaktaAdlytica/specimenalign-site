import { readFile, readdir, writeFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
import { transformWithEsbuild } from "vite";

const output = process.argv[2];
if (!output) throw new Error("Pass an output HTML file after building the site.");

const root = resolve("dist/client");
const document = await readFile(resolve(root, "index.html"), "utf8");
const scriptTag = document.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/);
const styleTag = document.match(/<link rel="stylesheet" crossorigin href="([^"]+)">/);
if (!scriptTag || !styleTag) throw new Error("The production scripts or stylesheet were not found.");

const js = await readFile(root + scriptTag[1], "utf8");
const css = await readFile(root + styleTag[1], "utf8");
const { code } = await transformWithEsbuild(js, "offline.js", { format: "iife", target: "safari15" });
let html = document
  .replace(scriptTag[0], () => "<script>" + code.replace(/<\/script/gi, "<\\/script") + "</script>")
  .replace(/\s*<link rel="preload"[^>]*>/g, "")
  .replace(styleTag[0], () => "<style>" + css + "</style>");

const mimeTypes = {
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};
for (const dir of ["fonts", "images"]) {
  for (const file of await readdir(resolve(root, dir))) {
    const mime = mimeTypes[extname(file)];
    if (!mime) continue;
    const bytes = await readFile(resolve(root, dir, file));
    html = html.replaceAll("/" + dir + "/" + file, "data:" + mime + ";base64," + bytes.toString("base64"));
  }
}

if (/\/(fonts|images|assets)\//.test(html)) {
  throw new Error("The offline file still contains a production asset reference.");
}

await writeFile(resolve(output), html);
