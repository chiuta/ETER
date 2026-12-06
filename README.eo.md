# ETER — La Enciklopedio de la Radioamatoro

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 5.4.3 · **Laste ĝisdatigita:** 22 novembro 2026

**Stato:** stabila · **Senrete (offline):** kompleta

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kompleta gvidilo pri radioamatoreco en unu sola HTML-dosiero: Q-kodoj, Morso, bandoj, propagado, antenoj, alvokosignoj, licencado de ANCOM.

**Retaplikaĵo:** https://chiuta.github.io/ETER/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

ETER estas interaga enciklopedio de radioamatoreco (la versio montrata en la aplikaĵo: v4.7.2, ĝisdatigita je 2026-10-19; la ciferoj kaj regularoj restas tiuj kontrolitaj je 2026-08-05), organizita en 19 numeritaj sekcioj §0–§18. La teksto en la aplikaĵo priskribas ĝin kiel „sen servilo, sen nubo, sen konto“, kaj la enhavo estas ŝargata el la sama HTML-dosiero.

**Lingvoj:** la sekcioj de la gvidilo (ĉirkaŭ 400 blokoj), la Q-kodoj, la mallongigoj, la vortaro, la prefiksoj de alvokosignoj kaj la demandobanko kun opcioj kaj klarigoj disponeblas en 8 lingvoj; la propraj nomoj, alvokosignoj, Q-kodoj kaj mallongigoj kiel simboloj, formuloj, Morsaj simboloj, nomoj de konkursoj/diplomoj/servoj, URL-oj kaj la tekstoj de la malnovaj enskriboj de la versia historio (v1.0–v4.0, en la rumana) restas senŝanĝaj. La tradukoj estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj; la sekcio „Fariĝu YO-radioamatoro“ (procedo de ANCOM, klasoj, Decido 245/2017, limdatoj, kotizoj), la demandoj de la regularo-kvizo, la sekcio pri krizoj/publika servo (ARES/RACES, relajsoj, NVIS) kaj la sekureca enhavo (antenoj/RF, falsa ŝarĝo, maksimuma povo) **bezonas kontrolon far fakulo aŭ juristo**.

## Funkcioj

Sekcioj (maldekstra menuo, ☰ en poŝtelefono): Hejmo, Historio, Fonetika alfabeto, Q-kodoj kaj mallongigoj, Morsa kodo, Bandoj kaj spektro, Funkciaj reĝimoj, Propagado, Antenoj, Ekipaĵo, Kalkuliloj kaj iloj, Strukturo de QSO, Alvokosignoj, QSL kaj stacia taglibro, Konkursoj kaj premioj, Krizoj kaj publika utilo, Fariĝu YO-radioamatoro, Scio-testo, Vortaro A–Z.

Iloj kontrolitaj en la kodo / interfaco:
- Morsa kodo: tradukilo teksto ⇄ Morso kun aŭda reproduktado, Morsa aŭskultilo el la mikrofono (markita eksperimenta), Koch-trejnilo (rondoj de 25 signoj), sendotrejnilo per rekta ŝlosilo; eksporto/importo de la nivelo.
- Kalkuliloj: longoj de antenoj, Maidenhead-lokalizilo (kun „Uzi mian lokon“), azimuto kaj distanco (kun viva kompaso kaj AR-surmeto per kamerao, ambaŭ laŭvolaj), frekvenco ⇄ ondolongo, S-metro / dB-referenco.
- Eduka simulilo de propagadaj tendencoj, kun klarigitaj sunaj indeksoj (SFI, K-indekso).
- Scio-testo kun interspaca ripetado; eksporto/importo de progreso, de identeco kaj de savkopia pakaĵo; generado kaj kontrolo de operatora atestilo (QR-kodo).
- Tutmonda serĉo en la maldekstra menuo (la klavo `/`, aŭ la kampo „Serĉi en la tuta ETER“): trovas sekciojn, titolojn de subsekcioj, Q-kodojn, mallongigojn, vortarajn terminojn kaj DX-prefiksojn, ignoras diakritojn; Enter malfermas la unuan rezulton, la sagoklavoj navigas la liston, Esc malplenigas la kampon. En poŝtelefono `/` malfermas la menuon.
- Taga / nokta reĝimo, presado de la aktuala sekcio, plenekrana ekzercreĝimo, butonoj „kopii“.
- „Kontroli la integrecon de la dosiero“ (SHA-256) kaj „El kio konsistas la dosiero“.
- „Raporti eraron“: malfermas la formularon de GitHub Issues.

## Novaĵoj en 5.1.0 (27 oktobro 2026): radia „ekosistemo“ kaj notoj pri Morsa vibrado

