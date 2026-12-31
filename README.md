# Crimson Prints

Static website for Crimson Prints NFC business cards. No build step: plain HTML, CSS and JavaScript.
Live site: https://crimsonprints.vercel.app

## Pages (one file each)

| File | Page |
| --- | --- |
| `index.html` | Home |
| `design.html` | Card design catalogs |
| `editor.html` | Card editor (front and back previews, download, request) |
| `about.html` | About |
| `contact.html` | Contact form and FAQ |
| `404.html` | Page not found |

## Folders

- `css/` shared `base.css`, plus one stylesheet per page (`home`, `design`, `editor`, `about`, `contact`) and `cards.css` for the design cards.
- `js/` shared `shared.js` (theme, menu, entry details), `catalog.js` (the card designs), plus one script per page.
- `images/` logos and the social share image. `icons/` favicon and app icons.
- `vercel.json` clean URLs (`/about` instead of `/about.html`), security headers and caching.
- `sitemap.xml`, `robots.txt`, `site.webmanifest` for search engines and installs.

## Things to edit

- **Contact email:** change `email` at the top of `js/shared.js`. It is used by the contact form, the contact page and the "Request this card" button.
- **Card designs:** they live in `js/catalog.js` and are also written into `design.html` and `index.html` so they load instantly. If you change a design, update all three places (or ask Claude to regenerate the pages).
- **Domain:** if you add a custom domain, replace `https://crimsonprints.vercel.app` in the HTML files, `sitemap.xml` and `robots.txt`.
- **Colours:** the variables at the top of `css/base.css`.
