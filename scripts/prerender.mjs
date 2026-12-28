// Runs after `vite build`. Writes the finished page into dist/index.html, so visitors see it
// before the script arrives, and still see it if the script never does.
import fs from 'node:fs';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const file = new URL('../dist/index.html', import.meta.url);
const empty = '<div id="root"></div>';
const html = fs.readFileSync(file, 'utf8');
if (!html.includes(empty)) throw new Error('dist/index.html has no empty #root to fill');

const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const page = renderToString(createElement(App));
  if (!page.includes('<h1')) throw new Error('The page came out without its headline');
  fs.writeFileSync(file, html.replace(empty, () => `<div id="root">${page}</div>`));
  console.log(`Wrote the page into dist/index.html (${Math.round(page.length / 1024)} KB)`);
} finally {
  await vite.close();
}
