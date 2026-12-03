# Solibri · Kollisionsprüfung mit mitgelieferten SOL-001-Regelsätzen

**Quelle und Geltungsbereich.** Bereitgestelltes Video „Clash Detection Using Solibri (SMC)“ (9:56) und englisches Transkript. Die englischen UI-Beschriftungen und Beispielwerte wurden am Videobild geprüft. Die Oberfläche zeigt **Solibri Model Checker** mit dem Regel-Support-Tag **SOL/1/5.0**. Der installierte Build ist offen. Die Klickwege wurden im Zielbuild **26.4.0.99** noch nicht separat nachvollzogen.

## Wie wähle ich Regelsätze für meine Fachmodelle?

1. Lade die IFC-Fachmodelle in ein gemeinsames Koordinationsmodell. Im Beispiel sind Architektur, Tragwerk und Lüftung geladen (0:00–0:50). [Fachmodelle kombinieren](solibri-bedienwissen-fachmodelle-kombinieren.md)
2. Wechsle zu **Checking** (**Überprüfen**). Falls die Rollenauswahl erscheint, zeigt die Demo **BIM Validation – Architectural** als Ausgangspunkt. Öffne bei Bedarf **Add Rulesets…** und ergänze die für den Prüfauftrag passenden Regelsätze (0:50–2:10).
3. Kontrolliere die Auswahl im Prüfbaum. Im Beispiel stehen dort fünf Regelsätze. Damit ist sichtbar, welche Fachkombinationen abgedeckt sind (2:10–2:34 und 6:30).

| Prüfbereich | Regelsatz im Video |
|---|---|
| Innerhalb Architektur | Intersections Between Architectural Components |
| Innerhalb Tragwerk | Intersections Between Structural Components |
| Innerhalb TGA | Intersections in MEP Models |
| TGA gegen Architektur | MEP models and Architectural model |
| TGA gegen Tragwerk | MEP models and Structural model |

## Welche Bauteile vergleicht die konkrete Regel?

Öffne unter **Intersections Between Architectural Components → Intersections – Same Kind of Components → Wall – Wall Intersections** per Rechtsklick **Rule Parameters**. Die beiden Tabellen **Component 1** und **Component 2** definieren die zu vergleichenden Gruppen. Im Beispiel sind auf beiden Seiten **Curtain Wall** und **Wall** mit **Discipline → One Of → [Architectural]** eingeschlossen. Beide Tabellen enthalten außerdem eine Ausschlusszeile **Any → Decomposes (Backwards …) → Is Not Empty**. Das Video zeigt damit, dass die Instanz zusätzlich über Disziplin und Zerlegungsbeziehung filtert. Die genaue interne Beziehungssemantik geht aus der Aufnahme allein nicht hervor (2:13–3:25).

Unter **Include Intersections** sind **Duplicate**, **Inside** und **Overlapping** aktiviert. Die Wand-Wand-Instanz zeigt **25,00 mm horizontal**, **25,00 mm vertikal** und eine aktivierte **Volume Tolerance** von **50 l**. **In the same system** ist als Ausschluss aktiviert. Diese Werte zeigen die Konfiguration dieser Instanz. Für ein konkretes Projekt sind Prüfarten und Grenzwerte aus dem Prüfauftrag abzuleiten (3:25–3:58). [Eigene Fenster-Wand-Prüfung mit SOL-001 konfigurieren](solibri-bedienwissen-regel-erstellen.md)

## Wie unterscheide ich eine Toleranz von einer Ausnahme?

- **Intersection Tolerances** enthält die allgemeinen Längen- und Volumeneinstellungen der Regelinstanz.
- **Exceptions** öffnet **Intersection Exceptions**. Im Video sind separate Abschnitte für Kanal oder Rohr durch eine Wand, Kanal oder Rohr durch eine Decke und Leuchten auf Höhe einer abgehängten Decke sichtbar. Diese Abschnitte haben eigene Aktivierungen und Komponententabellen (3:58–4:31).
- In **Insulations and Other Construction Components** ist bei **A duct or pipe through a wall** eine Ausnahme mit **Covering** auf der einen und **Wall** mit zusätzlichem Filter auf der anderen Seite sichtbar. Das zugehörige Feld heißt **Minimum protrusion** und zeigt **50,00 mm**. Der Wert gehört zur gezeigten Ausnahme und bezeichnet laut UI eine Mindest-Auskragung. Aus der Aufnahme folgt kein pauschaler Ausschluss aller Überschneidungen unter 50 mm (4:37–5:40).

## Wie untersuche und übergebe ich die Befunde?

1. Starte **Check** und wähle unter **Results** die konkrete Regel und den Befund. Die Demo zeigt ineinanderliegende Wände, eine Stütze mit Deckenüberschneidung und Duplikate im Lüftungsmodell. **Info** liefert für die ausgewählte Wandüberschneidung Abmessungen, Volumen und Lage (5:40–7:10).
2. Stelle den Blickwinkel ein. Im Video wird eine beteiligte Wand eingefärbt und der Bereich mit **Markup** durch Revisionswolke und Pfeil kenntlich gemacht. Über **Add Slide** wird die Ansicht als Problemfolie erfasst. Beschreibung, Status, Zuständigkeit und Kommentar sind Teil der weiteren Bearbeitung (7:10–8:55). [Modellfarben](solibri-bedienwissen-modellfarben.md)
3. In **Communication → New Presentation → From Checking Results** werden die erstellten Problemfolien in eine Präsentation übernommen. Der Referent nennt BCF, PDF und Excel für die Weitergabe. In dieser Aufnahme sind die Präsentation und ihre Verwendung sichtbar. Ein erfolgreicher Austausch mit einer Empfängeranwendung wurde nicht unabhängig geprüft (8:55–9:36). [BCF-Kollaboration](solibri-bedienwissen-bcf-kollaboration.md)

Co-Libri sollte bei „Kollisionen prüfen“ zuerst die gewünschten Fachpaare und Komponentengruppen ermitteln. Die Aufnahme belegt den Ablauf an einem Demomodell. Die konkrete CSET und das IFC-Demomodell lagen für einen Dateivergleich oder eigenen Prüflauf nicht vor.
