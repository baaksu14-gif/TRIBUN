# TRİBÜN — Modüler Web Projesi

Bu proje, paylaşılan HTML yapısının ileride parça parça geliştirilebilmesi için modüler klasör yapısına ayrılmıştır.

## Klasör Yapısı

```text
tribun-projesi/
├── index.html                 # Ana giriş dosyası (tüm bölümler, CSS ve JS bağlantıları temizlenmiş)
├── README.md                  # Proje yapısı ve geliştirme notları
├── partials/                  # Sayfa bölümlerinin ayrılmış HTML parçaları
│   ├── header.html            # Üst bar, dil seçimi, bülten çubuğu ve derbi geri sayımı
│   ├── kesfet.html            # Keşfet ana sayfası (manşet, hikâyeler, canlı skor, puan durumu, haberler)
│   ├── maclar.html            # Maçlar merkezi
│   ├── sampiyonlar-ligi.html  # UEFA Şampiyonlar Ligi bölümü
│   ├── derbi.html             # Beşiktaş – Galatasaray derbi ön izleme ve tahmin sayfası
│   ├── basketbol.html         # Basketbol bölümü (BSL, EuroLeague, NBA)
│   ├── oyuncular.html         # Oyuncular, krallık ve örnek scout raporu
│   ├── arsiv-arama.html       # Kaydedilen haberler (Arşiv) ve Arama bölümleri
│   ├── navigation.html        # Alt gezinme menüsü (.main-navigation)
│   └── dialogs.html           # Tüm <dialog> modalları ve gol bildirimi (#goal-alert)
├── css/                       # Modüler stil dosyaları (5 adet)
│   ├── style.css
│   ├── derby.css
│   ├── bulletin.css
│   ├── match-center.css
│   └── basketball.css
├── js/                        # Modüler JavaScript dosyaları (21 adet)
│   ├── app.js
│   ├── daily-edition.js
│   ├── daily-home.js
│   ├── live-scores.js
│   ├── match-center.js
│   ├── standings.js
│   ├── rankings.js
│   ├── derby.js
│   ├── derby-countdown.js
│   ├── champions-league.js
│   ├── basketball.js
│   ├── bulletin.js
│   ├── bulletin-clubs.js
│   ├── player-stories.js
│   ├── headline-gallery.js
│   ├── goal-alerts.js
│   ├── match-form.js
│   ├── story-hd-photos.js
│   ├── source-headline-photos.js
│   ├── english-copy.js
│   └── i18n.js
└── assets/                    # Görseller, kulüp armaları ve manifest
    ├── manifest.webmanifest
    ├── images/
    ├── club-logos/
    └── bulletin-crests/
```

## Notlar
- Paylaşılan koddaki `[dosya](https://...)` biçimindeki bozuk bağlantılar geçerli yerel HTML yollarına (`css/...`, `js/...`, `assets/...`, `#kesfet` vb.) dönüştürüldü.
- `css/` ve `js/` içindeki dosyalar ile `assets/` altındaki görseller, orijinal sunucudan yalnızca HTML paylaşıldığı için başlangıç şablonu/klasörü olarak hazırlandı; kendi tasarımlarını veya orijinal dosyaları bu klasörlere ekleyerek geliştirebilirsin.
- `partials/` klasöründeki dosyalar her bölümü ayrı ayrı düzenleyebilmen için referans parçalardır; tarayıcıda doğrudan `index.html` açılır (veya ileride Vite / Eleventy / PHP / JS `fetch` ile `partials/` dinamik yüklenebilir).