- **Ligiloj al la fratinaj aplikaĵoj** (sendependaj, senretaj, kun apartaj datumoj; nenio estas komuna inter ili): mallonga bloko „La senlima radia ekosistemo“ en la Hejma paĝo, plus linioj „vidu ankaŭ“ en §13 (QSL kaj trafika taglibro → **QSO**, neoficiala stacia taglibro kun ADIF 3.1 importo/eksporto) kaj en §17 (Scio-testo → **INDICATIV**, neoficiala trejnilo por la ekzameno de ANCOM). La ligiloj malfermiĝas en nova langeto nur per alklako; la aplikaĵo mem ankoraŭ faras neniun retan peton. Uzitaj adresoj (prenitaj el la propraj README de la aliaj aplikaĵoj / el la katalogo de la aŭtoro, **ne kontrolitaj de ĉi tie**): `https://chiuta.github.io/INDICATIV/` kaj `https://chiuta.github.io/apps/QSO/`.
- **Morso per vibrado** jam ekzistis (marku „📳 vibrează“ apud „Ludi sonon“ en §4: la tradukita teksto kaj la rondoj de la Koch-trejnilo estas ankaŭ ludataj kiel vibraj pulsoj). Nova en 5.1.0: videbla noto, ke ĝi aperas nur kie la foliumilo proponas la Vibration API (kutime Android + Chrome; **ne iPhone/iPad**). Ne provita de mi per realaj telefonoj.
- Tekstoj tradukitaj en la 8 lingvojn (aŭtomate, ne kontrolitaj de denaskaj parolantoj).

## Novaj funkcioj (v5.0.0, 26 oktobro 2026)

### Simulilo de vojo (§7 Propagado)
- Enigu du Maidenhead-lokalizilojn (4 aŭ 6 signoj), la daton kaj la UTC-horon: la aplikaĵo kalkulas la distancon, la azimutojn de la mallonga kaj longa vojo, la altecon de la Suno ĉe ambaŭ finoj kaj la taksatan nombron de ionosferaj saltoj (unu po 3800 km), poste montras indikan tabelon de favoreco (0–100) por 24 horoj × 5 HF-bandoj, kun la plej bona UTC-horo por ĉiu bando.
- **Simpligita modelo, ne prognozo**: ĝi uzas la samajn lernolibrajn tendencojn kiel la ekzistanta didaktika simulilo, pezitajn laŭ la alteco de la Suno ĉe la reflektaj punktoj. Ĝi nenion scias pri reala suna fluo, K-indekso, sporada E aŭ reala sorbado; ĝi ne desegnas mapon (ne ekzistas senretaj geografiaj datumoj).
- Sekcio VHF/UHF: radiohorizonto (k=4/3), perdo en libera spaco, radiuso de la unua Fresnel-zono, terŝveliĝo, plus terenprofilo enigita de vi („km; altitudo“) kun verdikto libera/marĝena/blokita kaj diagramo. Ĝi ignoras konstruaĵojn, vegetaĵaron, difrakton kaj kanaligon (ducting).

## Novaj funkcioj (v4.5.0, 14 oktobro 2026)

### Morsa aŭskultilo el la mikrofono, versio 2 (§4)

Ĝi restas **eksperimenta**, sed nun:
- **Tonodetekto** (defaŭlte, la skatolo „Detekti laŭ tono“): ĝi mem trovas la tonfrekvencon en la bando 300–1500 Hz (mallarĝa pinto en la spektro, sekvata dum la funkciado) kaj mezuras ĝian amplitudon per Goertzel-filtrilo sur fenestroj de ~12 ms, kun paŝo de ~2,5 ms; ĝi ignoras larĝbandan bruon kaj parolon (la energio devas esti densigita en la tono) kaj uzas histerezon rilate al la tonnivelo. Kun malmarkita skatolo oni konservas la malnovan metodon (RMS-nivelo kontraŭ sojlo).
- **Aŭtomata rapido** (la skatolo „Aŭtomata rapido“): la tempounuo (dit) estas taksata el la aŭdita ritmo, sur lokaj fenestroj de 13 markoj, kun ekskludo de ekstremaj valoroj; la WPM-ŝovilo restas nur ekirpunkto. La malkodado de la kodo estas refarata ĉe ĉiu nova marko, tiel ke malĝusta komenco mem korektiĝas. Montrado: tonfrekvenco, taksata rapido (WPM) kaj nombro de markoj.
- La mikrofono estas petata **sen** brudsupreso, eĥoforigo kaj aŭtomata fortigokontrolo (tiuj difektas puran tonon); la tempoj estas kalkulataj laŭ la nombro de aŭdaj specimenoj (ScriptProcessor, rezerve: AnalyserNode), ne laŭ montraj kadroj.
- Novaj butonoj: „Forviŝi tekston“ kaj „Kopii tekston“.
- **Realaj limoj:** ĝi taŭgas por proksimume 8–25 WPM, pura kaj stabila tono, trankvila ĉambro. Je 30 WPM kaj pli, aŭ kun tre malregula klavumado, aperas eraroj. La unuaj markoj post la starto povas manki dum la tono estas „kaptata“ (dekoj da ms). Ĝi ne anstataŭas dediĉitan aparatan/programan malkodilon; sub granda CPU-ŝarĝo la aŭda kaptado povas perdi specimenojn. Provita per sinteza sono (5 rapidoj/frekvencoj, bruo, malregula ritmo) tra la falsa aŭda aparato de Chromium, ne per realaj signaloj en la eteron.

