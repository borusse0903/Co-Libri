# Solibri · Eigene Fenster-Wand-Prüfung im Ruleset Manager erstellen

**Quelle und Geltungsbereich.** Solibri-DACH-Tutorial „Erstellen einer eigenen Regel im Solibri Rulesetmanager“ (bereitgestellte MP4 und Transkript). Die UI-Beschriftungen, Filter und Zeitmarken wurden am Videobild geprüft. Zu sehen ist die deutsche Solibri-Oberfläche mit der Regelvorlage **SOL/1/5.0**. Der Solibri-Build ist in der Aufnahme nicht angegeben. Der [Bedienwissens-Eintrag zum Import](solibri-bedienwissen-regelsaetze.md) ergänzt den Einstieg für die bisherige Testumgebung.

## Wie erstelle ich eine eigene Prüfung aus einer Standardregel?

1. Öffne den **Ruleset Manager**. Unter **Regelsatzordner** findest du vorhandene Regelsätze, im Video unter anderem thematisch geordnete **Beispielregeln**. Unter **Bibliotheken → Solibri Common Rules** findest du konfigurierbare Regelvorlagen. Das Suchfeld **Regeln und Regelsätze suchen** zeigt Treffer nach **Bibliotheken**, **Regelsatzordner** und **Arbeitsbereich** gruppiert. Suche im Beispiel nach „Überschneidung“ (0:17–1:10).
2. Klicke im **Arbeitsbereich** auf das Blatt-Symbol zum Anlegen eines Regelsatzes. Ziehe die **Allgemeine Überschneidungsregel** per Drag-and-drop auf **Neuer Regelsatz**. Klappe den Regelsatz auf. Die Regel erscheint eingerückt darunter und behält ihren **Support-Tag SOL/1/5.0** (1:11–1:22).
3. Markiere den Regelsatz und benenne ihn im Bereich **Informationen** über **Name** um, zum Beispiel „Prüfung Überschneidung Fenster–Wände“. Dort sind auch **Beschreibung**, **Autor**, **Version**, **Datum** und **Datei** sichtbar. Markiere anschließend die eingerückte **Regel**, um ihre beiden Komponententabellen unter **Parameter → Zu überprüfende Komponenten** zu bearbeiten (1:21–1:45).

„Eigene Regel“ bezeichnet hier die Konfiguration einer Instanz der eingebauten Überschneidungsregel SOL-001 für eine eigene Prüfaufgabe.

## Wie prüfe ich Fenster gegen Wände?

Das Tutorial zeigt zwei Wege für die beiden Komponententabellen. Die Zeilen haben jeweils den Status **Einschließen**.

| Auswahlweg | Komponente 1 | Komponente 2 | Videostelle |
|---|---|---|---|
| Solibri-Komponententyp | Im Dialog **Komponententyp auswählen** den Typ **Fenster** wählen. | Im selben Dialog den Typ **Wand** wählen. | 1:45–1:59 |
| IFC-Entität als Eigenschaft | **Beliebige → IFC Entität → Einer von → [IfcWindow]** | **Beliebige → IFC Entität → Einer von → [IfcWall]** | 2:00–2:32, fertige Filter bei 2:53 |

Das Beispiel verwendet beim Speichern den zweiten Weg. Die Videoaussage über ein gleiches Ergebnis bezieht sich auf das gezeigte Beispiel. Bei einer Übertragung auf andere IFC-Modelle sollte die tatsächlich erfasste Bauteilmenge geprüft werden. Der Raum-Ausschluss ist eine separate Demonstration für breitere Filter. Im finalen Speicherdialog ist je Komponententabelle eine Einschlusszeile sichtbar.

Unter **Überschneidungen einschließen** zeigt die Aufnahme **Duplikat**, **Innen**, **Überlappung**, **Ausnahmen** und **Überschneidungstoleranzen**. Im gezeigten Regelsatz stehen **Horizontal** und **Vertikal** auf jeweils **0,010 m**. Das sind die Werte dieses Tutorials. Die passende Toleranz hängt von der jeweiligen Prüfanforderung ab.

## Wie speichere und prüfe ich den Regelsatz?

1. Rufe **Speichern unter** über die Symbolleiste des **Arbeitsbereichs** auf. Wähle den Zielordner und einen Dateinamen mit dem Typ **Regelsatz (.cset)**. Bestätige mit **Speichern unter** (2:43–2:55).
2. Wechsle mit geöffnetem Modell zu **Überprüfen**. Im Video öffnet das Ordner-Symbol in der Symbolleiste den Dateidialog **Regelsätze hinzufügen**. Wähle die gespeicherte CSET. Prüfe, dass der benannte Regelsatz und seine Regel im Baum erscheinen (2:58–3:04). Die Testumgebung hat zusätzlich den Weg über den Regelsatzauswahldialog belegt. [Regelsätze hinzufügen](solibri-bedienwissen-regelsaetze.md#wie-lade-ich-einen-cset-regelsatz-zur-überprüfung)
3. Starte **Modell überprüfen** und warte, bis der Fortschrittsbalken verschwindet. Wähle anschließend **Allgemeine Überschneidungsregel** im Baum. In **Ergebnisübersicht** siehst du die Problemzahlen. Klappe unter **Ergebnisse** eine Gruppe wie **Überschneidungen zwischen Fenster und Wand** auf und wähle einen konkreten Befund oder eine beteiligte Komponente aus. Das Video zeigt dazu die 3D-Ansicht und die Bauteildaten unter **Informationen** (3:07–3:55).

Ein gezeigter Befund ist in der Gesamtansicht schwer zu sehen. Bei der Auswahl eines konkreten Ergebnisses lassen sich der Fensterrahmen und die Wandaussparung gezielt ansehen. Das Tutorial zeigt am Ende auch eine deutlichere Überschneidung zwischen Fensterrahmen und Betonkeil.

## Technische Beleggrenze

Das Video zeigt den manuellen Weg von der Regelvorlage über eine gespeicherte CSET bis zum Prüflauf im Demomodell. Die im Tutorial gespeicherte CSET und das verwendete IFC-Modell lagen der Analyse nicht vor. Für Build 26.4.0.99 ist der vollständige Ablauf noch nicht separat wiederholt. Der geplante CSET-Dateivergleich für eine einzelne Filteränderung bleibt offen. [CSET-Codeanalyse](cset-codeanalyse.md)
