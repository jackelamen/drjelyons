# drjelyons.com

Static site for Dr. James E. Lyons, Sr. and his memoir *From the Projects to the Presidencies*. No build step, no framework — plain HTML/CSS/JS, deployable anywhere that serves static files.

## Design

Commencement gravitas: a two-voice type system standing in for the book itself. **Cinzel** — inscriptional Roman capitals — carries titles, the wordmark, the six-university honour roll, and drop caps: the monumental, carved-in-stone voice. **Source Serif 4 italic** carries his own words — narrative asides, the Chapter Nine pull quote: the personal voice. Ivory paper, oxblood and gold sampled directly from the book jacket. Both served from Google Fonts.

(An earlier pass used Cinzel Decorative for the wordmark to match the original site's logo font, but its ornamental swashes read as fussy rather than dignified at nav size — restrained Cinzel, shared with the rest of the site, replaced it.)

Page order:

1. **Hero** — book title set to echo the physical cover's typography
2. **Introduction** — synopsis with drop caps and editorial photo spreads
3. **Six Presidencies** — numbered honour roll, the headline achievement
4. **Chapter Nine pull quote** — full-bleed dark
5. **The Author** — portrait plus first-person bio
6. **The Archive** — masonry photo gallery with lightbox
7. **Order the Memoir** / **Contact** / footer

## Structure

```
index.html            one-page site
buy.html              "Buy the Book" page (mirrors the old /404 destination)
assets/css/style.css
assets/js/main.js
assets/img/
  book-cover.jpg      3-D cover render (rust backdrop baked in — see note below)
  cover-flat.jpg      flat cover art (unused; kept for reference)
  young-james.jpg     childhood portrait
  speaking.jpg        speaking with the memoir in hand
  author-portrait.jpg author portrait
  gallery/            19 archive photographs
```

### Notes for future edits

- **Gallery** — the photo list lives in the `PHOTOS` array at the top of the gallery section in `assets/js/main.js`, with intrinsic width/height per image to prevent layout shift. To add a photo: drop it in `assets/img/gallery/` and add an entry with its real pixel dimensions.
- **`.plate-fade`** — `book-cover.jpg` ships with a rust studio backdrop baked into the image. Rather than a hard-edged rectangle, a radial CSS mask feathers its edges so the book floats in the surrounding gradient. If you ever get a transparent-background PNG of the cover, drop the `plate-fade` class.
- **Contact form** — posts to Formspark (`https://submit-form.com/aulqt9AgT`) via `fetch`, with a honeypot field for spam. Change the `action` on `#contactForm` if the form ID ever changes.
- **Accessibility** — skip link, focus-visible rings, keyboard-navigable lightbox with focus trapping and Escape/arrow keys, and a full `prefers-reduced-motion` fallback.

## Deploying to Vercel (recommended)

1. Push this folder to a GitHub repo.
2. Vercel → **New Project** → import the repo → framework preset **"Other"**. No build command, no output directory — it's already static.
3. Add `drjelyons.com` under the project's Domains tab and follow the DNS records it gives you.

Or from this folder:

```bash
npx vercel --prod
```

## Deploying to Hostinger

Upload the *contents* of this folder (not the folder itself) to `public_html` via File Manager or SFTP. Nothing server-side is required.

## Local preview

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.
