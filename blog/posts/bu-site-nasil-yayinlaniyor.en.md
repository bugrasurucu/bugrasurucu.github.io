---
title: How this site is published
date: 2026-12-19
summary: No server, no cost, and a small pipeline that checks itself on every push. GitHub Pages, GitHub Actions and a few lines of Node.
---
I didn't want to rent a server, patch it and renew its certificate for a personal site. This site is plain HTML, CSS and a little JavaScript, and publishing it costs nothing. Like any DevOps job, though, it has a pipeline that checks it before it goes live.

## The parts

| Part | What it does |
|------|--------------|
| GitHub Pages | Serves the site over HTTPS for free |
| GitHub Actions | Checks and publishes on every push |
| html-validate | Catches HTML mistakes before they ship |
| Node scripts | Build the Medium list, GitHub projects, the blog and the sitemap |
| GoatCounter | A visitor counter with no cookies and no personal data |

## The pipeline

The workflow has two jobs. The first, `check`, validates the HTML and makes sure every file the site needs is in the repository. If one is missing, nothing is published.

The second, `deploy`, runs only if the check passes. It reads my Medium RSS feed and my public GitHub repositories to refresh both lists, turns this blog's Markdown files into HTML, writes `sitemap.xml`, and uploads everything to Pages.

```yaml
on:
  push:
    branches: [main]
  schedule:
    - cron: "0 6 * * *"
```

Thanks to the scheduled trigger, a new Medium post or a new GitHub project shows up the next morning without a push. If Medium can't be reached, the last committed list is used and the site still ships.

## Why no framework

For a portfolio, a build step, dependency updates and a `node_modules` folder cause more work than they save. The Markdown converter this blog needs is under a hundred lines and downloads no packages. Fewer parts, fewer things to break.

## Is it up

A separate workflow checks the home page, the blog, the project page and the sitemap every 30 minutes. If one stops answering, it opens an issue assigned to me and GitHub sends an email. When the site is back, the issue closes itself. The badge at the bottom of the page shows the status.

## Scores

It scores 100 in all four Lighthouse categories on mobile. Two changes were enough: loading the font from the site itself instead of another server, and fixing the contrast of light text on the amber background.

The whole source is [on GitHub](https://github.com/bugrasurucu/bugrasurucu.github.io).
