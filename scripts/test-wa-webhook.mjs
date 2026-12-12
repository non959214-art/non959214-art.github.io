// اختبار محلي للرد التلقائي: بيشغّل نفس الفنكشن اللي هتتنشر، بس من غير ما
// يبعت أي حاجة على واتساب. بيوقّف الـ fetch ويطبع بالظبط اللي كان هيتبعت.
//
//   node scripts/test-wa-webhook.mjs "عايز أعرف MOS847" "السلام عليكم"
import fs from 'node:fs';
import { onRequestPost } from '../functions/wa-webhook.js';

const catalog = fs.readFileSync('docs/wa-catalog.json', 'utf8');
const sent = [];

globalThis.fetch = async (url, opts = {}) => {
    const u = String(url);
    if (u.endsWith('/wa-catalog.json')) {
        return { ok: true, status: 200, json: async () => JSON.parse(catalog), text: async () => catalog };
    }
    if (u.includes('graph.facebook.com')) {
        sent.push(JSON.parse(opts.body));
        return { ok: true, status: 200, text: async () => '{"messages":[{"id":"stub"}]}' };
    }
    return { ok: false, status: 404, text: async () => 'not found' };
};

const env = { WA_TOKEN: 'test-token', WA_PHONE_ID: '123456', WA_VERIFY_TOKEN: 'test-verify' };
const texts = process.argv.slice(2);
if (texts.length === 0) texts.push('عايز أعرف MOS847', 'السلام عليكم');

for (const t of texts) {
    sent.length = 0;
    const request = new Request('https://elmostafa-furniture.pages.dev/wa-webhook', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
            entry: [{ changes: [{ value: { messages: [{ from: '201000000000', type: 'text', text: { body: t } }] } }] }],
        }),
    });
    await onRequestPost({ request, env });
    console.log(`\n===== رسالة العميل: ${t}`);
    for (const m of sent) {
        if (m.type === 'image') {
            console.log(`نوع الرد: صورة + تعليق (${m.image.caption.length} حرف)`);
            console.log('الصورة:', m.image.link);
            console.log('--- التعليق ---');
            console.log(m.image.caption);
        } else {
            console.log('نوع الرد: نص');
            console.log(m.text.body);
        }
    }
}
