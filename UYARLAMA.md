# Uyarlama kaydı

Kaynak: [ncase/neurons](https://github.com/ncase/neurons), commit `1051f60` (20.04.2022), CC0 1.0. Türkçe altyazı: ciun (özgün depodaki `scripts/captions.js`).

## 23 Kasım 2026

### Altyazı
- Varsayılan altyazı dili Türkçe yapıldı. `scripts/captions.js` yalnızca Türkçe ve İngilizce altyazıyı içeriyor. Diğer otuz dil ve çevirmen listesi kaldırıldı, özgün sayfaya bağlantı verildi.
- Türkçe altyazıda 22 satır düzeltildi. Anlam düzeltmeleri:
  - `fear3`: "of being close to people" karşılığı "insanlara kapalı olmaktan" idi, "insanlara yakın olmaktan" yapıldı.
  - `anti0`: bozuk cümle "öğrendiğimizi de şöyle unutuyoruz" yapıldı.
  - `anti10`: dilbilgisi düzeltildi.
  - `ther11`: "maruz kalma terapisi" yerine "maruz bırakma terapisi".
  - `ther12`-`ther13`: cümle sırası sesle eşleşecek biçimde yeniden kuruldu; "specific phobias" için "özgül fobiler".
  - `anti1`: "Zıt Hebb Öğrenmesi" yerine "Anti-Hebb Öğrenmesi".
  - `extra2`-`extra3`: "Şartlanmış bir korku", "Korku söndü".
  - `cred10`: "sistemik önyargı".
  - `fear2`: "fiyasko" yerine "başarısız biri".
- Yazım düzeltmeleri: düşünceler, HER ŞEY, müsaade, nöronların, bir, ikinciyi, bağlantısı, hâlâ, tüm; Hebb sözlerinde "ateşlenen".
- Altyazı menüsünde "None" seçeneği "Kapalı" yapıldı.

### Sayfa
- Oynatıcının altındaki açıklama Türkçeye çevrildi ve kısaltıldı. Çıkarılanlar: altyazı çevirme yönergesi ve e-posta adresi, Twitter'dan soru çağrısı, paylaşım düğmeleri (biri kapanmış Google+), Amazon bağlantısı, müzik indirme satırı.
- "Uyarlayanın notu" eklendi: modelin basitleştirme olduğu, sönmenin silme değil yeni (baskılayıcı) öğrenme olduğu ve maruz bırakmanın uzman eşliğinde planlandığı. Kaynak PubMed'den doğrulandı: Craske ve ark., Behav Res Ther 2014;58:10-23, doi:10.1016/j.brat.2014.04.006.
- `.nojekyll` eklendi.
- Sayfa yazı tipinin (Raleway) karakter aralığına Türkçe harfler (ğ, ş, İ) eklendi. Yazı tipi dosyasında bulunan bu harfler stil tanımında dışarıda bırakılmıştı.
- Sayfa 960 piksel sabit genişliktedir, telefon ekranına uyarlanmadı.

### Değişmeyenler
- Anlatıcı sesi İngilizcedir; Türkçe seslendirme yapılmadı.
- Oynatıcı içindeki iki yönerge görseli (Hebb ve anti-Hebb kuralı) İngilizce yazı içerir, çevrilmedi.
- Müzik (Phyrnna, CC BY) ve tıklama sesi (CC0) değişmedi.

### Doğrulanmayanlar
- Türkçe altyazının ses zamanlamasına uyumu yalnızca birkaç bölümde denetlendi.
- Açıklamadaki dış bağlantıların (cbtsanfrancisco.com, blog.ncase.me) açılıp açılmadığı denetlenmedi.

## 7 Aralık 2026 Güncellemesi

- **Çevrimdışı PWA & Erişilebilirlik:** `manifest.webmanifest`, `sw.js`, `role="main"` ve `CITATION.cff` eklendi.
- **Gelişimsel ve Translasyonel Kanıt Kaynakları:** Uyarlayanın notuna ve `README.md` dosyasına 5 ek doğrulanmış DOI (`10.1146/annurev.neuro.23.1.155`, `10.1016/j.biopsych.2005.12.015`, `10.1146/annurev.psych.121208.131631`, `10.1523/jneurosci.3446-12.2013`, `10.1038/nrn3945`) eklendi.
- **Giriş Pusulası ve Mobil Dokunma Alanı:** Üst çubuğun altına *"Bu ne · Kimin için · Nasıl kullanılır ve sınırlar"* özeti ile `Kanıt Notu (6 DOI)` kısayolu ve `≥ 42px` mobil düğme yüksekliği eklendi.

## 8 Aralık 2026 Görsel Güncellemesi

- Özgün etkileşimli sahneye dokunulmadan uyarlayanın üst giriş pusulasına (`assets/img/kapak-levha.jpg`) ve Open Graph kartına (`og-image.png`) Hebb öğrenmesi ve ketleyici sinaptik yeniden bağlanmayı betimleyen editoryal kapak levhası eklendi.

### 11 Aralık 2026 — Ruhsal Gelişim Atlası Bilimsel Eki ve GitHub Pro Yönetişimi
- Özgün etkileşimli deneyime dokunmadan izole `atlas-bilim.css`, `atlas-veri.js` ve `atlas-bilim.js` modülü eklendi.
- Açık / Sepya / Koyu okuma temaları, `A− / Aa / A+` yazı ölçeği, `/` ve `Ctrl+K` anlık arama, 5 gelişimsel/nörobiyolojik derinlik kartı, 3 kurgusal ÇRS eğitim vakası ve **17 PubMed/Crossref doğrulamalı DOI** kütüphanesi bütünleştirildi.
- `.github/CODEOWNERS`, `.github/copilot-instructions.md` ve otomatik bütünlük doğrulama CI akışı (`.github/workflows/dogrulama.yml`) eklendi.
