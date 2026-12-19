---
title: Bu site nasıl yayınlanıyor
date: 2026-12-19
summary: Sunucusuz, ücretsiz ve her push'ta kendini kontrol eden küçük bir pipeline. GitHub Pages, GitHub Actions ve birkaç satır Node.
---
Kişisel bir site için sunucu kiralamak, bakımını yapmak ve sertifikasını yenilemek istemedim. Bu site düz HTML, CSS ve biraz JavaScript'ten oluşuyor ve yayınlanması tamamen ücretsiz. Yine de her DevOps işinde olduğu gibi yayına çıkmadan önce kendini kontrol eden bir pipeline'ı var.

## Parçalar

| Parça | Ne yapıyor |
|-------|------------|
| GitHub Pages | Siteyi HTTPS ile ücretsiz sunuyor |
| GitHub Actions | Her push'ta kontrol edip yayınlıyor |
| html-validate | HTML hatalarını yayından önce yakalıyor |
| Node betikleri | Medium yazılarını, GitHub projelerini, blogu ve site haritasını üretiyor |
| GoatCounter | Çerezsiz, kişisel veri toplamayan ziyaretçi sayacı |

## Pipeline

Workflow iki iş içeriyor. İlki `check`: HTML'i doğruluyor ve sitenin ihtiyaç duyduğu her dosyanın depoda olduğunu kontrol ediyor. Bir dosya eksikse yayın hiç başlamıyor.

İkincisi `deploy`: yalnızca kontrol geçerse çalışıyor. Medium RSS akışını ve GitHub'daki public repolarımı okuyup listeleri yeniliyor, bu blogu Markdown dosyalarından HTML'e çeviriyor, `sitemap.xml` dosyasını üretiyor ve hepsini Pages'e yüklüyor.

```yaml
on:
  push:
    branches: [main]
  schedule:
    - cron: "0 6 * * *"
```

Zamanlanmış tetikleyici sayesinde Medium'a yeni bir yazı ya da GitHub'a yeni bir proje eklediğimde siteye bir şey push'lamama gerek kalmıyor. Ertesi sabah liste kendiliğinden güncelleniyor. Medium'a ulaşılamazsa depodaki son liste kullanılıyor ve yayın yine de çıkıyor.

## Neden framework yok

Bir portfolyo için derleme adımı, bağımlılık güncellemesi ve `node_modules` klasörü çözdüğünden fazla iş çıkarıyor. Blog için gereken Markdown dönüştürücü yüz satırdan kısa ve dışarıdan hiçbir paket indirmiyor. Daha az parça, daha az bozulan şey demek.

## Site ayakta mı

Ayrı bir workflow her 30 dakikada bir ana sayfayı, blogu, proje sayfasını ve site haritasını kontrol ediyor. Biri cevap vermezse bana atanmış bir issue açıyor, GitHub da e-posta gönderiyor. Site geri gelince issue kendiliğinden kapanıyor. Durumu sayfanın en altındaki rozet gösteriyor.

## Puanlar

Lighthouse mobil ölçümünde dört kategoride de 100 alıyor. Bunun için iki şey yetti: yazı tipini başka bir sunucudan değil sitenin kendisinden yüklemek ve sarı zemin üzerindeki açık renk bir yazının kontrastını düzeltmek.

Kaynak kodun tamamı [GitHub'da](https://github.com/bugrasurucu/bugrasurucu.github.io).
