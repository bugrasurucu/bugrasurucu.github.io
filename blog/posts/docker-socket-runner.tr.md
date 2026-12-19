---
title: Docker soketini API'den almak
date: 2026-12-19
summary: Orbitron'da API eskiden /var/run/docker.sock'u mount ediyordu. Artık onu tek bir küçük runner tutuyor ve yalnızca kısa bir çağrı listesini kabul ediyor. Neden ve nasıl.
---
`/var/run/docker.sock` dosyasını bir container'a mount etmek, ona başka container'lar başlatma yetkisi vermenin en hızlı yolu. Aynı zamanda ona bütün sunucuyu vermenin de en hızlı yolu: o sokete konuşabilen herkes privileged bir container başlatıp `/` dizinini mount edebilir ve her şeyi yapabilir.

Orbitron'da API tam olarak bunu yapıyordu, çünkü yayınladığı uygulamaları kendisi build edip çalıştırıyordu. Oysa API kullanıcıya bakan, depoları ayrıştıran ve dil modellerini çağıran parça. Soketin olabileceği en son yer.

## Değişiklik

Bütün Docker çağrılarını yeni bir servise, **runner**'a taşıdım. Bağımlılığı olmayan küçük bir Node programı ve soketi mount eden tek şey o. API onunla bir token ile HTTP üzerinden konuşuyor, neye izin verileceğine runner karar veriyor:

- Yönettiği container'ların adı `orbitron-live-*` olmak zorunda. Gerisi reddediliyor.
- Sunucu portları sabit bir aralıktan geliyor (4500 ile 4899).
- Bellek 2048 MB, CPU 4 ile sınırlı.
- Çağıranın gönderdiği imaj, flag ve mount'lar `docker`'a hiç ulaşmıyor. Komutu runner kendisi kuruyor.
- Build context'inin gerçek yolu indirilen kaynağın içinde kalmak zorunda, böylece bir sembolik link build'i runner'ın kendi dosyalarına yönlendiremiyor.

API tarafında küçük bir `ContainerRuntime` arayüzü container'ların nereden geldiğini saklıyor: production'da uzaktaki runner, geliştirmede yerel Docker CLI. API imajında artık Docker CLI bile yok.

## Doğrulamak

Sahte bir Docker ile yazılan testler izin listesini kapsıyor. Sonra gerçek Docker'a karşı denedim: runner üzerinden sunulan bir sayfa, bellek ve CPU'su artırılıp yeniden başlatılan bir container, yabancı isimli ve token'sız çağrıların reddedilmesi, API imajının içinde Docker CLI ya da soket olmaması. CI artık her push'ta runner'ı gerçek Docker üzerinde başlatıyor.

## Ders

Asıl soru "API'm güvenli mi?" değil, "API'mdeki bir hata en kötü ne yapabilir?". Önceden cevap "sunucuda her şeyi" idi. Şimdi "runner'dan, sınırlar içinde, birkaç şeyden birini istemek". Bu, tutulması çok daha kolay bir söz.
