# Vardiya Devir Notu

Bakım ekipleri için Türkçe, çevrimdışı vardiya devir notu hazırlama aracı.
Kurulum, hesap, ağ bağlantısı ve sunucu gerektirmez.

1. `index.html` dosyasını Edge veya Chrome ile aç.
2. Tarih ve vardiyayı seç. Tamamlanan işleri, açık işleri, ekipman notlarını ve sonraki vardiyaya bırakacaklarını yaz.
3. Paylaşılabilir bir metin için **TXT indir**, dosyayı sonradan düzenlemek için **JSON indir**.
4. Bir önceki kaydı düzenlemek için **JSON aç** ile kaydettiğin dosyayı seç.

Notlar yalnızca açık sayfada ve indirdiğin dosyalarda bulunur. Sayfayı
kapatmadan önce dosyanı indir; otomatik kayıt veya paylaşım yoktur.

## Test

Geliştirme sırasında temel doğrulamaları çalıştırmak için Node.js ile
`node --test tests/model.test.cjs` komutunu kullanabilirsin. Normal kullanımda
Node.js gerekmez.

## Lisans

MIT, ayrıntılar için [LICENSE](LICENSE).
