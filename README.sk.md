# ETER — Encyklopédia rádioamatéra

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 5.4.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kompletný sprievodca rádioamatérstvom v jedinom súbore HTML: Q-kódy, Morseova abeceda, pásma, šírenie, antény, volacie znaky, licencovanie ANCOM.

**Živá aplikácia:** https://chiuta.github.io/ETER/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

ETER je interaktívna encyklopédia rádioamatérstva (verzia zobrazená v aplikácii: v4.7.2, aktualizovaná 2026-10-19; údaje a predpisy zostávajú tie, ktoré boli overené 2026-08-05), usporiadaná do 19 očíslovaných sekcií §0–§18. Text v aplikácii ju opisuje ako „bez servera, bez cloudu, bez účtu“ a obsah sa načítava z toho istého súboru HTML.

**Jazyky:** sekcie sprievodcu (asi 400 blokov), Q-kódy, skratky, slovník, prefixy volacích znakov a banka otázok s možnosťami a vysvetleniami sú dostupné v 8 jazykoch; vlastné mená, volacie znaky, Q-kódy a skratky ako symboly, vzorce, morseovské symboly, názvy súťaží/diplomov/služieb, adresy URL a texty starých záznamov histórie verzií (v1.0–v4.0, v rumunčine) zostávajú nezmenené. Preklady sú automatické a nekontrolovali ich rodení hovoriaci; sekcia „Staň sa rádioamatérom YO“ (postup ANCOM, triedy, Rozhodnutie 245/2017, lehoty, poplatky), otázky testu o predpisoch, sekcia o mimoriadnych situáciách/verejnoprospešnej službe (ARES/RACES, opakovače, NVIS) a obsah o bezpečnosti (antény/RF, umelá záťaž, maximálny výkon) **potrebujú odbornú alebo právnu kontrolu**.

## Funkcie

Sekcie (ľavé menu, ☰ na mobile): Domov, História, Fonetická abeceda, Q-kódy a skratky, Morseova abeceda, Pásma a spektrum, Prevádzkové režimy, Šírenie, Antény, Zariadenia, Kalkulačky a nástroje, Štruktúra QSO, Volacie znaky, QSL a denník stanice, Súťaže a ocenenia, Mimoriadne situácie a verejný prospech, Staň sa rádioamatérom YO, Test vedomostí, Slovník A–Z.

Nástroje overené v kóde / rozhraní:
- Morseova abeceda: prekladač text ⇄ Morse so zvukovým prehrávaním, poslucháč Morseovej abecedy z mikrofónu (označený ako experimentálny), Kochov tréner (kolá po 25 znakov), tréner vysielania s ručným kľúčom; export/import úrovne.
- Kalkulačky: dĺžky antén, lokátor Maidenhead (s „Použiť moju polohu“), azimut a vzdialenosť (so živým kompasom a AR prekrytím z kamery, obe voliteľné), frekvencia ⇄ vlnová dĺžka, referencia S-metra / dB.
- Výukový simulátor trendov šírenia s vysvetlenými slnečnými indexmi (SFI, K-index).
- Test vedomostí s rozloženým opakovaním; export/import pokroku, identity a záložného balíka; vytvorenie a overenie certifikátu operátora (QR kód).
- Globálne vyhľadávanie v ľavom menu (kláves `/` alebo pole „Hľadať v celom ETER“): nájde sekcie, názvy podsekcií, Q-kódy, skratky, výrazy zo slovníka a prefixy DX, ignoruje diakritiku; Enter otvorí prvý výsledok, šípky sa pohybujú v zozname, Esc vymaže pole. Na mobile `/` otvorí menu.
- Denný / nočný režim, tlač aktuálnej sekcie, celoobrazovkový režim cvičenia, tlačidlá „kopírovať“.
- „Overiť integritu súboru“ (SHA-256) a „Z čoho sa súbor skladá“.
- „Nahlásiť chybu“: otvorí formulár GitHub Issues.

## Novinky v 5.1.0 (27. októbra 2026): rádiový „ekosystém“ a vibračné poznámky k Morseovej abecede

