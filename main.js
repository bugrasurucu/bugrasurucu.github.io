// English is written in the HTML. This holds the Turkish text and swaps it in.
const tr = {
  "skip": "İçeriğe geç",
  "nav.work": "Deneyim",
  "nav.projects": "Projeler",
  "nav.skills": "Yetenekler",
  "nav.contact": "İletişim",
  "hero.lede": "İstanbul'da DevOps mühendisiyim. Build'leri hızlandırıp sürümleri sakinleştiriyorum: Jenkins pipeline'ları, artifact yönetimi, container'lar, bulut altyapısı ve son zamanlarda altyapıyı sizin yerinize yöneten ajanlar.",
  "hero.ga": "GA sürüm build'i",
  "hero.standalone": "Standalone build",
  "hero.cap": "Orion Innovation'da aşamaları yeniden düzenleyip gereksiz adımları kaldırarak ve tekrar kullanılabilir script'ler yazarak kısalttığım build süreleri.",
  "work.h": "Deneyim",
  "work.now": "Temmuz 2025'ten beri",
  "loc.ist": "İstanbul",
  "work.o1": "6-7 repoda 10'dan fazla Jenkins multibranch pipeline'ı kurup sürdürüyorum; üç ayda bir çıkan GA sürümleri ve sürekli teslimat bunlarla yürüyor.",
  "work.o2": "GA build'ini 22 saatten 18 saate (%18), standalone build'i 6 saatten 4,5 saate (%25) indirdim.",
  "work.o3": "25-30 Jenkins job'ını haftalık kontroller ve loglara dayalı kök neden analiziyle ayakta tutuyorum.",
  "work.intern.when": "Ekim 2024 – Ocak 2025",
  "work.intern.role": "DevOps Mühendisi Stajyer",
  "work.i1": "12 ekip ve 70 kullanıcı için yaklaşık 10 JFrog Artifactory reposunu yönettim: RBAC, güvenli artifact saklama, sürüm izlenebilirliği.",
  "work.i2": "Gereksiz depolamayı durduran saklama politikaları ve lab ortamını tekrarlanabilir testler için temizleyip yeniden kuran bir Jenkins pipeline'ı ekledim.",
  "work.i3": "Dağıtık build'ler için Jenkins agent'larını, node ayarlarını ve erişim kontrollerini yönettim.",
  "work.koc.when": "Şubat – Mart 2024",
  "work.koc.role": "Sistem Mühendisi Stajyer",
  "work.koc.org": "Kocasinan Belediyesi",
  "work.k1": "İç servisler için VMware ve Hyper-V sanallaştırması kurdum; Linux ve Windows sunucuları ile ağın ayakta kalmasını sağladım.",
  "edu.deg": "Bilgisayar Mühendisliği Lisans",
  "edu.uni": "Erciyes Üniversitesi",
  "edu.huawei": "Huawei Cloud Acceleration Programı: VPC tasarımı, ECS yönetimi ve bulut güvenliği.",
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
  "sk.cicd": "CI/CD ve container",
  "sk.cloud": "Bulut ve altyapı",
  "sk.obs": "İzleme ve kalite",
  "sk.sys": "Sistemler",
  "sk.dev": "Kod ve yapay zekâ",
  "contact.h": "İletişim",
  "contact.p": "DevOps ya da platform ekibine birini mi arıyorsunuz, pipeline'lar üzerine konuşmak mı istiyorsunuz? Yazın.",
  "contact.cv": "Özgeçmiş (PDF)",
  "foot": "Statik HTML ve CSS, bir GitHub Actions workflow'u ile yayınlanıyor."
};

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
}

button.addEventListener("click", () => setLang(document.documentElement.lang === "tr" ? "en" : "tr"));

const saved = localStorage.getItem("lang");
const initial = saved || ((navigator.language || "").toLowerCase().startsWith("tr") ? "tr" : "en");
if (initial === "tr") setLang("tr");
