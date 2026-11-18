# RoomBook — scenariusz prezentacji

Przygotuj osobną bazę demonstracyjną na dane fikcyjne. Zostaw produkcyjne lub prywatne pliki SQLite poza pokazem.

1. W katalogu repo sprawdź `node --version` (24.x) i `npm.cmd --version` (11.x). Uruchom `npm.cmd ci`. Skonfiguruj lokalny `.env` z `.env.example` i przygotuj sekrety według [README](../../README.md#środowisko-i-instalacja). Ustaw osobny plik SQLite. Gdy plik jeszcze nie istnieje, utwórz go pustego w wybranym katalogu. Istniejącego pliku nie zastępuj.
2. Uruchom `npm.cmd run db:generate`, `npm.cmd run db:validate`, `npm.cmd run db:migrate`, `npm.cmd run db:seed`, następnie `npm.cmd run dev` w lokalnym terminalu. Domyślny [frontend](http://127.0.0.1:5173/), [API health](http://127.0.0.1:3001/api/health) i [health przez proxy](http://127.0.0.1:5173/api/health). Oczekiwane 200 i `{"status":"ok"}` w obu health. Hasło demonstracyjne wprowadź z lokalnej konfiguracji poza widokiem publiczności.
3. Jeśli frontend wystartuje, a API w trybie watch jest niedostępne, zakończ własny przebieg Ctrl+C. Wykonaj `npm.cmd run build`. W osobnych terminalach w tym samym repo uruchom `npm.cmd run start --workspace @roombook/api` i `npm.cmd run dev --workspace @roombook/web`. Ponownie sprawdź oba health.
4. Konta: STUDENT `anna.nowak@roombook.test`, drugie konto `jan.kowalski@roombook.test`, ADMIN `admin@roombook.test`. Wybierz dzień roboczy z wolnymi godzinami w przyszłości, w ciągu +14 dni; przygotuj niezależny slot do demonstracji anulowań masowych.

## STUDENT — kalendarz, rezerwacja, historia

1. Zaloguj Annę, otwórz kalendarz, wybierz salę i tydzień. Wskaż wolny slot i wyjaśnij oznaczenia zajętości. Potwierdź rezerwację 45 min, która zajmuje godzinny slot. Na innym terminie zacznij rezerwację 90 min od 21:00 lub wcześniej, z dwoma wolnymi slotami. Pokaż oba wpisy w „Moje rezerwacje”. Dla 90 min pokaż brak dopuszczalnego startu o 22:00.
2. Dodaj trzecią przyszłą rezerwację i spróbuj dodać czwartą na wolnym terminie. Oczekuj odmowy limitu i braku wpisu. Przejdź do daty po dziś +14 i pokaż niedostępność zapisu. Podgląd terminu i dostępność kalendarza mogą się zmieniać, więc na pytanie o wyścig wskaż TC-11 oraz test 409 przy nieaktualnym odczycie.
3. W „Moje rezerwacje” otwórz szczegóły i potwierdź anulowanie jednego wpisu. Wpis przechodzi do „Anulowane”, a slot staje się wolny. Pozostaw drugi przyszły wpis jako materiał dla ADMIN. Wyloguj.

## ADMIN — zarządzanie i podpisany podgląd

1. Otwórz listę rezerwacji. Pokaż właściciela, inicjatora, status i ID wpisu z pokazu. W „Sale” dodaj fikcyjny numer, zmień nazwę albo pojemność i pokaż odmowę duplikatu. Na dodanej sali pokaż osobny podgląd dezaktywacji z zerem oraz aktywację.
2. Na istniejącej sali wybierz blokadę kolidującą z przyszłym wpisem. Dialog pokazuje parametry i liczbę anulowań. Przed zgodą porównaj liczbę z ID w liście rezerwacji. Dokładne ID są częścią odpowiedzi API i podpisanego kontekstu, nie listą w dialogu. Tokenów, nagłówków ani sesji nie pokazuj publicznie. Potwierdź. Pokaż blokadę i wpis anulowany z powodem TIME_BLOCKED. Usuń blokadę i pokaż zwolniony slot oraz zachowaną historię.
3. Utwórz rezerwację dla Jana ponad +14 dni na wolnym terminie. Pokaż Jana jako właściciela i admina jako inicjatora. Nakładający się termin nadal jest niedozwolony. Anuluj przyszłą rezerwację z listy i odczytaj przyczynę ADMIN_CANCELLED.

## Dwa przepływy do objaśnienia

- WF-04/06 → UC-03 → AD-01 i SD-01 → BookingService i encje Booking/Room → UI-02 / POST rezerwacji → TC-05…11. C4 pokazuje granice web/API/SQLite, ERD wyjaśnia klucze i historię.
- WF-14 → UC-07 → AD-03 i SD-03 → projektowy TimeBlockService / rzeczywisty AdminService i ERD TimeBlock/Booking → UI-06 / preview i confirm → TC-19/20 i E2E zmiany skutków. Podpis wiąże admina, operację, parametry i dokładne ID; transakcja przelicza zbiór i wycofuje całą operację przy rozbieżności.

Jeśli demo na żywo zawiedzie, pokaż lokalne diagramy i makiety, [audyt z wynikami](AUDYT_KONCOWY.md) i udokumentowany przebieg CI. Powiedz, która część demonstracji jest dziś niedostępna. Gdy zawiedzie Internet, przygotowane lokalnie zależności i plik bazy pozwalają nadal uruchomić demo.
