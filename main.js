// English is written in the HTML. This holds the Turkish text and swaps it in.
const tr = {
  "skip": "İçeriğe geç",
  "nav.work": "Deneyim",
  "nav.projects": "Projeler",
  "nav.skills": "Yetenekler",
  "nav.writing": "Yazılar",
  "nav.contact": "İletişim",
  "hero.hi": "Merhaba, ben",
  "hero.role": "DevOps Mühendisi",
  "hero.lede": "Build ve sürüm pipeline'larını ayakta tutuyor, onları bozan sorunların kaynağını buluyor ve geliştirme altyapısını daha güvenilir hale getiriyorum. Linux, CI/CD, bulut ve container'larla çalışıyor, tekrar eden işleri otomatikleştirmek için her gün yapay zekâ ajanları ve araçları kullanıyorum.",
  "hero.cta": "İletişime geç",
  "hero.cv": "Özgeçmişi indir",
  "work.h": "Deneyim",
  "work.now": "Temmuz 2025'ten beri",
  "work.intern.when": "Ekim 2024 – Ocak 2025",
  "work.intern.role": "DevOps Mühendisi Stajyer",
  "work.koc.when": "Şubat – Mart 2024",
  "work.koc.role": "Sistem Mühendisi Stajyer",
  "work.koc.org": "Kocasinan Belediyesi",
  "edu.when": "2018 – 2024",
  "edu.deg": "Bilgisayar Mühendisliği Lisans",
  "edu.uni": "Erciyes Üniversitesi",
  "edu.huawei": "Huawei Cloud Acceleration Programı: VPC tasarımı, ECS yönetimi, bulut altyapısı ve güvenliği.",
  "projects.h": "Projeler",
  "orb.tag": "Ne yaptığını gösteren altyapı ajanları.",
  "orb.p1": "Orbitron'a bir Git reposu verin. Kodu okur; Dockerfile, AWS, Google Cloud veya Azure için OpenTofu ve bir GitHub Actions workflow'u yazar, bunları gerçek araçlarla tarayıp fiyatlar, production'dan önce bir insanın onayını bekler, sonra uygulamayı build edip çalıştırır ve ayakta tutar.",
  "orb.s1": "Analiz",
  "orb.s2": "Üretim",
  "orb.s3": "Doğrulama ve tarama",
  "orb.s4": "Maliyet ve bütçe",
  "orb.s5": "Onay",
  "orb.s6": "Kurulum",
  "orb.s7": "Build, çalıştır, yokla",
  "orb.p2": "Sürümden sonra bir gözcü her uygulamayı yoklar. Üst üste iki başarısız kontrol bir olay açar: container'ı yeniden başlatır, bellek yetmediyse limiti artırır, sonra son sağlıklı imaja geri döner. Her sonuç gerçek, çalışmadı ya da bekletildi olarak işaretlenir; hiçbir şey uydurulmaz.",
  "orb.shot": "Orbitron'da bir çalıştırma. Her sonuç bir aracın gerçekten çalışıp çalışmadığını söyler, apply adımı bir insanın onayını bekler.",
  "orb.link": "GitHub'da kaynak kodu",
  "orb.more": "Mimari ve detaylar",
  "ask.h": "Bana sor",
  "ask.mode": "Soru",
  "fact.1": "Temmuz 2025'ten beri DevOps Mühendisi",
  "fact.2b": "%25'e kadar",
  "fact.2": "pipeline çalışmasıyla daha hızlı build",
  "fact.3b": "İşe açığım",
  "fact.3": "DevOps, bulut ve SRE rolleri",
  "foot.status": "Durum",
  "view.timeline": "Zaman çizelgesi",
  "ask.lede": "İşimle ilgili sorular burada, tarayıcında CV'mden cevaplanıyor. Yapay zekâ servisi yok, hiçbir şey bir yere gönderilmiyor.",
  "ask.label": "Sorun",
  "ask.ph": "Hangi projelerde Kubernetes kullandın?",
  "ask.send": "Sor",
  "ask.c1": "Hangi projelerde Kubernetes kullandın?",
  "ask.c2": "Build'leri nasıl hızlandırdın?",
  "ask.c3": "İşte yapay zekâyı nasıl kullanıyorsun?",
  "ask.c4": "Yeni fırsatlara açık mısın?",
  "play.h": "Oyun alanı",
  "play.s": "Canlı DevOps paneli",
  "play.sd": "Bu sitenin kendi deploy'ları, süreleri ve uptime'ı, doğrudan GitHub Actions'tan.",
  "play.g": "Bug avı",
  "play.gd": "Sunucu kabinlerinin üstünden zıpla, bug'ları production'a ulaşmadan yakala.",
  "play.l": "Mimari laboratuvarı",
  "play.d": "3D veri merkezi",
  "play.dd": "Blok figür, fareyle çevirebileceğin küçük bir sunucu odasında.",
  "play.ld": "Sürükle bırakla küçük bir altyapı kur, bağla ve deploy edilişini izle.",
  "play.hint": "İpucu: her yerde ` (Türkçe klavyede \") tuşuna basınca terminal açılır. Bir de eski hile kodlarından biri burada hâlâ çalışıyor.",
  "repos.h": "GitHub'daki diğer projeler",
  "soc.tag": "Yönetilen güvenlik sağlayıcıları için otonom güvenlik operasyonları.",
  "soc.p1": "Alarmları sınırlı ve açıklanabilir yapay zekâ akıl yürütmesiyle önceliklendiren bir SOC analiz platformu. Birden fazla SIEM'den gelen alarmlar OCSF'ye normalize edilir, FastAPI motoru tarafından incelenir ve TheHive veya Jira'ya aktarılır. Salt okunur MCP sunucuları ajana Wazuh, tehdit istihbaratı ve ClickHouse erişimi verir. GHCR üzerinden kind staging kümesine smoke testlerle, ardından onaylı production'a dağıtılır.",
  "soc.link": "Mimari dokümanları ve ADR'ler",
  "soc.src": "GitHub'da kaynak kod",
  "hl.wip": "Devam ediyor",
  "hl.tag": "Oracle Cloud Always Free üzerinde GitOps ile yönetilen bir Kubernetes kümesi.",
  "hl.p1": "Tek bir Oracle Cloud Always Free VM'de, tamamen Git'ten yönetilen bir k3s kümesi. Argo CD repoyu tek bir \"app of apps\" kökü üzerinden izler ve geri kalan her şeyi dağıtır. Prune ve self-heal açık olduğu için elle yapılan bir değişiklik Git'teki hâline geri döner. kube-prometheus-stack metrikleri toplar, örnek podinfo servisi metriklerini bir ServiceMonitor ile verir. Grafana'ya açık port yerine Cloudflare Tunnel üzerinden erişilecek. Aynı uygulamalar yerel test için k3d'de de çalışır.",
  "hl.link": "Kod ve yol haritası GitHub'da",
  "skills.h": "Yetenekler",
  "hero.bubble": "Merhaba!",
  "term.h": "Terminal",
  "term.run": "Çalıştır",
  "term.lede": "Kabuk mu seversin? Ona beni sor. whoami, kubectl get skills ya da help dene.",
  "focus.h": "Ne yapıyorum",
  "focus.d1": "Birçok repoda build, test ve sürümler için Jenkins ve GitHub Actions pipeline'ları",
  "focus.d2": "Linux sunucular, Docker ve Kubernetes, AWS ve Huawei Cloud üzerinde bulut altyapısı",
  "focus.d3": "Terraform ve Ansible ile kod olarak altyapı, JFrog Artifactory'de artifact yönetimi",
  "focus.d4": "Prometheus ve Grafana ile izleme, bir şey bozulduğunda log ve kök neden analizi",
  "focus.ai.h": "İşimde yapay zekâ",
  "focus.a1": "Altyapı işlerini planlayan, kontrol eden ve çalıştıran çok ajanlı sistemler; production adımlarını bir insan onaylar",
  "focus.a2": "Ajanlara araçlara ve verilere güvenli, salt okunur erişim veren MCP sunucuları",
  "focus.a3": "Claude, Gemini, OpenAI ve yerel Ollama modelleriyle LLM entegrasyonları",
  "focus.a4": "Pipeline, script ve altyapı kodunu daha hızlı yazmak için Claude Code gibi yapay zekâ kodlama ajanları",
  "work.o1": "Birden çok repoda otomatik build, test ve güvenilir sürümler için Jenkins CI/CD pipeline'ları geliştirip sürdürüyorum.",
  "work.o2": "Pipeline çalışmasını optimize ederek, gereksiz adımları kaldırarak ve tekrar kullanılabilir otomasyon script'leri ekleyerek build performansını %25'e kadar iyileştirdim.",
  "work.o3": "CI/CD hatalarını ve operasyonel sorunları log analizi, sağlık kontrolleri ve sorun gidermeyle inceleyip build ortamlarını kararlı tutuyorum.",
  "work.o4": "Teknik sorunları çözmek, otomasyonu ve yazılım teslimatını iyileştirmek için geliştirme ve altyapı ekipleriyle çalışıyorum.",
  "work.i1": "JFrog Artifactory yönetimine destek verdim: repo yönetimi, rol tabanlı erişim kontrolü ve geliştirme ekipleri için artifact saklama.",
  "work.i2": "Artifact saklama politikaları kurdum; ortam temizliği ve yeniden kurulumunu Jenkins pipeline'larıyla otomatikleştirdim.",
  "work.i3": "Jenkins agent ayarları, build node yönetimi ve dağıtık CI/CD ortamlarında sorun gidermeye yardım ettim.",
  "work.k1": "İç sistemler için VMware ve Hyper-V sanallaştırmasıyla çalıştım.",
  "work.k2": "Servislerin ayakta kalması için Linux ve Windows Server yönetimi, yapılandırma ve sorun gidermeye yardım ettim.",
  "sk.ai": "Yapay zekâ ve ajanlar",
  "sk.cicd": "CI/CD ve otomasyon",
  "sk.cont": "Container ve orkestrasyon",
  "sk.cloud": "Bulut ve altyapı",
  "sk.obs": "İzleme ve sorun giderme",
  "sk.sys": "İşletim sistemleri",
  "sk.dev": "Geliştirme ve araçlar",
  "writing.h": "Yazılar",
  "writing.all": "Medium'daki tüm yazılar",
  "writing.blog": "Blogdaki kısa notlarım",
  "contact.h": "İletişim",
  "contact.p": "DevOps, bulut ya da SRE ekibine birini mi arıyorsunuz, pipeline'lar ve yapay zekâ ajanları üzerine konuşmak mı istiyorsunuz? Yazın.",
  "contact.cv": "Özgeçmiş (PDF)",
  "contact.status": "Yeni fırsatlara açığım",
  "contact.clock": "Türkiye'de saat",
  "contact.copy": "Kopyala",
  "form.h": "Ya da buradan mesaj gönderin",
  "form.name": "Ad",
  "form.email": "E-posta",
  "form.msg": "Mesaj",
  "form.send": "Mesajı gönder",
  "foot.meta": "Statik HTML ve CSS, GitHub Actions ile yayınlanıyor."
};

