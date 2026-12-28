# Guild Wars 2 po polsku

**[Pobierz instalator 2.5 dla Windows x64 (EXE, 147,2 MiB)](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.5/GW2-PL-2.5-Instalator.exe)** · [Strona projektu](https://wonsz225.github.io/Guild-Wars-2-spolszczenie/) · [Wszystkie wydania](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases)

Fanowskie tłumaczenie interfejsu, dialogów, zadań i opisów. Moduł **Polski 2.5 (nazwy EN)** tłumaczy lokalnie. W paczce są słowniki, model i środowisko Python. Nie musisz podawać klucza API.

## Instalacja

Instalator 2.5 zawiera pełny moduł i pobiera brakujące dodatki. Przy aktualizacji zachowuje Twoje poprawki i ustawienia liter. [Pobierz instrukcję instalacji](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.5/INSTRUKCJA_2.5.txt).

1. Zamknij grę i tłumacza. [Pobierz instalator](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.5/GW2-PL-2.5-Instalator.exe) i sprawdź jego [sumę SHA-256](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.5/SHA256.txt) poleceniem `Get-FileHash .\GW2-PL-2.5-Instalator.exe -Algorithm SHA256`. Plik jest niepodpisany. Wymaga .NET Framework 4.8 i 400 MiB wolnego miejsca.
2. Uruchom instalator i sprawdź folder gry lub wskaż `Gw2-64.exe`. W Steam wybierz **Zarządzaj → Przeglądaj pliki lokalne**.
3. Zostaw zaznaczone **Pobierz i zainstaluj brakujące dodatki z GitHuba** i kliknij **Zainstaluj**. Kreator pobierze tylko brakujące pliki z oficjalnych wydań [Nexus 2026.12.8.1165](https://github.com/RaidcoreGG/Nexus/releases/tag/v2026.12.8.1165) i [Text Translator 0.2.0](https://github.com/ideka/text-translator-public/releases/tag/v0.2.0), do 14,4 MiB. Przed instalacją sprawdzi rozmiar i SHA-256 każdego pliku.
4. Uruchom grę, zapoznaj się z warunkami Nexus i ustaw język tekstów na **English**. Otwórz Nexus (**Ctrl+O**) i włącz **Text Translator**. Na karcie **Modules** wybierz **Polski 2.5 (nazwy EN)**, uruchom moduł i włącz tłumaczenia.
5. Otwórz ekwipunek klawiszem **I**. Nagłówek powinien brzmieć „Ekwipunek”. W razie potrzeby użyj **Refresh Now**.

Jeżeli wystąpi konflikt, sprawdź, do jakiego dodatku należy istniejąca biblioteka. Odznacz pobieranie, aby zainstalować sam moduł PL bez internetu. Do jego działania są wymagane Nexus i Text Translator w wersji 0.2.0 lub nowszej.

Przy aktualizacji instalator przenosi poprzedni moduł wraz z pamięcią podręczną do `Kopie_GW2_PL` w folderze gry. Zachowuje pliki `PL\poprawki.json` i `PL\znaki.txt`. Nowy moduł otrzymuje własną bazę startową. Instalator nie zastępuje bibliotek Nexus ani Text Translator.

## Instalacja ręczna

Do ręcznej instalacji potrzebujesz osobno [Nexus](https://raidcore.gg/gw2/nexus) i [Text Translator](https://github.com/ideka/text-translator-public/releases/latest). Wybierz jeden wariant ZIP. Przed ręczną aktualizacją skopiuj cały folder modułu poza `addons`.

| Plik | Kiedy wybrać |
| --- | --- |
| [Aktualizacja z 2.4.4 (ZIP, 15,2 MiB)](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.5/GW2-PL-2.5-aktualizacja.zip) | Chcesz zachować dotychczasowy `cache.db`. Postępuj zgodnie z plikiem `AKTUALIZACJA.txt`. |
| [Pełny moduł (ZIP, 147,1 MiB)](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.5/GW2-PL-2.5.zip) | Chcesz skopiować pliki samodzielnie. Instrukcja jest w `Dokumentacja\INSTRUKCJA_PL.txt`. |

## Co zmieniło się w 2.5

W wersji 2.5 poprawiliśmy **10 532 wpisy** obejmujące 7 092 różne teksty. Przeredagowaliśmy dialogi, listy i wpisy w kronice. W opisach umiejętności doprecyzowaliśmy zasięg ataków, czas działania efektów i liczbę ładunków. Ujednoliciliśmy też nazwy na pasku umiejętności i w podpowiedziach. 23 wpisy wymagają potwierdzenia kontekstu w grze i pozostają w oryginale. Testy przeprowadziliśmy na kopiach modułu, bez uruchamiania gry.

[Raport dotyczący spolszczenia 2.5](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.5/RAPORT_2.5.txt) · [Sumy SHA-256 wszystkich plików wydania](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.5/SHA256.txt)

Przykładowy układ plików po instalacji

```text
Guild Wars 2/
├── Gw2-64.exe
├── d3d11.dll
└── addons/
    ├── text_translator.dll
    └── text_translator/
        └── modules/
            └── local_translator_pl_21/
                ├── module.toml
                ├── PL/
                ├── Sprawdz_PL.cmd
                └── pozostałe pliki modułu
```

## Ważne ustawienia

- **Polskie litery.** Tryb zgodny usuwa znaki diakrytyczne z liter ą, ć, ę, ł, ń, ś, ź i ż. Zachowuje ó i Ó. Gdy gra jest zamknięta, otwórz `Polskie_znaki.cmd`. Opcja 1 włącza pełne polskie znaki, opcja 6 przywraca tryb zgodny.
- **Angielskie nazwy.** Moduł zachowuje rozpoznane nazwy miejsc, broni, towarzyszy, narzędzi do zbierania zasobów i danych, surowców, materiałów, receptur, profesji rzemieślniczych, run, przynęt, dodatków, przeciwników i lochów.
- **Ręczna wymiana pełnego modułu.** Przed wymianą przenieś dotychczasowy folder modułu poza `addons`. Zachowaj `PL\poprawki.json` i `PL\znaki.txt`.
- **Test.** Przy zamkniętej grze uruchom `Sprawdz_PL.cmd` w folderze modułu.
- **Odinstalowanie.** Wyłącz moduł, zamknij grę i przenieś `local_translator_pl_21` poza `addons`. Możesz przywrócić poprzedni folder z kopii.

## Informacje o projekcie

Nieoficjalny projekt fanowski, niezwiązany z ArenaNet ani NCSOFT. Zawiera tłumaczenia maszynowe i może zawierać błędy. Nie zmienia dubbingu ani tekstu na grafikach. Źródła, licencje i listy zachowywanych nazw znajdują się w archiwum, w katalogu `Dokumentacja`.
