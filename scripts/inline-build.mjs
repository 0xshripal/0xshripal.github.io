import { readFileSync, writeFileSync } from "node:fs";
import { resolve, basename } from "node:path";
const file = resolve("dist/index.html");
let html = readFileSync(file, "utf8");
let count = 0;
html = html.replace(/<script\b[^>]*\btype=["']module["'][^>]*\bsrc=["']([^"']+)["'][^>]*>\s*<\/script>/gi, (_, url) => {
  const js = readFileSync(resolve("dist/assets", basename(url)), "utf8");
  count++;
  return '<script type="module">' + js.replace(/<\/script/gi, m => '<\\/' + m.slice(2)) + '</script>';
});
if (count !== 1) throw new Error("Expected one bundled module, found " + count);
html = html.replace(/<link\b[^>]*\brel=["']stylesheet["'][^>]*\bhref=["']([^"']*\/assets\/[^"']+\.css)["'][^>]*>/gi, (_, url) => {
  const css = readFileSync(resolve("dist/assets", basename(url)), "utf8");
  return '<style>' + css.replace(/<\/style/gi, '<\\/style') + '</style>';
});
writeFileSync(file, html);
console.log("Inlined application bundle into deployed HTML; no separate JS fetch needed.");
