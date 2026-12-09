# Scam Drill

A mobile-first, bilingual (English + Egyptian Arabic) browser game that teaches people to pause, identify AI-enabled deception, and choose a safe response.

Built for [poidh bounty #1586 — Build the best AI scam detection game](https://poidh.xyz/base/bounty/1586).

## What makes it different

- Eight hand-written scenarios across voice calls, messages, videos, and web notices.
- Players tap the exact evidence instead of only guessing “scam” or “safe.”
- Every round asks for the safest next action, such as calling a saved number or opening an official app independently.
- Two legitimate scenarios teach players not to treat every message as fraud.
- English and Arabic/RTL interfaces, large touch targets, visible keyboard focus, reduced-motion support, and no account or tracking.
- Score-specific share pages, five Open Graph score bands, and a downloadable PNG result card.

All people, businesses, URLs, and situations in the game are fictional and safe. No answers leave the browser; only the interface-language preference is stored locally.

## Run locally

No dependencies or build step are required. Serve the directory with any static HTTP server:

```bash
python -m http.server 4173 --directory .
```

Then open `http://127.0.0.1:4173`.

## Verify

```bash
npm test
npm run check
npm run test:browser
```

The browser test requires Playwright and Chrome. It runs the complete eight-round flow with perfect answers, checks scoring, Arabic/RTL, score-card download, mobile/desktop overflow, and JavaScript page errors. Screenshots are written to the ignored `test-results/` directory.

To test a deployed version:

```bash
GAME_URL=https://abdallah038.github.io/scam-drill/ npm run test:browser
```

## Regenerate Open Graph assets

Requires Python 3 and Pillow:

```bash
python scripts/generate_og.py
```

This creates `assets/og.png` and five static score-band share pages under `share/0/` through `share/4/`. Because the site is static, each share page has a real URL and a pre-generated 1200×630 image that social crawlers can read without executing JavaScript.

## Project structure

- `index.html` — accessible game and result screens
- `styles.css` — responsive Claymorphism interface and RTL support
- `app.js` — interaction, feedback, sharing, and score-card rendering
- `game.js` — pure scoring, ranking, run-shuffling, and validation functions
- `scenarios.js` — bilingual scenario pack
- `tests/` — unit and browser regression tests
- `assets/` — favicon and main Open Graph image
- `share/` — score-band Open Graph pages

## Deployment

This is a static site. Publish the repository root with GitHub Pages, Cloudflare Pages, Netlify, or any static host. The canonical deployment is:

https://abdallah038.github.io/scam-drill/

## License

MIT. See [LICENSE](LICENSE).
