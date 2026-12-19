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
    const img = line.match(/^!\[([^\]]*)\]\((\S+?)(?:\s+=(\d+)x(\d+))?(?:\s+"([^"]*)")?\)\s*$/);
    if (img && /^(https:\/\/|\/)/.test(img[2])) {
      const [, alt, src, w, hgt, cap] = img;
      html.push(`<figure class="shot"><img src="${esc(src)}" alt="${esc(alt)}"${w ? ` width="${w}" height="${hgt}"` : ""} loading="lazy">${cap ? `<figcaption>${inline(cap)}</figcaption>` : ""}</figure>`);
      i++; continue;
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
    while (i < lines.length && lines[i].trim() && !/^(```|#{2,4}\s|>|\s*([-*]|\d+\.)\s|\||!\[)/.test(lines[i])) para.push(lines[i++].trim());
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
  const lm = file.match(/\.(en|tr)\.md$/);
  const lang = lm ? lm[1] : meta.lang || "tr";
  const slug = file.replace(/(\.(en|tr))?\.md$/, "").toLowerCase().replace(/[^a-z0-9-]+/g, "-");
  const words = m[2].split(/\s+/).filter(Boolean).length;
  return { ...meta, lang, slug, minutes: Math.max(1, Math.round(words / 220)), body: markdown(m[2]) };
}

// name.md is one language (lang: in the header, Turkish if missing).
// name.en.md and name.tr.md are the same post in two languages, at one address;
// the TR/EN button picks which one shows.
const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".md") && !f.startsWith("_")) : [];
const bySlug = new Map();
for (const f of files) {
  const v = parse(f);
  const post = bySlug.get(v.slug) || { slug: v.slug, v: {} };
  if (post.v[v.lang]) throw new Error(`${f}: two "${v.lang}" versions of ${v.slug}`);
  post.v[v.lang] = v;
  bySlug.set(v.slug, post);
}
const posts = [...bySlug.values()].map((p) => {
  const first = p.v.en || p.v.tr;
  return { ...p, date: [p.v.en?.date, p.v.tr?.date].filter(Boolean).sort()[0], main: first, both: !!(p.v.en && p.v.tr) };
}).sort((a, b) => b.date.localeCompare(a.date) || b.main.minutes - a.main.minutes);

// Wraps content for one language: hidden when the other language is chosen, unless it's the only one.
const part = (p, lang, html) => (p.both ? `<div class="l-${lang}" lang="${lang}">${html}</div>` : `<div lang="${lang}">${html}</div>`);
const readTime = (v) => (v.lang === "tr" ? `${v.minutes} dk okuma` : `${v.minutes} min read`);
const onlyNote = (p) => (p.both ? "" : p.v.tr
  ? `<p class="lang-note l-en">This note is in Turkish.</p>`
  : `<p class="lang-note l-tr">Bu not İngilizce.</p>`);

mkdirSync(join(out, "blog"), { recursive: true });

for (const p of posts) {
  const path = `/blog/${p.slug}/`;
  const m = p.main;
  const ld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: m.title, description: m.summary, datePublished: p.date, inLanguage: Object.keys(p.v), url: SITE + path, image: m.image ? SITE + m.image : SITE + "/og.png", author: { "@type": "Person", name: "Buğrahan Sürücü", url: SITE + "/" } };
  const versions = ["en", "tr"].filter((l) => p.v[l]).map((l) => {
    const v = p.v[l];
    return part(p, l, `
      <h1 class="page-h">${esc(v.title)}</h1>
      <p class="page-meta"><time datetime="${v.date}">${v.date}</time> <span class="read">${readTime(v)}</span></p>
      <div class="prose">
${v.body}
      </div>`);
  }).join("\n");
  const html = head({ title: (m.title + " · Buğrahan Sürücü").length <= 70 ? `${m.title} · Buğrahan Sürücü` : m.title, description: m.summary, path, type: "article", active: "blog",
    extra: `  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>\n` }) + `
  <main id="main" class="page">
    <p class="crumb"><a href="/blog/">Blog</a></p>
${onlyNote(p) ? `    ${onlyNote(p)}\n` : ""}    <article>
${versions}
    </article>
` + foot();
  mkdirSync(join(out, "blog", p.slug), { recursive: true });
  writeFileSync(join(out, "blog", p.slug, "index.html"), html);
}

const item = (p) => {
  const one = (v, cls) => `<a href="/blog/${p.slug}/" lang="${v.lang}"${cls}><span class="post-title">${esc(v.title)}</span><span class="post-sum">${esc(v.summary)}</span></a>`;
  const links = p.both ? one(p.v.en, ' class="l-en"') + one(p.v.tr, ' class="l-tr"') : one(p.main, "");
  return `        <li class="post">${links}<time datetime="${p.date}">${p.date}</time></li>`;
};
const list = posts.length
  ? `<ul class="post-list">\n${posts.map(item).join("\n")}\n      </ul>`
  : `<p class="empty">${bi("No notes yet.", "Henüz not yok.")}</p>`;

writeFileSync(join(out, "blog", "index.html"), head({ title: "Blog · Buğrahan Sürücü", description: "DevOps notes from Buğrahan Sürücü: CI/CD, cloud, containers and AI agents, in English and Turkish.", path: "/blog/", active: "blog" }) + `
  <main id="main" class="page">
    <h1 class="page-h">Blog</h1>
    <p class="page-lede">${bi("Notes from my DevOps work, in English and Turkish. The TR/EN button at the top switches the language.", "DevOps işimden notlar, Türkçe ve İngilizce. Üstteki TR/EN düğmesi dili değiştirir.")}</p>
      ${list}
` + foot());

const rssDate = (d) => new Date(d + "T09:00:00Z").toUTCString();
writeFileSync(join(out, "blog", "feed.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Buğrahan Sürücü, blog</title><link>${SITE}/blog/</link><description>Short DevOps notes.</description>
${posts.map((p) => `<item><title>${esc(p.main.title)}</title><link>${SITE}/blog/${p.slug}/</link><guid>${SITE}/blog/${p.slug}/</guid><pubDate>${rssDate(p.date)}</pubDate><description>${esc(p.main.summary)}</description></item>`).join("\n")}
</channel></rss>
`);

const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: "/", lastmod: today },
  { loc: "/projects/orbitron/", lastmod: today },
  { loc: "/status/", lastmod: today },
  { loc: "/lab/", lastmod: today },
  { loc: "/play/", lastmod: today },
  { loc: "/datacenter/", lastmod: today },
  { loc: "/work/faster-jenkins-builds/", lastmod: today },
  { loc: "/work/artifact-retention/", lastmod: today },
  { loc: "/work/ci-failures/", lastmod: today },
  { loc: "/blog/", lastmod: posts[0]?.date || today },
  ...posts.map((p) => ({ loc: `/blog/${p.slug}/`, lastmod: p.date })),
];
writeFileSync(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join("\n")}
</urlset>
`);
console.log(`blog: ${posts.length} post(s), sitemap: ${urls.length} URLs`);
