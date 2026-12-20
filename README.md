# hzlmaminirinarh-pwa-reader

[[https://img.shields.io/npm/v/hzlmaminirinarh-pwa-reader]](https://www.npmjs.com/package/hzlmaminirinarh-pwa-reader) [[https://zenodo.org/badge/DOI/10.5281/zenodo.25186054.svg]](https://doi.org/10.5281/zenodo.25186054)

Modules ES natifs (zéro dépendance, sans bundler) pour liseuses PWA :

- `tts.js` : lecture vocale `speechSynthesis` + mode enchaîné `🔁` (sans `Wake Lock`).
- `pinch-zoom.js` : zoom tactile à deux doigts + boutons `A−` / `A+` via variable CSS.
- `favorites.js` : favoris hors ligne (`localStorage` + `<dialog>`).
- `sw-hybrid.js` : gabarit Service Worker *network-first* UI / *cache-first* données.

## Utilisation via npm

```bash
npm install hzlmaminirinarh-pwa-reader
```

## Utilisation directe via CDN (version épinglée recommandée)

```html
<script type="module">
  import { initTts, initPinchZoom, initFavorites } from "https://cdn.jsdelivr.net/npm/hzlmaminirinarh-pwa-reader@0.1.2/src/index.js";
</script>
```