// Hop and wave when the figure is pointed at or tapped.
const avatar = document.getElementById("avatar");
if (avatar) {
  avatar.tabIndex = 0;
  const hop = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    avatar.classList.remove("is-hopping");
    void avatar.offsetWidth;
    avatar.classList.add("is-hopping");
  };
  avatar.addEventListener("pointerenter", hop);
  avatar.addEventListener("click", hop);
  avatar.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hop(); } });
  avatar.addEventListener("animationend", (e) => { if (e.animationName === "hop") avatar.classList.remove("is-hopping"); });
}

// CV per language. Put the Turkish PDF in the repo and set tr to its name; until then both use the English one.
const CV = { en: "Bugrahan_Surucu_cv.pdf", tr: null };
const cvFor = (lang) => CV[lang] || CV.en;

const nodes = [...document.querySelectorAll("[data-i18n]")];
const en = Object.fromEntries(nodes.map((n) => [n.dataset.i18n, n.textContent]));
const button = document.getElementById("lang");

function setLang(lang) {
  const dict = lang === "tr" ? tr : en;
  nodes.forEach((n) => {
    const text = dict[n.dataset.i18n];
    if (text) n.textContent = text;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((n) => {
    n.dataset.phEn ??= n.placeholder;
    n.placeholder = lang === "tr" ? tr[n.dataset.i18nPh] || n.dataset.phEn : n.dataset.phEn;
  });
  document.documentElement.lang = lang;
  button.textContent = lang === "tr" ? "EN" : "TR";
  button.setAttribute("aria-label", lang === "tr" ? "Switch to English" : "Türkçe'ye geç");
  localStorage.setItem("lang", lang);
  document.querySelectorAll("a[data-cv]").forEach((a) => { a.href = cvFor(lang); });
  renderDates();
}

button.addEventListener("click", () => setLang(document.documentElement.lang === "tr" ? "en" : "tr"));

// Medium posts. writing.json is refreshed from the Medium RSS feed by the
// deploy workflow every day; the post already in the HTML is the fallback.
function renderDates() {
  const locale = document.documentElement.lang === "tr" ? "tr-TR" : "en-GB";
  document.querySelectorAll("#posts time").forEach((t) => {
    const d = new Date(t.getAttribute("datetime") + "T12:00:00Z");
    if (!isNaN(d)) t.textContent = d.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });
  });
}

