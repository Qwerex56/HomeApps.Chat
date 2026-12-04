# HomeApps.Chat

Plugin „Czat” dla [HomeApps](../HomeApps): rozmowa całego domu, pokoje wybranych osób i rozmowy 1:1, tekst w
Markdownie, zdjęcia i filmy (do 30 s i 20 MB). Żyje poza repo HomeApps i korzysta z jego kitu (paczki `HomeApps.*`
z lokalnego feedu) oraz kontraktu pluginów (`docs/plugins.md` w HomeApps). Plan i decyzje: [docs/plan.md](docs/plan.md).

## Stan

| Etap | Co | Stan |
|---|---|---|
| C1 `chat/domain` | `Conversation` (dom, pokoje, 1:1), `Message`, `Attachment`, `ReadMarker` + testy | gotowe |
| C2 `chat/api` | Application, Infrastructure, Api (port 5410), hub SignalR, media | gotowe |
| C3 `chat/web` | UI pluginu (`src/Chat.Web`) i widżet | gotowe |
| C4 `chat/docker` | obraz z `ffmpeg`, `compose.yaml`, wolumin `chat_media` | gotowe |
| C5 `chat/mcp` | narzędzia MCP dla JARVIS-a (etap J1 planu JARVIS-a, kit 2.3.0) | gotowe |
| S6 `household-events` | Karta „Zatwierdź / Odrzuć” automatyzacji w „Dom” (tylko Admin domu); wymaga kontraktów `AutomationApproval*` z kitu HomeApps | gotowe |
| J3 `chat/assistant` | `@Jarvis` w rozmowach domu i pokojach (etap J3 planu JARVIS-a) | gotowe |

## Wymagania

- .NET SDK 10
- Kit HomeApps **2.2.0** w lokalnym feedzie: w repo HomeApps uruchom `scripts/pack.sh`
  (pakuje do `~/.homeapps/packages`, z którego czyta `nuget.config` tego repo).

## Budowanie i testy

```bash
dotnet test
```

Testy API potrzebują Dockera (Postgres z Testcontainers) i `ffmpeg`/`ffprobe` na `PATH` (`brew install ffmpeg`).

## UI (`src/Chat.Web`)

Vue wg `docs/plugins.md` HomeApps („UI”): strona czatu i widżet „Czat” (tylko strona domu). Zbudowany moduł leży w
`src/Chat.Api/wwwroot/ui` i jest w repo, więc sam .NET wystarcza do uruchomienia. Po zmianach w UI:

```bash
cd src/Chat.Web
npm install
npm test        # vitest: Markdown, oś czasu, sprawdzanie plików
npm run build   # vue-tsc + vite → ../Chat.Api/wwwroot/ui
```

Rozmowę na ekranie trzyma adres (`/homes/{hid}/apps/chat?c={cid}`), tam też prowadzi powiadomienie.

## Uruchomienie obok HomeApps (Docker)

Krok po kroku, z kopiami zapasowymi: `docs/plugin-chat.md` w HomeApps. W skrócie (obok katalogu `HomeApps`):

```bash
ln -s ../HomeApps/.env .env                       # raz; w tym .env także CHAT_MEDIA_SIGNING_KEY
docker compose -f compose.yaml up -d --build      # obraz z ffmpeg, baza homeapps_chat, wolumin homeapps_chat_media
```

oraz `chat` w `HOMEAPPS_PLUGINS` i `docker compose -f compose.prod.yaml up -d web` w HomeApps.

## Uruchomienie w dev

`dotnet run --project src/Chat.Api` startuje na `http://localhost:5410` (Postgres i RabbitMQ z `compose.yaml` HomeApps,
Auth na 5100, Households na 5300). Pliki trafiają do `src/Chat.Api/media/`, klucz podpisu linków jest w
`appsettings.Development.json`; w produkcji `Chat__Media__SigningKey` (C4: `CHAT_MEDIA_SIGNING_KEY` w `.env`).

## API w skrócie