- **Odkazy na súrodenecké aplikácie** (nezávislé, offline, s oddelenými údajmi; nič sa medzi nimi nezdieľa): krátky blok „Rádiový ekosystém bez hraníc“ na domovskej stránke a riadky „pozri tiež“ v §13 (QSL a prevádzkový denník → **QSO**, neoficiálny denník stanice s importom/exportom ADIF 3.1) a §17 (Test vedomostí → **INDICATIV**, neoficiálny tréner na skúšku ANCOM). Odkazy sa otvárajú v novej karte iba po kliknutí; samotná aplikácia stále nevykonáva žiadne sieťové požiadavky. Použité adresy (prevzaté z README samotných aplikácií / z autorovho katalógu, **odtiaľto neoverené**): `https://chiuta.github.io/INDICATIV/` a `https://chiuta.github.io/apps/QSO/`.
- **Morse vibráciou** už existoval (políčko „📳 vibrează“ vedľa „Prehrať zvuk“ v §4: preložený text a kolá Kochovho trénera sa tiež prehrávajú ako vibračné impulzy). Nové v 5.1.0: viditeľná poznámka, že sa objaví len tam, kde prehliadač sprístupňuje Vibration API (zvyčajne Android + Chrome; **nie iPhone/iPad**). Nevyskúšal som na reálnych telefónoch.
- Texty preložené do 8 jazykov (automaticky, nekontrolované rodenými hovoriacimi).

## Nové funkcie (v5.0.0, 26. októbra 2026)

### Simulátor trasy (§7 Šírenie)
- Zadajte dva lokátory Maidenhead (4 alebo 6 znakov), dátum a hodinu UTC: aplikácia vypočíta vzdialenosť, smery krátkej a dlhej cesty, výšku Slnka na oboch koncoch a odhadovaný počet ionosférických odrazov (jeden na 3800 km), potom zobrazí orientačnú tabuľku priaznivosti (0–100) pre 24 hodín × 5 pásiem KV s najlepšou hodinou UTC pre každé pásmo.
- **Zjednodušený model, nie predpoveď**: používa rovnaké učebnicové trendy ako existujúci didaktický simulátor, vážené výškou Slnka v bodoch odrazu. Nevie nič o skutočnom slnečnom toku, K indexe, sporadickej vrstve E ani o skutočnej absorpcii; nekreslí mapu (žiadne offline geografické údaje).
- Sekcia VKV/UKV: rádiový horizont (k=4/3), útlm vo voľnom priestore, polomer prvej Fresnelovej zóny, vydutie Zeme, a tiež terénny profil, ktorý zadáte („km; nadmorská výška“), s verdiktom voľné/hraničné/zablokované a grafom. Ignoruje budovy, vegetáciu, difrakciu a vlnovodné šírenie.

## Nové funkcie (v4.5.0, 14. októbra 2026)

### Poslucháč Morseovej abecedy z mikrofónu, verzia 2 (§4)

Zostáva **experimentálny**, ale teraz:
- **Detekcia tónu** (predvolená, políčko „Detekovať podľa tónu“): sám nájde frekvenciu tónu v pásme 300–1500 Hz (úzky vrchol v spektre, sledovaný počas behu) a meria jeho amplitúdu Goertzelovým filtrom na oknách ~12 ms s krokom ~2,5 ms; ignoruje širokopásmový šum a reč (energia musí byť sústredená v tóne) a používa hysteréziu vzhľadom na úroveň tónu. Pri odškrtnutom políčku sa zachová stará metóda (úroveň RMS voči prahu).
- **Automatická rýchlosť** (políčko „Automatická rýchlosť“): časová jednotka (bodka) sa odhaduje z počutého rytmu, na lokálnych oknách po 13 značkách, s vylúčením odľahlých hodnôt; posuvník WPM zostáva len východiskovým bodom. Dekódovanie kódu sa prepočítava pri každej novej značke, takže chybný začiatok sa sám opraví. Zobrazenie: frekvencia tónu, odhadovaná rýchlosť (WPM) a počet značiek.
- Mikrofón sa vyžaduje **bez** potlačenia šumu, potlačenia ozveny a automatického riadenia zosilnenia (tie kazia čisté tóny); časovanie sa počíta z počtu zvukových vzoriek (ScriptProcessor, záloha: AnalyserNode), nie zo zobrazovacích snímok.
- Nové tlačidlá: „Vymazať text“ a „Kopírovať text“.
- **Skutočné obmedzenia:** hodí sa približne pre 8–25 WPM, čistý a stály tón, tichú miestnosť. Pri 30 WPM a viac alebo pri veľmi nepravidelnom kľúčovaní vznikajú chyby. Prvé značky po spustení môžu chýbať, kým sa tón „zachytáva“ (desiatky ms). Nenahrádza špecializovaný hardvérový/softvérový dekodér; pri veľkom zaťažení CPU môže zachytávanie zvuku strácať vzorky. Testované so syntetickým zvukom (5 rýchlostí/frekvencií, šum, nepravidelný rytmus) cez falošné zvukové zariadenie Chromium, nie so skutočnými signálmi z éteru.

