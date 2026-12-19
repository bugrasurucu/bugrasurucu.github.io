// Architecture lab: drag parts onto a board, wire them, press Deploy.
(() => {
  const board = document.getElementById("board");
  if (!board) return;
  const wires = document.getElementById("wires"), palette = document.getElementById("palette"), logEl = document.getElementById("lab-log");
  const TR = () => document.documentElement.lang === "tr";
  const t = (en, tr) => (TR() ? tr : en);
  const NS = "http://www.w3.org/2000/svg";

  const PARTS = {
    repo: ["Git repo", "Git deposu", "⌥"],
    ci: ["CI pipeline", "CI pipeline", "⚙"],
    scan: ["Security scan", "Güvenlik taraması", "⛨"],
    registry: ["Image registry", "İmaj deposu", "▣"],
    approve: ["Approval", "Onay", "✋"],
    cluster: ["Kubernetes", "Kubernetes", "☸"],
    db: ["Database", "Veritabanı", "⛁"],
    lb: ["Load balancer", "Yük dengeleyici", "⇄"],
    mon: ["Monitoring", "İzleme", "◔"],
    users: ["Users", "Kullanıcılar", "☺"],
  };
  let nodes = [], edges = [], seq = 0, busy = false;

  Object.entries(PARTS).forEach(([k, [en, tr, icon]]) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "lab-part"; b.dataset.kind = k;
    b.innerHTML = `<span class="ic" aria-hidden="true"></span><span class="l-en"></span><span class="l-tr"></span>`;
    b.children[0].textContent = icon; b.children[1].textContent = en; b.children[2].textContent = tr;
    b.addEventListener("pointerdown", (e) => startPaletteDrag(e, k));
    b.addEventListener("click", (e) => { if (e.detail === 0) add(k, 0.1 + Math.random() * 0.7, 0.1 + Math.random() * 0.7); }); // keyboard
    palette.append(b);
  });

  const rect = () => board.getBoundingClientRect();
  function add(kind, fx, fy) {
    const n = { id: ++seq, kind, fx, fy };
    const el = document.createElement("div");
    el.className = "lab-node"; el.dataset.kind = kind; el.tabIndex = 0;
    const [en, tr, icon] = PARTS[kind];
    el.innerHTML = `<span class="ic" aria-hidden="true"></span><span class="l-en"></span><span class="l-tr"></span><button type="button" class="x" aria-label="Remove">×</button><span class="port" title="Drag to connect"></span>`;
    el.children[0].textContent = icon; el.children[1].textContent = en; el.children[2].textContent = tr;
    el.querySelector(".x").addEventListener("click", () => remove(n));
    el.addEventListener("pointerdown", (e) => { if (e.target.closest(".x")) return; e.target.classList.contains("port") ? startWire(e, n) : startMove(e, n); });
    el.addEventListener("keydown", (e) => { if (e.key === "Delete" || e.key === "Backspace") remove(n); });
    n.el = el; board.append(el); nodes.push(n); place(n); update();
    return n;
  }
  function remove(n) { n.el.remove(); nodes = nodes.filter((x) => x !== n); edges = edges.filter((e) => e.a !== n && e.b !== n); update(); }
  function place(n) { n.el.style.left = `${n.fx * 100}%`; n.el.style.top = `${n.fy * 100}%`; }
  const clamp = (v) => Math.max(0, Math.min(0.86, v));

  function startPaletteDrag(e, kind) {
    e.preventDefault();
    const ghost = document.createElement("div"); ghost.className = "lab-node ghost"; ghost.textContent = PARTS[kind][TR() ? 1 : 0];
    document.body.append(ghost);
    const mv = (ev) => { ghost.style.left = ev.clientX - 50 + "px"; ghost.style.top = ev.clientY - 20 + "px"; };
    mv(e);
    const up = (ev) => {
      removeEventListener("pointermove", mv); removeEventListener("pointerup", up); ghost.remove();
      const r = rect();
      if (ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top && ev.clientY < r.bottom) add(kind, clamp((ev.clientX - r.left - 60) / r.width), clamp((ev.clientY - r.top - 22) / r.height));
      else if (Math.abs(ev.clientX - e.clientX) + Math.abs(ev.clientY - e.clientY) < 6) add(kind, clamp(0.1 + Math.random() * 0.7), clamp(0.1 + Math.random() * 0.7));
    };
    addEventListener("pointermove", mv); addEventListener("pointerup", up);
  }
  function startMove(e, n) {
    e.preventDefault(); n.el.focus();
    const r = rect(), ox = e.clientX - (r.left + n.fx * r.width), oy = e.clientY - (r.top + n.fy * r.height);
    n.el.classList.add("drag");
    const mv = (ev) => { n.fx = clamp((ev.clientX - r.left - ox) / r.width); n.fy = clamp((ev.clientY - r.top - oy) / r.height); place(n); draw(); };
    const up = () => { n.el.classList.remove("drag"); removeEventListener("pointermove", mv); removeEventListener("pointerup", up); };
    addEventListener("pointermove", mv); addEventListener("pointerup", up);
  }
  function startWire(e, n) {
    e.preventDefault(); e.stopPropagation();
    const r = rect();
    const tmp = document.createElementNS(NS, "path"); tmp.setAttribute("class", "tmp"); wires.append(tmp);
    const from = anchor(n, "out");
    const mv = (ev) => tmp.setAttribute("d", curve(from, { x: ev.clientX - r.left, y: ev.clientY - r.top }));
    const up = (ev) => {
      removeEventListener("pointermove", mv); removeEventListener("pointerup", up); tmp.remove();
      const hit = document.elementsFromPoint(ev.clientX, ev.clientY).find((x) => x.classList?.contains("lab-node") && !x.classList.contains("ghost"));
      const m = hit && nodes.find((x) => x.el === hit);
      if (m && m !== n && !edges.some((x) => x.a === n && x.b === m)) { edges.push({ a: n, b: m }); update(); }
    };
    addEventListener("pointermove", mv); addEventListener("pointerup", up);
  }
  function anchor(n, side) {
    const r = rect(), b = n.el.getBoundingClientRect();
    return { x: (side === "out" ? b.right : b.left) - r.left, y: b.top + b.height / 2 - r.top };
  }
  const curve = (p, q) => { const dx = Math.max(40, Math.abs(q.x - p.x) / 2); return `M${p.x},${p.y} C${p.x + dx},${p.y} ${q.x - dx},${q.y} ${q.x},${q.y}`; };
  function draw() {
    wires.querySelectorAll("path:not(.tmp)").forEach((x) => x.remove());
    edges.forEach((ed) => {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", curve(anchor(ed.a, "out"), anchor(ed.b, "in")));
      p.setAttribute("class", "wire" + (ed.hot ? " hot" : ""));
      p.addEventListener("click", () => { edges = edges.filter((x) => x !== ed); update(); });
      const tt = document.createElementNS(NS, "title"); tt.textContent = t("Click to remove", "Silmek için tıkla"); p.append(tt);
      ed.path = p; wires.append(p);
    });
  }
  function update() { document.getElementById("lab-empty").hidden = nodes.length > 0; draw(); }
  addEventListener("resize", draw);

  // ---------- Deploy: check the design, then walk the pipeline ----------
  const has = (k) => nodes.filter((n) => n.kind === k);
  function reach(from, to, via) {
    // Is there a directed path from any `from` node to any `to` node (optionally through a `via` kind)?
    const seen = new Set(), q = [...from];
    while (q.length) { const n = q.shift(); if (seen.has(n)) continue; seen.add(n); if (to.includes(n)) return true; edges.filter((e) => e.a === n && (!via || e.b.kind !== via)).forEach((e) => q.push(e.b)); }
    return false;
  }
  function path(kinds) {
    // Shortest directed path that visits the kinds in order. Returns a list of nodes or null.
    let cur = has(kinds[0]); if (!cur.length) return null;
    let out = [cur[0]];
    for (const k of kinds.slice(1)) {
      const targets = has(k); if (!targets.length) return null;
      const prev = new Map(), q = [out[out.length - 1]], seen = new Set(q);
      let found = null;
      while (q.length && !found) { const n = q.shift(); for (const e of edges.filter((x) => x.a === n)) { if (seen.has(e.b)) continue; seen.add(e.b); prev.set(e.b, n); if (targets.includes(e.b)) { found = e.b; break; } q.push(e.b); } }
      if (!found) return null;
      const seg = []; for (let n = found; n !== out[out.length - 1]; n = prev.get(n)) seg.unshift(n);
      out = out.concat(seg);
    }
    return out;
  }
  const say = (cls, text) => { const li = document.createElement("li"); li.className = cls; li.textContent = text; logEl.append(li); return li; };
  const wait = (ms) => new Promise((r) => setTimeout(r, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ms));

  async function deploy() {
    if (busy) return; busy = true; logEl.replaceChildren();
    nodes.forEach((n) => n.el.classList.remove("ok", "bad", "warn"));
    const need = ["repo", "ci", "registry", "cluster"].filter((k) => !has(k).length);
    if (need.length) {
      say("bad", t(`Missing parts: ${need.map((k) => PARTS[k][0]).join(", ")}. A deploy needs a repo, CI, a registry and somewhere to run.`, `Eksik parçalar: ${need.map((k) => PARTS[k][1]).join(", ")}. Bir deploy için repo, CI, imaj deposu ve çalışacak bir yer gerekir.`));
      busy = false; return;
    }
    const route = path(["repo", "ci", "registry", "cluster"]);
    if (!route) {
      say("bad", t("Nothing connects the repo to Kubernetes in order: repo → CI → registry → Kubernetes. Drag from a part's dot to the next part.", "Repo'dan Kubernetes'e sırayla giden bir bağlantı yok: repo → CI → imaj deposu → Kubernetes. Bir parçanın noktasından sonrakine sürükle."));
      busy = false; return;
    }
    const scanned = route.some((n) => n.kind === "scan");
    const approved = route.some((n) => n.kind === "approve");
    const runner = document.createElement("img"); runner.src = "/logo.svg?v=4"; runner.alt = ""; runner.className = "lab-runner"; board.append(runner);
    const r = rect();
    const moveTo = (n) => { const b = n.el.getBoundingClientRect(); runner.style.left = `${b.left - r.left + b.width / 2 - 18}px`; runner.style.top = `${b.top - r.top - 34}px`; };
    moveTo(route[0]); await wait(300);
    const lines = {
      repo: ["Checked out main", "main çekildi"], ci: ["Build and tests passed", "Build ve testler geçti"], scan: ["Scanned the image: no critical findings", "İmaj tarandı: kritik bulgu yok"],
      registry: ["Image pushed and tagged", "İmaj gönderildi ve etiketlendi"], approve: ["A person approved production", "Bir insan production'ı onayladı"], cluster: ["Rolled out, all pods ready", "Dağıtıldı, tüm pod'lar hazır"],
    };
    for (let i = 0; i < route.length; i++) {
      const n = route[i];
      if (i) { const ed = edges.find((e) => e.a === route[i - 1] && e.b === n); if (ed) { ed.hot = true; draw(); } }
      moveTo(n); await wait(550);
      if (n.kind === "registry" && !scanned) { n.el.classList.add("warn"); say("warn", t("NOT RUN: no security scan before the registry. Add one between CI and the registry.", "ÇALIŞMADI: imaj deposundan önce güvenlik taraması yok. CI ile imaj deposu arasına bir tane ekle.")); }
      if (n.kind === "cluster" && !approved) {
        n.el.classList.add("warn");
        say("warn", t("HELD: production waits for a person. Add an Approval step before Kubernetes to release it.", "BEKLETİLDİ: production bir insanı bekliyor. Serbest bırakmak için Kubernetes'ten önce bir Onay adımı ekle."));
        edges.forEach((e) => (e.hot = false)); draw(); runner.remove(); busy = false;
        say("bad", t("Deploy held. Nothing reached production.", "Deploy bekletildi. Production'a hiçbir şey çıkmadı."));
        return;
      }
      n.el.classList.add("ok"); say("ok", (lines[n.kind] || [PARTS[n.kind][0], PARTS[n.kind][1]])[TR() ? 1 : 0]);
    }
    const cl = route[route.length - 1];
    const dbs = has("db"), lbs = has("lb"), mons = has("mon"), users = has("users");
    if (dbs.length) { const ok = edges.some((e) => (e.a === cl && e.b.kind === "db") || (e.b === cl && e.a.kind === "db")); dbs.forEach((d) => d.el.classList.add(ok ? "ok" : "warn")); say(ok ? "ok" : "warn", ok ? t("Database reachable from the cluster", "Veritabanına kümeden erişiliyor") : t("The database isn't connected to Kubernetes, so the app can't reach it.", "Veritabanı Kubernetes'e bağlı değil, uygulama ona erişemez.")); }
    if (users.length) { const ok = reach(users, [cl]) && reach(users, lbs.length ? lbs : [cl]) && lbs.length; users.forEach((u) => u.el.classList.add(ok ? "ok" : "warn")); say(ok ? "ok" : "warn", ok ? t("Traffic goes through the load balancer", "Trafik yük dengeleyiciden geçiyor") : t("Users should reach the cluster through a load balancer.", "Kullanıcılar kümeye bir yük dengeleyici üzerinden ulaşmalı.")); }
    const watched = mons.length && edges.some((e) => (e.a === cl && e.b.kind === "mon") || (e.b === cl && e.a.kind === "mon"));
    mons.forEach((m) => m.el.classList.add(watched ? "ok" : "warn"));
    say(watched ? "ok" : "warn", watched ? t("Monitoring is watching the cluster", "İzleme kümeyi gözlüyor") : t("Nobody is watching it: connect Monitoring to Kubernetes.", "Onu izleyen yok: İzleme'yi Kubernetes'e bağla."));
    const warns = logEl.querySelectorAll(".warn").length;
    say(warns ? "warn" : "ok done", warns ? t(`Deployed, with ${warns} thing${warns > 1 ? "s" : ""} to fix.`, `Deploy edildi, düzeltilecek ${warns} şey var.`) : t("Deployed. Clean run, nothing to fix. 🎉", "Deploy edildi. Temiz çalıştı, düzeltilecek bir şey yok. 🎉"));
    runner.classList.add("cheer");
    await wait(1400); edges.forEach((e) => (e.hot = false)); draw(); runner.remove(); busy = false;
  }

  function sample() {
    nodes.forEach((n) => n.el.remove()); nodes = []; edges = []; logEl.replaceChildren();
    const P = (k, x, y) => add(k, x, y);
    const repo = P("repo", 0.02, 0.05), ci = P("ci", 0.36, 0.05), scan = P("scan", 0.69, 0.05);
    const reg = P("registry", 0.02, 0.33), ap = P("approve", 0.36, 0.33), k8s = P("cluster", 0.69, 0.33);
    const u = P("users", 0.02, 0.62), lb = P("lb", 0.36, 0.62), db = P("db", 0.69, 0.62), mon = P("mon", 0.69, 0.84);
    [[repo, ci], [ci, scan], [scan, reg], [reg, ap], [ap, k8s], [u, lb], [lb, k8s], [k8s, db], [k8s, mon]].forEach(([a, b]) => edges.push({ a, b }));
    update();
  }
  document.getElementById("deploy").addEventListener("click", deploy);
  document.getElementById("sample").addEventListener("click", sample);
  document.getElementById("reset").addEventListener("click", () => { nodes.forEach((n) => n.el.remove()); nodes = []; edges = []; logEl.replaceChildren(); update(); });
  update();
})();
