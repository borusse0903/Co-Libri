# Solibri Office · Model Checking im Webinar

**Quelle und Geltungsbereich.** „Model Checking mit SOLIBRI Office“, bereitgestellte Aufnahme (42:13) und Transkript. Die drei Archivteile wurden in der Reihenfolge 001–003 zusammengefügt. Die ZIP-Integritätsprüfung war erfolgreich. Die Zeitmarken beziehen sich auf die Aufnahme. Bedienabläufe wurden mit Stichproben am Videobild abgeglichen. Der installierte Solibri-Build ist in den ausgewerteten Szenen nicht ausgewiesen. Menüpfade, Tastenkürzel und Exportoptionen sind für Build 26.4.0.99 noch nicht separat bestätigt.

## Modell laden und Arbeitsplatz einrichten

- **3:05–4:46.** Über **Datei → Modell öffnen…** eine IFC-Datei öffnen. Im gezeigten Import die **Disziplin** passend zum Fachmodell wählen, etwa **Architektur**. Kurzname und Kategorie sind weitere Ordnungsmöglichkeiten. Über **Modelle hinzufügen…** lassen sich weitere Fachmodelle zur Koordination laden. **Modelle aktualisieren…** dient dem Wechsel auf einen neuen Planungsstand.
- **4:54–7:21.** Unter **Datei → Rollen** stellt eine Rolle die Ressourcen für die jeweilige Tätigkeit zusammen. **Datei → Einstellungen** enthält unter anderem **Layouts** und **Einheiten**. Unter **Datei → Hilfe** sind die Programm- und Systeminformationen erreichbar. Die im Webinar erwähnten Lizenzoptionen hängen vom Lizenzmodell ab.
- **7:28–9:59.** Der **Ruleset Manager** zeigt **Regelsatzordner**, **Bibliotheken**, **Arbeitsbereich**, **Informationen** und **Parameter**. Im Webinar wird **Freier Raum für Komponenten** per Drag-and-drop in einen eigenen Regelsatz im **Arbeitsbereich** übernommen. Anschließend lassen sich die Parameter der übernommenen Regel bearbeiten. [Ausführlicher Ablauf am Beispiel der Überschneidungsregel](solibri-bedienwissen-regel-erstellen.md)
- **10:19–11:25 und 40:25–41:10.** Über **Ansichten** oben rechts lässt sich beispielsweise der **Auswahlkorb** hinzufügen. Eine Ansicht kann angedockt und in der Größe angepasst werden. Über **+** in der Layoutleiste lässt sich ein eigenes Layout anlegen, benennen und mit Ansichten füllen.

## Wie navigiere und untersuche ich das 3D-Modell?

| Aufgabe | Bedienung im Webinar | Zeit |
|---|---|---|
| Modell drehen, verschieben und zoomen | Im Modus **Drehen** mit gedrückter linker Maustaste ziehen. Mit gedrückter mittlerer Maustaste verschieben, mit dem Mausrad zoomen. | 11:25–12:28 |
| Zu einem Raum springen | Navigationskarte unten rechts einblenden. Dort das Geschoss wählen und den Raum doppelt anklicken. Die Karte lässt sich vergrößern. | 12:37–13:39 |
| Geschosspläne ansehen | Über die Grundriss-Steuerelemente Raster, Beschriftungen und Grundrisse ein- oder ausblenden. Mit den Reglern den sichtbaren Geschossbereich eingrenzen. **Alles anzeigen** stellt anschließend die Modellgeometrie wieder dar. | 13:39–15:09 |
| Eigenschaften oder mehrere Bauteile erfassen | Mit **Informationen** ein Bauteil anklicken und dessen Eigenschaften im gleichnamigen Bereich lesen. Mit **Auswählen** und gedrückter **Strg**-Taste mehrere Komponenten sammeln. | 15:17–16:59 |
| Gezielt ein Geschoss zeigen | In **Modellstruktur** das Geschoss markieren und **Dem Auswahlkorb zuweisen** verwenden. Über **Zum Auswahlkorb hinzufügen** oder **Aus Auswahlkorb entfernen** die Zusammenstellung ändern. **Alles anzeigen** ändert in der Demo die 3D-Sicht. Der Inhalt des Auswahlkorbs bleibt dabei erhalten. | 17:06–19:47 |
| Abstände messen | Werkzeug **Bemaßung** wählen und die Bezugspunkte oder Kanten anklicken. Falls der Dialog fehlt, im 3D-Kontextmenü **Bemaßungsoptionen anzeigen** aktivieren. Vor dem Bestätigen prüfen, ob der kürzeste Abstand, die gewählten Kanten oder andere Bezugspunkte gemeint sind. | 20:35–22:12 |
| In das Gebäude schneiden | **Schnittdarstellung** wählen und eine Bauteilfläche anklicken. Die Schnittebene entsteht parallel dazu. Die Statusleiste zeigt **Umschalt + linke Maustaste** oder **Umschalt + Mausrad** zum Verschieben einer ausgewählten Schnittebene. | 22:12–23:02 |

Das Webinar zeigt außerdem **Ausblenden** und **Markieren** (19:47–20:35). Für die spätere Besprechung empfiehlt die Referentin, Markierungen, Bemaßungen und Schnitte in einer Präsentation festzuhalten. In der Demo verschwinden die temporären Darstellungen nach **Alles anzeigen** (23:02–23:36).

