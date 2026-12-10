# cognifinch website

Marketing website for **cognifinch**, a software, app and web development company.
Plain HTML, CSS and JavaScript. No build step and no frameworks, so it can be hosted anywhere (GitHub Pages, Netlify, Vercel, cPanel, S3).

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | All page content and sections |
| `css/style.css` | Design tokens (colours, fonts), layout and every animation |
| `js/main.js` | Hero particle flock, rotating headline, scroll effects, carousel, tabs, contact form |
| `assets/favicon.svg` | Finch favicon |

## Layout

The page is full width. Header, every section and the footer share the same left and right edge, and everything inside snaps to one four-column grid, so headings, cards, the form and the footer columns line up down the whole page.

Four values at the top of `css/style.css` control it:

| Setting | What it does |
| --- | --- |
| `--pad` | The gutter between the screen edge and the content (4% of the screen width, never less than 20px) |
| `--gap` | The space between columns and cards |
| `--max` | Where the content stops growing on ultrawide screens and centres instead |
| `html{font-size}` | Text, spacing and cards stay at normal size up to 1440px wide, then grow together with the screen (about 1.35x at 2240px, 1.5x at 2560px) so large monitors are filled instead of showing a small page in the middle |

The product carousel and the process strip run past the screen edge on purpose: the first card starts on the left gutter and the last one finishes on the right gutter.

## Animations

- **Preloader**: the finch logo draws itself, the beak pops in, then the screen lifts away.
- **Hero flock**: about 1,000 particles form the finch, then morph into a phone, browser, dashboard and AI chip, in sync with the rotating word in the headline. Particles scatter away from the cursor or finger.
- **Rotating headline**: letters flip in and out one at a time, with a hand-drawn underline.
- **Masked text reveals** on every section heading, plus staggered fade-ups for cards.
- **Line icons draw themselves** when service cards scroll into view; cards have a cursor-following glow.
- **Counters** count up in the "What you can count on" band.
- **Live product mockups**: a delivery route, a dashboard chart, an AI chat, a storefront and a booking calendar animate while visible.
- **Pinned horizontal process**: the section locks in place while a finch flies along a path and lights up each stage (falls back to a simple grid of cards on small screens).
- **Two-way tech marquee**, magnetic buttons, custom cursor ring, scroll progress bar, header that hides on scroll down, and a circular-wipe mobile menu.
- Animations play for every visitor. To switch them off for visitors whose system asks for reduced motion, set `RESPECT_REDUCED_MOTION = true` at the top of `js/main.js`. Light and dark modes follow the visitor's system.

## Things to update before going live

1. **Email address**: `hello@cognifinch.co` appears in `index.html` (menu, contact list, footer, JSON-LD, and the form's `data-email`). Replace it with your real address.
2. **Contact form delivery**: set `data-endpoint` on `<form id="form">` to a form service URL (for example Formspree, Basin or your own API). Without it, the form opens the visitor's email app with the enquiry pre-filled.
3. **Commitment figures**: the four numbers in the "What you can count on" band (`data-count` in `index.html`) are placeholders. Change them to promises you are happy to make.
4. **Content lists**: industries, technology tabs and the marquee are plain arrays at the top of `js/main.js`.
5. **Optional**: add social links to the footer, a phone number and office address, and an Open Graph image (`og:image`).
