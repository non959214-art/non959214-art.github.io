import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './fonts.css';
import './style.css';

// بيانات المنتجات بقت في ملف واحد: products.json جانب الموقع.
// بنجيبه الأول (بحد أقصى ثانيتين ونص)، ولو مش موجود أو الشبكة وقعت بنكمل
// بالنسخة المتجمّعة في الكود، فالمتجر بيفضل شغال في كل الأحوال.
const DATA_URL = '/products.json';

async function loadLiveData() {
    try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 2500);
        const res = await fetch(`${DATA_URL}?v=${Date.now()}`, { signal: ctrl.signal, cache: 'no-store' });
        clearTimeout(timer);
        if (!res.ok) return;
        const json = await res.json();
        // الملف ممكن يكون { products: [...] } أو قائمة منتجات على طول.
        const data = Array.isArray(json) ? { products: json } : json;
        if (data && Array.isArray(data.products) && data.products.length > 0) {
            (globalThis as any).__STORE_DATA__ = data;
        }
    } catch {
        /* بنكمل بالبيانات المتجمّعة */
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
