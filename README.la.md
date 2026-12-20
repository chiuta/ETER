# ETER — Encyclopaedia Radioamatoris

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 5.4.3 · **Ultimo renovatum:** die 22 Novembris 2026

**Status:** stabilis · **Sine nexu (offline):** plenus

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Plenum manuale de radioamatorio in uno tantum fasciculo HTML: codices Q, Morse, vittae, propagatio, antennae, notae vocationis, licentiatio ANCOM.

**Applicatio in rete:** https://chiuta.github.io/ETER/

![Captura velaminis](screenshot.en.png)

## Quid sit

ETER est encyclopaedia interactiva radioamatoris (versio in applicatione ostensa: v4.7.2, renovata die 2026-10-19; numeri et regulae eaedem manent quae die 2026-08-05 probatae sunt), in 19 sectiones numeratas §0–§18 ordinata. Textus in applicatione eam describit ut «sine servo, sine nube, sine ratione», et contentum ex eodem fasciculo HTML onerat.

**Linguae:** sectiones manualis (circiter 400 frusta), codices Q, abbreviationes, glossarium, praefixa notarum vocationis et copia quaestionum cum optionibus et explicationibus in 8 linguis praesto sunt; nomina propria, notae vocationis, codices Q et abbreviationes ut symbola, formulae, symbola Morse, nomina certaminum/diplomatum/ministeriorum, URL, et corpora inscriptionum veterum historiae versionum (v1.0–v4.0, Romanice) immutata manent. Translationes automaticae sunt nec a loquentibus nativis probatae; sectio «Fac ut radioamator YO fias» (procedura ANCOM, classes, Decisio 245/2017, termini, vectigalia), quaestiones quiz de regulis, sectio de casibus necessitatis/servitio publico (ARES/RACES, repetitores, NVIS) et contentum de securitate (antennae/RF, onus fictum, potentia maxima) **recognitionem ab perito vel iurisperito requirunt**.

## Facultates

Sectiones (index sinister, ☰ in telephono mobili): Initium, Historia, Alphabetum phoneticum, Codices Q et abbreviationes, Codex Morse, Vittae et spectrum, Modi operandi, Propagatio, Antennae, Apparatus, Calculatores et instrumenta, Structura unius QSO, Notae vocationis, QSL et acta stationis, Certamina et praemia, Casus necessitatis et utilitas publica, Fac ut radioamator YO fias, Examen scientiae, Glossarium A–Z.

Instrumenta in codice / interfacie probata:
- Codex Morse: interpres textus ⇄ Morse cum sono reddendo, auditor Morse ex microphono (experimentalis notatus), exercitator Koch (circuitus 25 characterum), exercitator mittendi cum clave recta; exportatio/importatio gradus.
- Calculatores: longitudines antennarum, locator Maidenhead (cum «Utere loco meo»), azimutum et distantia (cum pyxide nautica viva et superpositione AR per camerum, utraque optionali), frequentia ⇄ longitudo undae, index S-metri / dB.
- Simulator educativus inclinationum propagationis, cum indicibus solaribus (SFI, index K) explicatis.
- Examen scientiae cum repetitione intervallata; exportatio/importatio progressus, identitatis et fasciculi custodiae; generatio et verificatio certificati operatoris (codex QR).
- Quaestio universalis in indice sinistro (clavis `/`, vel campus «Quaere in toto ETER»): invenit sectiones, titulos subsectionum, codices Q, abbreviationes, vocabula glossarii et praefixa DX, signa diacritica neglegit; Enter primum eventum aperit, claves sagittarum indicem percurrunt, Esc campum purgat. In telephono mobili `/` indicem aperit.
- Modus diurnus / nocturnus, impressio sectionis praesentis, modus exercitationis pleni velaminis, bullae «exscribe».
- «Integritatem fasciculi verifica» (SHA-256) et «Ex quibus fasciculus constet».
- «Errorem nuntia»: formam GitHub Issues aperit.

