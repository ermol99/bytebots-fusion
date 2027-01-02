import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = join(root, "playgama-public");
const dist = join(root, "dist-playgama");

rmSync(pub, { recursive: true, force: true });
mkdirSync(pub, { recursive: true });
for (const name of ["favicon.svg", "manifest.webmanifest"]) {
  const from = join(root, "public", name);
  if (existsSync(from)) cpSync(from, join(pub, name));
}
cpSync(
  join(root, "node_modules/@playgama/bridge/dist/playgama-bridge.js"),
  join(pub, "playgama-bridge.js"),
);
cpSync(
  join(root, "playgama/playgama-bridge-config.json"),
  join(pub, "playgama-bridge-config.json"),
);
cpSync(join(root, "playgama/sfx"), join(pub, "sfx"), { recursive: true });

const built = spawnSync("npx", ["vite", "build", "--mode", "playgama"], {
  cwd: root,
  stdio: "inherit",
});
if (built.status !== 0) process.exit(built.status ?? 1);

if (existsSync(join(dist, "playgama.html"))) {
  cpSync(join(dist, "playgama.html"), join(dist, "index.html"));
  rmSync(join(dist, "playgama.html"), { force: true });
}
if (!existsSync(join(dist, "index.html"))) {
  throw new Error("Playgama build did not produce index.html");
}

const zip = join(root, "bytebots-playgama.zip");
rmSync(zip, { force: true });
const packed = spawnSync("zip", ["-r", zip, "."], { cwd: dist, stdio: "inherit" });
if (packed.status !== 0) process.exit(packed.status ?? 1);
console.log("Playgama build:", dist);
