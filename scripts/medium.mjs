// Reads the Medium RSS feed and writes writing.json for the Writing section.
// Run by the deploy workflow; exits non-zero (and leaves the file alone) on failure.
import { writeFileSync } from "node:fs";

const USER = "bugrasurucu";
const res = await fetch(`https://medium.com/feed/@${USER}`, {
  headers: { "user-agent": "portfolio-site-build" },
});
if (!res.ok) throw new Error(`Medium feed returned ${res.status}`);
const xml = await res.text();

const pick = (s, tag) => {
  const m = s.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? m[1].replace(/^<!\[CDATA\[|\]\]>$/g, "").trim() : "";
};
const text = (html) =>
  html.replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/\s+/g, " ").trim();
const summarize = (html) => {
  const t = text(html);
  if (t.length <= 180) return t;
  return t.slice(0, 180).replace(/\s+\S*$/, "") + "…";
};

const posts = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
  const body = pick(item, "content:encoded");
  const firstPara = (body.match(/<p>([\s\S]*?)<\/p>/) || [, body])[1];
  return {
    title: text(pick(item, "title")),
    link: pick(item, "link").split("?")[0],
    date: new Date(pick(item, "pubDate")).toISOString().slice(0, 10),
    summary: summarize(firstPara),
  };
}).filter((p) => p.title && p.link.startsWith("https://"));

if (!posts.length) throw new Error("No posts found in feed");
writeFileSync("writing.json", JSON.stringify({ profile: `https://medium.com/@${USER}`, posts }, null, 2) + "\n");
console.log(`writing.json: ${posts.length} post(s)`);