Wszystko pod `/plugins/chat/api/households/{hid}` (tabela w [planie, sekcja 6](docs/plan.md)):
`conversations` (lista z licznikami, `direct`, `read`, `mute`, `messages` z `before`/`after`), `rooms` (zakładanie,
nazwa, uczestnicy, `leave` z `successorId`, `archive`), `messages/{id}` (edycja, usunięcie, `reactions/{emoji}`),
`attachments` (multipart, odpowiedź `202`, potem `AttachmentChanged`), `unread`, `storage`. Pliki:
`/plugins/chat/media/{id}/{original|preview|thumb}?exp=&sig=` (bez tokenu, z podpisem, `Range`).

Hub `/plugins/chat/hub` (`?access_token=`): `Watch(householdId)`, `Open(conversationId?)`, `Typing(householdId,
conversationId)`; do klienta idą małe sygnały z samymi id: `MessageSent`, `MessageEdited`, `MessageDeleted`,
`ReactionChanged`, `ReadMarkerMoved`, `ConversationChanged`, `AttachmentChanged`, `Typing`, `AccessChanged`,
`AssistantWorking`.

## MCP (`/plugins/chat/mcp`, HomeApps 2.3.0+)

Dla JARVIS-a i innych klientów MCP, z tokenem osoby (też delegowanym), te same sprawdzenia uprawnień co API. Dom i
rozmowę podaje się nazwą (bez względu na wielkość liter) albo id: „Dom”, nazwa pokoju albo imię osoby (rozmowa 1:1).
Nazwa pasująca do kilku rozmów daje listę do wyboru zamiast zgadywania. Odpowiedzi to czysty tekst bez Markdownu,
czas w lokalnej strefie serwera. Czytanie niczego nie oznacza jako przeczytane (do tego jest `mark_read`).

| Narzędzie | Argumenty | Co |
|---|---|---|
| `send_message` | `text`, `to?` (osoba, pokój, domyślnie „Dom”), `household?` | wysyła z `SentVia = Mcp`; rozmowę 1:1 zakłada, gdy jej nie ma; w UI dopisek „przez JARVIS-a” |
| `unread_summary` | `household?` (pominięty = wszystkie domy z włączonym czatem) | rozmowy z nieprzeczytanymi i do 10 najnowszych cudzych wiadomości z każdej |
| `read_conversation` | `with?` (domyślnie „Dom”), `limit?` (1–100, domyślnie 20), `household?` | ostatnie wiadomości, od najstarszej, z opisem załączników („zdjęcie 1600×1200”) |
| `conversations` | `household?` | rozmowy osoby („Dom”, pokoje, 1:1) z liczbą nieprzeczytanych i czasem ostatniej wiadomości (tylko odczyt) |
| `mark_read` | `with?` (domyślnie „Dom”), `household?` | oznacza rozmowę jako przeczytaną do najnowszej wiadomości, gdy osoba o to prosi |

Gość czyta od dnia dołączenia i nie pisze. Limit wiadomości na minutę (`Chat:RateLimits`) dotyczy API, nie MCP:
JARVIS ma własne limity. Ręcznie: MCP Inspector, Streamable HTTP `http://localhost:5410/plugins/chat/mcp`, nagłówek
`Authorization: Bearer <token z przeglądarki>`.

## Zdarzenia na busie domu (HomeApps 3.1+)

Manifest ogłasza w `events.publishes` dwie wiadomości (`HomeApps.Chat.Contracts`), które JARVIS przenosi na bus zdarzeń
domu (tylko identyfikatory, treść czyta się narzędziami z własnymi prawami):

- `MessagePosted` (`message_posted`): ktoś napisał w „Dom”; zdarzenie domu dla domowników.
- `MessageReceived` (`message_received`): wiadomość w pokoju albo rozmowie 1:1, osobno dla każdego uczestnika poza
  autorem (`userId` = odbiorca), więc to zdarzenie jego konta i nikt inny go nie widzi.

Wiadomości JARVIS-a (odpowiedzi w czacie) nie są ogłaszane.

