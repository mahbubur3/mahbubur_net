# mahbubur.net

Personal site of Mahbubur Rahman. Plain HTML, CSS and JavaScript: no framework, no build step.
Hosted on Cloudflare Workers (static assets); every push to `main` deploys automatically.

## Files

```
wrangler.jsonc        Cloudflare config: serves ./public, uses 404.html for unknown pages
public/               THE WEBSITE (everything in here is public)
  index.html          page shell: meta tags, link-preview tags, loads CSS + JS
  404.html            "page not found"
  css/style.css       all styling (light + dark follow the visitor's system setting)
  js/config.js        YOUR CONTENT: intro, about, projects, experience, education
  js/main.js          renders the page from config.js; navigation; GitHub dates
  fonts/              Bricolage Grotesque, self-hosted (SIL Open Font License)
  og-image.png        1200x630 image shown when the link is shared
  favicon.svg, apple-touch-icon.png
  robots.txt, sitemap.xml
  _headers            security + cache headers (Cloudflare reads this file)
```

To change what the site says, edit `public/js/config.js`, then commit and push.
If you change your name or role, also update the text in `index.html`'s `<head>`
and `og-image.png`, since link previews don't run JavaScript.

## Preview locally

```
npx wrangler dev          # closest to the live site (headers, 404 page)
# or
cd public && python3 -m http.server 8000
```

Fonts don't load if you double-click `index.html` (browsers block them on `file://`).

## Roadmap

1. **Foundation + intro** (done)
2. **About, experience, education, certifications** (done)
3. **Projects** (done): repo update dates load live from GitHub
4. **Polish** (done): link previews, search tags, 404 page, security headers.
   Lighthouse (mobile): performance 99, accessibility 100, SEO 100
5. **Go live** (this step): GitHub repo, then Cloudflare Workers, then `mahbubur.net`.
   Only website records change; email (MX/TXT) records stay untouched.
