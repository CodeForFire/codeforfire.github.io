---
title: 'Datenschutzerklärung'
description: 'Welche Daten FwAssist verarbeitet und speichert: kein Konto, kein Server, keine Telemetrie; Internet nur für Kartenpakete und die Dokumente der eigenen Wehr, Standort und Kamerabild werden nie gesendet, der Standort nur auf deinen Wunsch als Fahrzeugposition oder als aufgezeichnete Schlauchstrecke auf dem Handy gespeichert, die Schlauchstrecke auf Wunsch auch als GPX-Datei in einem Ordner deiner Wahl — die Seite für den Play Store und für Datenschutzbeauftragte.'
---
Diese Seite beschreibt, welche Daten die Android-App FwAssist verarbeitet. Sie
gilt für die App aus dem Google Play Store und für die APK von GitHub
gleichermaßen; beide sind derselbe Build.

Stand: Version 0.8.0, Dezember 2026. Die Darstellung ist technisch und
ausdrücklich **keine Rechtsberatung**.

## Kurzfassung

- **Kein Konto, keine Anmeldung, kein Server.** CodeForFire betreibt keinen
  Dienst, an den etwas fließen könnte, und erhält keinerlei Daten.
- **Kein Zugriff auf Kontakte, keine Namen oder Telefonnummern von sich aus.**
  Was im Buchstabieralphabet eingetippt wird — das kann auch ein Name sein —,
  verarbeitet die App nur im Arbeitsspeicher, um es zu buchstabieren;
  gespeichert wird es nicht. Nur was du selbst ins TUIS-Formular einträgst,
  etwa eine Rückrufnummer oder Angaben zu betroffenen Personen, speichert die
  App – auf dem Handy, bis du es löschst.
