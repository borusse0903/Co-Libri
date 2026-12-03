# Co-Libri – Solibri-Regelwissensbasis
Stand: 25.11.2026. Sprache: Deutsch. Status: Teilbestand, keine vollständige Parameterreferenz.

## Verwendung durch Codex
Die folgenden Einträge sind ein Rechercheindex und fachliche Startbasis. Gleiche die Nummern mit dem vorhandenen CSET-Inventar ab. Report-Template-Keys sind keine nachgewiesenen Java-Serialisierungsfelder. Datentypen, Einheiten, Standardwerte und Schreibbarkeit müssen durch kontrollierte CSET-Differenztests und Solibri-Import bestätigt werden. Unbekannte Werte niemals erfinden. Originalvorlagen unverändert halten. Dokumentationsversion und Solibri-Build erfassen.

## Offizielle Quellen
- Regelindex Seite 1: https://help.solibri.com/hc/en-us/sections/1500000754682-Rule-Templates
- Seite 2: https://help.solibri.com/hc/en-us/sections/1500000754682-Rule-Templates?page=2
- Seite 3: https://help.solibri.com/hc/en-us/sections/1500000754682-Rule-Templates?page=3
- Report-Parameterreferenz (16 Seiten, ab v24.5.0): https://help.solibri.com/hc/en-us/article_attachments/23769153707799
- Die PDF dokumentiert Platzhalter für Ergebnisberichte, nicht das CSET-Dateiformat.

## SOL-001 – General Intersection Rule
Quelle: https://help.solibri.com/hc/en-us/articles/1500004738042-01-General-Intersection-Rule
Status: Einzelartikel geprüft; CSET-Zuordnung offen.

Zwei unabhängig konfigurierbare Bauteilfilter definieren die Kollisionspartner. Geometrische Schnittmengen werden nach Duplikaten, Einschluss und Überschneidung unterschieden. Horizontale und vertikale Grenzwerte beziehen sich auf die größte jeweilige Ausdehnung der Schnittmenge. Optional wird deren Volumen berücksichtigt; bei nicht geschlossenen Körpern ist diese Berechnung unzuverlässig. Gleiches System bzw. gleiche Ebene im selben Modell können ausgenommen werden. Zusätzliche Ausnahmen betreffen Durchdringungen von Wänden und Decken durch Leitungen sowie bestimmte Einbausituationen von Leuchten und Luftauslässen. Schweregrade können separat angepasst werden. Bei Unterregeln mit zwei Filtern wirkt eine Übergabe bestandener oder fehlgeschlagener Elemente nur auf den ersten Filter; der zweite benötigt eine eigenständige Einschränkung. Standardkonfiguration vor Verwendung anpassen.

Co-Libri-Testvorschlag (eigene Ableitung): Lüftung gegen tragende Wände, Decken, Stützen und Träger; jeweils eindeutig kollidierende, nicht kollidierende und knapp unterhalb der Toleranz liegende Testkörper. Ausnahmen explizit bestätigen lassen.

## SOL-216 – Wall Validation
Quelle: https://help.solibri.com/hc/en-us/articles/1500004610741-216-Wall-Validation
Status: Einzelartikel geprüft; CSET-Zuordnung offen.

Prüft Wandgeometrie, Abmessungsbeziehungen und gegebenenfalls Extrusionsrichtung. Die aktuelle Bauteilauswahl arbeitet mit Filtertabellen; beispielsweise kann nach Wandfläche selektiert werden. Eine Anforderungszeile kombiniert Ausgangsobjekt (Fenster, Tür, Öffnung), Zielobjekt (zusätzlich obere, untere oder seitliche Wandkante), Messrichtung (horizontal, vertikal oder frei) und Abstandskriterium (Minimum, Maximum, Festwert oder Überlappungsgrenze mit Toleranz). Mehrere feste Abstände benötigen mehrere Zeilen. Die Ergebnisbeschreibung des Artikels enthält offensichtlich themenfremde Angaben zu Profilen und Freiflächen; diese nicht als Regelspezifikation übernehmen.

Co-Libri-Testvorschlag (eigene Ableitung): Flächenfilteränderung separat von tatsächlicher Abstandsanforderung prüfen. Testfälle mit Öffnungen beidseits der Mindestabstandsgrenze erzeugen.

## Regelindex
Die folgenden Nummern und Kurzthemen stammen aus den drei Indexseiten; außer 001 und 216 wurden die Einzelartikel nicht vollständig ausgewertet. Kurzthemen sind Orientierung, keine validierten Regelspezifikationen.

| ID | Kurzthema |
|---|---|
|001|Kollisionen|
|009|Zulässige Eigenschaftswerte|
|011|Bauteilbestand|
|017|Zulässige Layer|
|019|Fensterfläche von Räumen|
|021|Eindeutige Kennungen|
|023|Bauteilkontakt|
|025|Verbindung mit Räumen|
|036|Raumanforderungen|
|037|Geschossweise Raumfläche|
|038|Geschossweise Raumanzahl|
|111|Geschoss- und Bruttoflächen|
|132|Raumfläche|
|161|Raumabstände|
|162|Raumgruppenzuordnung|
|171|Konsistente Eigenschaften|
|172|Brandschutz-Bauteiltypen|
|175|Raumgruppeninhalt|
|176|Modellstruktur|
|179|Fluchtwege|
|190|Brandabschnittsfläche|
|191|Brandabschnittszuordnung|
|202|Raumvalidierung|
|203|Erforderliche Property Sets|
|206|Modellvergleich|
|207|Barrierefreie Rampen|
|208|Barrierefreie Türen|
|209|Freie Bodenfläche|
|210|Barrierefreie Treppen|
|211|Barrierefreie Fenster|
|212|Gebäudehülle|
|213|Regallänge|
|215|Zulässige Profile|
|216|Wandvalidierung|
|218|Öffnungsvalidierung|
|220|Deckenabstand|
|221|Wandabstand|
|222|Bauteilabstand|
|223|Tragwerk innerhalb Architektur|
|224|Füllung architektonischer Bauteile|
|225|Bauteilanzahl je Raum|
|226|Freifläche vor Bauteilen|
|228|Fortlaufende Geschossnamen|
|230|Eigenschaftsanforderungen mit Filtern|
|231|Eigenschaftswertvergleich|
|232|Manuelle Prüfung|
|233|Zulässige Trägerüberschneidungen|
|234|Bauteil innerhalb Bauteil|
|235|Relative Anzahl|
|236|Absturzsicherung|
|237|Parkplätze|
|238|Barrierefreie Wege|
|240|Effektiver Abdeckungsbereich|
|241|Raumverbindungen|
|242|Gebäudehüllenprüfung|
|243|Anordnung von Fluchttüren|
|244|IDS-Validierung|
|245|Kollisionsmatrix|
|246|Barrierefreie Räume|
|247|Lokale barrierefreie Erschließung|
|248|Barrierefreie Flächen um Objekte|
|250|Bauteilsichtbarkeit|
|252|Konformität barrierefreier Wege|

## Nächster Arbeitsschritt
Ergänze pro Regel: offizielle Artikel-URL, dokumentierte Filterfelder, Optionen, Grenzwerte, Einheiten, Abhängigkeiten, Ergebnislogik, CSET-Feldpfade, Java-Typen, Referenzdatei, Teststatus. Trenne Dokumentationsbefunde von Annahmen und importvalidierten Erkenntnissen. Die Report-Referenz separat lokal bereitstellen, falls der Netzwerkzugriff blockiert ist. Für nicht ausgewertete Regeln keine automatische CSET-Erzeugung freigeben.
