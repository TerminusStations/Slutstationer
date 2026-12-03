# Slutstationer

Monorepo for the Slutstationer project: a zine archive and rental storefront
plus the Slutstationer co-writing storytelling game.

```
site/   slutstationer.com — zine archive + rental storefront (static site)
app/    Slutstationer — the co-writing storytelling game (prototype)
```

## Quick start

```sh
# website
cd site && python3 -m http.server 8000

# game prototype
cd app && python3 -m http.server 8080
```

Both are dependency-free: plain HTML/CSS/JS with JSON data, no build step.

## What's inside

- **site/** — landing page with 18+ age gate, zine archive (search + filters),
  rental catalog (video / photo sets, rental windows, watermark model), and
  draft legal pages (terms, content policy, rental license). Content lives in
  `site/data/*.json`. See [site/README.md](site/README.md).
- **app/** — playable pass-and-play prototype of the game: two authors write
  one story in alternating chapters; blind mode hides the other's text until
  the terminus; station cards steer each chapter. Design and roadmap in
  [app/GAME-DESIGN.md](app/GAME-DESIGN.md). See [app/README.md](app/README.md).

## Roadmap

1. Domain recovery for slutstationer.com (registrar support).
2. Replace placeholder covers/data with real content.
3. Hosting that permits adult-adjacent artistic content — confirm policy in
   writing before publishing explicit material.
4. Checkout + expiring, per-buyer watermarked downloads for rentals.
5. Real age verification (the current age gate is cosmetic).
6. Game: PWA → backend (rooms, turn sync, matchmaking) → moderation →
   archive submission for finished stories.

## Legal

All pages under `site/legal/` are structural drafts with `[placeholders]` —
not legal advice. Fill in operator identity, jurisdiction, payment/VAT
treatment and have the age-verification and consent-record workflow reviewed
against the chosen host's and payment provider's rules before launch.
