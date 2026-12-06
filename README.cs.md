# ETER — Encyklopedie radioamatéra

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 5.4.3 · **Poslední aktualizace:** 22. 11. 2026

**Stav:** stabilní · **Offline:** úplné

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kompletní průvodce radioamatérským provozem v jediném souboru HTML: Q kódy, Morseova abeceda, pásma, šíření, antény, volací znaky, licencování ANCOM.

**Živá aplikace:** https://chiuta.github.io/ETER/

![Snímek obrazovky](screenshot.en.png)

## Co to je

ETER je interaktivní encyklopedie radioamatérského provozu (verze zobrazená v aplikaci: v4.7.2, aktualizováno 19. 10. 2026; údaje a předpisy zůstávají ty, které byly ověřeny 5. 8. 2026), uspořádaná do 19 číslovaných oddílů §0–§18. Text v aplikaci ji popisuje jako „bez serveru, bez cloudu, bez účtu“ a obsah se načítá ze stejného souboru HTML.

**Jazyky:** oddíly průvodce (zhruba 400 bloků), Q kódy, zkratky, glosář, prefixy volacích znaků a banka otázek s možnostmi a vysvětleními jsou dostupné v 8 jazycích; vlastní jména, volací znaky, Q kódy a zkratky jako symboly, vzorce, morseovské znaky, názvy závodů/diplomů/služeb, adresy URL a těla starých záznamů historie verzí (v1.0–v4.0, v rumunštině) zůstávají beze změny. Překlady jsou automatické a rodilými mluvčími neověřené; oddíl „Staňte se radioamatérem YO“ (postup ANCOM, třídy, rozhodnutí 245/2017, lhůty, poplatky), otázky testu z předpisů, oddíl o nouzových situacích a veřejně prospěšné službě (ARES/RACES, převaděče, NVIS) a obsah týkající se bezpečnosti (antény/VF, umělá zátěž, maximální výkon) **vyžadují odbornou nebo právní kontrolu**.

## Funkce

Oddíly (levé menu, ☰ na mobilu): Úvod, Historie, Hláskovací abeceda, Q kódy a zkratky, Morseova abeceda, Pásma a spektrum, Provozní módy, Šíření, Antény, Vybavení, Kalkulátory a nástroje, Struktura spojení (QSO), Volací znaky, QSL a staniční deník, Závody a diplomy, Nouzové situace a veřejně prospěšná činnost, Staňte se radioamatérem YO, Test znalostí, Glosář A–Z.

Nástroje ověřené v kódu / rozhraní:
- Morseova abeceda: překladač text ⇄ Morse s přehráváním zvuku, posluchač Morseovy abecedy z mikrofonu (označen jako experimentální), Kochův trenér (kola po 25 znacích), trenér vysílání s klíčem; export/import úrovně.
- Kalkulátory: délky antén, lokátor Maidenhead (s „Použít moji polohu“), azimut a vzdálenost (s živým kompasem a překryvem AR z kamery, obojí volitelné), frekvence ⇄ vlnová délka, referenční tabulka S-metru / dB.
- Výukový simulátor trendů šíření s vysvětlenými slunečními indexy (SFI, K-index).
- Test znalostí s rozloženým opakováním; export/import postupu, identity a záložního balíčku; generování a ověření certifikátu operátora (QR kód).
- Globální vyhledávání v levém menu (klávesa `/` nebo pole „Hledat v celém ETER“): najde oddíly, názvy pododdílů, Q kódy, zkratky, pojmy z glosáře a prefixy DX, ignoruje diakritiku; Enter otevře první výsledek, šipky procházejí seznamem, Esc vymaže pole. Na mobilu `/` otevře menu.
- Denní / noční režim, tisk aktuálního oddílu, celoobrazovkový režim procvičování, tlačítka „kopírovat“.
- „Ověřit integritu souboru“ (SHA-256) a „Z čeho se soubor skládá“.
- „Nahlásit chybu“: otevře formulář GitHub Issues.

## Novinky ve verzi 5.1.0 (27. října 2026): rádiový „ekosystém“ a poznámky k vibracím v Morseově abecedě