- **Vier Berechtigungen:** Internet, Standort, Vibration und Kamera. Wofür,
  steht [unten](#berechtigungen). Ins Internet geht die App nur, wenn du
  Kartenpakete oder die Dokumente deiner Wehr lädst, und ab Version 0.7.0 beim
  Öffnen, wenn du die Kartenpakete aktuell halten lässt.
  Standort und Kamerabild sendet sie nie. Das Kamerabild speichert sie auch
  nicht, den Standort nur in zwei Fällen: wenn du ihn in der Hydrantenkarte mit
  *STANDORT ÜBERNEHMEN* als Fahrzeugposition setzt (ab Version 0.7.0) und wenn
  du in der Wasserförderung mit *AUFZEICHNUNG STARTEN* den gefahrenen Weg
  aufzeichnest (ab Version 0.8.0). Beides bleibt auf dem Handy, bis du es
  löschst; nur wenn du eine Schlauchstrecke mit *GPX SPEICHERN* als Datei
  speicherst (ab Version 0.8.0), liegt eine Kopie
  [außerhalb der App](#was-die-app-speichert).
- **Keine Telemetrie, keine Absturzberichte, keine Werbung**, keine Analyse- oder
  Werbebibliotheken.

## Was die App speichert

Damit ein Helfer beim nächsten Öffnen so aussieht wie zuletzt, merkt sich die
App ein paar Einstellungen im privaten Speicher der App auf dem Handy:

| Helfer | Gespeichert |
|---|---|
| Buchstabieralphabet | welche Tafel gewählt ist (alt, DIN 5009:2022, NATO) |
| Stoppuhr | die gewählte Vorgabe und deine eigene Höchstzeit und Zeitmarken mit Text; ab Version 0.4.0 auch die laufende oder gestoppte Zeit, bis du sie zurücksetzt |
| Schaummittel | die eingegebenen Zahlen und ob der Raum-Rechner offen ist |
| RTH-Landeplatz | ob Tag oder Nacht gewählt ist |
| Dekon-Platz | welche Dekon-Stufe gewählt ist |
| Hydrantenkarte | bis Version 0.6.0 die Einsatzstelle, die du auf der Karte gesetzt hast; ab Version 0.7.0 stattdessen die Position des Fahrzeugs, das das Wasser bekommt; jeweils als Koordinate, bis du sie löschst; dazu die geladenen Kartenpakete |
| Kennzeichnungen | welche Gruppe gewählt ist (Warntafel, Gefahrzettel, …) |
| Strahlenschutz | die eingegebenen Zahlen und welche Rechnung gewählt ist |
| Sandsack (ab Version 0.3.0) | die eingegebenen Zahlen und welcher Reiter gewählt ist |
| Dokumente (ab Version 0.5.0) | die Links der Nextcloud-Freigaben deiner Wehren, bis du eine Wehr entfernst; die daraus geladenen Dateien (nur PDF, Bilder und Videos), bis du die Wehr entfernst oder eine Datei beim Aktualisieren nicht mehr in der Freigabe steht; dazu, welcher Reiter gewählt ist |
| TUIS (ab Version 0.5.0) | was du im Formular für den Anruf einträgst und welche Angaben abgehakt sind, bis du es löschst; dazu, welcher Reiter gewählt ist |
| ZMZ (ab Version 0.5.0) | welcher Reiter und welche Taschenkarte gewählt sind |
| Baustoffe im Brand (ab Version 0.6.0) | die eingegebenen Zahlen, Holzart und Brandseiten und welcher Reiter gewählt ist |
| Seilwinde (ab Version 0.6.0) | die eingegebenen Zahlen, Untergrund und Art der Last und welcher Reiter gewählt ist |
| Motorsäge, Elektro und Gefahrgut - Erstmaßnahmen (ab Version 0.6.0) | welcher Reiter gewählt ist |
| Schneelast (ab Version 0.8.0) | die eingegebenen Zahlen, etwa das Gewicht der Schneeproben, die Dachneigung und die Höhe über dem Meer; dazu die Schneelastzone und welcher Reiter gewählt ist |
| Wasserförderung (ab Version 0.8.0) | unter *ABFAHREN* der aufgezeichnete Weg als Folge von Koordinaten mit Höhen und die Standorte der Pumpen, bis du die Aufzeichnung löschst; unter *PLANEN* Wasserentnahme, Wasserabgabe, Wegpunkte und versetzte Pumpen, bis du den Plan löschst; dazu die Vorgaben für die Berechnung und welcher Reiter gewählt ist |
| Einstellungen | welche Helfer ein eigenes Symbol haben und in welcher Reihenfolge die Helfer stehen, welche Bereiche zugeklappt sind, Schriftgröße und Darstellung, ob du den Hinweis beim ersten Start bestätigt hast und ob die Kartenpakete aktuell gehalten werden (ab Version 0.7.0) |

Bis auf das TUIS-Formular, die Fahrzeugposition und die aufgezeichnete
Schlauchstrecke bezieht sich nichts davon auf eine Person. Die Einsatzstelle
(bis Version 0.6.0) ist der Punkt, den du selbst auf die Karte tippst, nicht der Standort des Handys. Die Fahrzeugposition (ab
Version 0.7.0) tippst du ebenfalls auf die Karte, oder du setzt sie mit
*STANDORT ÜBERNEHMEN*: Dann ist sie der Standort des Handys in diesem Moment. Die
Hydrantenkarte speichert nur diesen einen Punkt, keinen Verlauf. Beide verlassen
das Handy nicht. Eine früher gesetzte Einsatzstelle löscht die App, sobald du die
Hydrantenkarte ab Version 0.7.0 zum ersten Mal öffnest.

Einen Verlauf speichert nur die Wasserförderung (ab Version 0.8.0), und nur, wenn
du ihn aufzeichnest: von *AUFZEICHNUNG STARTEN* bis *WASSERABGABE SETZEN* den
Weg, den das Handy zurücklegt, ohne Uhrzeiten. Die Punkte unter *PLANEN* tippst
du selbst auf die Karte. Die App sendet beides nie.

Mit *GPX SPEICHERN* (ab Version 0.8.0) kannst du eine geplante oder
aufgezeichnete Schlauchstrecke als Datei speichern; ohne diesen Tipp entsteht
keine. Sie enthält den Weg und die Standorte von Wasserentnahme, Pumpen und
Wasserabgabe, mit Höhen, soweit das Kartenpaket sie hat, aber keine Uhrzeiten.
Den Ordner wählst du selbst; gehört er zu einem Cloud-Dienst, kann dieser
die Datei übertragen. Die Datei liegt außerhalb der App: Andere Apps können sie je nach
Ordner lesen, und sie bleibt bestehen, wenn du die Strecke in der App löschst
oder die App deinstallierst. Löschen musst du sie selbst.

Was du im TUIS-Formular einträgst, kann eine Rückrufnummer oder
eine Angabe zu betroffenen Personen sein; es bleibt auf dem Handy. Das Wort, das im
Buchstabieralphabet eingegeben wird, wird nicht gespeichert: Es liegt nur im
Arbeitsspeicher und ist fort, sobald Android die App beendet.

Andere Apps können den privaten Speicher der App nicht lesen. Öffnest du ein Dokument, gibt
FwAssist genau diese eine Datei an die App weiter, die du zum Anzeigen wählst. Beim Deinstallieren löscht
Android den Speicher der App vollständig; dasselbe bewirkt *Einstellungen → Apps → FwAssist →
Speicher → Daten löschen*. Eine gespeicherte GPX-Datei bleibt dabei erhalten.

## Berechtigungen

- **Internet.** Nur für zwei Dinge, beide auf deinen Wunsch, über HTTPS
  und ohne Anmeldung; die Anfragen enthalten nichts über dich oder einen
  Einsatz:
  - *Einstellungen → Karten*, wenn du die Liste, ein Paket oder dessen
    Straßennetz lädst. Alles davon kommt von GitHub
    (`raw.githubusercontent.com` und `github.com`). Wie bei jedem Download sieht GitHub dabei die IP-Adresse des
    Handys; das regelt die
    [Datenschutzerklärung von GitHub](https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement).
    Danach funktioniert die Karte offline.

    Hast du **Kartenpakete aktuell halten** eingeschaltet (ab Version 0.7.0),
    lädt die App die Liste auch beim Öffnen, höchstens einmal pro Stunde, und
    wenn du *Karten* öffnest, und weist auf neue Kartendaten hin. Auch dabei
    sieht GitHub die IP-Adresse. Die App fragt dich danach beim ersten
    Kartenpaket; ohne dein Ja prüft sie nicht von selbst. Ein Paket lädt sie
    erst, wenn du es antippst. Ändern kannst du das unter
    *Einstellungen → Karten*.
  - Im Helfer *Dokumente*, wenn du eine Wehr hinzufügst oder ihre Dokumente
    aktualisierst. Die App lädt dann die Dateien der Nextcloud-Freigabe, deren
    Link du eingetippt oder per QR-Code eingelesen hast. Dabei sieht der Server
    dieser Nextcloud die IP-Adresse des Handys; was er damit tut, regelt
    dessen Betreiber, meist die Wehr oder ihre Gemeinde, nicht CodeForFire.
- **Standort.** Die App fragt erst, wenn du in der Hydrantenkarte den
  Richtungspfeil, *Mein Standort* oder (ab Version 0.7.0) *STANDORT ÜBERNEHMEN*
  oder in der Wasserförderung (ab Version 0.8.0) *MEIN STANDORT* oder
  *AUFZEICHNUNG STARTEN* zum ersten Mal benutzt. Sie liest ihn nur, solange der
  Pfeil offen ist, die Karte dich sucht oder eine Aufzeichnung läuft, und
  **sendet ihn nie**. **Gespeichert** wird er nur in zwei Fällen, im
  Speicher der App und nicht in der Android-Sicherung; davon ausgenommen ist nur
  eine GPX-Datei, die du [selbst speicherst](#was-die-app-speichert):
  - In der **Hydrantenkarte**, wenn du ihn mit *STANDORT ÜBERNEHMEN* als
    Fahrzeugposition setzt, bis du die Position löschst oder versetzt. Hast du
    die Berechtigung erteilt und kein Fahrzeug gesetzt, sucht die Karte dich
    auch beim Öffnen; dieser Standort wird nur angezeigt.
  - In der **Wasserförderung** zeichnet die App nach *AUFZEICHNUNG STARTEN* den
    gefahrenen Weg auf, nur solange der Helfer im Vordergrund offen ist.
    Verlässt du ihn, pausiert die Aufzeichnung; öffnest du ihn wieder, läuft sie
    weiter, bis du sie beendest. Die Strecke bleibt auf dem Handy, bis du sie
    löschst; eine Kopie, die du mit *GPX SPEICHERN* angelegt hast, bleibt auch
    danach bestehen. *MEIN STANDORT* zeigt den Standort dort nur an und speichert ihn
    nicht.

  Fehlen dem Kartenpaket die Höhen, misst die Wasserförderung die
  Höhenunterschiede beim Aufzeichnen mit dem Luftdrucksensor des Handys, falls
  es einen hat. Dafür ist keine Berechtigung nötig.
- **Vibration.** Damit meldet die App, zusammen mit einem kurzen Ton, dass du
  am Hydranten angekommen bist, und in der Stoppuhr, dass eine Zeitmarke
  erreicht ist; beides folgt der Lautlos-Einstellung des Handys.
  In der Wasserförderung (ab Version 0.8.0) meldet ein Alarm mit Ton und
  Vibration beim Aufzeichnen, dass eine Verstärkerpumpe nötig ist; er ist auch
  bei lautlos gestelltem Handy zu hören.
- **Kamera.** Die App fragt erst, wenn du in den Dokumenten zum ersten Mal
  *QR-CODE SCANNEN* tippst, und nutzt die Kamera nur, solange der Scanner offen
  ist, um den QR-Code deiner Wehr zu lesen. Die Bilder bleiben im
  Arbeitsspeicher und werden **weder gespeichert noch gesendet**; übernommen
  wird nur der Link aus dem Code. Ohne Kamera tippst du den Link ein.

Telefonieren darf die App nicht. Die Knöpfe *ANRUFEN* in ZMZ und TUIS öffnen
die Telefon-App mit der Nummer; wählen musst du selbst.

Links auf Webseiten, etwa zur Liste der Schneelastzonen beim Deutschen Institut
für Bautechnik (DIBt), öffnet dein Browser, erst wenn du sie antippst. Für die
Seite dort gilt deren eigene Datenschutzerklärung.

## Android-Sicherung

Hat jemand auf dem Handy die Android-Sicherung in sein Google-Konto
eingeschaltet, kann Android die oben genannten Einstellungen dorthin mitsichern
und auf einem neuen Handy wiederherstellen. Das ist eine Funktion des
Betriebssystems unter der Kontrolle der Person, der das Konto gehört.
CodeForFire hat darauf keinen Zugriff.

Ab Version 0.3.0 sichert Android die Einsatzstelle und die Kartenpakete dabei
nicht mit, ab Version 0.4.0 ebenso die Zeit der Stoppuhr, ab Version 0.5.0 die
Dokumente und das TUIS-Formular, ab Version 0.6.0 die Messwerte der Rechner
(Schaummittel, Sandsack, Strahlenschutz, Seilwinde, Baustoffe im Brand und ab
Version 0.8.0 Schneelast), ab Version 0.7.0 die Fahrzeugposition und ab
Version 0.8.0 alles, was die Wasserförderung in der App speichert; sie bleiben auf dem Handy. Bei einer
direkten Übertragung auf ein neues eigenes
Handy kommen ab Android 12 die Kartenpakete und die Dokumente mit; auf
Android 11 und älter bleiben auch sie auf dem alten Handy und werden neu
geladen. Die Einsatzstelle, die Fahrzeugposition, das TUIS-Formular, die
Zeit der Stoppuhr, die Messwerte der Rechner und alles, was die Wasserförderung
in der App speichert, bleiben in jedem Fall auf dem alten Handy. Angaben zur eigenen
Ausrüstung, etwa die Nennzugkraft der Winde, und deine Zeitmarken der Stoppuhr
gehören dagegen zu den Einstellungen, die mitgesichert werden können.

Eine GPX-Datei, die du gespeichert hast, liegt außerhalb der App: Sie wird
gesichert oder übertragen wie jede andere Datei in ihrem Ordner.

## Google Play

Wer FwAssist aus dem Play Store installiert, nutzt dafür Google Play. Was Google
dabei verarbeitet, etwa Installations- und Absturzstatistiken des Play Stores,
regelt die
[Datenschutzerklärung von Google](https://policies.google.com/privacy). Die App
selbst schickt Google nichts.

## Verantwortlich

FwAssist ist ein ehrenamtliches Open-Source-Projekt von CodeForFire. Der
Quelltext steht unter der MIT-Lizenz auf
[GitHub](https://github.com/CodeForFire/FwAssist); jede Aussage auf dieser Seite
lässt sich dort nachprüfen. Ändert eine neue Version etwas daran, ändert sich
diese Seite im selben Zug.

## Fragen und Meldungen

- Fragen zum Datenschutz gerne im
  [Forum](https://github.com/CodeForFire/FwAssist/discussions) stellen.
- **Sicherheitslücken bitte nicht öffentlich melden**, sondern vertraulich über
  [SECURITY.md](https://github.com/CodeForFire/FwAssist/blob/main/SECURITY.md).
- Fehler in dieser Seite: bitte
  [ein Issue öffnen](https://github.com/CodeForFire/FwAssist/issues/new/choose).
