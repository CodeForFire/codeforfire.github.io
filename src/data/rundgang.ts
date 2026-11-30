// The guided tour on /rundgang/: one entry per screenshot, in the order an
// Einsatz actually runs. Hotspot coordinates are percentages of the 1920×1032
// frame `make screenshots` renders in CodeForFire/lagebuch — if that size ever
// changes, the positions below are wrong, so the build refuses to continue.

import type { ImageMetadata } from 'astro'

export const FRAME = { width: 1920, height: 1032 } as const

export type Phase = 'vor' | 'im' | 'nach'

export const PHASEN: Record<Phase, string> = {
  vor: 'Vor dem Einsatz',
  im: 'Im Einsatz',
  nach: 'Nach dem Einsatz',
}

export interface Hotspot {
  /** Horizontal position in percent of the frame width. */
  x: number
  /** Vertical position in percent of the frame height. */
  y: number
  titel: string
  text: string
}

export interface Ansicht {
  /** Anchor on the page, and the screenshot's file name without `.png`. */
  id: string
  titel: string
  /** Label under the thumbnail in the timeline. */
  kurz: string
  phase: Phase
  text: string
  alt: string
  hotspots: Hotspot[]
}

/** Pixel position in the 1920×1032 frame → percent, so the data reads like the screenshot. */
const at = (px: number, py: number) => ({
  x: +((px / FRAME.width) * 100).toFixed(2),
  y: +((py / FRAME.height) * 100).toFixed(2),
})

