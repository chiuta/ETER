# ETER — Enciklopedia e radioamatorit

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 5.4.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** i qëndrueshëm · **Pa lidhje (offline):** i plotë

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një udhëzues i plotë për radioamatorizmin në një skedar të vetëm HTML: kodet Q, Morse, brezat, përhapja, antenat, shenjat e thirrjes, licencimi ANCOM.

**Aplikacioni në linjë:** https://chiuta.github.io/ETER/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

ETER është një enciklopedi interaktive e radioamatorizmit (versioni i shfaqur në aplikacion: v4.7.2, përditësuar më 2026-10-19; shifrat dhe rregulloret mbeten ato të verifikuara më 2026-08-05), e organizuar në 19 seksione të numëruara §0–§18. Teksti në aplikacion e përshkruan si «pa server, pa re (cloud), pa llogari», dhe përmbajtja ngarkohet nga i njëjti skedar HTML.

**Gjuhët:** seksionet e udhëzuesit (rreth 400 blloqe), kodet Q, shkurtesat, fjalori, prefikset e shenjave të thirrjes dhe banka e pyetjeve me opsione dhe shpjegime ofrohen në 8 gjuhë; emrat e përveçëm, shenjat e thirrjes, kodet Q dhe shkurtesat si simbole, formulat, simbolet Morse, emrat e konkurseve/diplomave/shërbimeve, URL-të dhe trupat e hyrjeve të vjetra të historikut të versioneve (v1.0–v4.0, në rumanisht) mbeten siç janë. Përkthimet janë automatike dhe nuk janë verifikuar nga folës amtarë; seksioni «Bëhu radioamator YO» (procedura ANCOM, klasat, Vendimi 245/2017, afatet, tarifat), pyetjet e kuizit mbi rregulloret, seksioni i emergjencave/shërbimit publik (ARES/RACES, përsëritësit, NVIS) dhe përmbajtja e sigurisë (antenat/RF, ngarkesa fiktive, fuqia maksimale) **kanë nevojë për shqyrtim nga specialistë ose juristë**.

## Veçoritë

Seksionet (menuja majtas, ☰ në celular): Ballina, Historia, Alfabeti fonetik, Kodet Q dhe shkurtesat, Kodi Morse, Brezat dhe spektri, Mënyrat e punës, Përhapja, Antenat, Pajisjet, Llogaritës dhe mjete, Struktura e një QSO-je, Shenjat e thirrjes, QSL dhe ditari i stacionit, Konkurset dhe çmimet, Emergjencat dhe shërbimi publik, Bëhu radioamator YO, Testi i njohurive, Fjalori A–Z.

Mjetet e verifikuara në kod / ndërfaqe:
- Kodi Morse: përkthyes tekst ⇄ Morse me luajtje audio, dëgjues Morse nga mikrofoni (shënuar eksperimental), stërvitës Koch (raunde me 25 karaktere), stërvitës dërgimi me çelës të drejtë; eksport/import i nivelit.
- Llogaritësit: gjatësitë e antenave, lokatori Maidenhead (me «Përdor vendndodhjen time»), azimuti dhe distanca (me busull të drejtpërdrejtë dhe mbivendosje AR me kamerë, të dyja opsionale), frekuencë ⇄ gjatësi vale, referenca S-metër / dB.
- Simulator edukativ i prirjeve të përhapjes, me indekset diellore (SFI, indeksi K) të shpjeguara.
- Test njohurish me përsëritje të hapësuar; eksport/import i progresit, i identitetit dhe i një pakete kopjeruajtjeje; gjenerim dhe verifikim i një certifikate operatori (kod QR).
- Kërkim global në menunë majtas (tasti `/`, ose fusha «Kërko në gjithë ETER»): gjen seksione, tituj nënseksionesh, kode Q, shkurtesa, terma të fjalorit dhe prefikse DX, i shpërfill diakritikët; Enter hap rezultatin e parë, tastet shigjetë lëvizin në listë, Esc pastron fushën. Në celular `/` hap menunë.
- Mënyra ditë / natë, shtypja e seksionit aktual, mënyra e praktikës në ekran të plotë, butonat «kopjo».
- «Verifiko integritetin e skedarit» (SHA-256) dhe «Nga përbëhet skedari».
- «Raporto një gabim»: hap formularin e GitHub Issues.

## Të rejat në 5.1.0 (27 tetor 2026): një «ekosistem» radiofonik dhe shënime për dridhjen Morse

