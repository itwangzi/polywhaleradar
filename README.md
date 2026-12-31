# PolyWhaleRadar

English landing page for [PolyWhaleRadar](https://itwangzi.github.io/polywhaleradar/), a Telegram bot that tracks Polymarket whale trades and smart-money wallets.

The live site is a static page: `index.html`, `404.html`, `favicon.svg`, `robots.txt`, and `sitemap.xml`. There is no build step.

## Links

- Landing page: https://itwangzi.github.io/polywhaleradar/
- Telegram bot: https://t.me/PolyWhaleRadarHQBot
- Free public alerts channel: https://t.me/PolyWhaleRadarAlerts (`@PolyWhaleRadarAlerts`) — 4-minute delayed $25K+ Polymarket whale alerts

## GitHub Pages

This repository deploys with GitHub Actions. The workflow in [`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs on every push to `main` and can also be started manually with **workflow_dispatch**.

On each run it:

1. Checks out the repository
2. Configures GitHub Pages
3. Uploads the repository root as the Pages artifact
4. Deploys that artifact to GitHub Pages

`.nojekyll` is included so GitHub Pages serves the files as a plain static site.

If Pages is not enabled yet, open **Settings → Pages** and set **Source** to **GitHub Actions**. The workflow can then publish the site.

After the first successful deploy, the site is available at:

https://itwangzi.github.io/polywhaleradar/
