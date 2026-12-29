import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const assets = join(root, "assets");

if (!existsSync(join(dist, "index.html"))) {
  throw new Error("dist/index.html is missing; run vite build first");
}

if (existsSync(assets)) rmSync(assets, { recursive: true, force: true });
mkdirSync(assets, { recursive: true });

cpSync(join(dist, "index.html"), join(root, "index.html"));
if (existsSync(join(dist, "assets"))) {
  for (const name of readdirSync(join(dist, "assets"))) {
    cpSync(join(dist, "assets", name), join(assets, name));
  }
}
for (const name of ["favicon.svg", "manifest.webmanifest", ".nojekyll"]) {
  const from = join(dist, name);
  if (existsSync(from)) cpSync(from, join(root, name));
}
