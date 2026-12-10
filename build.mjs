import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { homePage, checkPage, downloadPage } from './site/pages.mjs';

const ROOT = path.resolve(import.meta.dirname);
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const pkg = JSON.parse(read('package.json'));

const glyphs = JSON.parse(read('src/data/glyphs.json'));
const tables = JSON.parse(read('src/data/tables.json'));
const css = read('src/styles.css');
const body = read('src/body.html');
const core = read('src/core.js');
const ui = read('src/ui.js');

for (const [name, src] of [['core', core], ['ui', ui]]){
  if (/<\/script/i.test(src)) throw new Error('В ' + name + '.js найден </script> — сломает сборку');
}

const dataJs = [
  '/* Данные шрифта и таблиц — сгенерировано из src/data/*.json */',
  'var GLYPHS = ' + JSON.stringify(glyphs) + ';',
  'var TABLES = ' + JSON.stringify(tables) + ';'
].join('\n');

const appHtml = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="generator" content="G-CODE STUDIO build">
<title>G-CODE STUDIO — универсальный генератор G-кода</title>
<style>
${css}
</style>
</head>
<body>
${body}
<script>
${dataJs}
</script>
<script>
${core}
</script>
<script>
${ui}
</script>
</body>
</html>
`;

const appBytes = Buffer.byteLength(appHtml, 'utf8');
const info = {
  version: pkg.version,
  date: new Intl.DateTimeFormat('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date()),
  size: (appBytes / 1024).toFixed(1) + ' КБ',
  sha: crypto.createHash('sha256').update(appHtml).digest('hex')
};

const dist = path.join(ROOT, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'app'), { recursive: true });
fs.mkdirSync(path.join(dist, 'check'), { recursive: true });
fs.mkdirSync(path.join(dist, 'download'), { recursive: true });
fs.mkdirSync(path.join(dist, 'assets'), { recursive: true });

const write = (rel, text) => {
  const file = path.join(dist, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text, 'utf8');
};

// The application itself: online /app/ and the offline single-file download.
fs.writeFileSync(path.join(ROOT, 'gcode-universal.html'), appHtml, 'utf8');
write('app/index.html', appHtml);
write('download/gcode-universal.html', appHtml);

// Public website.
write('index.html', homePage(info));
write('check/index.html', checkPage(info));
write('download/index.html', downloadPage(info));
fs.copyFileSync(path.join(ROOT, 'site/site.css'), path.join(dist, 'assets/site.css'));
fs.copyFileSync(path.join(ROOT, 'site/favicon.svg'), path.join(dist, 'assets/favicon.svg'));

write('robots.txt', [
  'User-agent: *',
  'Allow: /',
  'Sitemap: https://gcode.kozipot.xyz/sitemap.xml',
  ''
].join('\n'));

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://gcode.kozipot.xyz/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>https://gcode.kozipot.xyz/check</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>
  <url><loc>https://gcode.kozipot.xyz/download</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>https://gcode.kozipot.xyz/app/</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>
</urlset>
`);

console.log('✅ собрано: сайт + приложение');
console.log(`   /            — главная (${(fs.statSync(path.join(dist, 'index.html')).size / 1024).toFixed(1)} КБ)`);
console.log(`   /check       — проверка G-кода`);
console.log(`   /download    — офлайн-версия`);
console.log(`   /app/        — приложение (${info.size})`);
console.log(`   /download/gcode-universal.html — ${info.size}, SHA-256 ${info.sha.slice(0, 12)}…`);
