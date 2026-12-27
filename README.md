# Guild Wars 2 po polsku

**[Pobierz spolszczenie 2.2 (ZIP, 117,5 MiB)](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.2/GW2-PL-2.2.zip)** · [Strona projektu](https://wonsz225.github.io/Guild-Wars-2-spolszczenie/) · [Wszystkie wydania](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases)

Fanowskie tłumaczenie interfejsu, dialogów, zadań i opisów do Guild Wars 2 dla Windows x64. Moduł **Polski 2.2 (nazwy EN)** zawiera słowniki i model tłumaczący lokalnie. Nie wymaga instalacji Pythona ani podawania klucza API.

## Co zmieniono w wersji 2.2

Poprawiliśmy 366 opisów walki i pupili, a także polecenia w zadaniach, dialogi i elementy interfejsu. Ujednoliciliśmy nazwy efektów oraz usunęliśmy wykryte powtórzenia, rozdzielone apostrofy i techniczne dopiski. Wersja 2.2 nadal używa folderu `local_translator_pl_21`.

**[Aktualizacja z 2.1 lub 2.1.1 (6,6 MiB)](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.2/GW2-PL-2.2-aktualizacja.zip)** jest przeznaczona dla osób z kompletnym modułem. Po zamknięciu gry skopiuj folder modułu poza `addons` jako kopię zapasową. Skopiuj folder `addons` z łatki obok `Gw2-64.exe`, zastępując pliki. Łatka zachowuje ustawienia oraz odświeża tłumaczenia w miarę ich wyświetlania. Szczegóły znajdziesz w `AKTUALIZACJA.txt`. Przy pierwszej instalacji wybierz pełny pakiet poniżej.

## Co pobrać

| Plik | Zastosowanie |
| --- | --- |
| [NexusInstaller.exe](https://github.com/RaidcoreGG/Nexus-Installer/releases/latest/download/NexusInstaller.exe) | Instalator [Nexusa od Raidcore](https://raidcore.gg/gw2/nexus) |
| [text_translator.dll](https://github.com/ideka/text-translator-public/releases/latest/download/text_translator.dll) | Dodatek [Text Translator od Ideki](https://github.com/ideka/text-translator-public/releases/latest) w wersji 0.2.0 lub nowszej |
| [GW2-PL-2.2.zip](https://github.com/wonsz225/Guild-Wars-2-spolszczenie/releases/download/v2.2/GW2-PL-2.2.zip) | Sam moduł językowy i dokumentacja |

Jeśli masz już oba dodatki, wystarczy ostatni plik. W zakładce **Releases** wybierz **GW2-PL-2.2.zip**. Archiwum oznaczone jako **Source code** zawiera pliki strony.

## Instalacja

1. Zamknij grę. Wskaż instalatorowi Nexus folder z plikiem `Gw2-64.exe`. W Steam znajdziesz go w menu **Zarządzaj → Przeglądaj pliki lokalne**.
2. Umieść `text_translator.dll` w folderze `addons` w głównym katalogu gry. Zachowaj istniejące zgodne wersje dodatków.
3. Rozpakuj `GW2-PL-2.2.zip` do osobnego folderu. Z rozpakowanego katalogu `addons\text_translator\modules` skopiuj cały folder `local_translator_pl_21` do tego samego miejsca w folderze gry. Utwórz brakujące katalogi.
4. Uruchom grę z językiem tekstu **English**. W Nexus włącz **Text Translator**, w jego ustawieniach otwórz **Modules**, wybierz **Polski 2.2 (nazwy EN)** i uruchom moduł. Włącz wyświetlanie tłumaczeń.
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
- **Aktualizacja.** Przed wymianą przenieś dotychczasowy folder modułu poza `addons`. Zachowaj własne wpisy z `PL\poprawki.json`.
- **Test.** Przy zamkniętej grze uruchom `Sprawdz_PL.cmd` w folderze modułu.
- **Odinstalowanie.** Wyłącz moduł, zamknij grę i przenieś `local_translator_pl_21` poza `addons`. Możesz przywrócić poprzedni folder z kopii.

## Informacje o projekcie

Nieoficjalny projekt fanowski, niezwiązany z ArenaNet ani NCSOFT. Zawiera tłumaczenia maszynowe i może zawierać błędy. Nie zmienia dubbingu ani tekstu na grafikach. Źródła, licencje i listy zachowywanych nazw znajdują się w archiwum, w katalogu `Dokumentacja`.

Suma SHA-256 archiwum GW2-PL-2.2.zip

```text
8ea3560a090f9836e2d6d2a8ce987162bc50e7ad667d209945d828e306bb75b6
```
