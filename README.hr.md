# ETER — Enciklopedija radioamatera

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 5.4.3 · **Posljednje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna · **Izvan mreže:** potpuno

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Cjelovit vodič za radioamaterstvo u jednoj HTML datoteci: Q-kodovi, Morseov kod, pojasevi, propagacija, antene, pozivni znakovi, ANCOM-ovo licenciranje.

**Aplikacija uživo:** https://chiuta.github.io/ETER/

![Snimka zaslona](screenshot.en.png)

## Što je to

ETER je interaktivna radioamaterska enciklopedija (inačica prikazana u aplikaciji: v4.7.2, ažurirana 19. 10. 2026.; brojke i propisi ostaju oni provjereni 5. 8. 2026.), organizirana u 19 numeriranih odjeljaka §0–§18. Tekst u aplikaciji opisuje je kao „bez poslužitelja, bez oblaka, bez računa”, a sadržaj se učitava iz iste HTML datoteke.

**Jezici:** odjeljci vodiča (oko 400 blokova), Q-kodovi, kratice, rječnik, prefiksi pozivnih znakova i banka pitanja s opcijama i objašnjenjima dostupni su na 8 jezika; vlastita imena, pozivni znakovi, Q-kodovi i kratice kao simboli, formule, Morseovi simboli, nazivi natjecanja/diploma/službi, URL-ovi i tekstovi starih zapisa povijesti verzija (v1.0–v4.0, na rumunjskom) ostaju kakvi jesu. Prijevodi su automatski i nisu provjereni od izvornih govornika; odjeljak „Postani radioamater YO” (ANCOM-ov postupak, razredi, Odluka 245/2017, rokovi, pristojbe), pitanja iz kviza o propisima, odjeljak o izvanrednim situacijama/javnim službama (ARES/RACES, repetitori, NVIS) i sadržaj o sigurnosti (antene/RF, umjetno opterećenje, maksimalna snaga) **trebaju stručnu ili pravnu provjeru**.

## Značajke

Odjeljci (lijevi izbornik, ☰ na mobitelu): Početna, Povijest, Fonetska abeceda, Q-kodovi i kratice, Morseov kod, Pojasevi i spektar, Vrste rada, Propagacija, Antene, Oprema, Kalkulatori i alati, Struktura QSO-a, Pozivni znakovi, QSL i dnevnik postaje, Natjecanja i nagrade, Izvanredne situacije i javna korist, Postani radioamater YO, Test znanja, Rječnik A–Ž.

Alati provjereni u kodu / sučelju:
- Morseov kod: prevoditelj tekst ⇄ Morse sa zvučnom reprodukcijom, Morseov slušatelj s mikrofona (označen kao eksperimentalan), Kochov trener (runde od 25 znakova), trener za odašiljanje običnim ključem; izvoz/uvoz razine.
- Kalkulatori: duljine antena, Maidenhead lokator (s „Koristi moju lokaciju”), azimut i udaljenost (s kompasom uživo i AR slojem kamere, oboje neobavezno), frekvencija ⇄ valna duljina, S-metar / dB referenca.
- Obrazovni simulator trendova propagacije, sa solarnim indeksima (SFI, K-indeks) uz objašnjenja.
- Test znanja s razmaknutim ponavljanjem; izvoz/uvoz napretka, identiteta i paketa sigurnosne kopije; generiranje i provjera operatorske potvrde (QR kod).
- Globalna pretraga u lijevom izborniku (tipka `/` ili polje „Pretraži cijeli ETER”): pronalazi odjeljke, naslove pododjeljaka, Q-kodove, kratice, pojmove iz rječnika i DX prefikse, zanemaruje dijakritike; Enter otvara prvi rezultat, tipke sa strelicama kreću se po popisu, Esc briše polje. Na mobitelu `/` otvara izbornik.
- Dnevni / noćni način, ispis trenutnog odjeljka, način vježbe preko cijelog zaslona, gumbi „kopiraj”.
- „Provjeri cjelovitost datoteke” (SHA-256) i „Od čega se datoteka sastoji”.
- „Prijavi pogrešku”: otvara obrazac GitHub Issues.

## Novo u 5.1.0 (27. listopada 2026.): radijski „ekosustav” i bilješke o Morseu vibracijom

