// HomeLedger hand-in (Node 22, standard library only).
//
// The site lives in app/ beside this file: plain static files a browser opens
// at app/index.html, with nothing loaded over the network. This program hands
// it in: it copies app/ and screenshots/ into the output directory the grader
// provides and writes the dossier.json the judge reads, using the vendored
// make.fun library. The library file itself is the kit's copy, unchanged —
// the scorer rebuilds the dossier with its own copy and compares byte for
// byte, so this program must not edit it or the dossier.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The output directory is never removed, only filled: the grader can run this
// program with a root-owned output directory inside a sticky parent, where
// deleting the directory itself fails. Contents are replaced file by file.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps from the competition's gate (RULES.txt): the dossier text, the
// screenshots, and the size and file count of app/ must all fit.
const DOSSIER_TEXT_MAX_BYTES = 163840;
const SCREENSHOTS_MAX = 4;
const SCREENSHOT_MAX_BYTES = 262144;
const APP_MAX_FILES = 993;
const APP_MAX_BYTES = 16777216;

function emptyDirContents(dir) {
  // Clear what an earlier run left, without touching the directory itself.
  if (!existsSync(dir)) return;
  for (const name of ["app", "screenshots", "dossier.json"]) {
    const target = join(dir, name);
    if (existsSync(target)) rmSync(target, { recursive: true, force: true });
  }
}

mkdirSync(outputDir, { recursive: true });
emptyDirContents(outputDir);
cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), join(outputDir, "screenshots"), {
    recursive: true,
  });
}

writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, {
    text_max_bytes: DOSSIER_TEXT_MAX_BYTES,
    screenshots: { max: SCREENSHOTS_MAX, max_bytes: SCREENSHOT_MAX_BYTES },
    app_max_files: APP_MAX_FILES,
    app_max_bytes: APP_MAX_BYTES,
  }),
);
