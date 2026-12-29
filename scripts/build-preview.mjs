/**
 * dist/ をサブフォルダ配信用（プレビュー共有用）に変換して dist-preview/ に出す。
 * 絶対パスのリンク・画像参照を相対パスに書き換え、ディレクトリ URL は index.html を明示する。
 * 旧サイト(/2026/)は含めず、公開中の URL へ向ける。_astro/ は配信先で予約名になることがあるので assets/ に改名する。
 * 使い方: npm run build && node scripts/build-preview.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const src = path.resolve('dist');
const out = path.resolve('dist-preview');
const LIVE = 'https://kdix-23-240.github.io';
fs.rmSync(out, { recursive: true, force: true });

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === '2026' && dir === src ? [] : walk(p);
    return [p];
  });
}

const rewrite = (html, depth) => {
  const rel = depth === 0 ? './' : '../'.repeat(depth);
  const fix = (u) => {
    if (u.startsWith('//') || !u.startsWith('/')) return u;
    if (u.startsWith('/2026/')) return LIVE + u;
    const [noHash, hash = ''] = u.split('#');
    const [pathPart, query = ''] = noHash.replace(/^\/_astro\//, '/assets/').split('?');
    const p = pathPart.endsWith('/') ? pathPart + 'index.html' : pathPart;
    return rel + p.slice(1) + (query ? '?' + query : '') + (hash ? '#' + hash : '');
  };
  return html
    .replace(/\b(href|src)="([^"]*)"/g, (_, a, u) => `${a}="${fix(u)}"`)
    .replace(/\bsrcset="([^"]*)"/g, (_, v) => `srcset="${v.split(',').map((c) => { const [u, d] = c.trim().split(/\s+/); return [fix(u), d].filter(Boolean).join(' '); }).join(', ')}"`);
};

let n = 0;
for (const file of walk(src)) {
  const relPath = path.relative(src, file).replace(/^_astro(?=[\\/])/, 'assets');
  const dest = path.join(out, relPath);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (file.endsWith('.html')) {
    const depth = relPath.split(path.sep).length - 1;
    fs.writeFileSync(dest, rewrite(fs.readFileSync(file, 'utf8'), depth));
  } else fs.copyFileSync(file, dest);
  n++;
}
console.log(`dist-preview: ${n} files`);