- **Poveznice na srodne aplikacije** (neovisne, izvan mreže, odvojeni podaci; među njima se ništa ne dijeli): kratak blok „Radijski ekosustav bez granica” na početnoj stranici, te retci „vidi također” u §13 (QSL i dnevnik prometa → **QSO**, neslužbeni dnevnik postaje s uvozom/izvozom ADIF 3.1) i §17 (Test znanja → **INDICATIV**, neslužbeni trener za ANCOM-ov ispit). Poveznice se otvaraju u novoj kartici samo na klik; sama aplikacija i dalje ne šalje nikakve mrežne zahtjeve. Korištene adrese (preuzete iz README-ova drugih aplikacija / autorova kataloga, **odavde neprovjerene**): `https://chiuta.github.io/INDICATIV/` i `https://chiuta.github.io/apps/QSO/`.
- **Morse vibracijom** već je postojao (kvačica „📳 vibrira” pored „Reproduciraj zvuk” u §4: prevedeni tekst i runde Kochova trenera reproduciraju se i kao impulsi vibracije). Novo u 5.1.0: vidljiva napomena da se pojavljuje samo ondje gdje preglednik izlaže Vibration API (obično Android + Chrome; **ne iPhone/iPad**). Ja nisam testirao na stvarnim telefonima.
- Tekstovi prevedeni na 8 jezika (automatski, nisu provjereni od izvornih govornika).

## Nove značajke (v5.0.0, 26. listopada 2026.)

### Simulator putanje (§7 Propagacija)
- Unesite dva Maidenhead lokatora (4 ili 6 znakova), datum i sat u UTC-u: aplikacija izračunava udaljenost, smjerove kratkim i dugim putem, elevaciju Sunca na oba kraja i procijenjeni broj ionosferskih skokova (jedan na 3800 km), zatim prikazuje okvirnu tablicu povoljnosti (0–100) za 24 sata × 5 KV pojasa, s najboljim UTC satom po pojasu.
- **Pojednostavljen model, ne prognoza**: koristi iste udžbeničke trendove kao postojeći didaktički simulator, ponderirane elevacijom Sunca u točkama refleksije. Ne zna ništa o stvarnom solarnom toku, K-indeksu, sporadičnom E-sloju ni stvarnoj apsorpciji; ne crta kartu (nema izvanmrežnih geografskih podataka).
- Odjeljak VHF/UHF: radiohorizont (k=4/3), gubitak u slobodnom prostoru, polumjer prve Fresnelove zone, izbočenje Zemlje, te profil terena koji sami unosite („km; nadmorska visina”) s presudom slobodno/granično/blokirano i grafikonom. Zanemaruje zgrade, vegetaciju, difrakciju i kanaliziranje.

## Nove značajke (v4.5.0, 14. listopada 2026.)

### Morseov slušatelj s mikrofona, verzija 2 (§4)

I dalje je **eksperimentalan**, ali sada:
- **Detekcija tona** (zadano, kvačica „Detektiraj po tonu”): sam pronalazi frekvenciju tona u pojasu 300–1500 Hz (uski vrh u spektru, praćen tijekom rada) i mjeri njegovu amplitudu Goertzelovim filtrom na prozorima od ~12 ms, s korakom od ~2,5 ms; zanemaruje širokopojasni šum i govor (energija mora biti koncentrirana u tonu) i koristi histerezu u odnosu na razinu tona. Kad je kvačica isključena, zadržava se stara metoda (RMS razina prema pragu).
- **Automatska brzina** (kvačica „Automatska brzina”): vremenska jedinica (dit) procjenjuje se iz čuvenog ritma, na lokalnim prozorima od 13 znakova, uz isključivanje odstupanja; klizač WPM ostaje samo početna točka. Dekodiranje koda ponavlja se pri svakom novom znaku, pa se pogrešan početak sam ispravlja. Prikaz: frekvencija tona, procijenjena brzina (WPM) i broj znakova.
- Mikrofon se traži **bez** potiskivanja šuma, poništavanja jeke i automatskog pojačanja (oni kvare čiste tonove); vremena se računaju iz broja audio uzoraka (ScriptProcessor, zamjena: AnalyserNode), a ne iz okvira prikaza.
- Novi gumbi: „Očisti tekst” i „Kopiraj tekst”.
- **Stvarna ograničenja:** prikladan je za otprilike 8–25 WPM, čist i stalan ton, tihu prostoriju. Pri 30 WPM i više ili pri vrlo nepravilnom tipkanju javljaju se pogreške. Prvi znakovi nakon pokretanja mogu nedostajati dok se ton „hvata” (desetci ms). Ne zamjenjuje namjenski sklopovski/programski dekoder; pri velikom opterećenju procesora snimanje zvuka može ispuštati uzorke. Testirano sintetičkim zvukom (5 brzina/frekvencija, šum, nepravilan ritam) preko Chromiumova lažnog audiouređaja, a ne sa stvarnim signalima iz etera.