export const ANSICHTEN: Ansicht[] = [
  {
    id: 'stammdaten-editor',
    kurz: 'Stammdaten',
    titel: 'Stammdaten',
    phase: 'vor',
    alt: 'Stammdaten-Editor mit der Kategorie Fahrzeuge: sieben Fahrzeuge zweier Wachen mit Funkrufname, Typ, Telefon, E-Mail, Sitzplätzen und ZF-Kennzeichen',
    text:
      'Alles, was im Einsatz in einer Auswahlliste steht, pflegt ihr einmal vorher: Fahrzeuge, Personal, ' +
      'Rollen, Funkgruppen, Geräte, Messgase, Objekte, Straßen, Stichwörter, Textbausteine, Checklisten ' +
      'und mehr. Im Programm selbst ist nichts davon fest eingebaut – eine frische Installation startet leer.',
    hotspots: [
      {
        ...at(205, 288),
        titel: 'Kategorien',
        text: 'Von Einheiten-Status und Trupp-Typen über Funkgruppen und Messgase bis zu Objekten, Straßen und Textbausteinen. Ein Trupp-Typ bringt seine eigene Stärke und Einsatzzeit mit.',
      },
      {
        ...at(1640, 137),
        titel: 'Sitzplätze und ZF',
        text: 'Für jedes Fahrzeug die Zahl der Sitzplätze und ob ein Zugführer mitfährt, dazu Typ, Telefon und E-Mail. Damit füllt die Kräfte-Ansicht die Stärke vor, und die Kontakte kennen die Nummer.',
      },
      {
        ...at(205, 172),
        titel: 'Navigation',
        text: 'Legt fest, welche Bereiche die Seitenleiste im Einsatz zeigt und in welcher Reihenfolge. Nur das ETB lässt sich nicht abschalten.',
      },
      {
        ...at(205, 983),
        titel: 'Eigene Checklisten',
        text: 'Beliebig viele Listen, jede mit Namen und Pflichtpunkten. Über „+ Neue Checkliste“ kommt die nächste dazu.',
      },
      {
        ...at(1583, 42),
        titel: 'Importieren und Exportieren',
        text: 'Die Stammdaten sind eine JSON-Datei. Einmal pflegen, exportieren und auf jedem ELW-Laptop importieren.',
      },
    ],
  },
  {
    id: 'home',
    kurz: 'Startseite',
    titel: 'Startseite',
    phase: 'vor',
    alt: 'Startseite von Lagebuch mit drei zuletzt verwendeten Einsatzdateien und je einem Knopf zum Öffnen',
    text:
      'Lagebuch startet ohne Anmeldung und ohne Server. Jeder Einsatz ist eine eigene .lagebuch-Datei ' +
      'auf dem Laptop. Ihr könnt sie kopieren, archivieren oder weitergeben wie jedes andere Dokument.',
    hotspots: [
      {
        ...at(722, 56),
        titel: 'Einsatzbereit',
        text: 'Kein Konto, keine Verbindung nötig. Was ihr hier seht, funktioniert auch im Funkloch.',
      },
      {
        ...at(645, 265),
        titel: 'Zuletzt verwendet',
        text: 'Die letzten Einsätze mit ihrem Speicherort. Eine Datei pro Einsatz, standardmäßig nach Datum und Uhrzeit benannt.',
      },
      {
        ...at(1246, 265),
        titel: 'Öffnen',
        text: 'Doppelklick oder Öffnen, und der Einsatz steht genau so da, wie er gespeichert wurde.',
      },
    ],
  },
  {
    id: 'einsatzdaten',
    kurz: 'Einsatzdaten',
    titel: 'Einsatzdaten',
    phase: 'im',
    alt: 'Dialog „Einsatzdaten“ mit Stichwort B 3 – Zimmerbrand, Einsatznummer, Straße, Hausnummer, PLZ, Ort und Ortsteil',
    text:
      'Stichwort, Einsatznummer und Adresse stehen in einem Dialog. Was die ILS erst später durchgibt, ' +
      'tragt ihr nach, sobald es da ist. Dokumentieren könnt ihr trotzdem sofort.',
    hotspots: [
      {
        ...at(925, 460),
        titel: 'Stichwort',
        text: 'Wird aus euren Stammdaten vorgeschlagen und steht groß in der Kopfzeile jeder Ansicht und oben im PDF-Bericht.',
      },
      {
        ...at(1100, 460),
        titel: 'Einsatznummer',
        text: 'Das Format wählt ihr in den Stammdaten, etwa das bayerische B 1.2 JJMMTT lfd. Nr.',
      },
      {
        ...at(960, 528),
        titel: 'Adresse',
        text: 'Straße und Ortsteil schlagen die Stammdaten vor, dazu kommen Hausnummer, PLZ und Ort. So ist auch ein Einsatz außerhalb der eigenen Gemeinde eindeutig.',
      },
      {
        ...at(716, 28),
        titel: 'Jederzeit nachtragbar',
        text: 'Der Stift in der Kopfzeile öffnet den Dialog wieder – aus jeder Ansicht heraus.',
      },
    ],
  },
  {
    id: 'checkliste',
    kurz: 'Checkliste',
    titel: 'Checkliste',
    phase: 'im',
    alt: 'Checkliste „Aufbau“ mit sechs Punkten, drei davon abgehakt, vier als Pflicht markiert',
    text:
      'Eure eigenen Checklisten aus den Stammdaten, zum Beispiel für Aufbau und Abbau des ELW. ' +
      'Pflichtpunkte sind markiert, und wann eine Liste abgeschlossen wurde, steht im ETB.',
    hotspots: [
      {
        ...at(245, 193),
        titel: 'Abhaken',
        text: 'Ein Klick, und der Haken ist gespeichert.',
      },
      {
        ...at(1850, 193),
        titel: 'Pflicht',
        text: 'Pflichtpunkte legt ihr in den Stammdaten fest.',
      },
      {
        ...at(110, 134),
        titel: 'Noch offen',
        text: 'Der rote Punkt in der Seitenleiste bleibt, solange Pflichtpunkte offen sind.',
      },
      {
        ...at(296, 77),
        titel: 'Rückmeldung an ILS',
        text: 'Der Countdown erinnert an die nächste Rückmeldung – erst nach einer einstellbaren Zeit, danach in festen Abständen. Er läuft auch nach einem Neustart oder Absturz weiter.',
      },
    ],
  },
  {
    id: 'etb',
    kurz: 'ETB',
    titel: 'Einsatztagebuch',
    phase: 'im',
    alt: 'Einsatztagebuch mit fünf Einträgen; Spalten Zeit, Von, An, Eintrag und Erfasst von, darüber Suche und Filter',
    text:
      'Das ETB ist das Herz des Einsatzes: jede Meldung mit Zeitstempel, Von, An und wer sie erfasst hat. ' +
      'Systemereignisse wie ein Rückzugsalarm landen hier automatisch, und die Suche findet jeden Eintrag wieder.',
    hotspots: [
      {
        ...at(475, 259),
        titel: 'Von und An',
        text: 'Wer hat wem was gemeldet? So bleibt jeder Funkspruch nachvollziehbar.',
      },
      {
        ...at(848, 913),
        titel: 'Schnell mitschreiben',
        text: 'Von, An, Eintrag – Enter, und die Meldung steht. Ganz ohne Maus. Mit „::“ holt ihr Textbausteine aus den Stammdaten.',
      },
      {
        ...at(1064, 913),
        titel: 'Hinzufügen & Aufgabe',
        text: 'Macht aus der Meldung gleich eine Aufgabe, etwa aus „Nachforderung 1 LF“ den Auftrag, die Anfahrt zu verfolgen.',
      },
      {
        ...at(1832, 299),
        titel: 'Korrigieren mit Historie',
        text: 'Eintrag, Von, An und Abschnitt lassen sich nachträglich ändern, das Original bleibt sichtbar. Nichts verschwindet unbemerkt.',
      },
      {
        ...at(1693, 208),
        titel: 'Systemmeldungen',
        text: 'Blendet die automatischen Einträge aus, wenn ihr nur die Funksprüche lesen wollt. Messwerte sind von Haus aus ausgeblendet und stehen gesammelt im Bericht.',
      },
    ],
  },
  {
    id: 'lagemeldung',
    kurz: 'Lagemeldung',
    titel: 'Lagemeldung',
    phase: 'im',
    alt: 'Lagemeldung im Entwurf mit Meldender, Einsatzstelle, Lage, Maßnahmen, Einheiten und Nachforderungen, darunter der fertige Funkspruch, rechts der Buchstabier-Helfer',
    text:
      'Die regelmäßige Lagemeldung an die ILS, Feld für Feld vorbereitet. Lagebuch setzt daraus den ' +
      'Funkspruch zusammen, und nach dem Senden steht er nummeriert im ETB und im Bericht.',
    hotspots: [
      {
        ...at(1020, 265),
        titel: 'Vorbelegt',
        text: 'Meldender und Einsatzstelle sind schon eingetragen. Was bleibt, sind Lage, Maßnahmen, Einheiten und Nachforderungen.',
      },
      {
        ...at(1010, 670),
        titel: 'Funkspruch',
        text: 'Aus den Feldern wird ein Funkspruch in einem Stück, so wie ihr ihn vorlest.',
      },
      {
        ...at(1500, 737),
        titel: 'Senden an ILS',
        text: 'Schreibt die Meldung als „LM 1“, „LM 2“, … ins ETB und startet den Countdown zur nächsten Rückmeldung neu.',
      },
      {
        ...at(1527, 395),
        titel: 'Buchstabieren',
        text: 'ABC gibt ein Feld an den Buchstabier-Helfer. Die Tafel daneben kennt die deutsche Buchstabiertafel, DIN 5009 und NATO.',
      },
    ],
  },
  {
    id: 'kraefte',
    kurz: 'Kräfte',
    titel: 'Kräfte',
    phase: 'im',
    alt: 'Kräfteübersicht mit vier Fahrzeugen, Typ, Abschnitt, Stärke, Atemschutzgeräteträgern, Status und Bemerkung, oben die Gesamtstärke 0/4/26/30',
    text:
      'Hier seht ihr, welche Fahrzeuge da sind, in welchem Abschnitt, mit welcher Stärke und in welchem ' +
      'Status. Die Gesamtstärke habt ihr oben immer im Blick.',
    hotspots: [
      {
        ...at(1650, 217),
        titel: 'Gesamtstärke',
        text: 'Zugführer / Gruppenführer / Mannschaft / gesamt, daneben die Zahl der Atemschutzgeräteträger.',
      },
      {
        ...at(1147, 318),
        titel: 'Stärke ändern',
        text: 'Steigt jemand um, korrigiert ihr die Stärke. Jede Änderung bleibt in der Historie.',
      },
      {
        ...at(1420, 320),
        titel: 'Status',
        text: 'Alarmiert, auf Anfahrt, im Einsatz, abgerückt – welche Status es gibt, legen eure Stammdaten fest. Wer in der Organisation einem Abschnitt zugeordnet wird, steht von selbst auf „Im Einsatz“.',
      },
      {
        ...at(330, 913),
        titel: 'Fahrzeug aus den Stammdaten',
        text: 'Tippen filtert die Fahrzeuge aus den Stammdaten. Ist eines gewählt, sind Wache, Funkrufname, Typ und Sitzplätze schon ausgefüllt.',
      },
    ],
  },
  {
    id: 'kontakte',
    kurz: 'Kontakte',
    titel: 'Kontakte',
    phase: 'im',
    alt: 'Kontakte-Tab mit der Einsatzgruppe aus den Stammdaten: Name, Rolle, Funkrufname, Zuständigkeit und Telefon',
    text:
      'Das Telefonbuch der Feuerwehr, direkt aus euren Stammdaten: wer, in welcher Rolle, ' +
      'wie erreichbar – und wofür er oder sie zuständig ist. Fahrzeuge mit Telefon oder E-Mail stehen mit drin.',
    hotspots: [
      {
        ...at(582, 152),
        titel: 'Suche',
        text: 'Findet, wen ihr sucht – über Name, Funktion, Zuständigkeit oder Nummer.',
      },
      {
        ...at(300, 213),
        titel: 'Name, Rolle, Funkrufname',
        text: 'Die Zeile einer Einsatzkraft: Name, Rolle und Funkrufname, genau wie der Bericht sie kennt.',
      },
      {
        ...at(420, 250),
        titel: 'Zuständigkeit',
        text: 'Wofür jemand zuständig ist – und der Text, den die Suche als Treffer markiert.',
      },
      {
        ...at(1179, 224),
        titel: 'Anrufen',
        text: 'Ein Klick wählt die Nummer in der Telefon-App des Rechners, der Briefumschlag schreibt eine E-Mail. Die Nummern bleiben auf euren Geräten.',
      },
    ],
  },
  {
    id: 'funktionen',
    kurz: 'Funktionen',
    titel: 'Funktionen',
    phase: 'im',
    alt: 'Funktionen: Einsatzleiter, Atemschutzüberwachung und zwei Einsatzabschnittsleiter mit Abschnitt, Name, Funkrufname, Handynummer und Beginn',
    text:
      'Wer führt, wer überwacht den Atemschutz, wer leitet welchen Abschnitt – ' +
      'und wie sind alle erreichbar? Wechselt eine Funktion, bleibt die Übergabe dokumentiert.',
    hotspots: [
      {
        ...at(265, 255),
        titel: 'Funktion',
        text: 'EL, EAL, AS-Überwachung und alle weiteren Rollen aus euren Stammdaten, jede auf Wunsch einem Abschnitt zugeordnet.',
      },
      {
        ...at(1214, 255),
        titel: 'Handynummer',
        text: 'Für den Rückruf, wenn der Funk nicht reicht. Sie bleibt auf euren Geräten und steht in eurem Bericht.',
      },
      {
        ...at(1420, 255),
        titel: 'Von – bis',
        text: 'Jede Funktion hat einen Beginn und ein Ende – nach einer Übergabe oder ohne Nachfolger über BEENDEN.',
      },
      {
        ...at(1621, 296),
        titel: 'Übertragen',
        text: 'Übergibt die Funktion an die nächste Person. Die bisherige Zuweisung wird mit Uhrzeit beendet, die neue beginnt. Ein Tippfehler dagegen ist ein Fall für BEARBEITEN.',
      },
      {
        ...at(1684, 206),
        titel: 'Beendete Funktionen',
        text: 'Zeigt, wer eine Funktion vorher hatte.',
      },
    ],
  },
  {
    id: 'fuehrung',
    kurz: 'Organisation',
    titel: 'Führungsorganisation',
    phase: 'im',
    alt: 'Führungsorganisation als Tafel: Einsatzleitung Feuerwehr mit Lageführung, daneben die Einsatzleitung Rettungsdienst, darunter zwei Abschnitte und eine Bereitstellung',
    text:
      'Die Führungsstruktur des Einsatzes als Tafel nach FwDV 100: Einsatzleitung, Abschnitte und ' +
      'Bereitstellung, mit Leitern, Fahrzeugen und Funkgruppen. Einheiten und Abschnitte zieht ihr ' +
      'mit der Maus an ihren Platz.',
    hotspots: [
      {
        ...at(318, 206),
        titel: 'Kanal zur ILS',
        text: 'Über welchen Kanal der ELW die ILS erreicht. Er steht auch im Bericht.',
      },
      {
        ...at(277, 304),
        titel: 'Lageführung',
        text: 'Zeigt, welche Einsatzleitung die Lage führt. Partner wie der Rettungsdienst stehen daneben.',
      },
      {
        ...at(400, 508),
        titel: 'Führungsfahrzeug',
        text: 'Standort, Fahrzeug, Rufname und Telefon der Einsatzleitung. Ein Fahrzeug, das ihr auf die Einsatzleitung zieht, wird ihr Führungsfahrzeug.',
      },
      {
        ...at(400, 574),
        titel: 'Funkgruppen-Abgleich',
        text: 'TMO- und DMO-Funkgruppen jeder Führungsstelle. Fehlt eine gemeinsame mit der übergeordneten Stelle, markiert Lagebuch das orange.',
      },
      {
        ...at(333, 743),
        titel: 'Abschnitte',
        text: 'Jeder Abschnitt mit Auftrag, EAL, Melder und Einheiten. Ein Fahrzeug, das hier landet, steht in den Kräften auf „Im Einsatz“.',
      },
    ],
  },
  {
    id: 'lagekarte',
    kurz: 'Lagekarte',
    titel: 'Lagekarte',
    phase: 'im',
    alt: 'Lagekarte mit Einsatzstelle, drei Fahrzeugen als taktische Zeichen, Hydranten und Löschwasserentnahmestellen, rechts Einsatzort, Bereitstellungsraum und Einheiten',
    text:
      'Die Karte des Einsatzes, auch ohne Netz: aus einem Kartenpaket, das ihr vorher für euren ' +
      'Landkreis ladet. Darauf die Einsatzstelle, die Fahrzeuge als taktische Zeichen und das Löschwasser.',
    hotspots: [
      {
        ...at(380, 224),
        titel: 'Adresssuche',
        text: 'Findet Straßen offline im Kartenpaket, auch mit nur einem Wort des Namens.',
      },
      {
        ...at(902, 540),
        titel: 'Einsatzstelle',
        text: 'Die Nadel „ESt“ steht auf der Adresse aus den Einsatzdaten. EINSATZORT VERSETZEN rückt sie zurecht.',
      },
      {
        ...at(437, 622),
        titel: 'Taktische Zeichen',
        text: 'Jede Einheit als Zeichen nach DV 102 mit Funkrufname. Der Punkt am Ende der Linie zeigt, wo das Fahrzeug steht; das Zeichen lässt sich daneben schieben.',
      },
      {
        ...at(1052, 606),
        titel: 'Löschwasser',
        text: 'Hydranten, Saugstellen, Brunnen und Zisternen mit Nennweite oder Volumen. Die Farbe sagt, woher das Wasser kommt.',
      },
      {
        ...at(1686, 303),
        titel: 'Bereitstellungsräume',
        text: 'Bereitstellungsräume aus der Organisation lassen sich auf der Karte platzieren.',
      },
      {
        ...at(1830, 916),
        titel: 'Ebenen importieren',
        text: 'GeoJSON-Dateien, etwa eine DWD-Ausbreitungsprognose, kommen als eigene Ebene dazu und werden mit dem Einsatz gespeichert.',
      },
    ],
  },
  {
    id: 'atemschutz',
    kurz: 'Atemschutz',
    titel: 'Atemschutzüberwachung',
    phase: 'im',
    alt: 'Atemschutzüberwachung mit drei Trupps, einem roten Rückzugsalarm und einer fälligen Druckabfrage',
    text:
      'Einsatzzeit, Druckabfragen und Rückzug für jeden Trupp, benannt nach Funkrufname und Trupp-Art. ' +
      'Was fällig ist, meldet sich – mit Banner, Sprachansage und Sirene, laut genug für den ELW.',
    hotspots: [
      {
        ...at(1000, 88),
        titel: 'Rückzugsalarm',
        text: 'Einsatzzeit erreicht oder Rückzugsdruck unterschritten: rotes Banner, Sirene und Sprachansage, bis jemand quittiert.',
      },
      {
        ...at(760, 131),
        titel: 'Druckabfrage fällig',
        text: 'Das Banner nennt Funkrufname und Trupp. Ein Klick darauf führt direkt zum Trupp.',
      },
      {
        ...at(325, 386),
        titel: 'Sicherheitstrupp',
        text: 'Jedem Trupp wird ein Sicherheitstrupp zugeordnet. Fehlt er, warnt Lagebuch, lässt euch aber weiterarbeiten.',
      },
      {
        ...at(1251, 375),
        titel: 'Restzeit',
        text: 'Die verbleibende Einsatzzeit. Wie lang sie ist, legt der Trupp-Typ in den Stammdaten fest. Ist sie abgelaufen, steht hier „überzogen“.',
      },
      {
        ...at(1760, 375),
        titel: 'Druck und Rückzug',
        text: 'Neuen Druck und den Ort des Trupps eintragen und bestätigen oder den Trupp zurückziehen. Jede Druckabfrage steht mit Uhrzeit und Ort im ETB.',
      },
      {
        ...at(1448, 920),
        titel: 'Bereitstellen',
        text: 'Einen neuen Trupp anlegen: Funkrufname, Trupp-Art, Truppführer, Truppmann, Einstiegsdruck, Einsatzzeit und Abfrage-Intervall.',
      },
    ],
  },
  {
    id: 'aufgaben',
    kurz: 'Aufgaben',
    titel: 'Aufgaben',
    phase: 'im',
    alt: 'Aufgabenliste mit einer fälligen Aufgabe hoher Wichtigkeit und einer zweiten, deren Timer noch 45 Minuten läuft',
    text:
      'Aufträge, die nicht vergessen werden dürfen: mit Wichtigkeit, Dringlichkeit, Zuständigem und ' +
      'Timer. Wird eine Aufgabe fällig, sagt Lagebuch es an; korrigieren lässt sie sich jederzeit.',
    hotspots: [
      {
        ...at(544, 404),
        titel: 'Fällig',
        text: 'Der Timer ist abgelaufen: Die Aufgabe steht rot in der Liste, und Lagebuch sagt sie an.',
      },
      {
        ...at(340, 360),
        titel: 'Wichtig und dringlich',
        text: 'Zwei getrennte Einschätzungen, damit das Dringende nicht das Wichtige verdrängt.',
      },
      {
        ...at(560, 446),
        titel: 'Timer',
        text: 'Läuft im Hintergrund weiter, auch wenn ihr gerade in einer anderen Ansicht seid.',
      },
      {
        ...at(1873, 403),
        titel: 'Korrigieren',
        text: 'Der Stift (oder Enter/F2 auf der Zeile) öffnet die Aufgabe zum Korrigieren: Wichtigkeit, Dringlichkeit, Zugeteilt an, Text und die Minuten bis zur Erinnerung – und +5 MIN schiebt sie fünf Minuten auf.',
      },
      {
        ...at(1760, 312),
        titel: 'Offen, erledigt, alle',
        text: 'Abgehakte Aufgaben verschwinden aus dem Blick, bleiben aber erhalten.',
      },
      {
        ...at(700, 913),
        titel: 'Neue Aufgabe',
        text: 'Wichtigkeit, Dringlichkeit, Zuständigen und Timer in Minuten eintragen – oder die Aufgabe direkt aus einem ETB-Eintrag anlegen, mit dem sie verknüpft bleibt.',
      },
    ],
  },
  {
    id: 'co-messung',
    kurz: 'Gasmessung',
    titel: 'Gasmessprotokoll',
    phase: 'im',
    alt: 'Gasmessprotokoll für die Hauptstraße 12 mit drei Stockwerken zu je zwei Wohnungen, eine davon mit 120 ppm rot markiert',
    text:
      'Haus, Stockwerk, Wohnung – aufgebaut wie das Gebäude vor Ort. Für jede Wohnung gibt es eine ' +
      'Messreihe mit Uhrzeit, für bis zu acht Gase, und jede Messung steht auch im Bericht.',
    hotspots: [
      {
        ...at(376, 420),
        titel: 'Messwert mit Gefahrenfarbe',
        text: '120 ppm färben die Wohnung rot. Einheit und Grenzwerte jedes Gases kommen aus der Messgase-Liste eurer Stammdaten, und der ganze Verlauf bleibt erhalten.',
      },
      {
        ...at(420, 346),
        titel: 'Fortschritt',
        text: 'Zeigt, wie viele Einheiten durchsucht, betroffen und noch offen sind – als Zahl und als Balken.',
      },
      {
        ...at(352, 496),
        titel: 'Türmarkierung',
        text: '„/“ heißt offen, „×“ durchsucht, der rote Punkt betroffen. Wie mit Kreide an der Tür.',
      },
      {
        ...at(234, 400),
        titel: 'Stockwerk',
        text: 'Durchsuchte Wohnungen je Stockwerk auf einen Blick. Weitere Ober- und Untergeschosse lassen sich jederzeit ergänzen.',
      },
      {
        ...at(1690, 346),
        titel: 'Filter',
        text: 'Nur die offenen oder nur die betroffenen Wohnungen zeigen – bei großen Gebäuden der schnellste Weg.',
      },
      {
        ...at(655, 913),
        titel: 'Mehrere Häuser',
        text: 'Ein Einsatz kann mehrere Gebäude umfassen, jedes mit eigenem Aufbau. Ein Objekt aus den Stammdaten bringt Geschosse und Wohnungen gleich mit.',
      },
    ],
  },
  {
    id: 'beteiligte',
    kurz: 'Beteiligte',
    titel: 'Beteiligte',
    phase: 'im',
    alt: 'Beteiligte-Tab mit drei Personen: Name, Telefon, Aufenthaltsort, Wohnung und Notiz, darüber das Suchfeld',
    text:
      'Wer an diesem Einsatz hängt, steht hier: eine Karte pro Person mit Telefon, Aufenthaltsort, ' +
      'Wohnung und Notiz. Die Einträge lassen sich direkt in der Karte korrigieren, die Suche findet sie wieder.',
    hotspots: [
      {
        ...at(600, 316),
        titel: 'Suche',
        text: 'Findet Beteiligte über Name, Telefon, Notiz oder Aufenthaltsort.',
      },
      {
        ...at(400, 384),
        titel: 'Name',
        text: 'Eine Karte pro Person an diesem Einsatz. Der Name ist direkt in der Karte änderbar.',
      },
      {
        ...at(1252, 384),
        titel: 'Telefon',
        text: 'Zum Erreichen der Person, wenn sie später gebraucht wird.',
      },
      {
        ...at(480, 428),
        titel: 'Aufenthaltsort und Wohnung',
        text: 'Wo die Person jetzt ist, etwa bei der Nachbarin oder im RTW, und in welcher Wohnung der Gasmessung sie gefunden wurde. Beides steht auch im Bericht.',
      },
      {
        ...at(480, 470),
        titel: 'Notiz',
        text: 'Was die Person angeht: „Bewohnerin 2. OG, über DLK gerettet“, „Polizei vor Ort“, …',
      },
      {
        ...at(1852, 386),
        titel: 'Entfernen',
        text: 'Nimmt eine Karte aus diesem Einsatz – die Daten bleiben in der Historie sichtbar.',
      },
    ],
  },
  {
    id: 'ausgabe',
    kurz: 'Ausgabe',
    titel: 'Ausgabeliste',
    phase: 'im',
    alt: 'Ausgabeliste mit drei ausgegebenen Geräten, zwei davon noch nicht zurück',
    text:
      'Wer hat welches Funkgerät, welche Weste, welches Fernglas? Jede Ausgabe steht mit Uhrzeit hier, ' +
      'und was noch draußen ist, bleibt markiert, bis es zurückkommt.',
    hotspots: [
      {
        ...at(1827, 306),
        titel: 'Noch draußen',
        text: 'Wie viele Geräte gerade ausgegeben und noch nicht zurück sind.',
      },
      {
        ...at(1816, 382),
        titel: 'Zurück',
        text: 'Ein Klick nimmt das Gerät zurück. Ausgabe- und Rückgabezeit bleiben stehen.',
      },
      {
        ...at(335, 908),
        titel: 'Gerät aus den Stammdaten',
        text: 'Die Geräteliste der Stammdaten kennt auch die Stückzahl. Sollen mehr hinaus, als es gibt, fragt Lagebuch nach.',
      },
      {
        ...at(540, 908),
        titel: 'Ausgegeben an',
        text: 'Schlägt Beteiligte und Kontakte vor und übernimmt ihre Telefonnummer. Jeder andere Name geht auch.',
      },
    ],
  },
  {
    id: 'pdf-export',
    kurz: 'PDF-Bericht',
    titel: 'PDF-Bericht',
    phase: 'nach',
    alt: 'Dialog „PDF exportieren“ mit 13 wählbaren Abschnitten, im Hintergrund das Einsatztagebuch',
    text:
      'Ein Klick, und der Einsatzbericht liegt als PDF auf dem Rechner – fertig für die Akte und ' +
      'die Kreisbrandinspektion. Ihr entscheidet, welche Abschnitte hineingehören.',
    hotspots: [
      {
        ...at(787, 505),
        titel: 'Abschnitte wählen',
        text: 'Checkliste, ETB, Messungen, Lagemeldungen, Funktionen, Führungsorganisation, Kräfte, Beteiligte, Ausgabeliste, Aufgaben, Atemschutz, Gasmessprotokoll – einzeln an- und abwählbar.',
      },
      {
        ...at(787, 758),
        titel: 'Angehängte Dateien',
        text: 'Fotos und PDFs aus dem Einsatz werden in den Bericht eingebettet. Jedes angehängte PDF bekommt eine Deckseite.',
      },
      {
        ...at(828, 816),
        titel: 'Exportieren',
        text: 'Lagebuch merkt sich, wohin der Einsatz zuletzt exportiert wurde.',
      },
    ],
  },
]

