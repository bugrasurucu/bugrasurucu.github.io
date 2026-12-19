---
title: Orbitron'u yapmak: ne yaptığını gösteren altyapı ajanları
date: 2026-12-19
summary: Dokuz ayda yaptığım bir yapay zekâ DevOps platformu, büyük kısmının aslında rol yaptığını gösteren inceleme ve her sonucun gerçekten çalışıp çalışmadığını söylediği yeniden yazım.
image: /images/orbitron-architecture.png
---
Orbitron bir Git deposunu alıp çalışır hale getiriyor. Kodu okuyor; bir Dockerfile, AWS, Google Cloud veya Azure için OpenTofu ve bir GitHub Actions workflow'u yazıyor, bu paketi gerçek araçlarla tarayıp fiyatlıyor, production'dan önce bir insanı bekliyor, sonra uygulamayı build edip çalıştırıyor ve ayakta tutuyor.

Bu cümlenin doğru olması dokuz ay sürdü. Nasıl gittiğini anlatayım.

![Orbitron'da örnek bir çalıştırma, satır satır: tofu validate, Checkov, Hadolint, tofu plan ve AWS fiyatları REAL, tofu apply HELD, GCP fiyatları NOT RUN](/images/orbitron-run.gif =858x389 "Panodaki etiketlerle örnek bir çalıştırma. Apply bir insan onaylayana kadar HELD kalıyor.")

## Neden yaptım

Günlük işim build ve sürüm pipeline'larını sağlıklı tutmak. Bu işin büyük kısmı her yeni serviste aynı adımlar: Dockerfile'ı yaz, altyapıyı yaz, workflow'u yaz, linter'ları çalıştır, maliyete bak, birinden onay iste, yayınla, izle. Bunun ne kadarını bir ajanın yapabileceğini ve daha önemlisi bana söylediklerine güvenip güvenemeyeceğimi görmek istedim.

## Nasıl başladı, ne ters gitti

Mart 2026'daki ilk commit'in adı "Otonom DevOps & Self-Healing Platform" idi. Sonraki aylarda hızla büyüdü: NestJS ve Next.js'e geçiş, bir pano, faturalama, bildirimler, çoklu bulut sağlayıcıları, SSO, bir FinOps ekranı, hatta doğal dille altyapı değişikliği. Ekranda bitmiş gibi duruyordu.

Aralık'ta projeyi ciddi şekilde inceledim ve sonuçlar rahatsız ediciydi. Ürünün gösterdiklerinin çoğu araçlardan değil şablonlardan geliyordu:

- Aşama çıktılarına "Checkov: 24 Passed, 0 Failed" gibi sabit metinler ekleniyordu, yani her deployment temiz tarama raporluyordu.
- Taramalar ve planlar deployment'ın kendi paketinde değil, gömülü örnek dosyalarda çalışıyordu.
- Başarısız bir ajan aşaması tamamlandı olarak kaydediliyordu.
- Bütçe kapısı maliyeti bütçeyle değil, sadece `budget < 15` koşulunu kontrol ediyordu.
- Depo analizi başarısız olunca sessizce bir NestJS ve PostgreSQL yığını döndürüyordu.
- Model, hiçbir araç çalışmadan önce "gözlemlerini" yazıyordu.

Bunların hiçbiri zor hatalar değildi. Hepsi ekranları içerikten önce yapmanın sonucuydu. Bu inceleme projenin dönüm noktası oldu.

## Tek kural: her sonuç gerçekten çalışıp çalışmadığını söyler

Yeniden yazım tek bir kuralla başladı. Her kontrol, aracın çalışıp çalışmadığını, geçip geçmediğini, bir özeti ve aracın ham çıktısını kaydeder. Ekrandaki etiketler bu kayıttan gelir:

- `REAL` bir aracın kendi çıktısıdır.
- `NOT RUN` aracın olmadığını ve yerine bir şey yazılmadığını söyler.
- `HELD` bir insanı bekler.
- Fiyatlar ya herkese açık bir fiyat listesinden `LIVE`, ya da `ESTIMATE` olur.

Bir aşamanın sonucu bu kontrollerden çıkar, modelin yazdığı metinden asla. Başarısız bir aşama çalışmayı durdurur, sonraki aşamalar geçti değil çalışmadı olarak görünür. Paket bir kez üretilip saklanır, böylece taranan dosyalar yayına çıkan dosyaların ta kendisidir.

Bunları yerine koyan refactor 268 dosyaya dokundu: yaklaşık 19.900 satır eklendi, 30.200 satır silindi. İşin çoğu rol yapan parçaları silmekti.

## Ajanlar işi nasıl bölüşüyor

Beş ajan var ve bunlar ayrı servisler değil, tanımlar. Her biri bazı aşamalardan sorumlu ve sadece ihtiyacı olan araçları alıyor:

| Ajan | Aşamalar | Araçlar |
|------|----------|---------|
| Analist | Analiz | `repo.analyze`, `bundle.show` |
| Altyapı | Üretim, kurulum | `bundle.show`, `scan.validate`, `iac.plan` |
| Teslimat | Doğrulama ve tarama | `scan.validate`, `scan.checkov`, `scan.hadolint` |
| Maliyet | Maliyet ve bütçe | `cost.estimate`, `cost.compare` |
| Güvenilirlik | Build, çalıştır, yokla; olaylar | `release.status`, `release.logs`, `release.restart` |

Kontroller model tanımlı olsun ya da olmasın çalışıyor. Model varsa aşamanın ajanı gerçek sonuçları okuyup kısa bir değerlendirme yazıyor. Bir ajan döngüde çalıştığında model bir araç istiyor, araç çalışıyor ve model gerçek çıktıyı görüyor; bu bir adım sınırına kadar sürüyor. Tek bir küçük istemci Gemini, Claude, OpenAI ve Ollama ile konuşuyor ve her model ailesine yalnızca kabul ettiği ayarları gönderiyor. Örneğin güncel Claude ve OpenAI modelleri sampling temperature kabul etmiyor, Gemini 3 ise onun yerine bir düşünme seviyesi alıyor.

## Mimari

![Orbitron bileşenleri: web konsolu, pipeline ve ajanlarla API, PostgreSQL, runner, tarama işleri ve yayındaki uygulamalar](/images/orbitron-architecture.png =1720x840 "Kesikli çizgi Docker'a giden tek yol.")

Pipeline, ajanlar ve yayın gözcüsü API'nin içinde çalışıyor. API Docker'a hiç dokunmuyor. Her build, tarama ve yayın, Docker soketine sahip tek parça olan ve yalnızca kısa bir çağrı listesini kabul eden küçük bir runner servisinden geçiyor. Taramalar ağı olmayan tek kullanımlık container'larda çalışıyor.

## Zor kısımlar

**Docker'ı API'den almak.** Başta API Docker soketini mount ediyordu; yani ona bir komut çalıştırtabilen herkes sunucunun sahibi oluyordu. Bunu izin listeli bir runner'a taşımak ve her şeyi çalışır tutmak en hassas değişiklikti. Ayrı bir notta anlattım: [Docker soketini API'den almak](/blog/docker-socket-runner/).

