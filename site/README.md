# Slutstationer — website

Static site for slutstationer.com — a zine archive and rental storefront for
original photo and video works, with an age gate and draft legal pages.

Zero dependencies. Plain HTML/CSS/JS with JSON content data. Runs on any static
host (GitHub Pages, Netlify, Cloudflare Pages) or locally.

## Run locally

```sh
cd site
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly from the filesystem also works in most browsers,
but the local server is recommended so the JSON data loads reliably.

## Structure

```
index.html          Landing page + age gate + latest zines
archive.html        Zine archive with search + year filter
rentals.html        Rental catalog with search + type filter
legal/
  terms.html            Terms of Service (draft)
  acceptable-use.html   Content policy (draft)
  rental-license.html   Plain-language rental agreement (draft)
assets/
  css/styles.css    Dark editorial theme
  js/main.js        Age gate, data loading, rendering, filtering
  img/placeholder.svg   Placeholder cover art
data/
  zines.json        Archive entries (id, title, creator, year, themes, mature…)
  rentals.json      Rental listings (type, size, rentalDays, priceEur, tags…)
```

Content is edited directly in `data/*.json`. Fields with `"mature": true` get an
18+ badge in the UI.

## Roadmap

1. **Domain** — recover Slutstationer.com from the registrar (see checklist below).
2. **Content** — replace placeholder covers and sample data with real zines/listings.
3. **Hosting** — pick a host that permits adult-adjacent artistic content; confirm
   policy in writing before publishing explicit material.
4. **Payments + delivery** — real checkout with expiring, per-buyer watermarked
   download links (the current rental model description).
5. **Age verification** — the localStorage age gate is cosmetic. Hosting/payment
   partners for adult content typically require a real age-verification solution;
   plan for this before launch.
6. **Backend** — when accounts, uploads, and payments are needed, move from static
   JSON to a small API + database.
7. **Slutstationer app** — separate co-writing storytelling game; keep its code in
   its own repository.

## Domain recovery checklist

1. Identify the registrar account (e.g. one.com). Find any invoice, welcome
   email, or bank/card statement showing the original purchase.
2. Contact registrar support (chat/phone is fastest) and request account
   recovery. Have ready: the domain name, approximate purchase date, payment
   details (last 4 digits, billing address), and photo ID if asked.
3. Ask them to update the account email to a new address you control, then reset
   the password.
4. Once recovered, immediately: enable 2FA, add a recovery email and phone,
   verify WHOIS/registrant details, and check the domain's auto-renew and expiry
   date.
5. If the registrar cannot restore access, escalate via their complaint route or
   the ICANN registrar complaint process — ownership proof via payment records is
   usually decisive.

## Legal notes

The pages under `legal/` are structural drafts with `[placeholders]` — not legal
advice. Before launch, at minimum: fill in operator identity (EU requires
impressum-style disclosure), governing law, payment/VAT treatment, and have the
age-verification and consent-record workflow reviewed against the rules of the
host and payment provider you choose.
