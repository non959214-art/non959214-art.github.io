// رد تلقائي على واتساب المتجر: العميل بيكتب كود الموديل (أو اسمه)، والرد بيرجع
// بصورة الموديل نفسه ومعاها الكود وكل تفاصيله.
//
// الملف ده Cloudflare Pages Function بيشتغل على نفس المشروع
// (https://elmostafa-furniture.pages.dev/wa-webhook) لما متغيرات البيئة تتظبط:
//   WA_TOKEN          — توكن WhatsApp Cloud API (Meta)
//   WA_PHONE_ID       — رقم تعريف رقم الواتساب في Meta
//   WA_VERIFY_TOKEN   — كلمة سر من عندنا، بتتحط في إعداد الـ webhook عند Meta
//   WA_GRAPH_VERSION  — اختياري، الافتراضي v20.0
//
// من غير المتغيرات دي الفنكشن مابتبعتش أي حاجة وبترد 200 بهدوء، عشان النشر
// مايبوظش حاجة قبل ما الحساب يتربط.

const MAX_CAPTION = 1024;

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
});

async function loadCatalog(origin) {
    const res = await fetch(`${origin}/wa-catalog.json`, { cf: { cacheTtl: 300 } });
    if (!res.ok) throw new Error(`catalog ${res.status}`);
    return res.json();
}

// بندوّر على الكود في نص الرسالة: MOS847 / mos 847 / 847 لوحده لو مفيش غيره
export function findCode(text, models) {
    const t = String(text || '').toUpperCase().replace(/\s+/g, ' ');
    const direct = t.match(/MOS\s*\d{1,4}[A-Z]?/);
    if (direct) {
        const code = direct[0].replace(/\s+/g, '');
        if (models[code]) return code;
    }
    const bare = t.match(/\b\d{3,4}\b/);
    if (bare && models[`MOS${bare[0]}`]) return `MOS${bare[0]}`;
    return null;
}

async function send(env, payload) {
    const version = env.WA_GRAPH_VERSION || 'v20.0';
    const res = await fetch(`https://graph.facebook.com/${version}/${env.WA_PHONE_ID}/messages`, {
        method: 'POST',
        headers: {
            authorization: `Bearer ${env.WA_TOKEN}`,
            'content-type': 'application/json',
        },
        body: JSON.stringify(payload),
    });
    return { ok: res.ok, status: res.status, body: await res.text() };
}

export async function onRequestGet({ request, env }) {
    const url = new URL(request.url);
    const mode = url.searchParams.get('hub.mode');
    const token = url.searchParams.get('hub.verify_token');
    const challenge = url.searchParams.get('hub.challenge');
    if (mode === 'subscribe' && env.WA_VERIFY_TOKEN && token === env.WA_VERIFY_TOKEN) {
        return new Response(challenge || '', { status: 200 });
    }
    return new Response('forbidden', { status: 403 });
}

export async function onRequestPost({ request, env }) {
    if (!env.WA_TOKEN || !env.WA_PHONE_ID) {
        // الحساب لسه متربطش: بنرد 200 عشان Meta ما تعتبرهاش فشل، ومابنرسلش حاجة
        return json({ ok: true, skipped: 'whatsapp not configured' });
    }
    let body;
    try {
        body = await request.json();
    } catch {
        return json({ ok: false, error: 'bad json' }, 400);
    }
    const origin = new URL(request.url).origin;
    const results = [];
    for (const entry of body.entry || []) {
        for (const change of entry.changes || []) {
            const value = change.value || {};
            const catalog = await loadCatalog(origin);
            for (const msg of value.messages || []) {
                const from = msg.from;
                const text = msg.text?.body || msg.button?.text || msg.interactive?.button_reply?.title || '';
                const code = findCode(text, catalog.models);
                if (code) {
                    const m = catalog.models[code];
                    results.push(await send(env, {
                        messaging_product: 'whatsapp',
                        to: from,
                        type: 'image',
                        image: { link: m.image, caption: m.caption.slice(0, MAX_CAPTION) },
                    }));
                    // باقي صور الموديل، من غير تعليق، عشان العميل يشوفه من كل زاوية
                    for (const extra of m.photos || []) {
                        results.push(await send(env, {
                            messaging_product: 'whatsapp',
                            to: from,
                            type: 'image',
                            image: { link: extra },
                        }));
                    }
                } else {
                    results.push(await send(env, {
                        messaging_product: 'whatsapp',
                        to: from,
                        type: 'text',
                        text: {
                            body: 'أهلاً بيك في موبيليات المصطفى 🌿\nابعتلنا كود الموديل (مثلاً MOS847) وهنبعتلك صورته وكل تفاصيله على طول.',
                        },
                    }));
                }
            }
        }
    }
    return json({ ok: true, sent: results.length, results });
}
