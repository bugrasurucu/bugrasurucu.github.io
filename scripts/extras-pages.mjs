// Builds /status/, /play/ and /lab/ into the folder given as the first argument (default _site).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { bi, head, foot } from "./site-parts.mjs";

const out = process.argv[2] || "_site";
const page = (dir, html) => { mkdirSync(join(out, dir), { recursive: true }); writeFileSync(join(out, dir, "index.html"), html); };

page("status", head({
  title: "Live DevOps panel · Buğrahan Sürücü",
  description: "This site's own deploys, build times and uptime checks, read live from GitHub Actions.",
  path: "/status/",
}) + `  <main id="main" class="page wide">
    <p class="crumb"><a href="/#play">${bi("Playground", "Oyun alanı")}</a></p>
    <h1 class="page-h">${bi("Live DevOps panel", "Canlı DevOps paneli")}</h1>
    <p class="page-lede">${bi("This site ships itself with GitHub Actions. Everything below is read live from its public runs, nothing is made up.", "Bu site kendini GitHub Actions ile yayınlıyor. Aşağıdakilerin hepsi herkese açık çalıştırmalarından canlı okunuyor, hiçbiri uydurma değil.")}</p>

    <div class="dash" id="dash" aria-busy="true">
      <div class="dash-tile"><span class="dash-k">${bi("Site", "Site")}</span><b class="dash-v" id="d-state">…</b><span class="dash-s" id="d-state-s"></span></div>
      <div class="dash-tile"><span class="dash-k">${bi("Last deploy", "Son deploy")}</span><b class="dash-v" id="d-last">…</b><span class="dash-s" id="d-last-s"></span></div>
      <div class="dash-tile"><span class="dash-k">${bi("Deploy time", "Deploy süresi")}</span><b class="dash-v" id="d-dur">…</b><span class="dash-s" id="d-dur-s"></span></div>
      <div class="dash-tile"><span class="dash-k">${bi("Deploys that passed", "Başarılı deploy")}</span><b class="dash-v" id="d-rate">…</b><span class="dash-s" id="d-rate-s"></span></div>

      <section class="dash-panel span2" aria-labelledby="p-dur">
        <h2 id="p-dur">${bi("Deploy duration, last 30 runs", "Deploy süresi, son 30 çalıştırma")}</h2>
        <svg class="dash-chart" id="c-dur" viewBox="0 0 600 180" role="img" aria-label="Deploy durations"></svg>
      </section>
      <section class="dash-panel" aria-labelledby="p-up">
        <h2 id="p-up">${bi("Uptime checks", "Uptime kontrolleri")}</h2>
        <p class="dash-big" id="d-up">…</p>
        <div class="dash-strip" id="c-up"></div>
        <p class="dash-note">${bi("A scheduled workflow loads the site every 30 minutes (GitHub sometimes runs it later than that) and opens an issue if it is down.", "Zamanlanmış bir workflow siteyi her 30 dakikada bir açıyor (GitHub bazen geciktiriyor) ve site çökerse bir issue açıyor.")}</p>
      </section>
      <section class="dash-panel" aria-labelledby="p-ping">
        <h2 id="p-ping">${bi("Response time from your browser", "Tarayıcından yanıt süresi")}</h2>
        <p class="dash-big" id="d-ping">…</p>
        <svg class="dash-chart small" id="c-ping" viewBox="0 0 300 90" role="img" aria-label="Response times"></svg>
        <p class="dash-note">${bi("Measured every 5 seconds while this page is open.", "Bu sayfa açıkken her 5 saniyede bir ölçülüyor.")}</p>
      </section>
      <section class="dash-panel full" aria-labelledby="p-log">
        <h2 id="p-log">${bi("Recent runs", "Son çalıştırmalar")}</h2>
        <ol class="dash-log" id="d-log"></ol>
      </section>
    </div>
    <p class="dash-err" id="d-err" hidden></p>
` + foot(["/status.js"]));

page("play", head({
  title: "Bug hunt · Buğrahan Sürücü",
  description: "A tiny game: jump across the server racks and catch the bugs before they reach production.",
  path: "/play/",
}) + `  <main id="main" class="page wide">
    <p class="crumb"><a href="/#play">${bi("Playground", "Oyun alanı")}</a></p>
    <h1 class="page-h">${bi("Bug hunt", "Bug avı")}</h1>
    <p class="page-lede">${bi("Bugs are falling toward production. Jump across the racks and catch them. Each one that lands costs a life.", "Bug'lar production'a doğru düşüyor. Kabinlerin üstünden zıpla ve yakala. Yere değen her bug bir can götürür.")}</p>
    <div class="game">
      <canvas id="game" width="960" height="480" role="img" aria-label="Bug hunt game"></canvas>
      <div class="game-touch">
        <button type="button" data-k="left" aria-label="Left">◀</button><button type="button" data-k="jump" aria-label="Jump">▲</button><button type="button" data-k="right" aria-label="Right">▶</button>
      </div>
    </div>
    <p class="game-keys">${bi("← → or A D to move, ↑ W or Space to jump, P to pause.", "Hareket için ← → ya da A D, zıplamak için ↑ W ya da Boşluk, duraklatmak için P.")}</p>
    <section class="scores" aria-labelledby="sc-h">
      <h2 id="sc-h">${bi("Your best runs", "En iyi skorların")}</h2>
      <ol id="scores"></ol>
      <p class="dash-note">${bi("Scores are kept in this browser only.", "Skorlar yalnızca bu tarayıcıda saklanıyor.")}</p>
    </section>
` + foot(["/play.js"]));

