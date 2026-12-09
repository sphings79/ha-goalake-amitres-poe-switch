# Goalake / Amitres PoE Switch für Home Assistant

[English version](README.md)

Lokale Steuerung von **Goalake / Amitres PoE-Switches** (die Cloud-verwaltete „Cloud Switch"-Reihe von Shenzhen SSC) in Home Assistant:
Sensoren, PoE-Steuerung pro Port, ein Dashboard-Panel und eine Lovelace-Karte. Ohne Cloud, ohne zusätzliche Python-Pakete.

> Inoffiziell. Dieses Projekt steht in keiner Verbindung zu Goalake, Amitres oder Shenzhen SSC und wird von ihnen nicht unterstützt.
> Getestet mit einem **GPS208 (V3), Firmware 6.1.260430**. Andere Modelle mit derselben Weboberfläche laufen wahrscheinlich, sind aber ungetestet.

![Dashboard-Panel](docs/images/panel-overview.png)

## Funktionen

- Eingangsspannung, PoE-Gesamtleistung, Temperatur, Cloud-Status
- Pro Port: Link, Geschwindigkeit, Traffic, PoE-Leistung, **PoE an/aus**, **Extend** (10-Mbit/s-Modus für lange Kabel), Port-Modus, Priorität,
  Ratenlimits, Flusssteuerung, Port-Neustart
- Pro Switch: LLDP, Storm-Control, PoE-Watchdog, Auto-Extend, Warnschwelle für die Leistung, Neustart
- Findet Switches selbst (Netzwerksuche im Hinzufügen-Dialog, Hintergrundsuche, DHCP) und folgt einem Switch, der eine neue Adresse bekommt
- Mehrere Switches gleichzeitig
- **802.1Q-VLAN-Editor** für Administratoren (Access/Trunk, bis zu 16 VLANs)
- **Dashboard-Panel** in der Seitenleiste: Übersicht, Port-Frontansicht, Einstellungen pro Port, sieben Farbschemata, Hell/Dunkel, Deutsch und Englisch
- **Lovelace-Karte** mit Editor in der Oberfläche
- Änderungen erfordern einen Home-Assistant-**Administrator**, auf dem Server geprüft (nicht nur im Browser versteckt)
- Passwörter, Sitzungs-IDs, Seriennummern und MAC-Adressen erscheinen weder im Log noch in der Diagnose

## Installation

**HACS:** HACS öffnen → nach *Goalake Amitres PoE Switch* suchen → herunterladen → Home Assistant neu starten.

Findet die Suche nichts, füge es zuerst als benutzerdefiniertes Repository hinzu: HACS → drei Punkte → *Benutzerdefinierte Repositories* →
`https://github.com/sphings79/ha-goalake-amitres-poe-switch` als *Integration*.

**Manuell:** `custom_components/goalake_poe_switch` in den Ordner `custom_components` deiner Home Assistant kopieren und neu starten.

Benötigt Home Assistant 2025.9 oder neuer (entwickelt und getestet mit 2026.10 und 2026.11).

## Einrichtung

1. Stelle den **Modus-Schalter am Gerät auf „Web"**. Die **Port-Isolation muss ausgeschaltet** sein.
2. Vergib zuerst in der Weboberfläche des Switches ein Passwort (Adresse im Browser öffnen).
3. *Einstellungen → Geräte & Dienste → Integration hinzufügen → Goalake Amitres PoE Switch*.
4. Den Switch aus der Liste wählen (oder seine Adresse eintippen) und das Web-Passwort eingeben.

Ein später gefundener Switch erscheint als entdecktes Gerät. Das Abfrageintervall (Standard 30 s) stellst du in den Optionen ein.

### Passwort ändern

Wenn du das Passwort in der Weboberfläche des Switches änderst, **melde dich ab, einmal mit dem neuen Passwort an und wieder ab**. Erst dann klappt die Anmeldung der Integration mit dem neuen Passwort.

### Nur eine Anmeldung gleichzeitig

Der Switch akzeptiert **nur eine Sitzung gleichzeitig**. Die Integration hält ihre Sitzung offen, deshalb lehnt die Weboberfläche des Switches einen Login im Browser
(„Netzwerk abnormal") ab, solange Home Assistant verbunden ist. Nutze stattdessen Panel und Karte oder deaktiviere den Integrationseintrag kurz.
Ist beim Start von Home Assistant noch jemand anderes angemeldet, wird die Einrichtung automatisch wiederholt.

## Dashboard-Panel

![Port-Ansicht](docs/images/panel-device.png)

Der Seitenleisten-Eintrag **PoE Switch** zeigt alle Switches, die Ports mit Link, Geschwindigkeit und PoE-Leistung sowie Steuerelemente pro Port. Ansehen darf jeder,
ändern nur Administratoren. Farbschema, Hell/Dunkel und Sprache werden pro Benutzer gespeichert.

| | |
|---|---|
| ![Hell](docs/images/panel-device-light.png) | ![Einstellungen](docs/images/panel-settings.png) |

## VLAN (802.1Q)

![VLAN-Editor](docs/images/panel-vlan.png)

Die Ansicht **VLAN** im Panel sehen nur Administratoren.

> **Voraussetzung:** Die **Port-Isolation am Gerät muss ausgeschaltet** sein (Modus-Schalter auf „Web"). Sonst sind die Ports unabhängig von
> den VLAN-Einstellungen voneinander getrennt.
>
> **Warnung:** Eine falsche VLAN-Einstellung kann den Switch und die Geräte dahinter unerreichbar machen. Dann hilft nur ein Zurücksetzen am Gerät.
>
> **Zurücksetzen am Gerät** (laut Anleitung): Den Modus-Schalter bei Stellung „Web“ auf „Cloud“ und innerhalb von 1 Sekunde
> zurück auf „Web“ schalten. Der Switch startet mit Werkseinstellungen neu, **alle** Einstellungen gehen verloren.

- **VLAN 1** ist das Standard-VLAN: Ab Werk liegen alle Ports darin. Der Switch ist **nur über VLAN 1** verwaltbar.
- Bis zu 16 weitere VLANs mit den IDs 2 bis 4094.
- Der **Porttyp gilt für den ganzen Port**: *Access* = untagged, genau ein VLAN. *Trunk* = trägt **alle** am Switch angelegten VLANs, VLAN 1
  untagged, die anderen tagged. Ein VLAN, das nicht in der Liste steht, kommt nicht durch: Lege es an, auch wenn kein Access-Port es nutzt.
  Ein Trunk lässt sich nicht auf bestimmte VLANs begrenzen, und eine PVID-Einstellung hat der Switch nicht.
- Sobald es ein VLAN gibt, muss mindestens ein Port Trunk sein.
- **LAN1 und LAN2** lassen sich nie als Access-Port in ein anderes VLAN legen. Erreichst du den Switch über einen nummerierten Port, nimm
  diesen Port in kein anderes VLAN: Davor schützt der Editor nicht.
- Änderungen sammelst du zuerst, prüfst die Zusammenfassung und bestätigst. Geschrieben wird einmal, danach liest die Integration zur Kontrolle zurück.
- VLAN-Namen speichert Home Assistant, nicht der Switch.
- Nutzt der Switch MTU-VLAN oder portbasiertes VLAN, wird nur der Modus angezeigt. Ein Wechsel auf 802.1Q löscht diese Konfiguration.

## Lovelace-Karte

![Karte](docs/images/card-light.png)

Im Karten-Dialog *PoE Switch* wählen. Der Editor bietet Switch, Titel, die angezeigten Ports, ob PoE auf der Karte geschaltet werden darf (nur Administratoren)
ob die Portnamen angezeigt werden und ein Farbschema (Standard: folgt deinem Theme).

Portnamen (z. B. *Küche Access Point*) vergeben Administratoren im Dashboard auf der Detailseite des Ports. Sie werden in Home Assistant gespeichert
und im Dashboard angezeigt; auf der Karte erscheinen sie nur, wenn *Portnamen anzeigen* eingeschaltet ist.

```yaml
type: custom:goalake-poe-switch-card
entry_id: <Config-Entry-ID, setzt der Editor>
interactive: true
show_names: true
ports: ["1", "2", "3"]
scheme: cockpit
```

## Support-Datei und andere Modelle

Etwas stimmt nicht, oder dein Switch-Modell ist nicht als getestet aufgeführt (z. B. vertauschte Portnummern)? Eröffne ein Issue und hänge die Support-Datei an:
**Einstellungen → Geräte & Dienste → Goalake Amitres PoE Switch → drei Punkte neben dem Switch → Diagnose herunterladen**.
Sie enthält Modell, Firmware, Port-Layout und die Rohantwort des Switches, aber kein Passwort, keine IP- und MAC-Adresse und keine Seriennummer.
Deine Port- und VLAN-Namen sind nicht enthalten. Alles Weitere sagt das Issue-Formular.

## Entitäten

| Entität | Pro | Standard |
|---|---|---|
| Eingangsspannung, PoE-Gesamtleistung, Temperatur | Switch | an |
| Cloud-Verbindung | Switch | an (Diagnose) |
| Link, Geschwindigkeit, Sende-/Empfangsrate | Port (auch LAN1/LAN2) | an |
| PoE-Leistung | PoE-Port | an |
| PoE an/aus, Extend | PoE-Port | an |
| Port-Modus, Priorität, Upload-/Download-Limit, Flusssteuerung, Neustart | PoE-Port | aus |
| LLDP, Storm-Control, PoE-Watchdog, Auto-Extend | Switch | an |
| Warnschwelle, Neustart | Switch | Neustart aus |

Die Ports heißen wie auf dem Gehäuse aufgedruckt (1 bis 8, LAN1, LAN2). **Schreiben ist auf die PoE-Ports begrenzt**: Ein falscher Wert an einem Uplink könnte die
Verbindung zum Switch kappen. Die einzige Ausnahme ist der VLAN-Editor mit seinem eigenen Schutz (siehe oben).

## Sicherheitshinweise

- Der Switch spricht nur unverschlüsseltes HTTP. Stelle ihn in ein Management-Netz oder -VLAN, das nur Home Assistant und Administratoren erreichen.
- Das Passwort liegt wie bei jeder Integration im Config Entry von Home Assistant.
- Die Diagnose verbirgt Passwort, Host, MAC, Seriennummer und Netzwerkeinstellungen.

## Nicht enthalten

Bearbeiten von MTU-VLAN und portbasiertem VLAN, Loop-Erkennung, einen einzelnen Port ganz abschalten, Firmware-Update, Passwortwechsel, Backups, Cloud-Zugriff.

## Fehlersuche

| Meldung | Bedeutung |
|---|---|
| „Der Switch hat die Verbindung nicht angenommen ..." | Eine andere Sitzung ist aktiv (Browser?) oder der Switch startet neu. Wird automatisch wiederholt. |
| „Der Switch hat das Passwort abgelehnt." | Falsches Passwort, oder das Passwort wurde geändert, ohne das beschriebene Abmelden / Anmelden / Abmelden. Home Assistant bietet eine erneute Anmeldung an. |
| Der Switch ist gar nicht erreichbar | Prüfe, ob der Modus-Schalter am Gerät auf „Web" steht. |
| Geräte an den Ports erreichen sich nicht | Prüfe, ob die Port-Isolation am Gerät ausgeschaltet ist, und die VLAN-Einstellungen. |
| Im Hinzufügen-Dialog wird nichts gefunden | Die Suche braucht Home Assistant im selben Netzsegment (kein NAT, kein VLAN ohne Multicast). Gib stattdessen die Adresse ein. |

## Entwicklung

```bash
python3 -m venv .venv && .venv/bin/pip install -r requirements-dev.txt
scripts/test.sh                      # alle Tests
cd frontend && npm install && npm run build   # Panel- und Karten-Bundle neu bauen (eingecheckt)
scripts/dev-ha.sh start              # lokale Home Assistant in Docker mit Mock-Switch
scripts/make_screenshots.sh          # Screenshots aus Beispieldaten
```

Das Protokoll steht in [docs/protocol.md](docs/protocol.md). `dev-sim/` enthält einen Mock-Switch und Lese-/Schreib-Proben für ein echtes Gerät.

## Unterstützen

Wenn dir die Integration nützt, gib dem Repository bitte einen **Stern auf GitHub**: So finden andere sie leichter. Du kannst mir auch
[einen Kaffee spendieren](https://buymeacoffee.com/sphings).

## Lizenz

[MIT](LICENSE)
