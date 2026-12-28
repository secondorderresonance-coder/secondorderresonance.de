#!/usr/bin/env python3
"""Baut app/data/elements.js. Zahlenwerte: mendeleev (pip, MIT). Deutsche Namen und Einordnung von Hand. Aufruf im Repo-Ordner."""
import json, math
from mendeleev.fetch import fetch_table
DE = "Wasserstoff Helium Lithium Beryllium Bor Kohlenstoff Stickstoff Sauerstoff Fluor Neon Natrium Magnesium Aluminium Silicium Phosphor Schwefel Chlor Argon Kalium Calcium Scandium Titan Vanadium Chrom Mangan Eisen Cobalt Nickel Kupfer Zink Gallium Germanium Arsen Selen Brom Krypton Rubidium Strontium Yttrium Zirconium Niob Molybdän Technetium Ruthenium Rhodium Palladium Silber Cadmium Indium Zinn Antimon Tellur Iod Xenon Caesium Barium Lanthan Cer Praseodym Neodym Promethium Samarium Europium Gadolinium Terbium Dysprosium Holmium Erbium Thulium Ytterbium Lutetium Hafnium Tantal Wolfram Rhenium Osmium Iridium Platin Gold Quecksilber Thallium Blei Bismut Polonium Astat Radon Francium Radium Actinium Thorium Protactinium Uran Neptunium Plutonium Americium Curium Berkelium Californium Einsteinium Fermium Mendelevium Nobelium Lawrencium Rutherfordium Dubnium Seaborgium Bohrium Hassium Meitnerium Darmstadtium Roentgenium Copernicium Nihonium Flerovium Moscovium Livermorium Tenness Oganesson".split()
USE = {1: ("Raketentreibstoff, Brennstoffzelle", "Rocket fuel, fuel cells"), 2: ("Ballons, Kühlmittel für MRT-Magnete", "Balloons, coolant for MRI magnets"), 3: ("Akkus in Handys und E-Autos", "Batteries in phones and electric cars"), 6: ("Grundlage allen Lebens, Diamant, Bleistiftmine", "Basis of all life, diamond, pencil lead"), 7: ("78 % der Luft, Dünger", "78 % of the air, fertiliser"), 8: ("21 % der Luft, nötig zum Atmen", "21 % of the air, needed to breathe"), 9: ("Zahnpasta, Antihaftpfannen", "Toothpaste, non-stick pans"), 10: ("Leuchtreklame", "Neon signs"), 11: ("Bestandteil von Kochsalz", "Part of table salt"), 12: ("Leichtbau, Blattgrün", "Lightweight parts, chlorophyll"), 13: ("Dosen, Flugzeuge, Fahrräder", "Cans, aircraft, bicycles"), 14: ("Computerchips, Solarzellen, Sand", "Computer chips, solar cells, sand"), 15: ("Streichholzschachtel, Dünger, Knochen", "Matchboxes, fertiliser, bones"), 16: ("Autoreifen, Schwefelsäure", "Car tyres, sulfuric acid"), 17: ("Wasser im Schwimmbad, Kochsalz", "Swimming pool water, table salt"), 18: ("Schutzgas beim Schweißen", "Shielding gas for welding"), 19: ("Dünger, wichtig für Nerven und Muskeln", "Fertiliser, vital for nerves and muscles"), 20: ("Knochen, Zähne, Kalkstein", "Bones, teeth, limestone"), 22: ("Implantate, Flugzeugbau", "Implants, aircraft"), 24: ("Rostfreier Stahl, Verchromen", "Stainless steel, chrome plating"), 26: ("Stahl, roter Blutfarbstoff", "Steel, red blood pigment"), 27: ("Akkus, blaue Farbe", "Batteries, blue pigment"), 28: ("Münzen, Akkus, Edelstahl", "Coins, batteries, stainless steel"), 29: ("Stromkabel, Wasserrohre, Münzen", "Electric cables, water pipes, coins"), 30: ("Verzinken gegen Rost", "Galvanising against rust"), 35: ("Flammschutzmittel", "Flame retardants"), 47: ("Schmuck, bester Stromleiter", "Jewellery, best electrical conductor"), 50: ("Lötzinn, Konservendosen", "Solder, tin cans"), 53: ("Schilddrüse, Desinfektion", "Thyroid gland, disinfection"), 54: ("Autoscheinwerfer", "Car headlights"), 55: ("Atomuhren", "Atomic clocks"), 60: ("Starke Magnete in Elektromotoren", "Strong magnets in electric motors"), 74: ("Glühdraht, Bohrer", "Light bulb filament, drills"), 78: ("Abgaskatalysator, Schmuck", "Catalytic converters, jewellery"), 79: ("Schmuck, Elektronik", "Jewellery, electronics"), 80: ("Früher in Thermometern, giftig", "Formerly in thermometers, toxic"), 82: ("Autobatterie, Strahlenschutz, giftig", "Car battery, radiation shielding, toxic"), 88: ("Früher in Leuchtfarbe, stark radioaktiv", "Formerly in glowing paint, highly radioactive"), 92: ("Brennstoff in Kernkraftwerken", "Fuel in nuclear power plants"), 94: ("Energiequelle für Raumsonden", "Power source for space probes")}
# Bekanntheit: 1 Mittelstufe, 2 Oberstufe, 3 alle
L1 = {1, 2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 26, 29, 30, 35, 47, 50, 53, 79, 80, 82}
L2 = L1 | {4, 5, 22, 24, 25, 27, 28, 32, 33, 34, 36, 37, 38, 46, 48, 51, 54, 55, 56, 74, 78, 83, 84, 86, 87, 88, 92, 94}
def cat(z, g, p):
    if 57 <= z <= 71: return "la"
    if 89 <= z <= 103: return "ac"
    if z >= 109 : return "un"
    if g == 18: return "ng"
    if g == 17: return "ha"
    if g == 1 and z > 1: return "ak"
    if g == 2: return "ea"
    if z in (1, 6, 7, 8, 15, 16, 34): return "nm"
    if z in (5, 14, 32, 33, 51, 52): return "hm"
    if 3 <= g <= 12: return "um"
    return "me"
