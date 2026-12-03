# Solibri · IFC-Fachmodelle zu einem Koordinationsmodell zusammenführen

**Quelle.** Bereitgestelltes Video „Combining models in Solibri“ und englisches Transkript. Die englischen UI-Beschriftungen wurden anhand des Videos geprüft. Die deutschen Begriffe **Modellstruktur**, **Modelle hinzufügen…**, **Informationen** und **Überprüfen** sind in den bisherigen deutschsprachigen Aufnahmen belegt. Der Build im englischen Video ist offen. Der vollständige Ablauf wurde im Zielbuild 26.4.0.99 noch nicht separat wiederholt. [BIM-Modellprüfung](solibri-bedienwissen-bim-modellpruefung.md)

## Wie füge ich weitere IFC-Fachmodelle hinzu?

1. Öffne das erste IFC-Modell, etwa das Architekturmodell. Wechsle ins Layout **Modell** (**Model**). Prüfe beim Laden die **Disziplin** (**Discipline**) und vergib einen eindeutigen **Kurznamen** (**Short Name**), im Beispiel **ARC**. Solibri zeigt ihn im Modellbaum vor dem Modellnamen und vor zugehörigen Komponenten (0:02–0:18).
2. Klicke mit der rechten Maustaste in die **Modellstruktur** (**Model Tree**) und wähle **Modelle hinzufügen…** (**Add Models…**). Im Dateidialog kannst du mehrere IFC-Dateien gleichzeitig markieren. Im Video werden das TGA- und das Tragwerksmodell gemeinsam ausgewählt (0:29–0:35).
3. Kontrolliere im Dialog **Ensure Model Disciplines and Categories** die Disziplin jeder hinzugefügten Datei und gib kurze, unterscheidbare Namen ein. Für **MEP** zeigt das Video **Building Services**. Beim Tragwerksmodell **STR** ist im Dialog zunächst **Architectural** sichtbar. Nach Abschluss zeigt **Info** dafür **Structural**. Der Kurzname kennzeichnet die Herkunft, die Disziplin wird separat gesetzt (0:35–0:42).
4. Kontrolliere das Ergebnis in der Modellstruktur und in **3D**. Im Beispiel bleiben **ARC**, **MEP** und **STR** als drei eigene Modelle im Baum erkennbar. Ihre Geometrie erscheint gemeinsam in der 3D-Ansicht (ab 0:40). Das Tutorial zeigt die gemeinsame Darstellung innerhalb von Solibri. Ein Export als zusammengeführte IFC-Datei ist nicht dokumentiert.

## Wie erkenne ich, zu welchem Fachmodell ein Bauteil gehört?

Mit den Ansichtsoptionen im **Model Tree** lässt sich der Inhalt laut Tutorial nach Komponenten, Layern oder Geschossen durchsuchen. Wähle eine Komponente und prüfe in **Informationen** (**Info**) unter **Identification** die Felder **Model** und **Discipline**. Im Video trägt eine Tür den Modellpräfix **(ARC)**. Die Geschossansicht und die Auswahl eines Geschosses im 3D-Modell sind ebenfalls sichtbar (0:19–0:28).

Die 3D-Sichtung zeigt das räumliche Zusammenspiel der Fachmodelle. Für regelbasierte fachübergreifende Prüfungen verweist das Tutorial auf **Checking** (**Überprüfen**). Einen konkreten Prüflauf beschreibt der bestehende Eintrag zur Überschneidungsregel. [Eigene Überschneidungsprüfung erstellen und ausführen](solibri-bedienwissen-regel-erstellen.md)
