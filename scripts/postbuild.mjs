// بعد البناء: صفحات بديلة للاستضافة الساكنة + ملف .nojekyll.
import fs from 'node:fs';
const idx = fs.readFileSync('docs/index.html');
// صفحة اللعبة: نفس الصفحة بس بعنوان ووصف مخصصين لمشاركة الفيسبوك.
const quizHtml = idx
    .toString('utf8')
    .replace('<title>موبيليات المصطفى | أثاث ومطابخ وانتريهات</title>', '<title>ذوقك إيه؟ اعرف ستايلك في ٥ أسئلة | موبيليات المصطفى</title>')
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="خمس أسئلة بصور من شغلنا، وفي الآخر تعرف ستايلك في الأثاث و٣ موديلات على ذوقك. من موبيليات المصطفى." />')
    .replace(/<meta property="og:title"[^>]*>/, '<meta property="og:title" content="ذوقك إيه؟ اعرف ستايلك في ٥ أسئلة" />')
    .replace(/<meta property="og:description"[^>]*>/, '<meta property="og:description" content="العب ٥ أسئلة سريعة واعرف ستايلك في الأثاث، وشوف ٣ موديلات على ذوقك من موبيليات المصطفى." />')
    .replace('</head>', '<meta property="og:image" content="https://elmostafa-furniture.pages.dev/photos/hero-living-room.jpg" />\n<meta property="og:url" content="https://elmostafa-furniture.pages.dev/quiz" />\n</head>');
fs.mkdirSync('docs/quiz', { recursive: true });
fs.writeFileSync('docs/quiz/index.html', quizHtml);

fs.writeFileSync('docs/200.html', idx);   // Surge: fallback للروابط العميقة
fs.writeFileSync('docs/404.html', idx);   // GitHub Pages: fallback للروابط العميقة
fs.writeFileSync('docs/.nojekyll', '');
console.log('postbuild: 200.html, 404.html, .nojekyll');
