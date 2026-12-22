import { readFile, mkdir, writeFile, rm, mkdtemp } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

// Ship the first screen and responsive images in HTML so users can see them while React loads.
const base = '/portfolio/';
let template = await readFile('dist/index.html', 'utf8');
// The single compressed stylesheet is ~11 KB. Avoid a second network round trip
// blocking paint on Pages. Vite has already prefixed font URLs with the base.
for (const [tag, href] of template.matchAll(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g)) {
  if (!href.startsWith(base + 'assets/')) continue;
  const css = await readFile('dist/' + href.slice(base.length), 'utf8');
  template = template.replace(tag, () => '<style>' + css + '</style>');
}
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const temp = await mkdtemp('.pages-');
try {
  await build({
    configFile: false, base, plugins: [react()], publicDir: false,
    build: { ssr: 'src/render.tsx', outDir: temp }, logLevel: 'warn',
  });
  const { render } = await import(pathToFileURL(temp+'/render.js'));
  for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const pathname = new URL(url).pathname;
    if (!pathname.startsWith(base)) throw new Error('Unexpected sitemap URL '+url);
    const route = pathname.slice(base.length);
    // The archive chooses its initial layout from the browser's viewport.
    const html = route === 'archive' ? template : template.replace('<div id="root"></div>',
      () => '<div id="root" data-path="'+pathname+'">'+render(pathname)+'</div>');
    await mkdir('dist/'+route, {recursive:true});
    await writeFile('dist/'+route+'/index.html', html);
  }
} finally {
  await rm(temp, {recursive:true,force:true});
}
