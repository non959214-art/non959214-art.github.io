import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { products, store, type Product } from './data';

/* ---------- سلة المشتريات ---------- */
// السلة بتتخزن في المتصفح نفسه، فبتفضل موجودة لو العميل قفل الصفحة أو رجع لها تاني.
// مفيش أي أسعار هنا: الموديلات والكميات بس، والطلب بيتبعت على واتساب المتجر.

const STORAGE_KEY = 'elmostafa-cart-v1';

export type CartLine = { id: string; qty: number };

export type CartItem = { product: Product; qty: number };

type CartApi = {
    lines: CartLine[];
    items: CartItem[];
    count: number;
    add: (id: string, qty?: number) => void;
    setQty: (id: string, qty: number) => void;
    remove: (id: string) => void;
    clear: () => void;
    orderMessage: () => string;
    orderLink: () => string;
};

const CartContext = createContext<CartApi | null>(null);

const byId = new Map(products.map((p) => [p.id, p]));

function readStored(): CartLine[] {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed
            .filter((l): l is CartLine => !!l && typeof l.id === 'string' && byId.has(l.id))
            .map((l) => ({ id: l.id, qty: Math.min(99, Math.max(1, Math.round(Number(l.qty) || 1))) }));
    } catch {
        return [];
    }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [lines, setLines] = useState<CartLine[]>(() => readStored());

    useEffect(() => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
        } catch {
            /* التخزين ممكن يكون مقفول في المتصفح، السلة بتفضل شغالة في الصفحة الحالية على الأقل */
        }
    }, [lines]);

    const add = useCallback((id: string, qty = 1) => {
        setLines((prev) => {
            const found = prev.find((l) => l.id === id);
            if (found) return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(99, l.qty + qty) } : l));
            return [...prev, { id, qty: Math.min(99, Math.max(1, qty)) }];
        });
    }, []);

    const setQty = useCallback((id: string, qty: number) => {
        setLines((prev) => {
            if (qty <= 0) return prev.filter((l) => l.id !== id);
            return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(99, Math.round(qty)) } : l));
        });
    }, []);

    const remove = useCallback((id: string) => {
        setLines((prev) => prev.filter((l) => l.id !== id));
    }, []);

    const clear = useCallback(() => setLines([]), []);

    const items = useMemo<CartItem[]>(
        () => lines.map((l) => ({ product: byId.get(l.id)!, qty: l.qty })).filter((it) => !!it.product),
        [lines],
    );

    const count = useMemo(() => items.reduce((sum, it) => sum + it.qty, 0), [items]);

    // رسالة استفسار جاهزة: العميل بيقراها ويعدّلها ويبعتها بنفسه من واتساب.
    // مفيش أي حاجة بتتبعت لوحدها لما يضيف للسلة.
    const orderMessage = useCallback(() => {
        const rows = items.map((it, i) => `${i + 1}) ${it.product.name} — الكمية: ${it.qty}`);
        return [
            'السلام عليكم، عايز أستفسر عن الموديلات دي:',
            ...rows,
            '',
            `عدد الموديلات: ${items.length} — إجمالي القطع: ${count}`,
            'ممكن أعرف المتاح منها والتوصيل؟',
            '(أي سؤال تاني هكتبه هنا قبل ما أبعت)',
        ].join('\n');
    }, [items, count]);

    const orderLink = useCallback(
        () => `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(orderMessage())}`,
        [orderMessage],
    );

    const value = useMemo<CartApi>(
        () => ({ lines, items, count, add, setQty, remove, clear, orderMessage, orderLink }),
        [lines, items, count, add, setQty, remove, clear, orderMessage, orderLink],
    );

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartApi {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used inside CartProvider');
    return ctx;
}