- **Lidhje me aplikacionet motra** (të pavarura, offline, me të dhëna të ndara; asgjë nuk ndahet mes tyre): një bllok i shkurtër «Ekosistemi pa kufij i radios» në faqen kryesore, plus rreshta «shih edhe» te §13 (QSL dhe ditari i trafikut → **QSO**, një ditar stacioni jozyrtar me import/eksport ADIF 3.1) dhe te §17 (Testi i njohurive → **INDICATIV**, një stërvitës jozyrtar për provimin ANCOM). Lidhjet hapen në skedë të re vetëm me klikim; vetë aplikacioni nuk bën ende asnjë kërkesë rrjeti. Adresat e përdorura (marrë nga README-të e vetë aplikacioneve të tjera / nga katalogu i autorit, **të paverifikuara nga këtu**): `https://chiuta.github.io/INDICATIV/` dhe `https://chiuta.github.io/apps/QSO/`.
- **Morse me dridhje** ekzistonte tashmë (zgjidh «📳 vibrează» pranë «Luaj audio» në §4: teksti i përkthyer dhe raundet e stërvitësit Koch luhen edhe si impulse dridhjeje). E re në 5.1.0: një shënim i dukshëm se shfaqet vetëm aty ku shfletuesi ofron Vibration API (zakonisht Android + Chrome; **jo iPhone/iPad**). Nuk është provuar nga unë në telefona realë.
- Tekstet u përkthyen në 8 gjuhë (automatike, të pakontrolluara nga folës amtarë).

## Veçori të reja (v5.0.0, 26 tetor 2026)

### Simulatori i shtegut (§7 Përhapja)
- Fut dy lokatorë Maidenhead (4 ose 6 karaktere), datën dhe orën UTC: aplikacioni llogarit distancën, azimutet e shtegut të shkurtër dhe të gjatë, lartësinë e Diellit në të dy skajet dhe numrin e vlerësuar të kërcimeve jonosferike (një për çdo 3800 km), pastaj shfaq një tabelë treguese të favorshmërisë (0–100) për 24 orë × 5 breza HF, me orën UTC më të mirë për secilin brez.
- **Model i thjeshtuar, jo parashikim**: përdor të njëjtat prirje nga tekstet shkollore si simulatori didaktik ekzistues, të peshuara me lartësinë e Diellit në pikat e reflektimit. Nuk di asgjë për fluksin real diellor, indeksin K, E sporadike ose thithjen reale; nuk vizaton hartë (nuk ka të dhëna gjeografike offline).
- Seksioni VHF/UHF: horizonti radio (k=4/3), humbja në hapësirë të lirë, rrezja e zonës së parë Fresnel, bulza e Tokës, plus një profil terreni që e fut vetë («km; lartësia mbi nivelin e detit») me verdikt të lirë/kufitar/të bllokuar dhe një grafik. Shpërfill ndërtesat, bimësinë, difraksionin dhe kanalizimin (ducting).

## Veçori të reja (v4.5.0, 14 tetor 2026)

### Dëgjuesi Morse nga mikrofoni, versioni 2 (§4)

Mbetet **eksperimental**, por tani:
- **Zbulimi i tonit** (parazgjedhja, kutia «Zbulo sipas tonit»): gjen vetë frekuencën e tonit në brezin 300–1500 Hz (një kulm i ngushtë në spektër, i ndjekur gjatë rrugës) dhe e mat amplitudën me filtër Goertzel në dritare ~12 ms, me hap ~2,5 ms; shpërfill zhurmën me brez të gjerë dhe të folurën (energjia duhet të jetë e përqendruar te toni) dhe përdor histerezë në lidhje me nivelin e tonit. Me kutinë e çaktivizuar mbahet metoda e vjetër (niveli RMS ndaj një pragu).
- **Shpejtësi automatike** (kutia «Shpejtësi automatike»): njësia e kohës (dit) vlerësohet nga ritmi i dëgjuar, në dritare lokale me 13 shenja, duke përjashtuar vlerat e skajshme; rrëshqitësi WPM mbetet vetëm pikënisje. Dekodimi i kodit rillogaritet me çdo shenjë të re, kështu një fillim i gabuar korrigjohet vetë. Shfaqja: frekuenca e tonit, shpejtësia e vlerësuar (WPM) dhe numri i shenjave.
- Mikrofoni kërkohet **pa** shtypje zhurme, heqje ecoje dhe kontroll automatik të amplifikimit (këto prishin tonet e pastra); kohët llogariten nga numri i mostrave audio (ScriptProcessor, rezervë: AnalyserNode), jo nga kuadrot e shfaqjes.
- Butona të rinj: «Pastro tekstin» dhe «Kopjo tekstin».
- **Kufijtë realë:** i përshtatet afërsisht 8–25 WPM, një toni të pastër dhe të qëndrueshëm, një dhome të qetë. Në 30 WPM e lart, ose me shtypje shumë të parregullt, ndodhin gabime. Shenjat e para pas nisjes mund të mungojnë ndërsa toni «kapet» (dhjetëra ms). Nuk zëvendëson një dekodues të dedikuar harduerik/softuerik; nën ngarkesë të rëndë të CPU-së, kapja e audios mund të humbasë mostra. Provuar me audio sintetike (5 shpejtësi/frekuenca, zhurmë, ritëm i parregullt) përmes pajisjes audio të rreme të Chromium, jo me sinjale reale në ajër.

