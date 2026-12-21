// Extras on every page: a terminal that opens with ` (or the >_ button), a question
// assistant that answers from my CV (no AI service, nothing leaves the browser),
// and a secret retro theme behind the Konami code.
(() => {
  const root = document.documentElement;
  const TR = () => root.lang === "tr";
  const onHome = !!document.getElementById("top");
  const home = (hash) => (onHome ? `#${hash}` : `/#${hash}`);

  // ---------- Knowledge base: everything the assistant can say comes from here ----------
  const KB = [
    { tags: ["kubernetes", "k8s", "helm", "kustomize", "kind", "cluster", "kume", "orkestrasyon", "orchestration"],
      en: "Kubernetes shows up in both of my projects. Orbitron has a Helm chart (linted and checked against the Kubernetes schemas in CI) and can generate Kubernetes manifests. Saas-Soc deploys with Kustomize to a kind staging cluster, runs smoke tests, then a gated production deploy. Docker and Kubernetes are also part of my daily work.",
      tr: "Kubernetes iki projemde de var. Orbitron'un bir Helm chart'ı var (CI'da lint'leniyor ve Kubernetes şemalarına karşı kontrol ediliyor) ve Kubernetes manifest'leri üretebiliyor. Saas-Soc, Kustomize ile bir kind staging kümesine dağıtılıyor, smoke testlerden geçip onaylı bir production dağıtımına gidiyor. Docker ve Kubernetes günlük işimin de parçası.",
      links: [["Orbitron", "/projects/orbitron/"], ["Saas-Soc", "https://bugrasurucu.is-a.dev/Saas-Soc/"]] },
    { tags: ["docker", "container", "konteyner", "image", "imaj", "socket", "soket"],
      en: "Docker is everywhere in my work: Linux servers with Docker at Orion, and in Orbitron every scan runs in a throw-away container while one small runner is the only part allowed to touch the Docker socket.",
      tr: "Docker işimin her yerinde: Orion'da Docker çalışan Linux sunucular, Orbitron'da ise her tarama tek kullanımlık bir container'da çalışıyor ve Docker soketine yalnızca küçük bir runner dokunabiliyor.",
      links: [["Docker socket note", "/blog/docker-socket-runner/"]] },
    { tags: ["jenkins", "pipeline", "ci", "cd", "cicd", "build", "derleme", "release", "surum", "yayin", "%25", "25", "optimize", "hizlandir", "performans", "performance"],
      en: "At Orion Innovation I build and maintain Jenkins CI/CD pipelines across many repositories. I improved build performance by up to 25% by removing redundant steps and adding reusable automation scripts, and I dig into CI/CD failures with log analysis and health checks.",
      tr: "Orion Innovation'da birçok repoda Jenkins CI/CD pipeline'ları geliştirip sürdürüyorum. Gereksiz adımları kaldırıp yeniden kullanılabilir otomasyon script'leri ekleyerek build performansını %25'e kadar iyileştirdim. CI/CD hatalarını log analizi ve sağlık kontrolleriyle inceliyorum.",
      links: [["Work", home("work")]] },
    { tags: ["github", "actions", "workflow", "cosign", "sbom", "dependabot", "codeql"],
      en: "I use GitHub Actions for Orbitron (CI with real PostgreSQL and real Docker, CD with SBOM, provenance and keyless cosign signatures) and for this site, which validates itself, deploys to Pages and checks its own uptime every 30 minutes.",
      tr: "GitHub Actions'ı Orbitron'da (gerçek PostgreSQL ve gerçek Docker ile CI, SBOM, provenance ve keyless cosign imzalı CD) ve kendini doğrulayan, Pages'e yayınlanan ve her 30 dakikada bir ayakta olup olmadığını kontrol eden bu sitede kullanıyorum.",
      links: [["How this site is published", "/blog/bu-site-nasil-yayinlaniyor/"], ["Status", "/status/"]] },
    { tags: ["terraform", "opentofu", "tofu", "ansible", "iac", "infrastructure", "altyapi", "kod", "localstack", "checkov"],
      en: "Infrastructure as code: Terraform and Ansible at work, and OpenTofu in Orbitron, which writes OpenTofu for AWS, Google Cloud or Azure, validates it, scans it with Checkov and plans or applies it against LocalStack behind an approval.",
      tr: "Kod olarak altyapı: işte Terraform ve Ansible, Orbitron'da ise OpenTofu. Orbitron AWS, Google Cloud veya Azure için OpenTofu yazıyor, doğruluyor, Checkov ile tarıyor ve onaydan sonra LocalStack'e karşı plan ya da apply çalıştırıyor.",
      links: [["Provider mirror note", "/blog/opentofu-provider-mirror/"]] },
    { tags: ["aws", "cloud", "bulut", "huawei", "ec2", "s3", "rds", "lambda", "iam", "azure", "gcp", "google"],
      en: "Cloud: AWS (EC2, S3, RDS, Lambda, IAM) and Huawei Cloud. I joined the Huawei Cloud Acceleration Program during university (VPC design, ECS, security). Orbitron prices AWS and Azure live from their public price lists.",
      tr: "Bulut: AWS (EC2, S3, RDS, Lambda, IAM) ve Huawei Cloud. Üniversitede Huawei Cloud Acceleration Programı'na katıldım (VPC tasarımı, ECS, güvenlik). Orbitron AWS ve Azure fiyatlarını herkese açık fiyat listelerinden canlı alıyor." },
    { tags: ["prometheus", "grafana", "monitoring", "izleme", "alert", "alarm", "observability", "log", "root", "kok", "neden", "incident", "olay"],
      en: "Monitoring and troubleshooting: Prometheus and Grafana, log analysis and root-cause analysis. In Orbitron, real Prometheus metrics open incidents, and a watcher restarts, raises memory after an out-of-memory kill, or rolls back, verifying each step.",
      tr: "İzleme ve sorun giderme: Prometheus ve Grafana, log analizi ve kök neden analizi. Orbitron'da gerçek Prometheus metrikleri olay açıyor; bir gözcü yeniden başlatıyor, bellek yetmeyince limiti artırıyor ya da geri alıyor ve her adımı doğruluyor." },
    { tags: ["ai", "yapay", "zeka", "agent", "ajan", "mcp", "llm", "claude", "gemini", "openai", "ollama", "model", "multi"],
      en: "AI in my work: multi-agent systems that plan, check and run infrastructure work with a person approving production steps, MCP servers that give agents read-only access to tools and data, LLM integrations with Claude, Gemini, OpenAI and Ollama, and AI coding agents such as Claude Code every day.",
      tr: "İşimde yapay zekâ: production adımlarını bir insanın onayladığı, altyapı işini planlayan, kontrol eden ve çalıştıran çok ajanlı sistemler; ajanlara araçlara ve verilere salt okunur erişim veren MCP sunucuları; Claude, Gemini, OpenAI ve Ollama entegrasyonları; ve her gün Claude Code gibi kodlama ajanları." },
    { tags: ["orbitron", "autonomous", "otonom", "platform", "self", "healing"],
      en: "Orbitron reads a Git repository, writes a Dockerfile, OpenTofu and a GitHub Actions workflow, scans and prices them with real tools, waits for a person before production, then builds, runs and watches the app. Every result says whether it really ran.",
      tr: "Orbitron bir Git deposunu okuyor; Dockerfile, OpenTofu ve GitHub Actions workflow'u yazıyor, bunları gerçek araçlarla tarayıp fiyatlıyor, production'dan önce bir insanı bekliyor, sonra uygulamayı build edip çalıştırıyor ve izliyor. Her sonuç gerçekten çalışıp çalışmadığını söylüyor.",
      links: [["Orbitron", "/projects/orbitron/"], ["Building Orbitron", "/blog/orbitron-agents-that-show-their-work/"]] },
    { tags: ["saas", "soc", "security", "guvenlik", "siem", "wazuh", "ocsf", "fastapi", "thehive", "jira", "rabbitmq"],
      en: "Saas-Soc is a SOC analysis platform: alerts from several SIEMs are normalized to OCSF, triaged with bounded, explainable AI reasoning by a FastAPI engine and passed to TheHive or Jira. Read-only MCP servers give the agent Wazuh, threat intelligence and ClickHouse.",
      tr: "Saas-Soc bir SOC analiz platformu: birden fazla SIEM'den gelen alarmlar OCSF'ye normalize ediliyor, bir FastAPI motoru sınırlı ve açıklanabilir yapay zekâ ile önceliklendiriyor ve TheHive ya da Jira'ya aktarıyor. Salt okunur MCP sunucuları ajana Wazuh, tehdit istihbaratı ve ClickHouse erişimi veriyor.",
      links: [["Saas-Soc docs", "https://bugrasurucu.is-a.dev/Saas-Soc/"]] },
    { tags: ["experience", "deneyim", "tecrube", "job", "work", "calis", "career", "kariyer", "role", "pozisyon", "now", "simdi", "currently", "orion", "company", "sirket", "intern", "staj", "kocasinan", "years", "yil"],
      en: "DevOps Engineer at Orion Innovation since July 2025. Before that: DevOps Engineer Intern at Orion Innovation (Oct 2024 to Jan 2025) and System Engineer Intern at Kocasinan Municipality (Feb to Mar 2024).",
      tr: "Temmuz 2025'ten beri Orion Innovation'da DevOps Mühendisiyim. Öncesinde Orion Innovation'da DevOps Mühendisi Stajyer (Ekim 2024 - Ocak 2025) ve Kocasinan Belediyesi'nde Sistem Mühendisi Stajyer (Şubat - Mart 2024).",
      links: [["Work", home("work")]] },
    { tags: ["education", "egitim", "university", "universite", "erciyes", "degree", "lisans", "okul", "school", "mezun", "graduat", "study", "studied", "okudu", "bachelor", "diploma", "bolum"],
      en: "B.Sc. in Computer Engineering, Erciyes University (2018 to 2024).",
      tr: "Erciyes Üniversitesi Bilgisayar Mühendisliği lisans (2018 - 2024)." },
    { tags: ["artifactory", "jfrog", "artifact", "retention", "cleanup", "temizlik", "rbac"],
      en: "As an intern at Orion I supported JFrog Artifactory administration (repositories, role-based access, storage), implemented artifact retention policies and automated environment cleanup and rebuilds with Jenkins.",
      tr: "Orion'daki stajımda JFrog Artifactory yönetimine destek verdim (repolar, rol tabanlı erişim, depolama), artifact saklama politikaları kurdum ve ortam temizliği ile yeniden kurulumları Jenkins ile otomatikleştirdim." },
    { tags: ["linux", "redhat", "ubuntu", "centos", "windows", "server", "sunucu", "vmware", "hyper", "virtualization", "sanal"],
      en: "Linux (Red Hat, Ubuntu, CentOS) and Windows Server administration, plus VMware and Hyper-V virtualization from my internship at Kocasinan Municipality.",
      tr: "Linux (Red Hat, Ubuntu, CentOS) ve Windows Server yönetimi, Kocasinan Belediyesi stajımdan da VMware ve Hyper-V sanallaştırma." },
    { tags: ["python", "typescript", "sql", "language", "dil", "programming", "programlama", "code", "nestjs", "nextjs", "react"],
      en: "I write Python, TypeScript, SQL and shell. Orbitron is TypeScript (NestJS 11 and Next.js 16), Saas-Soc uses FastAPI and Next.js.",
      tr: "Python, TypeScript, SQL ve shell yazıyorum. Orbitron TypeScript (NestJS 11 ve Next.js 16), Saas-Soc ise FastAPI ve Next.js kullanıyor." },
    { tags: ["contact", "iletisim", "hiring", "role", "roles", "pozisyon", "email", "eposta", "mail", "hire", "linkedin", "reach", "ulas", "open", "available", "firsat", "opportunit"],
      en: "I'm open to new opportunities. Email bugrasurucu.dev@gmail.com, or use the form in the contact section.",
      tr: "Yeni fırsatlara açığım. bugrasurucu.dev@gmail.com adresine yazabilir ya da iletişim bölümündeki formu kullanabilirsiniz.",
      links: [["Contact", home("contact")], ["LinkedIn", "https://www.linkedin.com/in/bugrahansurucu"]] },
    { tags: ["cv", "resume", "ozgecmis"],
      en: "My CV is a PDF you can download from the top of the home page.",
      tr: "Özgeçmişim ana sayfanın üstünden indirilebilen bir PDF.",
      links: [["CV (PDF)", "/Bugrahan_Surucu_cv.pdf"]] },
    { tags: ["site", "website", "portfolio", "portfolyo", "pages", "built", "yapildi", "monitored"],
      en: "This site is plain HTML, CSS and JavaScript on GitHub Pages, checked and deployed by GitHub Actions, with an uptime check every 30 minutes and 100 in all four Lighthouse categories.",
      tr: "Bu site GitHub Pages'te düz HTML, CSS ve JavaScript; GitHub Actions ile kontrol edilip yayınlanıyor, her 30 dakikada bir ayakta mı diye bakılıyor ve Lighthouse'ta dört kategoride de 100 alıyor.",
      links: [["Status", "/status/"]] },
  ];

  const fold = (s) => s.toLowerCase()
    .replace(/[ıİ]/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").replace(/[âà]/g, "a");
  function ask(q) {
    const words = fold(q).split(/[^a-z0-9%#+]+/).filter((w) => w.length > 1);
    const scored = KB.map((k) => ({ k, s: k.tags.reduce((n, t) => n + (words.some((w) => w === t || (t.length >= 4 && w.startsWith(t)) || (w.length >= 6 && t.startsWith(w))) ? 1 : 0), 0) }))
      .filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
    if (!scored.length) return null;
    return scored.filter((x, i) => i === 0 || (i === 1 && x.s >= scored[0].s)).map((x) => x.k);
  }
  window.portfolioAsk = ask;

  // ---------- Terminal overlay ----------
  let dlg, out, input;
  const history = []; let hIdx = 0;
  const line = (text, cls) => { const d = document.createElement("div"); if (cls) d.className = cls; d.textContent = text; out.append(d); return d; };
  const link = (label, href) => { const d = document.createElement("div"); const a = document.createElement("a"); a.href = href; a.textContent = label; d.append(a); out.append(d); };
  const go = (href) => { if (href.startsWith("#")) { close(); location.hash = href.slice(1); } else location.href = href; };
  const targets = {
    home: "/", work: home("work"), experience: home("work"), deneyim: home("work"), projects: home("projects"), projeler: home("projects"),
    skills: home("skills"), yetenekler: home("skills"), writing: home("writing"), contact: home("contact"), iletisim: home("contact"),
    blog: "/blog/", orbitron: "/projects/orbitron/", status: "/status/", panel: "/status/", play: "/play/", game: "/play/", oyun: "/play/", lab: "/lab/",
  };
  const answer = (q) => {
    const hits = ask(q);
    if (!hits) { line(TR() ? "Bunu bilmiyorum. Kubernetes, Jenkins, AWS, yapay zekâ, Orbitron, deneyim ya da iletişim hakkında sorabilirsin." : "I don't know that one. Try Kubernetes, Jenkins, AWS, AI, Orbitron, experience or contact.", "dim"); return; }
    hits.forEach((k) => { line(TR() ? k.tr : k.en); (k.links || []).forEach(([l, h]) => link("→ " + l, h)); });
  };
  const commands = {
    help: () => line(TR()
      ? "whoami, ls, cd <yer>, ask <soru>, kubectl get skills, projects, play, lab, status, theme, lang, retro, clear, exit\nyerler: work, projects, skills, writing, contact, blog, orbitron, status, play, lab"
      : "whoami, ls, cd <place>, ask <question>, kubectl get skills, projects, play, lab, status, theme, lang, retro, clear, exit\nplaces: work, projects, skills, writing, contact, blog, orbitron, status, play, lab"),
    whoami: () => line(TR() ? "Buğrahan Sürücü, DevOps Mühendisi @ Orion Innovation." : "Buğrahan Sürücü, DevOps Engineer @ Orion Innovation."),
    ls: () => line("work/  projects/  skills/  writing/  contact/  blog/  orbitron/  status/  play/  lab/"),
    "kubectl get skills": () => line("NAME           STATUS    TOOLS\nci-cd          Running   jenkins, github-actions, ansible, terraform\ncontainers     Running   docker, kubernetes\ncloud          Running   aws, huawei-cloud, vmware\nobservability  Running   prometheus, grafana\nai-agents      Running   multi-agent, mcp, claude, gemini, openai, ollama"),
    projects: () => { link("orbitron/  → /projects/orbitron/", "/projects/orbitron/"); link("saas-soc/  → bugrasurucu.is-a.dev/Saas-Soc", "https://bugrasurucu.is-a.dev/Saas-Soc/"); link("homelab/  → github.com/bugrasurucu/homelab", "https://github.com/bugrasurucu/homelab"); },
    theme: () => { document.getElementById("theme")?.click(); line(TR() ? "Tema değişti." : "Theme switched.", "dim"); },
    lang: () => { document.getElementById("lang")?.click(); line(TR() ? "Dil: Türkçe" : "Language: English", "dim"); },
    retro: () => { toggleRetro(); line(root.classList.contains("retro") ? "RETRO MODE ON" : "retro mode off", "dim"); },
    "sudo hire-me": () => { line(TR() ? "[sudo] Erişim verildi ✔" : "[sudo] Access granted ✔"); link("→ bugrasurucu.dev@gmail.com", "mailto:bugrasurucu.dev@gmail.com"); },
    clear: () => out.replaceChildren(),
    exit: () => close(),
  };
  ["play", "lab", "status"].forEach((p) => { commands[p] = () => go(targets[p]); });
  function run(raw) {
    const cmd = raw.trim().replace(/\s+/g, " ");
    if (!cmd) return;
    line(cmd, "cmd");
    history.push(cmd); hIdx = history.length;
    const low = cmd.toLowerCase();
    const m = low.match(/^(cd|open|goto|git)\s+(.+)$/);
    if (commands[low]) commands[low]();
    else if (m) { const t = targets[fold(m[2]).replace(/\/$/, "")]; t ? go(t) : line(TR() ? `böyle bir yer yok: ${m[2]}` : `no such place: ${m[2]}`, "dim"); }
    else if (/^(ask|sor)\s+/i.test(cmd)) answer(cmd.replace(/^\S+\s+/, ""));
    else if (/\?$/.test(cmd) || cmd.split(" ").length > 2) answer(cmd);
    else line(TR() ? `komut bulunamadı: ${cmd}. help yaz.` : `command not found: ${cmd}. Type help.`, "dim");
    out.scrollTop = out.scrollHeight;
  }
  function build() {
    dlg = document.createElement("dialog");
    dlg.className = "tmode";
    dlg.setAttribute("aria-label", "Terminal");
    dlg.innerHTML = `<div class="term"><div class="term-bar"><span></span><span></span><span></span><b>bugra@portfolio: ~</b><button type="button" class="tmode-x" aria-label="Close">✕</button></div>
      <div class="term-out" role="log" aria-live="polite"></div>
      <form class="term-in" autocomplete="off"><label class="term-ps" for="tmode-cmd">$</label><input id="tmode-cmd" type="text" spellcheck="false" autocapitalize="off" aria-label="Command"></form></div>`;
    document.body.append(dlg);
    out = dlg.querySelector(".term-out"); input = dlg.querySelector("input");
    dlg.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); run(input.value); input.value = ""; });
    dlg.querySelector(".tmode-x").addEventListener("click", close);
    dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && hIdx > 0) { hIdx--; input.value = history[hIdx]; e.preventDefault(); }
      if (e.key === "ArrowDown") { hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] || ""; e.preventDefault(); }
      if (e.key === "Tab") {
        e.preventDefault();
        const v = input.value.toLowerCase(), all = [...Object.keys(commands), ...Object.keys(targets).map((t) => "cd " + t)];
        const hit = all.find((c) => c.startsWith(v) && c !== v); if (hit) input.value = hit;
      }
    });
    line(TR() ? "Terminal modu. help yaz, ya da bir soru sor. Kapatmak için Esc." : "Terminal mode. Type help, or ask a question. Esc closes it.", "dim");
  }
  function open() { if (!dlg) build(); if (!dlg.open) dlg.showModal(); input.focus(); }
  function close() { dlg?.open && dlg.close(); }
  window.portfolioTerminal = { open, close };
  document.getElementById("term-open")?.addEventListener("click", open);
  const typing = (el) => el && (el.isContentEditable || /^(input|textarea|select)$/i.test(el.tagName));
  addEventListener("keydown", (e) => {
    // ` on most keyboards, " (the key left of 1) on a Turkish Q keyboard.
    if (["`", "~", "\""].includes(e.key) && !typing(e.target) && !e.metaKey && !e.ctrlKey) {
      e.preventDefault(); dlg?.open ? close() : open();
    }
  });

  // ---------- Konami code: retro theme ----------
  const seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let pos = 0;
  function toast(msg) {
    const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.append(t); setTimeout(() => t.remove(), 2600);
  }
  function toggleRetro() {
    const on = root.classList.toggle("retro");
    sessionStorage.setItem("retro", on ? "1" : "");
    toast(on ? (TR() ? "★ RETRO MOD AÇIK ★  Kapatmak için kodu tekrar gir" : "★ RETRO MODE ON ★  Enter the code again to leave") : (TR() ? "Retro mod kapandı" : "Retro mode off"));
  }
  if (sessionStorage.getItem("retro")) root.classList.add("retro");
  addEventListener("keydown", (e) => {
    if (typing(e.target)) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = k === seq[pos] ? pos + 1 : (k === seq[0] ? 1 : 0);
    if (pos === seq.length) { pos = 0; toggleRetro(); }
  });

  // ---------- Header: shadow once scrolled, and mark the section in view ----------
  const top = document.querySelector(".top");
  if (top) {
    const onScroll = () => top.classList.toggle("is-scrolled", scrollY > 8);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    const links = [...top.querySelectorAll('nav a[href^="#"]')];
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]).filter(([id]) => document.getElementById(id)));
    if (map.size && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle("is-here", a === map.get(e.target.id))); });
      }, { rootMargin: "-45% 0px -50% 0px" });
      document.querySelectorAll("main > section[id]").forEach((s) => io.observe(s));
    }
  }

  // ---------- Installable app ----------
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("/sw.js").catch(() => {});
  let installEvt = null;
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault(); installEvt = e;
    const foot = document.querySelector(".foot");
    if (!foot || document.getElementById("install")) return;
    const p = document.createElement("p"); const b = document.createElement("button");
    b.id = "install"; b.type = "button"; b.className = "install-btn";
    b.textContent = TR() ? "Uygulama olarak yükle" : "Install as an app";
    b.addEventListener("click", async () => { installEvt.prompt(); await installEvt.userChoice; p.remove(); });
    p.append(b); foot.append(p);
  });

  // ---------- Ask section on the home page ----------
  const form = document.getElementById("ask-form");
  if (form) {
    const q = document.getElementById("ask-q"), log = document.getElementById("ask-log");
    const bubble = (text, who) => { const d = document.createElement("div"); d.className = "ask-msg " + who; d.textContent = text; log.append(d); return d; };
    const reply = (question) => {
      bubble(question, "me");
      const hits = ask(question);
      const d = bubble("", "bot");
      if (!hits) d.textContent = TR() ? "Bunu CV'mde bulamadım. Kubernetes, Jenkins, AWS, yapay zekâ, Orbitron, deneyim, eğitim ya da iletişim hakkında sorabilirsin." : "I couldn't find that in my CV. Try Kubernetes, Jenkins, AWS, AI, Orbitron, experience, education or contact.";
      else hits.forEach((k, i) => {
        const p = document.createElement("p"); p.textContent = TR() ? k.tr : k.en; d.append(p);
        if (k.links && k.links.length) { const l = document.createElement("p"); l.className = "ask-links"; k.links.forEach(([t, h]) => { const a = document.createElement("a"); a.href = h; a.textContent = t; l.append(a); }); d.append(l); }
      });
      log.scrollTop = log.scrollHeight;
    };
    form.addEventListener("submit", (e) => { e.preventDefault(); if (q.value.trim()) { reply(q.value.trim()); q.value = ""; } });
    document.querySelectorAll("#ask-chips button").forEach((b) => b.addEventListener("click", () => reply(b.textContent)));
  }
})();
