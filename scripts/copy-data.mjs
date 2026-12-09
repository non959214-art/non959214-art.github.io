// بعد البناء: products.json جوّه dist عشان يبقى متاح على /products.json،
// و200.html عشان الروابط العميقة (زى /product/mos-100) تفتح على الاستضافة الساكنة.
import fs from 'node:fs';
fs.copyFileSync('products.json', 'dist/products.json');
fs.copyFileSync('dist/index.html', 'dist/200.html');
console.log('postbuild: products.json + 200.html -> dist/');
