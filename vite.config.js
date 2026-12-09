import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// الموقع بيتبني على طول جوّه docs/ لأن ده الفولدر اللي GitHub Pages بينشر منه،
// ونفس الفولدر فيه products.json والصور اللي لوحة التحكم بتعدّلهم. عشان كده
// emptyOutDir مقفولة: البناء بيعيد بناء الكود بس، ومش بيمسح بيانات المتجر.
export default defineConfig({
    base: '/',
    publicDir: false,
    plugins: [react()],
    build: { outDir: 'docs', emptyOutDir: false, assetsInlineLimit: 0 },
});
