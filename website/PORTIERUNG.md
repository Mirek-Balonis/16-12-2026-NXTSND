# Website-Portierung: Stories, Workshops, Visuals

Stand 18.12.2026 · [Claude – KI-Partner] · Auftrag: Issue #23 (Mirek: „Bitte stories, workshops, visuals importieren“).
Mirek hat entschieden: **My Stack, Workplan, Umfrage (Survey) und Diskussion werden nicht importiert.**

## Quelle

- Live-Seite https://nxtsnd.page.gd/ (am 18.12.2026 im Browser geöffnet und mit Bildschirmfotos verglichen).
- Quellcode `archiv/src.zip` (React). Alle 227 geprüften Texte und Links (Titel, Zusammenfassungen, Absätze, YouTube-Links) aus den Datendateien stehen genau so auch im Programm der Live-Seite. Die Daten sind also aktuell.
- Umgesetzt als einfache HTML-Seiten ohne Framework, wie `nextdb.html`.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Website-Startseite mit Links zu allen Modulen (START oben in der Navigation und das Logo führen hierher) |
| `stories.html` | 11 Stories, Themen-Reiter, Schlagworte, Story-Leser mit Vorlesen, Interviews, Damals & Heute |
| `workshops.html` | 14 Tutorials und Termine, Filter, Suche, Merkliste, eigene Einträge |
| `visuals.html` | 35 Videos, YouTube-Player, Making-Of, Interviews, Filter, Merkliste, eigene Videos, eigene Playlist |
| `data/*.js` | Alle Inhalte. Neue Einträge hier nach dem gleichen Muster ergänzen. |
| `css/module.css` | Gemeinsame Gestaltung (Farben aus dem Original-Theme „Blocks“ dunkel und „Paper“ hell) |
| `js/module.js` | Gemeinsame Kopfzeile, Navigation, Sprache EN/DE, Hell/Dunkel |
| `assets/stories/` | Bilder der Stories |

Direktlinks zwischen den Modulen: `stories.html?story=inside-oxygene`, `visuals.html?video=vis-jarre-oxygene`, `visuals.html?q=Kraftwerk`.

## Browser-Speicherung

Gleiche Schlüssel wie im Original: `nxtsnd_lang_v1`, `nxtsnd_theme_v3`, `nxtsnd_saved_workshops_v1`, `nxtsnd_custom_workshops_v1`, `nxtsnd_saved_visuals_v1`, `nxtsnd_custom_visuals_v1`, `nxtsnd_visuals_youtube_playlist_v1`.
Browser-Daten gehören immer zu einer Adresse. Merklisten und eigene Einträge von nxtsnd.page.gd erscheinen deshalb **nicht automatisch** auf github.io. Es gibt keine Export-Funktion im Original; bei Bedarf müssen die Einträge neu angelegt werden.

## Offene Abweichungen vom Original

1. **Hardware-Fotos fehlen** (12 Bilder: Akai MPC60, Fairlight CMI, Moog, VCS3, Oberheim DMX, DX7, MPC Live, TR-808, TR-8, Minimoog, Subsequent 37, Home-Studio). Im Original steht nur „via Wikimedia Commons (CC BY-SA / Public Domain)“, ohne Fotograf und Lizenz pro Bild. Nach Issue #23 werden ungeklärte lizenzpflichtige Dateien nicht veröffentlicht. Statt der Bilder steht eine Fläche mit Bildbeschreibung. Sobald Herkunft und Urheber geklärt sind, die Bilder mit diesen Namen in `assets/stories/` ablegen, dann erscheinen sie automatisch: `akai-mpc60.jpg`, `fairlight-cmi.jpg`, `new-home-studio-1.jpg`, `moog-modular-3p.jpg`, `ems-vcs3.jpg`, `oberheim-dmx-large.jpg`, `old-dx7-2.jpg`, `new-mpc-live-1.jpg`, `roland-tr-808.jpg`, `new-tr8-2.jpg`, `minimoog-model-d.jpg`, `new-moog-subsequent-4.jpg`.
   Übernommen wurden nur die zwei KI-Bilder aus `archiv/src.zip` (verkleinert) und das Titelbild von Episode 1.