### Ekzamena reĝimo (§17 Scio-testo)

La butono „Ekzamena reĝimo“ komencas **ekzerc**-simuladon: 10, 20 aŭ 30 demandoj el la ekzistanta banko (respektante la kategorian filtrilon), kun **laŭvola tempolimo** (10, 20 aŭ 30 minutoj; la tempomezurilo baziĝas sur limhoro, do ĝi ne frostiĝas kiam la langeto estas fone). Ĝi ne montras ĝuste/malĝuste survoje; vi povas navigi inter demandoj (sagoj ←/→ aŭ butonoj „Salti al demando“), ŝanĝi viajn respondojn (klavoj 1–4) kaj fini iam ajn (kun konfirmo se restas neresponditaj demandoj, kiuj estas kalkulataj kiel malĝustaj). Fine: poentaro, procento, disigo laŭ kategorioj kaj listo de eraroj kun klarigoj. La donitaj respondoj nutras la ekzistantan **interspacan ripetadon** (ĝuste/malĝuste). **La sojlo de 75% estas elektita de la aplikaĵo por ekzercado; ĝi ne estas la oficiala sojlo de ANCOM** kaj la rezulto ne antaŭdiras la noton en la reala ekzameno (pri ekzamena simulilo vidu examenyo.net kaj la aplikaĵon INDICATIV).

### Travidebleco kaj savkopio (fff-kit)

Alklako (aŭ Enter) sur la montrata versio (`v 4.5.0 · 2026-10-14`) malfermas la fenestron „Travidebleco“: la deklaritaj retaj gastigantoj (0 eksteraj petoj), la ŝlosiloj de loka konservado kun grandoj, la uzitaj API-oj, la grando de la dosiero kaj SHA-256 (kun kontrolilo por elŝutita dosiero) kaj la **savkopio** de la datumoj de la aplikaĵo en dosieron `.fff.json` (laŭvole ĉifrita per pasvorto, AES-GCM 256 / PBKDF2; la pasvorto ne estas rehavebla), importo kun konfirmo kaj forigo de la datumoj de la aplikaĵo. La ilaro (`fff-kit`, moduloj: core, label, bundle) estas enkorpigita en `index.html`, faras neniun retan peton kaj ne ŝanĝas ekzistantajn datumojn; sen ĝi la aplikaĵo funkcias same. ETER mem ne skribas al `localStorage`; la savkopia dosiero de la ilaro enhavos nur eventualajn ŝlosilojn, kiujn la ilaro aŭ estonta versio povus krei. La progreso de la testo, la Koch-nivelo kaj la identeco daŭre estas konservataj per la propraj eksportoj de la aplikaĵo. La tekstoj de la ilaro estas en 8 lingvoj (ro, en, fr, it, es, pt, hu, de); **la tradukoj fr/it/es/pt/hu/de estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj**. La propra interfaco kaj enhavo de la aplikaĵo disponeblas ankaŭ en la 8 lingvoj (vidu la lingvan noton proksime de la supro); la tradukoj de la enhavo estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj.

## Uzgvidilo

1. Malfermu la paĝon kaj elektu sekcion el la maldekstra menuo (en poŝtelefono premu ☰).
2. Ŝanĝu inter ☾ Nokto kaj ☀ Tago el la menuo.
3. Por Morso: en §4 tajpu tekston en la tradukilo kaj premu „Ludi sonon“ („Halti“ haltigas ĝin); por la trejnilo premu „Komenci rondon“ kaj „Kontroli“. La nivelo estas konservata per „Eksporti nivelon“ kaj restarigata per „Importi nivelon“.
4. Por la lokalizilo: en §10 premu „Kalkuli lokalizilon“ (aŭ „Uzi mian lokon“, kiu petas la permeson de la foliumilo).
5. En §17 faru la teston; per „Eksporti progreson“ / „Importi progreson“ vi konservas rezultojn inter seancoj.
6. Ankaŭ en §17 vi povas generi operatoran atestilon kaj kontroli ĝin poste; „Eksporti identecon“ konservas la lokan identecon en dosiero.
7. „Presi la aktualan sekcion“ presas la montratan sekcion; „Raporti eraron“ malfermas GitHub Issues.