### Način ispita (§17 Test znanja)

Gumb „Način ispita” pokreće **vježbovnu** simulaciju: 10, 20 ili 30 pitanja iz postojeće banke (uz poštivanje filtra kategorije), s **neobaveznim vremenskim ograničenjem** (10, 20 ili 30 minuta; mjerač se temelji na krajnjem roku pa se ne zamrzava kad je kartica u pozadini). Ne prikazuje točno/netočno tijekom rješavanja; možete se kretati među pitanjima (strelice ←/→ ili gumbi „Idi na pitanje”), mijenjati odgovore (tipke 1–4) i završiti u bilo kojem trenutku (uz potvrdu ako ostanu neodgovorena pitanja, koja se broje kao netočna). Na kraju: bodovi, postotak, raspodjela po kategorijama i popis pogrešaka s objašnjenjima. Dani odgovori hrane postojeće **razmaknuto ponavljanje** (točno/netočno). **Prag od 75 % odabrala je aplikacija za vježbu; to nije službeni ANCOM-ov prag** i rezultat ne predviđa ocjenu na pravom ispitu (za simulator ispita vidi examenyo.net i aplikaciju INDICATIV).

### Transparentnost i sigurnosna kopija (fff-kit)

Klik (ili Enter) na prikazanu verziju (`v 4.5.0 · 2026-10-14`) otvara prozor „Transparentnost”: deklarirani mrežni hostovi (0 vanjskih zahtjeva), ključevi lokalne pohrane s veličinama, korišteni API-ji, veličina datoteke i SHA-256 (s provjerom preuzete datoteke) te **sigurnosna kopija** podataka aplikacije u datoteku `.fff.json` (po želji šifriranu lozinkom, AES-GCM 256 / PBKDF2; lozinka se ne može povratiti), uvoz uz potvrdu i brisanje podataka aplikacije. Komplet (`fff-kit`, moduli: core, label, bundle) ugrađen je u `index.html`, ne šalje mrežne zahtjeve i ne mijenja postojeće podatke; bez njega aplikacija radi jednako. ETER sam ne piše u `localStorage`; datoteka sigurnosne kopije kompleta sadržavat će samo eventualne ključeve koje komplet ili buduća verzija mogu stvoriti. Napredak u testu, Kochova razina i identitet i dalje se spremaju vlastitim izvozima aplikacije. Tekstovi kompleta su na 8 jezika (ro, en, fr, it, es, pt, hu, de); **prijevodi fr/it/es/pt/hu/de automatski su i nisu provjereni od izvornih govornika**. Vlastito sučelje i sadržaj aplikacije također su dostupni na 8 jezika (vidi napomenu o jezicima pri vrhu); prijevodi sadržaja automatski su i nisu provjereni od izvornih govornika.

## Korisnički vodič

1. Otvorite stranicu i odaberite odjeljak iz lijevog izbornika (na mobitelu pritisnite ☰).
2. Prebacujte se između ☾ Noć i ☀ Dan iz izbornika.
3. Za Morse: u §4 upišite tekst u prevoditelj i pritisnite „Reproduciraj zvuk” („Zaustavi” ga prekida); za trenera pritisnite „Pokreni rundu” i „Provjeri”. Razina se sprema s „Izvezi razinu” i vraća s „Uvezi razinu”.
4. Za lokator: u §10 pritisnite „Izračunaj lokator” (ili „Koristi moju lokaciju”, što traži dopuštenje preglednika).
5. U §17 riješite test; s „Izvezi napredak” / „Uvezi napredak” čuvate rezultate između sesija.
6. Također u §17 možete generirati operatorsku potvrdu i kasnije je provjeriti; „Izvezi identitet” sprema lokalni identitet u datoteku.
7. „Ispiši trenutni odjeljak” ispisuje prikazani odjeljak; „Prijavi pogrešku” otvara GitHub Issues.

