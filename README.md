# Guild Wars 2 po polsku

**[Pobierz spolszczenie 2.3 (ZIP, 118,2 MiB)](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.3/GW2-PL-2.3.zip)** · [Strona projektu](https://wonsz225.github.io/Guild-Wars-2-spolszczenie/) · [Wszystkie wydania](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases)

Fanowskie tłumaczenie interfejsu, dialogów, zadań i opisów do Guild Wars 2 dla Windows x64. Moduł **Polski 2.3 (nazwy EN)** zawiera słowniki i model tłumaczący lokalnie. Nie wymaga instalacji Pythona ani podawania klucza API.

**[Aktualizacja z 2.2 do 2.3 (ZIP, 6,9 MiB)](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.3/GW2-PL-2.3-aktualizacja.zip)** · [Raport z korekty](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.3/RAPORT_2.3.txt) · [Sumy SHA-256](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.3/SHA256.txt)

## Co zmieniono w wersji 2.3

Dodaliśmy lub poprawiliśmy 6 806 wpisów słownika, wliczając warianty tego samego tekstu. Do dialogów trafiły 1 722 nowe wpisy, a 1 528 starszych kwestii przeszło korektę. Poprawiliśmy też cele zadań, opisy wydarzeń i dziennik fabuły. Moduł obsługuje 181 etykiet z licznikami postępu. Przegląd automatyczny uzupełniliśmy ręczną redakcją wybranych tekstów.

## Aktualizacja z 2.2

1. Zamknij grę i skopiuj cały folder `local_translator_pl_21` w bezpieczne miejsce poza `addons`.
2. [Pobierz aktualizację](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.3/GW2-PL-2.3-aktualizacja.zip) i rozpakuj ją do osobnego folderu. Skopiuj zawarty w niej folder `addons` obok `Gw2-64.exe`, łącząc foldery i zastępując pliki. Twoje ustawienia i wpisy w `PL\poprawki.json` zostaną zachowane.
3. W Text Translator otwórz **Modules** i uruchom **Polski 2.3 (nazwy EN)**. Jeśli widzisz stare teksty, użyj **Refresh Now**.

Przy pierwszej instalacji lub przejściu z wersji starszej niż 2.2 wybierz pełny moduł. Nazwa folderu nadal brzmi `local_translator_pl_21`.

## Co pobrać

| Plik | Zastosowanie |
| --- | --- |
| [NexusInstaller.exe](https://github.com/RaidcoreGG/Nexus-Installer/releases/latest/download/NexusInstaller.exe) | Instalator [Nexusa od Raidcore](https://raidcore.gg/gw2/nexus) |
| [text_translator.dll](https://github.com/ideka/text-translator-public/releases/latest/download/text_translator.dll) | Dodatek [Text Translator od Ideki](https://github.com/ideka/text-translator-public/releases/latest) w wersji 0.2.0 lub nowszej |
| [GW2-PL-2.3.zip](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.3/GW2-PL-2.3.zip) | Sam moduł językowy i dokumentacja |

Jeśli masz już oba dodatki, wystarczy ostatni plik. W zakładce **Releases** wybierz **GW2-PL-2.3.zip**. Archiwum oznaczone jako **Source code** zawiera pliki strony.

## Instalacja

1. Zamknij grę. Wskaż instalatorowi Nexus folder z plikiem `Gw2-64.exe`. W Steam znajdziesz go w menu **Zarządzaj → Przeglądaj pliki lokalne**.
2. Umieść `text_translator.dll` w folderze `addons` w głównym katalogu gry. Zachowaj istniejące zgodne wersje dodatków.
3. Rozpakuj `GW2-PL-2.3.zip` do osobnego folderu. Z rozpakowanego katalogu `addons\text_translator\modules` skopiuj cały folder `local_translator_pl_21` do tego samego miejsca w folderze gry. Utwórz brakujące katalogi.
4. Uruchom grę z językiem tekstu **English**. W Nexus włącz **Text Translator**, w jego ustawieniach otwórz **Modules**, wybierz **Polski 2.3 (nazwy EN)** i uruchom moduł. Włącz wyświetlanie tłumaczeń.
5. Otwórz ekwipunek klawiszem **I**. Nagłówek powinien brzmieć „Ekwipunek”. Czasem pomaga ponowne otwarcie panelu lub **Refresh Now**.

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
- **Wymiana pełnego modułu.** Przed wymianą przenieś dotychczasowy folder modułu poza `addons`. Zachowaj własne wpisy z `PL\poprawki.json`.
- **Test.** Przy zamkniętej grze uruchom `Sprawdz_PL.cmd` w folderze modułu.
- **Odinstalowanie.** Wyłącz moduł, zamknij grę i przenieś `local_translator_pl_21` poza `addons`. Możesz przywrócić poprzedni folder z kopii.

## Informacje o projekcie

Nieoficjalny projekt fanowski, niezwiązany z ArenaNet ani NCSOFT. Zawiera tłumaczenia maszynowe i może zawierać błędy. Nie zmienia dubbingu ani tekstu na grafikach. Źródła, licencje i listy zachowywanych nazw znajdują się w archiwum, w katalogu `Dokumentacja`.

[Sumy kontrolne SHA-256 pełnego modułu, aktualizacji i raportu](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.3/SHA256.txt)
