# Co-Libri · CSET-Codeanalyse

## Ergebnis und Beleggrenzen

Für Co-Libri sind das Lesen vorhandener Regelsätze und ausgewählte Änderungen an geprüften Vorlagen technisch begründbar. Der experimentelle Writer von `javaobj-py3` 0.6.1 hat die inneren Java-Streams aller 55 Originale beim unveränderten Schreiben bytegleich rekonstruiert. Er hat außerdem beide bereits importierten numerischen Pilotänderungen offline exakt reproduziert. Für Filter, Tabellen und Regelbäume fehlt je ein kontrollierter Solibri-Referenzexport. Für frei zusammengestellte CSETs fehlt zusätzlich der Nachweis, welche Daten durch Solibri erzeugt oder bei Strukturänderungen angepasst werden müssen.

| Belegart | Aussagebereich |
|---|---|
| Herstellerbeleg | Die bereits untersuchten API-Artefakte belegen eigene Java-Regeln, Regelsatzereignisse und Ergebniszugriff in den dort genannten Versionen. [API-Analyse](solibri-api-codeanalyse-schritt-3.md) |
| Quellcodebefund | Drittsoftware zeigt ihren tatsächlichen Lese- und Schreibweg, einschließlich der verwendeten privaten Solibri-Klassen. |
| Dateibefund | Passive Offline-Analyse zeigt Bytegleichheit, Typen, Werte und Referenzen für konkrete Dateien. |
| Fachliche Zuordnung | Die UI-Bedeutung eines Feldes ist nur so belastbar wie ihr Beleg. Für unbekannte Felder bleiben Rohdaten und Vermutungen unterscheidbar. [Wissensabgleich](wissensbasis-abgleich.md) |
| Bestätigung in Solibri | Der Nutzer konnte die Pilotvarianten in **Solibri Office 26.4.0.99** öffnen. Screenshots bestätigen die unten genannten Anzeigen. |
| Fachlicher IFC-Nachweis | Offen für sämtliche Änderungen. Es wurden keine Prüfungen an IFC-Modellen durchgeführt. |

## GitHub und Herstellerzugang