## Privatnost i mreža

- Lokalno: u kodu nisam našao korištenje `localStorage`, `sessionStorage` ni IndexedDB-a. Napredak, razina i identitet čuvaju se samo izvozom/uvozom datoteka.
- Mreža: tekst u aplikaciji navodi da se ništa ne učitava s interneta, a u kodu nisam našao vanjske skripte ni resurse. Jedini pozivi `fetch` idu na vlastitu datoteku (`location.href`), samo kad se stranica poslužuje putem URL-a, za „Provjeri cjelovitost datoteke” i „Od čega se datoteka sastoji”.
- Vanjske poveznice (ANCOM, QRZ, radioamator.ro, hamradio.ro, IARU R1, examenyo.net, GitHub, trom.tf itd.) otvaraju se samo ako ih kliknete.
- Značajke koje traže dopuštenja preglednika, samo na vašu radnju: mikrofon (Morseov slušatelj), lokacija, kompas/orijentacija i kamera (AR sloj, skeniranje QR koda), sinteza govora.
- Stranica ima strogu CSP politiku (`default-src 'none'`; skripte su dopuštene samo putem SHA-256 hasha, bez `'unsafe-inline'`; bez veza s drugim domenama; samo `self`, `data:` i `blob:`).
- Aplikacija uključuje biblioteke s vlastitim licencijama (npr. generator QR koda, MIT), ugrađene u datoteku.

## Lokalna upotreba / izvan mreže

Preuzmite `index.html` i otvorite je u pregledniku. Gotovo sve radi bez interneta. „Provjeri cjelovitost datoteke” i „Od čega se datoteka sastoji” rade kad se datoteka poslužuje putem URL-a (npr. GitHub Pages); iz `file://` (otvoreno s diska) preglednik ne dopušta `fetch`, pa aplikacija traži da odaberete datoteku `index.html` s diska i čita je samo lokalno (bez mreže). Napomena: provjerava se odabrana datoteka, ne nužno stranica koja je trenutno otvorena.

## Licencija

MIT — vidi datoteku `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Biblioteke trećih strana uključene u datoteku zadržavaju vlastite licencije (npr. generator QR koda Kazuhika Arasea, MIT).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak na engleskom

ETER je radioamaterska enciklopedija na 8 jezika u jednoj datoteci (19 odjeljaka: Morseovi treneri, Q-kodovi, pojasevi, propagacija, antene, pozivni znakovi, ANCOM-ovo licenciranje, kalkulatori, kviz s razmaknutim ponavljanjem). Ne koristi pohranu preglednika (napredak se izvozi/uvozi kao datoteke) i ne učitava vanjske resurse; vanjske poveznice otvaraju se samo na klik. Provjera cjelovitosti dohvaća vlastitu datoteku, pa radi samo putem URL-a.

## Revizija

Revizija: 10. 10. 2026. — provjereno: 0 JS pogrešaka; jedini pozivi `fetch` idu na vlastitu datoteku (`location.href`); u kodu nema `localStorage`/`sessionStorage`/IndexedDB-a, kako navodi README. Ispravljen je kontrast „prigušenih” boja (noćna i dnevna tema). Aplikacija nema CSP meta. Sadržaj ANCOM-ova ispita obrazovni je sažetak koji kao službeni izvor navodi ANCOM-ovu Odluku br. 245/2017; generirane potvrde/mikrokvalifikacije ne priznaju ANCOM ni bilo koje tijelo (navedeno u aplikaciji, §17).

## Povijest / Popis promjena

### 4.7.6 — 22. 10. 2026.

fff-kit 1.1.4: ciljevi dodira i najmanja veličina teksta. Ciljevi dodira/tekst ispravljeni su u aplikaciji.

### 4.7.5 — 22. 10. 2026.

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

- 4.7.4 — 22. 10. 2026.: Mobitel: sav je tekst povećan na najmanje 12 px (bio je 10–11,5 px na više od 150 mjesta); poveznice u podnožju i prekidači „starije verzije” imaju veću površinu dodira.
- 4.7.3 — 22. 10. 2026.: **ispravak**: poveznica autora u podnožju (TROM — trade-free projekt) sada je prevedena na svim jezicima.
### 19. 10. 2026. (v4.7.1)
- Sav dugi sadržaj (oko 400 blokova vodiča, Q-kodovi, kratice, rječnik, prefiksi, 82 pitanja kviza s objašnjenjima) preveden na en, fr, it, es, pt, de, hu; sučelje aplikacije više nije samo rumunjsko. Ispravak: duge njemačke riječi više ne izlaze iz naslova pri 390 px.

### 19. listopada 2026. (v4.6.0)
- Adresa `#sec=<id>[&from=<slug>]` izravno otvara odjeljak enciklopedije (drugi id, `quiz` i `morse` se zanemaruju); poveznice (nova kartica) na Abecede u odjeljcima „Fonetska abeceda” i „Morseov kod”. Bez promjene regulatornog sadržaja.

