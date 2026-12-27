# Bhagavad Gita iPhone web app (PWA)

This is a free, installable web-app starter for iPhone. It has no ads, accounts or subscriptions.

## Install on iPhone
1. Put the contents of this folder on a static HTTPS host (GitHub Pages is free).
2. Open the published HTTPS address in **Safari** on your iPhone.
3. Tap **Share** → **Add to Home Screen** → **Add**.
4. Open the new Gita icon from your Home Screen.

A native App Store listing is not included. Apple App Store distribution requires a separate native app build and developer account.

## Scripture data
- Loads chapter/verse text from the public Vedic Scriptures API: https://vedicscriptures.github.io/docs/bhagavad-gita/
- Source API responses provide Sanskrit, transliteration and credited translations/commentaries.
- Chapters are loaded on demand. Viewed responses are cached by the service worker when the browser supports it; open each chapter once while online for offline reuse.
- The app's own everyday reflection is clearly separated from traditional commentary. At this stage, a verse-specific practical reflection is included only for BG 2.47; other verses display a transparent editorial note rather than fabricated commentary.

## Important limitations
- First-time chapter loading requires an internet connection.
- iOS notifications and guaranteed background reminders are not implemented in this starter.
- Browser storage can be cleared by iOS; bookmarks are stored locally on the device.
- Review the API's data and source attributions before public redistribution. Different traditions interpret some verses differently.

## Files
- `index.html` – app interface and chapter/verse reader
- `manifest.webmanifest` – install metadata
- `sw.js` – app shell and verse-response cache
- `icon-192.png`, `icon-512.png` – app icons
