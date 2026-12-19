# bugrasurucu.github.io

![Performans](https://img.shields.io/badge/Lighthouse_performans-100-2fa84f) ![Erişilebilirlik](https://img.shields.io/badge/Eri%C5%9Filebilirlik-100-2fa84f) ![En iyi uygulamalar](https://img.shields.io/badge/En_iyi_uygulamalar-100-2fa84f) ![SEO](https://img.shields.io/badge/SEO-100-2fa84f)

[![Uptime](https://github.com/bugrasurucu/bugrasurucu.github.io/actions/workflows/uptime.yml/badge.svg)](https://github.com/bugrasurucu/bugrasurucu.github.io/actions/workflows/uptime.yml)

Puanlar canlı sitede Lighthouse 12 ile ölçüldü (mobil, 19 Aralık 2026).

Kişisel portfolyo sitesi. Statik HTML, CSS ve biraz JavaScript; build adımı yok. Türkçe/İngilizce dil düğmesi var (tarayıcı dili Türkçe ise Türkçe açılır).

## Yerelde açmak

```bash
python3 -m http.server 8765
```

Sonra http://localhost:8765 adresini aç. Blog ve Orbitron sayfaları yayında üretilir; yerelde görmek için:

```bash
node scripts/blog.mjs _site && node scripts/orbitron.mjs _site
cp -R index.html styles.css main.js page.js favicon.svg logo.svg writing.json og.png robots.txt images fonts _site/
python3 -m http.server 8765 -d _site
```

## Ücretsiz yayın: GitHub Pages

1. GitHub'da **`bugrasurucu.github.io`** adında public bir repo oluştur. Bu isim sitenin `https://bugrasurucu.github.io` adresinde açılmasını sağlar.
2. Bu klasörü o repoya push et:
   ```bash
   git remote add origin https://github.com/bugrasurucu/bugrasurucu.github.io.git
   git push -u origin main
   ```
3. Repoda **Settings → Pages → Build and deployment → Source** alanını **GitHub Actions** yap.
4. `main`'e her push'ta `.github/workflows/deploy.yml` HTML'i doğrular ve siteyi yayınlar.

## Ücretsiz alan adı: is-a.dev

`bugrasurucu.github.io` zaten ücretsiz ve HTTPS'li. Daha kısa bir adres istersen **`bugrasurucu.is-a.dev`** ücretsiz alınabilir:

1. https://github.com/is-a-dev/register reposunu fork'la.
2. `domains/bugrasurucu.json` dosyasını bu klasördeki `is-a-dev/bugrasurucu.json` içeriğiyle ekle ve pull request aç.
3. PR birleşince bu repoya `CNAME` dosyası ekle (içinde tek satır: `bugrasurucu.is-a.dev`) ve **Settings → Pages → Custom domain** alanına aynı adresi yaz, **Enforce HTTPS** kutusunu işaretle.

Kurallar değişebiliyor; PR açmadan önce https://docs.is-a.dev adresine bak.

İleride kendi alan adını almak istersen (ör. `bugrasurucu.dev`, yıllık ücretli), aynı `CNAME` adımı yeterli.

## Avatar

Sayfadaki avatar `index.html` içinde çizilmiş, takım elbiseli küçük bir oyuncak figür. Nefes alır, göz kırpar, birkaç saniyede bir el sallar; üzerine gelince ya da dokununca zıplayıp "Merhaba!" der. "Hareketi azalt" açıksa hiçbiri oynamaz. `logo.svg` ve `favicon.svg` aynı figürün başı.

## Medium yazıları

"Yazılar" bölümü `writing.json` dosyasından gelir. Yayın workflow'u her gün 06:00 UTC'de ve her push'ta `scripts/medium.mjs` ile https://medium.com/feed/@bugrasurucu adresini okuyup bu dosyayı yeniler. Medium'a ulaşılamazsa repodaki `writing.json` kullanılır, sayfadaki HTML'de de en son yazı yedek olarak durur.

## İkonlar

Yetenekler ızgarasındaki logolar [Simple Icons](https://simpleicons.org) setinden (CC0), `images/icons/` içinde. Markalar sahiplerine aittir. AWS ve OpenAI logoları Simple Icons'ta artık yok, bu yüzden AWS yazıyla gösteriliyor.

## Blog

Yazılar `blog/posts/` içinde Markdown dosyaları. Yeni yazı için bir `.md` dosyası ekle ve push'la:

```markdown
---
title: Yazının başlığı
date: 2026-12-19
summary: Listede ve arama sonuçlarında görünen tek cümle.
lang: tr
---
Metin burada. ## başlık, listeler, `kod`, ```kod blokları```, tablolar ve [linkler](https://...) çalışır.
```

Dosya adı adres olur (`docker-notlari.md` → `/blog/docker-notlari/`). Bir yazının iki dili varsa `docker-notlari.en.md` ve `docker-notlari.tr.md` olarak yaz: ikisi aynı adreste durur ve sitedeki TR/EN düğmesi hangisinin görüneceğini seçer. Tek dilli yazılarda `lang:` başlığı dili söyler. Görsel eklemek için kendi satırında `![açıklama](/images/dosya.png =800x400 "alt yazı")` kullan. Adı `_` ile başlayan dosyalar taslaktır, yayınlanmaz. `scripts/blog.mjs` blog sayfalarını, RSS akışını (`/blog/feed.xml`) ve `sitemap.xml` dosyasını üretir; dışarıdan paket indirmez.

## Proje sayfası

`/projects/orbitron/` sayfası `scripts/orbitron.mjs` içinden üretilir. Metinler İngilizce ve Türkçe yan yana durur, dil düğmesine göre biri gösterilir.

## Google'da görünmek

`robots.txt`, `sitemap.xml`, canonical linkler ve schema.org verisi (kişi, blog yazısı, proje) hazır. Search Console'a eklemek için:

1. https://search.google.com/search-console adresinde **URL öneki** olarak `https://bugrasurucu.github.io/` ekle.
2. Doğrulama için **HTML dosyası** yöntemini seç, indirdiğin `googleXXXX.html` dosyasını bu reponun köküne koy ve push'la (workflow `google*.html` dosyalarını yayına kopyalar). Sonra **Doğrula**'ya bas.
3. **Site haritaları** bölümüne `sitemap.xml` yaz ve gönder.

## Dile göre CV

Butonlar `main.js` içindeki `CV` ayarına göre dosya seçer. Şu an iki dilde de İngilizce CV iner. Türkçe PDF'i repoya ekleyince (ör. `Bugrahan_Surucu_cv_tr.pdf`) `tr: null` yerine dosya adını yaz ve deploy workflow'undaki dosya listelerine ekle.

## Yazı tipi

Gabarito (SIL Open Font License) `fonts/` içinde, sitenin kendisinden yükleniyor.

## Site izleme

`.github/workflows/uptime.yml` her 30 dakikada bir ana sayfayı, blogu, Orbitron sayfasını ve `sitemap.xml` dosyasını kontrol eder. Biri cevap vermezse sana atanmış bir "Site is down" issue'su açar, GitHub da sana e-posta gönderir. Site geri gelince issue kendiliğinden kapanır. Rozet hem burada hem sitenin altında.

GitHub, 60 gün hiç commit olmayan public repolarda zamanlanmış workflow'ları durdurur ve önceden e-postayla haber verir. O e-postadaki butonla ya da Actions sekmesinden tekrar açman yeterli.

## GitHub projeleri

`scripts/github.mjs` her yayında ve her sabah public repolarını okuyup `repos.json` dosyasını yeniler. Sitede proje kartlarının altında "GitHub'daki diğer projeler" listesi olarak görünür. Fork'lar, arşivlenmiş repolar, bu site, profil reposu ve kart olarak zaten gösterilen projeler listeye girmez. Bir repoyu gizlemek için GitHub'da ona `no-portfolio` konusunu (topic) ekle.

## Oyun alanı

- **Terminal modu:** Her sayfada `` ` `` (Türkçe klavyede `"`) ya da üstteki `>_` düğmesi açar. `help`, `cd blog`, `ask kubernetes` gibi komutlar ve düz sorular çalışır. Kodu `extras.js`.
- **Bana sor:** Ana sayfadaki soru kutusu, `extras.js` içindeki CV bilgi tabanından cevap verir. Yapay zekâ servisi ya da anahtar yok, hiçbir şey gönderilmez.
- **Canlı DevOps paneli (`/status/`):** `status.js`, bu deponun herkese açık GitHub Actions çalıştırmalarını okur.
- **Bug avı (`/play/`):** `play.js`, canvas oyunu. Skorlar tarayıcıda saklanır.
- **Mimari laboratuvarı (`/lab/`):** `lab.js`, sürükle bırak altyapı ve sahte deploy.
- **Konami kodu:** ↑ ↑ ↓ ↓ ← → ← → B A retro temayı açar.

Sayfaları `scripts/extras-pages.mjs` üretir.

