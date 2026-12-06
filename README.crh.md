# ETER — Radioamatörniñ ansiklopediyası

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 5.4.3 · **Soñki yañartuv:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tam

Yüzey tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Radioamatörlik haqqında bir HTML dosyasındaki tam rehber: Q kodları, Morze, diapazonlar, tarqalma, antennalar, çağırış işaretleri, ANCOM ruhsatı.

**Canlı ilova:** https://chiuta.github.io/ETER/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

ETER — interaktiv radioamatör ansiklopediyasıdır (ilovede köstergen sürüm: v4.7.2, 2026-10-19 künü yañartılğan; sayılar ve nizamlar 2026-08-05 künü tekşerilgenlerinden ibaret qalğan), §0–§18 arasında 19 nomeralı bölümge ayrılğan. İlovedeki metin onı "server yoq, bulut yoq, hesap yoq" dep tarif etedir, mezmun ise aynı HTML dosyasından yüklenir.

**Tiller:** rehber bölümleri (taxminen 400 blok), Q kodları, qısqartmalar, luğat, çağırış işaretleri prefiksleri ve variantları ve izahları ile birlikte sual bankası 8 tilde mevcuttır; öz adları, çağırış işaretleri, Q kodları ve qısqartmalar simvol olaraq, formullar, Morze simvolları, yarışlarnıñ/diplomlarnıñ/hızmetlerniñ adları, URL'ler ve eski sürüm tarihı yazılarınıñ (v1.0–v4.0, romence) metinleri olğanı kibi qalır. Tercimeler avtomatik olıp ana tilini bilgenler tarafından tekşerilmegendir; "YO radioamatörı ol" bölümi (ANCOM usulı, sınıflar, 245/2017 Qarar, müddetler, ücretler), nizam suallerı, acil/ammeviy hızmet bölümi (ARES/RACES, retranslyatorlar, NVIS) ve emniyet mezmunı (antennalar/RF, sünger yük, azamiy quvvet) **mütehassıs yaki hukuqiy tekşerüvni talap etedir**.

## Imkânlar

Bölümler (soldaki menyu, telefonda ☰): Baş saife, Tarih, Fonetik elifbe, Q kodları ve qısqartmalar, Morze kodu, Diapazonlar ve spektr, Çalışma rejimleri, Tarqalma, Antennalar, Cihazlar, Hesaplayıcılar ve areketler, QSO yapısı, Çağırış işaretleri, QSL ve stantsiya jurnalı, Yarışlar ve mükâfatlar, Acil vaziyetler ve ammeviy faydalı hızmet, YO radioamatörı ol, Bilgi sınavı, A–Z luğat.

Kodda / yüzeyde tekşerilgen areketler:
- Morze kodu: sesli çalmalı metin ⇄ Morze tercimeciyi, mikrofondan Morze dinleyicisi (tecribeviy olaraq belgilengen), Koch talimcisi (25 işaretlik turlar), toqmaq ile ğaytarıv talimcisi; seviyeni ihrac/idhal etüv.
- Hesaplayıcılar: antenna uzunlıqları, Maidenhead locator ("Yerimni qullan" ile), azimut ve mesafe (canlı pusula ve kamera AR qaplaması ile, ikisi de ihtiyariy), çaştota ⇄ dalğa uzunlığı, S-metr / dB menbası.
- Tarqalma temayüllerniñ talimiy simulyatorı, izah etilgen quneş körsetkiçleri (SFI, K-indeks) ile.
- Aralıqlı tekrarlama ile bilgi sınavı; ilerleyişniñ, kimlikniñ ve yedek paketiniñ ihracı/idhalı; operator şehadetnamesiniñ (QR kod) yaratılması ve tekşerilüvi.
- Soldaki menyuda umumiy qıdırıv (`/` tuşı, yaki "ETER'niñ içinde qıdır" qutusı): bölümlerni, bölümçe başlıqlarını, Q kodlarını, qısqartmalarnı, luğat terminlerini ve DX prefikslerini tapa, diakritik işaretlerni esapqa almay; Enter ilk neticeni açar, oq tuşları tizimde yürüteler, Esc qutuçıqnı temizley. Telefonda `/` menyuni açar.
- Kün / tün rejimi, cari bölümniñ basması, tam ekran talim rejimi, "köçür" tuşları.
- "Dosya bütünligini tekşer" (SHA-256) ve "Dosya nelerden ibaret".
- "Hata bildir": GitHub Issues formasını açar.

