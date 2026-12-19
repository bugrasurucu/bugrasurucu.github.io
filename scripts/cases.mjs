// Builds /work/<slug>/ case study pages into the folder given as the first argument (default _site).
// Every claim here comes from my CV. Nothing company-internal: no system names, no numbers I can't share.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { bi, head, foot, esc } from "./site-parts.mjs";

const out = process.argv[2] || "_site";

export const cases = [
  {
    slug: "faster-jenkins-builds",
    role: ["DevOps Engineer, Orion Innovation", "DevOps Mühendisi, Orion Innovation"],
    when: ["2025 to now", "2025'ten bugüne"],
    title: ["Builds up to 25% faster without new hardware", "Yeni donanım olmadan %25'e kadar daha hızlı build"],
    summary: ["Jenkins pipelines across many repositories had grown slow. I made them faster by removing work, not by adding machines.", "Birçok repodaki Jenkins pipeline'ları yavaşlamıştı. Makine eklemek yerine yapılan işi azaltarak hızlandırdım."],
    result: ["up to 25%", "%25'e kadar"],
    resultLabel: ["faster builds", "daha hızlı build"],
    tools: ["Jenkins", "Shell scripting", "Git"],
    sections: [
      ["The situation", "Durum",
        "I look after Jenkins CI/CD pipelines for many repositories in an enterprise setting. Each one builds, tests and prepares a release. Pipelines like these tend to grow one quick fix at a time, and every extra minute is paid by every developer on every push.",
        "Kurumsal bir ortamda birçok reponun Jenkins CI/CD pipeline'larından sorumluyum. Her biri build alıyor, test ediyor ve sürüm hazırlıyor. Bu tür pipeline'lar zamanla küçük yamalarla büyüyor ve fazladan her dakikayı her push'ta her geliştirici ödüyor."],
      ["What I did", "Ne yaptım",
        "I went through how the pipelines actually ran instead of how they were meant to run. Steps that did the same work twice, or work nobody used any more, came out. Logic that was copied between pipelines moved into reusable automation scripts, so a fix in one place reached every repository that used it.",
        "Pipeline'ların nasıl çalışması gerektiğine değil, gerçekte nasıl çalıştığına baktım. Aynı işi iki kez yapan ya da artık kimsenin kullanmadığı adımları çıkardım. Pipeline'lar arasında kopyalanan mantığı yeniden kullanılabilir otomasyon script'lerine taşıdım; böylece tek yerdeki bir düzeltme onu kullanan bütün repolara ulaştı."],
      ["Result", "Sonuç",
        "Builds got up to 25% faster. Shared scripts also made the pipelines easier to read and change, because the same behaviour lives in one place.",
        "Build'ler %25'e kadar hızlandı. Ortak script'ler pipeline'ları okumayı ve değiştirmeyi de kolaylaştırdı, çünkü aynı davranış artık tek bir yerde duruyor."],
      ["What I took from it", "Çıkardığım ders",
        "The cheapest speed-up is work you stop doing. Measure the pipeline as it runs, then delete before you optimize.",
        "En ucuz hızlandırma, yapmayı bıraktığın iştir. Pipeline'ı çalışırken ölç, optimize etmeden önce sil."],
    ],
  },
  {
    slug: "artifact-retention",
    role: ["DevOps Engineer Intern, Orion Innovation", "DevOps Mühendisi Stajyer, Orion Innovation"],
    when: ["Oct 2024 to Jan 2025", "Ekim 2024 - Ocak 2025"],
    title: ["Artifact storage that cleans up after itself", "Kendini temizleyen artifact deposu"],
    summary: ["Build artifacts and test environments piled up until someone cleaned them by hand. I turned that into retention policies and Jenkins jobs.", "Build artifact'ları ve test ortamları biri elle temizleyene kadar birikiyordu. Bunu saklama politikalarına ve Jenkins işlerine dönüştürdüm."],
    result: ["automated", "otomatik"],
    resultLabel: ["cleanup and rebuilds", "temizlik ve yeniden kurulum"],
    tools: ["JFrog Artifactory", "Jenkins", "RBAC", "Shell"],
    sections: [
      ["The situation", "Durum",
        "During my internship I helped run JFrog Artifactory for development teams: repositories, role-based access and artifact storage. Every build adds artifacts, and test environments drift the longer they live. Without rules, storage only grows and cleanup becomes a chore someone remembers too late.",
        "Stajım boyunca geliştirme ekipleri için JFrog Artifactory yönetimine destek verdim: repolar, rol tabanlı erişim ve artifact depolama. Her build artifact ekliyor, test ortamları da yaşadıkça bozuluyor. Kural olmadan depolama yalnızca büyüyor ve temizlik birinin çok geç hatırladığı bir angaryaya dönüşüyor."],
      ["What I did", "Ne yaptım",
        "I implemented artifact retention policies, so what is kept and for how long is written down once instead of decided case by case. I also automated environment cleanup and rebuilds with Jenkins pipelines, so an environment could be reset to a known state by running a job instead of by hand.",
        "Artifact saklama politikaları kurdum; neyin ne kadar tutulacağı her seferinde ayrı ayrı değil, bir kez yazılı olarak belirlendi. Ortam temizliğini ve yeniden kurulumu da Jenkins pipeline'larıyla otomatikleştirdim; bir ortam elle değil, bir iş çalıştırılarak bilinen bir duruma döndürülebiliyordu."],
      ["Result", "Sonuç",
        "Cleanup stopped depending on someone remembering it, and rebuilding an environment became a repeatable job. Alongside this I helped configure Jenkins agents and build nodes, which is where I learned how much of CI reliability lives in the machines underneath it.",
        "Temizlik birinin hatırlamasına bağlı olmaktan çıktı, bir ortamı yeniden kurmak tekrarlanabilir bir işe dönüştü. Bunun yanında Jenkins agent'larının ve build node'larının yapılandırılmasına yardım ettim; CI güvenilirliğinin ne kadarının alttaki makinelerde yattığını orada öğrendim."],
      ["What I took from it", "Çıkardığım ders",
        "If a task needs remembering, it needs automating. A policy written once beats a cleanup done every month.",
        "Hatırlanması gereken bir iş otomatikleştirilmeyi bekliyordur. Bir kez yazılan politika, her ay yapılan temizlikten iyidir."],
    ],
  },
  {
    slug: "ci-failures",
    role: ["DevOps Engineer, Orion Innovation", "DevOps Mühendisi, Orion Innovation"],
    when: ["2025 to now", "2025'ten bugüne"],
    title: ["Finding out why the build is red", "Build neden kırmızı, bulmak"],
    summary: ["When a pipeline fails, teams are blocked. My part is to find the real cause, fix it and keep it from coming back.", "Bir pipeline kırıldığında ekipler bekler. Benim işim gerçek nedeni bulmak, düzeltmek ve tekrar etmesini önlemek."],
    result: ["root cause", "kök neden"],
    resultLabel: ["over quick retries", "hızlı yeniden denemeye karşı"],
    tools: ["Jenkins", "Linux", "Log analysis", "Health checks"],
    sections: [
      ["The situation", "Durum",
        "A red build can mean broken code, a broken test, a full disk on a build node or a network hiccup. From the outside they look the same, and the easy answer is to press retry until it turns green.",
        "Kırmızı bir build bozuk kod, bozuk bir test, bir build node'unda dolan disk ya da bir ağ aksaklığı anlamına gelebilir. Dışarıdan hepsi aynı görünür ve kolay cevap, yeşile dönene kadar yeniden denemeye basmaktır."],
      ["What I did", "Ne yaptım",
        "I investigate CI/CD failures and operational issues through log analysis, system health checks and troubleshooting. I separate failures caused by code from failures caused by the build environment, and work with the development and infrastructure teams to fix whichever side it is.",
        "CI/CD hatalarını ve operasyonel sorunları log analizi, sistem sağlık kontrolleri ve sorun giderme ile inceliyorum. Koddan kaynaklanan hataları build ortamından kaynaklananlardan ayırıyor, hangi taraftaysa geliştirme ve altyapı ekipleriyle birlikte düzeltiyorum."],
      ["Result", "Sonuç",
        "More stable build environments and more reliable releases, and fewer failures that come back because they were only retried. Each one that gets explained is one teams stop working around.",
        "Daha kararlı build ortamları, daha güvenilir sürümler ve yalnızca yeniden denendiği için geri dönen daha az hata. Açıklanan her hata, ekiplerin etrafından dolaşmayı bıraktığı bir hata oluyor."],
      ["What I took from it", "Çıkardığım ders",
        "Retrying hides the problem until a release day. The same idea later became the core rule of Orbitron: a result has to say what really happened.",
        "Yeniden denemek sorunu bir sürüm gününe kadar saklar. Aynı fikir sonradan Orbitron'un temel kuralı oldu: bir sonuç gerçekte ne olduğunu söylemeli."],
    ],
  },
];

