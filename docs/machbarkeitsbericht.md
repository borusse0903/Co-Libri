# Co-Libri · Technische Machbarkeit

## Ergänzung zur fachlichen Wissensbasis

Der [Wissensbasis-Abgleich](wissensbasis-abgleich.md) ergänzt diesen Bericht um den Regelindex, die Teilzuordnung für 001 und 216 sowie offene Rechercheaufträge. Für Öffnungsabstände zu Wandkanten ist 216 jetzt der besser belegte Kandidat. Ein Mindestdickeparameter für Wände bleibt offen. Geteilte Werteobjekte bei 001 sind ein zusätzliches Risiko für gezielte Schreiboperationen. Die praktische Freigabe erfordert weiterhin den Import eines modifizierten CSETs und den Vergleich der Prüfergebnisse in Solibri.

## Bewertung und Freigabegrenze

Ein externer CSET-Import zur Analyse ist für den gelieferten Korpus machbar. Ein experimenteller Export mit Änderung eines einzelnen numerischen Parameters ist strukturell gelungen. Die Eignung für die Modellprüfung in Solibri ist offen. Empfohlen ist ein versionsgebundener Pilot für die Kollisionsregel Nr. 1 und ein darauf folgender Pilot für die Wandüberprüfung Nr. 216. Die Freigabebedingung für jeden Export ist ein erfolgreicher Import mit fachlich korrektem Ergebnis auf einem Referenzmodell in der Zielversion.

## Verifizierte Dateibefunde