- **Odkazy na sesterské aplikace** (nezávislé, offline, oddělená data; nic se mezi nimi nesdílí): krátký blok „Rádiový ekosystém bez hranic“ na úvodní stránce a řádky „viz také“ v §13 (QSL a staniční deník → **QSO**, neoficiální staniční deník s importem/exportem ADIF 3.1) a §17 (Test znalostí → **INDICATIV**, neoficiální trenér ke zkoušce ANCOM). Odkazy se otevírají v nové záložce pouze po kliknutí; samotná aplikace stále nevytváří žádné síťové požadavky. Použité adresy (převzaté z README ostatních aplikací / z autorova katalogu, **odsud neověřené**): `https://chiuta.github.io/INDICATIV/` a `https://chiuta.github.io/apps/QSO/`.
- **Morse pomocí vibrací** již existoval (zaškrtávátko „📳 vibrează“ vedle „Přehrát zvuk“ v §4: přeložený text a kola Kochova trenéra se přehrávají také jako vibrační impulzy). Novinka ve verzi 5.1.0: viditelná poznámka, že se objeví pouze tam, kde prohlížeč zpřístupňuje Vibration API (obvykle Android + Chrome; **ne iPhone/iPad**). Neotestováno mnou na skutečných telefonech.
- Texty přeloženy do 8 jazyků (automaticky, rodilými mluvčími neověřeno).

## Nové funkce (v5.0.0, 26. října 2026)

### Simulátor trasy (§7 Šíření)
- Zadejte dva lokátory Maidenhead (4 nebo 6 znaků), datum a hodinu UTC: aplikace vypočítá vzdálenost, azimuty krátké a dlouhé cesty, výšku Slunce na obou koncích a odhadovaný počet ionosférických skoků (jeden na 3800 km), poté zobrazí orientační tabulku příznivosti (0–100) pro 24 hodin × 5 pásem KV s nejlepší hodinou UTC pro každé pásmo.
- **Zjednodušený model, nikoli předpověď**: používá stejné učebnicové trendy jako stávající didaktický simulátor, vážené výškou Slunce v bodech odrazu. Neví nic o skutečném slunečním toku, indexu K, sporadické vrstvě E ani o skutečné absorpci; nekreslí mapu (žádná offline zeměpisná data).
- Oddíl VHF/UHF: radiový horizont (k=4/3), ztráta volným prostorem, poloměr první Fresnelovy zóny, vyboulení Země a terénní profil, který zadáte („km; nadmořská výška“), s verdiktem volné/hraniční/zablokované a grafem. Ignoruje budovy, vegetaci, difrakci a ducting.

## Nové funkce (v4.5.0, 14. října 2026)

### Posluchač Morseovy abecedy z mikrofonu, verze 2 (§4)

Zůstává **experimentální**, ale nyní:
- **Detekce tónu** (výchozí, zaškrtávátko „Detekovat podle tónu“): sama najde frekvenci tónu v pásmu 300–1500 Hz (úzký vrchol ve spektru, sledovaný v průběhu) a měří jeho amplitudu Goertzelovým filtrem na oknech ~12 ms s krokem ~2,5 ms; ignoruje širokopásmový šum a řeč (energie musí být soustředěna v tónu) a používá hysterezi vztaženou k úrovni tónu. Při odškrtnutém políčku se zachovává stará metoda (úroveň RMS vůči prahu).
- **Automatická rychlost** (zaškrtávátko „Automatická rychlost“): časová jednotka (tečka) se odhaduje ze slyšeného rytmu na lokálních oknech o 13 značkách s vyloučením odlehlých hodnot; posuvník WPM zůstává pouze výchozím bodem. Dekódování kódu se přepočítává při každé nové značce, takže chybný začátek se sám opraví. Zobrazení: frekvence tónu, odhadovaná rychlost (WPM) a počet značek.
- Mikrofon se vyžaduje **bez** potlačení šumu, potlačení ozvěny a automatického řízení zisku (ty čisté tóny kazí); časování se počítá z počtu zvukových vzorků (ScriptProcessor, záložně: AnalyserNode), nikoli ze snímků zobrazení.
- Nová tlačítka: „Vymazat text“ a „Kopírovat text“.
- **Skutečná omezení:** hodí se zhruba pro 8–25 WPM, čistý a stálý tón, tichou místnost. Při 30 WPM a výše nebo při velmi nepravidelném klíčování dochází k chybám. První značky po spuštění mohou chybět, dokud se tón „zachytí“ (desítky ms). Nenahrazuje specializovaný hardwarový/softwarový dekodér; při velkém zatížení CPU může zachytávání zvuku vynechávat vzorky. Testováno syntetickým zvukem (5 rychlostí/frekvencí, šum, nepravidelný rytmus) přes falešné zvukové zařízení Chromia, nikoli se skutečnými signály z éteru.

