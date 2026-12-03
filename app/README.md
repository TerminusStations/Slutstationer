# Slutstationer — app prototype

Playable browser prototype of the Slutstationer co-writing game: two authors
take turns writing chapters of one story, with a blind mode where neither
sees the other's text until the terminus.

Read [GAME-DESIGN.md](GAME-DESIGN.md) for the full concept, station-card
decks, and the roadmap from pass-and-play prototype to online game.

## Run

```sh
cd app
python3 -m http.server 8080
# open http://localhost:8080
```

No dependencies, no build step. Works from `file://` in most browsers too.

## How to play

1. **New story** — title, two author names, number of chapters (4–12), mode.
2. Each chapter: the active author draws a **station card** (scene /
   constraint / object) — one reroll allowed — and writes.
3. **Blind mode** (default): you never see the other author's chapters while
   writing. **Open mode**: everything so far is visible.
4. After the final chapter, the **terminus** view reveals the whole story;
   export it as Markdown.
5. One story is kept at a time, persisted in `localStorage` — you can leave
   and resume.

## Prototype limitations

- Pass-and-play on a single device; no accounts, sync, or matchmaking.
- No content moderation — required before randomised pairing goes live.
- Station-card constraints are advisory (honour system).

## Next steps (see roadmap in GAME-DESIGN.md)

PWA packaging → backend (rooms, turn sync, matchmaking) → moderation &
reporting → submit finished stories to the Slutstationer archive.
