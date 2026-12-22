import { readFile, mkdir, copyFile } from 'node:fs/promises';

// Serve direct project and archive visits without a GitHub Pages 404 redirect.
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const route = new URL(url).pathname.replace(/^\/portfolio\//, '');
  if (!route) continue;
  await mkdir('dist/' + route, { recursive: true });
  await copyFile('dist/index.html', 'dist/' + route + '/index.html');
}
