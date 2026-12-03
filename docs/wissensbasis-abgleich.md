# Abgleich der Solibri-Wissensbasis mit dem CSET-Korpus

Stand 25. November 2026

## Ergebnis und Abdeckung

Die beigefügte [Wissensbasis](quellen/Co-Libri_Wissensbasis.md) ist unverändert als externe Recherchequelle abgelegt. Sie enthält drei Verweise auf den offiziellen Regelindex, eine Report-Parameterreferenz, zwei Artikelzusammenfassungen, eigene Testvorschläge und Hinweise für die weitere Recherche. Die fachlichen Aussagen sind den dort angegebenen Solibri-Artikeln zugeschrieben. Die Artikel und die PDF wurden in diesem Abgleich nicht direkt eingesehen. Beobachtungen am CSET-Objektgraphen und Schlussfolgerungen sind im Folgenden ausdrücklich gekennzeichnet. Der PDF-Verweis nennt den Stand ab v24.5.0 für Report-Platzhalter. Diese Angabe liefert weder eine CSET-Schemaversion noch die Buildnummer der Dateien.

| Grundlage | Abdeckung |
|---|---:|
| Regeln im gelieferten Index | 63 |
| Indexeinträge mit nummeriertem CSET | 52 von 63 (82,5 %) |
| Einzelartikel in der gelieferten Quelle zusammengefasst | 2 von 63 (001 und 216) |
| Detailzuordnung von Fachparametern zu beobachteten Java-Feldern | 2 Regeln teilweise |
| Syntaktisch lesbare CSET-Dateien | 55 von 55, darunter drei konfigurierte Sets |
| Modifizierte CSETs mit bestätigtem Solibri-Import und Prüfergebnis | 0 |

Die [Zuordnungstabelle](regelabgleich.tsv) enthält jede gelieferte Regelnummer und ihren exakten CSET-Dateinamen als Schlüssel zum [Inventar](cset-inventar.tsv). Der Index liefert die deutschen Kurzthemen und für 001 sowie 216 die englischen Artikeltitel. Das Inventar liefert Java-Klasse, serialVersionUID, gegebenenfalls `RuleSerializedState.ruleLogicClassName`, Modellversionsfeld und beobachtete Parameter-IDs mit Typen. Bei den 50 übrigen nummerierten Dateien ist damit die Zuordnung der Regel auf Dateiebene möglich. Fachliche Parameterzuordnungen wären ohne Einzelartikel und Differenzexporte spekulativ. Eine nach außen sichtbare Regelnummer ist noch keine nachgewiesene serialisierte ID.

Elf Indexnummern haben kein nummeriertes CSET im Korpus. Das betrifft 017, 025, 235, 236, 240, 241, 242, 247, 248, 250 und 252. Alle nummerierten CSETs haben einen Indexeintrag. Die konfigurierten Sets sind Mehrregel-Belege. In beiden Kanal-/Wand-Beispielen erscheinen Klassen für 001 und 230. „Modelphase Design“ enthält Klassen für 001, 011, 230 und 231, gemessen über die Identitäten im Inventar. Eine Klasse kann in einem Stream mehrfach vorkommen. Die Klassenzuordnung allein sagt nichts darüber aus, welche Prüfungen aktiv sind oder wie Unterregeln verschachtelt sind.

## 001 · General Intersection Rule

