#!/usr/bin/env node
/**
 * Screenshot 1200×630 di tools/og/template.html → assets/og-image.png
 * Solo sviluppo: npm run make-og
 */
import { mkdir, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "../..");
const template = join(__dirname, "template.html");
const outPng = join(root, "assets", "og-image.png");
const outJpg = join(root, "assets", "og-image.jpg");

async function main() {
  await mkdir(join(root, "assets"), { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.goto(pathToFileURL(template).href, { waitUntil: "networkidle" });
  await page.waitForTimeout(200);
  await page.screenshot({ path: outPng, type: "png", clip: { x: 0, y: 0, width: 1200, height: 630 } });
  await page.screenshot({
    path: outJpg,
    type: "jpeg",
    quality: 82,
    clip: { x: 0, y: 0, width: 1200, height: 630 },
  });
  await browser.close();

  const png = await stat(outPng);
  const jpg = await stat(outJpg);
  console.log(`✓ ${outPng} (${Math.round(png.size / 1024)} KB)`);
  console.log(`✓ ${outJpg} (${Math.round(jpg.size / 1024)} KB)`);
  if (png.size > 300 * 1024) {
    console.warn("Attenzione: og-image.png > 300 KB — preferisci og-image.jpg nei meta se serve.");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
