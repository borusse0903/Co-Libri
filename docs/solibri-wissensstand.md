# Co-Libri · Wissensstand nach Integration des Solibri-Webwissens 0.1

**Stand 2. Dezember 2026.** Co-Libri hat jetzt zusätzlich zu den bisherigen Help-Center-Zusammenfassungen und Bedienanleitungen **62 deutschsprachige Webeinträge aus 15 ausgewählten Herstellerquellen**. Alle IDs, URLs, Themen und Erfassungsdaten sind erhalten. Die gelieferten Angaben sind paraphrasierte Herstellerinformationen vom Erfassungsstand. Die ursprüngliche Help-Center-Wissensbasis ist bytegleich mit der gelieferten Datei erhalten. [Wissensindex](solibri-wissensindex.json) · [Bestehende Regelwissensbasis](quellen/Co-Libri_Wissensbasis.md)

## Bestand und Abdeckung

| Bestand | Abdeckung und Nutzen |
|---|---|
| Herstellerwebsite | 43 Einträge zu Grundlagen, IDS-Workflows, Autorun/Superrun, Kollision, Datenvalidierung, Barrierefreiheit, Punktwolken, KI-Assistent, Integrationen, Produktstufen, WebChecker und Legacy Office. |
| Release Notes | 19 Einträge aus drei Quellen. Die Zuordnung nach Produkt, Version oder Release-Monat steht unten. |
| Help Center und Regelinventar | 63 Regelindexeinträge, davon 52 mit nummeriertem CSET. Zwei Einzelartikel sind zusammengefasst. 55 CSETs einschließlich drei konfigurierter Sets sind strukturell analysiert. Die Webquelle ergänzt Fach- und Produktkontext. Die Zahl verifizierter CSET-Parameterzuordnungen erhöht sich durch die Webquelle nicht. |
| Bedienwissen | 12 lokale Anleitungen einschließlich beobachteter Klickwege, Tutorials und historischer Beispiele. Build und Edition sind in den jeweiligen Einträgen dokumentiert, soweit belegt. |
| Technische Analysen | CSET-, API- und IDS-Befunde bleiben im Repository abrufbar. Die vorhandenen CSET-Importpiloten für SOL-001 und SOL-216 in Office 26.4.0.99 behalten ihren eigenen Belegumfang. |

[Abgleich des Help Centers mit dem CSET-Korpus](wissensbasis-abgleich.md) · [CSET-Codeanalyse und Pilotbefunde](cset-codeanalyse.md) · [Gelieferte Abdeckung](quellen/solibri-webwissen-0.1/coverage.json)

## Release-Zuordnung

| Quelle und Einträge | Zuordnung | Inhalt |
|---|---|---|
| S013, WEB-0044 bis WEB-0049 | Solibri IDS Editor, Juli 2026. Numerische Editorversion im Paket offen. | XSD-Muster und Validator, Spezifikationsbaum, Duplizieren, Teil-Export, Cloud-Speichern. |
| S014, WEB-0050 bis WEB-0055 | Solibri, September-Release 2026. Exakter Versionstag im Paket offen. | Superrun-Tokenangabe, Anzeige verwandter Komponenten und Änderungen an SOL-207/210, SOL-208, SOL-230 und SOL-248. |
| S015, WEB-0056 bis WEB-0062 | Solibri **26.9.1**. | Punktwolken und Lizenzverhalten bei SOL-300/301/302, Korrekturen bei SOL-235, 207/210, 248 und 234, IDS/SOL-244 und XML-Import, SharePoint und Issue-Beschreibungen. |