function postItem(p) {
  const li = document.createElement("li");
  li.className = "post";
  const a = document.createElement("a");
  a.href = p.link;
  if (p.lang) a.lang = p.lang;
  const title = document.createElement("span");
  title.className = "post-title";
  title.textContent = p.title;
  a.append(title);
  if (p.summary) {
    const sum = document.createElement("span");
    sum.className = "post-sum";
    sum.textContent = p.summary;
    a.append(sum);
  }
  const time = document.createElement("time");
  time.setAttribute("datetime", p.date);
  li.append(a, time);
  return li;
}

fetch("writing.json", { cache: "no-cache" })
  .then((r) => (r.ok ? r.json() : null))
  .then((data) => {
    const posts = (data && data.posts || []).filter((p) => /^https:\/\//.test(p.link)).slice(0, 6);
    if (!posts.length) return;
    document.getElementById("posts").replaceChildren(...posts.map(postItem));
    renderDates();
  })
  .catch(() => {});

const saved = localStorage.getItem("lang");
const initial = saved || ((navigator.language || "").toLowerCase().startsWith("tr") ? "tr" : "en");
if (initial === "tr") setLang("tr"); else renderDates();

// Theme: follows the device until the moon/sun button picks one.
const themeBtn = document.getElementById("theme");
const darkQuery = matchMedia("(prefers-color-scheme: dark)");
function isDark() {
  const t = document.documentElement.dataset.theme;
  return t ? t === "dark" : darkQuery.matches;
}
function syncThemeButton() {
  const dark = isDark();
  const trLang = document.documentElement.lang === "tr";
  themeBtn.setAttribute("aria-pressed", String(dark));
  themeBtn.setAttribute("aria-label", dark ? (trLang ? "Açık temaya geç" : "Switch to light mode") : (trLang ? "Koyu temaya geç" : "Switch to dark mode"));
  document.querySelector('meta[name="theme-color"]').setAttribute("content", dark ? "#16222e" : "#cfe3f3");
}
themeBtn.addEventListener("click", () => {
  const next = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
  syncThemeButton();
});
darkQuery.addEventListener("change", syncThemeButton);
button.addEventListener("click", syncThemeButton);
syncThemeButton();

// Terminal. Every answer is plain text built here; nothing typed is ever
// inserted as HTML.
const term = (() => {
  const out = document.getElementById("term-out");
  const form = document.getElementById("term-form");
  const input = document.getElementById("term-cmd");
  const chips = document.getElementById("term-chips");
  if (!out || !form) return null;
  const history = [];
  let hIdx = 0;
  const T = () => document.documentElement.lang === "tr";

  const line = (text, cls) => {
    const div = document.createElement("div");
    if (cls) div.className = cls;
    div.textContent = text;
    out.append(div);
    return div;
  };
  const link = (label, href) => {
    const div = document.createElement("div");
    const a = document.createElement("a");
    a.href = href; a.textContent = label;
    if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
    div.append(a);
    out.append(div);
  };

  const commands = {
    help: () => line(T()
      ? "Komutlar: whoami, kubectl get skills, ls projects, cat experience.txt, ai, contact, cv, uptime, theme, sudo hire-me, clear"
      : "Commands: whoami, kubectl get skills, ls projects, cat experience.txt, ai, contact, cv, uptime, theme, sudo hire-me, clear"),
    whoami: () => line(T()
      ? "Buğrahan Sürücü, DevOps Mühendisi @ Orion Innovation.\nPipeline'ları ayakta tutar, bozulanı bulur, tekrar eden işi yapay zekâ ajanlarıyla otomatikleştirir."
      : "Buğrahan Sürücü, DevOps Engineer @ Orion Innovation.\nKeeps pipelines running, finds what broke them, and hands repetitive work to AI agents."),
    "kubectl get skills": () => line(
      "NAME           STATUS    TOOLS\n" +
      "ci-cd          Running   jenkins, github-actions, ansible, terraform\n" +
      "containers     Running   docker, kubernetes\n" +
      "cloud          Running   aws, huawei-cloud, vmware, hyper-v\n" +
      "observability  Running   prometheus, grafana, sonarqube\n" +
      "ai-agents      Running   multi-agent, mcp, claude, gemini, openai, ollama\n" +
      "code           Running   python, typescript, sql, shell"),
    "ls projects": () => {
      line("orbitron/   saas-soc/", "dim");
      link("orbitron  → github.com/bugrasurucu/autonomous-devops-platform", "https://github.com/bugrasurucu/autonomous-devops-platform");
      link("saas-soc  → bugrasurucu.is-a.dev/Saas-Soc", "https://bugrasurucu.is-a.dev/Saas-Soc/");
      link("homelab  → github.com/bugrasurucu/homelab", "https://github.com/bugrasurucu/homelab");
    },
    "cat experience.txt": () => line(T()
      ? "2025–     DevOps Mühendisi, Orion Innovation\n2024–25   DevOps Mühendisi Stajyer, Orion Innovation\n2024      Sistem Mühendisi Stajyer, Kocasinan Belediyesi\n2018–24   Bilgisayar Mühendisliği, Erciyes Üniversitesi"
      : "2025–     DevOps Engineer, Orion Innovation\n2024–25   DevOps Engineer Intern, Orion Innovation\n2024      System Engineer Intern, Kocasinan Municipality\n2018–24   B.Sc. Computer Engineering, Erciyes University"),
    ai: () => line(T()
      ? "Çok ajanlı sistemler, MCP sunucuları, Claude/Gemini/OpenAI/Ollama entegrasyonları ve her gün Claude Code."
      : "Multi-agent systems, MCP servers, Claude/Gemini/OpenAI/Ollama integrations, and Claude Code every day."),
    contact: () => {
      link("bugrasurucu.dev@gmail.com", "mailto:bugrasurucu.dev@gmail.com");
      link("linkedin.com/in/bugrahansurucu", "https://www.linkedin.com/in/bugrahansurucu");
      link("github.com/bugrasurucu", "https://github.com/bugrasurucu");
    },
    cv: () => { const f = cvFor(T() ? "tr" : "en"); link(T() ? f + " indiriliyor…" : f, f); },
    uptime: () => {
      const start = new Date("2024-10-01T00:00:00Z");
      const days = Math.floor((Date.now() - start) / 864e5);
      line(T() ? `DevOps'ta ${days} gün, load average: kahve, kahve, kahve` : `${days} days in DevOps, load average: coffee, coffee, coffee`);
    },
    theme: () => { themeBtn.click(); line(T() ? "Tema değişti." : "Theme switched.", "dim"); },
    "sudo hire-me": () => {
      line(T() ? "[sudo] parola gerekmiyor. Erişim verildi ✔" : "[sudo] no password needed. Access granted ✔");
      link(T() ? "→ Bana e-posta at" : "→ Send me an email", "mailto:bugrasurucu.dev@gmail.com");
      const av = document.getElementById("avatar");
      if (av) av.click();
    },
    clear: () => out.replaceChildren(),
  };
  const aliases = { "?": "help", "ls": "ls projects", "projects": "ls projects", "skills": "kubectl get skills", "experience": "cat experience.txt", "hire-me": "sudo hire-me", "yardım": "help" };

  function run(raw) {
    const cmd = raw.trim().replace(/\s+/g, " ");
    if (!cmd) return;
    line(cmd, "cmd");
    history.push(cmd); hIdx = history.length;
    const key = commands[cmd.toLowerCase()] ? cmd.toLowerCase() : aliases[cmd.toLowerCase()];
    if (key && commands[key]) commands[key]();
    else if (/^echo /i.test(cmd)) line(cmd.slice(5));
    else if (/^sudo /i.test(cmd)) line(T() ? "Bu olay raporlanacak. (Şaka. sudo hire-me dene.)" : "This incident will be reported. (Kidding. Try sudo hire-me.)");
    else line(T() ? `komut bulunamadı: ${cmd}. help yaz.` : `command not found: ${cmd}. Type help.`, "dim");
    out.scrollTop = out.scrollHeight;
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); run(input.value); input.value = ""; });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && hIdx > 0) { hIdx--; input.value = history[hIdx]; e.preventDefault(); }
    if (e.key === "ArrowDown") { hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] || ""; e.preventDefault(); }
  });
  ["whoami", "kubectl get skills", "ls projects", "ai", "sudo hire-me"].forEach((c) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = c;
    b.addEventListener("click", () => run(c));
    chips.append(b);
  });
  function greet() {
    out.replaceChildren();
    line(T() ? "Hoş geldin. Komutları görmek için help yaz." : "Welcome. Type help to see the commands.", "dim");
  }
  greet();
  button.addEventListener("click", greet);
  return { run };
})();

