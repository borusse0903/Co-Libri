# Solibri · SOL-238 als Beispiel für die Konfiguration einer Regelvorlage

**Quelle und Geltungsbereich.** Bereitgestellte MP4 „SOLIBRI Regel #238 Fluchtweg“ (3:46). Die englischen Texteinblendungen und UI-Beschriftungen wurden am Videobild geprüft. Die Oberfläche zeigt **Solibri Model Checker**. Der Build ist offen. Die beschriebenen Einstellungen wurden in Solibri Office 26.4.0.99 noch nicht separat überprüft.

Das Video nennt die Regel **Accessible Route Rule**. Im Co-Libri-Inventar ist SOL-238 als **Regel für barrierefreien Weg** erfasst. Sie prüft im Beispiel einen modellierten Weg auf Abmessungen, Raumanschlüsse und Hindernisse. Eine brandschutzrechtliche Fluchtwegprüfung ist ein eigener Anwendungsfall. [Regelabgleich](regelabgleich.tsv)

## Wie wird die vorhandene Vorlage konfiguriert?

1. **Modell vorbereiten (0:22–0:58).** Die Regel braucht Komponenten, die den zu prüfenden Weg darstellen. Das Video nennt einen Raum oder eine separat modellierte Plattenfläche als mögliche Grundlage. Im Beispiel wird eine separat modellierte Fläche verwendet. Weg und anzubindende Räume sind als unterschiedliche Gruppen derselben Klassifikation vorbereitet.
2. **Regel in den Regelsatz aufnehmen (1:00–1:10).** Die Einblendung erklärt, dass sich die Vorlage wie andere Standardregeln einzeln einfügen lässt. Abgebildet ist der bereits konfigurierte Regelsatz **Accessibility** unter **Checking**. Der konkrete Einfügevorgang ist im Video nicht zu sehen. [Standardregel im Ruleset Manager hinzufügen](solibri-bedienwissen-regel-erstellen.md)
3. **Prüfobjekte und Kriterien festlegen (1:10–2:06).** Die Regel auswählen und **Parameters** öffnen. Unter **Route Components to Check** definiert das Beispiel den Weg über **Include → Any → Accessible Route → One Of → [Accessible Route]**. Unter **Accessible Spaces** wählt ein separater Filter **[Accessible Spaces]**. **Accessible Elevators** bleibt im Video leer. Unter **Obstacles to Check within Route** sind **Door** und **Column** als Hindernisse eingeschlossen. Die eingeblendete Erklärung nennt bei Türen ausdrücklich den Türschwenk.
4. **Prüfen und einzelne Befunde ansehen (2:07–3:08).** Unter **Checking** mit **Check** ausführen. In **Results** die Befunde auswählen und im 3D-Modell ansehen. Gezeigt werden hineinragende Stützen und Türschwenkbereiche, Engstellen und Räume ohne erkannte Anbindung.
5. **Einen Parameter ändern und erneut prüfen (3:09–3:35).** Unter **Parameters → Connecting Spaces** wird **Maximum Allowed Gap Between Route and Connecting Spaces** angepasst und die Prüfung wiederholt. Laut Einblendung werden danach einige zuvor beanstandete Räume als angebunden erkannt. Andere Befunde bleiben. Das Video zeigt dieses Verhalten am Demomodell. Ein separater CSET-Export oder ein reproduzierbarer IFC-Test liegt für die Änderung nicht vor.

## Sichtbare Parameter und Zuordnung zum CSET-Inventar

Die Zuordnungen sind aus UI-Beschriftung und beobachteten Parameter-IDs abgeleitet. Die Video-CSET lag nicht vor. Die angezeigten Werte sind Beispieleinstellungen und liefern keine projektspezifischen oder normativen Anforderungen.

| Englisches UI-Feld | Plausible Parameter-ID im Korpus | Sichtbarer Beispielwert |
|---|---|---|
| Route Components to Check | `rpComponentFilter` | `[Accessible Route]` |
| Accessible Spaces | `rpAccessibleSpacesFilter` | `[Accessible Spaces]` |
| Accessible Elevators | `rpAccessibleElevatorsFilter` | Tabelle leer |
| Obstacles to Check within Route | `rpObstaclesInRouteFilter` | Door, Column |
| Minimum Route Width | `rpMinimumAccessibleRouteWidth` | 1,2000 m |
| Minimum Stair Clear Width | `rpMinimumClearStairWidthInRoute` | 1,2000 m |
| Minimum Ramp Clear Width | `rpMinimumClearRampWidthInRoute` | 1,2000 m |
| Minimum Door Width | `rpMinimumClearDoorWidthInRoute` | 0,9000 m |
| Maximum Allowed Gap Between Route and Connecting Spaces | `rpAllowedGap` | Ausgangswert 0,2000 m. Der neue Wert ist beim Editieren vom Cursor überlagert. |
| Maximum Allowed Obstruction Depth into Route | `rpAllowedObstructionDepth` | 0,0200 m |

Die Beispieldatei im Korpus enthält `RuleSerializedState` mit der Logikklasse `com.solibri.smc.rule.rule238.AccessibleRouteRule`. Das Inventar weist die vier Filter als `FilterParameter` und die sechs Längen als `LengthMeasureParameter` aus. [CSET-Inventar](cset-inventar.tsv)

## Auf andere Regelvorlagen übertragbar

Vor der Konfiguration klären, welche Modellobjekte und Klassifikationen die Vorlage voraussetzt. Dann je Filter erklären, welche Objekte er auswählt. Toleranzen anhand der tatsächlichen Prüfanforderung festlegen. Bei auffälligen Ergebnissen einen konkreten Befund im Modell ansehen, jeweils einen Parameter gezielt ändern und die betroffenen Befunde nach dem erneuten Prüflauf vergleichen. Bei SOL-238 demonstriert diese Reihenfolge, wie sich die Raumanschlüsse untersuchen lassen.
