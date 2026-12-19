// 3D data center made of CSS 3D boxes. No WebGL, no library.
(() => {
  const scene = document.getElementById("dc"), world = document.getElementById("dc-world"), fig = document.getElementById("dc-figure");
  if (!scene) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (cls, css) => { const d = document.createElement("div"); d.className = cls; if (css) Object.assign(d.style, css); return d; };

  function box(cls, x, y, z, w, h, d, ry = 0) {
    const b = el("dc-box " + cls);
    b.style.transform = `translate3d(${x}px, ${y - h / 2}px, ${z}px) rotateY(${ry}deg)`;
    const face = (name, fw, fh, tf) => { const f = el("dc-face " + name, { width: fw + "px", height: fh + "px", left: -fw / 2 + "px", top: -fh / 2 + "px", transform: tf }); b.append(f); return f; };
    const front = face("front", w, h, `translateZ(${d / 2}px)`);
    face("back", w, h, `rotateY(180deg) translateZ(${d / 2}px)`);
    face("side", d, h, `rotateY(-90deg) translateZ(${w / 2}px)`);
    face("side", d, h, `rotateY(90deg) translateZ(${w / 2}px)`);
    face("lid", w, d, `rotateX(90deg) translateZ(${h / 2}px)`);
    world.append(b);
    return front;
  }

  const floor = el("dc-floor"); world.append(floor);
  const W = 64, H = 168, D = 58;
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 4; i++) {
      const front = box("rack", (i - 1.5) * (W + 6), 0, side * 115, W, H, D, side === 1 ? 180 : 0);
      for (let u = 0; u < 9; u++) {
        const unit = el("dc-unit"); front.append(unit);
        const led = el("dc-led" + (Math.random() < 0.15 ? " warn" : "")); led.style.animationDelay = `${(Math.random() * 2).toFixed(2)}s`; led.style.animationDuration = `${(0.8 + Math.random() * 1.6).toFixed(2)}s`;
        unit.append(led);
      }
    }
  });
  // A cable tray across the top of the aisle, and a desk with a screen at the end of it.
  box("tray", 0, -H - 14, 0, 300, 8, 24);
  box("desk", 0, 0, 205, 110, 46, 44);
  const screen = box("screen", 0, -46, 196, 70, 42, 6);
  screen.textContent = "$ kubectl get pods";
  world.append(fig); // the figure stands in the aisle

  let ry = 58, rx = -16, vy = 0, spin = !reduce, dragging = false, lastT = 0;
  function apply() {
    const s = Math.min(1, scene.clientWidth / 720);
    world.style.transform = `translateY(${(70 * s - (1 - s) * 40).toFixed(1)}px) scale(${s.toFixed(3)}) rotateX(${rx}deg) rotateY(${ry}deg)`;
    fig.style.transform = `translate3d(-50%, -100%, 20px) rotateY(${-ry}deg)`;
  }
  function tick(t) {
    const dt = Math.min(0.05, (t - lastT) / 1000 || 0); lastT = t;
    if (!dragging) { ry += vy * dt; vy *= Math.pow(0.08, dt); if (spin && Math.abs(vy) < 6) ry += 9 * dt; }
    apply(); requestAnimationFrame(tick);
  }
  scene.addEventListener("pointerdown", (e) => {
    dragging = true; scene.setPointerCapture(e.pointerId); scene.classList.add("grab");
    let px = e.clientX, py = e.clientY, pt = performance.now();
    const mv = (ev) => {
      const now = performance.now(), dx = ev.clientX - px;
      ry += dx * 0.45; rx = Math.max(-40, Math.min(-4, rx - (ev.clientY - py) * 0.25));
      vy = (dx * 0.45) / Math.max(0.008, (now - pt) / 1000);
      px = ev.clientX; py = ev.clientY; pt = now;
    };
    const up = () => { dragging = false; scene.classList.remove("grab"); scene.removeEventListener("pointermove", mv); scene.removeEventListener("pointerup", up); scene.removeEventListener("pointercancel", up); vy = Math.max(-400, Math.min(400, vy)); };
    scene.addEventListener("pointermove", mv); scene.addEventListener("pointerup", up); scene.addEventListener("pointercancel", up);
  });
  document.querySelectorAll("[data-turn]").forEach((b) => b.addEventListener("click", () => { ry += Number(b.dataset.turn); vy = 0; }));
  const spinBtn = document.getElementById("dc-spin");
  spinBtn.setAttribute("aria-pressed", String(spin));
  spinBtn.addEventListener("click", () => { spin = !spin; spinBtn.setAttribute("aria-pressed", String(spin)); });
  document.getElementById("dc-light").addEventListener("click", () => scene.classList.toggle("lights-off"));
  fig.addEventListener("click", () => { fig.classList.remove("hop"); void fig.offsetWidth; fig.classList.add("hop"); });
  apply(); requestAnimationFrame(tick);
})();
