// بعد البناء: صفحات بديلة للاستضافة الساكنة + ملف .nojekyll.
import fs from 'node:fs';
const idx = fs.readFileSync('docs/index.html');
fs.writeFileSync('docs/200.html', idx);   // Surge: fallback للروابط العميقة
fs.writeFileSync('docs/404.html', idx);   // GitHub Pages: fallback للروابط العميقة
fs.writeFileSync('docs/.nojekyll', '');
console.log('postbuild: 200.html, 404.html, .nojekyll');