### Mënyra e provimit (§17 Testi i njohurive)

Butoni «Mënyra e provimit» nis një simulim **praktike**: 10, 20 ose 30 pyetje nga banka ekzistuese (duke respektuar filtrin e kategorisë), me një **kufi kohe opsional** (10, 20 ose 30 minuta; kronometri bazohet në një afat përfundimtar, ndaj nuk ngrin kur skeda është në sfond). Nuk tregon të saktën/të gabuarën gjatë rrugës; mund të lëvizësh mes pyetjeve (shigjetat ←/→ ose butonat «Kalo te pyetja»), të ndryshosh përgjigjet (tastet 1–4) dhe të përfundosh në çdo kohë (me konfirmim nëse mbeten pyetje pa përgjigje, të cilat llogariten si të gabuara). Në fund: pikët, përqindja, ndarja sipas kategorive dhe lista e gabimeve me shpjegime. Përgjigjet e dhëna ushqejnë **përsëritjen e hapësuar** ekzistuese (e saktë/e gabuar). **Pragu 75% zgjidhet nga aplikacioni për praktikë; nuk është pragu zyrtar i ANCOM** dhe rezultati nuk parashikon notën në provimin real (për simulatorin e provimit shih examenyo.net dhe aplikacionin INDICATIV).

### Transparenca dhe kopjeruajtja (fff-kit)

Një klikim (ose Enter) mbi versionin e shfaqur (`v 4.5.0 · 2026-10-14`) hap dritaren «Transparenca»: hostet e rrjetit të deklaruar (0 kërkesa të jashtme), çelësat e ruajtjes lokale me madhësi, API-të e përdorura, madhësia e skedarit dhe SHA-256 (me një verifikues për një skedar të shkarkuar) dhe **kopjeruajtja** e të dhënave të aplikacionit në një skedar `.fff.json` (opsionalisht e enkriptuar me fjalëkalim, AES-GCM 256 / PBKDF2; fjalëkalimi nuk mund të rikthehet), importi me konfirmim dhe fshirja e të dhënave të aplikacionit. Paketa (`fff-kit`, modulet: core, label, bundle) është e ngulitur në `index.html`, nuk bën kërkesa rrjeti dhe nuk ndryshon të dhënat ekzistuese; pa të aplikacioni punon njësoj. ETER nuk shkruan vetë në `localStorage`; skedari i kopjeruajtjes së paketës do të përmbajë vetëm çelësat që mund të krijojë paketa ose një version i ardhshëm. Progresi i testit, niveli Koch dhe identiteti vazhdojnë të ruhen përmes eksporteve të vetë aplikacionit. Tekstet e paketës janë në 8 gjuhë (ro, en, fr, it, es, pt, hu, de); **përkthimet fr/it/es/pt/hu/de janë automatike dhe të pakontrolluara nga folës amtarë**. Ndërfaqja dhe përmbajtja e vetë aplikacionit ofrohen gjithashtu në 8 gjuhë (shih shënimin mbi gjuhët pranë fillimit); përkthimet e përmbajtjes janë automatike dhe të pakontrolluara nga folës amtarë.

## Udhëzues përdorimi

