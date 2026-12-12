// بيولّد docs/wa-catalog.json — كتالوج واتساب: لكل موديل الكود والاسم والصورة
// الكاملة (لينك مطلق) والرسالة اللي بترد على العميل بكل تفاصيل الموديل.
//
// الملف ده هو اللي بيقراه الرد التلقائي (functions/wa-webhook.js)، فالكلام اللي
// بيتبعت للعميل بيتولّد من نفس بيانات المتجر، مش مكتوب بإيد لوحده.
import fs from 'node:fs';
import path from 'node:path';

const ORIGIN = 'https://elmostafa-furniture.pages.dev';
const CAPTION_MAX = 1024; // حد واتساب للتعليق على الصورة

const abs = (u) => (String(u).startsWith('http') ? String(u) : ORIGIN + String(u));

export const codeOf = (p) => {
    const m = String(p.name).match(/MOS\s*\d+[A-Z]?/i);
    return (m ? m[0] : p.id).replace(/\s+/g, '').toUpperCase();
};

export const nameOf = (p) => {
    const m = String(p.name).match(/MOS\s*\d+[A-Z]?/i);
    return String(p.name)
        .replace(m ? m[0] : '\u0000', '')
        .replace(/\s{2,}/g, ' ')
        .replace(/\s*—\s*$/, '')
        .replace(/^—\s*/, '')
        .trim() || String(p.name);
};

// الرسالة اللي بتتبعت مع صورة الموديل: الاسم، الكود، الوصف، المواصفات، وبعدين
// التفاصيل الختامية (الضمان والمقاسات من الواتس) ولينك الصفحة.
export function buildCaption(p) {
    const code = codeOf(p);
    const name = nameOf(p);
    const lines = [name, `الكود: ${code}`];
    if (p.short) lines.push('', p.short);
    for (const g of p.specs || []) {
        lines.push('', g.title, ...g.items.map((i) => `• ${i}`));
    }
    if (p.long) lines.push('', p.long);
    lines.push('', `صفحة الموديل: ${ORIGIN}/product/${p.id}/`);
    let caption = lines.join('\n');
    if (caption.length > CAPTION_MAX) {
        // لو طال: بنشيل التفاصيل الطويلة ونسيب الاسم والكود والوصف والمواصفات واللينك
        const short = [name, `الكود: ${code}`, '', p.short || '', '', `صفحة الموديل: ${ORIGIN}/product/${p.id}/`]
            .filter((l) => l !== null)
            .join('\n');
        caption = short.slice(0, CAPTION_MAX);
    }
    return caption;
}

export function genWaCatalog(root = process.cwd()) {
    const products = JSON.parse(fs.readFileSync(path.join(root, 'docs/products.json'), 'utf8')).products;
    const models = {};
    for (const p of products) {
        models[codeOf(p)] = {
            code: codeOf(p),
            name: nameOf(p),
            categoryId: p.categoryId,
            short: p.short || '',
            image: abs(p.image),
            // صور الموديل التانية (لو موجودة) — بتتبعت بعد الصورة الأولى من غير تعليق
            photos: [p.image, ...(p.photos || [])].filter((v, i, a) => a.indexOf(v) === i).slice(1, 3).map(abs),
            page: `${ORIGIN}/product/${p.id}/`,
            caption: buildCaption(p),
        };
    }
    const out = { origin: ORIGIN, count: Object.keys(models).length, models };
    const file = path.join(root, 'docs/wa-catalog.json');
    fs.writeFileSync(file, JSON.stringify(out, null, 1) + '\n');
    return { file, count: out.count };
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const { file, count } = genWaCatalog(process.cwd());
    console.log(`gen-wa-catalog: ${file} — ${count} موديل`);
}