## Privateco kaj reto

- Loke: mi trovis neniun uzon de `localStorage`, `sessionStorage` aŭ IndexedDB en la kodo. Progreso, nivelo kaj identeco estas konservataj nur per dosiera eksporto/importo.
- Reto: la teksto en la aplikaĵo deklaras, ke nenio estas ŝargata el la interreto, kaj en la kodo mi trovis neniujn eksterajn skriptojn aŭ rimedojn. La solaj vokoj de `fetch` estas al ĝia propra dosiero (`location.href`), nur kiam la paĝo estas servata per URL, por „Kontroli la integrecon de la dosiero“ kaj „El kio konsistas la dosiero“.
- Eksteraj ligiloj (ANCOM, QRZ, radioamator.ro, hamradio.ro, IARU R1, examenyo.net, GitHub, trom.tf ktp.) malfermiĝas nur se vi alklakas ilin.
- Funkcioj, kiuj petas permesojn de la foliumilo, nur per via ago: mikrofono (Morsa aŭskultilo), loko, kompaso/orientiĝo kaj kamerao (AR-surmeto, skanado de QR-kodo), voĉsintezo.
- La paĝo havas striktan CSP-politikon (`default-src 'none'`; skriptoj estas permesataj nur per SHA-256-haŝo, sen `'unsafe-inline'`; neniuj konektoj al aliaj domajnoj; nur `self`, `data:` kaj `blob:`).
- La aplikaĵo inkluzivas bibliotekojn kun propraj licencoj (ekz. QR-kodgeneratoro, MIT), enkorpigitajn en la dosiero.

## Loka / senreta uzo

Elŝutu `index.html` kaj malfermu ĝin en foliumilo. Preskaŭ ĉio funkcias sen interreto. „Kontroli la integrecon de la dosiero“ kaj „El kio konsistas la dosiero“ funkcias kiam la dosiero estas servata per URL (ekz. GitHub Pages); el `file://` (malfermita de disko) la foliumilo ne permesas `fetch`, do la aplikaĵo petas, ke vi elektu la dosieron `index.html` de la disko kaj legas ĝin nur loke (sen reto). Noto: la elektita dosiero estas kontrolata, ne nepre la paĝo nun malfermita.

## Licenco

MIT — vidu la dosieron `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). La eksteraj bibliotekoj inkluzivitaj en la dosiero konservas siajn proprajn licencojn (ekz. la QR-kodgeneratoro de Kazuhiko Arase, MIT).

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Angla resumo

ETER estas unudosiera 8-lingva enciklopedio de radioamatoreco (19 sekcioj: Morsaj trejniloj, Q-kodoj, bandoj, propagado, antenoj, alvokosignoj, licencado de ANCOM, kalkuliloj, kvizo kun interspaca ripetado). Ĝi uzas neniun konservadon de la foliumilo (progreso estas eksportata/importata kiel dosieroj) kaj ŝargas neniujn eksterajn rimedojn; eksteraj ligiloj malfermiĝas nur per alklako. La integreca kontrolo prenas sian propran dosieron, do ĝi funkcias nur per URL.

## Revizio

Revizio: 2026-10-10 — kontrolite: 0 JS-eraroj; la solaj vokoj de `fetch` estas al ĝia propra dosiero (`location.href`); en la kodo ne ekzistas `localStorage`/`sessionStorage`/IndexedDB, kiel la README deklaras. Korektita la kontrasto de la „mallaŭtaj“ koloroj (noktaj kaj tagaj temoj). La aplikaĵo ne havas CSP-meta. La enhavo de la ANCOM-ekzameno estas eduka resumo, kiu referencas la Decidon n-ro 245/2017 de ANCOM kiel oficialan fonton; la generitaj atestiloj/mikrokreditaĵoj ne estas rekonataj de ANCOM nek de iu ajn aŭtoritato (deklarite en la aplikaĵo, §17).

## Historio / Ŝanĝolisto

### 4.7.6 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grando. Tuŝcelaj areoj/tekstoj korektitaj en la aplikaĵo.

### 4.7.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

- 4.7.4 — 2026-10-22: Poŝtelefono: la tuta teksto altigita al almenaŭ 12 px (estis 10-11,5 px en pli ol 150 lokoj); la piedaj ligiloj kaj la ŝaltiloj de „pli malnovaj versioj“ havas pli grandan tuŝareon.
- 4.7.3 — 2026-10-22: **korekto**: la ligilo de la aŭtoro en la piedo (TROM — trade-free projekto) nun estas tradukita en ĉiu lingvo.
### 2026-10-19 (v4.7.1)
- La tuta longa enhavo (ĉirkaŭ 400 gvidilaj blokoj, Q-kodoj, mallongigoj, vortaro, prefiksoj, la 82 kvizdemandoj kun klarigoj) tradukita en en, fr, it, es, pt, de, hu; la interfaco de la aplikaĵo ne plu estas nur rumana. Korekto: longaj germanaj vortoj ne plu superfluas la titolojn je 390 px.

### 19 oktobro 2026 (v4.6.0)
- La adreso `#sec=<id>[&from=<slug>]` rekte malfermas sekcion de la enciklopedio (alia id, `quiz` kaj `morse` estas ignorataj); ligiloj (nova langeto) al Alfabetoj en la sekcioj „Fonetika alfabeto“ kaj „Morsa kodo“. Neniu ŝanĝo en la reguliga enhavo.

