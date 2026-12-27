---
title: Herunterladen und installieren
description: Pakete für Windows, Linux, macOS und Android — mit den Schritten für die Warnung beim ersten Start und der Prüfung der Downloads.
---

Ein Paket pro Plattform liegt bei jedem
[Release](https://github.com/CodeForFire/lagebuch/releases).

| Plattform | Datei |
|-----------|-------|
| Windows | `lagebuch-<version>-x64.msi` |
| Linux (Debian/Ubuntu) | `lagebuch_<version>_amd64.deb` |
| Android | `lagebuch-<version>.apk` |
| macOS (Apple Silicon) | `lagebuch-<version>-macos-arm64.dmg` |

Alle Pakete bringen die .NET-Laufzeit mit; es muss nichts weiter installiert
werden.

:::note[Mehrere Geräte: alle auf dieselbe Version]
Geräte, die gemeinsam an einem Einsatz arbeiten, müssen dasselbe
Sync-Protokoll sprechen. Lagebuch 0.10.0 hebt es auf Protokoll 49 und nimmt
kein älteres an: Jedes Gerät im gemeinsamen Einsatz braucht 0.10.0 –
ELW-Laptop, zweiter Laptop und Android-App. Ein Gerät mit 0.9 kann sich nicht
mehr mit einem Einsatz auf 0.10.0 verbinden, und eine Einsatzdatei, die 0.10.0
geschrieben hat, öffnet 0.9 nicht mehr. Aktualisiert deshalb alle Geräte
zusammen, nicht erst im Einsatz.
:::

## Windows: mit winget

Unter Windows geht es ohne Download über den Windows-Paket-Manager:

```powershell
winget install CodeForFire.Lagebuch
```

winget lädt dasselbe `.msi` aus dem GitHub-Release, prüft es gegen die im
Paketkatalog hinterlegte SHA-256-Prüfsumme und installiert es für alle Benutzer
des Rechners – Windows fragt deshalb einmal nach Administratorrechten. Die
SmartScreen-Warnung erscheint auf diesem Weg nicht. Aktualisieren geht genauso:

```powershell
winget upgrade CodeForFire.Lagebuch
```

Eine neue Version erscheint in winget erst Stunden bis Wochen nach dem
Release, weil sie für den Paketkatalog erst freigegeben werden muss. Wer alle Geräte
sofort auf eine neue Version bringen muss, nimmt das `.msi` direkt aus dem
Release.

## Die Warnung beim ersten Start

:::caution[Die Pakete sind noch nicht signiert]
Deshalb warnt das Betriebssystem beim ersten Start einmal. Eine
Code-Signatur kostet Geld oder ein Förderprogramm – der Stand dazu steht in
der [Roadmap](https://github.com/CodeForFire/lagebuch/blob/main/ROADMAP.md).
Bis dahin könnt ihr stattdessen [den Download selbst
prüfen](#downloads-prüfen) – das ist nachweisbarer als jede Signatur-Warnung.
:::

- **Windows** – am einfachsten [mit winget](#windows-mit-winget), dann gibt
  es keine Warnung. Sonst `.msi` ausführen; erscheint SmartScreen, *Weitere
  Informationen → Trotzdem ausführen*.
- **macOS** – `.dmg` öffnen, Lagebuch nach *Programme* ziehen und
  einmal starten. Ab macOS 15 dann in den Systemeinstellungen unter
  *Datenschutz & Sicherheit* auf **Dennoch öffnen** klicken, bis macOS 14
  stattdessen **Rechtsklick → Öffnen**. Oder im Terminal:
  `xattr -dr com.apple.quarantine /Applications/Lagebuch.app`. Das `.dmg`
  wird auf Anfrage gebaut und an das Release angehängt.
- **Linux** – `sudo apt install ./lagebuch_*.deb`. Bitte `apt`, nicht
  `dpkg -i`: das Paket deklariert seine Systemabhängigkeiten (ICU, fontconfig,
  X11-Bibliotheken), die nur `apt` auflöst. Falls doch `dpkg -i`:
  `sudo apt-get -f install` räumt auf.
- **Android** – ab Android 7.0 (API 24); `.apk` öffnen und die Installation
  aus unbekannten Quellen für diese App einmal erlauben. Die Android-App ist
  ein Begleitgerät: sie verbindet sich mit einem Einsatz, der auf einem Laptop
  gehostet wird. Ab 0.10.0 heißt die App intern `de.codeforfire.lagebuch.app`
  und ist mit einem festen Schlüssel signiert. Sie installiert sich deshalb
  **neben** einer älteren Lagebuch-App und startet leer: Einsatzdateien und
  Stammdaten aus der alten App exportieren und in der neuen importieren,
  Kartenpakete im Stammdaten-Editor neu laden, dann die alte App
  deinstallieren. Beim ersten Verbinden wird der Host neu bestätigt. Danach
  aktualisiert sich jede neue Version über die alte.

## Downloads prüfen

Jedem Release liegt `SHA256SUMS.txt` bei, und jede Installationsdatei trägt
einen Sigstore-Herkunftsnachweis aus dem Workflow-Lauf, der sie gebaut hat:

```bash
sha256sum -c SHA256SUMS.txt        # Linux, im Download-Ordner
shasum -a 256 -c SHA256SUMS.txt    # macOS
certutil -hashfile <Datei> SHA256  # Windows, mit SHA256SUMS.txt vergleichen
gh attestation verify <Datei> --repo CodeForFire/lagebuch
```

`SHA256SUMS.txt` deckt `.msi`, `.deb` und `.apk` ab. Das `.dmg` entsteht erst
nach dem Release und bringt deshalb seine eigene Prüfsumme mit:

```bash
shasum -a 256 -c lagebuch-<Version>-macos-arm64.dmg.sha256   # macOS
sha256sum -c lagebuch-<Version>-macos-arm64.dmg.sha256       # Linux
```

So lässt sich nachweisen, dass die Datei unverändert aus dem Repository
stammt – auch solange die Pakete noch nicht signiert sind. Für die
Kreisbrandinspektion oder den Datenschutzbeauftragten ist das die prüfbare
Antwort auf „woher kommt diese Datei?“.

## Kartenpakete für die Lagekarte

Die Lagekarte zeichnet ohne Internet – aus einem Kartenpaket pro Landkreis
(bisher nur in Bayern), das ihr einmal vorher ladet: in Lagebuch **STAMMDATEN → KARTEN**, Landkreis
wählen, herunterladen. Das Paket bringt Karte, Hydranten, Adressen und
Geländehöhen mit und bleibt auf dem Gerät. Ladet es zu Hause oder im
Gerätehaus, nicht erst an der Einsatzstelle. Was dabei wohin geht, steht unter
[Datenschutz und Sicherheit](/lagebuch/datenschutz/).

## Systemvoraussetzungen

Lagebuch läuft auf dem, was auf einem ELW-Laptop üblicherweise schon steht:
64-Bit-Windows, eine aktuelle Debian- oder Ubuntu-Installation, macOS auf
Apple Silicon. Es braucht keine Serverkomponente, keine Datenbank und keinen
Internetzugang.

## Nächster Schritt

Mit den Beispieldaten aus der [Probefahrt in 5 Minuten](/lagebuch/probefahrt/) seht ihr
direkt einen gefüllten Einsatz statt leerer Dropdowns.
