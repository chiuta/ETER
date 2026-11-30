# ETER — Radyo Amatörü Ansiklopedisi

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 5.4.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tek bir HTML dosyasında amatör radyo için eksiksiz bir rehber: Q kodları, mors, bantlar, yayılım, antenler, çağrı işaretleri, ANCOM lisanslaması.

**Canlı uygulama:** https://chiuta.github.io/ETER/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

ETER, §0–§18 arasında numaralandırılmış 19 bölümde düzenlenmiş etkileşimli bir amatör radyo ansiklopedisidir (uygulamada gösterilen sürüm: v4.7.2, 2026-10-19'da güncellendi; rakamlar ve düzenlemeler 2026-08-05'te doğrulanmış olanlardır). Uygulamadaki metin onu "sunucu yok, bulut yok, hesap yok" olarak tanımlar ve içerik aynı HTML dosyasından yüklenir.

**Diller:** rehber bölümleri (yaklaşık 400 blok), Q kodları, kısaltmalar, sözlük, çağrı işareti önekleri ve seçenekli, açıklamalı soru bankası 8 dilde mevcuttur; özel adlar, çağrı işaretleri, sembol olarak Q kodları ve kısaltmalar, formüller, mors sembolleri, yarışma/diploma/hizmet adları, URL'ler ve eski sürüm geçmişi girdilerinin (v1.0–v4.0, Rumence) metinleri olduğu gibi kalır. Çeviriler otomatiktir ve anadili konuşanlarca doğrulanmamıştır; "YO radyo amatörü ol" bölümü (ANCOM prosedürü, sınıflar, 245/2017 sayılı Karar, süreler, ücretler), mevzuat sınav soruları, acil durum/kamu hizmeti bölümü (ARES/RACES, röleler, NVIS) ve güvenlik içeriği (antenler/RF, sahte yük, azami güç) **uzman veya hukuki incelemeye ihtiyaç duyar**.

## Özellikler

Bölümler (sol menü, mobilde ☰): Ana sayfa, Tarih, Fonetik alfabe, Q kodları ve kısaltmalar, Mors kodu, Bantlar ve spektrum, Çalışma modları, Yayılım, Antenler, Ekipman, Hesaplayıcılar ve araçlar, Bir QSO'nun yapısı, Çağrı işaretleri, QSL ve istasyon günlüğü, Yarışmalar ve ödüller, Acil durumlar ve kamu yararı, YO radyo amatörü ol, Bilgi testi, A–Z sözlük.

Kodda / arayüzde doğrulanan araçlar:
- Mors kodu: sesli oynatmalı metin ⇄ mors çevirici, mikrofondan mors dinleyici (deneysel olarak işaretli), Koch eğitmeni (25 karakterlik turlar), düz anahtarla gönderme eğitmeni; seviye dışa/içe aktarma.
- Hesaplayıcılar: anten boyları, Maidenhead konum belirleyici ("Konumumu kullan" ile), azimut ve mesafe (canlı pusula ve kamera AR kaplaması ile, ikisi de isteğe bağlı), frekans ⇄ dalga boyu, S-metre / dB referansı.
- Güneş indeksleri (SFI, K indeksi) açıklamalı, yayılım eğilimlerinin eğitici simülatörü.
- Aralıklı tekrarlı bilgi testi; ilerlemenin, kimliğin ve yedek paketinin dışa/içe aktarılması; operatör sertifikasının oluşturulması ve doğrulanması (QR kodu).
- Sol menüde genel arama (`/` tuşu veya "Search all of ETER" alanı): bölümleri, alt bölüm başlıklarını, Q kodlarını, kısaltmaları, sözlük terimlerini ve DX öneklerini bulur, aksan işaretlerini yok sayar; Enter ilk sonucu açar, ok tuşları listede gezinir, Esc alanı temizler. Mobilde `/` menüyü açar.
- Gece / gündüz modu, geçerli bölümün yazdırılması, tam ekran alıştırma modu, "kopyala" düğmeleri.
- "Verify file integrity" (SHA-256) ve "What the file is made of".
- "Report an error": GitHub Issues formunu açar.

## 5.1.0'da yeni (27 Ekim 2026): bir radyo "ekosistemi" ve mors titreşim notları