// ---------- Design layer: buddy, pipeline timeline, tilt cards, cursor, sparks ----------
document.documentElement.classList.add("js");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const isTR = () => document.documentElement.lang === "tr";

// Pipeline timeline: each stage turns green as it scrolls into view.
(() => {
  const stages = [...document.querySelectorAll(".timeline .stage")];
  stages.forEach((li) => {
    const fill = document.createElement("span");
    fill.className = "track-fill";
    li.prepend(fill);
    const h3 = li.querySelector("h3");
    if (h3) {
      const tag = document.createElement("span");
      tag.className = "stage-status";
      tag.dataset.running = li.classList.contains("running") ? "1" : "";
      h3.append(tag);
    }
  });
  const labelStatus = () => document.querySelectorAll(".stage-status").forEach((t) => {
    t.textContent = t.dataset.running ? (isTR() ? "çalışıyor" : "running") : (isTR() ? "başarılı" : "passed");
  });
  labelStatus();
  button.addEventListener("click", labelStatus);
  if (reduceMotion.matches || !("IntersectionObserver" in window)) { stages.forEach((s) => s.classList.add("passed")); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("passed"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -35% 0px" });
  stages.forEach((s) => io.observe(s));
})();

// Project cards: a soft light follows the pointer; technology chips under each card.
(() => {
  document.querySelectorAll(".project.tilt").forEach((card) => {
    const stack = card.querySelector(".stack");
    if (stack) {
      const ul = document.createElement("ul");
      ul.className = "chips";
      stack.textContent.split(",").map((t) => t.trim()).filter(Boolean).forEach((t, i) => {
        const li = document.createElement("li");
        li.textContent = t; li.style.setProperty("--i", i);
        ul.append(li);
      });
      stack.after(ul);
    }
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    card.addEventListener("pointermove", (e) => {
      if (reduceMotion.matches || !fine.matches) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
      card.classList.add("is-tilting");
    });
    card.addEventListener("pointerleave", () => {
      card.classList.remove("is-tilting");
    });
  });
})();

// Buddy: a small copy of the figure that follows you and changes pose by section.
(() => {
  const buddy = document.getElementById("buddy");
  const src = document.querySelector(".hero .avatar");
  if (!buddy || !src) return;
  const svg = src.cloneNode(true);
  svg.removeAttribute("aria-labelledby"); svg.removeAttribute("role");
  svg.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
  svg.querySelectorAll("title").forEach((n) => n.remove());
  const NS = "http://www.w3.org/2000/svg";
  const add = (parent, markup) => {
    const g = document.createElementNS(NS, "g");
    g.innerHTML = markup;
    parent.append(...g.childNodes);
  };
  const headInner = svg.querySelector(".head > g") || svg.querySelector(".head");
  add(headInner, `
    <g class="prop p-hardhat"><path fill="#f6b247" d="M92 70C92 26 228 26 228 70Z"/><path fill="#d9902a" d="M84 66H236C240 66 242 70 240 74H80C78 70 80 66 84 66Z"/><path fill="#d9902a" d="M152 30H168V66H152Z"/></g>
    <g class="prop p-headset"><path fill="none" stroke="#1d1b1f" stroke-width="8" stroke-linecap="round" d="M104 108C104 44 216 44 216 108"/><rect x="94" y="100" width="18" height="34" rx="7" fill="#1d1b1f"/><rect x="208" y="100" width="18" height="34" rx="7" fill="#1d1b1f"/><path fill="none" stroke="#1d1b1f" stroke-width="4" stroke-linecap="round" d="M216 132C214 150 196 156 182 154"/><circle cx="180" cy="154" r="5" fill="#1d1b1f"/></g>`);
  add(svg.querySelector(".fig"), `
    <g class="prop p-laptop"><path fill="#c9ced6" d="M108 210H212L206 262H114Z"/><path fill="#9aa1ad" d="M114 214H206L201 258H119Z"/><circle cx="160" cy="236" r="6" fill="#f6b247"/><path fill="#dfe3e8" d="M96 262H224C226 262 228 264 226 268L222 274H98L94 268C92 264 94 262 96 262Z"/></g>`);
  add(svg.querySelector(".arm-wave"), `
    <g class="prop p-pencil"><path fill="#f6b247" d="M228 262L268 300L262 306L222 268Z"/><path fill="#f2c9a0" d="M268 300L276 314L262 306Z"/><path fill="#ef6b5b" d="M222 268L228 262L222 256L216 262Z"/></g>`);
  buddy.prepend(svg);
  const bubble = document.getElementById("buddy-bubble");

  const poses = { focus: "laptop", work: "laptop", projects: "hardhat", skills: "hardhat", terminal: "headset", writing: "pencil", contact: "wave" };
  const lines = {
    laptop: ["Building pipelines…", "Pipeline kuruyorum…"],
    hardhat: ["Under construction 🚧", "Yapım aşamasında 🚧"],
    headset: ["Type help ↓", "help yaz ↓"],
    pencil: ["Writing things down", "Not alıyorum"],
    wave: ["Say hi!", "Selam ver!"],
    bye: ["See you! 👋", "Görüşürüz! 👋"],
  };
  let pose = "", bubbleTimer;
  const say = (key, ms = 2200) => {
    bubble.textContent = lines[key][isTR() ? 1 : 0];
    bubble.classList.add("is-on");
    clearTimeout(bubbleTimer);
    if (ms) bubbleTimer = setTimeout(() => bubble.classList.remove("is-on"), ms);
  };
  const hop = () => {
    if (reduceMotion.matches) return;
    buddy.classList.remove("is-hopping"); void buddy.offsetWidth; buddy.classList.add("is-hopping");
  };
  const setPose = (p, talk = true) => {
    if (p === pose) return;
    pose = p; buddy.dataset.pose = p;
    hop();
    if (talk) say(p);
  };
  buddy.addEventListener("animationend", (e) => { if (e.animationName === "hop") buddy.classList.remove("is-hopping"); });
  buddy.addEventListener("click", () => { hop(); say(pose === "bye" ? "bye" : pose || "wave"); });

  if (!("IntersectionObserver" in window)) return;
  const hero = document.querySelector(".hero");
  new IntersectionObserver(([e]) => buddy.classList.toggle("is-on", !e.isIntersecting), { threshold: 0.15 }).observe(hero);

  let footerOn = false;
  const sections = Object.keys(poses).map((id) => document.getElementById(id)).filter(Boolean);
  const visible = new Map();
  const pick = () => {
    if (footerOn) return;
    let best = null, bestRatio = 0;
    visible.forEach((ratio, el) => { if (ratio > bestRatio) { best = el; bestRatio = ratio; } });
    if (best) setPose(poses[best.id]);
  };
  const sectionIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) visible.set(e.target, e.intersectionRatio); else visible.delete(e.target); });
    pick();
  }, { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1], rootMargin: "-20% 0px -20% 0px" });
  sections.forEach((s) => sectionIO.observe(s));

  new IntersectionObserver(([e]) => {
    footerOn = e.isIntersecting;
    if (footerOn) { pose = ""; buddy.dataset.pose = "wave"; hop(); say("bye", 0); }
    else { bubble.classList.remove("is-on"); pick(); }
  }, { threshold: 0.6 }).observe(document.getElementById("foot"));
})();

