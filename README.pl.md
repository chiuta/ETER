# ETER — Encyklopedia krótkofalowca

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 5.4.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** pełny

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kompletny przewodnik po krótkofalarstwie w jednym pliku HTML: kody Q, alfabet Morse’a, pasma, propagacja, anteny, znaki wywoławcze, licencjonowanie ANCOM.

**Aplikacja online:** https://chiuta.github.io/ETER/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

ETER to interaktywna encyklopedia krótkofalarstwa (wersja pokazywana w aplikacji: v4.7.2, zaktualizowana 19.10.2026; liczby i przepisy pozostają tymi, które zweryfikowano 5.08.2026), uporządkowana w 19 ponumerowanych sekcji §0–§18. Tekst w aplikacji opisuje ją jako „bez serwera, bez chmury, bez konta”, a treść jest ładowana z tego samego pliku HTML.

**Języki:** sekcje przewodnika (około 400 bloków), kody Q, skróty, słownik, prefiksy znaków wywoławczych oraz bank pytań z opcjami i wyjaśnieniami są dostępne w 8 językach; nazwy własne, znaki wywoławcze, kody Q i skróty jako symbole, wzory, symbole Morse’a, nazwy zawodów/dyplomów/usług, adresy URL oraz treść starych wpisów historii wersji (v1.0–v4.0, po rumuńsku) pozostają bez zmian. Tłumaczenia są automatyczne i niezweryfikowane przez rodzimych użytkowników języka; sekcja „Zostań krótkofalowcem YO” (procedura ANCOM, klasy, decyzja 245/2017, terminy, opłaty), pytania quizu z przepisów, sekcja o sytuacjach kryzysowych i służbie publicznej (ARES/RACES, przemienniki, NVIS) oraz treści dotyczące bezpieczeństwa (anteny/RF, sztuczne obciążenie, maksymalna moc) **wymagają przeglądu specjalistycznego lub prawnego**.

## Funkcje

Sekcje (menu po lewej, ☰ na urządzeniach mobilnych): Strona główna, Historia, Alfabet fonetyczny, Kody Q i skróty, Alfabet Morse’a, Pasma i widmo, Rodzaje emisji, Propagacja, Anteny, Sprzęt, Kalkulatory i narzędzia, Struktura łączności (QSO), Znaki wywoławcze, QSL i dziennik stacji, Zawody i dyplomy, Sytuacje kryzysowe i użyteczność publiczna, Zostań krótkofalowcem YO, Test wiedzy, Słownik A–Z.

Narzędzia zweryfikowane w kodzie / interfejsie:
- Alfabet Morse’a: tłumacz tekst ⇄ Morse z odtwarzaniem dźwięku, słuchacz Morse’a z mikrofonu (oznaczony jako eksperymentalny), trener Kocha (rundy po 25 znaków), trener nadawania z kluczem; eksport/import poziomu.
- Kalkulatory: długości anten, lokator Maidenhead (z „Użyj mojej lokalizacji”), azymut i odległość (z kompasem na żywo i nakładką AR z kamery, obie opcjonalne), częstotliwość ⇄ długość fali, tabela odniesienia S-metr / dB.
- Edukacyjny symulator trendów propagacji, z objaśnionymi wskaźnikami słonecznymi (SFI, wskaźnik K).
- Test wiedzy z powtórkami rozłożonymi w czasie; eksport/import postępów, tożsamości i pakietu kopii zapasowej; generowanie i weryfikacja certyfikatu operatora (kod QR).
- Wyszukiwanie globalne w lewym menu (klawisz `/` lub pole „Szukaj w całym ETER”): znajduje sekcje, tytuły podsekcji, kody Q, skróty, hasła słownika i prefiksy DX, ignoruje znaki diakrytyczne; Enter otwiera pierwszy wynik, strzałki nawigują po liście, Esc czyści pole. Na urządzeniach mobilnych `/` otwiera menu.
- Tryb dzienny / nocny, drukowanie bieżącej sekcji, pełnoekranowy tryb ćwiczeń, przyciski „kopiuj”.
- „Zweryfikuj integralność pliku” (SHA-256) i „Z czego składa się plik”.
- „Zgłoś błąd”: otwiera formularz GitHub Issues.

## Nowości w 5.1.0 (27 października 2026): radiowy „ekosystem” i uwagi o wibracjach Morse’a

