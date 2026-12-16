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
- **Riffer.html** – eigenständiger Riff-Sequencer (4 Spuren: Tonhöhe, Länge, Lautstärke, Wiederholung; Pattern 1 → Pattern 2). Aus `archiv/src.zip` (RifferSeq) nach der Instrumenten-Vorlage portiert, 16.12.2026.
- **Themes.html** – zentrale Designverwaltung

Dazu kommen:

- **index.html** – Startseite des Online-Links, leitet direkt zu Studio.html weiter.
- **archiv/** – ältere Projektstände, die nicht mehr benutzt werden (z. B. `archiv/src.zip`, ein früheres React-Projekt). Nichts darin wird vom Studio geladen.

Zusätzliche Dateien werden nur ergänzt, wenn sie technisch notwendig sind und gemeinsam besprochen wurden.

## 3. Studio.html

Das Studio verbindet die Instrumente miteinander.

In der ersten Entwicklungsphase werden ausschließlich DRUM und ANALOG integriert.

Im oberen Bereich befindet sich ein Auswahlfenster, mit dem zwischen zwei Designs gewechselt werden kann:

- CLASSIC
- STUDIO

## 4. Eigenständige Instrumente

DRUM, ANALOG und RIFFER sind unabhängige Instrumente.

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
- EXPAND oben öffnet Mixer **und** Instrument zusammen, MINIMAL schließt beides. Mit ≡ lässt sich in EXPAND nur das Mischpult schließen und wieder öffnen.
- Die Leiste bleibt beim Scrollen oben sichtbar. Man muss nie nach unten suchen.
- Die Leiste liegt auf dem gemeinsamen 17er-Raster: Jede Taste ist genau so breit wie ein Noten-Button (eine Spalte) und 30 px hoch, rechtsbündig. NXTSND steht links. Das Tempo-Feld nimmt 2 Spalten. Ist eine Spalte schmaler als 28 px (Handy), nimmt jede Taste 2 Spalten; die Leiste bricht dann rechtsbündig in eine zweite Zeile um.
- Symbole statt Wörter, der volle Name erscheint als Info beim Darüberfahren:

| Symbol | Bedeutung |
| --- | --- |
| D / A / R | Instrument DRUM / ANALOG / RIFFER anzeigen (erster Buchstabe des Instruments) |
| ♪ | Audio an |
| C / S | Design CLASSIC / STUDIO wechseln |
| ♩ 120 | Tempo (BPM) |
| ▶ / ■ | Play / Stop für alle Instrumente |
| SAVE / LOAD | Mixer speichern / laden (nur in EXPAND sichtbar) |
| + | Instrument hinzufügen |
| ≡ | Mischpult schließen / öffnen (nur in EXPAND; das Instrument bleibt offen) |
| ▾ / ▴ | EXPAND / MINIMAL |
| ⛶ / ✕ | Vollbild an / aus (nur wo der Browser Vollbild kann) |

#### Mixer (verbindlich)

- Pro Kanal eine Kopfzeile: Instrument-Auswahl (Name ohne „.html“, z. B. DRUM), **M** (Mute), **S** (Solo). Darunter die 4 Regler PAN, DLY (Delay Send), REV (Reverb Send), VOL (Level).
- Master/FX in einer Zeile: links **MASTER** in der Titelschrift (wie NXTSND oben links), rechts daneben die Regler TIME, FDBK, DLY, REV, THR, RATIO, OUT. Die Master-Regler stehen auf derselben Höhe wie die Kanal-Regler (unten bündig).
- Kurze Namen, voller Name als Info beim Darüberfahren. Die Kanäle stehen auch auf dem Handy nebeneinander.

#### Instrumente im Studio – gleiche Ordnung für alle (verbindlich)

Diese Regeln gelten für Drum, Analog und **jedes künftige Instrument**, sobald es im Studio läuft. Allein geöffnet behält jedes Instrument sein eigenes Aussehen.

1. **Namenskopf:** Ganz oben eine Zeile in der Titelschrift (siehe „Schrift und Abstände“): **NXT** (orange) + **Name** (hell) + **· Zusatzname** (grau). Beispiele: „NXT 909 · RHYTHM COMPOSER“, „NXT ANALOG · MODULAR SYNTHESIZER“. Im Namenskopf steht immer **NXT**, nie NXTSND (NXTSND ist der Name des Studios). Keine Versionsnummer. Der große eigene Titel, Untertitel, Statusanzeigen wie READY und die Fußzeile werden im Studio ausgeblendet.
2. **Raster zuerst:** Direkt unter dem Namenskopf steht das Noten-/Step-Raster, genau wie in MINIMAL. Beim Aufklappen springt nichts.
3. **Danach die übrigen Bereiche** in ihrer bisherigen Reihenfolge.
4. **Gleicher Rand:** Alle Bereiche liegen bündig mit dem Raster, ohne eigene Kästen und ohne seitlichen Innenabstand. Bereiche werden nur durch eine feine Linie oben getrennt. Kleine Module (z. B. OSC, FILTER) dürfen als Karten nebeneinander stehen, ihre Außenkanten bleiben bündig mit dem Raster.
5. **Bereichsnamen** (z. B. PATTERN BROWSER, RIFF GENERATOR) einheitlich: 10 px, orange, linksbündig, gleiche Schrift.
6. **Tasten und Auswahllisten** 30 px hoch, nur so breit wie nötig, eng nebeneinander (4 px Abstand).
7. **Tempo nur oben:** Im Studio gibt allein das Master-Tempo (♩ in der Leiste oben) den Takt vor. Das eigene Tempo-Feld eines Instruments (`id="bpm"`, z. B. der TEMPO-Regler im Drum, das BPM-Feld im Analog) wird im Studio ausgeblendet. Allein geöffnet bleibt es.
8. Sonst wird nichts entfernt: Jede Funktion bleibt im Studio erreichbar.

#### Instrumenten-Vorlage – damit neue Instrumente automatisch passen (verbindlich)

Das Studio kennt keine Dateinamen. Es erkennt ein Instrument an seinem Aufbau und stellt es dann automatisch nach den Regeln oben dar (Namenskopf, Raster zuerst, gleiche Ränder, gleiche Bereichsnamen, gleiche Tasten). Jedes neue Instrument hält deshalb diesen Aufbau ein:

| Baustein | So muss es im Instrument aussehen | Was das Studio daraus macht |
| --- | --- | --- |
| Hauptbereich | Alles steht in einem `<main>`. | Grundlage für alle Regeln. |
| Name | `<h1>NXTSND NAME</h1>`, z. B. `NXTSND ANALOG`. Eine Versionsnummer darf als `<small>V1.0</small>` dahinter stehen. Soll der Name im Studio kürzer sein, steht er im h1 als `data-nxt-name`, z. B. `<h1 data-nxt-name="909">NXTSND DRUM 909</h1>`. | Namenskopf: **NXT** orange + Name hell („NXT ANALOG“, „NXT 909“). NXTSND und Version werden weggelassen. |
| Zusatzname | Eine Unterzeile direkt unter dem Namen (`<p>` oder im `<header>`), Teile mit „·“ getrennt, z. B. `RHYTHM COMPOSER · 4 × 16`. | Der erste Teil wird grau als „· ZUSATZNAME“ angehängt. |
| Raster | Das Step-/Noten-Raster hat `id="grid"`, 17 Spalten (1 Beschriftung + 16 Steps), 30 px Zeilen, 2 px Abstand. | Steht im Studio ganz oben, bündig mit Leiste und Studio-Tracks. |
| Transport | Tasten `id="play"` und `id="stop"` in einer Leiste mit `class="transport"`. | Werden im Studio ausgeblendet; die Leiste oben steuert alles. |
| EXPAND/MINIMAL | Eine Taste `class="expand"` in der Transport-Leiste, die `body.minimal` umschaltet. | Wird im Studio von ▾/▴ oben gesteuert. |
| Bereiche | Jede Funktionsgruppe ist ein `<section>` mit Bereichsname als `<h3>` oder `.screen`. | Ohne Kasten, bündig, feine Linie oben, Bereichsname 10 px orange links. |
| Tasten | Normale `<button>` und `<select>`. | 30 px hoch, nur so breit wie nötig, 4 px Abstand. |
| Regler | Silberne Drehregler nach dem Drehregler-Standard. | Bleiben unverändert. |
| Master-Clock | Funktionen `nxtSyncStart(zeit)` und `nxtSyncStop()`; Tempo-Feld `id="bpm"` in einem `<label>`. | Synchroner Start/Stopp und Master-Tempo aus dem Studio; das eigene Tempo-Feld wird im Studio ausgeblendet. |

Ein Instrument, das diese Vorlage einhält, braucht im Studio keine eigene Anpassung. Wenn ein neues Instrument etwas braucht, das hier nicht passt, wird zuerst die Vorlage erweitert (und hier dokumentiert), nicht ein Sonderfall für ein einzelnes Instrument gebaut.

#### Schrift und Abstände (verbindlich)

Im Studio und in allen eingebetteten Instrumenten gilt **eine** Schrift: Arial. Es gibt nur drei Stufen:

| Stufe | Schrift | Wofür | Farbe |
| --- | --- | --- | --- |
| Titel | 12 px, fett, 2 px Zeichenabstand, Großbuchstaben | **NXTSND** oben links, **MASTER**, Namenskopf der Instrumente („NXT ANALOG“) | „NXT“ immer orange, der Rest hell, Zusatzname grau und nicht fett |
| Namen | 10 px, normal | Bereichsnamen (PATTERN BROWSER, RIFF GENERATOR …) und Reglernamen (PAN, DLY, TIME …) | Bereichsnamen orange, Reglernamen hell |
| Tasten | 11 px | Beschriftung von Tasten und Auswahllisten | wie bisher |

Die Werte unter den Reglern (orange Zahlen) bleiben, wie sie sind.

Abstände:
- **Oben/unten:** 4 px zwischen allen Blöcken: Leiste → Mixer → Instrument (Namenskopf) → Raster → Bereiche. In MINIMAL: Leiste → Raster 4 px. Innerhalb eines Kastens (Kanal, Master) 4 px Innenabstand.
- **Links:** Jeder Titel beginnt 5 px innerhalb der gemeinsamen Kante, genau wie MASTER in seinem Kasten (1 px Rahmen + 4 px). NXTSND, MASTER (auf dem Handy) und „NXT ANALOG“ stehen damit auf derselben Linie (gemessen: 33 px bei Rand 28 px, Desktop und Handy).
- Tasten, Raster und Kästen bleiben bündig an der Kante (siehe „Gleiche Kanten“).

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
- Eine Regel für alle Instrumente im Studio (keine Dateinamen) und die Instrumenten-Vorlage: neue Instrumente passen automatisch.
- Einheitlicher Namenskopf „NXT ANALOG · MODULAR SYNTHESIZER“, „NXT 909 · RHYTHM COMPOSER“.
- MASTER in der Titelschrift, Master-Regler in einer Linie auf Höhe der Kanal-Regler.
- Schrift und Abstände: eine Schrift (Arial) in drei Stufen, 4 px zwischen allen Blöcken, alle Titel links auf einer Linie.
- Tempo-Feld der Instrumente im Studio ausgeblendet (Master-Tempo oben gilt).
- Mischpult-Taste ≡: Mixer in EXPAND schließen, Instrument bleibt offen.
- Drittes Instrument RIFFER (Riffer.html) nach der Vorlage: läuft allein und im Studio (über + hinzufügen), synchron mit der Master-Clock, Klang über den Studio-Mixer (Pegel im Kanal gemessen). Hörtest durch Mirek steht noch aus.

Noch offen:
- Analog.html zeigt allein geöffnet keinen Holzrahmen.
- Schwarzer Rand neben dem Holzrahmen: Variante ohne Rand liegt als Vorschlag vor.
- Alle Trennlinien einheitlich und klar definieren (nächster Schritt, wenn das Gröbste einheitlich ist).
- Feinschliff des Aussehens geht weiter (Mirek: „noch nicht perfekt, aber schon viel besser“).
- Der warme Farbton kann später in Varianten weiterentwickelt werden; der jetzige Stand ist von Mirek abgenommen.

Lesbarkeit: Studio.html, Drum.html, Analog.html und Themes.html wurden nur neu formatiert. Vorher/Nachher-Bildschirmfotos in allen geprüften Zuständen sind pixelgleich; Funktionen und Audio wurden nicht verändert.

## 12. Erstes Entwicklungsziel

Ein übersichtliches Browser-Musikstudio mit zwei eigenständigen Instrumenten und zwei umschaltbaren Designs.

**Vier HTML-Dateien. Zwei Instrumente. Zwei Themes. Ein Studio.**

Erst wenn diese Grundlage zuverlässig funktioniert und verständlich aufgebaut ist, wird das Projekt erweitert.

## Projektteam

- Mirek Balonis – Projektinhaber, kreative Leitung und Musikproduktion.
- Helga – erste Projektpartnerin, Koordination. Aktualisiert die Projektbeschreibung und schreibt Prompts. Programmiert nicht.
- ChatGPT – technischer KI-Partner für Architektur und Entwicklung.
- Claude – KI-Partner für Prüfung, Lesbarkeit und Qualitätskontrolle.
- Weitere KI-Partner können für Instrumentenentwicklung, Design und Qualitätskontrolle hinzukommen.

Gemeinsame KI-Arbeitsregeln: [AGENTS.md](AGENTS.md).

---

**NXTSND – So einfach wie möglich, so komplex wie nötig.**