// Custom cursor for mouse users: a dot and a ring that grows over things you can press.
(() => {
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  if (!fine.matches || reduceMotion.matches) return;
  const dot = document.querySelector(".cursor-dot"), ring = document.querySelector(".cursor-ring");
  let x = -100, y = -100, rx = x, ry = y, started = false;
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    x = e.clientX; y = e.clientY;
    dot.style.transform = `translate(${x}px, ${y}px)`;
    if (!started) { started = true; rx = x; ry = y; document.documentElement.classList.add("has-cursor"); loop(); }
    const hot = e.target.closest("a, button, .tile, .project.tilt, #avatar, .buddy, input");
    ring.classList.toggle("is-hot", !!hot);
  });
  addEventListener("pointerdown", () => ring.classList.add("is-down"));
  addEventListener("pointerup", () => ring.classList.remove("is-down"));
  document.addEventListener("mouseleave", () => document.documentElement.classList.remove("has-cursor"));
  document.addEventListener("mouseenter", () => started && document.documentElement.classList.add("has-cursor"));
  function loop() {
    rx += (x - rx) * 0.2; ry += (y - ry) * 0.2;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(loop);
  }
})();

// Buttons: a small burst of amber and sky sparks on press.
document.addEventListener("click", (e) => {
  const b = e.target.closest(".btn, .term-chips button, .term-run, .lang, .theme");
  if (!b || reduceMotion.matches) return;
  const colors = ["#f6b247", "#cfe3f3", "#ef6b5b", "#6cc28a"];
  for (let i = 0; i < 12; i++) {
    const s = document.createElement("span");
    s.className = "spark";
    const a = (Math.PI * 2 * i) / 12 + Math.random() * 0.4, d = 28 + Math.random() * 30;
    s.style.left = `${e.clientX}px`; s.style.top = `${e.clientY}px`;
    s.style.background = colors[i % colors.length];
    s.style.setProperty("--dx", `${Math.cos(a) * d}px`);
    s.style.setProperty("--dy", `${Math.sin(a) * d}px`);
    s.style.setProperty("--rot", `${Math.random() * 360}deg`);
    document.body.append(s);
    s.addEventListener("animationend", () => s.remove());
  }
});

