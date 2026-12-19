// Shared header, footer and <head> for pages outside the home page.
export const SITE = "https://bugrasurucu.github.io";
export const V = "12";

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Text in both languages: page.js shows the one that matches <html lang>.
export const bi = (en, tr) => `<span class="l-en">${en}</span><span class="l-tr">${tr}</span>`;

export function head({ title, description, path, type = "website", extra = "", active = "" }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${SITE}${path}">
  <meta name="theme-color" content="#cfe3f3">
  <meta name="color-scheme" content="light dark">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="${type}">
  <meta property="og:url" content="${SITE}${path}">
  <meta property="og:image" content="${SITE}/og.png">
  <meta name="twitter:card" content="summary_large_image">
  <script>
    (function () {
      var t = localStorage.getItem("theme");
      if (t === "dark" || t === "light") document.documentElement.dataset.theme = t;
      var l = localStorage.getItem("lang") || ((navigator.language || "").toLowerCase().indexOf("tr") === 0 ? "tr" : "en");
      document.documentElement.lang = l;
    })();
  </script>
  <link rel="icon" href="/favicon.svg?v=4" type="image/svg+xml">
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="apple-touch-icon" href="/images/apple-touch-icon.png">
  <link rel="alternate" type="application/rss+xml" title="Buğrahan Sürücü, blog" href="/blog/feed.xml">
  <link rel="preload" href="/fonts/gabarito-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/styles.css?v=${V}">
  <script data-goatcounter="https://bugrasurucu.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
${extra}</head>
<body>
  <a class="skip" href="#main">${bi("Skip to content", "İçeriğe geç")}</a>
  <header class="top">
    <a class="brand" href="/">
      <img class="brand-mark" src="/logo.svg?v=4" alt="" width="36" height="36">
      <span>Buğrahan Sürücü</span>
    </a>
    <nav aria-label="Site">
      <a href="/#work">${bi("Work", "Deneyim")}</a>
      <a href="/#projects"${active === "projects" ? ' aria-current="page"' : ""}>${bi("Projects", "Projeler")}</a>
      <a href="/#writing">${bi("Writing", "Yazılar")}</a>
      <a href="/blog/"${active === "blog" ? ' aria-current="page"' : ""}>Blog</a>
      <a href="/#contact">${bi("Contact", "İletişim")}</a>
    </nav>
    <div class="tools">
      <button class="tbtn" type="button" id="term-open" aria-label="Open terminal" title="Terminal ( \` )">&gt;_</button>
      <button class="theme" type="button" id="theme" aria-label="Switch to dark mode" aria-pressed="false">
        <svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.5 8.5 0 1 0 11.5 11.5Z"/></svg>
        <svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></svg>
      </button>
      <button class="lang" type="button" id="lang" aria-label="Türkçe'ye geç">TR</button>
    </div>
  </header>
`;
}

export function foot(scripts = []) {
  return `    <footer class="foot">
      <p>© 2026 Buğrahan Sürücü</p>
      <p><a href="/">${bi("Back to the home page", "Ana sayfaya dön")}</a></p>
    </footer>
  </main>
  <script src="/page.js?v=${V}"></script>
  <script src="/extras.js?v=${V}"></script>${scripts.map((x) => `\n  <script src="${x}?v=${V}"></script>`).join("")}
</body>
</html>
`;
}
