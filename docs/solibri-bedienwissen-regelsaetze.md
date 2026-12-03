# Solibri · Regelsätze hinzufügen und Regelparameter finden

**Quelle und Geltungsbereich.** Nutzeraufnahme vom 2. Dezember 2026 (3:22) und zugehöriger markierter Importscreenshot. Die Beschriftungen sind deutsch. Build 26.4.0.99 stammt aus dem zuvor separat bereitgestellten Build-Screenshot der Testumgebung. Die Zeitmarken beziehen sich auf die Aufnahme. Projektnamen und lokale Pfade sind für die Anleitung entbehrlich.

## Wie lade ich einen CSET-Regelsatz zur Überprüfung?

1. Öffne in Solibri Office das Layout **Überprüfen**. Im leeren Bereich **Überprüfen** wird **Klicken, um Regelsätze hinzuzufügen…** angezeigt (Video ab 0:00, bei geöffnetem Modell).
2. Im Dialog **Wählen Sie die Regelsätze aus, die Sie verwenden möchten** kannst du unten links **Regelsätze hinzufügen…** wählen, um eigene Regelsätze bereitzustellen (Schritt 2 im Screenshot). Der Dateiauswahldialog ist in den Quellen nicht zu sehen.
3. Markiere links die gewünschten Regelsätze. Im Beispiel sind **#1 Allgemeine Überschneidungsregel** und **#216 Wandüberprüfung** markiert (Schritt 3). Bestätige mit **OK** (Schritt 4).
4. Kontrolliere, dass die Regelsätze im Baum **Überprüfen** erscheinen. Darunter sind die konkreten Regeln sichtbar, sobald der jeweilige Eintrag aufgeklappt ist (Video um 1:03).

## Wo finde ich die Parameter einer konkreten Regel?

1. Klappe im Layout **Überprüfen** den gewünschten Regelsatz auf. Wähle die konkrete Regel unter der Überschrift aus. Bei ausgewählter Regelsatzüberschrift war der Bereich **Parameter** im gezeigten Layout leer (1:03).
2. Für **SOL-001** wähle unter **#1 Allgemeine Überschneidungsregel** den Eintrag **Gebäudetechnik und Türen und Fenster**. Im Bereich **Parameter** siehst du **Zu überprüfende Komponenten → Komponente 1**. Die Türzeile zeigt **Einschließen · Tür · Disziplin · Einer von · [Architektur]** (3:12). Die Fensterzeile ist separat. Die früheren Pilotscreenshots zeigen zusätzlich **Überschneidungen einschließen → Überschneidungstoleranzen → Horizontal**.
3. Für **SOL-216** wähle unter **#216 Wandüberprüfung** den Eintrag **Überprüfung von Wandöffnungen**. Sichtbar werden die Wandfilter (3:16). Die früheren Pilotscreenshots zeigen zusätzlich **Dimensionsanforderungen von Wänden** und **Öffnungen ignorieren, die kleiner sind als**.

## Wo finde ich geladene Regelsätze im Ruleset Manager?

1. Gehe auf **Datei → Ruleset Manager**. Der Menüeintrag steht links unter **Hilfe** (1:05–1:07).
2. Klappe **Regelsatzordner → In Solibri geöffnete Regelsätze** auf. Dort erscheinen die beiden zuvor geladenen Regelsätze (um 1:19). Klappst du die Regelsätze auf, zeigt die Spalte **Support-Tag** für ihre konkreten Regeln im Beispiel **SOL/1/5.1** und **SOL/216/2.1** (um 2:15).
3. Der **Arbeitsbereich** ist ein separates Feld unter den Regelsatzordnern. Die Aufnahme zeigt SOL-001 und später SOL-216 jeweils darin (um 1:22–1:25 und 2:15). Der genaue Befehl für die Übernahme lässt sich aus der Aufnahme nicht eindeutig bestimmen.

## Offene Nachweise

Die Aufnahme belegt den Dialogzustand nach der Auswahl, den geladenen Regelbaum, den Wechsel in den Ruleset Manager und die Parameteranzeige. Ein eindeutiger Vorher-Nachher-Beleg für die Änderung der SOL-001-Türzeile sowie ein Speicherdialog mit bestätigtem CSET-Export fehlen. Das Videoarchiv enthält ausschließlich die MP4. Für den technischen Abgleich der Filteränderung braucht es weiterhin die separate Basis-CSET und eine exportierte Variante mit genau einer geänderten Filterzelle. [Referenzexporte](cset-codeanalyse.md#fünf-lokale-referenzexporte-in-solibri-office-264099)
