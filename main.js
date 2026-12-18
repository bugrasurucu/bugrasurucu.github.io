// English is written in the HTML. This holds the Turkish text and swaps it in.
const tr = {
  "skip": "İçeriğe geç",
  "nav.work": "Deneyim",
  "nav.projects": "Projeler",
  "nav.skills": "Yetenekler",
  "nav.writing": "Yazılar",
  "nav.contact": "İletişim",
  "hero.hi": "Merhaba, ben",
  "hero.role": "İstanbul'da DevOps mühendisiyim",
  "hero.lede": "Build ve sürüm pipeline'larını ayakta tutuyor, onları bozan sorunların kaynağını buluyor ve geliştirme altyapısını daha güvenilir hale getiriyorum. Linux, CI/CD, bulut ve container'larla çalışıyor, tekrar eden işleri otomatikleştirmek için her gün yapay zekâ ajanları ve araçları kullanıyorum.",
  "hero.cta": "İletişime geç",
  "hero.cv": "Özgeçmişi indir",
  "work.h": "Deneyim",
  "work.now": "Temmuz 2025'ten beri",
  "loc.ist": "İstanbul",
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
  "orb.link": "GitHub'da kaynak kodu",
  "soc.tag": "Yönetilen güvenlik sağlayıcıları için otonom güvenlik operasyonları.",
  "soc.p1": "Alarmları sınırlı ve açıklanabilir yapay zekâ akıl yürütmesiyle önceliklendiren bir SOC analiz platformu. Birden fazla SIEM'den gelen alarmlar OCSF'ye normalize edilir, FastAPI motoru tarafından incelenir ve TheHive veya Jira'ya aktarılır. Salt okunur MCP sunucuları ajana Wazuh, tehdit istihbaratı ve ClickHouse erişimi verir. GHCR üzerinden kind staging kümesine smoke testlerle, ardından onaylı production'a dağıtılır.",
  "soc.link": "Mimari dokümanları ve ADR'ler",
  "skills.h": "Yetenekler",
  "hero.bubble": "Merhaba!",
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
  "contact.h": "İletişim",
  "contact.p": "DevOps, bulut ya da SRE ekibine birini mi arıyorsunuz, pipeline'lar ve yapay zekâ ajanları üzerine konuşmak mı istiyorsunuz? Yazın.",
  "contact.cv": "Özgeçmiş (PDF)",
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

const nodes = [...document.querySelectorAll("[data-i18n]")];
const en = Object.fromEntries(nodes.map((n) => [n.dataset.i18n, n.textContent]));
const button = document.getElementById("lang");

function setLang(lang) {
  const dict = lang === "tr" ? tr : en;
  nodes.forEach((n) => {
    const text = dict[n.dataset.i18n];
    if (text) n.textContent = text;
  });
  document.documentElement.lang = lang;
  button.textContent = lang === "tr" ? "EN" : "TR";
  button.setAttribute("aria-label", lang === "tr" ? "Switch to English" : "Türkçe'ye geç");
  localStorage.setItem("lang", lang);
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
