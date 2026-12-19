// Live DevOps panel: reads this site's public GitHub Actions runs. No token, no backend.
(() => {
  const API = "https://api.github.com/repos/bugrasurucu/bugrasurucu.github.io/actions/workflows";
  const $ = (id) => document.getElementById(id);
  const TR = () => document.documentElement.lang === "tr";
  const t = (en, tr) => (TR() ? tr : en);
  const NS = "http://www.w3.org/2000/svg";
  const svgEl = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const ago = (d) => {
    const s = Math.round((Date.now() - d) / 1000);
    const [n, u] = s < 90 ? [s, "s"] : s < 5400 ? [Math.round(s / 60), "m"] : s < 129600 ? [Math.round(s / 3600), "h"] : [Math.round(s / 86400), "d"];
    const en = { s: "seconds", m: "minutes", h: "hours", d: "days" }, tr = { s: "saniye", m: "dakika", h: "saat", d: "gün" };
    return TR() ? `${n} ${tr[u]} önce` : `${n} ${en[u]} ago`;
  };
  const secs = (r) => Math.max(1, Math.round((new Date(r.updated_at) - new Date(r.run_started_at || r.created_at)) / 1000));
  const fmt = (s) => (s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`);
  let deploys = [], checks = [];

  async function load() {
    try {
      const [a, b] = await Promise.all(["deploy.yml", "uptime.yml"].map((w) => fetch(`${API}/${w}/runs?per_page=30`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })));
      deploys = a.workflow_runs.filter((r) => r.status === "completed");
      checks = b.workflow_runs.filter((r) => r.status === "completed");
      render();
    } catch (e) {
      $("d-err").hidden = false;
      $("d-err").textContent = t("GitHub's API didn't answer (it allows 60 requests an hour per visitor). Try again in a few minutes.", "GitHub API'si cevap vermedi (ziyaretçi başına saatte 60 istek izin veriyor). Birkaç dakika sonra tekrar dene.");
    }
    $("dash").removeAttribute("aria-busy");
  }

  function render() {
    if (!deploys.length) return;
    const last = deploys[0];
    const ok = deploys.filter((r) => r.conclusion === "success");
    const durs = ok.map(secs);
    const avg = Math.round(durs.reduce((a, b) => a + b, 0) / (durs.length || 1));
    $("d-last").textContent = ago(new Date(last.updated_at));
    $("d-last-s").textContent = (last.head_commit?.message || "").split("\n")[0].slice(0, 60);
    $("d-dur").textContent = fmt(secs(last));
    $("d-dur-s").textContent = t(`average ${fmt(avg)}`, `ortalama ${fmt(avg)}`);
    $("d-rate").textContent = `${Math.round((ok.length / deploys.length) * 100)}%`;
    $("d-rate-s").textContent = t(`${ok.length} of the last ${deploys.length}`, `son ${deploys.length} çalıştırmanın ${ok.length}'i`);

    const lastCheck = checks[0];
    const up = !lastCheck || lastCheck.conclusion === "success";
    $("d-state").textContent = up ? t("Up", "Ayakta") : t("Down", "Çöktü");
    $("d-state").className = "dash-v " + (up ? "good" : "bad");
    $("d-state-s").textContent = lastCheck ? t(`checked ${ago(new Date(lastCheck.updated_at))}`, `${ago(new Date(lastCheck.updated_at))} kontrol edildi`) : "";
    const passed = checks.filter((r) => r.conclusion === "success").length;
    $("d-up").textContent = checks.length ? `${Math.round((passed / checks.length) * 1000) / 10}%` : "–";
    const strip = $("c-up"); strip.replaceChildren();
    checks.slice().reverse().forEach((r) => {
      const i = document.createElement("a");
      i.href = r.html_url; i.className = r.conclusion === "success" ? "ok" : "bad";
      i.title = `${new Date(r.updated_at).toLocaleString(TR() ? "tr-TR" : "en-GB")}: ${r.conclusion}`;
      i.setAttribute("aria-label", i.title);
      strip.append(i);
    });

    // Duration bars, oldest on the left.
    const svg = $("c-dur"); svg.replaceChildren();
    const runs = deploys.slice(0, 30).reverse();
    const max = Math.max(...runs.map(secs), 60);
    const W = 600, H = 180, pad = 40, bw = (W - pad) / runs.length;
    [0.5, 1].forEach((f) => {
      const y = H - 18 - (H - 36) * f;
      svg.append(svgEl("line", { x1: pad, x2: W, y1: y, y2: y, class: "grid" }));
      const lb = svgEl("text", { x: 0, y: y + 4, class: "axis" }); lb.textContent = fmt(Math.round(max * f)); svg.append(lb);
    });
    runs.forEach((r, i) => {
      const h = ((H - 36) * secs(r)) / max;
      const a = svgEl("a", { href: r.html_url });
      const rect = svgEl("rect", { x: pad + i * bw + 2, y: H - 18 - h, width: Math.max(2, bw - 4), height: h, rx: 3, class: r.conclusion === "success" ? "bar" : "bar bad" });
      const tip = svgEl("title", {}); tip.textContent = `${fmt(secs(r))} · ${r.conclusion} · ${(r.head_commit?.message || "").split("\n")[0]}`;
      rect.append(tip); a.append(rect); svg.append(a);
    });

    const log = $("d-log"); log.replaceChildren();
    [...deploys.slice(0, 6).map((r) => ({ r, kind: "deploy" })), ...checks.slice(0, 4).map((r) => ({ r, kind: "uptime" }))]
      .sort((x, y) => new Date(y.r.updated_at) - new Date(x.r.updated_at)).slice(0, 8)
      .forEach(({ r, kind }) => {
        const li = document.createElement("li");
        const dot = document.createElement("span"); dot.className = "dot " + (r.conclusion === "success" ? "ok" : "bad");
        const a = document.createElement("a"); a.href = r.html_url;
        a.textContent = kind === "deploy" ? (r.head_commit?.message || "deploy").split("\n")[0] : t("Uptime check", "Uptime kontrolü");
        const meta = document.createElement("span"); meta.className = "meta";
        meta.textContent = `${kind} · ${fmt(secs(r))} · ${ago(new Date(r.updated_at))}`;
        li.append(dot, a, meta); log.append(li);
      });
  }

  // Response time of this site, measured from the visitor's browser.
  const pings = [];
  async function ping() {
    const t0 = performance.now();
    try { await fetch(`/robots.txt?ping=${Date.now()}`, { cache: "no-store" }); pings.push(Math.round(performance.now() - t0)); }
    catch { pings.push(null); }
    if (pings.length > 30) pings.shift();
    const okp = pings.filter((x) => x != null);
    $("d-ping").textContent = okp.length ? `${okp[okp.length - 1]} ms` : "–";
    const svg = $("c-ping"); svg.replaceChildren();
    if (okp.length < 2) return;
    const max = Math.max(...okp, 50);
    const pts = pings.map((v, i) => v == null ? null : `${(i / 29) * 300},${86 - (v / max) * 76}`).filter(Boolean);
    svg.append(svgEl("polyline", { points: pts.join(" "), class: "line" }));
  }

  load(); ping();
  setInterval(() => { if (!document.hidden) ping(); }, 5000);
  setInterval(() => { if (!document.hidden) load(); }, 120000);
  document.getElementById("lang")?.addEventListener("click", () => setTimeout(render, 0));
})();