### 14 oktobro 2026 (v4.5.0)
- Morsa aŭskultilo v2: tondetekto (Goertzel), aŭtomata rapido, mikrofono sen voĉprilaboro, butonoj Forviŝi/Kopii; ekzamena reĝimo en la Scio-testo; fff-kit (Travidebleco + savkopio). La reguliga enhavo ne ŝanĝiĝis.

### 12 oktobro 2026 (v4.4.1)
- 4.4.1 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo
- La enhavo de ANCOM ne estis modifita nek re-kontrolita.

### 11 oktobro 2026 (v4.4)
- La prefikso `YO / YP / YQ / YR` (Rumanio) estis aldonita al la prefiksa listo (la serĉo de „YO“ donis 0 rezultojn); la prefiksa serĉo akceptas ankaŭ plenan alvokosignon (ekz. `YO3AIC` → `YO`).
- „Kontroli la integrecon de la dosiero“ kaj „El kio konsistas la dosiero“ funkcias ankaŭ el `file://`: vi elektas la dosieron de la disko, kaj SHA-256 estas kalkulata loke; `fetch` el `file://` ne plu estas provata, do la konsola eraro ne plu aperas.
- La enhavo de ANCOM ne estis modifita nek re-kontrolita.

### 11 oktobro 2026 (v4.3)
- Tutmonda serĉo en la menuo (la klavo `/`): sekcioj, titoloj, Q-kodoj, mallongigoj, vortaro, prefiksoj.
- CSP: `script-src` per SHA-256-haŝo por la tri skriptoj, anstataŭ `'unsafe-inline'`.
- La enhavo de ANCOM ne estis modifita nek re-kontrolita.

### 11 oktobro 2026 (v4.2)
- La poŝtelefona breto nun estas orientpunkto `header`; la ĉefa titolo (h1) ekzistas en ĉiuj sekcioj, kaj la titoloj en la piedo estas h2 (axe: 0 malobservoj, ĉiuj sekcioj kontrolitaj je 1280 kaj 360 px).
- La etikedoj de rulumeblaj tabeloj estas unikaj (landmark-unique).
- Aldonita strikta CSP (`default-src 'none'`).
- La enhavo de ANCOM (ciferoj, ekzamenaj sesioj, Decido 245/2017) NE estis re-kontrolita je 11.10.2026: ĝi restas eksplicite markita „kontrolite je 2026-08-05“; kontrolu ancom.ro.

## Novaĵoj en 5.2.0 (27 oktobro 2026): revizio de eksteraj ligiloj

Aldonita `tests/links.test.mjs`, statika revizio: ĉiu ekstera ligilo malfermiĝas nur per alklako, en nova langeto kun `rel=noopener`; neniu skripto vokas `fetch`/`XMLHttpRequest`/`sendBeacon` al http(s); la CSP restas `default-src 'none'`. La adresoj de la fratinaj aplikaĵoj ankoraŭ **ne estas kontrolitaj** el la sandbox (reto blokita). Datumdivido inter aplikaĵoj estas intence **ne** realigita (ĝi kontraŭdirus „sen servilo, sen konto“). La aliaj 6 README-lingvoj ricevis mallongan aŭtomatan tradukon de ĉi tiu noto.
