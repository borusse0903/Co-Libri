# BIM-Glossar

Kurze deutschsprachige Erläuterungen für Co-Libri. Quellenstand 5. Dezember 2026. buildingSMART-Quellen sind auf die eingesehenen GitHub-Revisionen festgelegt. Die als redaktionell gekennzeichneten Einträge sind allgemeine Arbeitserklärungen. Eine Prüfung gegen BIM Deutschland steht für diese Einträge aus.

## BIM – Building Information Modeling

BIM ist eine Arbeitsmethode, bei der digitale Bauwerksmodelle und die darin verknüpften Informationen zur Planung, Ausführung oder zum Betrieb genutzt werden. Geometrie, technische Eigenschaften und Zuständigkeiten können dabei über verschiedene Modelle und Projektbeteiligte verteilt sein. Beispiel: Architektur und Tragwerksplanung koordinieren ihre Fachmodelle anhand vereinbarter Prüfanforderungen.

Redaktionelle Arbeitserklärung mit Bezug auf den Datenaustausch im Anwendungsbereich von IFC. [buildingSMART, IFC-Anwendungsbereich](https://github.com/buildingSMART/IFC4.x-development/blob/ff79a464df049c1758ea42d7de872cbd4acdd408/content/scope.md)

## IFC – Industry Foundation Classes

IFC ist ein offener internationaler Standard für den Austausch von Bauwerksdaten zwischen Softwareanwendungen. Das Schema legt unter anderem Bauteilklassen, Beziehungen, Eigenschaften und Mengen fest. Eine Datei mit der Endung `.ifc` ist eine verbreitete Dateidarstellung dieser Daten. Das konkrete Modell kann beispielsweise IFC2X3, IFC4 oder eine IFC4.3-Ausgabe verwenden.

[buildingSMART, IFC-Anwendungsbereich](https://github.com/buildingSMART/IFC4.x-development/blob/ff79a464df049c1758ea42d7de872cbd4acdd408/content/scope.md)

## IDS – Information Delivery Specification

IDS ist ein von buildingSMART entwickelter XML-Standard für maschinenlesbare Informationsanforderungen an IFC-Modelle. Eine Spezifikation beschreibt, auf welche Objekte sie anwendbar ist und welche Angaben diese erfüllen sollen. Beispiel: Für Wände muss ein bestimmtes Property Set eine Angabe zur Tragfähigkeit enthalten. Die IDS beschreibt die Anforderung. Die Prüfsoftware wendet sie auf das Modell an.

[buildingSMART, IDS-Standard und Benutzerhandbuch](https://github.com/buildingSMART/IDS/tree/870f9c4e6e8f414e737b4d84ca1aa9b46fc6c8f3/Documentation/UserManual)

## BCF – BIM Collaboration Format

BCF dient zum Austausch von modellbezogenen Themen und Befunden. Ein Thema kann beispielsweise einen Titel, Kommentare, einen Blickpunkt und Referenzen auf betroffene Komponenten enthalten. Das IFC-Modell wird separat ausgetauscht. buildingSMART beschreibt eine dateibasierte Variante (BCF-XML) und eine API-Variante (BCF-API).

[buildingSMART, BCF-XML](https://github.com/buildingSMART/BCF-XML/blob/bc48611d0d7a1587f028a2b69677a1aafd5cd0a8/README.md) · [buildingSMART, BCF-API](https://github.com/buildingSMART/BCF-API/blob/701e5ceb3548b2feec73f4ec56f5a1d6112bd16f/README.md)

## Property Set – Pset, Eigenschaftssatz

Ein Property Set gruppiert benannte Eigenschaften eines IFC-Objekts oder seines Typs, etwa `LoadBearing` in `Pset_WallCommon`. Standard-Psets sind im jeweiligen IFC-Schema definiert. Projektspezifische Sets werden separat vereinbart. In der eingesehenen IFC4.3-Dokumentation ist der Präfix `Pset_` für die im Standard definierten Sets vorgesehen. Welche Sets und Werte tatsächlich geliefert wurden, lässt sich an der IFC-Datei prüfen.

[buildingSMART, IfcPropertySet](https://github.com/buildingSMART/IFC4.x-development/blob/ff79a464df049c1758ea42d7de872cbd4acdd408/docs/schemas/core/IfcKernel/Entities/IfcPropertySet.md)

## Quantity Set – Qto, Mengensatz

Ein Quantity Set bündelt benannte Mengen eines IFC-Objekts, etwa Länge, Fläche oder Volumen. Die Menge hat einen Maßtyp. Welche Mengen für eine Objektklasse standardisiert sind, hängt vom IFC-Schema ab. Beispiel: Eine Anwendung kann die im Modell übergebene Nettogrundfläche auslesen.

[buildingSMART, IfcQuantitySet](https://github.com/buildingSMART/IFC4.x-development/blob/ff79a464df049c1758ea42d7de872cbd4acdd408/docs/schemas/core/IfcKernel/Entities/IfcQuantitySet.md)

## Fachmodell und Koordinationsmodell

Ein Fachmodell bildet den Beitrag eines Fachgebiets ab, etwa Architektur, Tragwerk oder Technische Gebäudeausrüstung. Ein Koordinationsmodell führt mehrere Fachmodelle für die gemeinsame Sichtung und Abstimmung zusammen. In Solibri können die Fachmodelle dabei als getrennte Modellquellen erkennbar bleiben.

[Co-Libri, dokumentierter Solibri-Ablauf zum Zusammenführen von Fachmodellen](solibri-bedienwissen-fachmodelle-kombinieren.md)

## CDE – Common Data Environment

Eine CDE ist die gemeinsame Datenumgebung eines Projekts. Sie unterstützt vereinbarte Abläufe zum Ablegen, Teilen, Prüfen und Freigeben von Informationen. Beispiel: Ein Fachmodell wird als neuer Stand zur Koordination freigegeben. Welche Status und Freigabeschritte gelten, hängt vom Projekt ab.

Belegstatus: redaktionelle Arbeitserklärung. Abgleich mit der Originalquelle von BIM Deutschland offen.

## AIA – Auftraggeber-Informationsanforderungen

Die AIA beschreiben, welche Informationen der Auftraggeber für einen bestimmten Zweck benötigt und wann und in welcher Form sie geliefert werden sollen. Beispiel: Für die Übergabe werden bestimmte Eigenschaften der raumbezogenen Ausstattung im IFC-Modell verlangt.

Belegstatus: redaktionelle Arbeitserklärung. Abgleich mit der Originalquelle von BIM Deutschland offen.

## BAP – BIM-Abwicklungsplan

Der BAP beschreibt, wie die Beteiligten die vereinbarten BIM-Anforderungen praktisch umsetzen. Er kann Zuständigkeiten, Modelllieferungen, Arbeitsabläufe und die Koordination festlegen. AIA und BAP beantworten damit verschiedene Fragen: Welche Informationen werden benötigt, und wer liefert sie auf welchem Weg?

Belegstatus: redaktionelle Arbeitserklärung. Abgleich mit der Originalquelle von BIM Deutschland offen.

## LOIN – Level of Information Need, Informationsbedarfstiefe

LOIN beschreibt die Informationen, die für einen bestimmten Zweck zu einem bestimmten Zeitpunkt benötigt werden. Dazu können geometrische Informationen, alphanumerische Angaben und Dokumentation gehören. Beispiel: Für eine frühe Flächenauswertung sind andere Angaben nötig als für die Übergabe in den Betrieb. Ein einzelner Detaillierungsgrad erklärt diesen Bedarf meist nicht vollständig.

Belegstatus: redaktionelle Arbeitserklärung. Abgleich mit der Originalquelle von BIM Deutschland offen.

## MVD – Model View Definition

Eine Model View Definition grenzt für einen bestimmten Austauschzweck ein, welche Teile und Anwendungsregeln des IFC-Schemas benötigt werden. Das kann etwa ein Austausch zur Modellkoordination sein. Die für einen konkreten Export angebotenen Modellansichten hängen von der IFC-Version und der Software ab.

Redaktionelle Erläuterung. Der verlinkte Projektstand beschreibt den Einsatz von mvdXML in der Softwarezertifizierung und dient als Kontextquelle. [buildingSMART, mvdXML](https://github.com/buildingSMART/mvdXML/blob/bd158e10901a2a49c067e3f57449431cab7130f0/README.md)