## 5.1.0 sürümindeki yañalıqlar (2026 senesi 27 oktyabr): radio "ekosistema" ve Morze titreşim notaları

- **Qardaş ilovelerge baylanışlar** (müstaqil, oflayn, ayrı malümatlı; olar arasında hiç bir şey paylaşılmay): Baş saifede qısqa "Sınırsız radio ekosistemasi" bloku, ve de §13 (QSL ve trafik jurnalı → **QSO**, ADIF 3.1 idhal/ihracı ile resmiy olmağan stantsiya jurnalı) ve §17 (Bilgi sınavı → **INDICATIV**, ANCOM imtihanı içün resmiy olmağan talimci) içinde "bunı da bak" satırları. Baylanışlar yañı sekmede yalıñız basılğanda açılır; ilovenıñ özü ise ağ soraşı yapmay. Qullanılğan adreslerni (diger ilovelerniñ öz README'lerinden / müellifniñ kataloğından alındı, **bu yerden tekşerilmedi**): `https://chiuta.github.io/INDICATIV/` ve `https://chiuta.github.io/apps/QSO/`.
- **Titreşim ile Morze** evelden bar edi (§4'te "Sesni çal" yanındaki "📳 vibrează" belgisi: tercime etilgen metin ve Koch talimcisiniñ turları da titreşim impulsleri olaraq çalına). 5.1.0'da yañı: ol yalıñız brauzer Vibration API'ni açıq etkende körüne degen körünüvçi not (adetince Android + Chrome; **iPhone/iPad degil**). Menim tarafımdan real telefonlarda sınalmağan.
- Metinler 8 tilge tercime etildi (avtomatik, ana tilini bilgenler tarafından tekşerilmegen).

## Yañı areketler (v5.0.0, 2026 senesi 26 oktyabr)

### Yol simulyatorı (§7 Tarqalma)
- Eki Maidenhead locator (4 yaki 6 işaret), tarih ve UTC saatını kiriziñiz: ilova mesafeni, qısqa ve uzun yol azimutlarını, eki uçtaki Quneşniñ yüksekligini ve ionosfera sekrevleriniñ taxminiy sayısını (3800 km içün bir) esaplay, soñra 24 saat × 5 HF diapazonı içün işaretli maqbulıq cedvelini (0–100) ve her diapazon içün eñ yahşı UTC saatını köstere.
- **Sadeleştirilgen model, istikbal degil**: ol mevcut talimiy simulyatorınıñ aynı derslik temayüllerini qullana, olarnı yansıma noqtalarındaki Quneş yüksekligi ile ağırlıqlandıra. Ol real quneş aqımı, K indeksi, sporadik E yaki aqiqiy sorulma haqqında bir şey bilmey; hiç bir xarita çizmey (oflayn coğrafiy malümat yoq).
- VHF/UHF bölümi: radio ufuq (k=4/3), bos fezadaki zayıflama, birinci Fresnel zonası radiusı, Yer şışkinligi, ve de kiriziñiz arazi profili ("km; yükseklik") açıq/sıñır/tosılğan hükmi ve diagramma ile. Ol binalarnı, ösümlikni, difraktsiyanı ve duktsiyanı esapqa almay.

## Yañı areketler (v4.5.0, 2026 senesi 14 oktyabr)

### Mikrofondan Morze dinleyicisi, 2-nci versiya (§4)

Ol **tecribeviy** qala, amma ahır:
- **Ton tapuvı** (ög belgilengen, "Ton ile tap" qutuçığı): ol 300–1500 Hz diapazonında ton çaştotasını öz başına tapa (spektrde dar zirve, yürgende izlenile) ve amplitudasını ~12 ms pencerelerde, ~2,5 ms adımı ile Goertzel süzgeçi ile ölçey; keñ diapazonlı gürültüni ve söylevni (energiya tonda toplanmalı) etibarğa almay ve ton seviyesine nisbeten gisterezis qullana. Qutuçıq belgilenmegende eski usul (eşikke qarşı RMS seviyesi) saqlana.
- **Avtomatik tezlik** ("Avtomatik tezlik" qutuçığı): vaqıt birligi (dit) eşitilgen ritmden, 13 işaretlik yerli pencerelerde, sıñırdan çıqqan degerler çıqarılaraq baalana; WPM sürgüçi yalıñız başlanğıç noqta olaraq qala. Kodnıñ çözülüvi er yañı işarette ğaytadan yapıla, şuña körä yañlış başlanğıç öz-özünden tüzelir. Köstergiç: ton çaştotası, baalanğan tezlik (WPM) ve işaretler sayısı.
- Mikrofon gürültüni basuv, aks-sadanı basuv ve avtomatik küç ayarlavsız **soralır** (bular saf tonlarnı bozalar); vaqıt ölçülerinde körsetüv kadrları degil, audio nümüneleriniñ sayısı qullanıla (ScriptProcessor, yedek: AnalyserNode).
- Yañı tuşlar: "Metinni temizle" ve "Metinni köçür".
- **Aqiqiy sıñırlar:** o taxminen 8–25 WPM, temiz ve sabit ton, sessiz odağa yarar. 30 WPM ve ondan yuqarıda, yaki pek tüzsüz telegraflavda hatalar olur. Başlanğandan soñ ilk işaretler ton "tutulğan" vaqıtta (on ms) tüşip qalabilir. O mahsus apparat/programma deşifratorınıñ yerini almay; ağır CPU yükü altında audio yazuv nümüneler tüşirebilir. Chromium'nıñ soxta audio cihazı vastasıyla sınentik audio ile (5 tezlik/çaştota, gürültü, tüzsüz ritm) sınaldı, efirdeki aqiqiy sinyallerle degil.

### İmtihan rejimi (§17 Bilgi sınavı)

"İmtihan rejimi" tuşı **talim** simulyatsiyasını başlata: mevcut bankadan 10, 20 yaki 30 sual (kategoriya süzgecine riayet etilgen halda), **ihtiyariy vaqıt sıñırı** ile (10, 20 yaki 30 daqqa; sayğıç soñki müddetke dayanıla, şuña körä sekme arqa planda olğanda toqtamay). O yolda doğru/yañlış köstermey; suallerniñ arasında yürüp bilesiñiz (←/→ oqları yaki "Suale keç" tuşları), cevaplarıñıznı deñiştirebilesiñiz (1–4 tuşları) ve istegen vaqıtta tamamlap bilesiñiz (cevapsız suallerniñ qaldığı halda tasdıq ile, olar yañlış olaraq sayıla). Soñunda: ball, yüzde, kategoriyalar boyunca taqsimat ve izahlar ile hatalar tizimi. Berilgen cevaplar mevcut **aralıqlı tekrarlamanı** (doğru/yañlış) besley. **75% eşik talim içün ilova tarafından saylanğan; o resmiy ANCOM eşigi degil** ve netice aqiqiy imtihandaki notanı tahmin etmey (imtihan simulyatorı içün examenyo.net ve INDICATIV ilovesine bakıñız).

### Açıqlıq ve yedek (fff-kit)

Köstergen versiyağa (`v 4.5.0 · 2026-10-14`) basuv (yaki Enter) "Açıqlıq" penceresini aça: beyan etilgen ağ sunucıları (0 daşqı soraş), ölçüleri ile mahalliy saqlav açarları, qullanılğan API'ler, dosyanıñ ölçüsi ve SHA-256'sı (endirilgen dosya içün tekşergiç ile) ve ilovenıñ malümatınıñ `.fff.json` dosyasına **yedegi** (ihtiyariy olaraq parol ile şifrelengen, AES-GCM 256 / PBKDF2; parol qaytarılmaz), tasdıq ile idhal ve ilovenıñ malümatınıñ silinüvi. Kit (`fff-kit`, modullar: core, label, bundle) `index.html` içine kömülgen, ağ soraşları yapmay ve mevcut malümatnı deñiştirmey; onsız ilova aynı şekilde çalışa. ETER özü `localStorage`'ge yazmay; kitniñ yedek dosyasında yalıñız kit yaki kelecek sürüm yaratabilgen açarlar olacaq. Sınav ilerleyişi, Koch seviyesi ve kimlik ilovenıñ öz ihraclarınen saqlanmağa devam ete. Kitniñ metinleri 8 tilde (ro, en, fr, it, es, pt, hu, de); **fr/it/es/pt/hu/de tercimeleri avtomatikdir ve ana tilini bilgenler tarafından tekşerilmegen**. İlovenıñ öz yüzeyi ve mezmunı da 8 tilde mevcuttır (yuqarıdaki til notasına bakıñız); mezmun tercimeleri avtomatik olıp ana tilini bilgenler tarafından tekşerilmegendir.

## Qullanıcı rehberi

1. Saifeni açıñız ve soldaki menyudan bölüm saylañız (telefonda ☰ basıñız).
2. Menyudan ☾ Tün ve ☀ Kün arasında deñiştiriñiz.
3. Morze içün: §4'te tercimecige metin kiriziñiz ve "Sesni çal" basıñız ("Toqta" toqtata); talimci içün "Tur başla" ve "Tekşer" basıñız. Seviye "Seviyeni ihrac et" ile saqlana ve "Seviyeni idhal et" ile ğaytarıla.
4. Locator içün: §10'da "Locatorni esapla" basıñız (yaki brauzerniñ ruhsatını soray "Yerimni qullan").
5. §17'de sınavnı keçiriñiz; "İlerleyişni ihrac et" / "İlerleyişni idhal et" ile neticelerni oturımlar arasında saqlaysıñız.
6. Yine §17'de operator şehadetnamesi yaratıp soñra tekşerip olasıñız; "Kimlikni ihrac et" mahalliy kimlikni dosyağa saqlay.
7. "Cari bölümni bas" köstergen bölümni basa; "Hata bildir" GitHub Issues'ni aça.

## Mahremiyet ve ağ

- Mahalliy: kodda `localStorage`, `sessionStorage` yaki IndexedDB qullanuvını tapmadım. İlerleyiş, seviye ve kimlik yalıñız dosya ihracı/idhalı vastasıyla saqlana.
- Ağ: ilovedeki metin internetten hiç bir şey yüklenmegenini beyan etedir, kodda ise daşqı skriptler yaki resurslar tapmadım. Yalıñız `fetch` çağırıvları özünıñ dosyasına (`location.href`) yönelgen, saife URL ile hızmet etilgende ğana, "Dosya bütünligini tekşer" ve "Dosya nelerden ibaret" içün.
- Daşqı baylanışlar (ANCOM, QRZ, radioamator.ro, hamradio.ro, IARU R1, examenyo.net, GitHub, trom.tf ve ilh.) yalıñız bassañız açıla.
- Brauzer ruhsatlarını soraġan areketler, yalıñız sizniñ areketiñizde: mikrofon (Morze dinleyicisi), yer, pusula/yönelme ve kamera (AR qaplaması, QR kod oquvı), nutuq sintezi.
- Saifede qatı CSP siyaseti bar (`default-src 'none'`; skriptlerge yalıñız SHA-256 hash ile ruhsat berile, `'unsafe-inline'` olmadan; diger domenlerge bağlanışlar yoq; yalıñız `self`, `data:` ve `blob:`).
- İlova öz ruhsatlı kitaphanelerni (meselâ QR kod yaratqıçı, MIT) içine ala, olar dosyağa kömülgen.

## Mahalliy / oflayn qullanuv

`index.html` dosyasını endiriñiz ve brauzerde açıñız. Deyerlisi her şey internetsiz çalışa. "Dosya bütünligini tekşer" ve "Dosya nelerden ibaret" dosya URL ile hızmet etilgende (meselâ GitHub Pages) çalışa; `file://` (diskten açılğanda) brauzer `fetch`'ke ruhsat bermey, şuña körä ilova sizden diskten `index.html` dosyasını saylamağıñıznı soray ve onı yalıñız mahalliy oquy (ağ yoq). Ihtar: saylanğan dosya tekşerile, bu vaqıtta açıq saife olmayabilir.

## Ruhsat

MIT — `LICENSE` dosyasına bakıñız. © 2026 Alexandru-Ionuț Chiuță (Alexio). Dosyağa kirgen üçünci taraf kitaphaneleri öz ruhsatlarını saqlay (meselâ Kazuhiko Arase'niñ QR kod yaratqıçı, MIT).

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlanış: alexio@trom.tf

## İnglizce hulâsa

ETER — bir dosyadaki 8 tilli radioamatör ansiklopediyasıdır (19 bölüm: Morze talimcileri, Q kodları, diapazonlar, tarqalma, antennalar, çağırış işaretleri, ANCOM ruhsatı, hesaplayıcılar, aralıqlı tekrarlamalı sınav). O brauzer saqlavını qullanmay (ilerleyiş dosyalar olaraq ihrac/idhal etile) ve daşqı resurslar yüklemey; daşqı baylanışlar yalıñız basılğanda açıla. Bütünlik tekşerüvi öz dosyasını soray, şuña körä yalıñız URL ile çalışa.

## Denetleme

Denetleme: 2026-10-10 — tekşerildi: 0 JS hatası; yalıñız `fetch` çağırıvları özünıñ dosyasına (`location.href`) yönelgen; kodda README'de aytılğanı kibi `localStorage`/`sessionStorage`/IndexedDB yoq. "Sönük" renklerniñ qontrastı tüzetildi (tün ve kün temaları). İlovede CSP meta yoq. ANCOM imtihanı mezmunı resmiy menba olaraq ANCOM'nıñ 245/2017 sayılı Qararına işaret etken talimiy hulâsadır; yaratılğan şehadetnameler/mikro-vesiqalar ANCOM yaki başqa bir ökümet tarafından tanılmay (ilovede, §17'de beyan etilgen).

## Tarih / Deñişiklikler jurnalı

### 4.7.6 — 2026-10-22

fff-kit 1.1.4: tuvunuv maqsadları ve eñ az metin ölçüsi. İlovede tuvunuv maqsadları/metin tüzetildi.

### 4.7.5 — 2026-10-22

fff-kit 1.1.2: 600 000 iteratsiyalı PBKDF2, clickjacking'ke qarşı qorçalav.

- 4.7.4 — 2026-10-22: Mobil: bütün metin eñ az 12 px'ge köterildi (150+ yerde 10-11,5 px edi); altlıq baylanışları ve "eski versiyalar" almaştırıcıları daha keñ basuv sahasına ega.
- 4.7.3 — 2026-10-22: **tüzetme**: altlıqtaki müellif baylanışı (TROM — trade-free proyekt) endi er tilde tercime etile.
### 2026-10-19 (v4.7.1)
- Bütün uzun mezmun (taxminen 400 rehber bloku, Q kodları, qısqartmalar, luğat, prefikslar, izahları ile 82 sınav sualı) en, fr, it, es, pt, de, hu tillerine tercime etildi; ilovenıñ yüzeyi endi yalıñız romence degil. Tüzetme: uzun alman sözleri endi 390 px'te başlıqlardan taşmay.

### 2026 senesi 19 oktyabr (v4.6.0)
- `#sec=<id>[&from=<slug>]` adresi ansiklopediyanıñ bölümini doğrudan aça (diger id, `quiz` ve `morse` közge alınmay); "Fonetik elifbe" ve "Morze kodu" bölümlerinde Elifbelerge baylanışlar (yañı sekme). Nizam mezmunında deñişiklik yoq.

### 2026 senesi 14 oktyabr (v4.5.0)
- Morze dinleyicisi v2: ton tapuvı (Goertzel), avtomatik tezlik, ses işlemesiz mikrofon, Temizle/Köçür tuşları; Bilgi sınavında imtihan rejimi; fff-kit (Açıqlıq + yedek). Nizam mezmunı deñişmedi.

### 2026 senesi 12 oktyabr (v4.4.1)
- 4.4.1 — 2026-10-12: versiya ve soñki yañartuv tarihı ilovede köstere
- ANCOM mezmunı ne deñiştirildi, ne de ğaytadan tekşerildi.

### 2026 senesi 11 oktyabr (v4.4)
- `YO / YP / YQ / YR` (Romaniya) prefiksi prefiks tizimine ilâve etildi ("YO" qıdırıvı 0 netice berdi); prefiks qıdırıvı tam çağırış işaretini de qabul ete (meselâ `YO3AIC` → `YO`).
- "Dosya bütünligini tekşer" ve "Dosya nelerden ibaret" `file://`'ten de çalışa: dosyanı diskten saylaysıñız, SHA-256 mahalliy esaplana; `file://`'ten `fetch` endi denenmey, şuña körä konsol hatası körünmey.
- ANCOM mezmunı ne deñiştirildi, ne de ğaytadan tekşerildi.

### 2026 senesi 11 oktyabr (v4.3)
- Menyuda umumiy qıdırıv (`/` tuşı): bölümler, başlıqlar, Q kodları, qısqartmalar, luğat, prefikslar.
- CSP: üç skript içün `'unsafe-inline'` yerine SHA-256 hash ile `script-src`.
- ANCOM mezmunı ne deñiştirildi, ne de ğaytadan tekşerildi.

### 2026 senesi 11 oktyabr (v4.2)
- Mobil çubuq endi `header` landmark'ı; ana başlıq (h1) bütün bölümlerde bar, altlıqtaki başlıqlar ise h2 (axe: 0 qaidebozuv, bütün bölümler 1280 ve 360 px'te tekşerildi).
- Kaydırılğan cedvellerniñ etiketleri eşsiz (landmark-unique).
- Qatı CSP ilâve etildi (`default-src 'none'`).
- ANCOM mezmunı (sayılar, imtihan oturımları, 245/2017 Qarar) 11.10.2026 künü ğaytadan tekşerilmedi: o "2026-08-05 künü tekşerilgen" olaraq açıq belgilengen qala; ancom.ro'nı tekşeriñiz.

## 5.2.0 sürümindeki yañalıqlar (2026 senesi 27 oktyabr): daşqı baylanışlarnıñ denetlevi

`tests/links.test.mjs` ilâve etildi, statik denetleme: er daşqı baylanış yalıñız basılğanda, `rel=noopener` ile yañı sekmede açıla; hiç bir skript http(s)'ke `fetch`/`XMLHttpRequest`/`sendBeacon` çağırmay; CSP `default-src 'none'` olaraq qala. Qardaş ilovelerniñ adresleri qum sandığından da hâlâ **tekşerilmegen** (ağ bloklanğan). İloveler arasında malümat paylaşuv bilerek **yapılmadı** ("server yoq, hesap yoq" ile qarşı olır edi). Diger 6 README tilinde bu nota qısqa avtomatik tercime aldı.