2. **Episode-1-Video:** Die Videodatei fehlt auch auf der Live-Seite (der Server liefert statt des Videos eine HTML-Seite). Gezeigt wird das Titelbild.
3. **Studio-Knöpfe** („Load Moroder Pulse in Studio“ usw.) öffnen `../Studio.html`. Die Klang-Voreinstellungen des alten React-Studios gibt es dort nicht.
4. **Riemann-Synth in der Story** „The Ghost on the Critical Line“ ist nicht übernommen (eigene Klangmaschine im alten Studio).
5. **Workplan-Knöpfe** („+ Workplan“, „Plan“) sind entfernt, weil Workplan nicht importiert wird.
6. **Rechte-Debatte mit Umfrage und Diskussion** unter den Stories ist entfernt (Mireks Entscheidung).
7. Schriften: Statt Google Fonts werden Systemschriften genutzt (keine Verbindung zu Google, weniger Ladezeit).
8. Die Kopfzeile verlinkt nur die vorhandenen Module (Start, Stories, NXTDB, Studio, Workshops, Visuals). Im Original ist die Startseite gleich die Stories-Seite; hier gibt es eine eigene kleine Startseite. `nextdb.html` hat noch seine eigene Gestaltung, nutzt aber seit 18.12.2026 dieselbe Kopfzeile (siehe unten).

## Geprüft (18.12.2026, automatisch im Browser, 1400 px und 390 px)

Seiten laden ohne Programmfehler, keine seitliche Verschiebung auf dem Handy, Filter und Suche, EN/DE, Story-Leser öffnen und schließen, Direktlinks, Merkliste und eigene Einträge bleiben nach Neuladen erhalten, Vor/Zurück im Visuals-Player, Making-Of-Umschaltung.
Nicht geprüft: YouTube-Wiedergabe (im Testsystem gesperrt) und Vorlesen mit Ton. Das bitte im echten Browser testen.

## Schritt 1 aus Issue #25: Wege und Menü (18.12.2026, [Claude – KI-Partner])

- Die Kopfzeile steht jetzt in `css/topbar.css` und gilt auf allen Website-Seiten, **auch in NXTDB**. NXTDB behält seine Farben (blau/gelb), nur Menü, EN/DE und Hell/Dunkel sind gleich.
- Sprache und Hell/Dunkel gelten jetzt auch in NXTDB und werden wie auf den anderen Seiten gespeichert. Die früheren eigenen EN- und ◐-Tasten von NXTDB sind durch die gleichen Tasten in der Kopfzeile ersetzt.
- Handy: Das Menü steht in zwei Zeilen zu je drei Punkten. Vorher war VISUALS abgeschnitten.
- Studio: Das Wort NXTSND oben links führt zur Website-Startseite. Aussehen unverändert (Bildschirmfoto vorher/nachher pixelgleich), Klang und Synchronität nicht angefasst.
- Hauptadresse (Root-`index.html`) führt seit 18.12.2026 zur Website-Startseite (Mireks Entscheidung).
- Drum, Analog, Acoustic und Themes: Allein geöffnet ist das Wort NXTSND (bei Acoustic NXT) im Titel ein Link zur Website. Im Studio eingebettet passiert nichts. In der MINIMAL-Ansicht von Drum und Analog ist der Titel ausgeblendet; der Link ist dort erst nach EXPAND sichtbar.

## Startfoto pro Bereich (19.12.2026, [Claude – KI-Partner])

Mireks Wunsch: Die Website soll nicht sofort mit allen Funktionen „erschlagen“, sondern wie das Schwarz-Weiß-Foto bei Stories mit einem Bild und einem Satz Appetit machen.