### Režim zkoušky (§17 Test znalostí)

Tlačítko „Režim zkoušky“ spustí **cvičnou** simulaci: 10, 20 nebo 30 otázek ze stávající banky (s ohledem na filtr kategorií), s **volitelným časovým limitem** (10, 20 nebo 30 minut; časovač je založen na termínu, takže se nezastaví, když je záložka na pozadí). Během testu nezobrazuje správně/špatně; můžete se pohybovat mezi otázkami (šipky ←/→ nebo tlačítka „Přejít na otázku“), měnit odpovědi (klávesy 1–4) a kdykoli skončit (s potvrzením, pokud zbývají nezodpovězené otázky, které se počítají jako chybné). Na konci: skóre, procento, rozdělení podle kategorií a seznam chyb s vysvětlením. Zadané odpovědi se promítají do stávajícího **rozloženého opakování** (správně/špatně). **Práh 75 % volí aplikace pro cvičení; není to oficiální práh ANCOM** a výsledek nepředpovídá známku u skutečné zkoušky (simulátor zkoušky viz examenyo.net a aplikace INDICATIV).

### Transparentnost a záloha (fff-kit)

Kliknutí (nebo Enter) na zobrazenou verzi (`v 4.5.0 · 2026-10-14`) otevře okno „Transparentnost“: deklarované síťové hostitele (0 externích požadavků), klíče místního úložiště s velikostmi, použitá API, velikost souboru a SHA-256 (s ověřovačem pro stažený soubor) a **zálohu** dat aplikace do souboru `.fff.json` (volitelně šifrovanou heslem, AES-GCM 256 / PBKDF2; heslo nelze obnovit), import s potvrzením a smazání dat aplikace. Sada (`fff-kit`, moduly: core, label, bundle) je vložena v `index.html`, nevytváří žádné síťové požadavky a nemění existující data; bez ní aplikace funguje stejně. ETER sám nezapisuje do `localStorage`; záložní soubor sady bude obsahovat pouze případné klíče, které sada nebo budoucí verze mohou vytvořit. Postup v testu, úroveň Kochova trenéra a identita se nadále ukládají prostřednictvím vlastních exportů aplikace. Texty sady jsou v 8 jazycích (ro, en, fr, it, es, pt, hu, de); **překlady fr/it/es/pt/hu/de jsou automatické a rodilými mluvčími neověřené**. Vlastní rozhraní a obsah aplikace jsou rovněž dostupné v 8 jazycích (viz poznámka o jazycích u začátku); překlady obsahu jsou automatické a rodilými mluvčími neověřené.

## Uživatelská příručka

1. Otevřete stránku a vyberte oddíl z levého menu (na mobilu stiskněte ☰).
2. Z menu přepínejte mezi ☾ Noc a ☀ Den.
3. Pro Morseovu abecedu: v §4 napište text do překladače a stiskněte „Přehrát zvuk“ („Stop“ jej zastaví); pro trenér stiskněte „Zahájit kolo“ a „Zkontrolovat“. Úroveň se uloží tlačítkem „Exportovat úroveň“ a obnoví tlačítkem „Importovat úroveň“.
4. Pro lokátor: v §10 stiskněte „Vypočítat lokátor“ (nebo „Použít moji polohu“, což si vyžádá oprávnění prohlížeče).
5. V §17 absolvujte test; pomocí „Exportovat postup“ / „Importovat postup“ si uchováte výsledky mezi relacemi.
6. Také v §17 můžete vygenerovat certifikát operátora a později jej ověřit; „Exportovat identitu“ uloží místní identitu do souboru.
7. „Vytisknout aktuální oddíl“ vytiskne zobrazený oddíl; „Nahlásit chybu“ otevře GitHub Issues.