**Gerçek araçları yeterince hızlı yapmak.** `tofu`, Checkov ve Hadolint'i gerçekten çalıştırmak bir sonucu ekrana basmaktan yavaş. Salt okunur bir provider aynası ekleyene kadar her iş provider'larını yeniden indiriyordu. Ayrıntısı: [OpenTofu işleri için provider aynası](/blog/opentofu-provider-mirror/).

**Gerçeğine karşı test etmek.** Gerçek bir PostgreSQL'e karşı yazılan entegrasyon testleri, iki migration dosyasının içine hata çıktısı yapıştırıldığını ve bu yüzden sıfırdan veritabanı kurulamadığını gösterdi. Tarayıcı testleri 3,3 ile 4,0:1 kontrastlı soluk yazıları, hiç çalışmamış aşamaların "pending" görünmesini ve GitHub hız limitinin "erişim reddedildi" diye raporlanmasını buldu. Bir de tırnaksız tek bir iki nokta üst üstenin CI'ı tamamen kapattığı ortaya çıktı: [CI'ı kapatan iki nokta](/blog/yaml-colon-ci/).

**Fiyatlar.** Herkese açık AWS Price List'ten gelen canlı fiyatlar örnek production kurulumu için ayda 76,77 dolar çıktı, benim sabit modelim 82,40 diyordu. Fark küçük, ama artık sayı gerçek ve öyle etiketleniyor.

## Öğrendiklerim

- **Her zaman geçen bir demo, hiç demo olmamasından kötü.** Ürünün yakalamak için var olduğu hataları saklıyor. Neyin gerçekten çalıştığını etiketle.
- **Her parçaya ihtiyacı kadarını ver.** İzin listeli dar bir runner, her şeyi yapabilen bir API'den çok daha kolay anlaşılıyor.
- **Gerçek servislere karşı test et.** Mock'lar koduma hak verdi. Gerçek PostgreSQL, gerçek Docker ve gerçek bir tarayıcı vermedi ve haklıydılar.
- **Kod silmek de ilerlemek.** Proje, eklediğinden 10.000 satır fazla silen bir refactor'da daha iyi hale geldi.
- **Kararı araçlar versin, model açıklasın.** Sonuç araç çıktısından gelir. Model isteğe bağlı ve üstüne bir değerlendirme ekler.
- **Hata mesajı gerçek nedeni söylemeli.** "Erişim reddedildi" insanları hesaplarını yeniden bağlamaya yolladı, oysa sorun hız limitiydi.

Aralık'taki işin çoğunu yapay zekâ kodlama ajanlarıyla eşli çalışarak yaptım, bu da projeye uyuyor: hızlıydılar ve onlar için de Orbitron'un kendi ajanlarıyla aynı kural geçerliydi. Bir test ya da gerçek bir araç söyleyene kadar hiçbir şey sayılmadı.

## Sırada ne var

1. Aynı onayın arkasında, kısa ömürlü OIDC kimlik bilgileriyle runner'dan gerçek bulut hesaplarına apply.
2. Üretilen manifest'lerden Kubernetes'e yayın.
3. Cloud Billing Catalog'dan Google Cloud fiyatları.

Kod MIT lisansıyla açık kaynak: [github.com/bugrasurucu/autonomous-devops-platform](https://github.com/bugrasurucu/autonomous-devops-platform). Mimari ve aşamaların tam listesi [proje sayfasında](/projects/orbitron/).
