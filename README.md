<p align="center">
  <img src="public/assets/img/favicon.svg" width="72" height="72" alt="HUBer logo">
</p>

<h1 align="center">HUBer Documentation</h1>

<p align="center">
  The buyer-facing manual for <strong>HUBer</strong> - a complete Django local directory platform
  with a block-based Content Studio, Email Studio, commerce, services and a staff console.
</p>

<p align="center">
  <a href="https://huber.dakidarts.com"><img alt="Documentation" src="https://img.shields.io/badge/docs-huber.dakidarts.com-ef2d4e"></a>
  <a href="https://demo-huber.dakidarts.com"><img alt="Live demo" src="https://img.shields.io/badge/demo-demo--huber.dakidarts.com-120851"></a>
  <a href="https://dakidarts.com/shop/huber/"><img alt="Buy HUBer" src="https://img.shields.io/badge/buy-dakidarts.com-2ea44f"></a>
  <img alt="Django" src="https://img.shields.io/badge/Django-5.2-0C4B33?logo=django&logoColor=white">
  <img alt="Python" src="https://img.shields.io/badge/Python-3.11%2B-3776AB?logo=python&logoColor=white">
  <img alt="Screenshots" src="https://img.shields.io/badge/screenshots-captured%20from%20the%20app-ef2d4e">
</p>

![HUBer home page, light theme](public/assets/img/home-light.png)

---

## What this repository is

This is the source of the published HUBer manual. It is a static HTML site -
no build step is required to serve it - and it is kept in its own Git
repository, separate from the HUBer application checkout.

| | |
| --- | --- |
| **Live manual** | <https://huber.dakidarts.com> |
| **Live demo** | <https://demo-huber.dakidarts.com> |
| **Buy HUBer** | <https://dakidarts.com/shop/huber/> |
| **Product** | HUBer - the complete Django local directory platform |
| **Companies** | Dakid Arts |

## What the manual covers

- **Overview** - what HUBer is, editions, and what ships in the box.
- **Features** - the full surface area: directory, shop, services, journal, CMS, console.
- **Installation** - requirements, environment, database, first run and seeding.
- **Customizing** - dynamic branding, theme tokens, navigation and settings.
- **Content Studio** - the block editor, section library, reusable sections, revisions.
- **Console** - the staff dashboard, moderation, analytics, media, payouts.
- **Directory, members, commerce, Email Studio** - the public apps in depth.
- **Deployment** - gunicorn, nginx, TLS, media and backups.
- **Licensing** - Dakidarts LicenseHub activation and the three editions.

## Screenshot gallery

Every screenshot is captured from the running application by
`scripts/capture_docs.py` - nothing here is mocked or hand-drawn.

| Public directory | Listing detail |
| --- | --- |
| ![Listings](public/assets/img/listings.png) | ![Listing detail](public/assets/img/listing-detail.png) |

| Content Studio | Email Studio |
| --- | --- |
| ![Content Studio editor](public/assets/img/studio-editor.png) | ![Email Studio](public/assets/img/email-studio.png) |

| Staff console | Vendor dashboard |
| --- | --- |
| ![Staff console dashboard](public/assets/img/console-dashboard.png) | ![Vendor dashboard](public/assets/img/vendor-dashboard.png) |

| Analytics | Media library |
| --- | --- |
| ![Analytics](public/assets/img/analytics.png) | ![Media library](public/assets/img/media-library.png) |

| Shop | Services |
| --- | --- |
| ![Products](public/assets/img/products.png) | ![Services](public/assets/img/services.png) |

| Journal | Dark theme |
| --- | --- |
| ![Blog](public/assets/img/blog.png) | ![Home, dark theme](public/assets/img/home-dark.png) |

<p align="center"><img src="public/assets/img/home-mobile.png" width="320" alt="HUBer on a phone"></p>

## Regenerate the site

The HTML is generated from `scripts/build_documentation.py` and
`scripts/docs_assets/` in the main HUBer checkout. Do not hand-edit the
generated pages.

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
the saved snapshots with headless Chrome into `public/assets/img/`. Run it again
whenever a source surface changes.

## Publish

Serve `public/` as a static site behind nginx (the deployment config in
`deploy/nginx.conf` points `huber.dakidarts.com` at
`/home/dakid/djapps/huber/documentations/public`), or push to GitHub Pages /
Cloudflare Pages.

```bash
GIT_SSH_COMMAND='ssh -o Hostname=ssh.github.com -p 443' git push -u origin main
```

## Structure

```
public/
  index.html, features.html, installation.html, customizing.html,
  content-studio.html, console.html, directory.html, email-studio.html,
  members.html, commerce.html, deployment.html, licensing.html, 404.html
  assets/docs.css, assets/docs.js
  assets/img/*.png            captured screenshots
  robots.txt, sitemap.xml
README.md                     this file
```

## Style

- Screenshots always come from the capture script, never from design mockups.
- Pages are generated; edit the source in `scripts/docs_assets/pages/` instead.
- The site is static, self-contained and works without JavaScript for reading
  (search, lightbox and the theme toggle are progressive enhancements).
