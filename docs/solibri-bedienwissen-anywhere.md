# Solibri Anywhere · IFC-Modelle sichten und Befunde weitergeben

**Quelle und Geltungsbereich.** Solibri-ASSIST-Webinar „Solibri Anywhere – working in isolation“ (56:02), bereitgestellte MP4 und Transkript. Die ZIP-Prüfung nach dem Zusammenfügen der drei Teile war erfolgreich. Die englische Oberfläche zeigt Solibri Anywhere auf macOS. Der Build ist in den ausgewerteten Szenen offen. Funktionsumfang und Klickwege aktueller Editionen benötigen eine eigene Bestätigung.

## Was kann ich in Anywhere mit IFC-Dateien tun?

1. Öffne unter **File → Open Model** eine oder mehrere IFC-Dateien. Im Dialog **Ensure Model Disciplines and Categories** prüfst du Kurzname und Disziplin je Modell. Über **Model Tree → Rechtsklick → Add Models…** lassen sich weitere Fachmodelle hinzufügen. Die Demo zeigt Architektur, Tragwerk und Lüftung gemeinsam in 3D und als getrennte Einträge in der Modellstruktur (7:45–15:58). [Fachmodelle kombinieren](solibri-bedienwissen-fachmodelle-kombinieren.md)
2. Für die manuelle Sichtprüfung kannst du ein Modell oder Geschoss über **Set to Selection Basket** in den Auswahlkorb übernehmen und damit gezielt betrachten. Die Demo verwendet **Info** für Bauteildaten und die Navigation im **3D**-Fenster für Innen- und Außenansichten. Beispiele sind eine fehlende Öffnung, Stützen mit Abstand zum Dach und durch die Decke sichtbare Lüftungskanäle (15:59–31:52).
3. Mit **Sectioning** auf eine Oberfläche klicken, um eine Schnittebene zu erzeugen. Das Webinar zeigt außerdem das Ausblenden einzelner Komponenten und die Sichtung anhand der **Containment Hierarchy**. In der Fragenrunde wird erläutert, wie sich Komponenten über ihre GUID wiederfinden lassen (32:00–39:46). [3D-Werkzeuge und Auswahlkorb in Office](solibri-bedienwissen-model-checking-webinar.md)

Wenn Fachmodelle nach dem Laden versetzt erscheinen, empfiehlt der Referent für den gezeigten Anywhere-Arbeitsablauf, die Ausrichtung im Autorenmodell korrigieren zu lassen und einen neuen IFC-Stand anzufordern (13:05–15:55).

## Wie dokumentiere ich einen manuell gefundenen Befund?

1. In **Communication → New Presentation** eine neue Präsentation anlegen. Den gewünschten 3D-Blick einstellen, ein Problem erfassen und in **Issue Details** Titel, Beschreibung und gegebenenfalls Zuständigkeit ergänzen. Das Video zeigt Problemfolien mit Screenshots, weitere Blickwinkel und Markierungen (18:34–24:25, 51:57–54:20).
2. Im Bereich **Presentation** über **Report** den Dialog **Create Report** öffnen. Das Webinar zeigt **BCF v1.0, v2.0 und v2.1** sowie PDF und RTF. Für den BCF-Austausch die Version passend zur Empfängeranwendung wählen. Die Demo speichert einen BCF-Bericht und zeigt einen PDF-Bericht mit Bildern und Problembeschreibungen (39:46–42:05).
3. Laut Referent lässt sich der Arbeitsstand alternativ als **SMC** an jemanden mit Solibri Office übergeben, der darauf aufbauend die automatisierten Prüfungen durchführt (42:05–42:22). [Dateibasierte BCF-Weitergabe](solibri-bedienwissen-bcf-kollaboration.md)

## Wann braucht der gezeigte Ablauf Solibri Office?

| Aufgabe | Befund für die im Webinar gezeigte Edition | Beleg |
|---|---|---|
| IFC-Fachmodelle zusammen ansehen, Komponenten untersuchen und manuell Probleme erfassen | In Anywhere vorgeführt. | 7:45–39:46, 51:57–54:20 |
| Problemfolien als BCF weitergeben | Anlage, Berichtsdialog und Speichern in Anywhere vorgeführt. Ein Import beim Empfänger wird in dieser Aufnahme nicht gezeigt. | 39:46–42:05 |
| Regelbasierte Prüfungen und Mengenauswertungen neu ausführen | Laut Referent erfordert der gezeigte Ablauf dafür Office. | 42:05–42:22, 44:43–45:08 |
| Vorbereitete Prüfergebnisse, ITOs und Klassifikationen aus einem Office-Projekt nutzen | Der Referent beschreibt das als anschließenden Office-zu-Anywhere-Ablauf. Der konkrete Einsatz eines entsprechend vorbereiteten Projekts ist Thema einer anderen Sitzung. | 44:43–45:08, 50:35–51:20 |
| BCF-Server verbinden | Die Einstellungen für den **BCF Connector** und ein Dialog für einen Servereintrag sind sichtbar. Der Referent nennt Anbieterkonto und Projektzugriff als Voraussetzungen. Eine Live-Synchronisierung wird in dieser Aufnahme nicht durchgeführt. | 48:39–49:30 |

Für Co-Libri ist die erste Unterscheidung bei Fragen zu **Checking** oder **Information Takeoff**, ob jemand einen neuen Lauf starten oder vorhandene Ergebnisse aus einer vorbereiteten SMC ansehen möchte. Wenn Edition oder Build fehlen, ist die Produktangabe die passende Rückfrage. Die Aufnahme belegt keine aktuelle Lizenz- oder Anbietermatrix.
