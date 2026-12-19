---
title: OpenTofu işleri için provider aynası
date: 2026-12-19
summary: Orbitron'daki her tarama işi AWS provider'ını yeniden indiriyordu. Salt okunur bir ayna validate süresini 13-21 saniyeden 3 saniyeye indirdi ve yolda iki küçük ders verdi.
---
Orbitron `tofu validate`, `tofu plan` ve `tofu apply` komutlarını tek kullanımlık container'larda çalıştırıyor. Tek kullanımlık olmaları önemli: bir işten sonra hiçbir durum kalmıyor ve işin ihtiyacından fazla ağı yok. Bedeli ise şuydu: her iş `tofu init` komutunu sıfırdan çalıştırıp 100 MB'ı çok aşan AWS provider'ını her seferinde yeniden indiriyordu.

## Ayna

Yalnızca runner'ın başlattığı güvenilir bir iş, `tofu providers mirror` ile isimli bir Docker volume'unu dolduruyor. Provider listesi çağırandan değil, runner'ın kendi ayarından geliyor. Aynı iş paketlerin yanına bir CLI ayar dosyası yazıyor:

```hcl
provider_installation {
  filesystem_mirror {
    path    = "/mirror"
    include = ["registry.opentofu.org/hashicorp/aws"]
  }
  direct {
    exclude = ["registry.opentofu.org/hashicorp/aws"]
  }
}
```

Aynadaki provider'lar yalnızca aynadan, geri kalan her şey yine registry'den geliyor. Tarama ve kurulum işleri volume'u **salt okunur** mount ediyor, böylece bir deployment başka birinin provider'larını zehirleyemiyor. Ayna yoksa ya da yarım doluysa işler registry'ye dönüyor; ilk açılış yavaş olabiliyor ama asla bozulmuyor.

## Sayılar

LocalStack ile gerçek Docker üzerinde ölçtüm:

| Adım | Önce | Aynayla |
|------|------|---------|
| validate | 13-21 sn | 3 sn |
| tekrar plan | 14-18 sn | 6 sn |
| destroy | 16-21 sn | 9 sn |

AWS aynası 134 MB ve yaklaşık 9 saniyede doluyor. Aynayla `init` ve `validate` komutları `--network none` ile de çalışıyor.

## İki küçük ders

- Aynanın yanına filtresiz bir `direct {}` bloğu koyunca `tofu` her şey için ağa gitmeye çalışıyor ve ağ yokken başarısız oluyor. `include` ve `exclude` listeleri önemli.
- Dokümanı yazarken runner sürekli sağlıksız görünüyordu. Alpine imajında `localhost` önce IPv6'ya çözülüyordu ve sağlık kontrolü başarısız oluyordu. `127.0.0.1` kullanmak düzeltti.

Dokümana yazdığım bedel: aynadaki bir provider yalnızca aynadaki sürüme çözülüyor, yani yükseltmek için aynayı yenilemek gerekiyor.
