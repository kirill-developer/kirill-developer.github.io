# Kirill Izmikov — Personal Website

Live site: **https://kirill-developer.github.io/**

Zero-dependency, zero-build static portfolio and executive CV site hosted on GitHub Pages.

## Architecture

```text
.
├── index.html                  # Semantic HTML5 markup, SEO, OpenGraph, 6-node @graph JSON-LD
├── 404.html                    # Branded error page (root-relative paths for nested routes)
├── .nojekyll                   # Disable Jekyll processing on GitHub Pages
├── manifest.webmanifest        # Web app manifest
├── llms.txt                    # Machine-readable summary for AI search (llmstxt.org)
├── robots.txt                  # Crawler directives (incl. AI search bots) & sitemap reference
├── sitemap.xml                 # Primary URLs, blog posts & CV PDF sitemap
├── css/
│   ├── tokens.css              # Design tokens (Nordic Architectural Light & Deep Fjord Dark)
│   ├── base.css                # Cascade reset, typography, accessibility utilities
│   ├── layout.css              # Grid systems, sticky header, responsive sections
│   ├── components.css          # Cards, timeline, buttons, dialogs, toast, theme toggle
│   └── blog.css                # Writing section, blog index, article prose & chart frames
├── blog/
│   ├── index.html              # Writing / Engineering Notes index
│   ├── nonattention-token0-watchdog.html  # Post #01: Token0 Watchdog benchmark
│   ├── feed.xml                # RSS 2.0 feed
│   └── assets/                 # Article charts and figures
├── js/
│   ├── data.js                 # Structured project case-study data
│   ├── theme.js                # Persistent light/dark theme controller
│   ├── interactive.js          # Filters, native <dialog> modals, scroll-spy, reveals, copy-email, Oslo clock
│   └── main.js                 # ES module entry point
└── assets/
    ├── avatar.jpg              # Portrait (460×460 JPEG)
    ├── favicon.svg             # Monogram favicon
    ├── og-card.svg             # OpenGraph source vector (1200×630)
    ├── og-card.png             # Rasterized OpenGraph / social preview card (1200×630 PNG)
    ├── resume.json             # Structured JSON Resume v1.0.0
    └── Kirill_Izmikov_CV.pdf   # Current executive CV PDF
```

## Local Preview

Serve locally with Python's built-in HTTP server:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8765/](http://127.0.0.1:8765/).

## Updating the CV PDF

Replace `assets/Kirill_Izmikov_CV.pdf` in place, keeping the exact filename so all download links, the inline PDF preview modal, and `sitemap.xml` stay intact:

```bash
cp /path/to/new-cv.pdf assets/Kirill_Izmikov_CV.pdf
```

Note: Keep personal phone numbers inside the attached PDF rather than exposing them in public HTML markup.

## Publishing a New Blog Post

1. Add the article HTML under `blog/<slug>.html` (with root-relative `/css/...`, `/js/main.js`, and `/assets/...` paths) and place any charts under `blog/assets/<slug>/`.
2. Add the new entry card to `blog/index.html`.
3. Feature or update the latest entry in the `#writing` section of `index.html`.
4. Append an `<item>` to `blog/feed.xml` (and verify XML well-formedness).
5. Add the article `<url>` with `<lastmod>` to `sitemap.xml`.
6. Link the post under `## Technical Writing` in `llms.txt`.

## Optional Custom Domain (`kirillizmikov.com`)

To serve this site on a custom domain via GitHub Pages:

1. Add a `CNAME` file at the repository root containing:
   ```text
   kirillizmikov.com
   ```
2. Configure DNS records at your registrar:
   - Apex domain (`@`) `A` records pointing to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`), or
   - `www` `CNAME` record pointing to `kirill-developer.github.io`.
3. Enable **Enforce HTTPS** in repository **Settings → Pages**.
4. Update canonical URLs, `og:url`, `og:image`, JSON-LD URLs, `robots.txt`, and `sitemap.xml` to match the custom domain.
