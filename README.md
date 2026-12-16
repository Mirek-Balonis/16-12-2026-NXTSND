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
- Großzügige Bedienelemente.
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

Zunächst werden nur Farben, Schrift, Hintergründe und Oberflächenmaterialien verändert.

Die vorhandenen Instrumentenregler und ihre Anordnung bleiben erhalten.

Es werden keine zusätzlichen Instrumentenversionen und keine aufwendigen neuen Regler entwickelt.

## 6. Modulare Entwicklung

Alle Instrumente sollen unabhängig voneinander entwickelt, getestet, verbessert und ausgetauscht werden können.

Eine Änderung an ANALOG darf nicht dazu führen, dass DRUM oder das gesamte Studio neu programmiert werden müssen.

Funktionierende Komponenten werden geschützt und vor größeren Änderungen gesichert.

## 7. GitHub und Online-Tests

GitHub ist die zentrale Projektplattform.

Projekt:
https://github.com/Mirek-Balonis/16-12-2026-NXTSND

GitHub Pages soll als Online-Testumgebung dienen.

Ziel ist ein fester Browser-Link, über den die aktuelle Version jederzeit getestet werden kann.

Zusätzliche Entwicklungsplattformen sollen möglichst vermieden werden.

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

Noch offen, in dieser Reihenfolge:
1. Synchronität im Studio: ein gemeinsames Master-BPM und ein gemeinsamer Transport für Drum und Analog. Hörtest durch Mirek.
2. Alle 16 Steps immer vollständig sichtbar, auch auf schmalem Bildschirm.
3. Themes.html als echte kleine Design-Vorschau.
4. Kleine Startseite index.html.

Aktuelle Arbeitsrichtung: technische Präzision und Minimalismus. Virtuelle Komponenten sind ein späterer Schritt.

## 12. Erstes Entwicklungsziel

Ein übersichtliches Browser-Musikstudio mit zwei eigenständigen Instrumenten und zwei umschaltbaren Designs.

**Vier HTML-Dateien. Zwei Instrumente. Zwei Themes. Ein Studio.**

Erst wenn diese Grundlage zuverlässig funktioniert und verständlich aufgebaut ist, wird das Projekt erweitert.

## Projektteam

- Mirek Balonis – Projektinhaber, kreative Leitung und Musikproduktion.
- Helga – erste Projektpartnerin, Koordination. Aktualisiert die Projektbeschreibung und schreibt Prompts. Programmiert nicht.
- ChatGPT – technischer KI-Partner für Architektur und Entwicklung.
- Weitere KI-Partner können für Instrumentenentwicklung, Design und Qualitätskontrolle hinzukommen.

Gemeinsame KI-Arbeitsregeln: [AGENTS.md](AGENTS.md).

---

**NXTSND – So einfach wie möglich, so komplex wie nötig.**
