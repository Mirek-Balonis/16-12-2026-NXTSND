# LIBRARY – Klangbibliothek von NXTSND

Alle Klangdateien des Projekts liegen hier, auf derselben Ebene wie Acoustic.html, Drum.html und Analog.html. So ist immer klar, wo welche Dateien sind.

## Regeln

1. Ein Instrument = ein Unterordner, z. B. `salamander-piano/`.
2. In jedem Unterordner liegt eine `LIZENZ.md` mit Quelle, Urheber, Lizenz und Änderungen.
3. Hier kommen nur Klänge hinein, deren Lizenz die Weitergabe erlaubt, denn dieses Repository ist öffentlich. Philharmonia-Samples gehören deshalb nicht hierher.
4. Jeder neue Ordner wird unten in der Liste eingetragen.

## Inhalt

| Ordner | Instrument | Dateien | Größe | Lizenz |
| --- | --- | --- | --- | --- |
| `salamander-piano/` | Yamaha-C5-Flügel, Aufnahmen von Alexander Holm | 60 | 6,1 MB | CC BY 3.0 |
| `cello/` | Cello-Gruppe, gestrichen mit Vibrato (Versilian Studios) | 26 | 4,1 MB | CC0 |
| `harp/` | Konzertharfe (Versilian Studios) | 30 | 2,6 MB | CC0 |
| `marimba/` | Marimba (Versilian Studios) | 17 + Hörprobe | 0,3 MB | CC0 |
| `vibraphone/` | Vibraphon, weiche Schlägel (Versilian Studios) | 18 + Hörprobe | 1,3 MB | CC0 |
| `contrabass/` | Kontrabass, gezupft (Versilian Studios) | 16 + Hörprobe | 0,7 MB | CC0 |

## Neues Instrument zum Download hinzufügen

Am Programm muss nichts geändert werden.

1. Unterordner mit den Klängen anlegen, z. B. `C4v2.mp3` (Ton C4, Stufe 2), dazu `preview.mp3` und `LIZENZ.md`.
2. Einen Eintrag in `katalog.json` ergänzen:
   - `id`, `label`, `gruppe`, `info`, `quelle`, `lizenz`: was in der Liste steht
   - `path`, `preview`, `bytes`: Ordner, Hörprobe, Gesamtgröße der Klänge ohne Hörprobe
   - `notes`: `[Dateiname, MIDI-Ton]`, wichtigste zuerst; ein dritter Wert wie `[1]` nennt die vorhandenen Stufen, wenn nicht alle da sind. Der MIDI-Ton darf Nachkommastellen haben, um Verstimmungen auszugleichen.
   - `levels`: `[Stufe, Velocity]`
   - `attack`, `damp`: Einschwingen und Ausklingen in Sekunden; `shift`: Halbtöne, z. B. −12 für eine Oktave tiefer
3. In der App auf **+** tippen: Das Instrument steht in der Liste.
