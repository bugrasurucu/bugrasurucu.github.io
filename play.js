// Bug hunt: a small canvas game. The block figure jumps across server racks and catches falling bugs.
(() => {
  const cv = document.getElementById("game");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const W = 960, H = 480, FLOOR = 440;
  const TR = () => document.documentElement.lang === "tr";
  const t = (en, tr) => (TR() ? tr : en);
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Racks: x, top y, width. The figure lands on them from above.
  const racks = [[40, 320, 130], [225, 250, 130], [410, 180, 140], [605, 270, 130], [790, 340, 130]];
  const keys = {};
  let state = "ready", player, bugs, parts, score, lives, combo, spawnT, level, last = 0, best = load()[0]?.s || 0, paused = false;

  function load() { try { return JSON.parse(localStorage.getItem("bughunt") || "[]"); } catch { return []; } }
  function save(s) {
    const list = load(); list.push({ s, d: Date.now() }); list.sort((a, b) => b.s - a.s);
    localStorage.setItem("bughunt", JSON.stringify(list.slice(0, 5))); showScores();
  }
  function showScores() {
    const ol = document.getElementById("scores"); if (!ol) return;
    ol.replaceChildren();
    const list = load();
    if (!list.length) { const li = document.createElement("li"); li.className = "empty"; li.textContent = t("No runs yet. Your first score lands here.", "Henüz oyun yok. İlk skorun buraya gelecek."); ol.append(li); return; }
    list.forEach((x) => { const li = document.createElement("li"); li.innerHTML = `<b></b><span></span>`; li.firstChild.textContent = x.s; li.lastChild.textContent = new Date(x.d).toLocaleDateString(TR() ? "tr-TR" : "en-GB", { day: "numeric", month: "short" }); ol.append(li); });
  }

  function reset() {
    player = { x: 460, y: FLOOR - 52, vx: 0, vy: 0, w: 30, h: 52, ground: true, face: 1, squash: 0 };
    bugs = []; parts = []; score = 0; lives = 3; combo = 0; spawnT = 0.6; level = 1;
  }
  reset();

  function spawn() {
    const kinds = [["#ef6b5b", 1], ["#ef6b5b", 1], ["#9b6bd6", 2], ["#f6b247", 3]];
    const [col, pts] = level > 2 && Math.random() < 0.18 ? kinds[3] : level > 1 && Math.random() < 0.25 ? kinds[2] : kinds[0];
    bugs.push({ x: 40 + Math.random() * (W - 80), y: -20, vy: 55 + level * 14 + Math.random() * 30, wob: Math.random() * 6, col, pts });
  }

  function burst(x, y, col, n = 10) { for (let i = 0; i < n; i++) parts.push({ x, y, vx: (Math.random() - 0.5) * 260, vy: -Math.random() * 220, life: 0.6, col }); }

  function step(dt) {
    const p = player;
    const left = keys.ArrowLeft || keys.a || keys.left, right = keys.ArrowRight || keys.d || keys.right;
    const ax = (right ? 1 : 0) - (left ? 1 : 0);
    p.vx += ax * 2400 * dt; p.vx *= Math.pow(0.0009, dt);
    p.vx = Math.max(-360, Math.min(360, p.vx));
    if (ax) p.face = ax;
    if ((keys.ArrowUp || keys.w || keys[" "] || keys.jump) && p.ground) { p.vy = -700; p.ground = false; p.squash = -0.18; }
    p.vy += 1800 * dt;
    const prevBottom = p.y + p.h;
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.x = Math.max(0, Math.min(W - p.w, p.x));
    p.ground = false;
    if (p.y + p.h >= FLOOR) { p.y = FLOOR - p.h; if (p.vy > 300) p.squash = 0.15; p.vy = 0; p.ground = true; }
    for (const [rx, ry, rw] of racks) {
      if (p.vy >= 0 && prevBottom <= ry + 1 && p.y + p.h >= ry && p.x + p.w > rx + 4 && p.x < rx + rw - 4) { p.y = ry - p.h; if (p.vy > 300) p.squash = 0.15; p.vy = 0; p.ground = true; }
    }
    p.squash *= Math.pow(0.002, dt);

    spawnT -= dt;
    if (spawnT <= 0) { spawn(); spawnT = Math.max(0.35, 1.25 - level * 0.12) * (0.7 + Math.random() * 0.6); }
    for (const b of bugs) {
      b.y += b.vy * dt; b.wob += dt * 6; b.x += Math.sin(b.wob) * 30 * dt;
      if (b.x > p.x - 12 && b.x < p.x + p.w + 12 && b.y > p.y - 10 && b.y < p.y + p.h + 8) {
        b.dead = true; combo++; score += b.pts * (1 + Math.floor(combo / 5)); burst(b.x, b.y, b.col);
      } else if (b.y > FLOOR - 6) {
        b.dead = true; lives--; combo = 0; burst(b.x, FLOOR - 4, "#2a1c14", 6);
        shake = 0.25;
        if (lives <= 0) { state = "over"; if (score > 0) save(score); best = Math.max(best, score); }
      }
    }
    bugs = bugs.filter((b) => !b.dead);
    for (const q of parts) { q.vy += 900 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.life -= dt; }
    parts = parts.filter((q) => q.life > 0);
    level = 1 + Math.floor(score / 15);
  }
  let shake = 0;

  function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
  function drawRack(x, y, w) {
    const ink = css("--ink");
    rr(x, y, w, FLOOR - y, 10); ctx.fillStyle = css("--card"); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = ink; ctx.stroke();
    for (let yy = y + 14; yy < FLOOR - 16; yy += 26) {
      rr(x + 12, yy, w - 24, 16, 4); ctx.fillStyle = css("--sky"); ctx.fill(); ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = (Math.floor(yy / 26 + performance.now() / 400) % 3) ? "#6cc28a" : "#f6b247";
      ctx.beginPath(); ctx.arc(x + w - 24, yy + 8, 3, 0, 7); ctx.fill();
    }
  }
  function drawBug(b) {
    ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(Math.sin(b.wob) * 0.3);
    ctx.strokeStyle = css("--ink"); ctx.lineWidth = 2;
    for (const s of [-1, 1]) for (const k of [-5, 0, 5]) { ctx.beginPath(); ctx.moveTo(0, k); ctx.lineTo(s * 14, k + Math.sin(b.wob * 2 + k) * 3); ctx.stroke(); }
    ctx.beginPath(); ctx.ellipse(0, 0, 9, 12, 0, 0, 7); ctx.fillStyle = b.col; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(0, 12); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -13, 5, 0, 7); ctx.fillStyle = css("--ink"); ctx.fill();
    ctx.restore();
  }
  function drawPlayer() {
    const p = player, ink = "#2a1c14";
    ctx.save();
    ctx.translate(p.x + p.w / 2, p.y + p.h);
    ctx.scale(p.face * (1 + p.squash), 1 - p.squash);
    ctx.lineWidth = 2.5; ctx.strokeStyle = ink;
    const run = p.ground && Math.abs(p.vx) > 40 ? Math.sin(performance.now() / 60) * 4 : 0;
    // legs
    ctx.fillStyle = "#2b3550"; rr(-11, -16 + run * 0.3, 9, 16 - run * 0.3, 2); ctx.fill(); ctx.stroke(); rr(2, -16 - run * 0.3, 9, 16 + run * 0.3, 2); ctx.fill(); ctx.stroke();
    // suit
    rr(-14, -38, 28, 24, 6); ctx.fillStyle = "#33405f"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(-4, -38); ctx.lineTo(4, -38); ctx.lineTo(0, -28); ctx.fill();
    ctx.fillStyle = "#f6b247"; ctx.fillRect(-1.5, -34, 3, 10);
    // head
    rr(-12, -62, 24, 24, 7); ctx.fillStyle = "#f1c9a5"; ctx.fill(); ctx.stroke();
    // hair: middle part, chin length
    ctx.fillStyle = "#4a3020";
    ctx.beginPath(); ctx.moveTo(-14, -44); ctx.quadraticCurveTo(-16, -66, 0, -66); ctx.quadraticCurveTo(16, -66, 14, -44); ctx.lineTo(10, -44); ctx.quadraticCurveTo(10, -58, 1, -60); ctx.lineTo(-1, -60); ctx.quadraticCurveTo(-10, -58, -10, -44); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = ink; ctx.fillRect(-5, -52, 3, 4); ctx.fillRect(3, -52, 3, 4);
    ctx.restore();
  }

  function draw() {
    ctx.save();
    if (shake > 0 && !reduce) ctx.translate((Math.random() - 0.5) * 10 * shake, (Math.random() - 0.5) * 10 * shake);
    ctx.fillStyle = css("--stage"); ctx.fillRect(-10, -10, W + 20, H + 20);
    racks.forEach(([x, y, w]) => drawRack(x, y, w));
    ctx.fillStyle = css("--ink"); ctx.fillRect(0, FLOOR, W, H - FLOOR);
    ctx.fillStyle = css("--paper"); ctx.font = "700 15px Gabarito, sans-serif"; ctx.textAlign = "left";
    ctx.fillText(t("production", "production"), 14, FLOOR + 25);
    bugs.forEach(drawBug); drawPlayer();
    parts.forEach((q) => { ctx.globalAlpha = Math.max(0, q.life / 0.6); ctx.fillStyle = q.col; ctx.fillRect(q.x - 3, q.y - 3, 6, 6); });
    ctx.globalAlpha = 1;
    ctx.restore();
    // HUD
    ctx.fillStyle = css("--ink"); ctx.font = "800 26px Gabarito, sans-serif"; ctx.textAlign = "left";
    ctx.fillText(`${score}`, 18, 38);
    ctx.font = "600 15px Gabarito, sans-serif"; ctx.fillStyle = css("--muted");
    ctx.fillText(`${t("best", "rekor")} ${best} · ${t("level", "seviye")} ${level}${combo >= 5 ? ` · x${1 + Math.floor(combo / 5)}` : ""}`, 18, 60);
    ctx.textAlign = "right"; ctx.font = "800 22px Gabarito, sans-serif"; ctx.fillStyle = "#ef6b5b";
    ctx.fillText("♥".repeat(Math.max(0, lives)) + "♡".repeat(Math.max(0, 3 - lives)), W - 18, 38);
    if (state !== "play" || paused) {
      ctx.fillStyle = "rgba(20,16,12,.55)"; ctx.fillRect(0, 0, W, H);
      ctx.textAlign = "center"; ctx.fillStyle = "#fff";
      ctx.font = "800 44px Gabarito, sans-serif";
      const h = paused ? t("Paused", "Duraklatıldı") : state === "over" ? t("Bugs reached production", "Bug'lar production'a ulaştı") : t("Bug hunt", "Bug avı");
      ctx.fillText(h, W / 2, H / 2 - 20);
      ctx.font = "600 20px Gabarito, sans-serif";
      const s = paused ? t("Press P to go on", "Devam için P'ye bas") : state === "over" ? t(`You caught ${score} points. Press Space or tap to try again.`, `${score} puan topladın. Tekrar için Boşluk'a bas ya da dokun.`) : t("Press Space or tap to start", "Başlamak için Boşluk'a bas ya da dokun");
      ctx.fillText(s, W / 2, H / 2 + 22);
    }
  }

  function loop(ts) {
    const dt = Math.min(0.033, (ts - last) / 1000 || 0); last = ts;
    if (state === "play" && !paused) step(dt);
    shake = Math.max(0, shake - dt);
    draw();
    requestAnimationFrame(loop);
  }
  function start() { if (state !== "play") { reset(); state = "play"; } }

  const map = { ArrowLeft: 1, ArrowRight: 1, ArrowUp: 1, " ": 1, a: 1, d: 1, w: 1 };
  addEventListener("keydown", (e) => {
    if (document.querySelector("dialog[open]") || /input|textarea/i.test(e.target.tagName)) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (map[k]) { e.preventDefault(); keys[k] = true; if (k === " " || k === "ArrowUp" || k === "w") start(); }
    if (k === "p" && state === "play") paused = !paused;
  });
  addEventListener("keyup", (e) => { keys[e.key.length === 1 ? e.key.toLowerCase() : e.key] = false; });
  addEventListener("blur", () => { for (const k in keys) keys[k] = false; if (state === "play") paused = true; });
  cv.addEventListener("pointerdown", () => { if (state !== "play") start(); else if (paused) paused = false; });
  document.querySelectorAll(".game-touch button").forEach((b) => {
    const k = b.dataset.k;
    b.addEventListener("pointerdown", (e) => { e.preventDefault(); keys[k] = true; start(); });
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => b.addEventListener(ev, () => { keys[k] = false; }));
  });
  document.getElementById("lang")?.addEventListener("click", () => setTimeout(showScores, 0));
  showScores();
  requestAnimationFrame(loop);
})();
