# Słówka EN – kontekst projektu

Aplikacja do nauki angielskich słówek i zwrotów dla Mario (poziom ok. A2→B1, branża: lotnictwo, drony, przepisy).
Statyczna PWA bez builda i bez backendu: działa w przeglądarce na komputerze i jako „aplikacja” na iPhonie (Safari → Do ekranu początkowego). Hosting docelowy: GitHub Pages.

## Pliki
- `index.html` – cała aplikacja (HTML + CSS + JS w jednym pliku).
- `aviation.js` – pakiet lotniczy (6 tematów), dopisywany do `window.LEXICON` przez `Object.assign`.
- `words.js` – baza ogólna A1–C2: `window.LEXICON[poziom] = { words:[], phrases:[] }`, wpis `"angielski|polski"`, alternatywy po `/`, nawiasy `( )` = opcjonalny dopisek (ignorowany przy sprawdzaniu).
- `manifest.json`, `sw.js` (offline, cache `slowka-en-vN`, obecnie v2 – podbij N po każdej zmianie plików), `icon.svg`, `icon-192.png`, `icon-512.png`.
- `README.md` – szczegółowa instrukcja: podłączenie GitHuba do Claude, ręczne wgranie przez github.com, Pages, iPhone, aktualizacja.

## Funkcje (v2, 2026-12-04)
- Poziomy ogólne A1–C2 (A1 84, A2 100, B1 94, B2 70, C1 67, C2 50 wpisów).
- Pakiet lotniczy (v2): 🛸 Drony i przepisy 91, 📐 SORA i ryzyko 66, 🌦️ Meteo (METAR/TAF) 77, 🗺️ Przestrzeń i NOTAM 67, 📻 Radio i ATC 64, ✈️ Lotnictwo ogólne 80. Razem z ogólnymi ok. 910 wpisów.
- Na ekranie startowym: osobno „Poziom ogólny” i „Pakiet lotniczy” (wspólne pole `state.level`; poziomy CEFR rozpoznawane wzorcem /^[ABC][12]$/).
- Kategoria: słówka / zwroty / oba. Kierunek: EN→PL, PL→EN, mieszany.
- Tryby: wpisywanie (z podpowiedzią, tolerancja literówek i braku polskich znaków, rozwijanie skrótów I'm/it's…), wybór 1 z 4, łączenie par (5 na rundę, 3 rundy), mówienie (Web Speech API; fallback: samoocena).
- Wymowa (🔊) przez syntezę mowy en-GB. Powtórki: system pudełek Leitnera (0–5) w localStorage, klucz `slowka-en-v1`; błędne słowa losowane częściej. Wynik + „Powtórz błędy”.
- Skróty na komputerze: Enter = dalej, 1–4 = wybór odpowiedzi.

## Podgląd
Artefakt (bez mikrofonu i trybu offline – ograniczenia piaskownicy): https://claude.ai/artifact/C9fis8Da9vLwLxKgAtYS9z

## Pomysły na rozwój
- Własne listy słówek (import CSV / wklejanie), np. z dokumentów operacyjnych Mario.
- Ćwiczenie dekodowania całych depesz METAR/TAF i NOTAM.
- Zdania w kontekście, ćwiczenie słuchania (dyktando), codzienna seria i cel dzienny.
- Synchronizacja postępu między komputerem a iPhonem (np. eksport/import kodu lub mały backend).

## Wdrożenie
- Repo: https://github.com/mtu1248/slowka-en (publiczne, gałąź main, GitHub Pages z root).
- Adres aplikacji: https://mtu1248.github.io/slowka-en/
- Claude ma dostęp przez aplikację Claude na GitHubie i wypycha zmiany bezpośrednio na main. Ręczna ścieżka (README, opcja B) pozostaje jako zapas.