## JARVIS w czacie (HomeApps 2.3.0+, plan JARVIS-a sekcja 5)

- Włącznik domu „JARVIS w czacie” (`GET/PUT settings` `{assistant}`, zmienia uprawnienie `chat.settings`, domyślnie
  Admin); domyślnie wyłączony. Na liście rozmów pod spodem, tylko dla tych, którzy mogą go zmienić.
- Budzi go wiadomość z `@Jarvis` (osobne słowo, dowolna wielkość liter, nie w kodzie ani cytacie) albo odpowiedź na jego
  wiadomość, w „Dom” i pokojach, nigdy w rozmowach 1:1 ani z wiadomości wysłanych przez MCP. Czat wysyła
  `AssistantInvoked` (kanał `chat`, `Reference` = `{conversationId}/{messageId}`, 10 poprzednich wiadomości jako
  kontekst, czysty tekst z imionami).
- `AssistantWorking` pokazuje „JARVIS pisze…”; `AssistantResponded` zapisuje jego wiadomość jako odpowiedź na pytanie
  (autor `Assistant`, id autora = pusty GUID), z kartą akcji. Powtórzona odpowiedź nic nie zmienia; odpowiedź na
  decyzję podmienia linię karty (`MessageEdited`). Bez powiadomień push.
- Karta: przyciski „Potwierdź” / „Anuluj” ma tylko osoba, która pytała
  (`POST messages/{id}/actions/{confirmationId}` `{approve}` → `202`, czat wysyła `AssistantConfirmed`); inni widzą
  stan. W polu pisania `@` podpowiada „Jarvis” (Tab wstawia).

## Karta zatwierdzania automatyzacji (HomeApps 3.0.1+)

- Gdy członek domu zapisze automatyzację, która wymaga zgody Admina, w „Dom” pojawia się karta z nazwą, autorem i opisem
  przepływu. Admin (`chat.moderate`) klika „Zatwierdź” albo „Odrzuć”; decyzja trafia do JARVIS-a
  (`AutomationApprovalSubmitted`), a karta pokazuje, kto zdecydował. Starsza karta tej samej automatyzacji dostaje
  status „Nieaktualne”.
- Kontrakty `AutomationApproval*` pochodzą z HomeApps: po ich zmianie uruchom `scripts/pack.sh` w HomeApps przed
  budowaniem.
- Szczegóły: `docs/plugin-chat.md` i `docs/jarvis.md` w HomeApps.

## Domena w skrócie

- **`Conversation`**: „Dom” (nikogo nie wypisuje, decyduje członkostwo w domu), **pokój** (nazwa do 60 znaków,
  uczestnicy, opiekun: zmienia nazwę, usuwa innych, archiwizuje; dodawać może każdy uczestnik; wyjść może każdy,
  opiekun przy wyjściu wskazuje następcę, ostatni archiwizuje) i **1:1** (jedna na parę osób). Pokoje i 1:1 czytają tylko uczestnicy, także nie Owner domu.
- **`Message`**: Markdown do 4000 znaków zapisany surowo, do 10 załączników, odpowiedź na wiadomość z tej samej
  rozmowy, edycja przez autora zawsze z „(edytowano)”, usunięcie przez autora albo moderatora w rozmowie „Dom”
  (zostaje „Wiadomość usunięta”), reakcje: jedno emoji raz na osobę. `ClientMessageId` chroni przed duplikatem po
  zerwanym połączeniu, `SentVia` przygotowane pod MCP, `Encryption` pod tajne rozmowy po 1.0.
- **`Attachment`**: wgrywany przed wysłaniem, `Pending` → `Ready` (albo `Failed` z kodem powodu) → `Attached`; tylko
  własne i gotowe można wysłać; nieużyty po 24 h do sprzątnięcia.
- **`ReadMarker`**: do której wiadomości ktoś przeczytał rozmowę; tylko do przodu.
- **Gość** czyta, nie pisze; widzi wiadomości od dnia dołączenia do domu, w pokoju od chwili dodania, jeśli później.