t = fetch_table("elements"); out = []
assert len(DE) == 118 == len(t)
for _, e in t.sort_values("atomic_number").iterrows():
    z = int(e.atomic_number); fblock = 57 <= z <= 71 or 89 <= z <= 103
    g = 0 if fblock else int(e.group_id); p = int(e.period)
    en = {"Aluminum": "Aluminium", "Cesium": "Caesium"}.get(e["name"], e["name"]).capitalize()
    w = e.atomic_weight; r = {"z": z, "s": e.symbol, "de": DE[z - 1], "en": en, "g": g, "p": p, "k": cat(z, g, p), "m": round(float(w), 3) if not e.is_radioactive or z in (83, 90, 91, 92) else int(round(float(w))), "lv": 1 if z in L1 else 2 if z in L2 else 3}
    if e.is_radioactive and z not in (83,): r["r"] = 1
    y = e.discovery_year
    if y == y and y: r["y"] = int(y)
    if z in USE: r["u"] = list(USE[z])
    out.append(r)
open("app/data/elements.js", "w", encoding="utf8").write("/* 118 Elemente. Erzeugt von tools/build-elements.py. z Ordnungszahl, s Symbol, g Gruppe (0 = Lanthanoid/Actinoid), p Periode, k Kategorie, m Atommasse in u, r radioaktiv, y Entdeckungsjahr, u Verwendung, lv Bekanntheit */\nwindow.SOR_ELEMENTS=[\n" + ",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in out) + "\n];\n")
print(len(out)); print([(r["s"], r["de"], r["g"], r["p"], r["k"], r["m"]) for r in out][:0])
print([(r["de"], r["en"]) for r in out if r["de"][:2].lower() != r["en"][:2].lower()])
print("radioaktiv", [r["s"] for r in out if r.get("r")]); print("Masse", [(r["s"], r["m"]) for r in out if r["z"] in (1, 6, 17, 26, 29, 43, 82, 92, 94, 118)])