- **Linki do aplikacji siostrzanych** (niezależnych, offline, z oddzielnymi danymi; nic nie jest między nimi współdzielone): krótki blok „Radiowy ekosystem bez granic” na stronie głównej oraz wiersze „zobacz też” w §13 (QSL i dziennik łączności → **QSO**, nieoficjalny dziennik stacji z importem/eksportem ADIF 3.1) i §17 (Test wiedzy → **INDICATIV**, nieoficjalny trener do egzaminu ANCOM). Linki otwierają się w nowej karcie tylko po kliknięciu; sama aplikacja nadal nie wykonuje żadnych żądań sieciowych. Użyte adresy (zaczerpnięte z README innych aplikacji / z katalogu autora, **niezweryfikowane stąd**): `https://chiuta.github.io/INDICATIV/` i `https://chiuta.github.io/apps/QSO/`.
- **Morse przez wibracje** już istniał (pole „📳 vibrează” obok „Odtwórz dźwięk” w §4: przetłumaczony tekst oraz rundy trenera Kocha są też odtwarzane jako impulsy wibracji). Nowość w 5.1.0: widoczna uwaga, że pojawia się tylko tam, gdzie przeglądarka udostępnia Vibration API (zwykle Android + Chrome; **nie iPhone/iPad**). Nie testowałem tego na prawdziwych telefonach.
- Teksty przetłumaczone na 8 języków (automatycznie, bez weryfikacji przez rodzimych użytkowników języka).

## Nowe funkcje (v5.0.0, 26 października 2026)

