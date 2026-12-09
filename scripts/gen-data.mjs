// يبني docs/products.json من بيانات الكود (النسخة المتجمّعة) — بيتمسح بس لو
// عايزين نرجّع الكتالوج الأصلي. بعد كده لوحة التحكم هي اللي بتعدّل الملف ده.
import { build } from 'esbuild';
import fs from 'node:fs';
const outfile = '/tmp/store-data.mjs';
await build({ entryPoints: ['src/data.ts'], bundle: true, format: 'esm', platform: 'node', outfile, logLevel: 'error' });
const mod = await import(`${outfile}?t=${Date.now()}`);
const data = { products: mod.products };
fs.writeFileSync('docs/products.json', JSON.stringify(data, null, 1) + '\n');
console.log('docs/products.json:', data.products.length, 'products');
