import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './fonts.css';
import './style.css';

// كتالوج المنتجات في ملف واحد جانب الموقع (products.json)، ولوحة التحكم بتعدّله.
// كل نسخة من الموقع بتقرأ ملفها هي من نفس الدومين اللي فاتح منه، فمفيش نسخة
// معتمدة على التانية: أي استضافة يتحط عليها المتجر بتشتغل لوحدها.
type LiveData = { products: any[] };

async function loadLiveData() {
    try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 2500);
        const res = await fetch(`/products.json?v=${Date.now()}`, { signal: ctrl.signal, cache: 'no-store' });
        clearTimeout(timer);
        if (!res.ok) return;
        const json = await res.json();
        // الملف ممكن يكون { products: [...] } أو قائمة منتجات على طول.
        const data: LiveData = Array.isArray(json) ? { products: json } : json;
        if (data && Array.isArray(data.products) && data.products.length > 0) {
            (globalThis as any).__STORE_DATA__ = data;
        }
    } catch {
        /* لو الملف مش موجود، بنكمل بالبيانات المتجمّعة في الكود */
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