## Nova in 5.1.0 (die 27 Octobris 2026): «oecosystema» radiophonicum et notae de vibratione Morse

- **Nexus ad applicationes sorores** (independentes, offline, cum datis separatis; nihil inter eas communicatur): breve frustum «Oecosystema radiophonicum sine finibus» in pagina principali, ac lineae «vide etiam» in §13 (QSL et acta commercii → **QSO**, acta stationis non officialia cum importatione/exportatione ADIF 3.1) et in §17 (Examen scientiae → **INDICATIV**, exercitator non officialis ad examen ANCOM). Nexus in nova tabula tantum clicando aperiuntur; ipsa applicatio nullam petitionem retialem adhuc facit. Inscriptiones adhibitae (ex ipsis README aliarum applicationum / ex catalogo auctoris sumptae, **hinc non verificatae**): `https://chiuta.github.io/INDICATIV/` et `https://chiuta.github.io/apps/QSO/`.
- **Morse per vibrationem** iam exstabat (nota «📳 vibrează» iuxta «Sonum redde» in §4: textus translatus et circuitus exercitatoris Koch etiam ut pulsus vibrationis redduntur). Novum in 5.1.0: nota conspicua eam apparere tantum ubi navigatrum Vibration API praebet (plerumque Android + Chrome; **non iPhone/iPad**). A me in telephonis veris non probatum.
- Textus in 8 linguas translati (automatice, a loquentibus nativis non probati).

## Facultates novae (v5.0.0, die 26 Octobris 2026)

### Simulator viae (§7 Propagatio)
- Insere duos locatores Maidenhead (4 vel 6 characterum), diem et horam UTC: applicatio distantiam, azimuta viae brevis et longae, altitudinem Solis ad utrumque finem et numerum aestimatum saltuum ionosphaericorum (unum per 3800 km) computat, deinde tabulam indicativam favoris (0–100) pro 24 horis × 5 vittis HF ostendit, cum hora UTC optima pro unaquaque vitta.
- **Exemplar simplificatum, non praedictio**: easdem inclinationes e libris scholasticis adhibet quas simulator didacticus exstans, pensatas altitudine Solis ad puncta reflexionis. Nihil novit de fluxu solari vero, indice K, E sporadico vel absorptione vera; mappam non delineat (data geographica offline nulla sunt).
- Sectio VHF/UHF: horizon radiophonicus (k=4/3), damnum in spatio libero, radius primae zonae Fresnel, tumor Terrae, itemque tabula profili terreni a te inserta («km; altitudo») cum sententia libera/limitanea/impedita et diagramma. Aedificia, vegetationem, diffractionem et canalizationem (ducting) neglegit.

## Facultates novae (v4.5.0, die 14 Octobris 2026)

### Auditor Morse ex microphono, versio 2 (§4)

**Experimentalis** manet, sed nunc:
- **Detectio toni** (praedefinita, capsula «Detege secundum tonum»): ipse frequentiam toni in vitta 300–1500 Hz invenit (cacumen angustum in spectro, in progressu secutum) et amplitudinem eius filtro Goertzel in fenestris ~12 ms, gradu ~2,5 ms metitur; strepitum latae vittae et sermonem neglegit (energia in tono concentrata esse debet) et hysteresi ad gradum toni relata utitur. Capsula remota methodus vetus servatur (gradus RMS contra limen).
- **Celeritas automatica** (capsula «Celeritas automatica»): unitas temporis (dit) ex rhythmo audito aestimatur, in fenestris localibus 13 signorum, valoribus extremis exclusis; index WPM tantum initium manet. Decodificatio codicis ad quodque signum novum iteratur, ita ut initium falsum se ipsum corrigat. Ostensio: frequentia toni, celeritas aestimata (WPM) et numerus signorum.
- Microphonum petitur **sine** suppressione strepitus, eliminatione echo et regulatione automatica amplificationis (quae tonos puros corrumpunt); tempora ex numero exemplorum sonorum computantur (ScriptProcessor, subsidium: AnalyserNode), non ex tabulis ostensionis.
- Bullae novae: «Textum purga» et «Textum exscribe».
- **Fines veri:** convenit ad circiter 8–25 WPM, tonum purum et constantem, cubiculum quietum. Ad 30 WPM et supra, vel cum manipulatione admodum inaequali, errores fiunt. Prima signa post initium deesse possunt dum tonus «capitur» (decem ms). Decodificatorem dedicatum hardware/software non supplet; sub magno onere CPU captura soni exempla amittere potest. Probatum cum sono synthetico (5 celeritates/frequentiae, strepitus, rhythmus inaequalis) per instrumentum sonorum fictum Chromii, non cum signis veris in aere.

