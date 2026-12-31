# PolyWhaleRadar

English landing page for [PolyWhaleRadar](https://polywhaleradar.com/), a Telegram bot that tracks Polymarket whale trades and smart-money wallets.

The live site is a static page: `index.html`, `404.html`, `favicon.svg`, `robots.txt`, and `sitemap.xml`. There is no build step.

## Links

- Landing page: https://polywhaleradar.com/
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

The custom domain is `polywhaleradar.com`. The repository root includes a `CNAME` file with that hostname.

If Pages is not enabled yet, open **Settings → Pages** and set **Source** to **GitHub Actions**. Then set **Custom domain** to `polywhaleradar.com` and enable **Enforce HTTPS** after the certificate is issued.

### DNS

Point the domain at GitHub Pages:

- Apex `@` `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- Optional apex `@` `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
- `www` `CNAME` record: `itwangzi.github.io`

After the first successful deploy and DNS setup, the site is available at:

https://polywhaleradar.com/
