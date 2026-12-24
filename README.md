# ASHTRUTH — Mobile-Native Smoking Awareness Landing Page

A fast, zero-dependency, mobile-native landing page designed to be linked from a **QR code printed on portable/mobile ashtrays**.

## What’s Included
- **Bilingual (Czech Default / English)**: Opens in Czech (`lang="cs"`, `CZK` default, Czech number/plural formatting, and official Czech quitline resources) with instant switching via the top-bar `CZ / EN` toggle or `?lang=en` query parameter. Selection persists in `localStorage`.
- **Immediate Ashtray Context Hook**: Welcomes the scanner for keeping a butt off the ground before presenting the unfiltered data.
- **Real-Time Global Ticker**: Live session counters showing estimated global tobacco deaths (~1 every 4.5s) and plastic cigarette butts littered (~142,694/s) since opening the page.
- **Six Verified Shocking Numbers**: Backed by WHO, CDC, NCI, and the 2024 University College London (*Addiction*) study (20 minutes of life lost per cigarette).
- **Interactive Chemical Explorer**: Tappable chips showing everyday toxic equivalents (Arsenic, Formaldehyde, Polonium-210, Carbon Monoxide, Hydrogen Cyanide, Benzene, Ammonia).
- **Personal Cost & Life-Lost Calculator**: Thumb-friendly sliders with quick presets, multi-currency (`Kč`, `€`, `$`, `£`), 1/5/10-year horizons, financial comparisons, life lost, and potential water contaminated.
- **Head-to-Toe Health & Planet Accordion**: Native `<details>` disclosure sections covering 7 impact areas.
- **Recovery Timeline & Free Quit Support**: Shifts to a hopeful, non-judgmental tone showing biological healing starting 20 minutes after the last cigarette, plus a native `<dialog>` bottom sheet with craving tips and free Czech/global quitlines.

## Preview Locally
Serve the repository root with any static server (e.g., Python):

```bash
python3 -m http.server 8765
```
Then open `http://localhost:8765` (use browser DevTools mobile emulation at `390×844` or `375×667` to inspect the phone experience).

## Hosting

### GitHub Pages (`smoke.pragensis.eu`)
This repository is configured to publish straight from `main` (root `/`) with `.nojekyll` and `CNAME`.

1. Add a DNS record with your provider:
   - Type: `CNAME`
   - Name: `smoke` (`smoke.pragensis.eu`)
   - Target: `vkotek.github.io`
2. Once DNS propagates and GitHub issues the TLS certificate, enable **Enforce HTTPS** in **Settings → Pages**.

### Raspberry Pi (Self-Hosting)
Because the site is 100% static HTML/CSS/JS with zero build step, you can also clone the repo on a Raspberry Pi and serve the root directory directly with **Nginx** or **Caddy**:
```bash
git clone https://github.com/vkotek/microsite-smoking.git
```

## QR Code Printing Tips for Mobile Ashtrays
- **Use a short URL** (or a custom short domain/redirect you control) so the QR code grid stays low-density and scans instantly even on curved or small ashtray surfaces.
- **Error Correction Level M or H**: Pocket ashtrays get scratched in pockets and bags—higher error correction keeps the QR scannable even with scuffs.
- **Size & Quiet Zone**: Aim for at least **20 mm × 20 mm** with a clean high-contrast border around all four sides (dark modules on a light background scan most reliably in dim outdoor/bar lighting).
- **Add a short callout next to the QR**: e.g., *"Scan while you ash"* or *"20 min per cig →"*.
