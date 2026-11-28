// Hearth & Ledger — entry program (Node 22, standard library only).
// Copies app/ and screenshots/ into the output directory and writes
// dossier.json with buildDossier from vendor/makefun-frontend.ts.
// It never writes into the repository and needs no network.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const appDir = join(repoDir, "app");
const shotsDir = join(repoDir, "screenshots");
if (!existsSync(join(appDir, "index.html"))) {
  console.error(`app/index.html not found next to main.ts: ${appDir}`);
  process.exit(1);
}
if (!existsSync(shotsDir)) {
  console.error(`screenshots/ not found next to main.ts: ${shotsDir}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
rmSync(join(outDir, "app"), { recursive: true, force: true });
rmSync(join(outDir, "screenshots"), { recursive: true, force: true });
cpSync(appDir, join(outDir, "app"), { recursive: true });
cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log(`wrote ${outDir} (dossier.json ${dossier.length} bytes)`);
