import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './fonts.css';
import './style.css';

// كتالوج المنتجات بقى في ملف واحد جانب الموقع (products.json)، ولوحة التحكم
// بتعدّله. النسخة الرسمية على GitHub Pages، وأي نسخة تانية من الموقع (زي لينك
// surge) بتقرأ منها، فالمنتج اللي بيتضاف بيظهر على الاتنين في نفس اللحظة.
const CANONICAL = 'https://non959214-art.github.io';

type LiveData = { products: any[] };

// لو الصور مسارات محلية (/photos/...) والموقع شغال على دومين تاني، بنحوّلها
// لعنوان النسخة الرسمية عشان الصور الجديدة تظهر برضه.
function absolutize(data: LiveData, base: string): LiveData {
    const fix = (p: any) => (typeof p === 'string' && p.startsWith('/') ? `${base}${p}` : p);
    return {
        ...data,
        products: data.products.map((p) => ({
            ...p,
            image: fix(p.image),
            photos: Array.isArray(p.photos) ? p.photos.map(fix) : p.photos,
            clip: fix(p.clip),
        })),
    };
}

async function loadLiveData() {
    const sameOrigin = window.location.origin === CANONICAL;
    const urls = sameOrigin ? ['/products.json'] : [`${CANONICAL}/products.json`, '/products.json'];
    for (const url of urls) {
        try {
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 2500);
            const res = await fetch(`${url}?v=${Date.now()}`, { signal: ctrl.signal, cache: 'no-store' });
            clearTimeout(timer);
            if (!res.ok) continue;
            const json = await res.json();
            // الملف ممكن يكون { products: [...] } أو قائمة منتجات على طول.
            const data: LiveData = Array.isArray(json) ? { products: json } : json;
            if (data && Array.isArray(data.products) && data.products.length > 0) {
                (globalThis as any).__STORE_DATA__ = sameOrigin || url.startsWith('/') ? data : absolutize(data, CANONICAL);
                return;
            }
        } catch {
            /* بنجرّب المصدر اللي بعده، وفي الآخر بنكمل بالبيانات المتجمّعة */
        }
    }
}

(async () => {
    await loadLiveData();
    const { App } = await import('./App');
    createRoot(document.getElementById('root')!).render(
        <BrowserRouter>
            <App />
        </BrowserRouter>,
    );
})();
