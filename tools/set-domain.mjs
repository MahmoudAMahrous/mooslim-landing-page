#!/usr/bin/env node
/**
 * Sostituisce SITE_URL e gli URL assoluti https://mooslim.app in tutto il progetto.
 * Uso: npm run set-domain -- https://nuovo-dominio.it
 */
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const NEXT = (process.argv[2] || "").replace(/\/$/, "");
const PREV = "https://mooslim.app";

if (!NEXT || !/^https:\/\//i.test(NEXT)) {
  console.error("Uso: node tools/set-domain.mjs https://tuo-dominio.it");
  process.exit(1);
}

const FILES = [
  "js/config.js",
  "index.html",
  "privacy.html",
  "robots.txt",
  "sitemap.xml",
  "site.webmanifest",
  "docs/utm-links.md",
  "emails/confirm-user.html",
  "emails/confirm-provider.html",
  "emails/confirm-user.txt",
  "emails/confirm-provider.txt",
  "emails/README.md",
  "README.md",
  "tools/og/template.html",
];

async function patch(rel) {
  const path = join(root, rel);
  let text;
  try {
    text = await readFile(path, "utf8");
  } catch {
    console.warn(`skip (mancante): ${rel}`);
    return;
  }

  let next = text.split(PREV).join(NEXT);

  if (rel === "js/config.js") {
    next = next.replace(/SITE_URL:\s*["'][^"']*["']/, `SITE_URL: "${NEXT}"`);
  }

  if (next !== text) {
    await writeFile(path, next, "utf8");
    console.log(`✓ ${rel}`);
  } else {
    console.log(`· ${rel} (nessuna modifica)`);
  }
}

for (const f of FILES) {
  await patch(f);
}
console.log(`Dominio aggiornato: ${PREV} → ${NEXT}`);