## Soukromí a síť

- Místně: v kódu jsem nenašel žádné použití `localStorage`, `sessionStorage` ani IndexedDB. Postup, úroveň a identita se uchovávají pouze exportem/importem souborů.
- Síť: text v aplikaci uvádí, že se z internetu nenačítá nic, a v kódu jsem nenašel žádné externí skripty ani zdroje. Jediná volání `fetch` míří na vlastní soubor (`location.href`), a to pouze tehdy, když je stránka servírována přes URL, pro „Ověřit integritu souboru“ a „Z čeho se soubor skládá“.
- Externí odkazy (ANCOM, QRZ, radioamator.ro, hamradio.ro, IARU R1, examenyo.net, GitHub, trom.tf atd.) se otevřou, jen když na ně kliknete.
- Funkce, které žádají o oprávnění prohlížeče, pouze na vaši akci: mikrofon (posluchač Morseovy abecedy), poloha, kompas/orientace a kamera (překryv AR, skenování QR kódů), syntéza řeči.
- Stránka má přísnou politiku CSP (`default-src 'none'`; skripty jsou povoleny pouze podle hashe SHA-256, bez `'unsafe-inline'`; žádná spojení na jiné domény; pouze `self`, `data:` a `blob:`).
- Aplikace zahrnuje knihovny s vlastními licencemi (např. generátor QR kódů, MIT), vložené do souboru.

## Lokální / offline použití

Stáhněte `index.html` a otevřete jej v prohlížeči. Téměř vše funguje bez internetu. „Ověřit integritu souboru“ a „Z čeho se soubor skládá“ fungují, když je soubor servírován přes URL (např. GitHub Pages); z `file://` (otevřeno z disku) prohlížeč `fetch` nepovoluje, proto vás aplikace požádá o výběr souboru `index.html` z disku a čte jej pouze lokálně (bez sítě). Poznámka: ověřuje se vybraný soubor, nikoli nutně aktuálně otevřená stránka.

## Licence

MIT — viz soubor `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Knihovny třetích stran zahrnuté v souboru si zachovávají vlastní licence (např. generátor QR kódů od Kazuhika Arase, MIT).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí v angličtině

ETER je 8jazyčná encyklopedie radioamatérského provozu v jediném souboru (19 oddílů: trenéři Morseovy abecedy, Q kódy, pásma, šíření, antény, volací znaky, licencování ANCOM, kalkulátory, kvíz s rozloženým opakováním). Nepoužívá úložiště prohlížeče (postup se exportuje/importuje jako soubory) a nenačítá žádné externí zdroje; externí odkazy se otevírají pouze po kliknutí. Kontrola integrity stahuje vlastní soubor, takže funguje pouze přes URL.

## Audit

Audit: 10. 10. 2026 — ověřeno: 0 chyb JS; jediná volání `fetch` míří na vlastní soubor (`location.href`); v kódu není `localStorage`/`sessionStorage`/IndexedDB, jak uvádí README. Opraven kontrast „tlumených“ barev (noční a denní motiv). Aplikace nemá meta CSP. Obsah zkoušky ANCOM je výukové shrnutí, které jako oficiální zdroj odkazuje na rozhodnutí ANCOM č. 245/2017; generované certifikáty/mikrokvalifikace nejsou uznávány ANCOM ani žádným úřadem (uvedeno v aplikaci, §17).

## Historie / Seznam změn

### 4.7.6 — 22. 10. 2026

fff-kit 1.1.4: dotykové plochy a minimální velikost textu. Dotykové plochy/text opraveny v aplikaci.

### 4.7.5 — 22. 10. 2026

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

- 4.7.4 — 22. 10. 2026: Mobil: veškerý text zvětšen alespoň na 12 px (bylo 10–11,5 px na více než 150 místech); odkazy v patičce a přepínače „starších verzí“ mají větší plochu pro klepnutí.
- 4.7.3 — 22. 10. 2026: **oprava**: odkaz na autora v patičce (TROM — projekt bez obchodu) je nyní přeložen ve všech jazycích.
### 19. 10. 2026 (v4.7.1)
- Veškerý dlouhý obsah (zhruba 400 bloků průvodce, Q kódy, zkratky, glosář, prefixy, 82 otázek kvízu s vysvětlením) přeložen do en, fr, it, es, pt, de, hu; rozhraní aplikace již není jen rumunské. Oprava: dlouhá německá slova již nepřetékají nadpisy při 390 px.

### 19. října 2026 (v4.6.0)
- Adresa `#sec=<id>[&from=<slug>]` otevře přímo oddíl encyklopedie (jiné id, `quiz` a `morse` se ignorují); odkazy (nová záložka) na Abecedy v oddílech „Hláskovací abeceda“ a „Morseova abeceda“. Žádná změna regulačního obsahu.