// Contact: live clock in Türkiye, copy email, send the form without leaving the page.
(() => {
  const tr = () => document.documentElement.lang === "tr";
  const out = document.getElementById("clock-time");
  if (out) {
    const fmt = new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit" });
    const tick = () => { const now = new Date(); out.textContent = fmt.format(now); out.dateTime = now.toISOString(); };
    tick(); setInterval(tick, 15000);
  }

  const copy = document.getElementById("copy-mail");
  const tip = document.getElementById("copy-tip");
  let tipTimer;
  const show = (msg) => {
    tip.textContent = msg; tip.classList.add("is-on");
    clearTimeout(tipTimer); tipTimer = setTimeout(() => tip.classList.remove("is-on"), 1800);
  };
  copy?.addEventListener("click", async () => {
    const mail = copy.dataset.mail;
    let ok = false;
    try { await navigator.clipboard.writeText(mail); ok = true; }
    catch {
      const t = document.createElement("textarea");
      t.value = mail; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.append(t); t.select();
      try { ok = document.execCommand("copy"); } catch { ok = false; }
      t.remove();
    }
    show(ok ? (tr() ? "Kopyalandı!" : "Copied!") : mail);
  });

  const form = document.getElementById("msg-form");
  const status = document.getElementById("msg-status");
  const send = document.getElementById("msg-send");
  form?.addEventListener("submit", async (e) => {
    if (!window.fetch) return;
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return;
    send.disabled = true;
    status.className = "msg-status";
    status.textContent = tr() ? "Gönderiliyor…" : "Sending…";
    try {
      const res = await fetch("https://formsubmit.co/ajax/bugrasurucu.dev@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || String(body.success) === "false") throw new Error(body.message || res.status);
      form.reset();
      status.classList.add("ok");
      status.textContent = tr() ? "Mesajınız geldi, teşekkürler! En kısa sürede dönerim." : "Got it, thank you! I'll get back to you soon.";
    } catch {
      status.classList.add("err");
      status.textContent = tr() ? "Gönderilemedi. Lütfen e-postayla yazın." : "It didn't go through. Please email me instead.";
    } finally { send.disabled = false; }
  });
})();

// Arriving from another page with #section: jump there once the layout has settled
// (fonts, images, Medium list), then turn on smooth scrolling for in-page links.
(() => {
  const go = () => {
    const el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) el.scrollIntoView({ block: "start" });
  };
  if (location.hash) { go(); document.fonts?.ready.then(go); }
  addEventListener("load", () => {
    if (location.hash) go();
    requestAnimationFrame(() => document.documentElement.classList.add("smooth"));
  });
})();