1. Hap faqen dhe zgjidh një seksion nga menuja majtas (në celular shtyp ☰).
2. Kalo mes ☾ Natës dhe ☀ Ditës nga menuja.
3. Për Morse: te §4 shkruaj një tekst te përkthyesi dhe shtyp «Luaj audio» («Ndalo» e ndalon); për stërvitësin shtyp «Nis një raund» dhe «Kontrollo». Niveli ruhet me «Eksporto nivelin» dhe rikthehet me «Importo nivelin».
4. Për lokatorin: te §10 shtyp «Llogarit lokatorin» (ose «Përdor vendndodhjen time», që kërkon lejen e shfletuesit).
5. Te §17 bëj testin; me «Eksporto progresin» / «Importo progresin» i ruan rezultatet mes seancave.
6. Gjithashtu te §17 mund të gjenerosh një certifikatë operatori dhe ta verifikosh më vonë; «Eksporto identitetin» e ruan identitetin lokal në një skedar.
7. «Shtyp seksionin aktual» shtyp seksionin e shfaqur; «Raporto një gabim» hap GitHub Issues.

## Privatësia dhe rrjeti

- Lokalisht: nuk gjeta përdorim të `localStorage`, `sessionStorage` ose IndexedDB në kod. Progresi, niveli dhe identiteti mbahen vetëm përmes eksportit/importit të skedarëve.
- Rrjeti: teksti në aplikacion deklaron se asgjë nuk ngarkohet nga interneti, dhe në kod nuk gjeta skripte ose burime të jashtme. Të vetmet thirrje `fetch` janë drejt skedarit të vet (`location.href`), vetëm kur faqja shërbehet me URL, për «Verifiko integritetin e skedarit» dhe «Nga përbëhet skedari».
- Lidhjet e jashtme (ANCOM, QRZ, radioamator.ro, hamradio.ro, IARU R1, examenyo.net, GitHub, trom.tf etj.) hapen vetëm nëse i klikon.
- Veçoritë që kërkojnë leje nga shfletuesi, vetëm me veprimin tënd: mikrofoni (dëgjuesi Morse), vendndodhja, busulla/orientimi dhe kamera (mbivendosja AR, skanimi i kodit QR), sinteza e të folurit.
- Faqja ka një politikë të rreptë CSP (`default-src 'none'`; skriptet lejohen vetëm me hash SHA-256, pa `'unsafe-inline'`; pa lidhje me domene të tjera; vetëm `self`, `data:` dhe `blob:`).
- Aplikacioni përfshin biblioteka me licencat e veta (p.sh. një gjenerues kodesh QR, MIT), të ngulitura në skedar.

## Përdorim lokal / offline

Shkarko `index.html` dhe hape në një shfletues. Pothuajse gjithçka punon pa internet. «Verifiko integritetin e skedarit» dhe «Nga përbëhet skedari» punojnë kur skedari shërbehet me URL (p.sh. GitHub Pages); nga `file://` (hapur nga disku) shfletuesi nuk lejon `fetch`, ndaj aplikacioni të kërkon të zgjedhësh skedarin `index.html` nga disku dhe e lexon vetëm lokalisht (pa rrjet). Shënim: verifikohet skedari i zgjedhur, jo domosdoshmërisht faqja e hapur aktualisht.

## Licenca

MIT — shih skedarin `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Bibliotekat e palëve të treta të përfshira në skedar mbajnë licencat e veta (p.sh. gjeneratori i kodeve QR nga Kazuhiko Arase, MIT).

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakti: alexio@trom.tf

## Përmbledhje në anglisht

ETER është një enciklopedi radioamatorizmi me një skedar të vetëm në 8 gjuhë (19 seksione: stërvitës Morse, kodet Q, brezat, përhapja, antenat, shenjat e thirrjes, licencimi ANCOM, llogaritës, kuiz me përsëritje të hapësuar). Nuk përdor ruajtje të shfletuesit (progresi eksportohet/importohet si skedarë) dhe nuk ngarkon burime të jashtme; lidhjet e jashtme hapen vetëm me klikim. Kontrolli i integritetit merr skedarin e vet, ndaj punon vetëm përmes një URL-je.

## Auditi

Audit: 2026-10-10 — verifikuar: 0 gabime JS; të vetmet thirrje `fetch` janë drejt skedarit të vet (`location.href`); nuk ka `localStorage`/`sessionStorage`/IndexedDB në kod, siç thotë README. U korrigjua kontrasti i ngjyrave «të zbehta» (temat e natës dhe të ditës). Aplikacioni nuk ka meta CSP. Përmbajtja e provimit ANCOM është një përmbledhje edukative që i referohet Vendimit nr. 245/2017 të ANCOM si burim zyrtar; certifikatat/mikrokredencialet e gjeneruara nuk njihen nga ANCOM apo nga ndonjë autoritet (deklaruar në aplikacion, §17).

## Historiku / Ditari i ndryshimeve

### 4.7.6 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit. Objektivat e prekjes/tekstet u rregulluan në aplikacion.

### 4.7.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.

- 4.7.4 — 2026-10-22: Celular: i gjithë teksti u ngrit në të paktën 12 px (ishte 10-11,5 px në mbi 150 vende); lidhjet në fund të faqes dhe ndërruesit e «versioneve të vjetra» kanë zonë prekjeje më të madhe.
- 4.7.3 — 2026-10-22: **korrigjim**: lidhja e autorit në fund të faqes (TROM — projekt trade-free) tani përkthehet në çdo gjuhë.
### 2026-10-19 (v4.7.1)
- I gjithë përmbajtja e gjatë (rreth 400 blloqe udhëzuesi, kodet Q, shkurtesat, fjalori, prefikset, 82 pyetjet e kuizit me shpjegime) u përkthye në en, fr, it, es, pt, de, hu; ndërfaqja e aplikacionit nuk është më vetëm në rumanisht. Korrigjim: fjalët e gjata gjermane nuk dalin më jashtë titujve në 390 px.

### 19 tetor 2026 (v4.6.0)
- Adresa `#sec=<id>[&from=<slug>]` hap drejtpërdrejt një seksion të enciklopedisë (një id tjetër, `quiz` dhe `morse` shpërfillen); lidhje (skedë e re) te Alfabetet në seksionet «Alfabeti fonetik» dhe «Kodi Morse». Pa ndryshim në përmbajtjen rregulluese.