Die Release-Zuordnung bezieht sich auf die jeweils genannte Produktlinie. Die XSD-Version 1.0 gehört zur beschriebenen Regex-Technik. Sie identifiziert weder die Editorversion noch eine IDS-Schemaversion. Aus dem vorhandenen API-Beispiel-Tag 26.9.0 folgt keine gesicherte Zuordnung der September-Notiz. Der direkte Abruf dieser Herstellerseite wurde im Umgebungsproxy mit HTTP 403 abgewiesen. Die Zuordnung bleibt auf Basis des gelieferten Materials nachvollziehbar. [IDS Editor Juli](https://www.solibri.com/articles/solibri-ids-editor-release-notes-july-2026) · [September-Release](https://www.solibri.com/articles/solibri-release-notes-september-2026) · [26.9.1](https://www.solibri.com/articles/solibri-release-notes-26-9-1)

## Überschneidungen und mögliche Widersprüche

Die geprüften Webtexte enthalten keine exakt gleichen normalisierten Aussageblöcke. Der Wissensindex dokumentiert acht Gruppen mit semantischen Überschneidungen zu vorhandenen Quellen. Bei der späteren Suche hat der detaillierte Klickweg Vorrang für Bedienfragen, der passende Release-Beleg für Versionsfragen und der beobachtete Dateibefund für interne Strukturen. Die kürzeren Website-Einträge bleiben für Überblick, Produktkontext und Quellenverfolgung erhalten.

| Spannungsfeld | Einordnung |
|---|---|
| **Office/Anywhere und Starter bis Premium** | Die Tutorials beschreiben ältere Oberflächen und Editionen. WEB-0041 bis WEB-0043 beschreiben Office als Legacy-Angebot. WEB-0030 bis WEB-0034 betreffen die Angebotsstufen am Erfassungsdatum. Die Quellen belegen keine direkte Zuordnung von Anywhere zu Starter, keinen automatischen Lizenzwechsel und keine Aussage über den konkreten bestehenden Office-Vertrag. |
| **IDS-Editor und IDS-Prüfung** | WEB-0005 nennt Advanced, Premium und Enterprise für den Editor im Solibri Center. WEB-0032 nennt IDS bei Advanced und WEB-0033 erweiterte IDS-Verwaltung bei Premium. Das sind unterschiedliche Angaben zu Editorzugang, Produktumfang und Verwaltung. Die Systematik für einen konkreten Vertrag bleibt ohne Einzelproduktseiten offen. Eine Editorfunktion ist zudem kein Beleg für eine normative IDS-Eigenschaft. |
| **Autorun/Superrun und CSET** | WEB-0008 bis WEB-0011 beschreiben Workflow-Aktionen und Ausgaben allgemein. WEB-0050 nennt Premium und 300 Tokens je Lauf im September-Release. Der frühere API-Bericht beschreibt offene konkrete Befehle und Schreibwege für den Zielbuild. Die Herstellerbeschreibung ergänzt den Funktionsbereich. Ein öffentlich unterstützter Export eines geänderten Standardregelsatzes bleibt offen. |
| **WebChecker und lokale Prüfung** | WEB-0035 bis WEB-0040 gelten für den Cloud-Dienst. CSET-Unterstützung ist dort auf unterstützte Regelvorlagen begrenzt. PDF/BCF und der laut FAQ auf Premium beschränkte SMC-Download sind Browserdienst-Angaben. Desktop-BCF-Dialoge und lokale CSET-Ergebnisse gelten für den jeweils beobachteten Build und Ablauf. Lokale Verarbeitbarkeit des Wissens sagt nichts über Offline-Betrieb des WebCheckers aus. |
| **BCF- und Integrationslisten** | Historische Videos zeigen Bimsync und ältere BCF-Auswahlmenüs. S009 bildet eine selektive Anbieterübersicht zum Erfassungsdatum ab. Namenswechsel, vollständige Anbieterlisten und Lizenzfreigaben lassen sich aus den Quellenständen allein nicht ableiten. |
| **SOL-238 und SOL-248** | Beide betreffen verwandte Themen. Die Türschwenk-Demo bei SOL-238 und die September-Änderung für SOL-248 beziehen sich auf verschiedene Regelnummern. Sie werden bei der Zuordnung getrennt gehalten. |
| **Punktwolken, KI und Tokenangaben** | Punktwolkenfähigkeit und Premium-Beta des KI-Assistenten sind Herstellerangaben. Lizenzbedingungen, Beta-Status, Kontingente und Kosten je Lauf sind zeitabhängig. WEB-0034 beschreibt ein Kontingent, WEB-0036 und WEB-0050 beschreiben Nutzungswerte für unterschiedliche Dienste. |

Bei den geprüften Paaren ließ sich kein eindeutiger direkter Widerspruch für denselben Build, dieselbe Lizenz und dieselbe Funktion belegen. Die Tabelle hält auch Fälle fest, in denen eine scheinbar widersprüchliche Antwort durch fehlende Angaben zu Edition, Zeitpunkt oder Plattform entstehen kann. Die Werte einzelner Testkonfigurationen bleiben an ihre Testdatei gebunden.

## Lokale Verarbeitung und Konsistenzprüfung

- Die kanonische Webquelle ist [knowledge.jsonl](quellen/solibri-webwissen-0.1/knowledge.jsonl). [sources.json](quellen/solibri-webwissen-0.1/sources.json) enthält Quellen-IDs, URLs, Themen, geprüfte Zeilenbereiche und Status. [coverage.json](quellen/solibri-webwissen-0.1/coverage.json) bewahrt Abdeckung und Ausschlüsse des Lieferpakets. Alle drei Dateien wurden bytegleich übernommen.
- Die mitgelieferte SQLite-Datenbank bestand Integritäts- und Fremdschlüsselprüfung. Ihre Tabellen `knowledge`, `sources` und der FTS5-Bestand stimmen mit den gelieferten Textdaten überein. Das Repository verwendet die Textdaten als einzigen kanonischen Bestand. Für lokale Volltextsuche lässt sich der Index daraus erzeugen. Das spart eine dauerhaft synchron zu haltende zweite Kopie.
- Der [Wissensindex](solibri-wissensindex.json) führt das Webpaket, die vorhandene Help-Center-Zusammenfassung und alle 12 Anleitungen zusammen. Beim späteren Import entspricht eine Webzeile einem Eintrag. Lokales Markdown kann nach Überschriften aufgeteilt werden. Dabei Pfad, Überschrift, Quelltyp, Themen und vorhandene Build-Angaben übernehmen. Quellen-URLs als Zitate mitführen. Unbekannte Datums- oder Buildangaben bleiben offen. Die technischen Analysen sind im Index als ergänzender Kontext ausgewiesen.
- Geprüft wurden ZIP-CRC, eindeutige IDs, gültige Erfassungsdaten, Quellenzugehörigkeit, Übereinstimmung von URL und Thema sowie lokale Pfade und Querverweise der indexierten Dokumente. Sechs Suchproben fanden im lokal aus JSONL aufgebauten FTS5-Index den erwarteten Treffer. Dazu gehörten WebChecker/SMC, Superrun/Tokens, fehlende versus leere Eigenschaften, SOL-244/Vorfilterung, Office-Neukauf und BIMcollab. Ein kombinierter Probeindex aus Webeinträgen und Markdown-Abschnitten fand vier erwartete Treffer zu Klassifikation, horizontaler Überschneidungstoleranz, WebChecker und SOL-244. Die Suchtests liefen ohne Website-Zugriff. Sie belegen die Abrufbarkeit der Inhalte. Eine produktive RAG-Anbindung wurde noch nicht implementiert.

## Offene Wissenslücken

Die sieben offenen Bereiche aus dem Paket betreffen die Einzelproduktseiten für Starter, Essential, Advanced, Premium und Security+, die Legacy-Produkte Site, Anywhere und CheckPoint, Lebenszyklus- und Branchenunterseiten, Artikel- und Kundenstory-Archive, weitere Release Notes, die vollständige Integrations- und Funktionsmatrix sowie buildingSMART-Originalstandards als eigene Quellengruppe. Ausgenommen waren im Webpaket außerdem das Help Center, nicht ausgewertete Unterseiten und ältere Release Notes, Medien und externe Quellen. Nutzungsrechte sind im Lieferpaket als ungeprüft vermerkt. Die bestehende Wissensbasis deckt einige dieser Themen mit älteren Tutorials oder Standardanalysen ab. Eine vollständige aktuelle Herstellerabdeckung lässt sich daraus nicht ableiten. [Originale Abdeckungsdatei](quellen/solibri-webwissen-0.1/coverage.json)