## Was bedeutet die To-do-Liste vor der Prüfung?

1. Unter **Überprüfen → Klicken, um Regelsätze hinzuzufügen…** erscheint in der gezeigten Ausgangssituation zuerst die Rollenauswahl. Wähle **Architekturprüfung** und **Weiter**. Im nächsten Dialog lassen sich vorgeschlagene Regelsätze per **Strg**-Klick ergänzen oder abwählen. Bestätige mit **OK** (24:26–25:28).
2. Solibri zeigt **TO-DO** mit Voraussetzungen, zum Beispiel einer Klassifikationsaufgabe. Über den Eintrag oben rechts lässt sich die Liste wieder öffnen. Die Aufgabe kann eine Beschreibung und den Weg zu den Klassifikationseinstellungen enthalten (25:28–26:48).
3. Starte **Modell überprüfen**. Bei **Unvollständige Aufgaben** bietet die gezeigte Oberfläche **Trotzdem überprüfen** an. Ein aufgabenabhängiges Ergebnis sollte erst nach Prüfung der offenen Voraussetzungen fachlich bewertet werden (27:05–27:29).
4. Wähle die konkrete Regel, um **Ergebnisübersicht** und **Ergebnisse** zu füllen. Die Dreiecke markieren im gezeigten Layout kritischen, mittleren und geringen Schweregrad. Das rote X steht für zurückgewiesene Ergebnisse. **OK** kennzeichnet in der Demo eine ausgeführte Regel ohne gemeldeten Befund. Diese Anzeige gilt für die gewählte Regel und Konfiguration (27:37–28:56). [Regelsatz aus einer Standardregel anlegen und prüfen](solibri-bedienwissen-regel-erstellen.md)

## Wie übernehme ich einen Treffer als Problemfolie?

1. Unter **Ergebnisse** den konkreten Befund auswählen. Im 3D-Fenster den Kontext prüfen. Im Kontextmenü des Befunds **Folie hinzufügen…** wählen. Das Webinar zeigt auch einen Doppelklick in der hinteren Ergebnisspalte (28:56–29:35).
2. In **Problemdetails** Titel und Beschreibung prüfen. Bei Bedarf die automatische Beschreibung übernehmen und Status oder Problemtyp ergänzen. Die Demo zeigt den Screenshot aus dem 3D-Fenster sowie das Hinzufügen eines weiteren Screenshots. Die beim Erstellen sichtbare Koordinationsentscheidung **Zurückgewiesen** lässt sich ändern. Der Status des Problems ist ein separates Feld (29:35–30:36).
3. Unter **Kommunikation → Neue Präsentation → Aus Überprüfungsergebnissen** die relevanten Regelsätze wählen. Die Zahlen in Klammern zeigen die vorhandenen Problemfolien pro Regelsatz. Nach **OK** erscheinen die übernommenen Folien unter **Probleme** und im **Problemsortierer**. In der ausgewählten Präsentation lässt sich über **Neues Problem** ein weiterer Eintrag anlegen (32:50–34:21).
4. Über **Bericht** öffnet sich **Bericht erstellen**. Das Webinar zeigt **BCF v1.0, v2.0 und v2.1** sowie **PDF**, **RTF** und **Excel**. BCF dient hier der Weitergabe von Problemen mit Modellbezug und Ansicht. Welche Version verfügbar und passend ist, hängt von den beteiligten Anwendungen ab. Das separate Übersichtsvideo zeigt auch die Option **BCF v3.0** und den BCF Live Connector. [BIM-Modellprüfung und BCF-Weitergabe](solibri-bedienwissen-bim-modellpruefung.md)

Als Beispiele werden eine fehlende Raumbegrenzung, ein durch eine abgehängte Decke eingeschränkter Fensteröffnungsbereich und Stützen ohne Kontakt zum darüberliegenden Bauteil gezeigt (28:56–32:34). Die Beurteilung beruht jeweils auf dem ausgewählten Befund im Modellkontext.

## Wie erweitere ich eine Auswertung und erstelle einen Excel-Bericht?

1. Unter **Auswertung** die passende **Auswertungsdefinition** wählen. Im Webinar stehen aus der Rolle unter anderem **Räume** und die Gebäudeelementgrößen zur Verfügung. Die Voraussetzungen in **TO-DO** prüfen und **Alle auswerten** wählen (35:27–38:32).
2. Im Tabellenkontextmenü **Neue Spalte…** öffnen. Im Beispiel **Spaltentyp → Position** wählen und im Feld **Identifikation** **Geschoss** setzen. **Gruppierung** ist aktiviert. Mit **OK** bestätigen und **Alle auswerten** erneut ausführen (38:56–39:44).
3. Im Bereich **Auswertung** über **Bericht** den Excel-Bericht aufrufen. Das Video zeigt den Berichtsdialog und bricht ihn in der Demo ab. [ITO nach Klassifikation gruppieren und Volumen summieren](solibri-bedienwissen-ito-mengenauswertung.md)

Das Webinar dokumentiert Bedienung und Beobachtungen an einem Demomodell. Ein eigener IFC-Prüflauf, eine gespeicherte BCF-Berichtsdatei und ein Import beim Empfänger wurden für Co-Libri mit dieser Quelle nicht verifiziert.