### 14. října 2026 (v4.5.0)
- Posluchač Morseovy abecedy v2: detekce tónu (Goertzel), automatická rychlost, mikrofon bez zpracování hlasu, tlačítka Vymazat/Kopírovat; režim zkoušky v Testu znalostí; fff-kit (Transparentnost + záloha). Regulační obsah se nezměnil.

### 12. října 2026 (v4.4.1)
- 4.4.1 — 12. 10. 2026: verze a datum poslední aktualizace se zobrazují v aplikaci
- Obsah ANCOM nebyl ani upraven, ani znovu ověřen.

### 11. října 2026 (v4.4)
- Prefix `YO / YP / YQ / YR` (Rumunsko) byl přidán do seznamu prefixů (hledání „YO“ dávalo 0 výsledků); vyhledávání prefixů přijímá také úplný volací znak (např. `YO3AIC` → `YO`).
- „Ověřit integritu souboru“ a „Z čeho se soubor skládá“ fungují i z `file://`: soubor vyberete z disku a SHA-256 se počítá lokálně; `fetch` z `file://` se již nezkouší, takže chyba v konzoli se již neobjevuje.
- Obsah ANCOM nebyl ani upraven, ani znovu ověřen.

### 11. října 2026 (v4.3)
- Globální vyhledávání v menu (klávesa `/`): oddíly, názvy, Q kódy, zkratky, glosář, prefixy.
- CSP: `script-src` podle hashe SHA-256 pro tři skripty místo `'unsafe-inline'`.
- Obsah ANCOM nebyl ani upraven, ani znovu ověřen.

### 11. října 2026 (v4.2)
- Mobilní lišta je nyní orientačním bodem `header`; hlavní nadpis (h1) existuje ve všech oddílech a nadpisy v patičce jsou h2 (axe: 0 porušení, všechny oddíly zkontrolovány při 1280 a 360 px).
- Popisky posuvných tabulek jsou jedinečné (landmark-unique).
- Přidáno přísné CSP (`default-src 'none'`).
- Obsah ANCOM (údaje, zkouškové termíny, rozhodnutí 245/2017) NEBYL dne 11. 10. 2026 znovu ověřen: zůstává výslovně označen „ověřeno 5. 8. 2026“; zkontrolujte ancom.ro.

## Novinky ve verzi 5.2.0 (27. října 2026): audit externích odkazů

Přidán `tests/links.test.mjs`, statický audit: každý externí odkaz se otevírá pouze po kliknutí, v nové záložce s `rel=noopener`; žádný skript nevolá `fetch`/`XMLHttpRequest`/`sendBeacon` na http(s); CSP zůstává `default-src 'none'`. Adresy sesterských aplikací zůstávají z karantény (sandboxu) **neověřené** (síť blokována). Sdílení dat mezi aplikacemi se záměrně **neimplementuje** (odporovalo by „bez serveru, bez účtu“). Dalších 6 jazyků README dostalo krátký automatický překlad této poznámky.
