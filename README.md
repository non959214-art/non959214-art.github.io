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

`categoryId` is one of `720` مطبخ, `721` سفره, `722` نوم, `723` نوم اطفال, `724` ركنه, `725` انتريه, `727` وحدات تخزين, `728` مكتب, `729` ديكورات خشبية, `730` صالون. `clip` is optional; leave it out and the product page simply has no video.

## Videos

Every video that comes from the shop owner is published **without audio** — no music, no sound, ever. Strip the audio before the file goes anywhere near `docs/photos/`:

```
ffmpeg -i in.mp4 -c:v copy -an out.mp4      # lossless, keeps the video stream untouched
```

The still-image clips made by `make-clips.sh` are silent by construction (`-an`). Check any new file with `ffprobe -v error -select_streams a -show_entries stream=codec_name -of csv=p=0 file.mp4` — empty output means it is silent.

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

## Deploy

Pushing to `main` publishes. Two hosts serve the same `docs/` folder, and both must stay in sync:

- **Cloudflare Pages** — `https://elmostafa-furniture.pages.dev/` (the address the store is shared with). Connected to this repo, builds on every push to `main`, live about 20-30s after the push.
- **GitHub Pages** — the same `docs/` folder on `main`. Keep it on; the Pages CMS editor in `.pages.yml` writes to this repo.
- **Surge** — `https://elmostafa-furniture.surge.sh` is a static snapshot, not a mirror. Do not redirect it. Refresh it only if the owner asks.

`npm run build` then commit `docs/` and push. A fresh clone builds byte-identical output, so a rebuild never breaks the published site. Delete `docs/CNAME` before committing if a Surge deploy wrote one, or GitHub Pages picks it up as a custom domain.

## The two games

- `/game` (old `/quiz` links open it too) — «ذوقك إيه؟» house game: name, four picks (ركنه، غرفه نوم، سفره، مطبخ), house exterior with a gate, camera enters, seven balloons, share card. Its 10-second timer, tears screen, cry sound and the «حاول تاني» / «اغير الاسم» buttons are approved by the owner: do not change them.
- `/?game=road` — «لعبة الطريق»: a furniture truck the visitor drags with a finger along a winding road in 10 seconds, kerb = lose, reaching the house = balloons. Opened from the lamp section at the bottom of the home page, and from the line under «مبروك المنزل» in the house game's win screen.

Both live in `src/App.tsx` (`GamePage` and `RoadGame`) with their styles at the end of `src/style.css`. All sound is generated with the Web Audio API, no audio files. `scripts/postbuild.mjs` gives `/game` and `/quiz` their own title and description for WhatsApp and Facebook previews.
