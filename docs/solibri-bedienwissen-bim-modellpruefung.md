# Solibri Office · BIM-Modellprüfung und Kommunikation

**Quelle und Geltungsbereich.** Solibri-DACH-Tutorial „Solibri Office erklärt (BIM-Modellprüfung)“, bereitgestellte MP4 und Transkript. Die deutschen UI-Beschriftungen und Zeitmarken wurden am Videobild geprüft. Eine Startseitenmeldung bewirbt Release 9.12.10. Der tatsächlich installierte Build geht daraus nicht hervor. Die Klickwege wurden im Zielbuild 26.4.0.99 noch nicht separat bestätigt.

## Wie bereite ich die Prüfung vor?

- Unter **Datei → Letzte** stehen die **zuletzt verwendeten Modelle** und deren Speicherorte. Das Seitenmenü bietet außerdem **Modell öffnen…**, **Modelle hinzufügen…** und **Modelle aktualisieren…**. Im Video werden zwei zuletzt verwendete Modelle zum bereits geöffneten Modell hinzugefügt (0:28–0:43).
- Unter **Datei → Rollen → Öffnen** lässt sich eine Rolle als XML auswählen. Die Beispielrolle **Architekturprüfung** führt getrennte Listen für **Regelsätze** (`.cset`), **Klassifikationen** (`.classification`) und **Auswertungsdefinitionen** (`.ito`). Die Rolle stellt damit aufeinander abgestimmte Ressourcen für den Arbeitsablauf bereit. In der Rollenansicht sind auch **Ressourcenstammpfad** und **Standard-Layout-Set** sichtbar (0:51–1:13).
- Für eine eigene Prüfanordnung öffne **Datei → Ruleset Manager**. Dort lassen sich Standardregeln für einen Regelsatz auswählen und konfigurieren (1:18–1:35). [Eigene Regel konfigurieren und als CSET speichern](solibri-bedienwissen-regel-erstellen.md)

## Wo sehe ich das Modell und die Prüfergebnisse?

1. Wechsle zu **Modell**. Die **Modellstruktur** zeigt die geladenen Fachmodelle. Mit **3D** und **Informationen** kannst du Geometrie und Eigenschaften begutachten (1:36–1:57).
2. Wechsle zu **Überprüfen**, lade den passenden Regelsatz und starte **Modell überprüfen**. Die Demo verwendet einen eigenen Regelsatz mit einer Überschneidungsprüfung für Architektur und TGA (1:59–2:10). [Regelsatz hinzufügen](solibri-bedienwissen-regelsaetze.md)
3. Wähle die geprüfte Regel. In der **Ergebnisübersicht** stehen die aggregierten Problemzahlen. Klappe in **Ergebnisse** die Treffergruppen auf und wähle einen konkreten Befund. In der Demo zeigt der Befund die Überschneidung zwischen einer abgehängten Decke und einem Leitungskanal. Die 3D-Ansicht und **Informationen** liefern den Kontext. Der geöffnete Dialog **Problemdetails** zeigt zudem einen aus dem Befund übernommenen Titel und eine Beschreibung (2:10–2:24).

## Wie mache ich einen Prüfbefund für das Planungsteam verfügbar?

1. Öffne **Kommunikation → Präsentation → Neue Präsentation**. Wähle im Dialog **Aus Überprüfungsergebnissen** und den zugehörigen Regelsatz. Im Beispiel wird eine Folie aus einem dokumentierten Befund übernommen (2:27–2:36).
2. Wähle den Eintrag unter **Probleme**. **Problemdetails** zeigt unter anderem Titel, Beschreibung, Status, Priorität, Fälligkeit, Verantwortlichkeiten und eine Ansicht des Befunds. Der **Problemsortierer** zeigt die Folie als Vorschau (2:36–2:48).
3. Öffne im Bereich **Präsentation** den Befehl **Bericht**. Im Dialog **Bericht erstellen** kannst du den Inhalt und den Berichtstyp wählen. Das Video zeigt **BCF-Bericht** mit **v1.0, v2.0, v2.1 und v3.0**, außerdem PDF, RTF und Excel. Für BCF wähle die für den Empfänger passende Version und anschließend **Bericht speichern…**. Sichtbar sind die Exportoptionen. Ein gespeicherter BCF-Bericht und sein Import beim Empfänger werden im Video nicht nachgewiesen (2:48–2:55).
4. Für den verknüpften Austausch zeigt die Aufnahme **BCF Live Connector → BCF Live Ansicht** mit **Probleme importieren** und einer gefüllten Liste aus einem verbundenen Projekt. Die Einrichtung der Verbindung und die durchgängige Synchronisierung mit der Projektplattform sind in dieser Aufnahme nicht dokumentiert (2:56–3:10).

## Wofür nutze ich Klassifikation und Auswertung?

- Unter **Auswertung → Klassifikation** wählt das Video in **Gebäudeelemente – Allgemein** die Gruppe **Decke** und zeigt die erfassten Decken in 3D. Solibri-Klassifikationen können als Grundlage für Regelprüfungen und Auswertungen dienen (3:11–3:29). [Klassifikation erstellen](solibri-bedienwissen-klassifikation.md)
- Im Bereich **Auswertung** zeigt die Definition **Räume** Flächensummen, Durchschnittsflächen und Anzahl nach Geschoss und Raumnutzung. Beim Start über **Alle auswerten** erscheint der Hinweis **Unvollständige Aufgaben** mit einer ausstehenden Klassifizierung der Raumnutzung. Die Oberfläche bietet **Trotzdem auswerten** und **Abbrechen**. Für eine belastbare Auswertung zuerst die angezeigten Aufgaben prüfen und die Auswertung aktualisieren (3:33–3:48). [Mengenauswertung mit Klassifikationsgruppen](solibri-bedienwissen-ito-mengenauswertung.md)

Die Aufnahme belegt den Ablauf an einem Demomodell. Die Prüfergebnisse wurden für Co-Libri nicht mit einem eigenen IFC-Modell reproduziert.