- Oben auf Start, Stories, NXTDB, Workshops und Visuals steht jetzt ein großes Schwarz-Weiß-Foto mit einem Satz und dem Knopf „Entdecken ↓“. Darunter kommt die Seite unverändert.
- Gebaut in `js/module.js` (Liste `INTROS`: Bild, Satz DE/EN, Bildausschnitt), Gestaltung in `css/topbar.css`. Satz oder Bild ändern: nur dort.
- Bilder in `assets/start/`: KI-Bilder aus `archiv/src.zip` (wie die Story-Bilder), schwarz-weiß gemacht und verkleinert. Keine fremden Fotos.
- Startseite: Das Versprechen „Elektronische Musik verstehen und selbst machen“ und die Knöpfe „Jetzt im Studio spielen“ / „Story lesen“ (Issue #27) stehen jetzt auf dem Foto statt im Kasten darüber.
- Studio ist nicht angefasst.
- Geprüft im Browser bei 1400 px und 390 px: alle fünf Seiten laden ohne Programmfehler, keine seitliche Verschiebung, „Entdecken“ scrollt zum Inhalt, EN/DE wechselt auch den Satz.

## LEARN (19.12.2026, Claude – KI-Partner)

- Neue Seite `learn.html` mit Daten in `data/learn.js`: der Lehrgang der alten Seite (Original `archiv/src.zip` → `src/components/GenLessons.tsx`).
- Übernommen: alle 12 Einheiten, 46 Lektionen, alle Schritte, Erklärungen („Why?“), Hör-Fragen mit Antworten und Links. Texte unverändert auf Englisch.
- Nicht übernommen: die Prüf- und Steuer-Funktionen der Lektionen (Pfeile, „erledigt“-Prüfung, Studio einrichten). Sie steuern das alte React-Studio und passen nicht zum neuen Studio.
- Sortiert in Stufen: Grundlagen, Erste Tracks, Klänge, Der ganze Ablauf, Geplant. Lektionen, die im „Workflow“ doppelt vorkommen, stehen nur einmal da, mit Verweis.
- LEARN steht in der Kopfzeile und als Karte auf der Startseite (Farbe lila).
- **Erste Stunde (interaktiv):** `js/learn-drums.js`, oben auf `learn.html`. Mireks Wahl „B“: läuft selbständig auf der Seite, unabhängig vom Studio. Eigenes Raster 4×16 und eigener Klang (Web Audio, keine Dateien). 4 Lektionen DE/EN: Four on the floor, Backbeat, Hi-Hats dazwischen, Hör-Spiel Swing. Das Feld, das man als Nächstes tippen soll, blinkt lila. Fortschritt im Browser (`nxtsnd_learn_progress_v1`). Am Ende Knopf „Jetzt in DRUM üben“ (`../Drum.html`) und „Studio öffnen“. Neue Lektion: in `LESSONS` ergänzen.

## LERN-ÜBERSICHT `lernIndex.html` und `learn2.html` (20.12.2026, [Claude – KI-Partner])

Mireks Auftrag: „Bitte von der Hauptseite mit Klick auf lern erscheinen eine lernIndex.html mit der Auflistung von learn.html, learn2.html und nächsten Ideen und Konzepten.“

- **`lernIndex.html`** ist jetzt der Einstieg für LEARN: Die LEARN-Karte auf der Startseite und LEARN in Kopf- und Fußzeile (`js/module.js`, PAGES) führen hierhin.
- Oben die zwei Lern-Seiten als Karten (Zahlen werden aus `data/learn.js` gezählt), darunter „Nächste Ideen und Konzepte“ (8 Vorschläge, noch nicht gebaut, mit Status Idee / Konzept / Geplant). Neue Seite oder Idee: in `PAGES` bzw. `IDEAS` in `lernIndex.html` ergänzen.
- **`learn2.html`** ist der Lernpfad im Stil der alten Seite aus PR 34 (`lern.html`), umbenannt. Er nutzt dieselben Daten wie `learn.html` (`data/learn.js`), deshalb keine zweite Kopie `data/lern.js`. Fortschritts-Schlüssel bleiben `nxtsnd_lern_v1` und `nxtsnd_lern_unit`.
- `learn.html` und `learn2.html` haben oben einen kleinen Link „← Lern-Übersicht“.
