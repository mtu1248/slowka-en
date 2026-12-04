# Słówka EN – instrukcja wgrania na GitHub i iPhone'a

Aplikacja to kilka zwykłych plików (strona WWW). GitHub Pages hostuje je za darmo pod adresem
`https://TWOJ-LOGIN.github.io/slowka-en/`, a iPhone instaluje ją z Safari jak aplikację.

---

## Opcja A (polecana na przyszłość): podłącz GitHub do Claude

Wtedy to ja zakładam repozytorium i wgrywam każdą nową wersję, a Ty nic nie przeklejasz.

1. Wejdź na https://claude.ai/connect-github i zaloguj się kontem GitHub, potwierdź dostęp.
2. Zainstaluj aplikację Claude na GitHubie: https://github.com/apps/claude/installations/select_target
   → wybierz swoje konto → „All repositories” (albo tylko wybrane) → Install.
3. Napisz w wątku „GitHub podłączony”. Założę repo `slowka-en`, wgram pliki i włączę Pages,
   a przy kolejnych zmianach będę je tylko aktualizować.

---

## Opcja B: ręcznie przez stronę github.com (bez instalowania czegokolwiek)

### 1. Przygotuj pliki
1. Pobierz `slowka-en.zip` i **rozpakuj** go na komputerze (dwuklik na Macu / „Wyodrębnij wszystko” na Windows).
2. W folderze powinny być pliki `index.html`, `words.js`, `aviation.js`, `manifest.json`, `sw.js`, ikony,
   `README.md`, `CLAUDE.md` oraz folder `lex` (wgraj go razem z zawartością – przeciągnij cały folder).
   Na GitHub wgrywasz **pliki z folderu, nie samego ZIP-a** – to najczęstszy błąd.

### 2. Utwórz repozytorium (raz)
1. Zaloguj się na https://github.com.
2. Prawy górny róg: **+** → **New repository**.
3. Repository name: `slowka-en`. Zaznacz **Public** (darmowe Pages działa tylko z publicznym repo).
4. Nie zaznaczaj nic więcej → **Create repository**.

### 3. Wgraj pliki
1. Na stronie nowego repo kliknij link **uploading an existing file**
   (albo później: **Add file → Upload files**).
2. Zaznacz w folderze wszystkie pliki i folder `lex` i przeciągnij je na stronę.
3. Na dole, w polu opisu wpisz np. `Wersja 1` → **Commit changes**.
4. Pliki muszą leżeć w głównym katalogu repo (`index.html` widoczny od razu na liście, nie w podfolderze).

### 4. Włącz GitHub Pages (raz)
1. W repo: zakładka **Settings** (koło zębate u góry).
2. Menu po lewej: **Pages**.
3. „Build and deployment” → Source: **Deploy from a branch**.
4. Branch: **main**, folder: **/ (root)** → **Save**.
5. Odczekaj 1–3 minuty i odśwież stronę – pojawi się „Your site is live at https://TWOJ-LOGIN.github.io/slowka-en/”.
   Postęp widać też w zakładce **Actions** (zielony ✓ = gotowe).

### 5. Zainstaluj na iPhonie
1. Otwórz adres strony w **Safari** (nie w Chrome – tylko Safari instaluje aplikacje na iOS).
2. Przycisk **Udostępnij** (kwadrat ze strzałką) → **Do ekranu początkowego** → **Dodaj**.
3. Ikona „Słówka EN” pojawi się na ekranie i działa także bez internetu.
4. Tryb „Mówienie”: przy pierwszym użyciu zezwól na mikrofon. Wymaga włączonego dyktowania
   (Ustawienia → Ogólne → Klawiatura → Dyktowanie). Jeśli w aplikacji z ekranu początkowego
   mikrofon nie ruszy, otwórz ten sam adres w Safari – tam działa zawsze.

Na komputerze po prostu otwórz adres w przeglądarce (Chrome/Edge pozwalają też „Zainstaluj aplikację” – ikona w pasku adresu).

---

## Aktualizacja do nowej wersji (ręcznie)
1. Rozpakuj nowy ZIP.
2. W repo: **Add file → Upload files** → przeciągnij **wszystkie** pliki. GitHub nadpisze stare pliki o tych samych nazwach.
3. Opis np. `Wersja 2` → **Commit changes**. Po 1–3 minutach strona się zaktualizuje.
4. Na iPhonie: otwórz aplikację, zamknij ją (przesuń w górę w przełączniku aplikacji) i otwórz ponownie –
   pobierze nową wersję. Postęp nauki zostaje.

Jeśli po aktualizacji coś nie działa: sprawdź, czy `index.html` jest w głównym katalogu repo, a nie w podfolderze
(np. `slowka-en/index.html`). Jeśli jest w podfolderze, usuń ten folder i wgraj pliki jeszcze raz bezpośrednio.

---

Postęp nauki zapisuje się lokalnie na każdym urządzeniu osobno (komputer i iPhone liczą się oddzielnie).