### 14. listopada 2026. (v4.5.0)
- Morseov slušatelj v2: detekcija tona (Goertzel), automatska brzina, mikrofon bez obrade glasa, gumbi Očisti/Kopiraj; način ispita u Testu znanja; fff-kit (Transparentnost + sigurnosna kopija). Regulatorni sadržaj nije se promijenio.

### 12. listopada 2026. (v4.4.1)
- 4.4.1 — 12. 10. 2026.: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji
- ANCOM-ov sadržaj nije mijenjan ni ponovno provjeravan.

### 11. listopada 2026. (v4.4)
- Prefiks `YO / YP / YQ / YR` (Rumunjska) dodan je na popis prefiksa (pretraga „YO” davala je 0 rezultata); pretraga prefiksa prihvaća i potpun pozivni znak (npr. `YO3AIC` → `YO`).
- „Provjeri cjelovitost datoteke” i „Od čega se datoteka sastoji” rade i iz `file://`: datoteku birate s diska, a SHA-256 računa se lokalno; `fetch` iz `file://` više se ne pokušava, pa se pogreška u konzoli više ne pojavljuje.
- ANCOM-ov sadržaj nije mijenjan ni ponovno provjeravan.

### 11. listopada 2026. (v4.3)
- Globalna pretraga u izborniku (tipka `/`): odjeljci, naslovi, Q-kodovi, kratice, rječnik, prefiksi.
- CSP: `script-src` putem SHA-256 hasha za tri skripte, umjesto `'unsafe-inline'`.
- ANCOM-ov sadržaj nije mijenjan ni ponovno provjeravan.

### 11. listopada 2026. (v4.2)
- Mobilna traka sada je orijentir `header`; glavni naslov (h1) postoji u svim odjeljcima, a naslovi u podnožju su h2 (axe: 0 povreda, svi odjeljci provjereni pri 1280 i 360 px).
- Oznake tablica s pomicanjem jedinstvene su (landmark-unique).
- Dodan je strogi CSP (`default-src 'none'`).
- ANCOM-ov sadržaj (brojke, ispitni rokovi, Odluka 245/2017) NIJE ponovno provjeren 11. 10. 2026.: i dalje je izričito označen „provjereno 5. 8. 2026.”; provjerite ancom.ro.

## Novo u 5.2.0 (27. listopada 2026.): revizija vanjskih poveznica

Dodan je `tests/links.test.mjs`, statička revizija: svaka vanjska poveznica otvara se samo na klik, u novoj kartici s `rel=noopener`; nijedna skripta ne poziva `fetch`/`XMLHttpRequest`/`sendBeacon` prema http(s); CSP ostaje `default-src 'none'`. Adrese srodnih aplikacija i dalje **nisu provjerene** iz sandboxa (mreža je blokirana). Dijeljenje podataka među aplikacijama namjerno **nije** implementirano (protivilo bi se „bez poslužitelja, bez računa”). Ostalih 6 jezika README-a dobilo je kratak automatski prijevod ove napomene.