### Skúškový režim (§17 Test vedomostí)

Tlačidlo „Skúškový režim“ spustí **cvičnú** simuláciu: 10, 20 alebo 30 otázok z existujúcej banky (s rešpektovaním filtra kategórií) s **voliteľným časovým limitom** (10, 20 alebo 30 minút; časovač je založený na termíne, takže sa nezastaví, keď je karta na pozadí). Počas testu nezobrazuje správne/nesprávne; môžete sa pohybovať medzi otázkami (šípky ←/→ alebo tlačidlá „Prejsť na otázku“), meniť odpovede (klávesy 1–4) a kedykoľvek skončiť (s potvrdením, ak zostanú nezodpovedané otázky, ktoré sa počítajú ako nesprávne). Na konci: skóre, percento, rozpis podľa kategórií a zoznam chýb s vysvetleniami. Zadané odpovede napájajú existujúce **rozložené opakovanie** (správne/nesprávne). **Prah 75 % zvolila aplikácia pre cvičenie; nie je to oficiálny prah ANCOM** a výsledok nepredpovedá známku na skutočnej skúške (simulátor skúšky nájdete na examenyo.net a v aplikácii INDICATIV).

### Transparentnosť a záloha (fff-kit)

Kliknutie (alebo Enter) na zobrazenú verziu (`v 4.5.0 · 2026-10-14`) otvorí okno „Transparentnosť“: deklarované sieťové hostiteľské servery (0 externých požiadaviek), kľúče lokálneho úložiska s veľkosťami, použité API, veľkosť súboru a SHA-256 (s overovačom pre stiahnutý súbor) a **záloha** údajov aplikácie do súboru `.fff.json` (voliteľne šifrovaná heslom, AES-GCM 256 / PBKDF2; heslo nie je možné obnoviť), import s potvrdením a odstránenie údajov aplikácie. Súprava (`fff-kit`, moduly: core, label, bundle) je zabudovaná v `index.html`, nevykonáva sieťové požiadavky a nemení existujúce údaje; bez nej aplikácia funguje rovnako. ETER sám nezapisuje do `localStorage`; záložný súbor súpravy bude obsahovať iba prípadné kľúče, ktoré súprava alebo budúca verzia vytvorí. Pokrok v teste, úroveň Kochovho trénera a identita sa naďalej ukladajú cez vlastné exporty aplikácie. Texty súpravy sú v 8 jazykoch (ro, en, fr, it, es, pt, hu, de); **preklady fr/it/es/pt/hu/de sú automatické a nekontrolovali ich rodení hovoriaci**. Vlastné rozhranie a obsah aplikácie sú tiež dostupné v 8 jazykoch (pozri poznámku o jazykoch pri začiatku); preklady obsahu sú automatické a nekontrolovali ich rodení hovoriaci.

## Používateľská príručka