Geprüft wurden zehn GitHub-Repository-Suchen und zwei Issue-Suchen, darunter `Solibri CSET`, `Solibri ruleset`, `".cset" "Solibri"`, `ConstraintModel`, `RuleSerializedState`, `ruleLogicClassName`, `GeneralInterferenceConstraint`, `WallValidation`, `Solibri ruleset export` und `Solibri Ruleset Manager API`. Sechs Web-Code-Suchen verlangten Anmeldung. Die direkte GitHub-API-Abfrage und Abfragen der Solibri-Help- und Developer-Domains scheiterten im Umgebungsproxy mit HTTP 403. Deshalb stützen sich Codeaussagen auf geklonte Treffer und vorhandene Primärquellen aus Schritt 3. Die Suche mit `Solibri ruleset` lieferte vier Repositories, `Solibri CSET` und die Suche nach der Dateiendung zusammen mit Solibri lieferten keinen Repository-Treffer. Die breitere Suche nach `ConstraintModel` ergab fünf fachfremde Repositories. Der untersuchte [pragmaticBIM-Issue #55](https://github.com/pragmaticBIM/pragmaticBIM-reference/issues/55) diskutiert Anforderungen.

| Fundstelle | Lizenz und Schnittstelle | Beobachtung |
|---|---|---|
| [EdvardGK/solibri-toolkit, 9966249](https://github.com/EdvardGK/solibri-toolkit/tree/9966249aa0b81df46506be55cf70c04555802f40) | Keine eindeutige Lizenz im geprüften Stand. Python-Leser und Java-Plugin mit lokalen Schnittstellen. README nennt Solibri 26.4.1. | CSET-Sichtung, Laden in laufendes Solibri, Lesen und ausgewählte Änderungen an Regelparametern im Projekt. Separater CSET-Export blieb unbelegt. |
| [Root-bv/Solibri-ruleset-BIM-basisILS, b821866](https://github.com/Root-bv/Solibri-ruleset-BIM-basisILS/tree/b8218668cf7c9d350daf6424e12839b6dce77186) | Keine eindeutige Lizenz im geprüften Stand. Dateien für Solibri. | CSET-Beispiel, Backup und Ressourcen für Rollen, Filter und Klassifikationen. Im geprüften Stand gab es keinen Parser oder Writer. |
| [Ed-Skiplum/solibri-toolkit](https://github.com/Ed-Skiplum/solibri-toolkit) und [Ed-Skiplum/solibri-bim-tools](https://github.com/Ed-Skiplum/solibri-bim-tools) | Die ausgecheckten Hauptbranches waren leer. | Keine auswertbare Implementierung in den geprüften Ständen. |

`solibri_loop/cset.py` aus dem Toolkit extrahiert einen Java-Stream aus dem Archiv und sucht nach Zeichenfolgen und Klassennamen. Der lokale Aufruf von `read_ruleset_info` ergab für die Co-Libri-Beispiele SOL-001 und SOL-216 sowie das Root-bv-Beispiel 6, 4 und 12 Klassennamen-Kandidaten. Die Suche nach Kennungen im Muster `SOL/…` blieb bei allen drei leer. Aus eingebetteten Windows-Pfaden wurden unter POSIX auch Namenskandidaten. Die Auswahl des größten serialisierten Mitglieds ist eine Heuristik. Für Regelidentität, Reihenfolge, Filter oder gemeinsame Referenzen braucht Co-Libri einen strukturellen Parser. [Toolkit-CSET-Leser](https://github.com/EdvardGK/solibri-toolkit/blob/9966249aa0b81df46506be55cf70c04555802f40/solibri_loop/cset.py)

## Werkzeuge und Offline-Versuche

Python 3.12.14 mit `javaobj-py3==0.6.1` (Apache-2.0, v3 als Alpha ausgewiesen, Python ab 3.12), OpenJDK 21.0.13 mit `jdeserialize` auf Commit `8ebab2d830a3778f02346155386fccd2f80abc5c` (Public Domain laut README) und Eclipse ECJ 3.38.0 wurden lokal verwendet. Die Leser erzeugen Repräsentationen der Java-Serialisierung ohne Instanziierung der im Stream genannten Solibri-Klassen. [javaobj 0.6.1](https://github.com/tcalmant/python-javaobj/tree/0.6.1) · [jdeserialize](https://github.com/unsynchronized/jdeserialize/tree/8ebab2d830a3778f02346155386fccd2f80abc5c)

| Eigenschaft | javaobj v2 / v3 | jdeserialize |
|---|---|---|
| Klassenhierarchie, UID, Handles und Aliase | In beiden Lesepfaden im Graphen verfügbar. v3 schreibt Referenzen anhand der Objektidentität einschließlich Rückverweisen in Zyklen. | Eigener Protokollleser mit Deskriptoren und Handle-Tabelle. Fehler bei gültigen Array-Werten und im Mehrregelset begrenzen die Aussage. |
| Arrays, Enums und Zusatzdaten | v3 schreibt Arrays, Enums, Klassen- und Objektannotationen mit Blockdaten. Die Bytegleichheit deckt die im Korpus vorkommenden Varianten ab. Für andere Formate wie Externalizable mit Protokollversion 1 gibt es Grenzen. | Code zur Analyse von Arrays, Enums und Annotationen. CLI-Blockdatenausgabe betrifft die ausgegebenen Top-Level-Blöcke und ist kein vollständiger Export der Objektannotationen. |
| Feldposition und eingehende Referenzen | Intern lässt sich am Lesecursor und an Referenz-Tokens messen. Die öffentliche Schnittstelle bietet dafür keine vollständige Quellkarte. Der Pilotabgleich nutzte einen instrumentierten v2-Pfad. | Instrumentierung wäre erforderlich. Handle-Dump und Klassenausgabe allein liefern keine verlässliche Feld-Positionstabelle. |
| Schreibfähigkeit | v2-Dump dient der Diagnose. v1 scheiterte beim Schreiben beider Piloten mit `RecursionError`. v3 rekonstruiert den Stream aus dem Graphen und vergibt Handles beim Durchlaufen. | Deskriptiver Dump und Extraktion einzelner Blockdaten. Kein vollständiger Stream-Writer im geprüften Code. |

Quellcode zu [v3-Parser und Handle-Verarbeitung](https://github.com/tcalmant/python-javaobj/blob/0.6.1/javaobj/v3/parser.py) · [v3-Writer ab Zeile 128](https://github.com/tcalmant/python-javaobj/blob/0.6.1/javaobj/v3/writer.py#L128) · [jdeserialize-Array-Behandlung](https://github.com/unsynchronized/jdeserialize/blob/8ebab2d830a3778f02346155386fccd2f80abc5c/jdeserialize/src/jdeserialize.java#L223-L231)

### Eingaben und Reproduktion

Verwendet wurden die 55 CSETs aus `Beispielregeln.zip` und die sechs Dateien im [Kompatibilitätspaket](../tests/compatibility/Co-Libri-CSET-Kompatibilitaet.zip). Die sechs CSET- und Stream-SHA-256-Werte stimmten mit dem Prüfprotokoll überein. ZIP-CRC wurde geprüft. Die innere Datei wurde per Python `zipfile` ausgelesen. Versuchsdateien, Bibliotheken und der gepatchte Vergleichsleser lagen unter `/tmp`. SHA-256 der Originalsammlung ist `f610c3bdb9f924de6d95adc1887c9a0f1d891df9e53d442f544a5695a726f121`, die des Kompatibilitätspakets `5ab9f498295b4d3e06843e9d4bf90a5b918c4b51934c5304888be34de4de2e4e`.

```bash
python -m pip install --target /tmp/co-java 'javaobj-py3==0.6.1'
PYTHONPATH=/tmp/co-java python /tmp/co-cset-exp/probe.py
java -jar /tmp/co-cset-jdk/ecj.jar -proc:none -source 8 -target 8 -d /tmp/co-cset-jdk/classes /tmp/co-jdes/jdeserialize/src/*.java
java -cp /tmp/co-cset-jdk/classes org.unsynchronized.jdeserialize -noclasses -noinstances -blockdata /tmp/co-cset-exp/244.classes.raw -blockdatamanifest /tmp/co-cset-exp/244.classes.manifest /tmp/co-cset-exp/244.ser
```

Der Kern des unveränderten Roundtrips lässt sich unabhängig vom temporären Tracer wiederholen. Als Argument dient der Pfad zur Originalsammlung.

```bash
PYTHONPATH=/tmp/co-java python - /pfad/zu/Beispielregeln.zip <<'PYTHON'
import io
import sys
import zipfile
import javaobj.v2 as v2
import javaobj.v3 as v3

count = 0
with zipfile.ZipFile(sys.argv[1]) as corpus:
    for name in corpus.namelist():
        if not name.endswith(".cset"):
            continue
        with zipfile.ZipFile(io.BytesIO(corpus.read(name))) as archive:
            assert archive.testzip() is None, name
            members = [entry for entry in archive.infolist() if not entry.is_dir()]
            assert len(members) == 1, name
            original = archive.read(members[0])
        rewritten = v3.dumps(v3.loads(original))
        assert rewritten == original, name
        v2.loads(rewritten)
        count += 1
assert count == 55, count
print(count)
PYTHON
```

Der temporäre Python-Versuch hat für jeden Stream `v3.dumps(v3.loads(original))` ausgeführt, die Ausgabe mit v2 erneut gelesen und Bytegleichheit sowie die Menge der Klassenname/UID-Paare einschließlich ihrer Häufigkeiten geprüft. Für die Piloten hat der instrumentierte v2-Leser zusätzlich Referenztokens und Double-Positionen erfasst. Der jdeserialize-Aufruf wurde je Fokusdatei wiederholt. Bei Fehlern gibt jdeserialize teilweise Exitcode 0 zurück. Ausschlaggebend waren der vollständige Parse und die Fehlerausgabe. `-blockdatamanifest` allein löste einen `NullPointerException` aus. ECJ wurde gegen die neben dem Maven-Artefakt veröffentlichte SHA-1 geprüft. [ECJ 3.38.0](https://repo.maven.apache.org/maven2/org/eclipse/jdt/ecj/3.38.0/)

| Fokusdatei und Auswahlgrund | Streambytes / Handles | javaobj v3 unverändert | jdeserialize Original / temporär korrigiert |
|---|---:|---|---|
| SOL-001, Pilot und gemeinsam referenzierte Booleans | 59.969 / 2.117 | Bytegleich | Array-`TC_NULL` / gelesen |
| SOL-216, Pilot und Tabellenstruktur | 12.060 / 302 | Bytegleich | Array-`TC_NULL` / gelesen |
| SOL-244, IDS-Regel mit `RuleSerializedState` | 25.835 / 124 | Bytegleich | gelesen / gelesen |
| SOL-245, Clash Detection Matrix mit großem Zustand | 689.188 / 126 | Bytegleich | gelesen / gelesen |
| Modelphase Design (Gestaltungsplanung), konfiguriertes Mehrregelset | 130.716 / 5.315 | Bytegleich | Array-`TC_NULL` / fehlender Handle `0x7e068c` |

Im unveränderten v3-Test war das Ergebnis **55/55 bytegleich** und **55/55 erneut mit v2 lesbar**. Für jdeserialize wurden in einer temporären Kopie `TC_NULL` und `TC_REFERENCE` als Array-Feldwerte zugelassen. Damit las es auch die beiden modifizierten Piloten. Das Mehrregelset blieb ein Fehlerfall. Die Korrektur eignet sich für die Gegenprobe im Versuch. Sie liefert keine Grundlage für Produktionsbetrieb.

## Struktur und Schreiboperationen

`ConstraintModel` ist der beobachtete Wurzeltyp. Der Modellgraph kann weitere Objekte dieses Typs enthalten. Im Mehrregelset wurden elf `ConstraintModel`-Objekte, sieben `RuleSerializedState`, 414 `FilterParameter`- und zehn `TableParameter`-Objekte gezählt. Diese Zahlen sind Graphzählungen. Eine Zuordnung zu sichtbaren Gruppen, Regeln und Tabellen erfordert konkrete Pfade. `ruleLogicClassName` identifiziert bei SOL-244 `com.solibri.smc.rule.idsrule.IdsRule` und bei SOL-245 `com.solibri.smc.rule.clashdetectionmatrix.ClashDetectionMatrixRule`. Der Zustand enthält formatspezifische Daten. Der Name allein legt weder Feldsemantik noch ein Format zum Neuaufbau fest. Die fachliche Regelnummer und Hinweise zur Vorlage stammen aus der Zuordnung im Inventar und in der Wissensbasis. Die konkrete Regelinstanz steckt in ihrem Platz im Modell- und Parametergraphen. Identische Anzeigenamen und wiederholte `nameID`-Werte kommen als Verwechslungsrisiko hinzu. [Inventar](cset-inventar.tsv) · [Regelabgleich](regelabgleich.tsv)

| Pilot | Rohwert und aufgelöster Pfad | Handles für Regel, Parameter und Wert | Byteunterschiede im inneren Stream, nullbasiert | Bestätigte Anzeige |
|---|---|---|---|---|
| SOL-001, „Gebäudetechnik und Türen und Fenster“ | `GeneralInterferenceConstraint.cpMinDirection`, `nameID=minDirection`, Double `2.0 → 12.0` | `0x7e0038`, `0x7e004f`, `0x7e0052` | Double beginnt bei 4148. Nur Byte 4149 änderte sich. | Horizontal 2 → 12 mm, vertikal weiterhin 2 mm. |
| SOL-216, „Überprüfung von Wandöffnungen“ | `WallValidation.cpMinimumOpeningSize`, `nameID=cpMinimumOpeningSize`, Double `0.01 → 0.03125` | `0x7e0037`, `0x7e00c5`, `0x7e00c7` | Double beginnt bei 6069. Bytes 6070–6076 änderten sich. | „Öffnungen ignorieren, die kleiner sind als“ 0,01 → 0,03 m². Die vom Prüfkern verwendete Genauigkeit ist offen. |

Pro Pilot war der innere Stream der Variante `02-Neuverpackt` bytegleich zum Original. Die ZIP-Hülle änderte sich, unter anderem Flags `0x0808 → 0`, Data Descriptor und ZIP-Attribute. Beim modifizierten Stream blieben Handles und Referenztokens unverändert. Für die beiden bearbeiteten Double-Objekte gab es keine zusätzlichen `TC_REFERENCE`-Tokens. Die v3-Änderung im geparsten Feldgraphen mit anschließendem `dumps` ergab jeweils exakt den inneren Stream der vorhandenen Variante `03-Modifiziert`. Diese Reproduktion lief offline. Die Importbestätigung bezieht sich auf die bestehenden Pilotdateien in Office 26.4.0.99.

### Gemeinsam referenzierter Wert

In SOL-001 hängt das Boolean-Objekt `0x7e0048` an **42** Parametern. Sieben Instanzen verwenden es jeweils in `checkDuplicate`, `checkInside`, `checkOverlapping`, `ignoreIntersectionsInSystem`, `spUseDimensionsToDefineSeverity` und `spDuplicateIntersectionsAreMajor`. Das Objekt wird einmal serialisiert und anschließend 41-mal referenziert. Eine direkte Änderung seines primitiven Feldes würde alle 42 Verwendungen betreffen.

Im Offline-Versuch wurde ein eigenes Boolean-Objekt mit derselben Klassenbeschreibung und kopierten Feld- und Annotationszuordnungen angelegt. Nur der erste `checkDuplicate`-Parameter (ursprünglich `0x7e0045`) erhielt die neue Referenz. Der v2-Vergleich nach v3-Ausgabe zeigte genau eine abweichende skalare Einstellung unter 203 Parametern. Der Stream wuchs von 59.969 auf 59.971 Bytes, die Zahl der Handles von 2.117 auf 2.118. Ein einfacher flacher Python-Kopieraufruf auf dem Wrapper hatte zuvor einen `RecursionError` ausgelöst. Die Handle-Belegung kann sich durch die neue Instanz ab ihrer Einfügeposition verschieben. Ein allgemeiner Editor muss die eingehenden Kanten einschließlich Arrayelementen und Annotationen prüfen, auf Zielobjekte nach dem erneuten Parsen abbilden und die Alias-Gruppen außerhalb der freigegebenen Änderung erhalten. Solibri hat diese experimentelle Variante bisher nicht geprüft.

### Filter, Tabellen und Unterregeln

- **Filterzeile.** Die Screenshots von SOL-001 zeigen für „Komponente 1“ Zeilen mit Status, Komponente, Eigenschaft, Funktion und Wert. `FilterParameter`-Objekte sind vorhanden. Für ein sicheres Schreiben fehlen die Zuordnung genau einer UI-Zelle, der Typ der gespeicherten Auswahl und die vollständigen Referenzen darauf. Bei Klassifikationswerten sind zusätzlich Ressourcenabhängigkeiten relevant.
- **Tabellenzeile.** SOL-216 enthält zwei `TableParameter`, acht `TableCellRequirementArray` und einen `FilterParameter`. Die UI und Wissensbasis beschreiben Start, Ende, Richtung und Abstand. Ein konkretes Rohfeld für die zu ändernde Abstandszelle, seine Einheit sowie der Einfluss zusammengesetzter Werte bleiben offen. Der Pilot `cpMinimumOpeningSize` ist ein separates Feld außerhalb der Tabelle.
- **Unterregel oder Gruppe.** Verschachtelte Modelle, konfigurierte Standardregeln und `RuleSerializedState` sind im Korpus vorhanden. Die Zuordnung von Eltern-/Kindbeziehungen, Reihenfolge und Ausführungsbedingungen muss durch Differenzexporte belegt werden. Eine Regel zu verschieben testet vorhandene Instanzidentität. Kopieren und Neuanlegen erfordern eigene Belege für Instanzidentität, Initialwerte und mögliche abhängige Zustände.

Für jede Änderung sollte Co-Libri den Zielbuild, SHA-256 der Basis-CSET, vollständigen Regelpfad mit eindeutiger Position, Regelklasse und gegebenenfalls Logikklasse, Klassen-UID, Parametertyp, Rohaltwert und eingehende Referenzen prüfen. Stream-Handles und Bytepositionen sind dateilokal. Für die Ausgabe braucht es einen erneuten Parse, den Vergleich erwarteter Feld- und Referenzänderungen, ZIP-Integritätsprüfung und für neue Operationen eine Bestätigung in Solibri. Bis zum Doppel-Export sind automatische Änderungen an UUIDs, Versionsfeldern, ZIP-Zeitstempeln, Sortierung und Handle-Reihenfolge offene Prüfpunkte. Ein Byteunterschied lässt sich erst nach seiner Zuordnung als bloße Verpackungsänderung behandeln.

## Öffentlicher Solibri-Schreibweg

| Schritt | Beleg und Grenze |
|---|---|
| CSET öffnen | `OpenRuleSetAction.openModel` aus dem Toolkit hängt ein vorhandenes CSET im laufenden Solibri an. Der Aufruf nutzt einen internen Typ. Der manuelle Import ist im Zielbuild bestätigt. [Toolkit ab Zeile 2466](https://github.com/EdvardGK/solibri-toolkit/blob/9966249aa0b81df46506be55cf70c04555802f40/plugin/java/src/main/java/no/skiplum/solibri/superuser/SuperuserServer.java#L2466-L2509) |
| Standardregel auswählen und lesen | Der Drittanbieter sucht nach Anzeigenamen und ruft `RuleParameters.of(rule).asList()` sowie `getId`, `getValue` und `getPropertyType` auf. Eine stabile und vom Hersteller unterstützte Adressierung einer beliebigen Standardregelinstanz in 26.4.0.99 ist offen. [Toolkit ab Zeile 1127](https://github.com/EdvardGK/solibri-toolkit/blob/9966249aa0b81df46506be55cf70c04555802f40/plugin/java/src/main/java/no/skiplum/solibri/superuser/SuperuserServer.java#L1127-L1160) |
| Eine Einstellung ändern | Toolkit-Code setzt typisierte Werte für Boolean, Integer, Double, String, Enum und Klassifikation im laufenden Projekt. Filter- und Tabellenoperationen sind über diese Schnittstelle unbelegt. Die vorliegende Analyse hat das Plugin nicht in Solibri ausgeführt. [Toolkit ab Zeile 1199](https://github.com/EdvardGK/solibri-toolkit/blob/9966249aa0b81df46506be55cf70c04555802f40/plugin/java/src/main/java/no/skiplum/solibri/superuser/SuperuserServer.java#L1199-L1345) |
| Standardregeln und Hierarchie zusammenstellen | Der JSON-Import des Toolkits arbeitet mit internen `RulesImporter`, `RSMBasedRuleProvider` und `CheckingPlugin.addModel` im offenen Projekt. Ein öffentlicher Weg zum Kopieren oder Initialisieren einer Standardregel samt Gruppen und Unterregelbedingungen ist offen. [Toolkit ab Zeile 2346](https://github.com/EdvardGK/solibri-toolkit/blob/9966249aa0b81df46506be55cf70c04555802f40/plugin/java/src/main/java/no/skiplum/solibri/superuser/SuperuserServer.java#L2346-L2428) |
| Eigenständig importierbare CSET speichern | Im Toolkit wurde kein natives CSET-Schreiben gefunden. Die offiziellen API-Beispiele aus Schritt 3 und die dort untersuchten Autorun-/Superrun-Wege belegen keinen solchen Export. Das Ausführen vorhandener Regelsätze und der Export von Prüfergebnissen betreffen andere Schritte. [API-Analyse und Primärquellen](solibri-api-codeanalyse-schritt-3.md) |

Der Toolkit-Code setzt ein Java-Plugin in laufendem Solibri voraus und nennt 26.4.1. Die benötigte Edition und Lizenzfreigabe für diese konkreten Aufrufe sind aus dem Drittcode nicht belegt. Der lokale Nutzertest betraf Office mit Subscription in Build 26.4.0.99. API-Verfügbarkeit, Herstellerunterstützung und Lizenzvoraussetzungen für Standardregeländerungen bleiben für diesen Build offen.

**Kleinste Herstelleranfrage:** Gibt es in Solibri Office 26.4.0.99 eine öffentlich dokumentierte Java-Schnittstelle oder einen unterstützten Befehl, der eine vorhandene CSET öffnet und eine bestimmte Instanz einer eingebauten Standardregel adressiert? Können wir an dieser Instanz beispielsweise den Double-Wert der horizontalen Überschneidungstoleranz von SOL-001 lesen, setzen und das Ergebnis separat als in einer frischen Sitzung importierbare CSET speichern? Bitte nennen Sie die für diese Kette geltenden API-Typen und Methoden, benötigte Edition, Lizenz, Laufzeit sowie den ersten gegebenenfalls nicht öffentlichen Schritt. Als kleinster Test genügt eine CSET mit einer eindeutig benannten SOL-001-Instanz und die Wiederanzeige des neuen Werts nach separatem Import.

## Fünf lokale Referenzexporte in Solibri Office 26.4.0.99

Im Ruleset Manager einen Ausgangsregelsatz mit den Pilotinstanzen „Gebäudetechnik und Türen und Fenster“ und „Überprüfung von Wandöffnungen“ vorbereiten. Zwei eindeutig benannte Gruppen `A` und `B` anlegen und eine vorhandene, eindeutig benannte Standard-Unterregel in `A` platzieren. Die voreingestellte Position und sichtbare Ausführungsbedingung der Unterregel dokumentieren. Alle drei Varianten jeweils in einer frischen Kopie derselben Basis erstellen. Solibri-Build, Anzeigeeinheiten und beteiligte Ressourcen einmal erfassen. Jede exportierte Datei separat öffnen und die betreffende Anzeige oder den Baum kontrollieren.

| Vergleich | Bedienhandlung und erwarteter Unterschied | Benötigte Screenshots | Technische Frage |
|---|---|---|---|
| `00-Basis-A.cset` und `00-Basis-B.cset` | Denselben in-memory Ausgangsregelsatz ohne absichtliche Änderung zweimal separat speichern. Zwischen den Exporten keine Parameter, Ressourcen oder Baumpositionen bearbeiten. | Vollständiger Regelbaum, beide benannten Instanzen, Build-Dialog einmal. | Welche ZIP-Metadaten, Streamfelder und Referenzen sind bei Wiederholung stabil? Welche Unterschiede erzeugt Solibri selbst? |
| `00-Basis-A.cset` und `01-SOL001-Filter.cset` | In „Komponente 1“ nur die Zeile „Einschließen · Tür · Disziplin · Einer von · [Architektur]“ bearbeiten. Nur in der Spalte „Wert“ eine einzelne alternative auswählbare Disziplin setzen, etwa `[Tragwerk]`, sofern im Build so verfügbar. Andernfalls genau einen anderen angebotenen Wert verwenden und protokollieren. Fensterzeile, Operator und Status unverändert lassen. | Ganze Tabelle vorher und nachher, mit der geänderten Zeile und dem sichtbaren Literal. | Welche Knoten und Referenzen repräsentieren diesen Filterwert? Ändert sich eine Ressourcenzuordnung? |
| `00-Basis-A.cset` und `02-SOL216-Abstand.cset` | In „Dimensionsanforderungen von Wänden“ die vorhandene Zeile „Leere Öffnung“ → „Wand, oben/Wand, unten/Wand, Seite“ verwenden. Vorher Richtung, Abstand, Einheit und gegebenenfalls den Vergleichsoperator ablesen. Nur die Abstandszahl um einen zulässigen darstellbaren Wert erhöhen, etwa um 50 mm bei Anzeige in Millimetern. Start, Ende und Richtung beibehalten. Die exakten Alt-/Neuwerte aufschreiben. | Vollständige Tabellenzeile vorher und nachher einschließlich Abstand, daneben die unveränderte Mindestöffnungsfläche. | Wo werden Zahl, Einheit und eventuell zusammengesetzte Anforderungen gespeichert? Welche Alias- oder Nachbarzellen bleiben stabil? |
| `00-Basis-A.cset` und `03-Unterregel-Verschoben.cset` | Genau die vorhandene benannte Unterregel aus `A` nach `B` verschieben. Danach fehlt sie in `A` und erscheint einmal in `B`. Reihenfolge der übrigen Regeln und sichtbare Bedingungen beibehalten. Falls Solibri automatisch Bedingungen anpasst, dies erfassen. Falls Verschieben im Build unmöglich ist, diesen Vergleich offen lassen. | Gesamter aufgeklappter Baum vorher und nachher und sichtbare Bedingung der Unterregel. | Ändert sich nur die Zugehörigkeit oder auch Regelidentität, Reihenfolge, Zustand und Ausführungsbedingung? |

Der bisherige SOL-216-Screenshot meldet eine nicht geladene Klassifikation in einem separaten Komponentenfilter. Falls sie das Bearbeiten oder Speichern blockiert, die passende Originalklassifikation vor dem ersten Basisexport laden und in allen Varianten beibehalten. Die vorgeschlagene SOL-001-Disziplin muss im Filtereditor verfügbar sein. Für diese Serie ist kein IFC-Modell erforderlich. Gewertet werden nach dem Import die UI und der Regelbaum. Ein fachliches Prüfergebnis bleibt offen.

## Fähigkeitsmatrix und Entwicklungsgrenze

| Fähigkeit | Stand für Dateien und Build | Kandidat | Zu erhaltende Daten und Prüfung | Kleinster weiterer Nachweis |
|---|---|---|---|---|
| Lesen | Offline lesbar für 55 Originale. Unveränderte Streams aller 55 bytegleich reproduziert. | javaobj v2 als Lesebasis, v3 als zusätzlicher Kandidat | Archivmitglieder, Klassen/UIDs, Handles, Aliasgruppen, Reihenfolge und undekodierte Blöcke per Integritäts- und Graphprüfung erfassen. | Weitere Originale mit dokumentierter Solibri-Version und abweichenden Deskriptoren. |
| Erklären | Pilotfelder durch Screenshots aus Office 26.4.0.99 beschriftet. Weitere Zuordnungen je nach Inventar und Fachquelle. | Passiver Graph plus bestehender Wissens- und Regelabgleich | Je Aussage Regelpfad, Version, Rohwert, Einheit, Quellenbeleg und Vertrauensgrad erhalten. | Kontrollierter UI-Export je neu zu erklärendem Feldtyp. |
| Diagnostizieren | Offline für Archive, Streamstruktur und SOL-001-Referenzkonflikte belegt. Fachliche Fehlerdiagnose offen. | Instrumentierter javaobj-Reader | ZIP-CRC, vollständiger Graph, erwartete Typen und Eingangsreferenzen prüfen. | Soll-/Fehlerpaar aus Solibri für eine konkret benannte Diagnose, später IFC-Beleg für fachliche Diagnosen. |
| Einzelwert ändern | Zwei Piloten in 26.4.0.99 sichtbar bestätigt. Alias-Abspaltung an SOL-001 offline experimentell. | Gezielte Byteänderung für isolierte Werte, v3 für experimentelle Objektgraphänderungen | Altwert, Typ, Umfang, Referenzen, übrige Feldwerte und ZIP-Metadaten vergleichen. | Solibri-Import des Alias-Testfalls für gemeinsame Objekte. Geregelte Versionserweiterung durch passende Referenzen. |
| Filter ändern | Filterstruktur in Originalen beobachtet, Schreiben offen. | v3 nach Feldzuordnung oder nachgewiesene öffentliche Solibri-Schnittstelle | Operator, Auswahltyp, Ressourcenkennung, Verknüpfungen, Reihenfolge und unberührte Zeilen prüfen. | `01-SOL001-Filter.cset` plus UI-Abgleich. |
| Tabelle ändern | SOL-216-Tabellen strukturell beobachtet, Zellsemantik und Schreiben offen. | v3 nach Zuordnung oder nachgewiesene öffentliche Solibri-Schnittstelle | Zeilenreihenfolge, Spaltentypen, Mengen und Einheiten, Vergleichsoperatoren und Aliase prüfen. | `02-SOL216-Abstand.cset` plus UI-Abgleich. |
| Unterregel bearbeiten | Verschachtelte Objekte im Mehrregelset beobachtet. Verschieben, Bedingungen und Kopieren offen. | v3 als Offline-Probe oder nachgewiesene öffentliche Solibri-Schnittstelle | Elternbeziehung, Instanzidentität, Zustand, Ausführungsbedingung und Reihenfolge nach erneutem Import prüfen. | `03-Unterregel-Verschoben.cset` plus Baum-/Bedingungsabgleich. Kopieren und Hinzufügen brauchen eigene Vergleiche. |
| Regelsatz neu zusammenstellen | Konfigurierte Beispiele vorhanden. Allgemeines Zusammenstellen und öffentlicher CSET-Export unbelegt. | Öffentlicher Solibri-Schreibweg nach Herstellernachweis. Vorlagenänderungen als begrenzter Offline-Pfad. | Gültige Instanzzuordnung, vollständigen Regelzustand, Ressourcen und Semantik der Baumbeziehungen beim eigenständigen Reimport prüfen. | Minimales neues Set mit zwei Standardregeln aus separaten Vorlagen samt erzeugter CSET, anschließend Reimport in frischem Solibri-Projekt. |

Nach gesonderter Freigabe ist der kleinste sinnvolle Entwicklungsumfang ein lesender CSET-Inspektor mit Regelbaum, belegten Feldzuordnungen und Referenzdiagnose. Als begrenzter nächster Schreibschritt kommen separate Kopien exakt geprüfter Vorlagen für die zwei isolierten Double-Felder infrage. Änderungen an gemeinsam referenzierten Werten, Filtern, Tabellen und Baumstrukturen benötigen ihre jeweiligen Referenztests. Ein allgemeiner CSET-Writer ist weiterhin eine Forschungsaufgabe. Der vorliegende Auftrag endet mit der Analyse. Originale und bestehendes Testpaket wurden unverändert belassen.
