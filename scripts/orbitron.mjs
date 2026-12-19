// Builds projects/orbitron/index.html into the folder given as the first argument (default _site).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SITE, bi, head, foot } from "./site-parts.mjs";

const out = process.argv[2] || "_site";
const path = "/projects/orbitron/";

const stages = [
  ["Analyze", "Analiz", "Reads the repository through the GitHub, GitLab or Bitbucket API. No stack is invented when it can't tell.", "Depoyu GitHub, GitLab ya da Bitbucket API'si üzerinden okur. Anlayamadığı bir yığını uydurmaz."],
  ["Generate", "Üretim", "Writes the bundle once and stores it: Dockerfile, OpenTofu or Kubernetes manifests, a GitHub Actions workflow.", "Paketi bir kez yazıp saklar: Dockerfile, OpenTofu ya da Kubernetes manifest'leri, bir GitHub Actions workflow'u."],
  ["Validate and scan", "Doğrulama ve tarama", "tofu validate, Checkov and Hadolint in throw-away containers with no network.", "tofu validate, Checkov ve Hadolint, ağı olmayan tek kullanımlık container'larda çalışır."],
  ["Cost and budget", "Maliyet ve bütçe", "Prices the architecture, live from the AWS and Azure price lists when enabled. Over budget stops the run.", "Mimariyi fiyatlar, açıksa AWS ve Azure fiyat listelerinden canlı. Bütçe aşılırsa çalışma durur."],
  ["Approval", "Onay", "Production waits for a person. Checkov findings are shown to the approver.", "Production bir insanın onayını bekler. Checkov bulguları onaylayana gösterilir."],
  ["Provision", "Kurulum", "tofu apply against LocalStack when enabled.", "Açıksa LocalStack'e karşı tofu apply çalışır."],
  ["Build, run and probe", "Build, çalıştır, yokla", "Builds the image at the analyzed commit, runs it with limits, probes it and keeps it answering.", "İmajı analiz edilen commit'ten build eder, limitlerle çalıştırır, yoklar ve ayakta tutar."],
];

const tools = [
  ["Backend", "Backend", ["NestJS 11", "TypeScript", "Prisma 6", "PostgreSQL", "Redis", "Socket.IO"]],
  ["Web console", "Web konsolu", ["Next.js 16", "React 19"]],
  ["Infrastructure and scans", "Altyapı ve tarama", ["OpenTofu", "Checkov", "Hadolint", "LocalStack", "Trivy"]],
  ["Delivery", "Teslimat", ["Docker", "GitHub Actions", "Helm", "cosign", "SBOM"]],
  ["Monitoring", "İzleme", ["Prometheus", "Grafana", "Alertmanager"]],
  ["Models", "Modeller", ["Gemini", "Claude", "OpenAI", "Ollama"]],
];

const rules = [
  ["Every result says whether it ran.", "Her sonuç gerçekten çalışıp çalışmadığını söyler.", "REAL is a tool's own output, NOT RUN means the tool wasn't there and nothing was filled in, HELD waits for a person. A stage's verdict comes from those checks, never from text.", "REAL bir aracın kendi çıktısıdır, NOT RUN aracın olmadığını ve yerine bir şey yazılmadığını, HELD bir insanı beklediğini söyler. Bir aşamanın sonucu metinden değil bu kontrollerden çıkar."],
  ["The bundle is written once.", "Paket bir kez yazılır.", "Scans, the plan, the pull request and the console all read the same stored files, so what was scanned is what ships.", "Taramalar, plan, pull request ve konsol aynı saklanan dosyaları okur. Taranan şey yayına çıkan şeyin ta kendisidir."],
  ["A failed stage stops the run.", "Başarısız aşama çalışmayı durdurur.", "Invalid IaC, Hadolint errors, a cost above budget or a failed probe end the run. Later stages show as not run, never as passed.", "Geçersiz IaC, Hadolint hataları, bütçeyi aşan maliyet ya da başarısız yoklama çalışmayı bitirir. Sonraki aşamalar geçti değil, çalışmadı olarak görünür."],
  ["Only the runner touches Docker.", "Docker'a yalnızca runner dokunur.", "The API has no Docker socket. It calls the runner with a token and a short list of allowed calls, and the runner never accepts images, mounts or flags from callers.", "API'nin Docker soketi yoktur. Runner'ı bir token ve kısa bir izinli çağrı listesiyle çağırır. Runner dışarıdan imaj, mount ya da flag kabul etmez."],
  ["The model is optional.", "Model isteğe bağlıdır.", "Checks run with or without a model. With one, an agent reads the real results and writes a short review, and its token use is recorded from the provider's answer.", "Kontroller modelle de modelsiz de çalışır. Model varsa bir ajan gerçek sonuçları okuyup kısa bir değerlendirme yazar, token kullanımı sağlayıcının cevabından kaydedilir."],
];

