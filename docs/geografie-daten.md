# Daten für die neuen Fächer

## Geografie: Quellen und Lizenzen
| Inhalt | Quelle | Lizenz |
|---|---|---|
| Einwohner, BIP (meist 2025) | Weltbank, über github.com/datasets (`population`, `gdp`) | CC BY 4.0 |
| Fläche, Nachbarländer | GeoNames (Python-Paket `geonamescache`) | CC BY 4.0 |
| Ländergrenzen | Natural Earth 1:10m, deutsche Sicht (`ne_10m_admin_0_countries_deu`) | gemeinfrei |
| Umrisse der Bundesländer | Natural Earth 1:10m (`ne_10m_admin_1_states_provinces`) | gemeinfrei |
| Einwohner 2025 und Fläche 2023 der Bundesländer | Statistikportal des Bundes und der Länder | Quellenangabe |
| Flaggen | flag-icons 7.10.0 (npm) | MIT, `app/assets/flags/LICENSE` |

Weltbank, GeoNames und Statistikportal verlangen eine Quellenangabe. Sie steht unten auf `app/geografie.html` und muss dort bleiben.

## Festlegungen
- 196 Länder: 193 UN-Mitglieder, dazu Vatikanstadt, Palästina und Kosovo. Taiwan ist auf dem Globus zu sehen, wird aber nicht abgefragt.
- Hauptstädte mit umstrittenem oder unklarem Status (`q: 0`, zum Beispiel Israel und Palästina) kommen nicht im Hauptstadt-Quiz vor, der Steckbrief erklärt warum.
- Einige Flächen sind in GeoNames veraltet und stehen von Hand in `AREA` in `tools/geo/build-geo.py`.
- Hauptstädte sind mit GeoNames gegengeprüft. Äquatorialguinea ist seit Januar 2026 Ciudad de la Paz.

## Neu bauen (einmal im Jahr, wenn die Weltbank neue Zahlen veröffentlicht)
1. Quelldateien in einen Ordner `SRC` außerhalb des Repos legen (Liste oben in `build-geo.py`).
2. `python3 tools/geo/build-geo.py SRC`, danach `python3 tools/geo/shrink-flags.py`.
3. `node tools/subjects-qa.js` und `SOR_LANG=en node tools/subjects-qa.js`.
4. Jahreszahl unten auf `app/geografie.html` prüfen, Cache-Version in `sw.js` erhöhen.

## Periodensystem
- `app/data/elements.js` entsteht mit `python3 tools/build-elements.py` (Zahlenwerte: `mendeleev`, MIT). Deutsche Namen und Alltagsbeispiele sind von Hand geschrieben.

## Geschichte
- `app/data/history.js`: 91 Ereignisse für Zeitstrahl und Spiele. `k` verweist auf das Kapitel, `ca: 1` kennzeichnet ungefähre Jahre, `still: 1` hält ernste Ereignisse aus den Spielen heraus.
- `app/data/history/*.js`: 48 Kapitel. Der Aufbau steht oben in `altertum.js`. In jeder Frage ist die erste Antwort die richtige, gemischt wird erst im Spiel.
- Kapitelliste mit Klasse und Titel: `app/data/subjects.js`. Neue Kapitel nur hinten anhängen, sonst verschieben sich die Kennungen `K-GES-1` und so weiter und damit gespeicherte Sterne.
- Maßstab für die Klassen: „Grundlegende Daten und Begriffe“ im LehrplanPLUS Geschichte, Gymnasium Bayern (Historisches Forum Bayern, Stand 7. April 2025).
- Kapitel zur Gegenwart (`global`, `nahost`, `europa`) einmal im Jahr auf Aktualität prüfen.

## Neues Fach anlegen
1. Themen mit eigener Kennung in `app/data/subjects.js` eintragen (`K-XXX-1` und so weiter), sie gelten dann für Sterne, Konto und Aufträge.
2. Seite anlegen und Aufgaben als Funktion `ctx => Aufgabe` an `SOR_ROUND.page` geben. Arten: `choice`, `text`, `order`, `custom`.
3. Kachel in `app/faecher.html`, Eintrag in `sw.js` und Prüfung in `tools/subjects-qa.js` ergänzen.
