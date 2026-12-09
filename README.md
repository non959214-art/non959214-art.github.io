# موبيليات المصطفى — store source

The storefront for المصطفى للموبيليا, Arabic (Egyptian) RTL, mobile first. Static site, no server.

## Layout

- `src/App.tsx` — every page and component (home, categories, category, product, search, cart, wishlist, about, contact) plus header, tab bar, footer and the WhatsApp band.
- `src/data.ts` — store details (name, WhatsApp number, Facebook, about, copyright), the 8 categories, and the built-in copy of the 79 products (used only if `products.json` cannot be loaded).
- `src/cart.tsx` — cart state in `localStorage` under `elmostafa-cart-v1`, and the WhatsApp inquiry message it builds.
- `src/style.css`, `src/fonts.css`, `src/fonts/` — styling and the Cairo / Lalezar webfonts.
- `docs/` — the published site. This folder is what GitHub Pages serves.
  - `docs/products.json` — **the product catalog. This is the file the admin edits.**
  - `docs/photos/` — product photos and clips. The admin uploads here.
  - `docs/index.html`, `docs/assets/` — the built app.
- `.pages.yml` — the admin configuration (Pages CMS): Arabic labels, the section list, and where uploads go.
- `scripts/gen-data.mjs` — rebuilds `docs/products.json` from `src/data.ts` (only if you ever want to reset the catalog to the original 79).
- `scripts/postbuild.mjs` — writes `200.html` (Surge fallback), `404.html` (GitHub Pages fallback) and `.nojekyll`.

## How the catalog works

The site fetches `/products.json` when it loads and renders whatever is in it, so adding or editing a model never needs a rebuild. If that file is missing or the fetch fails, the site falls back to the copy compiled into `src/data.ts`, so it never shows an empty store.

`docs/products.json` shape:

```json
{ "products": [ { "id": "mos-100", "name": "مطبخ MOS100", "categoryId": "720", "image": "/photos/kitchen/k01.jpg", ... } ] }
```

`categoryId` is one of `720` مطبخ, `721` سفره, `722` نوم, `723` نوم اطفال, `724` ركنه, `725` انتريه, `727` وحدات تخزين, `728` مكتب. `clip` is optional; leave it out and the product page simply has no video.

## Build

```
npm install
npm run build      # vite build -> docs/ (code only; products.json and photos are left alone)
npm run gen-data   # optional: rewrite docs/products.json from src/data.ts
```

Node 18+. `npm run dev` serves a dev copy, but `/products.json` and `/photos` only exist in `docs/`, so use a build for a real check.

## Deploy

GitHub Pages serves the `docs/` folder on `main` (Settings → Pages → Deploy from a branch → main /docs). Push, and it is live in about a minute. `.nojekyll` keeps GitHub from processing the folder.

The Surge copy (`https://elmostafa-furniture.surge.sh`) is a snapshot from before the admin existed:

```
npm run build && npx surge ./docs <domain>.surge.sh
```
