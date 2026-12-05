# Co-Libri 0.3.3

Co-Libri ist ein lokaler Solibri-Bedienassistent für Windows. Die Anwendung bietet einen Chat mit lokalem Verlauf und eine Suche in der mitgelieferten Solibri-Wissensbasis für fachliche Antworten. Ein Screenshot kann als PNG, JPEG oder WebP mit der Frage übergeben werden.


Im Chat lassen sich bis zu zwei IFC-Dateien als Modellkontext auswählen. Co-Libri liest sie lokal, zeigt die Dateinamen neben der Büroklammer und nutzt Modellinformationen für Antworten und IDS-Entwürfe. Der Auswahlpfeil öffnet die Aktionen für die jeweilige Datei.

Co-Libri bietet IDS-Dateien mit einfachen Attribut- und Property-Anforderungen sowie filterbare Excel-Übersichten als anklickbare Dateikarten an. Ein Klick öffnet den Dialog zum Speichern. Modellprüfungen führst du in Solibri aus.

## Erste Verwendung

Das portable Windows-x64-ZIP vollständig entpacken und im entpackten Ordner `Co-Libri.exe` öffnen. Bei der portablen Einzeldatei `Co-Libri-0.2.0-Windows-x64.exe` reicht ein Doppelklick. Die Ausgabe enthält die App und die Wissensbasis und ist unsigniert.

1. Co-Libri starten und **Einstellungen** öffnen.
2. Falls Ollama fehlt, **Ollama herunterladen** wählen und Ollama einmal installieren und starten. Co-Libri verbindet sich mit Ollama auf demselben Rechner.
3. **Status prüfen** und bei Qwen oder Gemma **Herunterladen** wählen. Die Modelle werden separat gespeichert und sind anschließend offline nutzbar. Die Größenangaben sind Schätzungen.
4. Das gewünschte Modell auswählen, die Einstellungen schließen und eine Frage stellen.

Für einen Vergleich pro Modell einen neuen Chat öffnen und jeweils dieselbe Frage und gegebenenfalls denselben Screenshot verwenden. Eine mögliche Testfrage ist „Ich habe SOL-001 geladen. Wo ändere ich nur die horizontale Überschneidungstoleranz auf 12 mm, und wie kontrolliere ich, dass die vertikale Toleranz bei 2 mm bleibt?“

Co-Libri sendet Fragen, Wissensauszüge und ausgewählte Screenshots an die lokale Ollama-Adresse `127.0.0.1:11434`. Der Chatverlauf speichert Nachrichtentext und Anhangsnamen lokal. Screenshotdaten werden während der Anfrage übergeben. Dateioperationen an CSET und IDS sind weiterhin Gegenstand separater Validierung.

## Entwicklung

Mit Node.js und npm `npm ci` ausführen und die App über `npm start` öffnen. `npm run dist:win` erstellt den Windows-x64-Installer im Ordner `dist`. `npm run dist:portable` erstellt die portable Windows-x64-Ausgabe. Die Wissensdateien aus `docs` werden für das Paket mitgeliefert. Die Modelle und Ollama werden separat installiert.
