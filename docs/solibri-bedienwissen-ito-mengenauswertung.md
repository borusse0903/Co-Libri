# Solibri · Stützen nach Klassifikation auswerten (ITO)

**Quelle und Geltungsbereich.** Solibri-DACH-Tutorial „Mengen- und Massenauswertung (ITO)“, bereitgestellte MP4 mit Transkript. Die deutschen UI-Beschriftungen, Filterwerte und Ergebnisse wurden am Videobild geprüft. Der Solibri-Office-Build ist in der Aufnahme nicht angegeben. Die Klickwege sind für Build 26.4.0.99 noch nicht separat bestätigt.

## Voraussetzung

Öffne das Modell und wechsle in das Layout **Auswertung**. Im Bereich **Klassifikation** ist im Tutorial bereits die Klassifikation **Stützen** mit den Gruppen **Stützen außenliegend** und **Stützen innenliegend** vorhanden (0:18–0:26). Wie diese beiden Gruppen angelegt und befüllt wurden, zeigt das Video nicht. Ein separates Tutorial dokumentiert das Anlegen einer Klassifikation anhand einer anderen Eigenschaft. [Klassifikation erstellen](solibri-bedienwissen-klassifikation.md)

## Wie beschränke ich die Auswertung auf klassifizierte Stützen?

1. Öffne im Bereich **Auswertung** die **Auswertungsdefinition** und vergib einen Namen, etwa „Volumen innen- und außenliegender Stützen“. Wähle **Gruppierung aktivieren** (0:30–0:46).
2. Bearbeite unter **Komponenten** die Einschlusszeile. Öffne in der Spalte **Eigenschaft** den Dialog **Eigenschaft auswählen**. Wähle die Eigenschaftengruppe **Klassifikationen** und dort **Stützen**. Setze die Funktion auf **Definiert**. Der fertige Filter lautet **Einschließen → Beliebige → Stützen → Definiert**. Das Feld **Wert** bleibt leer (0:48–1:00).
3. Bestätige mit **OK** und klicke in der Symbolleiste der Auswertung auf **Alle auswerten**. Die Stützen erscheinen zunächst nach vorhandenen Spalten wie **Typ** aufgeteilt (1:00–1:05).

## Wie erhalte ich eine Zeile je Klassifikationsgruppe und die Volumensumme?

1. Öffne über das Kontextmenü einer Tabellenspalte **Neue Spalte…**. Wähle als **Spaltentyp** **Klassifikation**, im Feld **Klassifikation** den Eintrag **Stützen** und aktiviere für diese Spalte **Gruppierung**. Bestätige mit **OK** (1:07–1:15).
2. Wähle im Kontextmenü der Spalte **Typ** den Befehl **Spalte löschen**. Im Beispiel entfällt damit die weitere Unterteilung nach Typ innerhalb der Gruppe **Stützen außenliegend** (1:16–1:23).
3. Füge eine weitere Spalte hinzu. Setze **Spaltentyp = Menge**, **Menge = Volumen** und **Funktion = Summe**. Lass die **Gruppierung** für diese Mengenspalte deaktiviert. Bestätige mit **OK** und lies **Volumen** und **Anzahl** je Gruppe ab (1:24–1:41).

Der Filter **Stützen → Definiert** entscheidet, welche Komponenten in die Auswertung eingehen. Die gruppierende Spalte **Stützen** entscheidet, wie diese Komponenten auf Ergebniszeilen verteilt werden. Mehrere Zeilen je Klassifikationsgruppe können auf zusätzliche gruppierende Spalten wie **Typ** zurückgehen.

## Ergebnis und Grenzen des Beispiels

| Klassifikationsgruppe | Anzahl in der ITO | Volumenanzeige |
|---|---:|---:|
| Stützen außenliegend | 30 | 5,38 m³ |
| Stützen innenliegend | 1 | 114 l |

Das Video zeigt Volumen und Stückzahl. Eine Massenspalte oder Berechnung in Kilogramm ist nicht zu sehen. Bei 0:21 zeigt der Bereich **Informationen** für die Klassifikation 31 außenliegende Stützen, während die fertige ITO 30 ausweist. Die Ursache lässt sich aus dem Video nicht ermitteln. Die Zahlen sind sichtbare Demoanzeigen. Wenn Klassifikations- und Auswertungszahlen im eigenen Modell voneinander abweichen, lassen sich zuerst die erfassten Komponenten und der Aktualisierungsstand der Auswertung vergleichen.
