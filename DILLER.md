# Dil sürümleri

Türkçe sayfa: `index.html` (kök). Stil ve kod ortak: `assets/style.css`, `assets/site.js`.

İngilizce / Almanca eklemek için:
1. `index.html` dosyasını `en/index.html` (ya da `de/index.html`) olarak kopyala.
2. Yalnız metinleri çevir; `lang="tr"` → `lang="en"`, `og:locale` → `en_GB` / `de_DE`.
3. Kopyada yolların başına `../` ekle (`../assets/...`, `../files/...`).
4. Üç sayfada da `<head>` içindeki hreflang satırlarını ve menüdeki dil seçiciyi yorumdan çıkar.
