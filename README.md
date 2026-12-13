# SaboCutz Studio — Demo Site

Prospect demo built on the PowerStudio **barbershop** framework, using SaboCutz's own Google Maps photos (`assets/`).

## Preview

```bash
python3 -m http.server 5521   # then open http://localhost:5521
```

## Details used (from Google, Booksy and Instagram)

- 1247 Highway 8 (ON-8), Unit G, Stoney Creek, ON L8E 5G8 · (905) 643-4238
- Google 4.9 (62 reviews) · Booksy 5.0 (277 reviews)
- "Voted Hamilton Spectator's Best Barbershop" (from their Instagram bio)
- Booking goes to their existing Booksy page, which every "Book" button links to

## Confirm before going live

- `HOURS`: uses the Instagram bio (Tue–Sat 9–7). Google says "Opens 10 a.m. Tue", so check which is right.
- `SERVICES`: only the 1-hour detailed haircut ($50) has a public price; the other cards send people to Booksy for prices.
- Hamilton Spectator award: confirm the year and wording they want shown.
- `CONFIG.demoMode`: set to `false` to remove the "Concept website" ribbon. Also remove the `noindex` meta tag in `index.html` for the live site.

## Hosting (demo)

Lives at https://joshpower32.github.io/sabo-cutz-barbershop/ (repo `joshpower32/sabo-cutz-barbershop`, GitHub Pages from main / root).
`assets/share-card.jpg` is the 1200×630 link-preview image; the Open Graph tags in `index.html` point to it by absolute URL, so update them if the URL changes.

## Design

- Deep green and gold, taken from the studio's green walls, moss wall and yellow window logo
- Hexagon motif from their hex-light ceiling (favicon, brand mark)
- Photos are ~225px Google Maps thumbnails, so tiles stay small; get originals from Sabo (or Instagram) for the live build

## Legal pages, consent & accessibility (PowerStudio compliance kit)

Settings live in `site.json`. After editing it, rebuild the legal pages:

```bash
python3 ../../Frameworks/_compliance-kit/build.py .
```

- **Pages:** `privacy.html`, `terms.html`, `cookies.html`, `booking-policy.html`, `accessibility.html`, all linked in the footer with a **Cookie settings** button.
- **Cookie consent:** an opt-in banner where "Reject" is as prominent as "Accept", plus a preferences dialog (`consent.js`).

- **Modals and drawers** (`dialog-a11y.js`): focus moves in when they open, Tab stays inside, Esc closes them, focus returns to where you were, and the page behind can't be reached.
- **Accessibility:** passes an automated axe scan (WCAG 2.2 AA + best practices) with 0 violations, on desktop and mobile, on the home page and every legal page.

**Before going live:** the client must read and approve every policy (they're plain-language templates, not legal advice). Replace the placeholder business details and any sample testimonials. Set `"demo"` correctly in `site.json`, then rebuild.