const bilder = import.meta.glob<{ default: ImageMetadata }>('../assets/screenshots/*.png', {
  eager: true,
})

/**
 * The screenshot for a view. Fails the build when it is missing or its size
 * changed, because either way the hotspots would point at the wrong thing.
 */
export function bild(id: string): ImageMetadata {
  const meta = bilder[`../assets/screenshots/${id}.png`]?.default
  if (!meta) {
    throw new Error(
      `Rundgang: screenshot "${id}.png" not found in src/assets/screenshots/.\n` +
        'Run `npm run sync`, or update src/data/rundgang.ts if it was renamed in CodeForFire/lagebuch.',
    )
  }
  if (meta.width !== FRAME.width || meta.height !== FRAME.height) {
    throw new Error(
      `Rundgang: ${id}.png is ${meta.width}×${meta.height}, expected ${FRAME.width}×${FRAME.height}.\n` +
        'The hotspot positions in src/data/rundgang.ts assume that frame — re-check them.',
    )
  }
  return meta
}

for (const path of Object.keys(bilder)) {
  const id = path.replace(/^.*\/(.*)\.png$/, '$1')
  if (!ANSICHTEN.some((a) => a.id === id)) {
    console.warn(`Rundgang: screenshot ${id}.png is not part of the tour yet (src/data/rundgang.ts).`)
  }
}