- **Kardeş uygulamalara bağlantılar** (bağımsız, çevrimdışı, ayrı veriler; aralarında hiçbir şey paylaşılmaz): Ana sayfada kısa bir "The borderless radio ecosystem" bloğu, ayrıca §13'te (QSL ve trafik günlüğü → **QSO**, ADIF 3.1 içe/dışa aktarmalı resmî olmayan bir istasyon günlüğü) ve §17'de (Bilgi testi → **INDICATIV**, ANCOM sınavı için resmî olmayan bir eğitmen) "bkz. ayrıca" satırları. Bağlantılar yalnızca tıklanınca yeni sekmede açılır; uygulamanın kendisi hâlâ hiçbir ağ isteği yapmaz. Kullanılan adresler (diğer uygulamaların kendi README'lerinden / yazarın kataloğundan alınmıştır, **buradan doğrulanmamıştır**): `https://chiuta.github.io/INDICATIV/` ve `https://chiuta.github.io/apps/QSO/`.
- **Titreşimle mors** zaten vardı (§4'te "Play audio" yanındaki "📳 vibrează" kutusu: çevrilen metin ve Koch eğitmeni turları da titreşim darbeleri olarak çalınır). 5.1.0'da yeni: yalnızca tarayıcının Vibration API'sini sunduğu yerlerde göründüğüne dair görünür bir not (genellikle Android + Chrome; **iPhone/iPad değil**). Tarafımdan gerçek telefonlarda sınanmadı.
- Metinler 8 dile çevrildi (otomatik, anadili konuşanlarca denetlenmedi).

## Yeni özellikler (v5.0.0, 26 Ekim 2026)

### Yol simülatörü (§7 Yayılım)
- İki Maidenhead konum belirleyicisi (4 veya 6 karakter), tarih ve UTC saatini girin: uygulama mesafeyi, kısa yol ve uzun yol kerterizlerini, iki uçta Güneş'in yüksekliğini ve tahmini iyonosferik sıçrama sayısını (3800 km başına bir) hesaplar, ardından her bant için en iyi UTC saatiyle birlikte 24 saat × 5 HF bandı için gösterge niteliğinde bir elverişlilik tablosu (0–100) gösterir.
- **Basitleştirilmiş model, tahmin değil**: mevcut didaktik simülatörle aynı ders kitabı eğilimlerini kullanır; bunları yansıma noktalarındaki Güneş yüksekliğiyle ağırlıklandırır. Gerçek güneş akısı, K indeksi, sporadik E veya gerçek soğurma hakkında hiçbir şey bilmez; harita çizmez (çevrimdışı coğrafi veri yok).
- VHF/UHF bölümü: radyo ufku (k=4/3), serbest uzay kaybı, birinci Fresnel bölgesi yarıçapı, Dünya kabarması ve ayrıca girdiğiniz bir arazi profili ("km; yükseklik"), açık/sınırda/engelli kararı ve bir grafik. Binaları, bitki örtüsünü, kırınımı ve kanallanmayı (ducting) yok sayar.

## Yeni özellikler (v4.5.0, 14 Ekim 2026)

### Mikrofondan mors dinleyici, sürüm 2 (§4)

**Deneysel** olarak kalır, ancak artık:
- **Ton algılama** (varsayılan, "Detect by tone" onay kutusu): 300–1500 Hz bandında ton frekansını kendi başına bulur (spektrumda dar bir tepe, ilerledikçe izlenir) ve genliğini ~12 ms'lik pencerelerde ~2,5 ms adımla bir Goertzel süzgeciyle ölçer; geniş bantlı gürültüyü ve konuşmayı yok sayar (enerji tonda yoğunlaşmış olmalıdır) ve ton düzeyine göre histerezis kullanır. Kutunun işareti kaldırılırsa eski yöntem (bir eşiğe karşı RMS düzeyi) korunur.
- **Otomatik hız** ("Automatic speed" onay kutusu): zaman birimi (dit), duyulan ritimden, 13 işaretlik yerel pencerelerde, aykırı değerler dışlanarak kestirilir; WPM kaydırıcısı yalnızca bir başlangıç noktası olarak kalır. Kod çözme her yeni işarette yeniden yapılır, böylece yanlış bir başlangıç kendini düzeltir. Gösterim: ton frekansı, kestirilen hız (WPM) ve işaret sayısı.
- Mikrofon gürültü bastırma, yankı giderme ve otomatik kazanç denetimi **olmadan** istenir (bunlar saf tonları bozar); zamanlamalar görüntü kareleriyle değil, ses örneklerinin sayısından (ScriptProcessor, yedek: AnalyserNode) hesaplanır.
- Yeni düğmeler: "Clear text" ve "Copy text".
- **Gerçek sınırlar:** yaklaşık 8–25 WPM, temiz ve sabit bir ton, sessiz bir oda için uygundur. 30 WPM ve üzerinde veya çok düzensiz tuşlamada hatalar olur. Ton "yakalanırken" başlangıçtan sonraki ilk işaretler eksik olabilir (onlarca ms). Özel bir donanım/yazılım çözücünün yerini tutmaz; ağır CPU yükü altında ses yakalama örnek kaçırabilir. Gerçek yayın sinyalleriyle değil, Chromium'un sahte ses aygıtı üzerinden sentetik sesle (5 hız/frekans, gürültü, düzensiz ritim) sınanmıştır.

### Sınav modu (§17 Bilgi testi)

"Exam mode" düğmesi bir **alıştırma** simülasyonu başlatır: mevcut bankadan (kategori süzgecine uyularak) 10, 20 veya 30 soru, **isteğe bağlı bir süre sınırıyla** (10, 20 veya 30 dakika; zamanlayıcı bir son tarihe dayanır, bu yüzden sekme arka plandayken donmaz). Gidiş sırasında doğru/yanlış göstermez; sorular arasında gezebilir (←/→ okları veya "Jump to question" düğmeleri), yanıtlarınızı değiştirebilir (1–4 tuşları) ve istediğiniz an bitirebilirsiniz (yanıtsız soru kalırsa onayla; bunlar yanlış sayılır). Sonunda: puan, yüzde, kategoriye göre döküm ve açıklamalı hata listesi. Verilen yanıtlar mevcut **aralıklı tekrarı** (doğru/yanlış) besler. **%75 eşiği uygulama tarafından alıştırma için seçilmiştir; resmî ANCOM eşiği değildir** ve sonuç gerçek sınavdaki notu öngörmez (sınav simülatörü için examenyo.net sitesine ve INDICATIV uygulamasına bakın).

### Şeffaflık ve yedekleme (fff-kit)

Gösterilen sürüme (`v 4.5.0 · 2026-10-14`) bir tıklama (veya Enter) "Transparency" penceresini açar: bildirilen ağ sunucuları (0 harici istek), boyutlarıyla yerel depolama anahtarları, kullanılan API'ler, dosyanın boyutu ve SHA-256 değeri (indirilmiş bir dosya için bir doğrulayıcıyla) ve uygulamanın verilerinin bir `.fff.json` dosyasına **yedeği** (isteğe bağlı olarak bir parolayla şifreli, AES-GCM 256 / PBKDF2; parola geri getirilemez), onayla içe aktarma ve uygulamanın verilerinin silinmesi. Kit (`fff-kit`, modüller: core, label, bundle) `index.html` içine gömülüdür, ağ isteği yapmaz ve mevcut verileri değiştirmez; o olmadan uygulama aynı şekilde çalışır. ETER kendisi `localStorage`'a yazmaz; kitin yedek dosyası yalnızca kitin veya gelecekteki bir sürümün oluşturabileceği anahtarları içerecektir. Test ilerlemesi, Koch seviyesi ve kimlik, uygulamanın kendi dışa aktarmalarıyla kaydedilmeye devam eder. Kitin metinleri 8 dildedir (ro, en, fr, it, es, pt, hu, de); **fr/it/es/pt/hu/de çevirileri otomatiktir ve anadili konuşanlarca doğrulanmamıştır**. Uygulamanın kendi arayüzü ve içeriği de 8 dilde mevcuttur (en üstteki dil notuna bakın); içerik çevirileri otomatiktir ve anadili konuşanlarca doğrulanmamıştır.

## Kullanım kılavuzu

1. Sayfayı açın ve sol menüden bir bölüm seçin (mobilde ☰ düğmesine basın).
2. Menüden ☾ Gece ile ☀ Gündüz arasında geçiş yapın.
3. Mors için: §4'te çeviriciye bir metin yazın ve "Play audio"ya basın ("Stop" durdurur); eğitmen için "Start a round" ve "Check"e basın. Seviye "Export level" ile kaydedilir ve "Import level" ile geri yüklenir.
4. Konum belirleyici için: §10'da "Calculate locator"a basın (veya tarayıcının iznini isteyen "Use my location").
5. §17'de testi çözün; "Export progress" / "Import progress" ile sonuçları oturumlar arasında saklarsınız.
6. Yine §17'de bir operatör sertifikası oluşturabilir ve daha sonra doğrulayabilirsiniz; "Export identity" yerel kimliği bir dosyaya kaydeder.
7. "Print current section" görüntülenen bölümü yazdırır; "Report an error" GitHub Issues'ı açar.

## Gizlilik ve ağ

- Yerel: Kodda `localStorage`, `sessionStorage` veya IndexedDB kullanımına rastlamadım. İlerleme, seviye ve kimlik yalnızca dosya dışa/içe aktarmasıyla saklanır.
- Ağ: Uygulamadaki metin, internetten hiçbir şey yüklenmediğini belirtir ve kodda harici betik veya kaynak bulamadım. Tek `fetch` çağrıları kendi dosyasınadır (`location.href`), yalnızca sayfa bir URL üzerinden sunulduğunda, "Verify file integrity" ve "What the file is made of" için.
- Harici bağlantılar (ANCOM, QRZ, radioamator.ro, hamradio.ro, IARU R1, examenyo.net, GitHub, trom.tf vb.) yalnızca tıklarsanız açılır.
- Tarayıcı izinleri isteyen özellikler, yalnızca sizin eyleminizle: mikrofon (mors dinleyici), konum, pusula/yönelim ve kamera (AR kaplaması, QR kodu tarama), konuşma sentezi.
- Sayfada sıkı bir CSP ilkesi vardır (`default-src 'none'`; betiklere yalnızca SHA-256 özetiyle izin verilir, `'unsafe-inline'` olmadan; başka alan adlarına bağlantı yoktur; yalnızca `self`, `data:` ve `blob:`).
- Uygulama, dosyaya gömülü, kendi lisanslarına sahip kütüphaneler içerir (örn. bir QR kodu üreteci, MIT).

## Yerel / çevrimdışı kullanım

`index.html` dosyasını indirin ve bir tarayıcıda açın. Hemen her şey internetsiz çalışır. "Verify file integrity" ve "What the file is made of", dosya bir URL üzerinden sunulduğunda (örn. GitHub Pages) çalışır; `file://` üzerinden (diskten açıldığında) tarayıcı `fetch`e izin vermez, bu yüzden uygulama sizden diskten `index.html` dosyasını seçmenizi ister ve yalnızca yerel olarak okur (ağ yok). Not: doğrulanan, seçilen dosyadır; o an açık olan sayfa olması şart değildir.

## Lisans

MIT — `LICENSE` dosyasına bakın. © 2026 Alexandru-Ionuț Chiuță (Alexio). Dosyaya dahil edilen üçüncü taraf kütüphaneler kendi lisanslarını korur (örn. Kazuhiko Arase'nin QR kodu üreteci, MIT).

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## İngilizce özet

ETER, tek dosyalık, 8 dilli bir amatör radyo ansiklopedisidir (19 bölüm: mors eğitmenleri, Q kodları, bantlar, yayılım, antenler, çağrı işaretleri, ANCOM lisanslaması, hesaplayıcılar, aralıklı tekrarlı sınav). Tarayıcı depolaması kullanmaz (ilerleme dosya olarak dışa/içe aktarılır) ve hiçbir harici kaynak yüklemez; harici bağlantılar yalnızca tıklanınca açılır. Bütünlük denetimi kendi dosyasını getirir, bu yüzden yalnızca bir URL üzerinden çalışır.

## Denetim

Denetim: 2026-10-10 — doğrulandı: 0 JS hatası; tek `fetch` çağrıları kendi dosyasınadır (`location.href`); kodda, README'nin belirttiği gibi `localStorage`/`sessionStorage`/IndexedDB yoktur. "Soluk" renklerin (gece ve gündüz temaları) karşıtlığı düzeltildi. Uygulamada CSP meta yoktur. ANCOM sınav içeriği, resmî kaynak olarak ANCOM'un 245/2017 sayılı Kararına atıf yapan eğitsel bir özettir; üretilen sertifikalar/mikro-yeterlikler ANCOM veya herhangi bir makam tarafından tanınmaz (uygulamada belirtilmiştir, §17).

## Geçmiş / Değişiklik günlüğü

### 4.7.6 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu. Dokunma hedefleri/metin uygulamada düzeltildi.

### 4.7.5 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama gasbına (clickjacking) karşı koruma.

- 4.7.4 — 2026-10-22: Mobil: tüm metin en az 12 px'e yükseltildi (150'den fazla yerde 10–11,5 px idi); alt bilgi bağlantıları ve "eski sürümler" düğmeleri daha geniş bir dokunma alanına sahip.
- 4.7.3 — 2026-10-22: **düzeltme**: alt bilgideki yazar bağlantısı (TROM — trade-free projesi) artık her dilde çevrilmiş.
### 2026-10-19 (v4.7.1)
- Tüm uzun içerik (yaklaşık 400 rehber bloğu, Q kodları, kısaltmalar, sözlük, önekler, açıklamalı 82 sınav sorusu) en, fr, it, es, pt, de, hu dillerine çevrildi; uygulamanın arayüzü artık yalnızca Rumence değil. Düzeltme: uzun Almanca sözcükler artık 390 px'te başlıklardan taşmıyor.

### 19 Ekim 2026 (v4.6.0)
- `#sec=<id>[&from=<slug>]` adresi ansiklopedinin bir bölümünü doğrudan açar (başka bir id, `quiz` ve `morse` yok sayılır); "Fonetik alfabe" ve "Mors kodu" bölümlerinde Alphabets'e bağlantılar (yeni sekme). Mevzuat içeriğinde değişiklik yok.

### 14 Ekim 2026 (v4.5.0)
- Mors dinleyici v2: ton algılama (Goertzel), otomatik hız, ses işleme olmayan mikrofon, Clear/Copy düğmeleri; Bilgi testinde sınav modu; fff-kit (Transparency + yedekleme). Mevzuat içeriği değişmedi.

### 12 Ekim 2026 (v4.4.1)
- 4.4.1 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösteriliyor
- ANCOM içeriği ne değiştirildi ne de yeniden doğrulandı.

### 11 Ekim 2026 (v4.4)
- `YO / YP / YQ / YR` (Romanya) öneki önek listesine eklendi ("YO" araması 0 sonuç veriyordu); önek araması tam bir çağrı işaretini de kabul eder (örn. `YO3AIC` → `YO`).
- "Verify file integrity" ve "What the file is made of" artık `file://` üzerinden de çalışır: dosyayı diskten seçersiniz ve SHA-256 yerel olarak hesaplanır; `file://` üzerinden `fetch` artık denenmez, bu yüzden konsol hatası görünmez.
- ANCOM içeriği ne değiştirildi ne de yeniden doğrulandı.

### 11 Ekim 2026 (v4.3)
- Menüde genel arama (`/` tuşu): bölümler, başlıklar, Q kodları, kısaltmalar, sözlük, önekler.
- CSP: `'unsafe-inline'` yerine üç betik için SHA-256 özetiyle `script-src`.
- ANCOM içeriği ne değiştirildi ne de yeniden doğrulandı.

### 11 Ekim 2026 (v4.2)
- Mobil çubuk artık bir `header` yer işaretidir; ana başlık (h1) tüm bölümlerde vardır ve alt bilgideki başlıklar h2'dir (axe: 0 ihlal, tüm bölümler 1280 ve 360 px'te denetlendi).
- Kaydırılabilir tabloların etiketleri benzersizdir (landmark-unique).
- Sıkı bir CSP eklendi (`default-src 'none'`).
- ANCOM içeriği (rakamlar, sınav oturumları, 245/2017 sayılı Karar) 11.10.2026'da YENİDEN doğrulanmadı: açıkça "2026-08-05'te doğrulandı" olarak işaretli kalır; ancom.ro'yu kontrol edin.

## 5.2.0'da yeni (27 Ekim 2026): harici bağlantıların denetimi

`tests/links.test.mjs` eklendi, statik bir denetim: her harici bağlantı yalnızca tıklanınca, `rel=noopener` ile yeni sekmede açılır; hiçbir betik http(s)'e `fetch`/`XMLHttpRequest`/`sendBeacon` çağırmaz; CSP `default-src 'none'` olarak kalır. Kardeş uygulamaların adresleri sanal ortamdan hâlâ **doğrulanmamıştır** (ağ engelli). Uygulamalar arasında veri paylaşımı kasıtlı olarak **uygulanmamıştır** ("sunucu yok, hesap yok" ilkesiyle çelişirdi). Diğer 6 README dili bu nota ilişkin kısa bir otomatik çeviri aldı.
