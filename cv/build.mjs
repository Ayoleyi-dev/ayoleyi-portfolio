// Renders each CV in this folder to a PDF in ../public using headless Edge or Chrome.
// Usage: node cv/build.mjs        (set BROWSER=/path/to/chrome to override)
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, '..', 'public');

const cvs = {
  'data-analytics.html': 'Ayoleyi_Data_Analytics_CV.pdf',
  'comprehensive.html': 'Ayoleyi_Comprehensive_CV.pdf',
  'bioinformatics.html': 'Ayoleyi_Bioinformatics_CADD_CV.pdf',
  'web-development.html': 'Ayoleyi_Web_Development_CV.pdf',
};

const candidates = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) throw new Error('No Edge/Chrome found. Set BROWSER to its path.');

const only = process.argv.slice(2);
for (const [src, pdf] of Object.entries(cvs)) {
  if (only.length && !only.includes(src)) continue;
  execFileSync(browser, [
    '--headless',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--print-to-pdf=${join(out, pdf)}`,
    pathToFileURL(join(here, src)).href,
  ], { stdio: 'ignore' });
  console.log(`${src} -> public/${pdf}`);
}
