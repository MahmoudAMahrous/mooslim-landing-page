#!/usr/bin/env node
/**
 * Genera QR SVG + PNG ad alta risoluzione per i link utm_source=qr.
 * Solo sviluppo: npm run make-qr
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "assets", "qr");

const SITE_URL = process.env.SITE_URL || "https://mooslim.app";
const CAMPAIGN = "waitlist-prelancio";

const QR_LINKS = [
  { content: "flyer", medium: "flyer" },
  { content: "evento", medium: "evento" },
  { content: "locandina", medium: "locandina" },
];

function buildUrl(medium, content) {
  const u = new URL(SITE_URL);
  u.searchParams.set("utm_source", "qr");
  u.searchParams.set("utm_medium", medium);
  u.searchParams.set("utm_campaign", CAMPAIGN);
  u.searchParams.set("utm_content", content);
  return u.toString();
}

async function main() {
  await mkdir(outDir, { recursive: true });

  for (const item of QR_LINKS) {
    const url = buildUrl(item.medium, item.content);
    const base = `qr-${item.content}`;
    const svgPath = join(outDir, `${base}.svg`);
    const pngPath = join(outDir, `${base}.png`);

    const svg = await QRCode.toString(url, {
      type: "svg",
      errorCorrectionLevel: "H",
      margin: 2,
      color: { dark: "#042C53", light: "#F1EFE8" },
    });
    await writeFile(svgPath, svg, "utf8");

    await QRCode.toFile(pngPath, url, {
      type: "png",
      errorCorrectionLevel: "H",
      margin: 2,
      width: 1024,
      color: { dark: "#042C53", light: "#F1EFE8" },
    });

    console.log(`✓ ${base} → ${url}`);
  }

  console.log(`QR salvati in ${outDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
