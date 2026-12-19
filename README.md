# NXTSND – Modular Music Studio

**Modular bauen. Gemeinsam spielen. Schritt für Schritt wachsen.**

## 1. Projektidee

Wir bauen NXTSND als kleines, modulares System: einfach zu verstehen, leicht zu erweitern und offen für verschiedene KI-Partner, die abwechselnd daran arbeiten.

Das Ziel ist eine verständliche, attraktive und erweiterbare Umgebung für Musikproduktion und musikalische Experimente.

Alle Instrumente sollen eigenständig funktionieren und gleichzeitig innerhalb des Studios verwendet werden können.

Einfachheit, Übersichtlichkeit und musikalische Qualität haben Vorrang vor technischer Komplexität.

Eine Learn-App ist eine langfristige Perspektive, aber kein Ziel der aktuellen Entwicklungsphase.

## 2. Aktuelle Projektstruktur

Das Projekt besteht zunächst aus vier HTML-Hauptdateien in einem gemeinsamen Ordner:

- **Studio.html** – zentrale Studio-Oberfläche
- **Drum.html** – eigenständige Drum Machine
- **Analog.html** – eigenständiger Analog-Synthesizer
- **Themes.html** – zentrale Designverwaltung
- **Acoustic.html** – eigenständiges akustisches Instrument (Piano, Cello, Harp und viele mehr), im Studio eingebunden
- **Synth.html** – NXT SYNTH, polyphoner Synthesizer mit 9 Sounds und RIFF GEN (seit 18.12.2026, Abschnitt 15)
- **Riffer.html** – NXT RIFFER, Pattern-Riffer mit Spuren PITCH, LENGTH, LOUD, REPEAT (seit 18.12.2026, Abschnitt 15)
- **Ripper.html** – NXT RIPPER, Sample-Chopper mit 16 Bänken Voices & Noises in je 8 Slices (seit 18.12.2026, Abschnitt 16)

Dazu kommen:

- **index.html** – Startseite des Online-Links, leitet seit 18.12.2026 zur Website-Startseite `website/index.html` weiter (vorher direkt zu Studio.html). Das Studio ist von dort einen Klick entfernt.
- **library/** – Klangbibliothek: alle Klangdateien, ein Unterordner je Instrument. Übersicht und Regeln in `library/README.md`.
- **buch/** – deutsche Ausgabe des Buchs (Word) und Kapitel 2 als Audio.
- **archiv/** – ältere Projektstände, die nicht mehr benutzt werden (z. B. `archiv/src.zip`, ein früheres React-Projekt). Nichts darin wird vom Studio geladen.

Zusätzliche Dateien werden nur ergänzt, wenn sie technisch notwendig sind und gemeinsam besprochen wurden.

## 3. Studio.html

Das Studio verbindet die Instrumente miteinander.

In der ersten Entwicklungsphase werden ausschließlich DRUM und ANALOG integriert.

Im oberen Bereich befindet sich ein Auswahlfenster, mit dem zwischen zwei Designs gewechselt werden kann:

- CLASSIC
- STUDIO

## 4. Eigenständige Instrumente

DRUM und ANALOG sind unabhängige Instrumente.

Jedes Instrument soll:

- Direkt im Browser geöffnet werden können.
- Ohne Studio eigenständig funktionieren.
- Sein ursprüngliches Design behalten.
- Unabhängig weiterentwickelt und ausgetauscht werden können.
- Innerhalb des Studios ein alternatives Erscheinungsbild übernehmen können.

Die Klangerzeugung und die musikalischen Funktionen dürfen durch einen Designwechsel nicht verändert werden.

## 5. Themes.html

Themes.html ist die zentrale Designwerkstatt von NXTSND.

Die Datei soll auch separat im Browser geöffnet werden können, um die Designs anzuschauen, zu vergleichen und weiterzuentwickeln.

### CLASSIC

- Klassische Instrumentenoptik.
- Holz und warme Farben.
- Übersichtliche, kompakte Bedienelemente nach dem gemeinsamen Raster.
- DRUM und ANALOG untereinander.
- Einfache und intuitive Bedienung.

### STUDIO

- Professionelle Oberfläche, inspiriert von digitalen Musikstudios wie Ableton Live.
- Vier kompakte Mini-Tracks, davon zunächst zwei belegt.
- Spur 1: DRUM.
- Spur 2: ANALOG.
- Zwei freie Spuren.
- Kompakter Mixer mit kleinen Drehreglern statt Schiebereglern: Volume, Pan, Delay und Reverb.
- Master-FX rechts neben den Tracks.
- Instrumentenbereich unterhalb des Mixers.
- Klick auf einen Track zeigt das Instrument an.

Die Studio-Bedienelemente und Audio-Routings werden schrittweise praktisch getestet.

### Grundregel für den Designwechsel

Der warme CLASSIC-Farbton gilt verbindlich auch in STUDIO und Themes.html. Er ändert sich beim Wechsel zwischen CLASSIC und STUDIO nicht.

- Kein kaltes Grau oder Blau als Gehäusefarbe oder alternatives Farbschema.
- STUDIO wird nirgends als „Matte grey / neutral“ bezeichnet, auch nicht in Themes.html.
- Der Wechsel auf STUDIO verändert nur die Anordnung: Es kommen die horizontalen Tracks hinzu (Drum, Analog, Empty, Empty).

Die vorhandenen Instrumentenregler und ihre Anordnung bleiben erhalten.

Es werden keine zusätzlichen Instrumentenversionen entwickelt. Die gemeinsame Reglergestaltung folgt Abschnitt 6; vorhandene Parameter und Audio-Funktionen bleiben erhalten.

## 6. Modulare Entwicklung

Alle Instrumente sollen unabhängig voneinander entwickelt, getestet, verbessert und ausgetauscht werden können.

Eine Änderung an ANALOG darf nicht dazu führen, dass DRUM oder das gesamte Studio neu programmiert werden müssen.

Funktionierende Komponenten werden geschützt und vor größeren Änderungen gesichert.

### Visuelle Richtlinien – visueller Minimalismus

Diese Grundregeln gelten für alle Komponenten und für jedes nächste Instrument. Wer an NXTSND arbeitet, liest sie zuerst und passt neue und bestehende Komponenten daran an.

#### EXPAND und MINIMAL

Jede Komponente hat eine sichtbare Taste EXPAND zum Vergrößern und eine sichtbare Taste MINIMAL zum Verkleinern, oder eine Taste, die klar zwischen beiden wechselt. Das gilt für Studio, Drum, Analog, Themes und für jede nächste Komponente.

- Beide Richtungen funktionieren immer: klein → groß → klein → groß, beliebig oft. Keine Einbahnstraße.
- Die Taste sitzt bei allen Komponenten an der gleichen Stelle, mit gleichem Namen und gleichem Aussehen.
- Keine Funktion wird entfernt. In der Minimal-Ansicht sind Funktionen nur versteckt, in der Expand-Ansicht sind sie alle wieder da.
- Beim Vergrößern und Verkleinern stoppen Musik und Transport nicht. Pattern und Einstellungen bleiben erhalten.
- Die Taste ist auch auf schmalem Bildschirm und Handy gut sichtbar und antippbar.
- Keine inneren Scrollbalken. Eine Komponente in Expand-Ansicht nimmt ihre volle Länge im Studio ein. Gescrollt wird nur auf der äußeren Studio-Ebene, mit einem einzigen Scrollbalken.
- Keine horizontalen Scrollbalken. Das Step-Grid zeigt immer alle 16 Steps vollständig, auch auf schmalem Bildschirm. Das Grid passt sich der Breite an, statt seitlich zu scrollen.
- Das Grid wird auf die volle verfügbare Breite ausgestreckt, damit es genug Platz hat. Links und rechts bleibt so wenig leerer Platz wie möglich. Die linksseitige Zuordnung (Beschriftungen) steht in einer geraden Linie, und linker und rechter Rand des Grids sind sauber ausgerichtet.

#### Visuelle Synchronität und gemeinsames Raster

- 17 gleich breite Spalten: eine Beschriftungszelle und 16 Step-Zellen. Die Beschriftungszelle ist genauso breit wie ein Step.
- Studio-Tracks, Drum-Pads und Analog-Notenraster verwenden dieselbe Zeilenhöhe von 30 px und einen Rasterabstand von 2 px. Step 1 steht über Step 1 bis Step 16; die linke und rechte Rasterkante müssen exakt übereinstimmen. Alle Step-Spalten beginnen an exakt derselben Position und sind gleich breit; kein Versatz.
- Kurze Beschriftungen sparen Platz: D = DRUM, A = ANALOG, E = EMPTY; K = Kick, S = Snare, C = Closed Hat, O = Open Hat. Analog zeigt kompakte Notennamen, z. B. C statt C4. Vollständige Bezeichnungen und vorhandene Auswahlmöglichkeiten bleiben zugänglich.
- Die visuelle Ausrichtung des Playheads ist ein Ziel; die bestätigte musikalische Master-Clock-Synchronität darf dafür nicht umgebaut werden. Das Studio-Track-Raster ist derzeit eine Übersicht, keine Arrangement-Engine.
- Alle 16 Steps bleiben sichtbar; die Breite passt sich dem Bildschirm an. Exakte Ausrichtung und mobile Bedienbarkeit werden praktisch geprüft.

#### Einheitliche Tasten und Bedienleisten

- Normale Tasten bleiben rechteckig mit leicht gerundeten Ecken, 30 px Höhe, kompakter Schrift und einheitlichen Abständen.
- Kurze Tasten orientieren sich an einer Rasterzelle, längere an zwei oder mehreren Rasterzellen. Die oberen und unteren Bedienleisten folgen demselben Raster.
- Keine unnötigen Leerflächen. OSC, FILTER, AMP, ADSR, FX und Mixer werden kompakt angeordnet; möglichst viele Regler stehen nebeneinander, ohne die Bedienbarkeit zu beeinträchtigen.
- Die obere Studio-Leiste bleibt in einer Zeile, solange Platz ist. Instrumente stehen direkt rechts neben NXTSND, weitere Bedienelemente folgen rechts. Umbruch erst bei Platzmangel. Leere Kanäle werden weder in der oberen Leiste noch im Mixer angezeigt und nehmen dort keinen Platz ein. Nur in der horizontalen STUDIO-Track-Übersicht bleiben die freien Spuren als E sichtbar.

#### Verbindlicher Drehregler-Standard

Die originalen silbernen ANALOG-FILTER-/OSC-Regler sind die visuelle Referenz für das gesamte System, einschließlich CLASSIC, STUDIO und künftiger Instrumente.

- Kreisrunde silberne Metalloberfläche, weißer Positionsanzeiger und feine Skalierungsstriche.
- 30 px Reglerkappe, 36 px einschließlich Skalenring; einheitliche Größe, bei schmalen Ansichten bedarfsgerecht skalierbar.
- Funktionsname oben, aktueller Wert unten in Orange.
- Kontinuierliche Parameter wie Volume, Pan, Cutoff, OSC, AMP, ADSR, Delay und Reverb verwenden runde Drehregler. Keine quadratischen oder unterschiedlichen Reglerdesigns.
- Schalter und Auswahllisten bleiben dort erhalten, wo sie musikalisch sinnvoll sind.
- Themes.html ist die zentrale Designreferenz; eigenständig geöffnete Instrumente verwenden denselben Reglerstandard.

#### Bewusste Ausnahme: Automation

AUTO 1 und AUTO 2 verwenden für die eigentliche Automationskurve kompakte vertikale Schieberegler, damit der Kurvenverlauf direkt sichtbar ist. DEPTH bleibt ein silberner Drehregler.

- Standardmäßig 16 Automationsschritte je Kurve; 4, 8, 16, 32, 64 und 128 bleiben auswählbar.
- Pro Schritt genau ein Schieberegler mit Schrittzahl und Wertanzeige; keine doppelten Regler oder Werte.
- Die Kurve nutzt die verfügbare Breite und bricht bei Bedarf um. Die musikalische Funktion und die verfügbaren Auflösungen bleiben erhalten.

#### Holzrahmen und eine Masse

NXTSND wirkt wie ein einziges Gerät, nicht wie viele Fenster. Der ursprüngliche Holzrahmen vom Analog ist einfach schön und wird auf das Gehäuse vom Studio übertragen, in CLASSIC und in STUDIO gleich. Wenn Analog im Studio drinnen ist, hat Analog natürlich keinen eigenen Rahmen, kein eigenes schwarzes Gehäuse und keine eigene Farbe. Das gilt auch für Drum und zukünftige eingebettete Instrumente. Die Instrumente sind farblich in das Innere eingepasst, ohne sichtbaren Sprung. Studiomodul und Instrumente wirken als eine Masse. Nur der äußere Rahmen ist aus Holz.

#### Studio-Bedienleiste oben (verbindlich)

- Im Studio gibt es **genau eine** Bedienleiste, oben. Nur dort sitzen PLAY/STOP und EXPAND/MINIMAL. Die eigenen PLAY-, STOP- und EXPAND-Tasten der Instrumente werden im Studio ausgeblendet; allein geöffnet behalten die Instrumente ihre Tasten.
- EXPAND oben öffnet Mixer **und** Instrument zusammen, MINIMAL schließt beides.
- Die Leiste bleibt beim Scrollen oben sichtbar. Man muss nie nach unten suchen.
- Die Leiste liegt auf dem gemeinsamen 17er-Raster: Jede Taste ist genau so breit wie ein Noten-Button (eine Spalte) und 30 px hoch, rechtsbündig. NXTSND steht links. Das Tempo-Feld nimmt 2 Spalten. Ist eine Spalte schmaler als 28 px (Handy), nimmt jede Taste 2 Spalten; die Leiste bricht dann rechtsbündig in eine zweite Zeile um.
- Symbole statt Wörter, der volle Name erscheint als Info beim Darüberfahren:

| Symbol | Bedeutung |
| --- | --- |
| D / A | Instrument DRUM / ANALOG anzeigen (erster Buchstabe des Instruments) |
| ♪ | Audio an |
| C / S | Design CLASSIC / STUDIO wechseln |
| ♩ 120 | Tempo (BPM) |
| ▶ / ■ | Play / Stop für alle Instrumente |
| SAVE / LOAD | Mixer speichern / laden (nur in EXPAND sichtbar) |
| + | Instrument hinzufügen |
| ▾ / ▴ | EXPAND / MINIMAL |
| ⛶ / ✕ | Vollbild an / aus (nur wo der Browser Vollbild kann) |

#### Mixer (verbindlich)

- Pro Kanal eine Kopfzeile: Instrument-Auswahl (Name ohne „.html“, z. B. DRUM), **M** (Mute), **S** (Solo). Darunter die 4 Regler PAN, DLY (Delay Send), REV (Reverb Send), VOL (Level).
- Master/FX in einer Zeile: links **MASTER** in derselben Schrift wie NXTSND oben links, rechts daneben die Regler TIME, FDBK, DLY, REV, THR, RATIO, OUT. Die Master-Regler stehen auf derselben Höhe wie die Kanal-Regler (unten bündig).
- Kurze Namen, voller Name als Info beim Darüberfahren. Die Kanäle stehen auch auf dem Handy nebeneinander.

#### Instrumente im Studio – gleiche Ordnung für alle (verbindlich)

Diese Regeln gelten für Drum, Analog und **jedes künftige Instrument**, sobald es im Studio läuft. Allein geöffnet behält jedes Instrument sein eigenes Aussehen.

1. **Namenskopf:** Ganz oben eine Zeile, in EXPAND **und** MINIMAL direkt über dem Raster (seit 18.12.2026), bei allen Instrumenten gleich groß (12 px, fett, Großbuchstaben): **NXT** (orange) + **Name** (hell) + **· Zusatzname** (grau). Beispiele: „NXT DRUM · RHYTHM COMPOSER“, „NXT ANALOG · MODULAR SYNTHESIZER“. Alle Instrumente heißen einheitlich NXT + Name: **NXT ACOUSTIC, NXT ANALOG, NXT DRUM, NXT SYNTH** (Mirek, 18.12.2026). Keine Versionsnummer. Der große eigene Titel, Untertitel, Statusanzeigen wie READY und die Fußzeile werden im Studio ausgeblendet.
2. **Raster zuerst:** Direkt unter dem Namenskopf steht das Noten-/Step-Raster, genau wie in MINIMAL. Beim Aufklappen springt nichts.
3. **Danach die übrigen Bereiche** in ihrer bisherigen Reihenfolge.
4. **Gleicher Rand:** Alle Bereiche liegen bündig mit dem Raster, ohne eigene Kästen und ohne seitlichen Innenabstand. Bereiche werden nur durch eine feine Linie oben getrennt. Kleine Module (z. B. OSC, FILTER) dürfen als Karten nebeneinander stehen, ihre Außenkanten bleiben bündig mit dem Raster.
5. **Bereichsnamen** (z. B. PATTERN BROWSER, RIFF GENERATOR) einheitlich: 10 px, orange, linksbündig, gleiche Schrift.
6. **Tasten und Auswahllisten** 30 px hoch, nur so breit wie nötig, eng nebeneinander (4 px Abstand).
7. Es wird nichts entfernt: Jede Funktion bleibt im Studio erreichbar.

#### Instrumenten-Vorlage – damit neue Instrumente automatisch passen (verbindlich)

Das Studio kennt keine Dateinamen. Es erkennt ein Instrument an seinem Aufbau und stellt es dann automatisch nach den Regeln oben dar (Namenskopf, Raster zuerst, gleiche Ränder, gleiche Bereichsnamen, gleiche Tasten). Jedes neue Instrument hält deshalb diesen Aufbau ein:

| Baustein | So muss es im Instrument aussehen | Was das Studio daraus macht |
| --- | --- | --- |
| Hauptbereich | Alles steht in einem `<main>`. | Grundlage für alle Regeln. |
| Name | `<h1>NXT NAME</h1>`, z. B. `NXT DRUM`. Eine Versionsnummer darf als `<small>V1.0</small>` dahinter stehen. | Namenskopf: NXT orange, Name hell, Version wird weggelassen. |
| Zusatzname | Eine Unterzeile direkt unter dem Namen (`<p>` oder im `<header>`), Teile mit „·“ getrennt, z. B. `RHYTHM COMPOSER · 4 × 16`. | Der erste Teil wird grau als „· ZUSATZNAME“ angehängt. |
| Raster | Das Step-/Noten-Raster hat `id="grid"`, 17 Spalten (1 Beschriftung + 16 Steps), 30 px Zeilen, 2 px Abstand. | Steht im Studio ganz oben, bündig mit Leiste und Studio-Tracks. |
| Aktive Zelle | Jede Step-Zelle ist ein `<button data-c="Spalte">`; eine gesetzte Note hat die Klasse `active`. | Die Studio-Designs färben gesetzte Noten richtig ein; der Playhead läuft über `data-c`. |
| Transport | Tasten `id="play"` und `id="stop"` in einer Leiste mit `class="transport"`. | Werden im Studio ausgeblendet; die Leiste oben steuert alles. |
| EXPAND/MINIMAL | Eine Taste `class="expand"` in der Transport-Leiste, die `body.minimal` umschaltet. | Wird im Studio von ▾/▴ oben gesteuert. |
| Bereiche | Jede Funktionsgruppe ist ein `<section>` mit Bereichsname als `<h3>` oder `.screen`. | Ohne Kasten, bündig, feine Linie oben, Bereichsname 10 px orange links. |
| Tasten | Normale `<button>` und `<select>`. | 30 px hoch, nur so breit wie nötig, 4 px Abstand. |
| Regler | Silberne Drehregler nach dem Drehregler-Standard. | Bleiben unverändert. |
| Master-Clock | Funktionen `nxtSyncStart(zeit)` und `nxtSyncStop()`; Tempo-Feld `id="bpm"`. | Synchroner Start/Stopp und Master-Tempo aus dem Studio. |
| Tonleiter | Auswahllisten `id="root"` (Werte 0–11, C = 0) und `id="scale"` (Major, Minor, Dorian, Phrygian, Pentatonic, HarmonicMinor, Chromatic). | Bekommt die gemeinsame Tonleiter aus KEYS; die eigenen Listen sind im Studio gesperrt. |
| Keyboard | Funktionen `nxtKeyDown(note, velocity, plain)` und `nxtKeyUp(note)` (MIDI-Notennummer, C4 = 60; velocity 1–127; plain = true heißt: das Studio arpeggiert selbst, einfach den Ton spielen). velocity und plain sind optional. | Das Studio-Keyboard spielt das Instrument mit, solange es aktiviert ist, mit ARP und Anschlagdynamik. |

Ein Instrument, das diese Vorlage einhält, braucht im Studio keine eigene Anpassung. Wenn ein neues Instrument etwas braucht, das hier nicht passt, wird zuerst die Vorlage erweitert (und hier dokumentiert), nicht ein Sonderfall für ein einzelnes Instrument gebaut.

#### Gemeinsame Tonleiter und Studio-Keyboard (Claude, 18.12.2026)

Unten im Studio steht die Leiste **KEYS** mit ROOT, SCALE, OCT und einem Keyboard (C3–C5). Sie bleibt beim Scrollen unten sichtbar.

- **ROOT / SCALE** gelten für alle Instrumente mit Tonleiter (zurzeit ANALOG und ACOUSTIC), wie bisher in ACOUSTIC. So spielen alle in derselben Harmonie. Die eigenen ROOT-/SCALE-Listen der Instrumente sind im Studio gesperrt. Stellt ein Instrument seine Tonleiter selbst um (P1–P3, UNDO, Favorit, AUTO PROFIL), setzt das Studio sie sofort zurück. Allein geöffnet bleibt jedes Instrument unverändert.
- **Keyboard** spielt alle aktivierten Instrumente gleichzeitig: geladen, nicht stumm (M) und nicht durch Solo (S) eines anderen stumm. Rechts steht, welche gerade mitspielen. DRUM hat keine Tonhöhe und spielt nicht mit.
- Graue Tasten liegen außerhalb der Tonleiter und spielen den nächsten Ton der Tonleiter. Der Punkt markiert den Grundton. Am Computer spielen A W S E D F T G Z H U J K die Töne C bis C.
- ANALOG spielt wie sein LIVE KEYBOARD einen kurzen Ton.

#### ARP und Anschlagdynamik im Studio-Keyboard (Claude, 19.12.2026)

Auf Mireks Wunsch hat das Studio-Keyboard jetzt standardmäßig den Arpeggiator aus ACOUSTIC (nach dem Vorbild von Maschine) und eine Anschlagdynamik. Zweite Zeile der Leiste KEYS:

- **ARP ON/OFF** (Standard ON): 1 Taste = NOTE REPEAT, 2 oder mehr Tasten = ARPEGGIO aus den gedrückten Tönen. ARP OFF = Töne klingen, solange die Taste gehalten wird.
- **TYPE** UP, DOWN, UP & DOWN, ORDER PLAYED, CHORD, RANDOM · **RATE** 1/4 bis 1/32 (auch Triolen), bezogen auf Master BPM · **OCTAVES** 1–3 · **HOLD** lässt das Arpeggio nach dem Loslassen weiterlaufen.
- Läuft die Master Clock, steigt das Arpeggio auf dem nächsten Schritt im Takt ein.
- **DYN** OFF, SANFT, NATÜRLICH (Standard), STARK: Tiefer auf der Taste gedrückt klingt lauter, oben leiser (wie beim echten Klavier; mit Stift zählt der Druck). Dazu schwankt jeder Ton leicht und die Zählzeiten im Arpeggio sind betont, damit es lebendig klingt. OFF = immer gleich laut. Computertastatur spielt kräftig (96) mit derselben Schwankung.
- Das Studio schickt jedem Instrument einzelne Töne mit Lautstärke (`nxtKeyDown(note, velocity, true)`). ACOUSTIC benutzt dafür im Studio nicht seinen eigenen ARP, damit nichts doppelt arpeggiert; allein geöffnet bleibt sein Keyboard unverändert. ANALOG, SYNTH, RIFFER, ACOUSTIC und RIPPER setzen die Lautstärke um.

#### Gleiche Kanten

Obere Leiste, Studio-Tracks (D/A/E/E) und Noten-Raster der Instrumente haben in allen Ansichten (CLASSIC/STUDIO, MINIMAL/EXPAND, Desktop/Handy) exakt dieselben linken und rechten Kanten. Gemessen am 16.12.2026: 0,0 px Abweichung.

## 7. GitHub und Online-Tests

GitHub ist die zentrale Projektplattform.

Projekt:
https://github.com/Mirek-Balonis/16-12-2026-NXTSND

GitHub Pages soll als Online-Testumgebung dienen.

Ziel ist ein fester Browser-Link, über den die aktuelle Version jederzeit getestet werden kann.

Zusätzliche Entwicklungsplattformen sollen möglichst vermieden werden.

### Lesbarer Code

Die HTML-Dateien werden lesbar formatiert gespeichert (eine Anweisung pro Zeile, eingerückt), nicht in eine einzige lange Zeile gepackt. So kann jeder Partner sie lesen, und auf GitHub ist bei jeder Änderung sichtbar, was sich wirklich geändert hat.

## 8. Regeln der Zusammenarbeit

Der Projektinhaber verfügt über mehr Erfahrung in der Musikproduktion als in der Softwareentwicklung.

Deshalb gelten folgende Regeln:

- Vor der Umsetzung wichtiger Änderungen wird die Idee gemeinsam besprochen.
- Technische Zusammenhänge werden in einfacher Sprache erklärt.
- Neue Funktionen werden schrittweise entwickelt.
- Unnötige Komplexität wird vermieden.
- Bestehende Dateien werden nicht ungefragt gelöscht oder ersetzt.
- Ergebnisse werden gemeinsam getestet.
- Technische Einschränkungen werden frühzeitig und transparent kommuniziert.
- Es werden keine ungeprüften Funktionen als fertig bezeichnet.

## 9. Bewertung neuer Ideen

Neue Ideen werden anhand von fünf Kriterien bewertet:

1. Technische Machbarkeit.
2. Entwicklungsaufwand.
3. Belastung des Computers und Browsers.
4. Verständlichkeit für den Projektinhaber.
5. Möglichkeit der selbstständigen Weiterentwicklung.

Verständlichkeit und Selbstständigkeit haben besonders hohe Priorität.

Wenn eine Idee zu komplex ist, soll vor der Umsetzung eine einfachere Alternative vorgeschlagen werden.

## 10. Langfristige Möglichkeiten

Die Architektur soll zukünftige Erweiterungen ermöglichen:

- Weitere Instrumente.
- Professionelle Studio-Funktionen.
- Projektverwaltung.
- Installierbare Desktop-Anwendung.
- Eigenständige Instrumenten-Anwendungen.
- Eventuelle native VST-Versionen.
- Musik-Lern-App.

Diese Möglichkeiten sind keine Aufgaben der aktuellen Entwicklungsphase.

## 11. Aktueller Entwicklungsstand

**Erste Etappe erreicht (16.12.2026).**

Die Struktur ist klar und eindeutig: vier HTML-Dateien, zwei eigenständige Instrumente, zwei Themes, ein Studio.

Erreicht:
- Studio.html, Drum.html, Analog.html und Themes.html sind im GitHub-Repo.
- GitHub Pages ist aktiv: https://mirek-balonis.github.io/16-12-2026-NXTSND/Studio.html
- Drum und Analog funktionieren eigenständig und gemeinsam im Studio.
- Browser-Test durch Helga am 16.12.2026: AUDIO ON, PLAY ALL, laufende Playheads, Steps setzen, Pattern laden, Mixer/FX und Designwechsel CLASSIC/STUDIO im Studio funktionieren. Audio startet, ohne Fehlermeldung.
- README.md und AGENTS.md beschreiben Projekt, Regeln und Team. Helga ist erste Projektpartnerin und Koordination, ChatGPT technischer KI-Partner.
- Hörtest durch Mirek am 16.12.2026: Drum und Analog laufen im Studio super synchron. Die Synchronität wird erhalten und nicht umgebaut.

### Visueller Entwicklungsstand – 16.12.2026

| Schritt | Stand |
| --- | --- |
| 1. EXPAND / MINIMAL | Umgesetzt und von Mirek bestätigt. |
| 2. Responsive 16-Step-Grids | Von Helga bestätigt: 17 Spalten, alle 16 Steps sichtbar, keine inneren oder horizontalen Scrollbalken. |
| 3. Visuelle Ausrichtung | Gemeinsames Raster, kompakte Tasten und einheitliche silberne Drehregler umgesetzt; letzte Automation-Ausnahme gespeichert. Helga bestätigt EXPAND/MINIMAL und silberne Regler. Exakte Rasterausrichtung und einzeilige Leiste ohne leere Mixerkanäle noch nicht erfüllt. |
| 4. Holzrahmen und warme Farben | Noch nicht erfüllt laut Helgas Test; verbindliche Korrektur ausstehend. |
| 5. Themes.html als interaktive Design-Vorschau | Noch offen. |

Die letzten visuellen Änderungen sind in Studio.html, Drum.html, Analog.html und Themes.html auf GitHub gespeichert. Mirek hat die runden Regler visuell bestätigt. Die neue Automation mit Schiebereglern und die vollständige Bedienung sind noch nicht abschließend getestet. Die Audio-Engines und die bestätigte Master-Clock wurden bei diesen visuellen Arbeiten nicht umgebaut.

Helgas erneuter Test bestätigt EXPAND/MINIMAL in beide Richtungen, 17 Spalten, alle 16 Steps sichtbar, keine inneren oder horizontalen Scrollbalken und silberne Drehregler. Die musikalische Synchronität ist bestätigt. Die vier verbindlichen Korrekturen wurden in getrennten Commits implementiert: identischer warmer Farbton, originaler Analog-Holzrahmen mit transparenten eingebetteten Oberflächen, einzeilige Bedienleiste ohne leere Mixerkanäle und gemeinsame Rasterkanten ohne seitliche Innenabstände. Browserprüfung aller vier Korrekturen einschließlich pixelgenauer Ausrichtung und Hörtest stehen noch aus. Keine Audio-Engine oder Master-Clock wurde dabei verändert. Danach folgt die Themes-Vorschau. Keine weiteren Architekturänderungen ohne Abstimmung.

Aktuelle Arbeitsrichtung: technische Präzision und Minimalismus. Virtuelle Komponenten sind ein späterer Schritt.

### Prüfung durch Claude – 16.12.2026

Alle vier Seiten in Chrome geladen (Desktop 1400 px, Handy 390 px), Abstände gemessen. Hörtest durch Mirek (Punkte 1–8 der Testliste: Synchronität, PLAY/STOP, EXPAND/MINIMAL während der Wiedergabe, Designwechsel, Mixer-Regler, MUTE/SOLO, Mixer speichern/laden, Automation): alles gut.

Bestätigt: keine Programmfehler, keine horizontalen oder inneren Scrollbalken, 17 Spalten mit allen 16 Steps, 30 px Zeilen, leere Kanäle ausgeblendet, Holzrahmen ums Studio in CLASSIC und STUDIO.

Umgesetzt am 16.12.2026 (Details in Abschnitt 6; Leiste, Raster, Mixer und Drum von Mirek online getestet, Analog-Kompaktansicht noch zu testen):
- Eine Bedienleiste oben mit Symbolen und Vollbild-Taste; keine doppelten PLAY- und EXPAND-Tasten mehr.
- Leiste im Noten-Raster; 4 px Versatz zwischen Studio-Tracks und Instrument-Raster behoben.
- Kompakter Mixer; Drum und Analog im Studio kompakt und einheitlich.

Noch offen:
- Analog.html zeigt allein geöffnet keinen Holzrahmen.
- Schwarzer Rand neben dem Holzrahmen: Variante ohne Rand liegt als Vorschlag vor.
- Alle Trennlinien einheitlich und klar definieren (nächster Schritt, wenn das Gröbste einheitlich ist).
- Der warme Farbton kann später in Varianten weiterentwickelt werden; der jetzige Stand ist von Mirek abgenommen.

Lesbarkeit: Studio.html, Drum.html, Analog.html und Themes.html wurden nur neu formatiert. Vorher/Nachher-Bildschirmfotos in allen geprüften Zuständen sind pixelgleich; Funktionen und Audio wurden nicht verändert.

## 12. Erstes Entwicklungsziel

Ein übersichtliches Browser-Musikstudio mit zwei eigenständigen Instrumenten und zwei umschaltbaren Designs.

**Vier HTML-Dateien. Zwei Instrumente. Zwei Themes. Ein Studio.**

Erst wenn diese Grundlage zuverlässig funktioniert und verständlich aufgebaut ist, wird das Projekt erweitert.

## 13. NXT ACOUSTIC

### 13.0 Erledigt und offen (17.12.2026)

**Heute erledigt, V0.8 bis V0.16, alles online**

- Echte Instrumente statt künstlichem Klavier: PIANO, CELLO, HARP; zum Herunterladen MARIMBA, VIBRAPHONE, CONTRABASS
- Download direkt in der App mit Hörprobe, Fortschritt und Löschen (Abschnitt 13.2)
- Gemeinsame Klangbibliothek `library/` mit Lizenzen und Anleitung
- Tonleitern, EVOLVE, Pattern-Speicher P1–P3 mit CHAIN, Zurück-Taste, Oktavenwechsel
- Note Repeat bei einer Taste, Arpeggio ab zwei Tasten; Human Dynamics; Reverb; genaues Timing
- Einfacher erster Blick: zwei Klappbereiche PATTERN und SOUND, Auswahl mit Pfeilen

**Noch zu tun**

| Aufgabe | Issue |
| --- | --- |
| Einbindung ins Studio mit Master-Clock | [Nr. 17](https://github.com/Mirek-Balonis/16-12-2026-NXTSND/issues/17) |
| Arpeggiator-Rhythmen (Sequence) | [Nr. 18](https://github.com/Mirek-Balonis/16-12-2026-NXTSND/issues/18) |
| Weitere Instrumente im Katalog; alte Philharmonia-Tasten entfernen? (Entscheidung Mirek) | [Nr. 14](https://github.com/Mirek-Balonis/16-12-2026-NXTSND/issues/14) |
| Knackser der Harfe über Bluetooth: Rückmeldung von Mirek | [Nr. 13](https://github.com/Mirek-Balonis/16-12-2026-NXTSND/issues/13) |
| Installierbare Version, die ohne Internet öffnet? (Entscheidung Mirek) | [Nr. 19](https://github.com/Mirek-Balonis/16-12-2026-NXTSND/issues/19) |
| Freie Libraries von Native Instruments prüfen | [Nr. 11](https://github.com/Mirek-Balonis/16-12-2026-NXTSND/issues/11) |

### 13.1 Aktueller Stand – V0.16 (17.12.2026)

Online: https://mirek-balonis.github.io/16-12-2026-NXTSND/Acoustic.html

Mireks Hörurteil: Das Piano klingt akustisch und sehr menschlich, auch auf dem Handy. Bedienung und Gesamteindruck von V0.14: „alles perfekt“.

**Was beim Öffnen sichtbar ist:** PLAY, Pattern-Auswahl, GENERATE, Zurück (↶), drei Instrumente und **+** für weitere, Raster, Keyboard mit Oktavenwechsel. Alles Weitere liegt in den Klappbereichen PATTERN und SOUND.

**Standardwerte beim Start (nur nach Absprache mit Mirek ändern)**

| Bereich | Standard | Möglich |
| --- | --- | --- |
| Instrument | PIANO (Salamander) | CELLO, HARP; zum Herunterladen: MARIMBA, VIBRAPHONE, CONTRABASS; LOCAL PIANO als Reserve |
| Pattern | LEGATO | OSTINATO, MELODIC, GENERATE |
| Tempo | 120 BPM | 30–240 |
| SPEED pro Step | 1/8 | 1/16, 1/4 |
| Tonleiter | C Major | 12 Grundtöne, 7 Tonleitern |
| Oktave Pattern / Keyboard | 0 / 0 (C3–C5) | −1 bis +1 |
| EVOLVE | 50 %, AUTO an, alle 2 Patterns | 0–100 %, 1–4 Patterns |
| HUMAN DYNAMICS | 50 % | 0–100 % |
| REVERB | 40 % | 0–100 % |
| Arpeggiator | an, UP, 1/8, 1 Oktave, GATE 100 %, SWING 0 % | 6 Typen, 1/1 bis 1/32, 3 Oktaven, HOLD |
| Tasten | 1 Taste = Note Repeat, ab 2 Tasten = Arpeggio | ARP OFF = Ton klingt, solange gehalten |
| Speicher | P1–P3 leer, CHAIN aus | KEEP füllt, ab 2 Plätzen startet CHAIN |
| Bereiche | PATTERN und SOUND zugeklappt | EXPAND öffnet beide |

**Zurück (↶):** holt das vorherige Pattern samt Tonleiter und Oktave zurück, bis zu 50 Schritte.

**Bekannte Grenzen:** Cello und Harfe haben zwei Dynamikstufen, das Piano vier. Ob die Knackser der Harfe über Bluetooth weg sind, ist noch nicht ausdrücklich bestätigt. Acoustic ist noch nicht im Studio eingebunden (keine Master-Clock).

### 13.2 Instrumente direkt in der App herunterladen (V0.16)

**Umgesetzt und von Mirek freigegeben (17.12.2026): „Wirklich alles. Genial.“**

So geht es: Auf **+** neben den Instrumenten tippen (oder DOWNLOAD im Bereich SOUND). In der App öffnet sich eine Liste mit Name, Gruppe, Größe, Dynamikstufen, Quelle und Lizenz. **PREHEAR** spielt eine Hörprobe, **LADEN** holt das Instrument mit Fortschrittsbalken und Abbruch. Danach steht es neben PIANO, CELLO und HARP, bleibt auf dem Gerät gespeichert und lässt sich in derselben Liste wieder **LÖSCHEN**.

- Die Liste kommt aus `library/katalog.json`, die Klänge aus `library/`. Anleitung für weitere Instrumente: `library/README.md`.
- Gespeichert wird im Browser-Speicher (IndexedDB) des Geräts. Der Browser kann ihn bei Platzmangel oder beim Löschen der Websitedaten leeren; dann lädt man das Instrument neu.
- Nach einem Abbruch oder Fehler wird nichts Halbes gespeichert.
- Nur Klänge mit einer Lizenz, die die Weitergabe erlaubt. **Philharmonia gehört nicht in den Katalog**; eigene Dateien gehen weiter über IMPORT AUDIO.

### 13.3 Ursprüngliches Konzept


NXT ACOUSTIC verbindet akustische Originalaufnahmen mit elektronischer Musikproduktion. Maximale musikalische Möglichkeiten bei minimaler Bedienungskomplexität.

- Erste Bibliothek: Philharmonia Orchestra. Universelle Anbindung weiterer Anbieter. PREHEAR vor Download über verfügbare Original-Tonproben oder Anbieter-Demonstrationen.
- Einzeldateien nutzen, sofern verfügbar und erlaubt; sonst Originalpakete. Originaldateien unverändert lokal speichern und wiederverwenden. Keine Weiterverbreitung ohne Erlaubnis.
- Download-Fortschritt, Größe, Geschwindigkeit, Restzeit soweit verfügbar, CANCEL und RETRY; PAUSE/RESUME soweit unterstützt. Externe Downloads können vom Browser verwaltet werden.
- QUICK TEST ist Default (Ziel 3–5 Samples); OPTIMIZED ist eine musikalisch sinnvolle Auswahl; HIGH QUALITY nutzt alle verfügbaren Samples des Instruments. Bei vollständigen Archiven betrifft die Auswahl den Import. Qualitätswechsel ohne Verlust der Patterns.
- SMART IMPORT erkennt Tonhöhe, Dynamik, Artikulation und Dauer soweit aus den Originaldaten ableitbar. Automatisches Keyboard-Mapping, Multisampling, Multilayering, lokale Favorites und Presets.
- 16-Step-Raster, variable Notenlängen und Pausen. Instrumententypische Patterns und Musical Random. Variable Notenlängen, Sequencer SPEED 1/16, 1/8 (Default) oder 1/4 pro Step, ohne Änderung des Master-Tempos.
- Keyboard-Arpeggiator standardmäßig ON, UP, 1/8, eine Oktave. Einzelne Taste = Note Repeat, ab zwei Tasten Arpeggio aus den gedrückten Tönen.
- HUMAN DYNAMICS global standardmäßig ON (50 % als Startwert), insbesondere für generierte Patterns, außerdem Keyboard, Arpeggio und Sequencer. Sanfte musikalische Velocity-Variation, automatische Dynamik-Layer-Auswahl soweit vorhanden; sonst Lautstärkevariation. 0 % deaktiviert die Variation. Timing bleibt präzise.
- Warme Farben, Holzrahmen, gemeinsames Raster, silberne Regler, EXPAND/MINIMAL gemäß Abschnitt 6.

### 13.4 Verlauf (ältere Stände, nur zum Nachlesen)

#### V0.1 – erster eigenständiger Test

Acoustic.html: Cello als erstes Ziel, lokale Originalsamples, Keyboard, zwei Klangschichten, drei Patterns, variable Notenlängen, einfacher Musical Random und Arpeggiator, Human Dynamics, Favorites. Anbieterlinks und lokaler Import als sichere erste Stufe; direkter Download und ZIP-Automatik abhängig von Anbieter, Browser und Nutzungsrechten. Keine Samples auf GitHub veröffentlichen.

Erst hören und spielen, danach erweitern. Studio, Drum, Analog und Master-Clock bleiben unverändert. Integration erst nach erfolgreichem Einzeltest.

Status: Acoustic.html V0.1 auf GitHub gespeichert. Enthält synthetischen Demo-Klang, lokalen Audio-Dateiimport, einfache Tonhöhen-/Dynamikerkennung aus Dateinamen, zwei Layer, Keyboard-Arpeggiator, drei Patterns, Human Dynamics, variable Notenlängen und einen lokalen Favorite. Importfortschritt, CANCEL und RETRY vorhanden; externe Downloads über Anbieterlinks und Browser. ZIP muss noch lokal entpackt werden; direkte Preview, Download-Automatik, vollständige Artikulationsanalyse und Studio-Integration offen. Browser- und Hörtest stehen aus. Testlink: https://mirek-balonis.github.io/16-12-2026-NXTSND/Acoustic.html

#### Stand V0.7 – 17.12.2026

- Eigenständiges Acoustic.html; Studio, Drum, Analog und Master-Clock unverändert.
- LOCAL PIANO erzeugt lokal 40 synthetische Samples: fünf Tonhöhen, vier Dynamikstufen PP/P/F/FF, zwei Klangschichten Hammer/Strings und Resonance. Klangfarben unterscheiden sich durch Obertöne, Anschlag und Hammergeräusch. Mireks Hörurteil: noch zu synthetisch; echte Klavieraufnahmen sind nächstes Ziel.
- Sequencer SPEED 1:1 als Default, 1:2 und 1:4 optional; 16-Step-Raster mit Sechzehntel-Grundraster und variablen Notenlängen in LEGATO, OSTINATO, MELODIC und Musical Random. Arpeggiator separat regelbar, Default-Speed 1.
- Human Dynamics, lokaler Audioimport und Bibliotheksauswahl vorhanden. PP/P/F/FF-Vergleichstasten implementiert; vollständiger Browser- und Hörtest der letzten Änderungen offen.
- Philharmonia-Auswahl und Downloadversuch implementiert, aber Download nicht erfolgreich bestätigt. Allgemeiner Bibliotheksdownload, echte PREHEAR-Vorschau und ZIP-Automatik werden zurückgestellt, nicht aufgegeben.
- Nächste Priorität: Salamander Grand Piano V3 (Yamaha C5, CC BY 3.0 laut Anbieter; konkrete Dateien und Lizenzhinweise vor Integration prüfen). Kleine Auswahl echter Samples mit vier deutlich unterschiedlichen Dynamikstufen als Default, automatische Erstladung und lokale Speicherung; synthetisches Piano als Offline-Reserve. Später vollständige Bibliothek mit bis zu 16 Dynamikstufen. Dynamikstufen und unabhängig regelbare Klangschichten sind unterschiedliche Funktionen; Resonanzsamples separat prüfen. Keine bloße Lautstärkevariation als Ersatz für echte Klangfarben.
- Testlink: https://mirek-balonis.github.io/16-12-2026-NXTSND/Acoustic.html?v=7

#### SALAMANDER PIANO – 17.12.2026 (V0.8, Claude)

- Neuer Standardklang in Acoustic.html: echte Aufnahmen eines Yamaha-C5-Flügels von Alexander Holm (CC BY 3.0). Quelle, Lizenz und Änderungen stehen in `library/salamander-piano/LIZENZ.md`. Diese Lizenz erlaubt die Weitergabe mit Namensnennung; die Regel „Keine Samples auf GitHub veröffentlichen“ gilt weiter für Philharmonia.
- 44 Aufnahmen (4,1 MB): 11 Töne von C3 bis C6, je vier echte Dynamikstufen. Die Tasten PP/P/F/FF spielen genau diese Stufen. Idee, Tonzonen und Stufenauswahl stammen aus dem alten Projekt (`archiv/src.zip`, akoustikPianoEngine.ts); Filz, Hall und Pedal sind bewusst noch nicht dabei.
- Töne klingen mit Dämpfer weich aus. Ohne ARP klingt eine Taste, solange sie gehalten wird.
- Der Browser speichert die Aufnahmen nach dem ersten Laden. Sind sie nicht erreichbar, übernimmt LOCAL PIANO als Reserve; RETRY lädt erneut.
- Technisch geprüft in Chromium (Desktop 1200 px, Handy 390 px): Laden, vier Stufen, PLAY/STOP, Halten/Loslassen, Favorite, Reserve, keine Programmfehler. **Hörtest durch Mirek steht aus.**
- Nächster Schritt nach bestandenem Hörtest: Download weiterer Instrumente.

#### REVERB, EVOLVE, SPEED – 17.12.2026 (V0.9, Claude)

- **REVERB:** silberner Drehregler, 0–100 %, Start 40 % (seit V0.11). Warmer Holzraum aus dem alten Projekt (akoustikPianoEngine.ts).
- **EVOLVE** wie in ANALOG: INTENSITY (Start 25 %), EVOLVE, ORIGINAL, KEEP, AUTO (Start an) und EVERY 1–4 Patterns (Start 2). Zusatznoten erscheinen türkis und etwas leiser; das eigene Pattern bleibt unverändert. Unterschied zu ANALOG: Zusatznoten dürfen auch über liegenden Noten erklingen und werden dann nach harmonierenden Intervallen ausgewählt.
- **SPEED** ist jetzt der Notenwert pro Step wie RATE in ANALOG: 1/16, 1/8 (Default), 1/4. Ersetzt 1:1, 1:2, 1:4. Die Notenlänge wird deshalb in Steps angegeben.
- **Timing:** Der Sequencer plant die Töne im Voraus an der Audio-Uhr und wackelt nicht mehr. Master-Clock und Studio sind unverändert.
- Technisch in Chromium geprüft (Desktop und Handy). **Hörtest durch Mirek steht aus.**

#### SCALES, NOTE REPEAT, ARPEGGIATOR – 17.12.2026 (V0.10, Claude)

- **ROOT / SCALE:** dieselben 7 Tonleitern wie in ANALOG, Default C Major. Gelten für Raster, Patterns, GENERATE, EVOLVE, PREHEAR und Keyboard. Beim Wechsel behalten vorhandene Noten ihre Stufe. Tasten außerhalb der Tonleiter sind abgedunkelt und spielen den nächsten passenden Ton; mit Chromatic sind alle 12 Töne frei.
- **Arpeggiator nach dem Vorbild von Maschine (Native Instruments):** 1 Taste = NOTE REPEAT, ab 2 Tasten = ARPEGGIO. TYPE: Up, Down, Up & Down, Order Played, Chord, dazu Random. RATE 1/1 bis 1/32 mit Triolen und Punktierten (Default 1/8), OCTAVES 1–3, GATE 0–200 %, SWING, HOLD. Läuft der Sequencer, steigt der Arpeggiator im Takt ein. Von Maschine noch nicht enthalten: Sequence, Retrigger, Repeat, Offset, Inversion, Dynamic.
- ARP SPEED entfällt, weil RATE den ganzen Bereich abdeckt.
- **HUMAN DYNAMICS** und **EVOLVE INTENSITY:** Default 50 %, bis 100 %. Beide als silberne Drehregler.
- Computertastatur: A W S E D F T G Z H U J K spielt C bis C.
- Technisch in Chromium geprüft. **Hörtest durch Mirek steht aus.** Klangurteil Mirek zu V0.9: klingt akustisch, gefällt.

#### PATTERNS P1–P3 UND DREI INSTRUMENTE – 17.12.2026 (V0.11, Claude)

- **KEEP / P1 / P2 / P3 / CHAIN / RESET** wie in ANALOG: KEEP legt das Pattern samt Tonleiter und türkisen EVOLVE-Noten im nächsten freien Platz ab. Ab zwei Plätzen startet CHAIN: jedes Pattern läuft zweimal, Reihenfolge P1-P2 bzw. P1-P2-P1-P3. Antippen von P1–P3 lädt das Pattern und beendet CHAIN. Abweichung zu ANALOG: CHAIN beginnt immer am Pattern-Anfang.
- **INSTRUMENT:** SALAMANDER PIANO (beim Start aktiv), CELLO, HARP und LOCAL PIANO als Reserve, umschaltbar auch während der Wiedergabe. Cello und Harfe werden erst beim ersten Antippen geladen. Quellen: Versilian Studios, CC0.
- Cello und Harfe haben zwei echte Dynamikstufen (Salamander: vier). PP/P nutzen die leise, F/FF die laute Aufnahme.
- **Neues Instrument hinzufügen:** Unterordner in `library/` anlegen und einen Eintrag in `INSTRUMENTS` in Acoustic.html ergänzen.
- REVERB Default 40 %.
- Technisch in Chromium geprüft. **Hörtest von Cello, Harfe und CHAIN durch Mirek steht aus.** V0.10 hat Mirek auf dem Handy gehört: klingt akustisch.

#### Laden der Instrumente – 17.12.2026 (V0.12, Claude)

- Nach dem Start holt Acoustic.html Cello und Harfe im Hintergrund; das Umschalten geht danach auch ohne Verbindung. Fehlgeschlagene Dateien werden bis zu dreimal versucht, die Meldung nennt den Grund.
- Anlass: Mirek konnte Cello und Harfe zeitweise nicht laden, kurz darauf ging es. Ursache nicht sicher geklärt.
- Die Philharmonia-Tasten (STRINGS, WOODWIND, BRASS, PERCUSSION, DOWNLOAD) funktionieren noch nicht und stehen deshalb als „in Arbeit“ nur in EXPAND.

#### EINFACHER EINSTIEG, OKTAVEN, WENIGER KNACKSER – 17.12.2026 (V0.14, Claude)

- **Erster Blick (Wunsch Mirek):** sichtbar sind nur PLAY, Pattern-Auswahl, GENERATE, die drei Instrumente, Raster und Keyboard. Alles Weitere liegt in zwei Klappbereichen: **PATTERN** (Tempo, Tonleiter, Speicher, Evolve) und **SOUND** (Reverb, Dynamik, Arpeggiator, Test, Library). EXPAND öffnet beide, MINIMAL schließt beide. Es wurde nichts entfernt.
- **Pfeile ‹ ›** an jeder Auswahl und an BPM: ein Tipp wechselt zum nächsten Wert, die Mitte öffnet weiterhin die Liste. Auf Touch-Geräten sind Tasten und Keyboard größer.
- **Oktaven:** Keyboard −1 / 0 / +1 (C2 bis C6) direkt über den Tasten, Pattern-Oktave OCT im Bereich PATTERN. Dafür 30 zusätzliche tiefe Aufnahmen, die erst bei Oktave −1 geladen werden.
- **Knackser bei der Harfe** (Mirek, Handy über Bluetooth): In den Harfenaufnahmen kein hörbarer Fehler gefunden; die Harfe hielt aber viele Töne lange und rechnete rund 50 % mehr als das Piano. Entlastung: kürzerer Nachklang, höchstens 20 Töne gleichzeitig, größere Audiopuffer auf Handys, mehr Vorausplanung, weiches Ausblenden bei STOP, Limiter für Spitzen. **Wirkung auf dem Handy noch nicht bestätigt.**

## 14. NXTSND-Website – modulare Portierung (Vorbereitung, 18.12.2026)

Auftrag: [Issue #20](https://github.com/Mirek-Balonis/16-12-2026-NXTSND/issues/20). Vorlage ist https://nxtsnd.page.gd/. Die Website wird separat unter website/ vorbereitet; bestehendes Studio, Instrumente, Themes, library/, buch/, archiv/ und Root-index.html bleiben unverändert.

### Zielstruktur (mit Mirek besprochen)

```text
website/
  index.html
  nextdb.html
  converter.html
  stories.html
  workshops.html
  visuals.html
  mystack.html
  workplan.html
  survey.html
  discussion.html
  assets/
  css/
  js/
  data/
```

Jeder Hauptbereich ist direkt aufrufbar und unabhängig austauschbar. NXT CONVERTER ist ein eigenständiges Modul. Gemeinsame Navigation, Gestaltung und Ressourcen; relative Links, keine neue Framework-Abhängigkeit ohne Absprache. Originalfunktionen, Inhalte, 74 NXTDB-Tools und EN/DE erhalten. Dateinamen und genaue Datenaufteilung anhand des Originals verifizieren. Instrumentenraster und Transportregeln gelten für Instrumente, nicht pauschal für redaktionelle Seiten.

### Bewertung nach Abschnitt 9

1. Machbarkeit: statische HTML/CSS/JS-Seiten sind für GitHub Pages geeignet; serverseitige Funktionen und externe APIs zuerst inventarisieren.
2. Aufwand: Original übernehmen, anschließend jeweils einen Bereich modularisieren und testen.
3. Browserlast: nur benötigte Ressourcen laden, gemeinsame Dateien wiederverwenden, keine unnötigen Bibliotheken.
4. Verständlichkeit: lesbare HTML-Dateien, klare Namen, ein Hauptbereich pro Datei.
5. Selbstständigkeit: jedes Modul direkt testen und separat bearbeiten; gemeinsame Schnittstellen dokumentieren.

### Ablauf und Freigabe

- Vollständiges Original-Backup (Quellprojekt oder InfinityFree-Webroot inklusive versteckter Konfiguration, soweit relevant; keine Zugangsdaten veröffentlichen). Bestand, Links, Daten, Rechte und Abhängigkeiten erfassen.
- Browserdaten (Theme, Sprache, Workplan, My Stack, Umfrage, Diskussion, Studio-Projekte) prüfen; origin-gebundene Daten vor Umzug exportieren und Import testen. Keine Daten löschen.
- Original in website/ übernehmen, zuerst Navigation und nextdb.html sowie converter.html modularisieren; weitere Bereiche einzeln. Keine leeren Ersatzseiten als fertigen Import ausgeben.
- GitHub Pages Test unter /website/; Desktop/Handy, Navigation, Funktionen, Daten, EN/DE und Lizenzangaben vergleichen. Helga koordiniert und prüft, Claude QA, Mirek gibt frei. Keine gleichzeitigen Änderungen an derselben Datei.
- Studio nur über Link anbinden; Master-Clock und Audio unverändert. Alte Adresse bleibt aktiv; Umleitung oder Domainwechsel erst nach Mireks Freigabe.

Status: Planung vorbereitet, Originaldateien noch nicht verfügbar bzw. geprüft. Kein Import, keine Veröffentlichung und keine Änderung an Programmdateien.

## 15. NXT SYNTH und NXT RIFFER (Claude, 18.12.2026)

Auf Mireks Wunsch von der Website https://nxtsnd.page.gd/ (STUDIO → Riffer und Synth) als eigenständige Instrumente nachgebaut. Beide halten die Instrumenten-Vorlage aus Abschnitt 6 ein: Master-Clock, Master-Tempo, gemeinsame Tonleiter (KEYS), Studio-Keyboard, EXPAND/MINIMAL, Namenszeile. Im Studio sind sie über die Instrument-Auswahl im Mixer wählbar (Kürzel **SY** und **RF**). Der Code der Website ist eine fertig gebaute App; deshalb sind die Instrumente nach Aussehen und Funktion neu geschrieben, nicht Zeile für Zeile kopiert.

### NXT SYNTH (Synth.html)

- **Raster 8 × 16** in der gewählten Tonart. Klick setzt eine Note mit der Länge aus NOTE LEN (1–8 Steps), erneuter Klick löscht. Lange Noten zeigen ihren Ausklang dunkler orange.
- **SOUND:** 9 Klänge wie auf der Website – Ladder Bass, Acid Bass (303), Raw Dual-Osc Bass, Singing Mono Lead, Bright Poly Brass Lead, Pulse Vintage Lead, Chorus String Pad, Glass Shimmer Pad, Lo-fi Choir Pad. Regler: Cutoff, Resonance, Env amt, Attack, Release, Detune, Delay, Volume.
- **RIFF GEN:** OCTAVE BASS, OFFBEAT STABS, ARPEGGIO, NEW RIFF, EVOLVE (verändert den Riff nach jedem Durchlauf leicht), KEEP, ORIGINAL.
- **KEY & STEPS:** BPM, ROOT, SCALE, OCT, RATE (1/16, 1/8), NOTE LEN, LOOP (4–16).
- **KEYBOARD:** polyphon, Töne werden gehalten. SCALE LOCK, REPEAT (1/4–1/32 im Tempo), OCT ‹ ›, PC-Tasten.
- Nicht übernommen: Vocoder, Mikrofon und Sampler-Stimme der Website.

### NXT RIFFER (Riffer.html)

- **PITCH-Raster 12 × 16:** ein Ton pro Step, 12 Stufen der Tonleiter ab ROOT/OCT. Klick setzt den Ton des Steps, erneuter Klick löscht.
- **Spuren unter dem Raster** (auch in MINIMAL sichtbar): **LEN** (Notenlänge), **LOUD** (Lautstärke), **REP** (1–4 Anschläge im Step). Klick schaltet 1 → 2 → 3 → 4.
- **LANES:** pro Spur Schloss (GENERATE ändert sie nicht), ◀ ▶ (um einen Step verschieben), ⚄ (nur diese Spur würfeln). ⚄ GENERATE würfelt alle offenen Spuren.
- **PATTERN P1 → P2:** P1 und P2 mit Wiederholungen ×1–×8. P1 spielt so oft wie eingestellt, danach P2, sobald P2 Noten hat. P1 → P2 kopiert, ⇄ SWAP tauscht, CLEAR leert das bearbeitete Pattern.
- **KEY & STEPS:** BPM, ROOT, SCALE, OCT, STEPS (8, 12, 16), RATE, MODE (Forward, Back, Ping-pong, Random).
- **SOUND:** SYNTH (Saw, Square, Triangle, Pluck) mit Cutoff, Resonance, Env amt, Decay, Delay, Volume – oder **SAMPLES** (V1.1): alle 71 Instrumente der Klangbibliothek `library/` (dieselben wie in NXT ACOUSTIC, nach Gruppen sortiert). Geladen wird ein Instrument erst, wenn es gewählt wird. Pro Ton nimmt der Riffer die nächste echte Aufnahme und passt die Tonhöhe an; LOUD wählt die passende Dynamikstufe. KEYBOARD mit OCT ‹ › und PC-Tasten.
- **PATTERNS** (V1.1): 12 fertige Riffs als PRESET – Disco Octave Pulse, Acid Squelch, Arp Up, Arp Up & Down, Berlin School, Trance Gate, Funk Stabs, Minimal Pulse, Dub Echo, Ratchet Roll, Walking Bass, Ping Melody. Ein Preset füllt P1 und legt eine passende Variation in P2 (zweite Hälfte zwei Stufen höher, neuer Schluss). Alle Presets sind Stufen der Tonleiter und folgen damit ROOT/SCALE bzw. der gemeinsamen Tonleiter im Studio. **MY PATTERNS:** SAVE speichert P1, P2 und Einstellungen unter einem Namen, LOAD lädt, DELETE löscht – gespeichert im Browser, also nur auf diesem Gerät.

### Offen

- Mit Ton prüfen (bisher nur im Browser ohne Lautsprecher getestet).
- Die Website-Version des Riffers steuert andere Spuren an; hier hat der Riffer seinen eigenen Klang. Soll er später ein anderes Instrument im Studio spielen, wird die Vorlage dafür erweitert.

## 16. NXT RIPPER (Claude, 18.12.2026)

Nachbau von MODULE 03 · SAMPLE CHOPPER „RIPPER“ der Website (nxtsnd.ai.studio). Hält die Instrumenten-Vorlage aus Abschnitt 6 ein; im Studio wählbar mit Kürzel **RP**. Der Ripper hat keine Tonhöhe und deshalb keine ROOT-/SCALE-Listen – die gemeinsame Tonleiter betrifft ihn nicht.

- **VOICES & NOISES:** 16 Bänke wie auf der Website (01 Kraftwerk — Robot Vocoder … 16 Choir — Voices & Breath FX), jede mit eigenem Tempo und 8 gleich langen Slices (je ein Schlag). Die Bank-Namen beschreiben den Stil. **Alle Klänge werden im Browser erzeugt** – Stimmen per Formant-Synthese (Silben wie RO-, -BOT, MU-, -SIK), Geräusche aus Rauschen und Oszillatoren (Sirenen, Horn, Crowd, Scratches, Glitches, Funk …). Es sind keine fremden Aufnahmen enthalten. Eine Bank wird beim ersten Wählen in Sekundenbruchteilen berechnet.
- **LOAD SAMPLE:** eigene Audiodatei laden; sie wird in 8 gleiche Slices geschnitten (Bank „EIGENES SAMPLE“).
- **MATCH:** allein geöffnet stellt MATCH das Tempo auf das Bank-Tempo; im Studio (Master-Tempo) wird stattdessen Rate/Pitch angepasst.
- **Wellenform** mit den 8 Slices, der gespielte Slice leuchtet auf.
- **Raster 8 × 16:** Zeilen = Slices P1–P8 (Name des Slices links), Klick setzt einen Schlag. **SLICE PADS** P1–P8 zum Live-Spielen, am Computer Tasten 1–8. Das Studio-Keyboard spielt P1–P8 auf den weißen Tasten ab C.
- **SOUND:** Cutoff, Rate/Pitch (25–200 %), Slice Len (5–100 %), Delay, Volume; CHOKE (neuer Slice beendet den alten), REVERSE (jeder Slice rückwärts).
- **GENERATE / STEPS:** EUCLID (HITS, ROTATE, SPREAD = auf wie viele Slices verteilt), RANDOM, CLEAR, UNDO; BPM, RATE, STEPS.

**V1.1 (19.12.2026) – wie in ANALOG:**

- **EVOLVE / NON-DESTRUCTIVE:** INTENSITY, EVOLVE, ORIGINAL, KEEP VARIATION, AUTO / LOOP, EVOLVE EVERY 1–4 Patterns. EVOLVE ergänzt Schläge (türkis), das Original (orange) bleibt unverändert, bis KEEP VARIATION gedrückt wird.
- **KEEP P1–P3 und CHAIN:** KEEP legt Muster, Länge und Bank in den nächsten freien Platz. Ab P2 läuft die Kette automatisch: P1 → P2 (bzw. P1 → P2 → P1 → P3), jedes Pattern zweimal, jedes mit seiner eigenen Bank. Klick auf P1–P3 lädt das Pattern, RESET P1/P2/P3 leert die Plätze.
- **SAVE / LOAD:** speichert Sample + Sequenz + P1–P3 + Regler im Browser (IndexedDB, damit auch große eigene Samples passen; nur auf diesem Gerät).
- **EXPORT FILE / IMPORT FILE:** dasselbe als Datei (JSON, eigenes Sample als 16-Bit-PCM darin) – zum Sichern oder auf ein anderes Gerät bringen.
- **EXPORT WAV:** die aktuelle Bank bzw. das eigene Sample (alle 8 Slices) als WAV herunterladen.

**V1.2 (19.12.2026):**

- **Raster 8 × 8** über die ganze Breite (Beschriftung + 8 Steps, 44 px hoch), bündig mit den 8 Slices der Wellenform darunter. 8 Steps = ein Takt in 1/8 (RATE 1/16 und STEPS 4/6 bleiben wählbar). Bewusste Ausnahme vom 17-Spalten-Raster auf Mireks Wunsch.
- **40 Bänke aus dem Buch** „KI tötete den Videostar“ (Gruppe AUS DEM BUCH), chronologisch nach den Kapiteln: Mellotron, Oldfield – Tubular Bells, Kraftwerk – Autobahn, Boney M, Tangerine Dream, Jarre – Oxygène, Moroder – I Feel Love, Fairlight, Cabaret Voltaire, Phil Collins – Gated Drums, Ultravox, Yazoo, Synth Ban 1982, Thriller, New Order – Blue Monday, Herbie Hancock – Rockit, Prince – LinnDrum, Aya RL, Jarre – Zoolook, Kate Bush, Depeche Mode, Trevor Horn – ZTT, **Art of Noise**, Akai MPC60, Grand Upright, Dr. Dre, **Aphex Twin**, Big Beat, Cher – Auto-Tune, Napster, Radiohead – Idioteque, Ableton, The Prodigy, J Dilla, Burial, Daft Punk, Billie Eilish, Holly+, Suno & Udio, Epilog – Wo ist der Mensch?
- Jede Bank (auch die 16 Website-Bänke, Gruppe WEBSITE) bringt **ihr eigenes Pattern im passenden Stil** mit: Beim Wählen einer Bank wird das Pattern geladen (UNDO holt das alte zurück); allein geöffnet wird auch das Bank-Tempo übernommen.
- Alle Klänge sind Stil-Anlehnungen und werden im Browser erzeugt – keine Aufnahmen und keine Liedtexte der Künstler, nur einzelne Silben und Titelwörter.
- Ältere gespeicherte Stände (V1.1, 16 Steps) werden beim Laden auf 8 Steps gekürzt und auf die Website-Bänke umgestellt.

Hinweis: Anfangs wurde „Ripper“ als „Riffer“ verstanden; deshalb gibt es beide Instrumente (Abschnitt 15 und 16).

## Projektteam

- Mirek Balonis – Projektinhaber, kreative Leitung und Musikproduktion.
- Helga – erste Projektpartnerin, Koordination. Aktualisiert die Projektbeschreibung und schreibt Prompts. Programmiert nicht.
- ChatGPT – technischer KI-Partner für Architektur und Entwicklung.
- Claude – KI-Partner für Prüfung, Lesbarkeit und Qualitätskontrolle.
- Weitere KI-Partner können für Instrumentenentwicklung, Design und Qualitätskontrolle hinzukommen.

Gemeinsame KI-Arbeitsregeln: [AGENTS.md](AGENTS.md).

---

**NXTSND – So einfach wie möglich, so komplex wie nötig.**