page("lab", head({
  title: "Architecture lab · Buğrahan Sürücü",
  description: "Drag a small infrastructure together, connect it and watch it deploy.",
  path: "/lab/",
}) + `  <main id="main" class="page wide">
    <p class="crumb"><a href="/#play">${bi("Playground", "Oyun alanı")}</a></p>
    <h1 class="page-h">${bi("Architecture lab", "Mimari laboratuvarı")}</h1>
    <p class="page-lede">${bi("Drag parts onto the board, connect them, then press Deploy. The pipeline checks your design the way a reviewer would.", "Parçaları tahtaya sürükle, birbirine bağla ve Deploy'a bas. Pipeline tasarımını bir gözden geçiren gibi kontrol eder.")}</p>
    <div class="lab">
      <div class="lab-palette" id="palette" role="group" aria-label="Parts"></div>
      <div class="lab-board" id="board">
        <svg class="lab-wires" id="wires" aria-hidden="true"></svg>
        <p class="lab-empty" id="lab-empty">${bi("Drag parts here. To connect two parts, drag from the dot on one to the other.", "Parçaları buraya sürükle. İki parçayı bağlamak için birinin noktasından diğerine sürükle.")}</p>
      </div>
    </div>
    <div class="lab-bar">
      <button class="btn btn-solid" type="button" id="deploy">Deploy</button>
      <button class="btn" type="button" id="sample">${bi("Load an example", "Örnek yükle")}</button>
      <button class="btn" type="button" id="reset">${bi("Clear the board", "Tahtayı temizle")}</button>
    </div>
    <ol class="lab-log" id="lab-log" aria-live="polite"></ol>
` + foot(["/lab.js"]));

// The block figure from the home page, reused inside the 3D room.
const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const figure = (home.match(/<svg class="avatar"[\s\S]*?<\/svg>/) || [""])[0]
  .replace(' role="img" aria-labelledby="av-t"', ' aria-hidden="true"')
  .replace(/<title id="av-t">[\s\S]*?<\/title>/, "");

page("datacenter", head({
  title: "3D data center · Buğrahan Sürücü",
  description: "A small data center in 3D with the block figure standing in the aisle. Drag to turn it around.",
  path: "/datacenter/",
}) + `  <main id="main" class="page wide">
    <p class="crumb"><a href="/#play">${bi("Playground", "Oyun alanı")}</a></p>
    <h1 class="page-h">${bi("3D data center", "3D veri merkezi")}</h1>
    <p class="page-lede">${bi("Where I spend my days, more or less. Drag to turn the room, or use the buttons.", "Aşağı yukarı günlerimi geçirdiğim yer. Odayı çevirmek için sürükle ya da düğmeleri kullan.")}</p>
    <div class="dc" id="dc">
      <div class="dc-world" id="dc-world"></div>
      <div class="dc-figure" id="dc-figure">${figure}</div>
    </div>
    <div class="dc-bar">
      <button class="btn" type="button" data-turn="-45" aria-label="Turn left">↺</button>
      <button class="btn" type="button" data-turn="45" aria-label="Turn right">↻</button>
      <button class="btn" type="button" id="dc-spin" aria-pressed="true">${bi("Auto turn", "Otomatik dön")}</button>
      <button class="btn" type="button" id="dc-light">${bi("Lights", "Işıklar")}</button>
    </div>
` + foot(["/dc.js"]));

page("offline", head({
  title: "Offline · Buğrahan Sürücü",
  description: "You are offline.",
  path: "/offline/",
}) + `  <main id="main" class="page">
    <h1 class="page-h">${bi("You're offline", "Çevrimdışısın")}</h1>
    <p class="page-lede">${bi("This page isn't saved on this device yet. Pages you have opened before still work, and so does the game.", "Bu sayfa henüz bu cihazda kayıtlı değil. Daha önce açtığın sayfalar ve oyun yine de çalışıyor.")}</p>
    <p class="links"><a class="btn btn-solid" href="/">${bi("Home", "Ana sayfa")}</a> <a class="btn" href="/play/">${bi("Play bug hunt", "Bug avı oyna")}</a></p>
` + foot());

console.log("status, play, lab, datacenter and offline pages written");
