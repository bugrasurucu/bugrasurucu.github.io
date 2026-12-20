<p align="center">
  <a href="https://bugrasurucu.is-a.dev"><img src="logo.svg" width="96" height="96" alt="Buğrahan Sürücü as a toy figure in a suit"></a>
</p>

<h1 align="center">bugrasurucu.is-a.dev</h1>

<p align="center">
  The personal site of Buğrahan Sürücü, DevOps Engineer. Plain HTML, CSS and a little JavaScript, checked and deployed by GitHub Actions.
</p>

<p align="center">
  <a href="https://bugrasurucu.is-a.dev"><b>Open the site</b></a>
</p>

<p align="center">
  <a href="https://github.com/bugrasurucu/bugrasurucu.github.io/actions/workflows/deploy.yml"><img src="https://github.com/bugrasurucu/bugrasurucu.github.io/actions/workflows/deploy.yml/badge.svg" alt="Deploy"></a>
  <a href="https://github.com/bugrasurucu/bugrasurucu.github.io/actions/workflows/uptime.yml"><img src="https://github.com/bugrasurucu/bugrasurucu.github.io/actions/workflows/uptime.yml/badge.svg" alt="Uptime"></a>
  <img src="https://img.shields.io/badge/Lighthouse-100%20%2F%20100%20%2F%20100%20%2F%20100-2fa84f" alt="Lighthouse 100 for performance, accessibility, best practices and SEO">
</p>

## What is on it

- **Home page:** work history (as a timeline or as a `git log`), projects, skills, writing and a contact form. English and Turkish, picked from the browser language with a toggle.
- **Blog** at `/blog/`, with posts in both languages and an RSS feed.
- **Project pages**, such as `/projects/orbitron/`.
- **A playground:** a terminal (press `` ` ``), an "Ask me" box that answers from the CV in the browser, a live DevOps panel built from this repo's Actions runs (`/status/`), a small game (`/play/`), an architecture lab (`/lab/`) and a 3D server room (`/datacenter/`).
- **Works offline** as an installable app (service worker and web manifest).

There is no framework and no package to install. The pages that are generated come from small Node scripts with no dependencies.

## How it is built and shipped

```mermaid
flowchart LR
  push([push to main]) --> build[Node scripts<br/>blog, project pages, sitemap, RSS]
  daily([every morning]) --> build
  build --> check[html-validate]
  check --> pages[GitHub Pages]
  pages --> domain[bugrasurucu.is-a.dev]
  cron([every 30 min]) --> uptime[uptime check] -->|down| issue[opens an issue]
```

| File | Job |
| --- | --- |
| `.github/workflows/deploy.yml` | Builds, validates and publishes on every push and every morning |
| `.github/workflows/uptime.yml` | Checks the main pages every 30 minutes and opens an issue if one is down |
| `scripts/blog.mjs` | Blog pages, RSS and `sitemap.xml` from `blog/posts/*.md` |
| `scripts/orbitron.mjs` | The Orbitron project page |
| `scripts/extras-pages.mjs` | Status, play, lab, data center and offline pages |
| `scripts/github.mjs` | Refreshes `repos.json`, the "more on GitHub" list |
| `scripts/medium.mjs` | Refreshes `writing.json` from the Medium feed |
| `scripts/site-parts.mjs` | Shared header, footer and the cache version |

## Run it locally

```bash
mkdir -p _site
cp -R index.html styles.css main.js page.js extras.js status.js play.js lab.js dc.js sw.js manifest.webmanifest \
  favicon.svg logo.svg writing.json repos.json og.png robots.txt Bugrahan_Surucu_cv.pdf images fonts _site/
node scripts/blog.mjs _site && node scripts/orbitron.mjs _site && node scripts/extras-pages.mjs _site
python3 -m http.server 8765 -d _site
```

Then open http://localhost:8765.

## Writing a post

Add a Markdown file to `blog/posts/` and push.

```markdown
---
title: Title of the post
date: 2026-12-19
summary: One sentence shown in the list and in search results.
lang: en
---
Text goes here. Headings, lists, code, tables and links work.
```

The file name becomes the address: `docker-notes.md` is served at `/blog/docker-notes/`. For a post in both languages, write `docker-notes.en.md` and `docker-notes.tr.md`; both live at one address and the language toggle picks one. Files that start with `_` are drafts and are not published. An image goes on its own line as `![alt](/images/file.png =800x400 "caption")`.

## Maintenance notes

- **Cache version.** After changing CSS or JS, raise `V` in `scripts/site-parts.mjs`, the `?v=` numbers in `index.html` and the cache name in `sw.js` together.
- **CV per language.** The download buttons read the `CV` setting in `main.js`. A Turkish PDF only needs its file name there and in the deploy workflow's file lists.
- **Hiding a repo** from the "more on GitHub" list: give it the `no-portfolio` topic.
- **Scheduled workflows** stop after 60 days without a commit. GitHub sends an email first, and one click turns them back on.
- **Domain.** `bugrasurucu.is-a.dev` is a free subdomain from [is-a.dev](https://is-a.dev). Its record is in `is-a-dev/bugrasurucu.json`, and `CNAME` tells GitHub Pages to use it.

## Credits

The typeface is Gabarito (SIL Open Font License). Skill logos come from [Simple Icons](https://simpleicons.org) (CC0); the brands belong to their owners.
