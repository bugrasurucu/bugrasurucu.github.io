// Writes repos.json: public GitHub repositories to list under "More on GitHub".
// Run by the deploy workflow on every push and every morning. Leaves out forks,
// archived repos, this site, the profile repo, the projects already shown as cards,
// and any repo with the topic "no-portfolio". Keeps the committed file if GitHub can't be reached.
import { writeFileSync } from "node:fs";

const USER = "bugrasurucu";
const SKIP = new Set([`${USER}.github.io`, USER, "autonomous-devops-platform", "homelab", "Saas-Soc"]);

const headers = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-build" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed&type=owner`, { headers });
if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
const repos = (await res.json())
  .filter((r) => !r.fork && !r.archived && !r.private && !SKIP.has(r.name) && !(r.topics || []).includes("no-portfolio"))
  .map((r) => ({
    name: r.name,
    url: r.html_url,
    description: (r.description || "").slice(0, 200),
    language: r.language || "",
    stars: r.stargazers_count,
    pushed: (r.pushed_at || "").slice(0, 10),
  }))
  .slice(0, 6);

writeFileSync("repos.json", JSON.stringify({ updated: new Date().toISOString(), repos }, null, 2) + "\n");
console.log(`repos.json: ${repos.length} repo(s)`);
