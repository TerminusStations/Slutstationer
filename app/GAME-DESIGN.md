# Slutstationer — the storytelling game

A co-writing game for two players. Both write the same story, taking turns,
and each finishes with a reading experience that is genuinely new to them.

## Concept

Two authors — people who know each other, or two strangers matched by the
platform — build one story in alternating turns. The game's core tension:

- **As author** you steer, respond, and set up the other player.
- **As reader** you get the one thing no story can normally give you: text
  you have never seen, written for you by someone who was writing for
  themselves too.

The name fits the fiction: the story is a line, the chapters are stations,
and every game ends at a terminus — the story stops where it stops.

## The loop

1. **Setup** — title, number of chapters (the "line length"), and mode.
2. **Turn** — each chapter, the active author draws a *station card* (a
   constraint or spark) and writes their passage.
3. **Handoff** — control passes to the other author.
4. **Terminus** — after the final chapter, the complete story is revealed
   and can be read start to finish, exported, and (later) published to the
   Slutstationer archive.

## Station cards

Each turn draws one card. Cards come in three decks:

- **Scene** — "the last departure of the night", "a platform nobody waits on".
- **Constraint** — "no dialogue allowed", "one sentence must be exactly seven words".
- **Object** — "a ticket for a train that never ran", "someone else's coat".

A card may be **rerolled once** per turn. Constraints are advisory in the
prototype; in the published game the reader rates whether the author honoured
the card, and ratings feed a small reputation score.

## Modes

- **Blind (default)** — while writing, you see nothing of what the other
  author wrote. Only at the terminus do you read the whole story. Maximum
  surprise, and the game's signature mode.
- **Open** — you read everything written so far before your turn. For pairs
  who want to write tightly together instead.

## Pairing (full game, not in prototype)

- **Known pair** — share an invite link.
- **Randomised** — matchmaking queue. Optional affinity filter (language,
  mood tags). Moderation and reporting are mandatory before launch.

## Prototype scope

This folder contains a dependency-free browser prototype:

- pass-and-play on one device (two named authors share the screen),
- blind and open modes,
- station cards drawn per turn with one reroll,
- terminus reading view with Markdown export,
- state persisted in localStorage, one story at a time.

Deliberately out of scope for the prototype: accounts, real-time sync,
matchmaking, moderation, comments/ratings. Those need a backend and are
listed in the roadmap below.

## Roadmap

1. **Prototype (this)** — validate the loop with real pairs, pass-and-play.
2. **PWA** — installable, offline-friendly, shareable story links.
3. **Backend** — accounts, story rooms, turn sync (WebSockets or polling),
   matchmaking queue, notifications.
4. **Trust & safety** — content moderation on submitted text, blocking,
   reporting. Non-negotiable before randomised pairing.
5. **Archive integration** — finished stories can be submitted to the
   Slutstationer zine archive with both authors' consent and shared credit.
