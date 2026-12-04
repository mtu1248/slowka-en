# Słówka EN – kontekst projektu

Aplikacja do nauki angielskich słówek i zwrotów dla Mario (poziom ok. A2→B1, branża: lotnictwo, drony, przepisy).
Statyczna PWA bez builda i bez backendu: działa w przeglądarce na komputerze i jako „aplikacja” na iPhonie (Safari → Do ekranu początkowego). Hosting docelowy: GitHub Pages.

## Pliki
- `index.html` – cała aplikacja (HTML + CSS + JS w jednym pliku).
- `aviation.js` – pakiet lotniczy (6 tematów), dopisywany do `window.LEXICON` przez `Object.assign`.
- `lex/` – rozszerzona baza ogólna: `loader.js` (funkcja `LX(poziom, kategoria, tekst)`, jedna linia = `angielski|polski`), pliki `A1.js`, `A1b.js`, `A2.js`, `B1.js`, `B2.js`, `C1.js`, `C1b.js`, `C2.js`, `C2b.js`. Nowe słówka dopisuj tu, nowy plik dodaj w `index.html` i `sw.js`.
- `words.js` – pierwotna baza ogólna A1–C2 (definiuje `window.LEXICON`): `window.LEXICON[poziom] = { words:[], phrases:[] }`, wpis `"angielski|polski"`, alternatywy po `/`, nawiasy `( )` = opcjonalny dopisek (ignorowany przy sprawdzaniu).
- `manifest.json`, `sw.js` (offline, cache `slowka-en-vN`, obecnie v5 – podbij N i `APP_VERSION` w index.html po każdej zmianie plików). SW: sieć najpierw z `cache:"no-cache"`, `updateViaCache:"none"`, sprawdzanie aktualizacji przy starcie i powrocie do aplikacji, automatyczne przeładowanie po aktualizacji. Na ekranie startowym widać numer wersji i liczbę wpisów), `icon.svg`, `icon-192.png`, `icon-512.png`.
- `README.md` – szczegółowa instrukcja: podłączenie GitHuba do Claude, ręczne wgranie przez github.com, Pages, iPhone, aktualizacja.

## Funkcje (v3, 2026-12-04)
- Poziomy ogólne A1–C2 po deduplikacji: A1 717, A2 801, B1 814, B2 683, C1 659, C2 654 (cel Mario: ok. 700 na poziom). Duplikaty usuwa `dedupe()` w index.html – słowo zostaje na najniższym poziomie.
- Pakiet lotniczy (v2): 🛸 Drony i przepisy 91, 📐 SORA i ryzyko 66, 🌦️ Meteo (METAR/TAF) 77, 🗺️ Przestrzeń i NOTAM 67, 📻 Radio i ATC 64, ✈️ Lotnictwo ogólne 80. Razem ok. 4800 wpisów.
- Na ekranie startowym: osobno „Poziom ogólny” i „Pakiet lotniczy” (wspólne pole `state.level`; poziomy CEFR rozpoznawane wzorcem /^[ABC][12]$/).
- Kategoria: słówka / zwroty / oba. Kierunek: EN→PL, PL→EN, mieszany.
- Tryby: wpisywanie (z podpowiedzią, tolerancja literówek i braku polskich znaków, rozwijanie skrótów I'm/it's…), wybór 1 z 4, łączenie par (5 na rundę, 3 rundy), mówienie (Web Speech API; fallback: samoocena).
- Lektor (🔊): `voiceScore()` wybiera najlepszy głos systemowy (Premium/Enhanced/Neural/Natural, odrzuca głosy-zabawki), preferencja akcentu en-GB/en-US/dowolny, ręczny wybór głosu EN i PL, tempo 0.6–1.2. Instrukcja pobrania lepszych głosów (iPhone/Mac/Edge) w aplikacji.
- Postępy (📊): `state.daily[RRRR-MM-DD] = {n, ok, fresh, mastered}`, `state.sessions` (ostatnie 200). Ekran: podsumowanie dnia i 7 dni z porównaniem do poprzedniego tygodnia, seria dni, wykres 14 dni, opanowanie każdego poziomu, najtrudniejsze słowa, ostatnie sesje. Powtórki: system pudełek Leitnera (0–5) w localStorage, klucz `slowka-en-v1`; błędne słowa losowane częściej. Wynik + „Powtórz błędy”.
- Skróty na komputerze: Enter = dalej, 1–4 = wybór odpowiedzi.

## Podgląd
Artefakt (bez mikrofonu i trybu offline – ograniczenia piaskownicy): https://claude.ai/artifact/C9fis8Da9vLwLxKgAtYS9z

## Pomysły na rozwój
- Własne listy słówek (import CSV / wklejanie), np. z dokumentów operacyjnych Mario.
- Ćwiczenie dekodowania całych depesz METAR/TAF i NOTAM.
- Zdania w kontekście, ćwiczenie słuchania (dyktando), codzienna seria i cel dzienny.
- Lektor neuronowy z chmury (np. Azure/Google TTS) – wymaga klucza API i backendu.
- Synchronizacja postępu między komputerem a iPhonem (np. eksport/import kodu lub mały backend).

## Wdrożenie
- Repo: https://github.com/mtu1248/slowka-en (publiczne, gałąź main, GitHub Pages z root).
- Adres aplikacji: https://mtu1248.github.io/slowka-en/
- Claude ma dostęp przez aplikację Claude na GitHubie i wypycha zmiany bezpośrednio na main. Ręczna ścieżka (README, opcja B) pozostaje jako zapas.
- UWAGA: GitHub Pages używa Jekylla, który pomija pliki i foldery zaczynające się od `_`. W repo jest `.nojekyll`; mimo to nie nazywaj plików od `_` (tak zniknął `lex/_loader.js` w v3 i telefon widział tylko stare ~70 słów na poziom).
