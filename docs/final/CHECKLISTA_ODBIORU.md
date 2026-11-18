# RoomBook — checklista odbioru

Uzupełnij kto, kiedy i w jakim środowisku wykonał kontrolę. Zapisuj rzeczywisty rezultat lub przyczynę blokady, zgodnie z [protokołem TC-24…26](../tests/PROTOKOL_RECZNY.md).

## Przed oddaniem

- [ ] Przejrzeć [audyt 11 kryteriów](AUDYT_KONCOWY.md) i rozstrzygnąć HIGH z pełnego npm audit. Po zmianie zależności ponowić audyty, build, Vitest i oba E2E.
- [ ] Po zaakceptowaniu zmian sprawdzić w GitHub Actions dokładny SHA i `quality`, `e2e (chromium)`, `e2e (firefox)`.
- [ ] Potwierdzić, że prowadzący ma dostęp do kodu, dokumentacji i historii. Każdy członek potwierdza własne konto GitHub i rzeczywisty wkład w commitach.
- [ ] Wyrenderować i obejrzeć UC, AD-01…03, oba C4, klasy, SD-01…03 i ERD. Zweryfikować czytelność i zgodność strzałek oraz moment weryfikacji HMAC w SD-03.
- [ ] Przeprowadzić niezależny przegląd etapu 12 przed odbiorem.

Przykład eksportu do folderu poza repo, po wskazaniu lokalnego JAR PlantUML i dostępnego Graphviz. Z katalogu głównego:

```powershell
$jar = 'C:\narzedzia\plantuml.jar'
$out = Join-Path $env:TEMP ('roombook-diagrams-' + [guid]::NewGuid())
$files = Get-ChildItem docs -Recurse -Filter '*.puml' | Select-Object -ExpandProperty FullName
java '-Djava.awt.headless=true' -jar $jar -charset UTF-8 -failfast2 -tsvg -o $out $files
```

Sprawdź kod wyjścia i otwórz każde SVG z katalogu eksportu. Błąd Graphviz lub biblioteki C4 odnotuj przy odpowiednim diagramie.

## Przed prezentacją

- [ ] Sprawdzić Node 24.x/npm 11.x, dostępność portów, przygotować osobną migrowaną bazę i sprawdzić oba adresy health.
- [ ] Przećwiczyć logowanie obydwu ról i pełny [scenariusz](SCENARIUSZ_PREZENTACJI.md). Przygotować wolne, zajęte i kolidujące sloty z właściwymi datami.
- [ ] Przygotować lokalne kopie diagramów i raportu oraz stabilne Chrome i Firefox. Ukryć hasła, cookie, tokeny i lokalne pliki z sekretami.

## Ręczne TC-24…26 — otwarte

- [ ] TC-24 STUDENT: tylko klawiatura. Zaloguj się, przejdź kalendarz i formularze 45/90, Escape w dialogu, historia, anulowanie, logout.
- [ ] TC-24 ADMIN: tylko klawiatura. Sale i błąd duplikatu, blokada z podglądem, anulowanie, rezerwacja dla studenta, wylogowanie. W obu rolach sprawdź widoczny fokus, Tab/Shift+Tab, Enter/Space, Escape, brak pułapki i powrót fokusu.
- [ ] TC-25 stabilny Chrome: zapisz pełną wersję, sprawdź UC-01…08 i odmowy obu ról.
- [ ] TC-25 stabilny Firefox: zapisz pełną wersję, powtórz UC-01…08 i odmowy obu ról.
- [ ] TC-26: 28 kombinacji z tabeli poniżej, w osobnej bazie. Sprawdź kontrast, czytelność długich komunikatów, zawijanie, kalendarz, formularze i dialogi, brak poziomego przewijania całej strony i zapamiętanie motywu po odświeżeniu.

| Widok                         | 375 jasny | 375 ciemny | 1280 jasny | 1280 ciemny |
| ----------------------------- | --------- | ---------- | ---------- | ----------- |
| UI-01 Logowanie               | ☐         | ☐          | ☐          | ☐           |
| UI-02 Kalendarz               | ☐         | ☐          | ☐          | ☐           |
| UI-03 Moje rezerwacje         | ☐         | ☐          | ☐          | ☐           |
| UI-04 Sale                    | ☐         | ☐          | ☐          | ☐           |
| UI-05 Rezerwacje admina       | ☐         | ☐          | ☐          | ☐           |
| UI-06 Blokady                 | ☐         | ☐          | ☐          | ☐           |
| UI-07 Rezerwacja dla studenta | ☐         | ☐          | ☐          | ☐           |

Zapis wykonania: `data / wykonawca / system / przeglądarka i wersja / TC i wariant / oczekiwany / uzyskany / PASS, FAIL lub BLOCKED`.