**Fachquelle.** Die Zusammenfassung beschreibt zwei Komponentenfilter, Kategorien für Duplikate, Einschluss und Überschneidung, Grenzwerte für Schnittmengenausdehnung und optional Volumen, Ausnahmen für System und Ebene, geometrische Sonderfälle und Schweregrade. Sie beschreibt zudem, dass die Übergabe von Prüfergebnissen an eine Unterregel mit zwei Filtern nur deren ersten Filter einschränkt. Die Aussage zur unzuverlässigen Volumenberechnung bei offenen Körpern wird als fachlicher Testfall übernommen. [Solibri-Artikellink aus der Wissensbasis](https://help.solibri.com/hc/en-us/articles/1500004738042-01-General-Intersection-Rule)

**CSET-Beobachtung.** `Nr. 1 Allgemeine Ueberschneidungsregel.cset` enthält sieben `GeneralInterferenceConstraint`-Objekte mit UID `9deecc42fcd49c31`. Die folgende Zuordnung beruht auf den dereferenzierten Objekten der Regelklasse. Die Schlüssel stehen in `ConstraintParameter.nameID`, die Nutzwerte in `ConstraintParameter.value`.

| Fachkonzept aus der Quelle | Java-Feld → beobachtete Parameter-ID | Einordnung |
|---|---|---|
| Zwei Kollisionspartner | `intersectingFilter` und `intersectedFilter` → jeweils gleichnamige ID, `FilterParameter` | Zwei Vektoren mit `ClassAndPropertyFilter` beobachtet. Welche Seite in der Oberfläche und bei Regelübergabe als erste gilt, ist offen |
| Duplikate, Einschluss, Überschneidung | `cpCheckDuplicate` → `checkDuplicate`, `cpCheckInside` → `checkInside`, `cpCheckOverlapping` → `checkOverlapping` | Drei getrennte `BooleanParameter`. Zuordnung nach Namen plausibel. In allen sieben Instanzen verweisen die drei Parameter auf dasselbe serialisierte `Boolean(true)`-Objekt |
| Horizontale und vertikale Toleranz | `cpMinDirection` → `minDirection`, `cpHeightSameStorey` → `heightSameStorey` | Beides `LengthMeasureParameter`. Wertepaare sind im nummerierten Export jeweils gleich (2.0, 5.0, 10.0 oder 25.0). UI-Richtung, Vergleich und Skalierung bleiben durch getrennte Exporte zu klären |
| Volumen | `cpUseVolume` und `cpVolumeTolerance` → jeweils gleichnamige ID | `BooleanParameter` bzw. `VolumeMeasureParameter`. Fachliche Aktivierungslogik und gespeicherte Einheit offen |
| System und Ebene | `cpIgnoreIntersectionsInSameSystem` → `ignoreIntersectionsInSystem`, `cpIgnoreIntersectionsInSameLayer` → gleichnamige ID | `BooleanParameter`. Genaue Bedeutung von Layer, System und Modellgrenze in der Zielversion prüfen |
| Sonderfälle und Schweregrad | `specialCasesVector`, `caseSelected`, `filterParamComp1_0…3`, `filterParamComp2_0…3`, `rpTolerance_0…3`; `spDuplicateIntersectionsAreMajor`, `spUseDimensionsToDefineSeverity` | Strukturen vorhanden. Zuordnung der vier Indizes zu konkreten UI-Ausnahmen und ihre Wechselwirkung mit Schweregraden offen |
| Filterübergabe bei Unterregeln | `Constraint.subRulesCheckingCondition` und getrennte Partnerfilter | Der Objektgraph bestätigt die Felder. Welche Ergebnismenge Solibri an welche Seite übergibt, erfordert einen Laufzeitvergleich |

**Schlussfolgerung.** Der Parser muss Objektidentität und Wiederverwendung als Teil des Datenmodells erhalten. Eine Änderung des gemeinsamen Booleschen Objekts würde in diesem Stream mehrere Schalter gleichzeitig betreffen. Für den ersten Pilot ist eine einzelne Längentoleranz sinnvoller, sofern ihr Wertobjekt nachweislich nur am vorgesehenen Feld hängt und der Sollwert durch einen Solibri-Referenzexport bestimmt wurde. Auch Volumenwerte können geteilt sein. Bei einem geteilten Objekt darf ein Editor nur mit einem separat geprüften Verfahren zum Ändern der Referenz schreiben.

## 216 · Wall Validation

**Fachquelle.** Die Artikelzusammenfassung beschreibt Wandgeometrie, Extrusionsrichtung, Filtertabellen und Abstandszeilen zwischen Fenstern, Türen, Öffnungen und Wandkanten. Sie weist auf themenfremde Ergebnispassagen zu Profilen und Freiflächen hin. Diese Passagen bleiben von der Regelzuordnung ausgeschlossen, bis Solibri die Ergebnislogik klärt. [Solibri-Artikellink aus der Wissensbasis](https://help.solibri.com/hc/en-us/articles/1500004610741-216-Wall-Validation)

**CSET-Beobachtung.** `Nr. 216 Wandueberpruefung.cset` enthält eine Instanz `WallValidation`, UID `bd1d448471c85284`.

| Fachkonzept aus der Quelle | Beobachteter CSET-Pfad | Einordnung |
|---|---|---|
| Bauteilauswahl und Wandflächenfilter | `rpFilterParameter` → gleichnamige ID, `FilterParameter` mit zwei `ClassAndPropertyFilter`-Einträgen. Separat `rpCheckWallArea` und `rpCheckWallAreaTolerance` | Filtern nach Fläche und Prüfen einer Fläche sind getrennt zu validieren. Flächenbezug der einzelnen Filterzeilen und Kopplung an separate Felder offen |
| Geometrie und Extrusion | `cpAllowedGeometryTypes` → `allowedGeometryTypes` mit Spalten `geometryType` und `spaceBoundaries`. `cpExtrusionDirection` → `extrusionDirection` mit Strings `noLimitations`, `ZAxis`, `positiveZAxis` | Beobachtete Optionen. Auswahlindex, Standard und genaue Geometrieanforderungen noch nicht verifiziert |
| Ausgangsobjekt, Zielobjekt, Messrichtung, Abstand | `cpDimensioningRequirements` → gleichnamige ID, `TableParameter.columnIDs` = `Start`, `End`, `Direction`, `Distance` | Vier Spalten stimmen mit der Artikelzusammenfassung überein. `ConstraintParameter.value` enthält zwei Zeilenvektoren mit je vier `TableCellRequirementArray`-Zellen und jeweils einem Feld `requirements`. Zuordnung konkreter Optionen, Operatoren und Toleranzen innerhalb der Zellen bleibt offen |
| Mindestöffnungsfläche | `cpMinimumOpeningSize` → gleichnamige ID, `AreaMeasureParameter` mit Korpuswert 0.01 | Dieses Feld liegt separat von der Abstandstabelle. Der frühere Byte-Versuch betrifft ausschließlich diesen Parameter und belegt keine Schreibbarkeit von Abstandszeilen |

**Schlussfolgerung.** 216 ist jetzt der besser begründete Kandidat für Öffnungsabstände zu Wandkanten. 218 bleibt aufgrund von `cpDistanceEnd` und `cpDistanceTop` ein separater Kandidat, dessen unterstützte Bauteile und Ränder ungeklärt sind. Für eine Mindestdicke von Wänden liefert der Artikel zur Abstandstabelle keinen Nachweis. Dafür sind ein dokumentierter Dickeparameter oder ein validierter Eigenschaftenvergleich, etwa über 231, zu recherchieren.

## Abweichungen und Evidenzgrenzen

- 171 heißt im Kurzindex „Konsistente Eigenschaften“, im Korpus geht es laut Dateiname um Komponentenbemaßungen. Die Klasse `ComponentSimilarityConstraint` bestätigt die Prüffamilie. Welche Eigenschaften oder Abmessungen geprüft werden können, muss der Einzelartikel klären.
- 220 ist als „Deckenabstand“ indiziert, im Korpus als „Etagenabstand“ benannt. `FloorDistanceRule` löst die fachliche Mehrdeutigkeit von „Floor“ nicht auf. Zu prüfen sind Bezugsflächen, Bauteiltypen und Geschossrelation.
- Bei 212, 242 sowie 238, 247 und 252 bestehen ähnliche Kurzthemen. Ihre Nummern bleiben eigenständig. Ohne offizielle Detailtitel und passende Exporte gibt es keine Grundlage für Alias-Zuordnungen.
- Öffentlich dokumentierte UI-Bezeichnungen, Report-Platzhalter, Java-Feldnamen und `nameID` haben jeweils eigene Gültigkeitsbereiche. 001 zeigt unterschiedliche Namen für dasselbe Parameterobjekt. Die Report-PDF kann später Ergebnisfelder erläutern. Eine Zuordnung zu CSET-Parametern erfordert zusätzliche Evidenz.
- Das beobachtete `Model.version.versionNumber` ist ein Feld der serialisierten Modelle. Die Zuordnung zu Produktversion, Edition und konkretem Build ist weiterhin offen. Der Wert allein reicht für eine Exportfreigabe nicht aus.

## Konzept für eine maschinenlesbare Regelbibliothek

Ein späterer JSON-Katalog mit JSON Schema dient als fachlicher Einstieg für den KI-Assistenten. Er wird über stabile Co-Libri-Schlüssel mit beobachteten CSET-Repräsentationen verknüpft. Die Dokumente und TSV-Dateien bleiben Quellen des Abgleichs. Die folgende Gliederung ist ein Konzept, es wurde kein Katalogcode eingeführt.

| Datensatz | Kerninformationen und Beziehungen |
|---|---|
| Regel | Co-Libri-Schlüssel, öffentliche Nummer, sprach- und versionsbezogene offizielle Titel, Anwendungsfälle, Voraussetzungen, Ergebnislogik und Einschränkungen. Verweise auf Parameter und Quellen |
| Fachparameter | Stabiler Schlüssel innerhalb der Regel, dokumentierter UI-Pfad, Beschreibung, Datentyp, fachliche Einheit, Operatoren, Optionswerte, Bindung an Filterrollen oder Tabellen, erlaubte Kombinationen und Standardwerte mit Geltungsbereich |
| CSET-Repräsentation | Verweis auf Regel und Quellartefakt per SHA-256, optional belegter Solibri-Build, serialisierte Klasse mit UID, gegebenenfalls Logikklasse, auflösbarer Objektpfad und Feldbesitzer, Feldname, `nameID`, Java-Typ, beobachtete Referenzen, Einheitenumrechnung nur bei Nachweis |
| Quelle und Test | URL oder Artefaktkennung, Fundstelle, Stand, Edition und Build soweit bekannt, Art des Nachweises, geprüfte Aussage. Referenzexporte, IFC-Sollfälle und Solibri-Ergebnis als separat referenzierte Testartefakte |

Der Katalog trennt dokumentierte Fachsemantik, beobachtete Speicherung, vermutete Zuordnung und im Zielbuild bestätigten Import mit Prüfergebnis auf Aussageebene. Unbekannte Werte bleiben leer und werden als unbekannt gekennzeichnet. Beispielwerte werden über Artefakte referenziert. Eine Beobachtung kann mehrere Versionen betreffen, sobald jede Zielversion belegt ist. Schlüssel, Querverweise und Berichtssichten lassen sich beim Aufbau aus den Quelldatensätzen prüfen oder ableiten. So müssen Java-Klassen, Parameterlisten und Datei-Metadaten nur einmal erfasst werden.

Der spätere Assistent sucht über kontrollierte Begriffe und liefert eine strukturierte Auswahl mit fachlichen Parameter-IDs und Einheiten. Der Generator löst diese erst nach Validierung auf einen verfügbaren Adapter und eine getestete Vorlage auf. Fehlende Zuordnungen erlauben weiterhin Suche, Erklärung und Rückfragen. Der Export setzt eine freigegebene Regeloperation für den konkreten Build voraus. Ein Parser darf unbekannte Strukturen als unveränderte Nutzdaten erhalten, soweit eine Änderung ihre Referenzen und Positionen sicher bewahrt. Bei unklaren Referenzfolgen bleibt nur der unveränderte Export freigegeben.

## Rechercheaufträge für ChatGPT

1. **001 vollständig und versionsbezogen erfassen.** Für jede UI-Registerkarte die englische und verfügbare deutsche Originalbezeichnung, Einheiten, Optionen, dokumentierte Standardwerte und Abhängigkeiten angeben. Besonders horizontale und vertikale Toleranz, Grenzwertgleichheit, offene Körper, Option für System und Ebene, Sonderfälle, Schweregrad, Filterreihenfolge und Übergabe an Unterregeln. Mit Artikel-URL, Abschnitt und kurzem Beleg liefern.
2. **216 mit 218 vergleichen.** Für 216 alle erlaubten Kombinationen für Start, Ende, Richtung und Abstand, Auswahlfilter, Extrusion, Mindestöffnungsfläche und Ergebnislogik erheben. Für 218 unterstützte Bauteile, Profilwahl und Bedeutung der End- und oberen Abstände erfassen. Explizit klären, welche Regel jede Wandkante prüfen kann und ob 216 einen belegten Parameter für Mindestwanddicke besitzt. Unpassende Passagen der Ergebnisseite kennzeichnen.
3. **Tragwerksprüfung priorisieren.** Einzelartikel 215, 230, 231, 203 und 176 erschließen. Gesucht sind zwei unabhängige Mindestmaße eines rechteckigen Stützenquerschnitts, Zugriff auf IFC-Materialzuordnungen gegenüber Pset-Werten, Behandlung fehlender und leerer Eigenschaften sowie die Unterscheidung zwischen räumlicher Geschosszuordnung und Geometrieprüfung. Offizielle Grenzen und Gegenbeispiele mitliefern.
4. **Index normalisieren.** Für alle 63 Nummern offiziellen englischen Titel, Artikel-URL, dokumentierten Versionsbezug und gegebenenfalls ersetzte oder umbenannte Regeln sammeln. 171 und 220 zuerst klären. 212/242 und 238/247/252 getrennt erfassen. Für die elf Einträge ohne nummeriertes CSET jeweils festhalten, ob und in welcher Edition die Regel als Vorlage verfügbar ist, sofern dokumentiert.
5. **Versions- und Berichtsquellen ergänzen.** Release Notes nach Änderungen an 001, 216, 230, 231, 244 und 245 durchsuchen. Die Report-Referenz separat als PDF oder mit belegten Auszügen zu den Piloten bereitstellen, inklusive Seite und Versionsstand. Offizielle Aussagen zu CSET-Export, Importkompatibilität und den Möglichkeiten der Rule API mit direkten Quellen sammeln.

Für jeden Rechercheauftrag bitte offizielle URL, Titel, Abschnitt, Abrufdatum, Sprache und dokumentierten Build oder „unbekannt“ angeben. Eigene Ableitungen ausdrücklich markieren. Interne Java-Namen, Einheitenkodierung und Schreibbarkeit werden aus kontrollierten Exporten ermittelt. Fehlt eine Angabe in der Quelle, bleibt der Recherchebefund offen.

## Aktualisierte Machbarkeit und Abnahme

Die Wissensbasis verbessert die fachliche Auswahl und macht die strukturellen Befunde interpretierbar. Für 55 von 55 Dateien ist ein lesender Einstieg weiter belegt. Für den Generator bleiben Ausgaben versionsgebundene Einzelfälle. Der neue Nachweis geteilter Boolescher Werte erhöht das Risiko direkter Byte-Änderungen. Die Zellenstruktur von 216 zeigt, warum eine Änderung ganzer Abstandszeilen einen fundierten Writer oder nachgewiesenen unterstützten API-Weg braucht.

Der nächste entscheidende Meilenstein ist unverändert ein praktischer Solibri-Test. Für 001 im selben Build zweimal unverändert exportieren, anschließend bei eindeutig identifizierter Regelinstanz ausschließlich eine Längentoleranz ändern. Original, manuellen Vergleichsexport und später modifizierte Datei importieren, sichtbare Werte kontrollieren und auf einem kleinen IFC-Modell mit Fällen unter, auf und über der Grenze vergleichen. Anschließend mit je einem geänderten Kategorie-Schalter, einem Einzel-Filterexport und einem Unterregelbeispiel fortfahren. Der Abgleich hat keine Original-CSET-Datei verändert. Das Korpusarchiv hat weiterhin SHA-256 `f610c3bdb9f924de6d95adc1887c9a0f1d891df9e53d442f544a5695a726f121`. Das neu erzeugte Kontrollinventar war bytegleich mit dem bestehenden Inventar.