- Untersucht wurden alle 55 CSET-Dateien aus `Beispielregeln.zip` (52 nummerierte und drei konfigurierte Beispiele). SHA-256 des Lieferarchivs `f610c3bdb9f924de6d95adc1887c9a0f1d891df9e53d442f544a5695a726f121`. Das [Inventar](cset-inventar.tsv) enthält für jede Datei Größe, SHA-256, Parserstatus, Modellversionsfeld, beobachtete Regelobjekte und gefundene Parameterkennungen mit Typen. Die Objektzählung folgt den verschiedenen Handles im Stream und entspricht nicht zwingend der Zahl sichtbarer Regeln. Die Parameterliste vereinigt Kennungen je Datei und bewahrt deshalb keine Instanzzuordnung.
- Alle CSETs sind ZIP-Archive mit genau einem gleichnamigen Eintrag. Die ZIP-CRC-Prüfung war in allen Fällen erfolgreich. Alle Nutzdaten beginnen mit `AC ED 00 05`, dem Header des Java Object Serialization Stream Protocol. `javaobj-py3 0.6.1` mit dem v2-Parser las 55 von 55 Nutzdaten, jeweils mit einem Wurzelobjekt der Klasse `com.solibri.sae.greenox.ConstraintModel`. Der größte Stream ist Nr. 245 mit 689.188 Bytes. [Java-Serialisierungsspezifikation](https://docs.oracle.com/en/java/javase/21/docs/specs/serialization/protocol.html)
- Klassenbeschreibungen tragen `serialVersionUID`. Der Objektgraph enthält Handles, Eltern- und Kindfelder, UUIDs, Metadaten, benannte Parameter, lokalisierte Texte und Klassen mit benutzerdefinierten Serialisierungsblöcken. Im Beispiel „Modelphase Design“ finden sich mehrere `ConstraintModel`-Objekte und 40 verschiedene Objekte der Kollisionsregel. Die genaue Abbildung dieser Struktur auf den Regelbaum und dessen Ausführungsreihenfolge bleibt offen.
- Manche Regeln erscheinen als konkrete Klassen, etwa Nr. 1 als `GeneralInterferenceConstraint`. Andere erscheinen als `RuleSerializedState` mit eigener `ruleLogicClassName`, etwa `IdsRule` in Nr. 244 und `ClashDetectionMatrixRule` in Nr. 245. Die Dateinummer ist eine Korpuskennung. Eine verbindliche interne Katalog-ID und ihre Stabilität über Builds sind offen.
- `ConstraintParameter` enthält unter anderem `nameID`, `value` und einen Verweis auf die Regel. Beobachtet wurden Boolesche Werte, Ganzzahlen, Gleitkommazahlen, Längen- und Flächenparametertypen, Aufzählungen, Tabellen und Filter. Nr. 1 enthält `ClassAndPropertyFilter` mit Komponentenklasse, Filterzustand, Operator und Eigenschaftsreferenz. Nr. 231 enthält XML im Wert von Eigenschaftsparametern. Das Modellversionsfeld variiert im Korpus zwischen 2 und 104. Die Bedeutung dieser Werte und ihre Zuordnung zu Solibri-Produktversionen sind ungeklärt. Die Serialisierungskennung `0005` stammt aus dem Java-Protokoll.

## Lesen, Ändern und Erzeugen

| Versuch | Ergebnis | Aussagegrenze |
|---|---|---|
| Unveränderte CSET direkt kopieren | Eine direkte Kopie erhält sämtliche Bytes | Solibri-Import in dieser Umgebung ausstehend |
| Alle 55 Originalstreams neu als ZIP verpacken | Für jede Datei CRC gültig und Nutzdaten bytegleich | ZIP-Header und Archivmetadaten können sich unterscheiden |
| Nr. 216 gezielt ändern | Der Stream enthält die eindeutige IEEE-754-Darstellung von `0.01` an Offset 6069 (nullbasiert). Austausch gegen `0.03125` veränderte ausschließlich Bytes im zugehörigen 8-Byte-Feld. Neu verpackter ZIP bestand die CRC-Prüfung. Erneutes Parsen ergab für `cpMinimumOpeningSize` den neuen Wert bei weiterhin 302 Handles | Isoliertes Experiment an einer konkreten Datei. Fachliche Bedeutung, Skalierung und Solibri-Import offen |
| Dateien aus neuen Objektgraphen erzeugen, Regeln zusammenführen | Offene Machbarkeit | Referenzen, Serialisierungsblöcke, Regelreihenfolge und versionsabhängige Metadaten müssen zuerst nachgewiesen werden |

Zum Nachvollziehen der Messung genügt es, jeden CSET-Eintrag des Lieferarchivs mit Python `zipfile` einzulesen, mit `testzip()` zu prüfen und den einzelnen inneren Eintrag an `javaobj.v2` (Version 0.6.1) zu übergeben. Die Regelobjekte wurden anhand des Feldbesitzers `Constraint` und Parameter anhand des Feldbesitzers `ConstraintParameter` erfasst. Für den isolierten Änderungsversuch wurden `struct.pack(">d", 0.01)` und `struct.pack(">d", 0.03125)` verwendet und das Ergebnis erneut geparst. Für einen späteren Editor muss der Objektpfad samt Feldposition aus dem Stream ermittelt und die gemeinsame Nutzung des Werteobjekts geprüft werden. Eine globale Bytesuche eignet sich nur zur einmaligen Reproduktion dieses Versuchs.

## Zuordnung der fachlichen Anforderungen

Die Feldnamen, Typen und Werte stammen aus den Beispielen. Die folgende fachliche Zuordnung ist eine Hypothese, bis offizielle Hilfe und kontrollierte Solibri-Exporte sie bestätigen. Beobachtete Werte sind Beispielwerte. Zulässige Wertebereiche, UI-Standardwerte, Einheiten und Abhängigkeiten bleiben ohne diese Referenzen offen.

| Anforderung | Beobachtete Kandidaten | Offene fachliche Prüfung |
|---|---|---|
| Lüftungsleitungen gegen tragenden Stahlbeton | Nr. 1 mit `intersectingFilter`, `intersectedFilter`, `checkOverlapping` und mehreren Toleranzparametern. Zwei konfigurierte Beispiele enthalten dieselbe Regelklasse | Filter für Leitung, Tragfunktion und Material. Richtung der Filter, Berührung gegenüber Überschneidung und Verhalten bei fehlenden Eigenschaften |
| Mindestdicke tragender Wände | Nr. 216, `cpDimensioningRequirements` als Tabelle, `rpFilterParameter` als Filter. Nr. 231 kann auf die eingelesene Eigenschaft und den numerischen Zielwert untersucht werden | Tabellenspalte und Vergleichsoperator. Geometrische Dicke gegenüber IFC-Eigenschaft. Nr. 216 `cpMinimumOpeningSize` ist ein eigener Flächenparameter |
| Stützenquerschnitt mindestens 25 × 25 cm | Nr. 215 mit Profilarten, Toleranz und Profiltabellen. Nr. 231 mit Operator, numerischem Ziel und Eigenschaftsreferenzen | Nr. 215 könnte erlaubte Profile mit Toleranz prüfen. Für zwei unabhängige Untergrenzen Nr. 231 nur bei verlässlichen Breiten- und Tiefeneigenschaften untersuchen. Rechteckige, runde und fehlende Querschnitte getrennt definieren |
| Materialangabe vorhanden | Nr. 230 mit getrennten Komponenten- und Wertefiltern. Nr. 203 mit Komponentenfilter und Tabelle erforderlicher Eigenschaftssätze | IFC-Materialzuordnung gegenüber benutzerdefinierter Materialeigenschaft. Fehlender gegenüber leerem Wert. Existenz eines Psets allein reicht fachlich nicht aus |
| Geschosszuordnung tragender Elemente | Nr. 176 mit `cpCheckModelHierarchy`, `directRelation` und Geschossparametern | Anforderung präzisieren. Mögliche Bedeutungen sind räumliche IFC-Zuordnung, Bezug zur geometrischen Höhenlage und bürospezifische Zuordnungsregeln |
| Öffnungen mit Mindestabstand zu Wandrändern | Nr. 218 mit `cpDistanceEnd`, `cpDistanceTop` und Profilwahl | Ob Anwendungen auf Wände und alle benötigten Ränder möglich sind, ist ungeklärt. Referenzfälle für Seiten, Ober- und Unterkante erforderlich |

## Offizielle Dokumentation und Projektvergleich

Das Help Center und die Developer-Platform-Dokumentation waren in der Cloud mit HTTP 403 beim Proxy-Verbindungsaufbau gesperrt. Die offiziellen API-Beispiele auf GitHub waren lesbar. Sie enthalten Vorlagen für Regeln, Ansichten und Informationsausgaben. Das Maven-Projekt für Regeln referenziert `smc-api.jar` und `smc-geometry.jar` aus einer installierten Solibri-Version. Ein unterstützter Weg zum Headless-Export oder zur Erzeugung von Standard-CSETs ist damit noch nicht belegt. Für den Abgleich der sechs Anforderungen werden die offiziellen Artikel oder ein freigegebener Zugriff auf `help.solibri.com` und `solibri.github.io` benötigt. [Help Center](https://help.solibri.com/) · [Developer Platform](https://solibri.github.io/Developer-Platform/) · [Offizielle Beispielprojekte](https://github.com/Solibri/api-examples)

| Projekt | Lizenz und Stand | Eignung |
|---|---|---|
| [python-javaobj](https://github.com/tcalmant/python-javaobj) | Apache-2.0, PyPI-Version 0.6.1 geprüft, Repository nicht archiviert | Gute Referenz für lesende Analyse, alle 55 Dateien bestanden mit v2. Der verwendete Zugriff auf die Handle-Tabelle ist intern. Vor Produktionsnutzung eine stabile Schnittstelle kapseln. Syntaktisch und fachlich verlustfreies Schreiben ist ungeprüft |
| [jdeserialize](https://github.com/unsynchronized/jdeserialize) | Laut README Public Domain, älterer Google-Code-Import | Unabhängiger Java-Leser zum Gegenprüfen von Klassen, Referenzen und Blockdaten, in dieser Analyse nicht ausgeführt. Als Produktionsabhängigkeit wegen Wartungsstand und zusätzlicher JVM nachrangig |
| [Solibri API Examples](https://github.com/Solibri/api-examples) | MIT für Beispiele, Abhängigkeiten separat. Offizielle versionsbezogene Git-Tags | Bevorzugte Quelle zur Prüfung eines unterstützten Integrationswegs. Die Rule API und ihre Laufzeitabhängigkeiten für die Zielversion mit Solibri klären |
| [IfcOpenShell und IfcTester](https://github.com/IfcOpenShell/IfcOpenShell) | Mehrere Lizenzen je Komponente, GitHub weist LGPL-3.0 und GPL-3.0 aus. Aktiver Entwicklungszweig v0.9.0 sichtbar | IFC-Testmodelle, Eigenschaftsinspektion und gegebenenfalls IDS-Kontrollfälle. Lizenz des konkret eingebundenen Pakets und Weitergabepflichten separat prüfen. Kein CSET-Writer identifiziert |
| [buildingSMART IDS](https://github.com/buildingSMART/IDS) | CC BY-ND 4.0 laut Lizenzdatei des Entwicklungszweigs | Offizielle Referenz für austauschbare Informationsanforderungen und Testfälle zu Nr. 244. Geometrische Überschneidungen bleiben Aufgabe der Solibri-Prüfung |

Die öffentliche GitHub-Repositorysuche nach `solibri cset` ergab keinen Treffer. Ergänzende Stichproben nach `solibri ruleset` und `solibri rule api` lieferten keinen belastbar identifizierten CSET-Editor. Die GitHub-Such-API war über den Proxy gesperrt. Das Suchergebnis begründet die Wahl eines kleinen eigenen Template-Adapters als Pilot, keine Aussage über sämtliche existierenden Projekte.

## Architekturvorschlag

1. **Regelkatalog als JSON mit Schema.** Stabile Co-Libri-Kennung, öffentliche Regelnummer und -bezeichnung, beobachtete Klassenkennung samt UID, Parameter-ID, Typ, fachliche Einheit, Wertebereich, Filter und Abhängigkeiten. Pro Feld Evidenz, Quelle und Zielversion hinterlegen. Status je Feld etwa `beobachtet`, `dokumentiert`, `in Solibri verifiziert` oder `unbekannt`. Beispielwerte und dokumentierte Standardwerte separat speichern.
2. **Lesender CSET-Adapter.** ZIP und Java-Objektstrom passiv verarbeiten. Originalarchiv, Typen, Objektpfade, Referenzen und undurchsichtige Abschnitte erhalten. Für die Analyse Python und einen gekapselten v2-Leser einsetzen. Formatvarianten und Größenbegrenzungen am Eingang prüfen. Keine JVM-Deserialisierung von importierten Klassen.
3. **Deterministischer Export.** Pro unterstützter Version eine freigegebene, zu ihrer Herkunft nachverfolgbare Vorlage und erlaubte Feldoperationen. Unveränderte Dateien bytegleich zurückgeben. Für Änderungen erst Struktur, Typen, Einheiten und geteilte Referenzen prüfen, dann schreiben, erneut parsen und ausschließlich die erwarteten semantischen Änderungen bestätigen. Gruppen und frei erzeugte Graphen erst nach eigenem Kompatibilitätsnachweis unterstützen.
4. **Anforderungsmodell und späterer Assistent.** Eine modellunabhängige Schnittstelle nimmt Regelkennung, Filter, Operator, normierten Wert und Einheit entgegen. Der Katalog entscheidet über Umsetzbarkeit, erforderliche Rückfragen und Exportfähigkeit. KI und Oberfläche erst nach Freigabe der Kernschritte integrieren.

## Risiken und nächste Entwicklungsschritte

| Risiko | Gewicht | Freigabekriterium |
|---|---|---|
| Solibri akzeptiert strukturell gültige Ausgaben, wertet sie aber anders aus | Hoch | Original, Solibri-Referenzexport und Co-Libri-Export auf demselben IFC-Modell vergleichen. Erwartete Treffer und Grenzfälle stimmen überein |
| Klassen- oder Formatänderungen zwischen Solibri-Builds | Hoch | Exakte Produktversion, Edition und Vorlagenherkunft erfassen. Erst nach eigenem Import- und Ergebnisnachweis eine weitere Version aufnehmen |
| Einheiten, Operatoren und Filterbedeutung unklar | Hoch | Jeweils Einzelfeld-Exporte vergleichen. Positive, negative und fehlende Werte sowie Grenzwerte mit IFC-Fällen prüfen |
| Regelgruppen, geteilte Referenzen und eingebettete Daten | Hoch | Zwei Regeln und verschachtelte Gruppen mit Bedingungen vergleichen. Referenz- und Gruppenzuordnung beim Reimport prüfen. Nr. 244 und Nr. 245 als spätere Sonderfälle behandeln |
| Lizenz und Vertraulichkeit | Hoch | Solibri-Vertrag und Rechte zur internen Nutzung, Analyse und Weitergabe von Vorlagen, Dokumentationsinhalten und JARs vor Verteilung klären. Musterdateien und proprietäre Binärdateien liegen außerhalb des Repositorys. IFC-Testdaten synthetisch oder freigegeben halten |

Nach fachlicher Freigabe zuerst dokumentierte Referenzpaare und die genaue Zielversion erfassen. Danach den lesenden Adapter gegen den ganzen Korpus prüfen und ein unverändertes Reexport-Paket lokal in Solibri importieren. Anschließend Nr. 1 mit genau einer kontrollierten Parameteränderung, danach mit zwei Komponentenfiltern testen. Für Nr. 216 im nächsten Schritt eine Abstandszeile für Öffnungen relativ zur Wandkante prüfen. Eine Mindestdicke anhand von Wänden unter, genau auf und über 200 mm erst mit einer fachlich belegten Regel testen. Den Katalog erst nach erfolgreichen Vergleichstests erweitern. Anschließend Regelgruppen mit kombinierten Filtern und Reihenfolge testen. Für jeden Pilot sind Import, sichtbare Regelparameter und tatsächliche Prüfergebnisse gemeinsame Abnahmekriterien.

## Benötigte Referenzen

- Solibri-Edition, exakter Build, Sprache, Anzeigeeinheiten und Exportweg. Wenn zwei Versionen im Büro eingesetzt werden, dieselbe einfache Regel in beiden Versionen speichern.
- Für Nr. 1 dieselbe Regel zweimal unverändert exportieren. Danach je einen Export mit einer einzigen Änderung liefern, etwa Überschneidung aus, Längentoleranz 5 → 12 mm, anschließend getrennte Änderungen für Leitungstyp und tragenden Stahlbeton. UI-Werte und erwartete Treffer mitliefern.
- Für Nr. 216 eine Standarddatei und Varianten mit genau einer geänderten Zeile der Dickenprüfung (200 und 250 mm) sowie einer separat geänderten Mindestöffnungsfläche. Für Nr. 230 die Materialprüfung einmal für fehlendes und einmal für leeres Material exportieren, sofern die Oberfläche diese Operatoren anbietet.
- Für Nr. 218 einen funktionierenden Testfall mit Angabe der unterstützten Bauteil- und Randtypen. Für Regelgruppen ein flaches Set und ein bis auf die zusätzliche Verschachtelung identisches Set.
- Offizielle Regelartikel oder freigegebener Zugriff auf die genannten Dokumentationsdomains. Für die Solibri-Abnahme genügen kleine anonymisierte IFC-Fälle mit Solltreffern sowie die jeweils manuell in Solibri exportierten CSETs.

Solibri stand für die Analyse in dieser Cloud nicht zur Verfügung. Die fachliche Freigabe, der vollständige Dokumentationsabgleich und die Softwareentwicklung stehen aus.