### Symulator trasy (§7 Propagacja)
- Wpisz dwa lokatory Maidenhead (4 lub 6 znaków), datę i godzinę UTC: aplikacja oblicza odległość, namiary drogi krótkiej i długiej, wysokość Słońca na obu końcach oraz szacunkową liczbę odbić jonosferycznych (jedno na 3800 km), po czym pokazuje orientacyjną tabelę korzystności (0–100) dla 24 godzin × 5 pasm KF, z najlepszą godziną UTC dla każdego pasma.
- **Model uproszczony, nie prognoza**: używa tych samych podręcznikowych trendów co istniejący symulator dydaktyczny, ważonych wysokością Słońca w punktach odbicia. Nie zna rzeczywistego strumienia słonecznego, wskaźnika K, warstwy E sporadycznej ani faktycznej absorpcji; nie rysuje mapy (brak offline'owych danych geograficznych).
- Sekcja VHF/UHF: horyzont radiowy (k=4/3), tłumienie w wolnej przestrzeni, promień pierwszej strefy Fresnela, wybrzuszenie Ziemi oraz wprowadzany przez ciebie profil terenu („km; wysokość”) z werdyktem wolna/graniczna/zablokowana i wykresem. Ignoruje budynki, roślinność, dyfrakcję i duktowanie.

## Nowe funkcje (v4.5.0, 14 października 2026)

### Słuchacz Morse’a z mikrofonu, wersja 2 (§4)

Pozostaje **eksperymentalny**, ale teraz:
- **Wykrywanie tonu** (domyślnie, pole „Wykrywaj po tonie”): samodzielnie znajduje częstotliwość tonu w paśmie 300–1500 Hz (wąski pik w widmie, śledzony na bieżąco) i mierzy jego amplitudę filtrem Goertzela na oknach ~12 ms z krokiem ~2,5 ms; ignoruje szum szerokopasmowy i mowę (energia musi być skupiona w tonie) oraz stosuje histerezę względem poziomu tonu. Po odznaczeniu pola zachowana jest stara metoda (poziom RMS względem progu).
- **Automatyczna prędkość** (pole „Automatyczna prędkość”): jednostka czasu (kropka) jest szacowana ze słyszanego rytmu, na lokalnych oknach po 13 znaków, z wykluczeniem wartości odstających; suwak WPM pozostaje tylko punktem wyjścia. Dekodowanie kodu jest powtarzane przy każdym nowym znaku, więc błędny początek sam się koryguje. Wyświetlane: częstotliwość tonu, szacowana prędkość (WPM) i liczba znaków.
- Mikrofon jest żądany **bez** tłumienia szumów, usuwania echa i automatycznej regulacji wzmocnienia (psują one czyste tony); czasy są obliczane z liczby próbek audio (ScriptProcessor, awaryjnie: AnalyserNode), a nie z klatek wyświetlania.
- Nowe przyciski: „Wyczyść tekst” i „Kopiuj tekst”.
- **Rzeczywiste ograniczenia:** nadaje się mniej więcej do 8–25 WPM, czystego i stałego tonu, cichego pomieszczenia. Przy 30 WPM i więcej lub przy bardzo nieregularnym kluczowaniu występują błędy. Pierwszych kilka znaków po uruchomieniu może brakować, gdy ton jest „łapany” (dziesiątki ms). Nie zastępuje dedykowanego dekodera sprzętowego/programowego; przy dużym obciążeniu CPU przechwytywanie dźwięku może gubić próbki. Testowane na dźwięku syntetycznym (5 prędkości/częstotliwości, szum, nieregularny rytm) przez fałszywe urządzenie audio Chromium, a nie na rzeczywistych sygnałach z eteru.

### Tryb egzaminu (§17 Test wiedzy)

Przycisk „Tryb egzaminu” uruchamia **ćwiczebną** symulację: 10, 20 lub 30 pytań z istniejącego banku (z uwzględnieniem filtra kategorii), z **opcjonalnym limitem czasu** (10, 20 lub 30 minut; licznik opiera się na terminie, więc nie zamarza, gdy karta jest w tle). Nie pokazuje po drodze poprawnie/błędnie; można poruszać się między pytaniami (strzałki ←/→ lub przyciski „Przejdź do pytania”), zmieniać odpowiedzi (klawisze 1–4) i zakończyć w dowolnym momencie (z potwierdzeniem, jeśli pozostały pytania bez odpowiedzi, które liczą się jako błędne). Na końcu: wynik, procent, podział według kategorii i lista błędów z wyjaśnieniami. Udzielone odpowiedzi zasilają istniejące **powtórki rozłożone w czasie** (poprawnie/błędnie). **Próg 75% jest wybrany przez aplikację do ćwiczeń; nie jest oficjalnym progiem ANCOM** i wynik nie przewiduje oceny na prawdziwym egzaminie (symulator egzaminu: zob. examenyo.net i aplikacja INDICATIV).

### Przejrzystość i kopia zapasowa (fff-kit)

Kliknięcie (lub Enter) na wyświetlonej wersji (`v 4.5.0 · 2026-10-14`) otwiera okno „Przejrzystość”: zadeklarowane hosty sieciowe (0 żądań zewnętrznych), klucze pamięci lokalnej z rozmiarami, używane API, rozmiar pliku i SHA-256 (z weryfikatorem pobranego pliku) oraz **kopię zapasową** danych aplikacji do pliku `.fff.json` (opcjonalnie szyfrowaną hasłem, AES-GCM 256 / PBKDF2; hasła nie da się odzyskać), import z potwierdzeniem i usunięcie danych aplikacji. Zestaw (`fff-kit`, moduły: core, label, bundle) jest osadzony w `index.html`, nie wykonuje żądań sieciowych i nie zmienia istniejących danych; bez niego aplikacja działa tak samo. ETER sam nie zapisuje do `localStorage`; plik kopii zapasowej zestawu będzie zawierał tylko ewentualne klucze, które zestaw lub przyszła wersja mogą utworzyć. Postępy w teście, poziom Kocha i tożsamość nadal zapisują się przez własne eksporty aplikacji. Teksty zestawu są w 8 językach (ro, en, fr, it, es, pt, hu, de); **tłumaczenia fr/it/es/pt/hu/de są automatyczne i niezweryfikowane przez rodzimych użytkowników języka**. Własny interfejs i treść aplikacji są również dostępne w 8 językach (zob. uwaga o językach na początku); tłumaczenia treści są automatyczne i niezweryfikowane przez rodzimych użytkowników języka.

## Przewodnik użytkownika

1. Otwórz stronę i wybierz sekcję z lewego menu (na urządzeniu mobilnym naciśnij ☰).
2. Przełączaj między ☾ Noc i ☀ Dzień z menu.
3. Dla Morse’a: w §4 wpisz tekst w tłumaczu i naciśnij „Odtwórz dźwięk” („Stop” go zatrzymuje); dla trenera naciśnij „Rozpocznij rundę” i „Sprawdź”. Poziom zapisuje się przyciskiem „Eksportuj poziom” i przywraca przyciskiem „Importuj poziom”.
4. Dla lokatora: w §10 naciśnij „Oblicz lokator” (lub „Użyj mojej lokalizacji”, co prosi o zgodę przeglądarki).
5. W §17 rozwiąż test; przyciskami „Eksportuj postępy” / „Importuj postępy” zachowasz wyniki między sesjami.
6. Także w §17 możesz wygenerować certyfikat operatora i zweryfikować go później; „Eksportuj tożsamość” zapisuje lokalną tożsamość do pliku.
7. „Drukuj bieżącą sekcję” drukuje wyświetlaną sekcję; „Zgłoś błąd” otwiera GitHub Issues.

## Prywatność i sieć

- Lokalnie: nie znalazłem w kodzie użycia `localStorage`, `sessionStorage` ani IndexedDB. Postępy, poziom i tożsamość są przechowywane wyłącznie przez eksport/import plików.
- Sieć: tekst w aplikacji stwierdza, że nic nie jest ładowane z internetu, a w kodzie nie znalazłem żadnych zewnętrznych skryptów ani zasobów. Jedyne wywołania `fetch` dotyczą własnego pliku (`location.href`), tylko gdy strona jest serwowana przez URL, dla „Zweryfikuj integralność pliku” i „Z czego składa się plik”.
- Linki zewnętrzne (ANCOM, QRZ, radioamator.ro, hamradio.ro, IARU R1, examenyo.net, GitHub, trom.tf itd.) otwierają się tylko po kliknięciu.
- Funkcje, które proszą o uprawnienia przeglądarki, tylko na twoje polecenie: mikrofon (słuchacz Morse’a), lokalizacja, kompas/orientacja i kamera (nakładka AR, skanowanie kodów QR), synteza mowy.
- Strona ma ścisłą politykę CSP (`default-src 'none'`; skrypty są dozwolone tylko według skrótu SHA-256, bez `'unsafe-inline'`; brak połączeń z innymi domenami; tylko `self`, `data:` i `blob:`).
- Aplikacja zawiera biblioteki z własnymi licencjami (np. generator kodów QR, MIT), osadzone w pliku.

## Użycie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce. Prawie wszystko działa bez internetu. „Zweryfikuj integralność pliku” i „Z czego składa się plik” działają, gdy plik jest serwowany przez URL (np. GitHub Pages); z `file://` (otwarty z dysku) przeglądarka nie zezwala na `fetch`, więc aplikacja prosi o wybranie pliku `index.html` z dysku i czyta go tylko lokalnie (bez sieci). Uwaga: weryfikowany jest wybrany plik, niekoniecznie aktualnie otwarta strona.

## Licencja

MIT — zob. plik `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Biblioteki stron trzecich zawarte w pliku zachowują własne licencje (np. generator kodów QR autorstwa Kazuhiko Arase, MIT).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie po angielsku

ETER to 8-językowa encyklopedia krótkofalarstwa w jednym pliku (19 sekcji: trenerzy Morse’a, kody Q, pasma, propagacja, anteny, znaki wywoławcze, licencjonowanie ANCOM, kalkulatory, quiz z powtórkami rozłożonymi w czasie). Nie używa pamięci przeglądarki (postępy są eksportowane/importowane jako pliki) i nie ładuje zasobów zewnętrznych; linki zewnętrzne otwierają się tylko po kliknięciu. Sprawdzenie integralności pobiera własny plik, więc działa tylko przez URL.

## Audyt

Audyt: 10.10.2026 — zweryfikowano: 0 błędów JS; jedyne wywołania `fetch` dotyczą własnego pliku (`location.href`); w kodzie nie ma `localStorage`/`sessionStorage`/IndexedDB, jak podaje README. Poprawiono kontrast kolorów „wyciszonych” (motywy nocny i dzienny). Aplikacja nie ma meta CSP. Treść egzaminu ANCOM jest streszczeniem edukacyjnym, które jako oficjalne źródło wskazuje decyzję ANCOM nr 245/2017; generowane certyfikaty/mikropoświadczenia nie są uznawane przez ANCOM ani żaden organ (zaznaczone w aplikacji, §17).

## Historia / Dziennik zmian

### 4.7.6 — 22.10.2026

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu. Cele dotykowe/tekst poprawione w aplikacji.

### 4.7.5 — 22.10.2026

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

- 4.7.4 — 22.10.2026: Mobilnie: cały tekst podniesiony do co najmniej 12 px (było 10–11,5 px w ponad 150 miejscach); linki w stopce i przełączniki „starszych wersji” mają większy obszar dotyku.
- 4.7.3 — 22.10.2026: **poprawka**: link do autora w stopce (TROM — projekt bez handlu) jest teraz przetłumaczony we wszystkich językach.
### 19.10.2026 (v4.7.1)
- Cała długa treść (około 400 bloków przewodnika, kody Q, skróty, słownik, prefiksy, 82 pytania quizu z wyjaśnieniami) przetłumaczona na en, fr, it, es, pt, de, hu; interfejs aplikacji nie jest już tylko rumuński. Poprawka: długie niemieckie słowa nie wychodzą już poza nagłówki przy 390 px.

### 19 października 2026 (v4.6.0)
- Adres `#sec=<id>[&from=<slug>]` otwiera bezpośrednio sekcję encyklopedii (inny id, `quiz` i `morse` są ignorowane); linki (nowa karta) do Alfabetów w sekcjach „Alfabet fonetyczny” i „Alfabet Morse’a”. Brak zmian w treści regulacyjnej.

### 14 października 2026 (v4.5.0)
- Słuchacz Morse’a v2: wykrywanie tonu (Goertzel), automatyczna prędkość, mikrofon bez przetwarzania głosu, przyciski Wyczyść/Kopiuj; tryb egzaminu w Teście wiedzy; fff-kit (Przejrzystość + kopia zapasowa). Treść regulacyjna nie zmieniła się.

### 12 października 2026 (v4.4.1)
- 4.4.1 — 12.10.2026: wersja i data ostatniej aktualizacji są pokazywane w aplikacji
- Treść ANCOM nie została ani zmodyfikowana, ani ponownie zweryfikowana.

### 11 października 2026 (v4.4)
- Prefiks `YO / YP / YQ / YR` (Rumunia) został dodany do listy prefiksów (wyszukiwanie „YO” dawało 0 wyników); wyszukiwanie prefiksów przyjmuje także pełny znak wywoławczy (np. `YO3AIC` → `YO`).
- „Zweryfikuj integralność pliku” i „Z czego składa się plik” działają także z `file://`: plik wybiera się z dysku, a SHA-256 jest liczony lokalnie; `fetch` z `file://` nie jest już próbowany, więc błąd w konsoli już się nie pojawia.
- Treść ANCOM nie została ani zmodyfikowana, ani ponownie zweryfikowana.

### 11 października 2026 (v4.3)
- Wyszukiwanie globalne w menu (klawisz `/`): sekcje, tytuły, kody Q, skróty, słownik, prefiksy.
- CSP: `script-src` według skrótu SHA-256 dla trzech skryptów, zamiast `'unsafe-inline'`.
- Treść ANCOM nie została ani zmodyfikowana, ani ponownie zweryfikowana.

### 11 października 2026 (v4.2)
- Pasek mobilny jest teraz punktem orientacyjnym `header`; nagłówek główny (h1) istnieje we wszystkich sekcjach, a nagłówki w stopce to h2 (axe: 0 naruszeń, wszystkie sekcje sprawdzone przy 1280 i 360 px).
- Etykiety przewijanych tabel są unikalne (landmark-unique).
- Dodano ścisłe CSP (`default-src 'none'`).
- Treść ANCOM (liczby, sesje egzaminacyjne, decyzja 245/2017) NIE została ponownie zweryfikowana 11.10.2026: pozostaje wyraźnie oznaczona „zweryfikowano 5.08.2026”; sprawdź ancom.ro.

## Nowości w 5.2.0 (27 października 2026): audyt linków zewnętrznych

Dodano `tests/links.test.mjs`, audyt statyczny: każdy link zewnętrzny otwiera się tylko po kliknięciu, w nowej karcie z `rel=noopener`; żaden skrypt nie wywołuje `fetch`/`XMLHttpRequest`/`sendBeacon` do http(s); CSP pozostaje `default-src 'none'`. Adresy aplikacji siostrzanych nadal **nie są zweryfikowane** z piaskownicy (sieć zablokowana). Współdzielenie danych między aplikacjami celowo **nie** jest zaimplementowane (stałoby w sprzeczności z „bez serwera, bez konta”). Pozostałe 6 języków README otrzymało krótkie automatyczne tłumaczenie tej uwagi.