// Other public repositories, from repos.json (refreshed from the GitHub API on every deploy and every morning).
fetch("repos.json", { cache: "no-cache" })
  .then((r) => (r.ok ? r.json() : null))
  .then((data) => {
    const repos = (data && data.repos || []).filter((r) => /^https:\/\/github\.com\//.test(r.url));
    if (!repos.length) return;
    const list = document.getElementById("repo-list");
    list.replaceChildren(...repos.map((r) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = r.url; a.className = "repo";
      const name = document.createElement("span"); name.className = "repo-name"; name.textContent = r.name;
      a.append(name);
      if (r.description) { const p = document.createElement("span"); p.className = "repo-desc"; p.textContent = r.description; a.append(p); }
      const meta = document.createElement("span"); meta.className = "repo-meta";
      meta.textContent = [r.language, r.stars ? `★ ${r.stars}` : ""].filter(Boolean).join("   ");
      if (meta.textContent) a.append(meta);
      li.append(a);
      return li;
    }));
    document.getElementById("more-repos").hidden = false;
  })
  .catch(() => {});

// Career as `git log --graph`. Facts are the same as the timeline above; hashes are decoration.
(() => {
  const out = document.getElementById("gitlog-out");
  if (!out) return;
  const rows = [
    ["*", "5e1d0c7", "HEAD -> main", "Open to new DevOps roles", "Yeni DevOps rollerine açık", "now", "şimdi"],
    ["| *", "9a3c2f1", "orbitron", "Rewrite: every result says whether it really ran", "Yeniden yazım: her sonuç gerçekten çalışıp çalışmadığını söylüyor", "Dec 2026", "Ara 2026"],
    ["| *", "2b7e4d0", "", "First commit of Orbitron, an AI DevOps platform", "Yapay zekâ DevOps platformu Orbitron'un ilk commit'i", "Mar 2026", "Mar 2026"],
    ["|/", ""],
    ["*", "c41f8a2", "", "Build performance up to 25% faster at Orion", "Orion'da build performansı %25'e kadar hızlandı", "", ""],
    ["*", "8d02b6e", "", "Merge branch 'orion-intern': DevOps Engineer, Orion Innovation", "Merge branch 'orion-intern': DevOps Mühendisi, Orion Innovation", "Jul 2025", "Tem 2025"],
    ["|\\", ""],
    ["| *", "7f19a3c", "orion-intern", "Jenkins agents, build nodes and distributed CI troubleshooting", "Jenkins agent'ları, build node'ları ve dağıtık CI sorun giderme", "Jan 2025", "Oca 2025"],
    ["| *", "41d0a9e", "", "Artifact retention policies, cleanup and rebuilds with Jenkins", "Artifact saklama politikaları, Jenkins ile temizlik ve yeniden kurulum", "", ""],
    ["| *", "1c8e5f3", "", "Start: DevOps Engineer Intern, JFrog Artifactory administration", "Başlangıç: DevOps Mühendisi Stajyer, JFrog Artifactory yönetimi", "Oct 2024", "Eki 2024"],
    ["|/", ""],
    ["*", "3a6b9e0", "", "Merge branch 'erciyes': B.Sc. Computer Engineering", "Merge branch 'erciyes': Bilgisayar Mühendisliği lisans", "2024", "2024"],
    ["|\\", ""],
    ["| *", "0f7c3b9", "kocasinan", "System Engineer Intern: VMware, Hyper-V, Linux and Windows Server", "Sistem Mühendisi Stajyer: VMware, Hyper-V, Linux ve Windows Server", "Feb 2024", "Şub 2024"],
    ["| *", "6d4e2a8", "", "Huawei Cloud Acceleration Program: VPC, ECS and security", "Huawei Cloud Acceleration Programı: VPC, ECS ve güvenlik", "", ""],
    ["| *", "e2a71d4", "erciyes", "Start Computer Engineering, Erciyes University", "Erciyes Üniversitesi Bilgisayar Mühendisliği'ne başla", "2018", "2018"],
    ["|/", ""],
    ["*", "0000001", "", "Hello, world", "Merhaba, dünya", "", ""],
  ];
  const span = (cls, text) => { const s = document.createElement("span"); s.className = cls; s.textContent = text; return s; };
  function render() {
    const T = document.documentElement.lang === "tr";
    out.replaceChildren();
    rows.forEach(([g, hash, ref, en, tr, den, dtr]) => {
      const line = document.createElement("span"); line.className = "gl-row";
      const graph = span("gl-graph", g.replace(/\\\\/g, "\\").padEnd(4));
      line.append(graph);
      const text = span("gl-text", "");
      if (hash) {
        text.append(span("gl-hash", hash + " "));
        if (ref) { text.append(span("gl-ref", `(${ref}) `)); }
        text.append(span("gl-msg", T ? tr : en));
        const d = T ? dtr : den; if (d) text.append(span("gl-date", d));
      }
      line.append(text);
      out.append(line);
    });
  }
  render();
  document.getElementById("lang")?.addEventListener("click", () => setTimeout(render, 0));
  const tl = document.querySelector(".timeline"), gl = document.getElementById("gitlog");
  document.querySelectorAll("#work .view-switch button").forEach((b) => b.addEventListener("click", () => {
    const git = b.dataset.view === "gitlog";
    tl.hidden = git; gl.hidden = !git;
    document.querySelectorAll("#work .view-switch button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    if (git) [...out.children].forEach((r, i) => { r.style.animationDelay = `${i * 45}ms`; });
  }));
})();

// Ask me: switch between the question box and the terminal.
(() => {
  const sw = document.getElementById("ask-switch");
  if (!sw) return;
  const btns = sw.querySelectorAll("button");
  btns.forEach((b) => b.addEventListener("click", () => {
    const term = b.dataset.mode === "term";
    document.getElementById("mode-term").hidden = !term;
    document.getElementById("mode-ask").hidden = term;
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    (term ? document.getElementById("term-cmd") : document.getElementById("ask-q"))?.focus({ preventScroll: true });
  }));
})();