1. Otvorte stránku a vyberte sekciu z ľavého menu (na mobile stlačte ☰).
2. Prepínajte medzi ☾ Noc a ☀ Deň z menu.
3. Pre Morseovu abecedu: v §4 napíšte text do prekladača a stlačte „Prehrať zvuk“ („Stop“ ho zastaví); pre trénera stlačte „Spustiť kolo“ a „Skontrolovať“. Úroveň sa uloží cez „Exportovať úroveň“ a obnoví cez „Importovať úroveň“.
4. Pre lokátor: v §10 stlačte „Vypočítať lokátor“ (alebo „Použiť moju polohu“, čo si vyžiada povolenie prehliadača).
5. V §17 absolvujte test; cez „Exportovať pokrok“ / „Importovať pokrok“ zachováte výsledky medzi reláciami.
6. Aj v §17 môžete vytvoriť certifikát operátora a neskôr ho overiť; „Exportovať identitu“ uloží lokálnu identitu do súboru.
7. „Vytlačiť aktuálnu sekciu“ vytlačí zobrazenú sekciu; „Nahlásiť chybu“ otvorí GitHub Issues.

## Súkromie a sieť

- Lokálne: v kóde som nenašiel použitie `localStorage`, `sessionStorage` ani IndexedDB. Pokrok, úroveň a identita sa uchovávajú iba cez export/import súborov.
- Sieť: text v aplikácii uvádza, že sa nič nenačítava z internetu, a v kóde som nenašiel externé skripty ani zdroje. Jediné volania `fetch` smerujú na vlastný súbor (`location.href`), iba keď je stránka poskytovaná cez URL, pre „Overiť integritu súboru“ a „Z čoho sa súbor skladá“.
- Externé odkazy (ANCOM, QRZ, radioamator.ro, hamradio.ro, IARU R1, examenyo.net, GitHub, trom.tf atď.) sa otvoria, iba ak na ne kliknete.
- Funkcie, ktoré žiadajú o povolenia prehliadača, iba na vašu akciu: mikrofón (poslucháč Morseovej abecedy), poloha, kompas/orientácia a kamera (AR prekrytie, skenovanie QR kódu), syntéza reči.
- Stránka má prísnu politiku CSP (`default-src 'none'`; skripty sú povolené iba podľa hashu SHA-256, bez `'unsafe-inline'`; žiadne pripojenia k iným doménam; iba `self`, `data:` a `blob:`).
- Aplikácia obsahuje knižnice s vlastnými licenciami (napr. generátor QR kódu, MIT), zabudované v súbore.

## Lokálne / offline použitie

Stiahnite si `index.html` a otvorte ho v prehliadači. Takmer všetko funguje bez internetu. „Overiť integritu súboru“ a „Z čoho sa súbor skladá“ fungujú, keď je súbor poskytovaný cez URL (napr. GitHub Pages); z `file://` (otvorené z disku) prehliadač nepovoľuje `fetch`, takže aplikácia vás požiada, aby ste vybrali súbor `index.html` z disku, a číta ho iba lokálne (bez siete). Poznámka: overuje sa vybraný súbor, nie nevyhnutne práve otvorená stránka.

## Licencia

MIT — pozri súbor `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Knižnice tretích strán zahrnuté v súbore si zachovávajú vlastné licencie (napr. generátor QR kódu od Kazuhika Arase, MIT).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie v angličtine

ETER je jednosúborová 8-jazyčná encyklopédia rádioamatérstva (19 sekcií: tréneri Morseovej abecedy, Q-kódy, pásma, šírenie, antény, volacie znaky, licencovanie ANCOM, kalkulačky, kvíz s rozloženým opakovaním). Nepoužíva úložisko prehliadača (pokrok sa exportuje/importuje ako súbory) a nenačítava externé zdroje; externé odkazy sa otvárajú iba po kliknutí. Kontrola integrity načíta vlastný súbor, takže funguje iba cez URL.

## Audit

Audit: 2026-10-10 — overené: 0 chýb JS; jediné volania `fetch` smerujú na vlastný súbor (`location.href`); v kóde nie je `localStorage`/`sessionStorage`/IndexedDB, ako uvádza README. Opravený kontrast „tlmených“ farieb (nočná a denná téma). Aplikácia nemá meta CSP. Obsah skúšky ANCOM je výukové zhrnutie, ktoré ako oficiálny zdroj odkazuje na Rozhodnutie ANCOM č. 245/2017; vytvorené certifikáty/mikrokvalifikácie neuznáva ANCOM ani žiadny úrad (uvedené v aplikácii, §17).

## História / Zoznam zmien

### 4.7.6 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu. Dotykové plochy/text opravené v aplikácii.

### 4.7.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteráciami, ochrana proti clickjackingu.

- 4.7.4 — 2026-10-22: Mobil: všetok text zväčšený na minimálne 12 px (bolo 10–11,5 px na viac ako 150 miestach); odkazy v päte a prepínače „starších verzií“ majú väčšiu plochu na ťuknutie.
- 4.7.3 — 2026-10-22: **oprava**: odkaz na autora v päte (TROM — projekt trade-free) je teraz preložený do každého jazyka.
### 2026-10-19 (v4.7.1)
- Všetok dlhý obsah (asi 400 blokov sprievodcu, Q-kódy, skratky, slovník, prefixy, 82 otázok kvízu s vysvetleniami) preložený do en, fr, it, es, pt, de, hu; rozhranie aplikácie už nie je iba v rumunčine. Oprava: dlhé nemecké slová už nepretekajú z nadpisov pri 390 px.

### 19. októbra 2026 (v4.6.0)
- Adresa `#sec=<id>[&from=<slug>]` otvorí sekciu encyklopédie priamo (iné id, `quiz` a `morse` sa ignorujú); odkazy (nová karta) na Abecedy v sekciách „Fonetická abeceda“ a „Morseova abeceda“. Bez zmeny regulačného obsahu.

