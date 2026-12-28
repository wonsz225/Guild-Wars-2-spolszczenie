# Guild Wars 2 po polsku

**[Pobierz instalator 2.4.2 dla Windows x64 (EXE, 146,1 MiB)](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.4.2/GW2-PL-2.4.2-Instalator.exe)** · [Strona projektu](https://wonsz225.github.io/Guild-Wars-2-spolszczenie/) · [Wszystkie wydania](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases)

Fanowskie tłumaczenie interfejsu, dialogów, zadań i opisów. Moduł **Polski 2.4.2 (nazwy EN)** tłumaczy lokalnie. W paczce są słowniki, model i środowisko Python. Nie musisz podawać klucza API.

## Instalacja

1. Zamknij grę i tłumacza. Do działania spolszczenia potrzebujesz [Nexus od Raidcore](https://raidcore.gg/gw2/nexus) i [Text Translator od Ideki](https://github.com/ideka/text-translator-public/releases/latest) w wersji 0.2.0 lub nowszej. Te dodatki instaluje się osobno. Jeśli już masz oba, przejdź do kroku 2.
2. [Pobierz instalator](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.4.2/GW2-PL-2.4.2-Instalator.exe). Plik EXE jest niepodpisany. Porównaj wynik polecenia `Get-FileHash .\GW2-PL-2.4.2-Instalator.exe -Algorithm SHA256` z [sumą SHA-256](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.4.2/SHA256.txt). Instalator wymaga .NET Framework 4.8 oraz około 350 MiB wolnego miejsca.
3. Uruchom instalator, sprawdź ścieżkę lub wskaż plik `Gw2-64.exe` i wybierz **Zainstaluj**. W Steam znajdziesz folder gry przez **Zarządzaj → Przeglądaj pliki lokalne**.
4. Ustaw w grze język tekstów **English**. W Nexus włącz **Text Translator**. Na karcie **Modules** wybierz **Polski 2.4.2 (nazwy EN)**, uruchom moduł i włącz wyświetlanie tłumaczeń.
5. Otwórz ekwipunek klawiszem **I**. Nagłówek powinien brzmieć „Ekwipunek”. W razie potrzeby użyj **Refresh Now**.

Przy aktualizacji instalator przenosi poprzedni moduł wraz z pamięcią podręczną do `Kopie_GW2_PL` w folderze gry. Zachowuje pliki `PL\poprawki.json` i `PL\znaki.txt`. Nowy moduł otrzymuje własną bazę startową. Instalator nie zastępuje bibliotek Nexus ani Text Translator.

## Instalacja ręczna

Wybierz jeden wariant. Przed ręczną aktualizacją skopiuj cały folder modułu poza `addons`.

| Plik | Kiedy wybrać |
| --- | --- |
| [Aktualizacja z 2.4 lub 2.4.1 (ZIP, 15,1 MiB)](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.4.2/GW2-PL-2.4.2-aktualizacja.zip) | Chcesz zachować dotychczasowy `cache.db`. Postępuj zgodnie z plikiem `AKTUALIZACJA.txt`. |
| [Pełny moduł (ZIP, 146,0 MiB)](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.4.2/GW2-PL-2.4.2.zip) | Chcesz skopiować pliki samodzielnie. Instrukcja jest w `Dokumentacja\INSTRUKCJA_PL.txt`. |

## Co zmieniło się w 2.4.2

Dodaliśmy instalator i sprawdziliśmy 1 877 wpisów z wersji 2.4. Zmieniło się 611 tekstów z tej listy i 145 powiązanych opisów, razem **756 wpisów**. Dla 23 niejasnych przypadków pozostał oryginał. Testy przeprowadziliśmy na kopiach modułu, bez rozgrywki w kliencie.

[Instrukcja i raport](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.4.2/RAPORT_2.4.2.txt) · [Sumy SHA-256](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.4.2/SHA256.txt)

Przykładowy układ plików po instalacji

```text
Guild Wars 2/
├── Gw2-64.exe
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
