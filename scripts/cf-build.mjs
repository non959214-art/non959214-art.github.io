// نسخة النشر على Cloudflare Pages: بينسخ docs/ إلى dist/ من غير 404.html
// (وجود 404.html في الجذر بيمنع fallback الـ SPA، فصفحة المنتج المباشرة ترد 404)
// ومن غير 200.html (ده بتاع Surge) وملفات إعداد الاستضافات التانية.
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'docs';
const OUT = 'dist';
const SKIP = new Set(['404.html', '200.html', '.nojekyll', '.surge', 'CNAME']);

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(SRC, OUT, {
    recursive: true,
    filter: (src) => (src === SRC ? true : !SKIP.has(path.basename(src))),
});

if (!fs.existsSync(path.join(OUT, 'index.html'))) throw new Error('index.html مش موجود في dist');
if (fs.existsSync(path.join(OUT, '404.html'))) throw new Error('404.html لسه موجود في dist');
console.log('cf-build: dist ->', fs.readdirSync(OUT).sort().join(', '));
