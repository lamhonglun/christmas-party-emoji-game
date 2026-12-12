import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const htmlPath = join(dist, 'index.html');

let html = readFileSync(htmlPath, 'utf8');

html = html.replace(/<link rel="modulepreload"[^>]*>\s*/g, '');

html = html.replace(/<link[^>]*rel="stylesheet"[^>]*>/g, (tag) => {
  const href = tag.match(/href="([^"]+)"/)?.[1];
  if (!href || href.startsWith('http')) return tag;
  const css = readFileSync(join(dist, href), 'utf8').replace(/<\/style>/gi, '<\\/style>');
  return `<style>\n${css}\n</style>`;
});

html = html.replace(/<script[^>]*src="([^"]+)"[^>]*><\/script>/g, (tag, src) => {
  if (src.startsWith('http')) return tag;
  const js = readFileSync(join(dist, src), 'utf8').replace(/<\/script>/gi, '<\\/script>');
  const typeMatch = tag.match(/type="([^"]+)"/);
  const typeAttr = typeMatch ? ` type="${typeMatch[1]}"` : '';
  return `<script${typeAttr}>\n${js}\n</script>`;
});

html = html.replace(/<link[^>]*rel="icon"[^>]*>/, () => {
  const svg = readFileSync(join(dist, 'favicon.svg'), 'utf8');
  return `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(svg)}" type="image/svg+xml" />`;
});

const out = join(dist, 'christmas-party-emoji-game.html');
writeFileSync(out, html);
console.log(`Wrote ${out} (${Buffer.byteLength(html)} bytes)`);