const diagram = `<figure class="diagram">
        <div class="diagram-scroll"><svg viewBox="0 0 860 420" role="img" aria-labelledby="dg-t dg-d">
          <title id="dg-t">Orbitron components</title>
          <desc id="dg-d">The web console and Prometheus talk to the API. The API stores state in PostgreSQL, reads Git hosts and models, and calls the runner, the only part with a Docker socket, which runs scan jobs and released apps.</desc>
          <defs><marker id="dg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10Z" fill="currentColor"/></marker></defs>
          <g style="color: var(--ink)">
            <path class="dg-line" d="M210 95 C270 95 280 175 330 180"/>
            <path class="dg-line" d="M210 325 C270 325 280 235 330 230"/>
            <path class="dg-line" d="M530 170 C590 160 600 70 650 65"/>
            <path class="dg-line flow" d="M530 205 L650 205"/>
            <path class="dg-line" d="M740 240 L740 310"/>
            <path class="dg-line" d="M430 260 L430 330"/>
          </g>
          <text class="dg-lbl l-en" x="545" y="196">token, few calls</text>
          <text class="dg-lbl l-tr" x="545" y="196">token, az çağrı</text>
          <text class="dg-lbl" x="214" y="80">REST, Socket.IO</text>
          <text class="dg-lbl" x="214" y="352">/api/metrics</text>

          <rect class="dg-box" x="30" y="60" width="180" height="70" rx="18"/>
          <text class="dg-t l-en" x="50" y="92">Web console</text><text class="dg-t l-tr" x="50" y="92">Web konsolu</text>
          <text class="dg-s l-en" x="50" y="112">runs, costs, approvals</text><text class="dg-s l-tr" x="50" y="112">çalışmalar, maliyet, onay</text>

          <rect class="dg-box" x="30" y="290" width="180" height="70" rx="18"/>
          <text class="dg-t" x="50" y="322">Prometheus</text>
          <text class="dg-s l-en" x="50" y="342">Grafana, Alertmanager</text><text class="dg-s l-tr" x="50" y="342">Grafana, Alertmanager</text>

          <rect class="dg-box hot" x="330" y="150" width="200" height="110" rx="22"/>
          <text class="dg-t on-hot" x="352" y="190" style="font-size:20px">API</text>
          <text class="dg-s on-hot l-en" x="352" y="214">pipeline, five agents,</text><text class="dg-s on-hot l-tr" x="352" y="214">pipeline, beş ajan,</text>
          <text class="dg-s on-hot l-en" x="352" y="232">release watcher</text><text class="dg-s on-hot l-tr" x="352" y="232">yayın gözcüsü</text>

          <rect class="dg-box" x="650" y="30" width="180" height="70" rx="18"/>
          <text class="dg-t" x="670" y="62">PostgreSQL</text>
          <text class="dg-s l-en" x="670" y="82">Redis, optional</text><text class="dg-s l-tr" x="670" y="82">Redis, isteğe bağlı</text>

          <rect class="dg-box" x="650" y="170" width="180" height="70" rx="18"/>
          <text class="dg-t" x="670" y="202">Runner</text>
          <text class="dg-s l-en" x="670" y="222">the only Docker socket</text><text class="dg-s l-tr" x="670" y="222">tek Docker soketi</text>

          <rect class="dg-box soft" x="650" y="310" width="180" height="70" rx="18"/>
          <text class="dg-t l-en" x="670" y="342">Scan jobs</text><text class="dg-t l-tr" x="670" y="342">Tarama işleri</text>
          <text class="dg-s l-en" x="670" y="362">and released apps</text><text class="dg-s l-tr" x="670" y="362">ve yayındaki uygulamalar</text>

          <rect class="dg-box soft" x="330" y="330" width="200" height="70" rx="18"/>
          <text class="dg-t l-en" x="350" y="362">Git hosts, models</text><text class="dg-t l-tr" x="350" y="362">Git, modeller</text>
          <text class="dg-s l-en" x="350" y="382">Slack, webhooks, email</text><text class="dg-s l-tr" x="350" y="382">Slack, webhook, e-posta</text>
        </svg></div>
        <figcaption>${bi("What each part may do. The dashed line is the only way into Docker.", "Her parçanın yapabildiği. Kesikli çizgi Docker'a giden tek yol.")}</figcaption>
      </figure>`;

