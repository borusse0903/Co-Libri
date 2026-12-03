# Solibri · Klassifikation nach tragenden Bauteilen erstellen

**Quelle und Geltungsbereich.** Solibri-DACH-Tutorial „Erstellen einer Solibri Klassifikation“ (bereitgestellte MP4 und Transkript). Die Schritte und Werte wurden am Videobild geprüft. Zu sehen ist Solibri Office mit deutscher Oberfläche und einem geladenen Architekturmodell. Der Build ist im Tutorial nicht angegeben. Die Beschriftungen und Klickwege wurden im Zielbuild 26.4.0.99 noch nicht separat überprüft.

## Wie erstelle ich die Klassifikation?

1. Wechsle im gezeigten Layout **Auswertung** zum Bereich **Klassifikation**. Klicke in dessen Symbolleiste auf das Blatt-Symbol zum Anlegen einer Klassifikation. Es öffnet sich **Klassifikationseinstellungen** (0:23–0:28).
2. Vergib im Reiter **Einstellungen** einen Namen, im Beispiel **Tragende und nichttragende Bauteile**. Der Komponentenfilter lautet **Einschließen → Beliebige**. Er legt fest, welche Objekte grundsätzlich für die Klassifikation berücksichtigt werden (0:30–0:44).
3. Lege rechts unter **Klassifizierungsnamen** die drei Gruppen **tragende Komponente**, **nichttragende Komponente** und **sonstige Komponente** an. Im Beispiel ist die tragende Gruppe blau, die nichttragende gelb und die sonstige behält **Farbe der Komponente** (0:44–1:14).

## Wie ordne ich die Komponenten nach LoadBearing zu?

1. Wechsle zu **Klassifizierungsregeln** und füge eine Eigenschaftsspalte hinzu. Im Dialog **Eigenschaft auswählen** wähle **Eigenschaftssätze**. Das Tutorial verwendet den Eigenschaftssatznamen `Pset_*Common`, die Eigenschaft `LoadBearing` und das Format **Wahr oder falsch**. Nach **OK** erscheint die Spalte `Pset_*Common.LoadBearing` (1:18–1:46).
2. Lege die folgenden Regeln von oben nach unten an. In allen drei Zeilen steht bei **Komponente** der Wert **Beliebige**. Die übrigen Kriterien **Typ**, **Ebene** und **Name** bleiben allgemein (1:46–2:24).

   | Wert in der Eigenschaftsspalte | Klassifikationsname |
   |---|---|
   | `true` | tragende Komponente |
   | `false` | nichttragende Komponente |
   | `*` (Auffangregel) | sonstige Komponente |

3. Wähle unten als **Klassifizierungsmethode** **Erste Übereinstimmung**. Die Auffangregel steht an letzter Stelle, damit die beiden konkreten Werte Vorrang haben. Bestätige mit **OK** und klappe die neue Klassifikation im Bereich **Klassifikation** auf. Das Video zeigt die drei Gruppen im Baum und ihre Darstellung im 3D-Modell (2:23–2:35).

## Wie interpretiere ich „sonstige Komponente“?

Die Gruppe sammelt die vom Komponentenfilter erfassten Objekte, die auf keine der ersten beiden Regeln passen. Dazu können Bauteile ohne passend erfassten `LoadBearing`-Wert gehören. Ob die Eigenschaft fehlt oder die Regel sie für einen konkreten Bauteiltyp nicht findet, lässt sich an einem Beispielobjekt im Modell prüfen. **Nichttragend** entspricht ausdrücklich `false`. Die Klassifikation gruppiert die im Modell hinterlegten Angaben. Eine statische Beurteilung der Bauteile ist ein eigener Arbeitsschritt.