### Modus examinis (§17 Examen scientiae)

Bulla «Modus examinis» **exercitationis** simulationem incipit: 10, 20 vel 30 quaestiones ex copia exstanti (filtro categoriae servato), cum **termino temporis optionali** (10, 20 vel 30 minutae; horologium termino definito nititur, itaque non congelat cum tabula in fundo est). Non ostendit rectum/falsum in itinere; inter quaestiones navigare potes (sagittae ←/→ vel bullae «Salta ad quaestionem»), responsa mutare (claves 1–4) et quovis tempore finire (cum confirmatione si quaestiones sine responso supersunt, quae pro falsis numerantur). In fine: summa punctorum, centesima, distributio per categorias et index errorum cum explicationibus. Responsa data repetitionem intervallatam exstantem alunt (rectum/falsum). **Limen 75% ab applicatione ad exercitationem eligitur; non est limen ANCOM officiale** et eventus gradum in examine vero non praedicit (de simulatore examinis vide examenyo.net et applicationem INDICATIV).

### Perspicuitas et custodia (fff-kit)

Clicus (vel Enter) in versionem ostensam (`v 4.5.0 · 2026-10-14`) fenestram «Perspicuitas» aperit: hospites retiales declarati (0 petitiones externae), claves repositionis localis cum magnitudinibus, API adhibitae, magnitudo fasciculi et SHA-256 (cum verificatore pro fasciculo deposito) et **custodia** datorum applicationis in fasciculum `.fff.json` (optione cum signo arcano cryptata, AES-GCM 256 / PBKDF2; signum arcanum recuperari non potest), importatio cum confirmatione et deletio datorum applicationis. Sarcina (`fff-kit`, moduli: core, label, bundle) in `index.html` inserta est, nullam petitionem retialem facit nec data exstantia mutat; sine ea applicatio eodem modo operatur. ETER ipse in `localStorage` non scribit; fasciculus custodiae sarcinae claves tantum continebit quas sarcina vel versio futura forte creabit. Progressus examinis, gradus Koch et identitas per exportationes ipsius applicationis servari pergunt. Textus sarcinae in 8 linguis sunt (ro, en, fr, it, es, pt, hu, de); **translationes fr/it/es/pt/hu/de automaticae sunt nec a loquentibus nativis probatae**. Interfacies et contentum ipsius applicationis etiam in 8 linguis praesto sunt (vide notam de linguis prope initium); translationes contenti automaticae sunt nec a loquentibus nativis probatae.

## Manuale usus

1. Paginam aperi et sectionem ex indice sinistro elige (in telephono mobili ☰ preme).
2. Inter ☾ Noctem et ☀ Diem ex indice muta.
3. Pro Morse: in §4 textum in interprete scribe et «Sonum redde» preme («Siste» sistit); pro exercitatore «Circuitum incipe» et «Verifica» preme. Gradus cum «Gradum exporta» servatur et cum «Gradum importa» restituitur.
4. Pro locatore: in §10 «Locatorem computa» preme (vel «Utere loco meo», quod licentiam navigatri petit).
5. In §17 examen perfice; cum «Progressum exporta» / «Progressum importa» eventus inter sessiones servas.
6. Item in §17 certificatum operatoris generare et postea verificare potes; «Identitatem exporta» identitatem localem in fasciculo servat.
7. «Sectionem praesentem imprime» sectionem ostensam imprimit; «Errorem nuntia» GitHub Issues aperit.