if (import.meta.url === `file://${process.argv[1]}`) {
  cases.forEach((c, i) => {
    const next = cases[(i + 1) % cases.length];
    const html = head({ title: `${c.title[0]} · Buğrahan Sürücü`, description: c.summary[0], path: `/work/${c.slug}/`, type: "article" }) +
`  <main id="main" class="page case-page">
    <p class="crumb"><a href="/#cases">${bi("Case studies", "Vaka çalışmaları")}</a></p>
    <p class="case-role">${bi(esc(c.role[0]), esc(c.role[1]))} · ${bi(esc(c.when[0]), esc(c.when[1]))}</p>
    <h1 class="page-h">${bi(esc(c.title[0]), esc(c.title[1]))}</h1>
    <p class="page-lede">${bi(esc(c.summary[0]), esc(c.summary[1]))}</p>
    <div class="case-stat"><b>${bi(esc(c.result[0]), esc(c.result[1]))}</b><span>${bi(esc(c.resultLabel[0]), esc(c.resultLabel[1]))}</span></div>
    <div class="prose">
${c.sections.map(([hen, htr, pen, ptr]) => `      <h2>${bi(esc(hen), esc(htr))}</h2>\n      <p>${bi(esc(pen), esc(ptr))}</p>`).join("\n")}
      <h2>${bi("Tools", "Araçlar")}</h2>
      <ul class="case-tools">${c.tools.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    </div>
    <p class="case-next"><a href="/work/${next.slug}/">${bi("Next case: " + esc(next.title[0]), "Sonraki vaka: " + esc(next.title[1]))}</a></p>
` + foot();
    mkdirSync(join(out, "work", c.slug), { recursive: true });
    writeFileSync(join(out, "work", c.slug, "index.html"), html);
  });
  console.log(`${cases.length} case studies written`);
}
