# Solibri Office · Kollaboration mit BCF

**Quelle und Geltungsbereich.** Solibri-DACH-Workshop „Kollaboration mit BCF“ (55:48), bereitgestellte Aufnahme und Transkript. Die fünf Archivteile wurden in der Reihenfolge 001–005 zusammengefügt. Die ZIP-Integritätsprüfung war erfolgreich. Bedienwege und Beschriftungen wurden anhand von Standbildern aus den jeweiligen Abschnitten geprüft. Der installierte Solibri-Build ist in den ausgewerteten Szenen nicht belegt. Anbieter, Optionen und Klickwege wurden im Zielbuild 26.4.0.99 nicht separat bestätigt.

## Was gebe ich nach einer Prüfung weiter?

| Aufgabe | Gezeigter Weg | Zeit |
|---|---|---|
| Prüfumfang und Ergebnisse dokumentieren | **Bericht** im Layout **Überprüfen** beziehungsweise in der **Ergebnisübersicht**. Das Video öffnet einen Excel-Bericht mit Regelangaben und Ergebniskennzahlen und zeigt Vorlagen für Berichte. | 12:01–16:48 |
| Auffälligkeiten mit Modellbezug übergeben | Im Layout **Kommunikation** Problemfolien in einer **Präsentation** sammeln und über **Bericht erstellen** als **BCF-Bericht** ausgeben. | 25:06–30:04 |
| Gemeinsame Probleme laufend verfolgen | Im **BCF Live Connector** ein Serverprojekt auswählen und den Status der Probleme in Solibri und im CDE (gemeinsame Projektplattform) abgleichen. | 30:29–37:06 |

Ein BCF-Problem hält den Befund mit Beschreibung, Blickwinkel und Bezug zu beteiligten Komponenten fest. Die IFC-Modelle liefern weiterhin die Geometrie und die Bauteildaten. Der Grundlagenablauf zur Modellprüfung und zur ersten Problemfolie steht in den verknüpften Anleitungen. [BIM-Modellprüfung](solibri-bedienwissen-bim-modellpruefung.md) · [Problemfolie aus einem Ergebnis erstellen](solibri-bedienwissen-model-checking-webinar.md#wie-übernehme-ich-einen-treffer-als-problemfolie)

## Wie bereite ich ein Problem für eine Planungssitzung auf?

1. Unter **Überprüfen → Ergebnisse** den konkreten Befund auswählen und in **Problemdetails** Titel und Beschreibung ergänzen. Unter **Koordination** sind im Workshop unter anderem **Status**, **Problemtyp**, **Phase**, **Fällig bis** und **Priorität** sichtbar. Verantwortlichkeiten und Bezeichnungen stehen darunter. Erfasse, was gesehen wurde, wer handeln soll und bis wann (18:06–21:40).
2. Den 3D-Blick so einstellen, dass der Befund verständlich ist. Unter **Kommunikation** in den Problemdetails zeigt der Workshop einen Screenshot, weitere Blickwinkel und Kommentare. **Komponenten** macht die beteiligten Objekte zugänglich. Im Präsentationsmodus lässt sich zum Befund wechseln und die Besprechung per Kommentar festhalten (21:40–25:06).
3. Unter **Kommunikation → Präsentation** die gewünschte Präsentation wählen und **Bericht** aufrufen. Im Dialog **Bericht erstellen** den Inhalt und **BCF-Bericht** wählen. Im Workshop wird **v2.1** demonstriert und die exportierte Datei im Explorer gezeigt. Vor der Weitergabe die unterstützte BCF-Version mit der Zielanwendung abgleichen. Derselbe Dialog zeigt PDF, RTF und einen Excel-Koordinationsbericht als weitere Berichtsarten (26:01–30:04).

**Bedienhinweis für Co-Libri.** Ein Prüfbericht aus **Überprüfen** dokumentiert die Ergebnisse und ihre Kennzahlen. Ein BCF-Bericht aus **Kommunikation** enthält die ausgewählten Problemfolien. Bei „Ich möchte dem Fachplaner zeigen, welches Bauteil betroffen ist“ ist die Präsentation mit passendem Blickwinkel der im Workshop gezeigte Einstieg.

## Wie nutze ich den BCF Live Connector?

1. Öffne das Layout **BCF Live Connector** mit der **BCF Live Ansicht**. Im Dialog **Projekt auswählen** stehen **Server** und **Projekte** getrennt. Über **+** bei **Server** zeigt der Workshop den Dialog **Server hinzufügen/bearbeiten** mit Anbieterauswahl. In der Demo wird ein vorbereiteter **Bimsync**-Server mit einem Beispielprojekt genutzt (30:38–32:20).
2. Wähle das passende Serverprojekt und starte die Synchronisierung. Nach dem Laden erscheinen die vorhandenen Probleme in der Live-Ansicht mit Einträgen in der Spalte **Sync Status**. Wähle einen Eintrag, um den zugehörigen Blickwinkel in Solibri zu sehen (32:20–33:07).
3. Der Workshop ändert einzelne Probleme in Bimsync von **Open** zu **Closed** und zeigt die Statusänderung anschließend in Solibri. Gleiche dafür jeweils denselben Eintrag anhand von ID und Titel zwischen beiden Ansichten ab (33:07–34:48).
4. Für weitere Solibri-Befunde öffnet die Demo in der Live-Ansicht **Probleme importieren** und wählt **Aus Prüfergebnissen** mit den betreffenden Regelsätzen. Prüfe danach sowohl die Liste in Solibri als auch die Einträge im CDE. Die Demo zeigt mehr Einträge nach dem Import. Die erwartete Gesamtzahl ist beim ersten Gegencheck im CDE noch nicht erreicht. Die Ursache und der spätere vollständige Stand bleiben offen (35:31–36:59).

**Wenn ein Problem fehlt:** Zuerst Serverprojekt, ausgewählte Importquelle, Problem-ID und **Sync Status** prüfen. Anschließend den Eintrag im CDE suchen. Die Aufnahme bestätigt einzelne Statusänderungen vom CDE nach Solibri und zeigt einen Importversuch aus der Prüfung. Verhalten bei konkurrierenden Änderungen, Anbietervoraussetzungen und vollständige Synchronisierung in beide Richtungen sind offen.

## Wo korrigiere ich das Modell?

Der Workshop zeigt als separaten Weg die **Solibri-Verbindung** in **Archicad**. Dort erscheint der Solibri-Befund zur fehlenden Information über die Türfunktion im **Issue-Manager**. Die Türinformation wird in der Autorendatei ergänzt. Danach überträgt die Demo einen aktualisierten Modellstand und kehrt zur Prüfung in Solibri zurück (37:30–47:08). Daraus folgt für den Arbeitsablauf, die Korrektur im Autorenmodell vorzunehmen und den neuen Stand anschließend erneut zu prüfen. Die für andere Archicad- oder Solibri-Versionen nötige Einrichtung und ein reproduzierbarer Nachweis des Ergebnisses stehen offen.

Zum Schluss zeigt der Workshop **Solibri Anywhere** im Layout **Kommunikation**, einschließlich Problemfolien und Kommentaransicht (47:30–50:24). Aussagen zur heutigen Verfügbarkeit dieser Funktionen je Edition benötigen eine aktuelle Produktquelle oder einen Test im betreffenden Build.
