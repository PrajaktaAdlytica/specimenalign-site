import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { productPath, products } from "../src/content.js";

const output = new URL("../dist/client/", import.meta.url);
const index = await readFile(new URL("index.html", output), "utf8");
const routes = products.map((product) => [productPath(product), product.name, product.detail]);
routes.push(["/sign-in", "Sign in", "Access a hospital SpecimenAlign workspace or explore the fictional handoff."]);

const escapeHtml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");

await Promise.all(routes.map(async ([path, title, description]) => {
  const folder = new URL(path.slice(1) + "/", output);
  const html = index.replace(/<title>.*?<\/title>/, "<title>" + escapeHtml(title) + " — SpecimenAlign</title>")
    .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/,
      '<meta name="description" content="' + escapeHtml(description) + '" />');
  await mkdir(fileURLToPath(folder), { recursive: true });
  await writeFile(new URL("index.html", folder), html);
}));
