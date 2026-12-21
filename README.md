# ROSHNEX static website

This project uses plain HTML, CSS and JavaScript. No build step or package install is required.

## Run locally

Open `index.html` directly, or serve the folder over HTTP for realistic navigation and browser testing:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

Upload the HTML, CSS, JS, sitemap and robots files to a static host. Configure the host to use `index.html` as its default document and `404.html` for missing pages. Update canonical and sitemap origins from `https://roshnex.com.np` if the production domain differs.

## Contact forms

Forms currently validate in the browser and explicitly state that they cannot deliver submissions. Before launch, connect them to a server-side endpoint or trusted form provider. Validate all fields server-side, add rate limiting and spam controls, and keep provider credentials in server environment variables. Never place SMTP/API secrets in these static files. Add the provider configuration to the hosting environment after choosing it.

## Content and assets

Update page content in its corresponding HTML file. The homepage hero uses `heroimage.png`, and the shared wordmark uses `logoicon.png` plus ROSH (black) and NEX (royal blue). The core service pages can be regenerated from `generate-static-pages.ps1`. Blog article pages are separate HTML files; `insights.html` controls the listing, search and category filters. Replace trainer portrait placeholders with supplied, consented images and descriptive alt text. Confirm business contact details before publishing them.

## Launch checklist

- Confirm domain and canonical URLs.
- Add verified contact details and a secure form endpoint.
- Review privacy, terms and cookie drafts with the organisation.
- Replace portrait placeholders and verify image rights.
- Configure hosting HTTPS, `404.html`, and Search Console ownership.
- Review all content and service descriptions with ROSHNEX.

## Search visibility

This project includes crawlable static page content, unique metadata, canonical hints, structured data, robots.txt and an XML sitemap. To become eligible for search, publish it on a reachable HTTPS domain, verify that domain in Google Search Console, submit the sitemap and use URL Inspection to request indexing. Search engines control crawling, indexing and rankings; no website can guarantee immediate appearance for a query. Confirm that the canonical host configured in the files is the final live domain before deployment.

Regenerate the sitemap after adding or removing pages:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\generate-sitemap.ps1
```

The generator reads canonical URLs from indexable HTML pages and uses each page file’s last modified date for `<lastmod>`.


Run powershell -NoProfile -ExecutionPolicy Bypass -File .\update-site-footer.ps1 to restore the shared footer across all static pages after content generation. The footer links the iFiCode Inclusive brand attribution to https://ificode.com/.

