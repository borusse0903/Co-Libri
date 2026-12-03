# Solibri Office · BIM-Modelle einfärben

**Quelle und Geltungsbereich.** Solibri-DACH-Tutorial „Einfärben von BIM Modellen in Solibri“, bereitgestellte MP4 und Transkript. Die deutschen Beschriftungen, Beispieldaten und Zeitmarken wurden am Videobild geprüft. Der installierte Solibri-Build ist in der Aufnahme nicht angegeben. Für den Zielbuild 26.4.0.99 steht die Überprüfung der Klickwege noch aus.

## Wie färbe ich einzelne ausgewählte Bauteile ein?

1. Öffne das Layout **Modell**. Wähle mit **Auswählen** die gewünschten Komponenten in der 3D-Ansicht.
2. Öffne das Farbmenü der oberen Symbolleiste und wähle **Ausgewählte einfärben…**. Im Dialog **Auswahl einfärben** kannst du Farbe und **Transparenz %** einstellen. Bestätige mit **OK**. Im Video werden ausgewählte Brüstungs- und Wandbereiche rot und ausgewählte Stützen grün dargestellt (0:18–0:43).
3. Zum Zurücksetzen findest du im selben Menü **Farbe von ausgewählten Komponenten entfernen** und **Farbe von sichtbaren Komponenten entfernen**. Die Auswahl oder die Sichtbarkeit bestimmt, welche Komponenten der Befehl erfasst (0:43–0:48).

## Wie vergebe ich Farben automatisch nach Komponententyp?

1. Klicke in **Modellstruktur** mit der rechten Maustaste auf den Modelleingang. Öffne **Farbzuordnung festlegen → Farbzuordnungs-Editor…**. Das Menü enthält auch **Modellfarben verwenden** und **Solibri** (0:49–1:01).
2. Lege im **Farbeditor** über das Blatt-Symbol eine neue Zuordnung an. Füge Zeilen über **Komponententypen auswählen** hinzu. Die Tabelle hat die Spalten **Komponente**, **Typ/System** und **Farbe**. Ein `*` in **Typ/System** steht im Beispiel für eine allgemeine Zuordnung zum gewählten Komponententyp. Für die Tür schränkt das Video die Zeile auf den konkreten Modelltyp **Revolving Door 16** ein (1:19–2:10).
3. Öffne die jeweilige Farbzelle. Unter **Farbauswahl** stehen die Reiter **Muster**, **RGB**, **HSV** und **HSL** sowie der Schieberegler **Transparenz %** zur Verfügung. Die fertige Zuordnung im Video enthält dunkelblaue Wände, türkisfarbene Decken, eine gelbgrüne Tür des ausgewählten Typs und rote Fenster mit **40 % Transparenz** (1:37–2:36).
4. Kontrolliere die 3D-Darstellung mit **Vorschau** und übernimm die Zuordnung mit **OK**. Falls die Vorschau nur einen Teil der erwarteten Farben zeigt, prüfe beim Modell unter **Farbzuordnung festlegen**, ob **Modellfarben verwenden** noch aktiviert ist. Im Video wird die Einstellung für die eigene Darstellung deaktiviert. Außerdem lässt sich prüfen, ob die Zeile zum konkreten **Komponententyp** und **Typ/System** passt (1:07–1:18 und 2:23–2:35).

Die Aufnahme zeigt im Farbeditor Solibri-Komponententypen wie **Wand**, **Decke** und **Fenster** sowie einen konkreten Türtyp. Eine Zuordnung über eine frei angelegte Solibri-Klassifikation wird dort nicht vorgeführt.

## Wie speichere und verwende ich eine Farbzuordnung erneut?

1. Rufe im **Farbeditor** **Speichern unter** auf. Wähle den Dateityp **Farbzuordnung (.material)** und speichere die Datei (2:38–2:55).
2. Zum Wechseln der Darstellung öffne am Modell erneut **Farbzuordnung festlegen**. **Modellfarben verwenden** zeigt im Beispiel die Modellfarben, **Solibri** die vorgegebene Solibri-Darstellung (3:02–3:18).
3. Um den eigenen Standard wieder zu laden, öffne **Farbzuordnungs-Editor…** und dort über das Ordner-Symbol **Öffnen**. Wähle die gespeicherte `.material`-Datei und bestätige im **Farbeditor** mit **OK**. Die benutzerdefinierten Farben sind danach wieder sichtbar (3:19–3:39).

Das Video zeigt den Wechsel und das erneute Laden am Demomodell. Für die Anwendung in einem anderen Modell hängt die Wirkung spezifischer Zeilen davon ab, ob dort die entsprechenden Typ- oder Systemwerte vorhanden sind.