## Secretum et rete

- Localiter: usum `localStorage`, `sessionStorage` vel IndexedDB in codice non inveni. Progressus, gradus et identitas tantum per exportationem/importationem fasciculorum servantur.
- Rete: textus in applicatione declarat nihil ex interrete onerari, et in codice nullas scripturas vel res externas inveni. Solae vocationes `fetch` ad fasciculum proprium (`location.href`) sunt, tantum cum pagina per URL praebetur, pro «Integritatem fasciculi verifica» et «Ex quibus fasciculus constet».
- Nexus externi (ANCOM, QRZ, radioamator.ro, hamradio.ro, IARU R1, examenyo.net, GitHub, trom.tf etc.) tantum aperiuntur si eos clicas.
- Facultates quae licentias navigatri petunt, tantum tua actione: microphonum (auditor Morse), locus, pyxis/orientatio et camera (superpositio AR, scansio codicis QR), synthesis vocis.
- Pagina politicam CSP severam habet (`default-src 'none'`; scripturae tantum per SHA-256 hash permittuntur, sine `'unsafe-inline'`; nullae coniunctiones ad alia dominia; tantum `self`, `data:` et `blob:`).
- Applicatio bibliothecas cum propriis licentiis includit (e.g. generatorem codicum QR, MIT), in fasciculo insertas.

## Usus localis / offline

`index.html` depone et in navigatro aperi. Fere omnia sine interrete operantur. «Integritatem fasciculi verifica» et «Ex quibus fasciculus constet» operantur cum fasciculus per URL praebetur (e.g. GitHub Pages); ex `file://` (e disco apertus) navigatrum `fetch` non permittit, itaque applicatio rogat ut fasciculum `index.html` e disco eligas et eum tantum localiter legit (sine rete). Nota: fasciculus electus verificatur, non necessario pagina nunc aperta.

## Licentia

MIT — vide fasciculum `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Bibliothecae tertiarum partium in fasciculo inclusae suas licentias retinent (e.g. generator codicum QR a Kazuhiko Arase, MIT).

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium Anglicum

ETER est encyclopaedia radioamatoris uno fasciculo, 8 linguarum (19 sectiones: exercitatores Morse, codices Q, vittae, propagatio, antennae, notae vocationis, licentiatio ANCOM, calculatores, quiz cum repetitione intervallata). Nullam repositionem navigatri adhibet (progressus ut fasciculi exportatur/importatur) et nullas res externas onerat; nexus externi tantum clicando aperiuntur. Verificatio integritatis fasciculum suum petit, itaque tantum per URL operatur.

## Recensio

Recensio: 2026-10-10 — verificatum: 0 errores JS; solae vocationes `fetch` ad fasciculum proprium (`location.href`) sunt; in codice nec `localStorage` nec `sessionStorage` nec IndexedDB est, ut README declarat. Contrastus colorum «sordidorum» correctus est (themata nocturnum et diurnum). Applicatio CSP meta non habet. Contentum examinis ANCOM est summarium educativum quod ad Decisionem ANCOM n. 245/2017 ut fontem officialem refert; certificata/microcredentialia generata ab ANCOM nec ab ulla auctoritate agnoscuntur (in applicatione declaratum, §17).

## Historia / Acta mutationum

### 4.7.6 — 2026-10-22

fff-kit 1.1.4: scopi tactus et magnitudo textus minima. Scopi tactus/textus in applicatione correcti.

### 4.7.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.

- 4.7.4 — 2026-10-22: Telephonum mobile: omnis textus ad minimum 12 px elevatus (erat 10-11,5 px in plus quam 150 locis); nexus in pede paginae et commutatores «versionum antiquiorum» aream tactus maiorem habent.
- 4.7.3 — 2026-10-22: **correctio**: nexus auctoris in pede paginae (TROM — inceptum trade-free) nunc in omni lingua translatus est.
### 2026-10-19 (v4.7.1)
- Omne contentum longum (circiter 400 frusta manualis, codices Q, abbreviationes, glossarium, praefixa, 82 quaestiones quiz cum explicationibus) in en, fr, it, es, pt, de, hu translatum est; interfacies applicationis non iam Romanice tantum est. Correctio: verba Germanica longa titulos in 390 px non iam excedunt.

### die 19 Octobris 2026 (v4.6.0)
- Inscriptio `#sec=<id>[&from=<slug>]` sectionem encyclopaediae directe aperit (alius id, `quiz` et `morse` neglegentur); nexus (nova tabula) ad Alphabeta in sectionibus «Alphabetum phoneticum» et «Codex Morse». Nulla mutatio in contento regulatorio.