### 14. októbra 2026 (v4.5.0)
- Poslucháč Morseovej abecedy v2: detekcia tónu (Goertzel), automatická rýchlosť, mikrofón bez spracovania hlasu, tlačidlá Vymazať/Kopírovať; skúškový režim v Teste vedomostí; fff-kit (Transparentnosť + záloha). Regulačný obsah sa nezmenil.

### 12. októbra 2026 (v4.4.1)
- 4.4.1 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii
- Obsah ANCOM nebol upravený ani znovu overený.

### 11. októbra 2026 (v4.4)
- Prefix `YO / YP / YQ / YR` (Rumunsko) bol pridaný do zoznamu prefixov (hľadanie „YO“ dávalo 0 výsledkov); vyhľadávanie prefixu prijíma aj úplný volací znak (napr. `YO3AIC` → `YO`).
- „Overiť integritu súboru“ a „Z čoho sa súbor skladá“ fungujú aj z `file://`: súbor vyberiete z disku a SHA-256 sa počíta lokálne; `fetch` z `file://` sa už nepokúša, takže chyba v konzole sa už nezobrazuje.
- Obsah ANCOM nebol upravený ani znovu overený.

### 11. októbra 2026 (v4.3)
- Globálne vyhľadávanie v menu (kláves `/`): sekcie, názvy, Q-kódy, skratky, slovník, prefixy.
- CSP: `script-src` podľa hashu SHA-256 pre tri skripty namiesto `'unsafe-inline'`.
- Obsah ANCOM nebol upravený ani znovu overený.

### 11. októbra 2026 (v4.2)
- Mobilná lišta je teraz orientačný bod `header`; hlavný nadpis (h1) existuje vo všetkých sekciách a nadpisy v päte sú h2 (axe: 0 porušení, všetky sekcie skontrolované pri 1280 a 360 px).
- Popisky posúvateľných tabuliek sú jedinečné (landmark-unique).
- Pridaná prísna CSP (`default-src 'none'`).
- Obsah ANCOM (údaje, skúškové termíny, Rozhodnutie 245/2017) NEBOL 11.10.2026 znovu overený: zostáva výslovne označený „overené 2026-08-05“; skontrolujte ancom.ro.

## Novinky v 5.2.0 (27. októbra 2026): audit externých odkazov

Pridaný `tests/links.test.mjs`, statický audit: každý externý odkaz sa otvára iba po kliknutí, v novej karte s `rel=noopener`; žiaden skript nevolá `fetch`/`XMLHttpRequest`/`sendBeacon` na http(s); CSP zostáva `default-src 'none'`. Adresy súrodeneckých aplikácií stále **nie sú overené** z izolovaného prostredia (sieť zablokovaná). Zdieľanie údajov medzi aplikáciami zámerne **nie je** implementované (odporovalo by to zásade „bez servera, bez účtu“). Ostatných 6 jazykov README dostalo krátky automatický preklad tejto poznámky.
