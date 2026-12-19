// Builds the blog and the sitemap into the folder given as the first argument (default _site).
// Posts are Markdown files in blog/posts/, with a small header:
//   ---
//   title: Post title
//   date: 2026-12-19
//   summary: One sentence for the list and for search results.
//   lang: tr
//   ---
// Files whose name starts with "_" are drafts and are skipped.
import { readFileSync, readdirSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { SITE, esc, bi, head, foot } from "./site-parts.mjs";

const out = process.argv[2] || "_site";
const dir = "blog/posts";

function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(esc(c)) - 1}\u0000`);
  s = esc(s)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, h) => /^(https?:\/\/|\/|#|mailto:)/.test(h.replace(/&amp;/g, "&")) ? `<a href="${h}">${t}</a>` : t);
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
}

export function markdown(src) {
  const lines = src.replace(/\r/g, "").split("\n");
  const html = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const fence = line.match(/^```(\w*)/);
    if (fence) {
      const body = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) body.push(lines[i++]);
      i++;
      html.push(`<pre><code${fence[1] ? ` class="language-${fence[1]}"` : ""}>${esc(body.join("\n"))}</code></pre>`);
      continue;
    }
    const h = line.match(/^(#{2,4})\s+(.*)/);
    if (h) { html.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); i++; continue; }
    if (/^>\s?/.test(line)) {
      const q = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, ""));
      html.push(`<blockquote><p>${inline(q.join(" "))}</p></blockquote>`);
      continue;
    }
    if (/^\|.*\|\s*$/.test(line) && /^\|[\s:|-]+\|\s*$/.test(lines[i + 1] || "")) {
      const cells = (l) => l.trim().slice(1, -1).split("|").map((c) => inline(c.trim()));
      const headRow = cells(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\|.*\|\s*$/.test(lines[i])) rows.push(cells(lines[i++]));
      html.push(`<table><thead><tr>${headRow.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
      continue;
    }
    const list = line.match(/^(\s*)([-*]|\d+\.)\s+/);
    if (list) {
      const ordered = /\d/.test(list[2]);
      const items = [];
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        let item = lines[i++].replace(/^\s*([-*]|\d+\.)\s+/, "");
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i])) item += " " + lines[i++].trim();
        items.push(`<li>${inline(item)}</li>`);
      }
      html.push(`<${ordered ? "ol" : "ul"}>${items.join("")}</${ordered ? "ol" : "ul"}>`);
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(```|#{2,4}\s|>|\s*([-*]|\d+\.)\s|\|)/.test(lines[i])) para.push(lines[i++].trim());
    if (!para.length) para.push(lines[i++].trim());
    html.push(`<p>${inline(para.join(" "))}</p>`);
  }
  return html.join("\n");
}

function parse(file) {
  const raw = readFileSync(join(dir, file), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing the --- header`);
  const meta = Object.fromEntries(m[1].split("\n").filter(Boolean).map((l) => {
    const k = l.indexOf(":");
    return [l.slice(0, k).trim(), l.slice(k + 1).trim()];
  }));
  for (const k of ["title", "date", "summary"]) if (!meta[k]) throw new Error(`${file}: "${k}" is missing in the header`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) throw new Error(`${file}: date must look like 2026-12-19`);
  const slug = file.replace(/\.md$/, "").toLowerCase().replace(/[^a-z0-9-]+/g, "-");
  return { ...meta, lang: meta.lang || "tr", slug, body: markdown(m[2]) };
}

const posts = existsSync(dir)
  ? readdirSync(dir).filter((f) => f.endsWith(".md") && !f.startsWith("_")).map(parse).sort((a, b) => b.date.localeCompare(a.date))
  : [];

mkdirSync(join(out, "blog"), { recursive: true });

for (const p of posts) {
  const path = `/blog/${p.slug}/`;
  const ld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.summary, datePublished: p.date, inLanguage: p.lang, url: SITE + path, author: { "@type": "Person", name: "Buğrahan Sürücü", url: SITE + "/" } };
  const html = head({ title: `${p.title} · Buğrahan Sürücü`, description: p.summary, path, type: "article", active: "blog",
    extra: `  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>\n` }) + `
  <main id="main" class="page">
    <p class="crumb"><a href="/blog/">Blog</a></p>
    <article lang="${esc(p.lang)}">
      <h1 class="page-h">${esc(p.title)}</h1>
      <p class="page-meta"><time datetime="${p.date}">${p.date}</time></p>
      <div class="prose">
${p.body}
      </div>
    </article>
` + foot();
  mkdirSync(join(out, "blog", p.slug), { recursive: true });
  writeFileSync(join(out, "blog", p.slug, "index.html"), html);
}

const list = posts.length
  ? `<ul class="post-list">\n${posts.map((p) => `        <li class="post"><a href="/blog/${p.slug}/" lang="${esc(p.lang)}"><span class="post-title">${esc(p.title)}</span><span class="post-sum">${esc(p.summary)}</span></a><time datetime="${p.date}">${p.date}</time></li>`).join("\n")}\n      </ul>`
  : `<p class="empty">${bi("No notes yet.", "Henüz not yok.")}</p>`;

writeFileSync(join(out, "blog", "index.html"), head({ title: "Blog · Buğrahan Sürücü", description: "Short DevOps notes from Buğrahan Sürücü: CI/CD, cloud, containers and AI agents in daily work.", path: "/blog/", active: "blog" }) + `
  <main id="main" class="page">
    <h1 class="page-h">Blog</h1>
    <p class="page-lede">${bi("Short notes from my DevOps work. Longer pieces are on <a href=\"https://medium.com/@bugrasurucu\">Medium</a>.", "DevOps işimden kısa notlar. Daha uzun yazılar <a href=\"https://medium.com/@bugrasurucu\">Medium</a>'da.")}</p>
      ${list}
` + foot());

const rssDate = (d) => new Date(d + "T09:00:00Z").toUTCString();
writeFileSync(join(out, "blog", "feed.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Buğrahan Sürücü, blog</title><link>${SITE}/blog/</link><description>Short DevOps notes.</description>
${posts.map((p) => `<item><title>${esc(p.title)}</title><link>${SITE}/blog/${p.slug}/</link><guid>${SITE}/blog/${p.slug}/</guid><pubDate>${rssDate(p.date)}</pubDate><description>${esc(p.summary)}</description></item>`).join("\n")}
</channel></rss>
`);

const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: "/", lastmod: today },
  { loc: "/projects/orbitron/", lastmod: today },
  { loc: "/blog/", lastmod: posts[0]?.date || today },
  ...posts.map((p) => ({ loc: `/blog/${p.slug}/`, lastmod: p.date })),
];
writeFileSync(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join("\n")}
</urlset>
`);
console.log(`blog: ${posts.length} post(s), sitemap: ${urls.length} URLs`);
