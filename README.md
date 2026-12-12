# HUBer documentation site

Buyer-facing documentation for [HUBer](https://huber.dakidarts.com), the
complete Django local directory platform.

- Live: <https://huber.dakidarts.com>
- Demo: <https://demo-huber.dakidarts.com>
- Buy: <https://dakidarts.com/shop/huber/>

This directory is its own Git repository. The HTML is generated from
`scripts/build_documentation.py` and `scripts/docs_assets/` in the main HUBer
checkout - do not hand-edit the generated pages.

## Regenerate

```bash
cd /path/to/huber
.venv/bin/python scripts/build_documentation.py
```

## Refresh screenshots

Screenshots are captured from the running application, never mocked:

```bash
cd /path/to/huber
.venv/bin/python scripts/capture_docs.py
.venv/bin/python scripts/build_documentation.py
```

The capture script boots a development server on a free port, renders each
surface with the Django test client (signed in where needed), then screenshots
the saved snapshots with headless Chrome into `public/assets/img/`.

Run it again whenever a source surface changes.

## Publish

Serve `public/` as a static site behind nginx (the deployment config in
`deploy/nginx.conf` points `huber.dakidarts.com` at
`/home/dakid/djapps/huber/documentations/public`), or push to GitHub Pages /
Cloudflare Pages.

## Structure

```
public/
  index.html, features.html, installation.html, customizing.html,
  content-studio.html, console.html, directory.html, email-studio.html,
  members.html, commerce.html, deployment.html, licensing.html, 404.html
  assets/docs.css, assets/docs.js, assets/img/*.png
  robots.txt, sitemap.xml
```