### die 14 Octobris 2026 (v4.5.0)
- Auditor Morse v2: detectio toni (Goertzel), celeritas automatica, microphonum sine processu vocis, bullae Purga/Exscribe; modus examinis in Examine scientiae; fff-kit (Perspicuitas + custodia). Contentum regulatorium non mutatum est.

### die 12 Octobris 2026 (v4.4.1)
- 4.4.1 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur
- Contentum ANCOM neque modificatum neque iterum verificatum est.

### die 11 Octobris 2026 (v4.4)
- Praefixum `YO / YP / YQ / YR` (Romania) indici praefixorum additum est (quaestio «YO» 0 eventus dabat); quaestio praefixorum etiam notam vocationis plenam accipit (e.g. `YO3AIC` → `YO`).
- «Integritatem fasciculi verifica» et «Ex quibus fasciculus constet» etiam ex `file://` operantur: fasciculum e disco eligis, et SHA-256 localiter computatur; `fetch` ex `file://` non iam temptatur, itaque error consolae non iam apparet.
- Contentum ANCOM neque modificatum neque iterum verificatum est.

### die 11 Octobris 2026 (v4.3)
- Quaestio universalis in indice (clavis `/`): sectiones, tituli, codices Q, abbreviationes, glossarium, praefixa.
- CSP: `script-src` per SHA-256 hash pro tribus scripturis, loco `'unsafe-inline'`.
- Contentum ANCOM neque modificatum neque iterum verificatum est.

### die 11 Octobris 2026 (v4.2)
- Vitta mobilis nunc est terminus `header`; titulus principalis (h1) in omnibus sectionibus exstat, et tituli in pede sunt h2 (axe: 0 violationes, omnes sectiones in 1280 et 360 px probatae).
- Tituli tabularum volubilium unici sunt (landmark-unique).
- CSP severa addita (`default-src 'none'`).
- Contentum ANCOM (numeri, sessiones examinis, Decisio 245/2017) die 11.10.2026 NON iterum verificatum est: expresse notatum manet «verificatum die 2026-08-05»; ancom.ro inspice.

## Nova in 5.2.0 (die 27 Octobris 2026): recensio nexuum externorum

`tests/links.test.mjs` additum est, recensio statica: omnis nexus externus tantum clicando aperitur, in nova tabula cum `rel=noopener`; nulla scriptura `fetch`/`XMLHttpRequest`/`sendBeacon` ad http(s) vocat; CSP manet `default-src 'none'`. Inscriptiones applicationum sororum adhuc **non verificatae** sunt ex sandbox (rete clausum). Communicatio datorum inter applicationes de industria **non** effecta est (repugnaret «sine servo, sine ratione»). Aliae 6 linguae README brevem translationem automaticam huius notae acceperunt.
