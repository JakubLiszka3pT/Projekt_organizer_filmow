# MovieList

MovieList to strona, na której można wyszukiwać filmy i seriale, sprawdzać ich opisy, oceny oraz dowiedzieć się, gdzie można je obejrzeć w Polsce. Wszystkie informacje o produkcjach są pobierane z TMDB API.

**Link do działającej strony:** [MovieList](https://projekt-organizer-filmow.vercel.app)

## Co można zrobić w aplikacji

- Sprawdzić najpopularniejsze filmy i seriale w danym tygodniu.
- Wyszukać film lub serial podczas wpisywania jego tytułu.
- Przeglądać filmy i seriale dostępne w Polsce w ramach abonamentu.
- Filtrować filmy i seriale według gatunku.
- Wczytać kolejne produkcje przyciskiem „Pokaż więcej”.
- Sprawdzić szczegóły produkcji, np. opis, ocenę, datę premiery czy gatunki.
- Zobaczyć, na jakich platformach streamingowych można obejrzeć daną produkcję.
- Sprawdzić filmy aktualnie w kinach i nadchodzące premiery.
- Wypełnić formularz kontaktowy i sprawdzić, czy dane zostały poprawnie wpisane. Formularz nie wysyła wiadomości.
- Korzystać ze strony na komputerze i tablecie. Podczas pobierania danych wyświetla się komunikat o ładowaniu, a w razie problemu aplikacja pokazuje błąd.

## Technologie wykorzystane w projekcie

| Technologia | Do czego służy w projekcie? |
| --- | --- |
| React | Pozwala podzielić stronę na mniejsze komponenty i aktualizować widok po zmianie danych. |
| JavaScript i JSX | Odpowiadają za działanie aplikacji, pobieranie danych, filtrowanie i sprawdzanie formularza. |
| React Router DOM | Pozwala przechodzić między podstronami bez przeładowywania całej strony oraz pobierać ID produkcji z adresu. |
| Bootstrap | Ułatwia tworzenie kart, przycisków, formularzy i układu strony na różnych ekranach. |
| CSS | Służy do ustawiania własnych kolorów, odstępów i wyglądu elementów. |
| Vite | Pozwala szybko uruchomić projekt lokalnie i przygotować go do publikacji. |
| TMDB API | Dostarcza informacje o filmach, serialach, plakatach i platformach streamingowych. |
| Git i GitHub | Służą do zapisywania zmian i przechowywania kodu projektu. |
| Vercel | Pozwala udostępnić działającą stronę w internecie. |

## Jak uruchomić projekt

Do uruchomienia projektu na swoim komputerze potrzebne są Node.js, npm, Git oraz klucz API TMDB.

### 1. Pobranie projektu

Otwórz terminal i wpisz:

```bash
git clone https://github.com/JakubLiszka3pT/Projekt_organizer_filmow.git
cd Projekt_organizer_filmow
```

Jeżeli repozytorium jest prywatne, trzeba mieć do niego dostęp.

### 2. Instalacja bibliotek

```bash
npm install
```

### 3. Dodanie klucza API

Klucz można uzyskać po założeniu konta w [TMDB](https://www.themoviedb.org/settings/api).

W głównym folderze projektu (obok `package.json`) utwórz plik `.env.local` i wpisz:

```env
VITE_TMDB_API_KEY=twoj_klucz_api
```

Zamiast `twoj_klucz_api` wstaw swój klucz. W kodzie jest on odczytywany przez `import.meta.env.VITE_TMDB_API_KEY`.

Plik `.env.local` nie jest dodawany do repozytorium dzięki `.gitignore`. Nie oznacza to jednak, że klucz jest całkowicie ukryty – można go odczytać z aplikacji działającej w przeglądarce.

### 4. Uruchomienie strony

```bash
npm run dev
```

Następnie otwórz adres podany w terminalu, zwykle `http://localhost:5173`.

### 5. Wersja gotowa do publikacji

```bash
npm run build
npm run preview
```

Pierwsze polecenie tworzy folder `dist` z gotową aplikacją, a drugie pozwala ją sprawdzić lokalnie.

Na Vercelu klucz API jest ustawiony w zmiennych środowiskowych projektu. Plik `vercel.json` sprawia, że podstrony działają również po odświeżeniu przeglądarki.

## Zrzuty ekranu

### Strona główna

![Strona główna MovieList](movielist\src\docs\screenshot\Home.png)

### Lista filmów z filtrem gatunków

![Katalog filmów z filtrem gatunków](movielist\src\docs\screenshot\Movies.png)

## Struktura projektu

Poniżej znajduje się uproszczona struktura projektu. Nie ma tu wszystkich plików CSS ani plików konfiguracyjnych.

```text
Projekt_organizer_filmow/
├── public/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── Footer.jsx
│   │   ├── FilmCard.jsx
│   │   ├── GenreFilter.jsx
│   │   ├── SearchBar.jsx
│   │   └── WatchProviders.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Movies.jsx
│   │   ├── Series.jsx
│   │   ├── Moviedetails.jsx
│   │   ├── SeriesDetails.jsx
│   │   ├── New.jsx
│   │   ├── Contact.jsx
│   │   └── detailsStyle.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── doc/
│   └── screenshot/
│       ├── Home.png
│       └── Movies.png
├── .gitignore
├── index.html
├── package.json
├── vercel.json
└── README.md
```

- `components/` – elementy, których można używać w różnych miejscach strony.
- `pages/` – poszczególne podstrony aplikacji.
- `public/` – miejsce na pliki statyczne.
- `doc/screenshot/` – zrzuty ekranu aplikacji do dokumentacji.
- `main.jsx` – uruchamia aplikację i zawiera adresy podstron.
- `App.jsx` – zawiera nawigację, stopkę i miejsce na aktualnie otwartą podstronę (`Outlet`).
- `vercel.json` – konfiguracja hostingu.

## Schemat komponentów

```text
main.jsx (RouterProvider)
└── App
    ├── Navigation
    ├── Outlet (aktualna podstrona)
    │   ├── Home
    │   │   ├── SearchBar
    │   │   │   └── FilmCard
    │   │   └── FilmCard
    │   ├── Movies
    │   │   ├── GenreFilter
    │   │   └── FilmCard
    │   ├── Series
    │   │   ├── GenreFilter
    │   │   └── FilmCard
    │   ├── MovieDetails
    │   │   └── WatchProviders (warunkowo)
    │   ├── SeriesDetails
    │   │   └── WatchProviders
    │   ├── New
    │   │   └── FilmCard
    │   └── Contact
    └── Footer
```

`Outlet` wyświetla podstronę pasującą do aktualnego adresu. Nawigacja i stopka są takie same na wszystkich podstronach, więc nie trzeba umieszczać ich w każdym pliku osobno.

## Jak działają najważniejsze komponenty

### FilmCard

Odpowiada za wyświetlanie jednej karty filmu lub serialu. Dostaje dane przez propsy, więc nie musi sam pobierać ich z API. Dzięki temu można używać tej samej karty na różnych podstronach.

Przykłady użycia:

```jsx
<FilmCard movie={movie} />
<FilmCard movie={show} type="tv" />
<FilmCard movie={movie} fromNew={true} />
```

`type` określa, czy jest to film, czy serial. Na tej podstawie wybierany jest link do szczegółów. `fromNew` informuje, że użytkownik wszedł w szczegóły z zakładki „Nowości”.

### GenreFilter

Pobiera listę gatunków z API i pokazuje je w rozwijanym polu. Po wybraniu gatunku zmienia się stan w `Movies` lub `Series`, a aplikacja pobiera od nowa pasujące produkcje.

```jsx
<GenreFilter apiKey={apiKey} type="movie" genre={genre} setGenre={setGenre} />
```

### SearchBar

Wyszukiwarka zaczyna działać po wpisaniu co najmniej dwóch znaków. Wyszukuje produkcje przez TMDB API, ale korzysta też z dodatkowej listy popularnych filmów i seriali. Sprawdza zarówno zwykły, jak i oryginalny tytuł, niezależnie od wielkości liter. Porównuje też ID i typ produkcji, żeby nie pokazywać tej samej pozycji dwa razy.

```jsx
<SearchBar query={query} setQuery={setQuery} apiKey={apiKey} />
```

Wpisywany tekst jest przechowywany w `Home.jsx`, żeby podczas wyszukiwania można było ukryć listy popularnych produkcji i pokazać wyniki.

### WatchProviders

Pobiera informacje o tym, gdzie można obejrzeć dany film lub serial. Z odpowiedzi API wybiera `PL`, czyli Polskę, i `flatrate`, czyli dostępność w ramach abonamentu. Następnie wyświetla nazwy i logotypy platform.

```jsx
<WatchProviders id={id} type="movie" />
```

### Contact

Zawiera formularz kontaktowy. Funkcja `handleSubmit` zatrzymuje domyślne wysłanie formularza, sprawdza, czy pola nie są puste i czy adres e-mail pasuje do regexa. Jeżeli wszystko się zgadza, pojawia się komunikat i formularz jest czyszczony. Nie ma tutaj faktycznego wysyłania wiadomości.

## Jak aplikacja korzysta z API

Dane są pobierane z TMDB za pomocą `fetch` i metody GET. `async/await` pozwala poczekać na odpowiedź, a `response.json()` odczytuje dane z odpowiedzi. Dane są zapisywane przez `useState`, natomiast `useEffect` uruchamia pobieranie, np. po wejściu na podstronę lub zmianie gatunku.

| Adres API (endpoint) | Co pobiera? |
| --- | --- |
| `/trending/movie/week`, `/trending/tv/week` | Popularne filmy i seriale. |
| `/discover/movie`, `/discover/tv` | Listy produkcji, wyniki filtrowania i kolejne strony. |
| `/genre/{type}/list` | Gatunki filmów lub seriali. |
| `/search/multi` | Wyniki wyszukiwania. |
| `/movie/{id}`, `/tv/{id}` | Szczegóły wybranej produkcji. |
| `/{type}/{id}/watch/providers` | Informacje o platformach streamingowych. |
| `/movie/now_playing`, `/movie/upcoming` | Filmy aktualnie w kinach i nadchodzące premiery. |

Aplikacja nie ma własnego backendu ani bazy danych. Nie korzysta też z metody POST.

## Najtrudniejsze rzeczy podczas tworzenia aplikacji

### Wyszukiwanie po fragmencie tytułu

Samo wyszukiwanie przez TMDB nie zawsze dawało oczekiwane wyniki po wpisaniu kawałka tytułu, np. `aven`. Dlatego powstała dodatkowa lista maksymalnie około 400 popularnych filmów i seriali. Za pomocą `toLowerCase()` i `includes()` można sprawdzić, czy ich tytuły zawierają wpisany tekst. Pasujące pozycje są łączone z wynikami z API.

### Powtarzające się filmy

Przy wczytywaniu kolejnych stron i łączeniu wyników wyszukiwania mogą pojawić się powtórzenia. Za pomocą `some()` sprawdzane jest, czy produkcja znajduje się już na liście. Dopisywane są tylko nowe pozycje.

### Różnice między filmami a serialami

TMDB zwraca różne nazwy pól dla filmów i seriali. Na przykład film ma `title`, a serial `name`. Podobnie jest z datą premiery. W `FilmCard` operator `||` pozwala wybrać odpowiednią wartość, dzięki czemu jedna karta obsługuje oba typy produkcji.

### Powrót do zakładki „Nowości”

Po wejściu w szczegóły filmu z nowości przycisk powrotu kierował do zwykłego katalogu filmów. Rozwiązaniem było przekazanie `fromNew` przez `state` w komponencie `Link` i odczytanie tej wartości przez `useLocation()`. Dzięki temu przycisk prowadzi do nowości, a sekcja „Gdzie obejrzeć?” jest wtedy ukryta.

### Klucz API i hosting

Klucz został przeniesiony do `.env.local`, żeby nie zapisywać go bezpośrednio w plikach kodu na GitHubie. Na Vercelu trzeba było ustawić tę samą zmienną środowiskową. Plik `vercel.json` rozwiązuje problem odświeżania podstron na hostingu.

## Znane ograniczenia aplikacji

- Dodatkowa lista używana do wyszukiwania fragmentów tytułów nie zawiera całej bazy TMDB. Pozostałe wyniki zależą od wyszukiwarki API.
- Pobranie tej listy wymaga do 20 zapytań API, więc przy wolnym internecie może trochę potrwać.
- Informacje o platformach i premierach zależą od aktualności danych TMDB i JustWatch. Nowości nie są dokładnym repertuarem konkretnych kin.
- Aplikacja nie ma ustawionego własnego limitu czasu oczekiwania na odpowiedź API. Jeśli API długo nie odpowiada, komunikat o ładowaniu może się długo wyświetlać.
- Formularz kontaktowy sprawdza dane, ale nie wysyła wiadomości.
- Wygląd strony został dopracowany głównie na komputerach i tabletach, a nie na telefonach.

## Co można dodać w przyszłości

- Własną listę filmów i seriali do obejrzenia, zapisywaną w `localStorage`.
- Filtrowanie według platform streamingowych i sortowanie wyników.
- Ulepszenie wyszukiwarki, żeby wysyłała mniej zapytań do API podczas wpisywania tytułu.
- Lepsze dostosowanie strony do telefonów.
- Podłączenie formularza do backendu, żeby można było wysyłać prawdziwe wiadomości.
