# The Lost Page Bureau — a 404 page people will never forget

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
**404 Hackathon (hax.baby) · Team VitalOrbit India · Built 29–30 Nov 2026, inside the hack window**

## What it is

A tiny fictional office — **The Lost Page Bureau** — that tracks down web pages which wandered off. The site has a home page, an About page and an Exhibit Hall. One link is broken **on purpose**: *"Exhibit 404: The Page That Walked Away"* points to `/exhibits/the-page-that-walked-away`, a route that does not exist — and that is where the 404 page lives.

## The 404 page

- A **real error page**: any route that does not exist serves `404.html` with a genuine **HTTP 404** status (verified on the live deployment), not a 200 in costume.
- **A wanted poster** for the missing page, with its last-seen location and a reward: *one (1) way home*.
- **A game**: the `0` in the big `404` keeps running away from your cursor. Catch it three times and it confesses — the page was hiding inside the zero all along. Confetti, and the way home lights up. Touch users tap it; keyboard users Tab to it and press Enter — the game is fully playable without a mouse.
- **Helpfulness while lost**: a search box that searches the Bureau's real pages (and admits when the page you want is still missing), plus big *Take me home* and *Go back* buttons and a list of every real page.
- **Craft**: no external requests at all — system fonts, hand-written CSS and vanilla JS, so it loads fast anywhere. Semantic landmarks, `aria-live` game announcements, visible focus, good contrast, and `prefers-reduced-motion` respected (the zero stops running and the game is still completable).

## The deliberately broken link

- Home page → **“See the missing page”** → `/exhibits/the-page-that-walked-away`
- Exhibit Hall → **“Exhibit 404: The Page That Walked Away”** → same route
- That route does not exist, so it lands on the 404 page with a real 404 status.

## How to run it

Any static host works. Locally:

```bash
python3 -m http.server 8000
# open http://localhost:8000, then visit /exhibits/the-page-that-walked-away
```

On GitHub Pages, a missing route automatically serves `404.html` with HTTP status 404.

## The story

The brief said: build an original 404 page, a real error page, with one link broken on purpose. The idea came from the most annoying thing about being lost online — nobody ever tells you *where the page went*. So we invented the office that would care: a Bureau that files a missing-page report, prints a wanted poster, and still hands you a map home. The runaway zero is the joke at the centre: the error itself is the thing that ran away, and catching it is how you get found. Everything — the case-file styling, the stamp, the "reward: one way home" — follows from that one idea.

## AI tools used

- **Muse** (Meta's personal AI agent) helped write the code and copy during the hack window, from the author's brief. The idea, design direction, game mechanic and final decisions are the author's; the AI assistance is disclosed here, as the rules require.

## Files

| File | What it is |
|---|---|
| `index.html` | The Bureau's front desk (home page, with the broken link) |
| `about.html` | About the Bureau |
| `exhibits.html` | The Exhibit Hall — found pages, plus the missing one |
| `404.html` | The 404 page: wanted poster, runaway-zero game, search, way home |
| `style.css` | All styling, case-file look |
| `script.js` | Search + the runaway-zero game, no dependencies |

## Team

VitalOrbit India — Amartya Kushwaha (solo).

## Live deployment (verified 29 Nov 2026)

- **Live site:** https://iamartya15.github.io/lost-page-bureau/
- **The broken link (lands on the 404 page, real HTTP 404):** https://iamartya15.github.io/lost-page-bureau/exhibits/the-page-that-walked-away
- Verified with curl: home page returns 200; the broken route returns **HTTP 404** and serves this site's `404.html`; `style.css` and `about.html` return 200.
