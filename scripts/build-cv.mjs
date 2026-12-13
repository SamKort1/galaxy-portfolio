// Prints the /cv route to public/cv.pdf with headless Chrome.
//
//   npm run dev          (in another terminal)
//   npm run cv
//
// CV_URL overrides the address, CHROME_PATH the browser binary.

import { spawnSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

const url = process.env.CV_URL ?? "http://localhost:3000/cv";
const out = resolve("public/cv.pdf");

const candidates = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const chrome = candidates.find((path) => existsSync(path));
if (!chrome) {
  console.error("No Chrome found. Set CHROME_PATH to a Chrome or Chromium binary.");
  process.exit(1);
}

const result = spawnSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=10000",
    `--print-to-pdf=${out}`,
    url,
  ],
  { stdio: "inherit" },
);

if (result.status !== 0 || !existsSync(out)) {
  console.error(`Printing ${url} failed. Is the site running there?`);
  process.exit(result.status ?? 1);
}

console.log(`Wrote ${out} (${Math.round(statSync(out).size / 1024)} kB) from ${url}`);