### 14 tetor 2026 (v4.5.0)
- Dëgjuesi Morse v2: zbulim toni (Goertzel), shpejtësi automatike, mikrofon pa përpunim zëri, butonat Pastro/Kopjo; mënyra e provimit në Testin e njohurive; fff-kit (Transparencë + kopjeruajtje). Përmbajtja rregulluese nuk ndryshoi.

### 12 tetor 2026 (v4.4.1)
- 4.4.1 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- Përmbajtja ANCOM nuk u modifikua dhe nuk u riverifikua.

### 11 tetor 2026 (v4.4)
- Prefiksi `YO / YP / YQ / YR` (Rumania) u shtua në listën e prefikseve (kërkimi i «YO» jepte 0 rezultate); kërkimi i prefikseve pranon edhe një shenjë thirrjeje të plotë (p.sh. `YO3AIC` → `YO`).
- «Verifiko integritetin e skedarit» dhe «Nga përbëhet skedari» punojnë edhe nga `file://`: ti zgjedh skedarin nga disku, dhe SHA-256 llogaritet lokalisht; `fetch` nga `file://` nuk provohet më, ndaj gabimi në konsolë nuk shfaqet më.
- Përmbajtja ANCOM nuk u modifikua dhe nuk u riverifikua.

### 11 tetor 2026 (v4.3)
- Kërkim global në menu (tasti `/`): seksione, tituj, kode Q, shkurtesa, fjalor, prefikse.
- CSP: `script-src` me hash SHA-256 për tre skriptet, në vend të `'unsafe-inline'`.
- Përmbajtja ANCOM nuk u modifikua dhe nuk u riverifikua.

### 11 tetor 2026 (v4.2)
- Shiriti për celular tani është një pikë referimi `header`; titulli kryesor (h1) ekziston në të gjitha seksionet, dhe titujt në fund të faqes janë h2 (axe: 0 shkelje, të gjitha seksionet të kontrolluara në 1280 dhe 360 px).
- Etiketat e tabelave të rrëshqitshme janë unike (landmark-unique).
- U shtua një CSP e rreptë (`default-src 'none'`).
- Përmbajtja ANCOM (shifrat, sesionet e provimit, Vendimi 245/2017) NUK u riverifikua më 11.10.2026: mbetet e shënuar shprehimisht «verifikuar më 2026-08-05»; kontrollo ancom.ro.

## Të rejat në 5.2.0 (27 tetor 2026): audit i lidhjeve të jashtme

U shtua `tests/links.test.mjs`, një audit statik: çdo lidhje e jashtme hapet vetëm me klikim, në skedë të re me `rel=noopener`; asnjë skript nuk thërret `fetch`/`XMLHttpRequest`/`sendBeacon` drejt http(s); CSP mbetet `default-src 'none'`. Adresat e aplikacioneve motra janë ende **të paverifikuara** nga sandbox-i (rrjeti i bllokuar). Ndarja e të dhënave mes aplikacioneve **nuk** është zbatuar qëllimisht (do të binte ndesh me «pa server, pa llogari»). 6 gjuhët e tjera të README-së morën një përkthim të shkurtër automatik të këtij shënimi.
