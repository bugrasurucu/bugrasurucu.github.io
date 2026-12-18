# bugrasurucu.github.io

Kişisel portfolyo sitesi. Statik HTML, CSS ve biraz JavaScript; build adımı yok. Türkçe/İngilizce dil düğmesi var (tarayıcı dili Türkçe ise Türkçe açılır).

## Yerelde açmak

```bash
python3 -m http.server 8765
```

Sonra http://localhost:8765 adresini aç.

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
