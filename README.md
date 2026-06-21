# litora-site

Marketing + compliance site for **Litora**, served at **https://litora.codeblog.net** via GitHub Pages.

Mirrors the setup of `vaultmesh-site` / `reportwise-site`: plain static HTML, a `CNAME`,
and `.nojekyll`. No build step required for the core pages.

## Structure
```
index.html              English landing page (hand-maintained)
zh/index.html           Simplified Chinese landing page (hand-maintained)
privacy.html  terms.html  delete-account.html  support.html      (+ zh/ versions)
css/style.css           Shared theme (terracotta on cream, serif display — matches the app)
img/                    App icon + store badges (swap badges for official assets)
CNAME                   litora.codeblog.net
.nojekyll               Serve files as-is
scripts/build-i18n.mjs  Stub to generate more locales later (en + zh are hand-maintained)
```

## Deploy
1. Create a GitHub repo `freehuoshan/litora-site` (Pages → deploy from `main`, root).
2. Point DNS: `CNAME litora.codeblog.net → freehuoshan.github.io` (same pattern as the other sites).
3. `git push`. GitHub Pages serves the `CNAME` domain over HTTPS.

## To finish before launch
- Replace `img/app-store-badge.svg` and `img/google-play-badge.svg` with the official store badges.
- Set the real App Store URL in the `#download` sections once the iOS app is published
  (the Google Play link already targets `net.codeblog.litora`).
- Confirm the support email (`litora@codeblog.net`) is monitored — both stores require a working contact.