const ld = { "@context": "https://schema.org", "@type": "SoftwareSourceCode", name: "Orbitron", description: "Infrastructure agents that show their work.", codeRepository: "https://github.com/bugrasurucu/autonomous-devops-platform", programmingLanguage: "TypeScript", license: "https://opensource.org/licenses/MIT", author: { "@type": "Person", name: "Buğrahan Sürücü", url: SITE + "/" } };

const html = head({
  title: "Orbitron · Buğrahan Sürücü",
  description: "Orbitron reads a Git repository, writes Dockerfile, OpenTofu and GitHub Actions, scans and prices them with real tools, waits for approval, then builds and runs the app.",
  path, type: "article", active: "projects",
  extra: `  <script type="application/ld+json">${JSON.stringify(ld)}</script>\n`,
}) + `
  <main id="main" class="page wide">
    <p class="crumb"><a href="/#projects">${bi("Projects", "Projeler")}</a></p>
    <h1 class="page-h">Orbitron</h1>
    <p class="page-lede">${bi("Infrastructure agents that show their work.", "Ne yaptığını gösteren altyapı ajanları.")}</p>
    <div class="prose">
      <p>${bi("Point Orbitron at a Git repository. It reads the code, writes a Dockerfile, OpenTofu for AWS, Google Cloud or Azure (or Kubernetes manifests) and a GitHub Actions workflow, scans and prices them with real tools, waits for a person before production, then builds and runs the app and keeps it answering.",
        "Orbitron'a bir Git deposu verin. Kodu okur; Dockerfile, AWS, Google Cloud veya Azure için OpenTofu (ya da Kubernetes manifest'leri) ve bir GitHub Actions workflow'u yazar, bunları gerçek araçlarla tarayıp fiyatlar, production'dan önce bir insanın onayını bekler, sonra uygulamayı build edip çalıştırır ve ayakta tutar.")}</p>
      <figure class="shot">
        <img src="/images/orbitron-run.png" width="1144" height="518" alt="An Orbitron run: tofu validate, Checkov, Hadolint, tofu plan and AWS prices marked REAL, tofu apply HELD for approval, GCP prices NOT RUN.">
        <figcaption>${bi("A run in Orbitron. Every result says whether a tool really ran.", "Orbitron'da bir çalıştırma. Her sonuç bir aracın gerçekten çalışıp çalışmadığını söyler.")}</figcaption>
      </figure>

      <h2>${bi("The pipeline", "Pipeline")}</h2>
      <ol class="stage-grid">
${stages.map(([en, tr, den, dtr], i) => `        <li${i === 4 ? ' class="hold"' : ""}><b>${bi(en, tr)}</b><span>${bi(den, dtr)}</span></li>`).join("\n")}
      </ol>

      <h2>${bi("Architecture", "Mimari")}</h2>
      <p>${bi("The pipeline and the watcher run inside the API. The API never touches Docker: every build, scan and release goes through the runner, which only accepts a short list of calls.",
        "Pipeline ve gözcü API'nin içinde çalışır. API Docker'a hiç dokunmaz: her build, tarama ve yayın yalnızca kısa bir çağrı listesini kabul eden runner'dan geçer.")}</p>
      ${diagram}

      <h2>${bi("Tools", "Araçlar")}</h2>
      <div class="tool-groups">
${tools.map(([en, tr, list]) => `        <div><h3>${bi(en, tr)}</h3><ul>${list.map((t) => `<li>${t}</li>`).join("")}</ul></div>`).join("\n")}
      </div>

      <h2>${bi("Why it's built this way", "Neden böyle tasarlandı")}</h2>
      <p>${bi("An audit of an earlier version found results that came from templates rather than tools: scans that always passed, costs with fixed savings, telemetry that nothing measured. These rules came out of it.",
        "Önceki bir sürümün incelemesinde bazı sonuçların araçlardan değil şablonlardan geldiği ortaya çıktı: hep geçen taramalar, sabit tasarruf yazan maliyetler, hiçbir şeyin ölçmediği metrikler. Bu kurallar oradan çıktı.")}</p>
      <ul>
${rules.map(([en, tr, den, dtr]) => `        <li><strong>${bi(en, tr)}</strong> ${bi(den, dtr)}</li>`).join("\n")}
      </ul>

      <h2>${bi("What I learned", "Öğrendiklerim")}</h2>
      <ul>
        <li><strong>${bi("A demo that always passes is worse than no demo.", "Her zaman geçen bir demo, hiç demo olmamasından kötü.")}</strong> ${bi("It hides the failures the product exists to catch, so every result now says whether it ran.", "Ürünün yakalamak için var olduğu hataları saklıyor; bu yüzden artık her sonuç gerçekten çalışıp çalışmadığını söylüyor.")}</li>
        <li><strong>${bi("Give each part the least it needs.", "Her parçaya ihtiyacı kadarını ver.")}</strong> ${bi("Moving the Docker socket out of the API into a narrow runner shrank the worst case of an API bug from the whole host to a few allowed calls.", "Docker soketini API'den dar bir runner'a taşımak, bir API hatasının en kötü sonucunu bütün sunucudan birkaç izinli çağrıya indirdi.")}</li>
        <li><strong>${bi("Test against real services.", "Gerçek servislere karşı test et.")}</strong> ${bi("Real PostgreSQL found migration files with pasted error output; real browsers found low-contrast text and a rate limit reported as access denied.", "Gerçek PostgreSQL içine hata çıktısı yapıştırılmış migration dosyalarını, gerçek tarayıcılar düşük kontrastlı yazıları ve erişim reddi diye raporlanan bir hız limitini buldu.")}</li>
        <li><strong>${bi("Deleting code is progress.", "Kod silmek de ilerlemek.")}</strong> ${bi("The rewrite that made the pipeline honest removed about 10,000 more lines than it added.", "Pipeline'ı dürüst yapan yeniden yazım, eklediğinden yaklaşık 10.000 satır fazla sildi.")}</li>
        <li><strong>${bi("Let tools decide and the model explain.", "Kararı araçlar versin, model açıklasın.")}</strong> ${bi("Verdicts come from tool output. The model is optional and writes a short review on top of real results.", "Sonuçlar araç çıktısından geliyor. Model isteğe bağlı ve gerçek sonuçların üstüne kısa bir değerlendirme yazıyor.")}</li>
      </ul>
      <p>${bi('The whole story, from the first commit to the rewrite: <a href="/blog/orbitron-agents-that-show-their-work/">Building Orbitron</a>.', 'İlk commit\'ten yeniden yazıma bütün hikâye: <a href="/blog/orbitron-agents-that-show-their-work/">Orbitron\'u yapmak</a>.')}</p>

      <h2>${bi("Next", "Sırada")}</h2>
      <ol>
        <li>${bi("Apply to real cloud accounts from the runner, with short-lived OIDC credentials, behind the same approval.", "Aynı onayın arkasında, kısa ömürlü OIDC kimlik bilgileriyle runner'dan gerçek bulut hesaplarına apply.")}</li>
        <li>${bi("Releases to Kubernetes from the generated manifests.", "Üretilen manifest'lerden Kubernetes'e yayın.")}</li>
        <li>${bi("Google Cloud prices from the Cloud Billing Catalog.", "Cloud Billing Catalog'dan Google Cloud fiyatları.")}</li>
      </ol>
      <p class="links"><a href="https://github.com/bugrasurucu/autonomous-devops-platform">${bi("Source code on GitHub", "GitHub'da kaynak kodu")}</a></p>
    </div>
` + foot();

mkdirSync(join(out, "projects", "orbitron"), { recursive: true });
writeFileSync(join(out, "projects", "orbitron", "index.html"), html);
console.log("orbitron page written");
