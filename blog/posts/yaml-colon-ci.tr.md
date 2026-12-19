---
title: CI'ı kapatan iki nokta
date: 2026-12-19
summary: Adında iki nokta üst üste olan bir adım, GitHub Actions workflow'unu geçersiz YAML yaptı. Hiçbir iş başarısız olmadı. İki push boyunca hiçbir iş hiç çalışmadı.
---
Bu kısa ve biraz utandırıcı bir not.

Orbitron'un CI workflow'undaki bir adımın adını, entegrasyon testlerinin neyi kapsadığını anlatacak şekilde değiştirdim:

```yaml
- name: Integration tests (real PostgreSQL: tenant isolation, auth, Stripe webhook)
```

Zararsız görünüyor. Ama YAML'da tırnaksız düz bir değerin içindeki iki nokta ve ardından gelen boşluk yeni bir eşleme başlatır. Dosyanın tamamı geçerli YAML olmaktan çıktı.

## Neden fark etmedim

Bozuk bir workflow dosyası commit'inizde kırmızı bir kontrol üretmez. GitHub dosyayı okuyamadığı için işleri hiç oluşturmaz. Başarısız test yok, başarısız build yok, sadece hiçbir şey yok. İki push boyunca hiçbir şey çalışmadı ve "kırmızı yok" görüntüsü "yeşil"e çok benziyordu.

## Düzeltme

Tek karakter:

```yaml
- name: Integration tests (real PostgreSQL - tenant isolation, auth, Stripe webhook)
```

Değeri tırnağa almak da işe yarar. Sonra tekrar push'lamadan önce bütün workflow'ları yerelde ayrıştırdım:

```bash
ruby -ryaml -e 'ARGV.each { |f| YAML.load_file(f) }' .github/workflows/*.yml
```

## Artık ne yapıyorum

- Workflow dosyalarını push'lamadan önce ayrıştırıyorum ya da `actionlint` gibi bir linter kullanıyorum.
- Bir commit'te sadece kırmızı kontrol olmamasına değil, kontrollerin var olup olmadığına bakıyorum. Hiç kontrolü olmayan bir commit de bir işaret.
