#!/usr/bin/env python3
"""Baut app/data/geo-data.js, app/data/geo-shapes.js, app/data/geo-germany.js und kopiert die Flaggen.
Quellen (alle in einem Ordner SRC, siehe docs/geografie-daten.md):
  population.csv, gdp.csv            Weltbank (github.com/datasets), CC BY 4.0
  ne_10m_admin_0_countries_deu       Natural Earth, deutsche Sicht der Grenzen, gemeinfrei
  ne_10m_admin_1_states_provinces    Natural Earth, gemeinfrei
  geonamescache (pip)                GeoNames, CC BY 4.0: Fläche, Nachbarländer, Hauptstadt (Gegenprobe)
  fi/flags/4x3                       flag-icons (npm), MIT
Aufruf: python3 tools/geo/build-geo.py SRC   (braucht mapshaper unter SRC/ms/node_modules und svgo unter SRC/svgo)
"""
import csv, json, os, re, subprocess, sys, shutil, unicodedata
import geonamescache
SRC, OUT = sys.argv[1], os.path.join(os.path.dirname(__file__), "..", "..")
# iso3 | Hauptstadt deutsch | Hauptstadt englisch | Kontinent | Stufe (1 bekannt, 2 mittel, 3 schwer)
CAP = """
AFG|Kabul|Kabul|AS|2;AGO|Luanda|Luanda|AF|2;ALB|Tirana|Tirana|EU|1;AND|Andorra la Vella|Andorra la Vella|EU|2;ARE|Abu Dhabi|Abu Dhabi|AS|2;ARG|Buenos Aires|Buenos Aires|SA|1;ARM|Jerewan|Yerevan|AS|3;ATG|Saint John’s|Saint John’s|NA|3;AUS|Canberra|Canberra|OC|1;AUT|Wien|Vienna|EU|1;AZE|Baku|Baku|AS|2
BDI|Gitega|Gitega|AF|3;BEL|Brüssel|Brussels|EU|1;BEN|Porto-Novo|Porto-Novo|AF|3;BFA|Ouagadougou|Ouagadougou|AF|3;BGD|Dhaka|Dhaka|AS|2;BGR|Sofia|Sofia|EU|1;BHR|Manama|Manama|AS|3;BHS|Nassau|Nassau|NA|2;BIH|Sarajevo|Sarajevo|EU|1;BLR|Minsk|Minsk|EU|1;BLZ|Belmopan|Belmopan|NA|3;BOL|Sucre|Sucre|SA|2;BRA|Brasília|Brasília|SA|1;BRB|Bridgetown|Bridgetown|NA|3;BRN|Bandar Seri Begawan|Bandar Seri Begawan|AS|3;BTN|Thimphu|Thimphu|AS|3;BWA|Gaborone|Gaborone|AF|3
CAF|Bangui|Bangui|AF|3;CAN|Ottawa|Ottawa|NA|1;CHE|Bern|Bern|EU|1;CHL|Santiago de Chile|Santiago|SA|1;CHN|Peking|Beijing|AS|1;CIV|Yamoussoukro|Yamoussoukro|AF|3;CMR|Yaoundé|Yaoundé|AF|3;COD|Kinshasa|Kinshasa|AF|2;COG|Brazzaville|Brazzaville|AF|3;COL|Bogotá|Bogotá|SA|1;COM|Moroni|Moroni|AF|3;CPV|Praia|Praia|AF|3;CRI|San José|San José|NA|2;CUB|Havanna|Havana|NA|1;CYP|Nikosia|Nicosia|EU|2;CZE|Prag|Prague|EU|1
DEU|Berlin|Berlin|EU|1;DJI|Dschibuti|Djibouti|AF|3;DMA|Roseau|Roseau|NA|3;DNK|Kopenhagen|Copenhagen|EU|1;DOM|Santo Domingo|Santo Domingo|NA|2;DZA|Algier|Algiers|AF|2;ECU|Quito|Quito|SA|2;EGY|Kairo|Cairo|AF|1;ERI|Asmara|Asmara|AF|3;ESP|Madrid|Madrid|EU|1;EST|Tallinn|Tallinn|EU|1;ETH|Addis Abeba|Addis Ababa|AF|2;FIN|Helsinki|Helsinki|EU|1;FJI|Suva|Suva|OC|3;FRA|Paris|Paris|EU|1;FSM|Palikir|Palikir|OC|3
GAB|Libreville|Libreville|AF|3;GBR|London|London|EU|1;GEO|Tiflis|Tbilisi|AS|2;GHA|Accra|Accra|AF|2;GIN|Conakry|Conakry|AF|3;GMB|Banjul|Banjul|AF|3;GNB|Bissau|Bissau|AF|3;GNQ|Ciudad de la Paz|Ciudad de la Paz|AF|3;GRC|Athen|Athens|EU|1;GRD|Saint George’s|Saint George’s|NA|3;GTM|Guatemala-Stadt|Guatemala City|NA|2;GUY|Georgetown|Georgetown|SA|3;HND|Tegucigalpa|Tegucigalpa|NA|3;HRV|Zagreb|Zagreb|EU|1;HTI|Port-au-Prince|Port-au-Prince|NA|2;HUN|Budapest|Budapest|EU|1
IDN|Jakarta|Jakarta|AS|1;IND|Neu-Delhi|New Delhi|AS|1;IRL|Dublin|Dublin|EU|1;IRN|Teheran|Tehran|AS|1;IRQ|Bagdad|Baghdad|AS|1;ISL|Reykjavík|Reykjavík|EU|1;ISR|Jerusalem|Jerusalem|AS|2;ITA|Rom|Rome|EU|1;JAM|Kingston|Kingston|NA|2;JOR|Amman|Amman|AS|2;JPN|Tokio|Tokyo|AS|1;KAZ|Astana|Astana|AS|2;KEN|Nairobi|Nairobi|AF|1;KGZ|Bischkek|Bishkek|AS|3;KHM|Phnom Penh|Phnom Penh|AS|2;KIR|South Tarawa|South Tarawa|OC|3;KNA|Basseterre|Basseterre|NA|3;KOR|Seoul|Seoul|AS|1;KOS|Pristina|Pristina|EU|2;KWT|Kuwait-Stadt|Kuwait City|AS|2
LAO|Vientiane|Vientiane|AS|3;LBN|Beirut|Beirut|AS|2;LBR|Monrovia|Monrovia|AF|3;LBY|Tripolis|Tripoli|AF|2;LCA|Castries|Castries|NA|3;LIE|Vaduz|Vaduz|EU|2;LKA|Sri Jayewardenepura Kotte|Sri Jayewardenepura Kotte|AS|3;LSO|Maseru|Maseru|AF|3;LTU|Vilnius|Vilnius|EU|1;LUX|Luxemburg|Luxembourg|EU|1;LVA|Riga|Riga|EU|1;MAR|Rabat|Rabat|AF|1;MCO|Monaco|Monaco|EU|2;MDA|Chișinău|Chișinău|EU|2;MDG|Antananarivo|Antananarivo|AF|2;MDV|Malé|Malé|AS|3;MEX|Mexiko-Stadt|Mexico City|NA|1;MHL|Majuro|Majuro|OC|3;MKD|Skopje|Skopje|EU|2;MLI|Bamako|Bamako|AF|2;MLT|Valletta|Valletta|EU|2;MMR|Naypyidaw|Naypyidaw|AS|3;MNE|Podgorica|Podgorica|EU|2;MNG|Ulaanbaatar|Ulaanbaatar|AS|2;MOZ|Maputo|Maputo|AF|2;MRT|Nouakchott|Nouakchott|AF|3;MUS|Port Louis|Port Louis|AF|3;MWI|Lilongwe|Lilongwe|AF|3;MYS|Kuala Lumpur|Kuala Lumpur|AS|2
NAM|Windhoek|Windhoek|AF|2;NER|Niamey|Niamey|AF|3;NGA|Abuja|Abuja|AF|1;NIC|Managua|Managua|NA|3;NLD|Amsterdam|Amsterdam|EU|1;NOR|Oslo|Oslo|EU|1;NPL|Kathmandu|Kathmandu|AS|2;NRU|Yaren|Yaren|OC|3;NZL|Wellington|Wellington|OC|1;OMN|Maskat|Muscat|AS|2;PAK|Islamabad|Islamabad|AS|1;PAN|Panama-Stadt|Panama City|NA|2;PER|Lima|Lima|SA|1;PHL|Manila|Manila|AS|1;PLW|Ngerulmud|Ngerulmud|OC|3;PNG|Port Moresby|Port Moresby|OC|3;POL|Warschau|Warsaw|EU|1;PRK|Pjöngjang|Pyongyang|AS|2;PRT|Lissabon|Lisbon|EU|1;PRY|Asunción|Asunción|SA|2;PSE|Ramallah|Ramallah|AS|3;QAT|Doha|Doha|AS|2
ROU|Bukarest|Bucharest|EU|1;RUS|Moskau|Moscow|EU|1;RWA|Kigali|Kigali|AF|3;SAU|Riad|Riyadh|AS|1;SDN|Khartum|Khartoum|AF|2;SEN|Dakar|Dakar|AF|2;SGP|Singapur|Singapore|AS|2;SLB|Honiara|Honiara|OC|3;SLE|Freetown|Freetown|AF|3;SLV|San Salvador|San Salvador|NA|3;SMR|San Marino|San Marino|EU|2;SOM|Mogadischu|Mogadishu|AF|2;SRB|Belgrad|Belgrade|EU|1;SSD|Juba|Juba|AF|3;STP|São Tomé|São Tomé|AF|3;SUR|Paramaribo|Paramaribo|SA|3;SVK|Bratislava|Bratislava|EU|1;SVN|Ljubljana|Ljubljana|EU|1;SWE|Stockholm|Stockholm|EU|1;SWZ|Mbabane|Mbabane|AF|3;SYC|Victoria|Victoria|AF|3;SYR|Damaskus|Damascus|AS|2
TCD|N’Djamena|N’Djamena|AF|3;TGO|Lomé|Lomé|AF|3;THA|Bangkok|Bangkok|AS|1;TJK|Duschanbe|Dushanbe|AS|3;TKM|Aschgabat|Ashgabat|AS|3;TLS|Dili|Dili|AS|3;TON|Nukuʻalofa|Nukuʻalofa|OC|3;TTO|Port of Spain|Port of Spain|NA|3;TUN|Tunis|Tunis|AF|1;TUR|Ankara|Ankara|AS|1;TUV|Funafuti|Funafuti|OC|3;TZA|Dodoma|Dodoma|AF|2;UGA|Kampala|Kampala|AF|2;UKR|Kiew|Kyiv|EU|1;URY|Montevideo|Montevideo|SA|2;USA|Washington, D.C.|Washington, D.C.|NA|1;UZB|Taschkent|Tashkent|AS|3;VAT|Vatikanstadt|Vatican City|EU|2;VCT|Kingstown|Kingstown|NA|3;VEN|Caracas|Caracas|SA|1;VNM|Hanoi|Hanoi|AS|1;VUT|Port Vila|Port Vila|OC|3;WSM|Apia|Apia|OC|3;YEM|Sanaa|Sanaa|AS|3;ZAF|Pretoria|Pretoria|AF|1;ZMB|Lusaka|Lusaka|AF|3;ZWE|Harare|Harare|AF|2
"""
# Anmerkungen zur Hauptstadt; q=0 heißt: nicht im Hauptstadt-Quiz (Status umstritten oder kein offizieller Ort)
NOTE = {
 "BOL": (1, "Regierungssitz ist La Paz.", "The seat of government is La Paz."), "NLD": (1, "Regierungssitz ist Den Haag.", "The seat of government is The Hague."),
 "BEN": (1, "Regierungssitz ist Cotonou.", "The seat of government is Cotonou."), "CIV": (1, "Größte Stadt und Regierungssitz ist Abidjan.", "The largest city and seat of government is Abidjan."),
 "ZAF": (1, "Pretoria ist Sitz der Regierung, das Parlament tagt in Kapstadt.", "Pretoria is the seat of government, parliament meets in Cape Town."),
 "LKA": (1, "Das Parlament tagt in Kotte, größte Stadt ist Colombo.", "Parliament meets in Kotte, the largest city is Colombo."),
 "GNQ": (1, "Seit Januar 2026, vorher Malabo.", "Since January 2026, Malabo before that."), "IDN": (1, "Nusantara auf Borneo ist als neue politische Hauptstadt im Bau.", "Nusantara on Borneo is being built as the new political capital."),
 "NRU": (0, "Nauru hat keine offizielle Hauptstadt, Yaren ist Regierungssitz.", "Nauru has no official capital, Yaren is the seat of government."),
 "ISR": (0, "Der Status von Jerusalem ist international umstritten, die meisten Botschaften liegen in Tel Aviv.", "The status of Jerusalem is internationally disputed, most embassies are in Tel Aviv."),
 "PSE": (0, "Ramallah ist Verwaltungssitz, beansprucht wird Ostjerusalem.", "Ramallah is the administrative seat, East Jerusalem is claimed as capital."),
 "YEM": (1, "Die international anerkannte Regierung sitzt in Aden.", "The internationally recognised government is based in Aden."),
}
NAME = {"CHN": ("China", "China"), "COD": ("DR Kongo", "DR Congo"), "COG": ("Republik Kongo", "Republic of the Congo"), "CYP": ("Zypern", "Cyprus"), "FSM": ("Mikronesien", "Micronesia"), "USA": ("USA", "United States"), "CZE": ("Tschechien", "Czechia"), "TUR": ("Türkei", "Türkiye"), "BHS": ("Bahamas", "Bahamas"), "GMB": ("Gambia", "Gambia"), "TLS": ("Osttimor", "Timor-Leste"), "CPV": ("Kap Verde", "Cabo Verde"), "TWN": ("Taiwan", "Taiwan"), "CIV": ("Elfenbeinküste", "Côte d’Ivoire")}
# Flächen, bei denen GeoNames veraltet ist oder Gebiete anders zählt (km², gerundet, amtliche Werte bzw. CIA World Factbook)
AREA = {"SAU": 2149690, "PAK": 796095, "OMN": 309500, "BTN": 38394, "GMB": 11300, "STP": 964, "BHR": 786, "JOR": 89342, "NPL": 147181, "MCO": 2.08, "VAT": 0.49, "WSM": 2842, "PAN": 75417, "PHL": 300000, "BWA": 581730, "DEU": 357684, "USA": 9833517, "CHN": 9596960, "KOS": 10887}
last = lambda f: {r["Country Code"]: (int(r["Year"]), float(r["Value"])) for r in csv.DictReader(open(os.path.join(SRC, f)))}
pop, gdp = last("population.csv"), last("gdp.csv")
gn = {c["iso3"]: c for c in geonamescache.GeonamesCache().get_countries().values()}
a2 = {c["iso"]: c["iso3"] for c in gn.values()}
feats = json.load(open(os.path.join(SRC, "ne_10m_admin_0_countries_deu.geojson")))["features"]
rows, bad = [r.split("|") for r in re.split(r"[;\n]", CAP.strip()) if r], []
quiz = {r[0] for r in rows}; assert len(rows) == len(quiz) == 196, len(rows)
prop = {}
for f in feats:
    q = f["properties"]; k = q["ISO_A3_EH"] if q["ISO_A3_EH"] != "-99" else q["ADM0_A3"]
    main = k not in quiz or q["NAME_EN"] not in ("Ashmore and Cartier Islands", "Australian Indian Ocean Territories", "Coral Sea Islands", "Brazilian Island", "Clipperton Island")
    f["properties"] = {"i": k if main else k, "de": NAME.get(k, (q["NAME_DE"], 0))[0], "en": NAME.get(k, (0, q["NAME_EN"]))[1]}
    if main: prop[k] = q
norm = lambda s: re.sub(r"[^a-z]", "", unicodedata.normalize("NFD", s).encode("ascii", "ignore").decode().lower())
out = []
XK = {"KOS": "XKX"}
nbs = {}
for r in rows:
    k = r[0]; g = gn.get(XK.get(k, k)); nbs[k] = sorted({{"XKX": "KOS"}.get(a2.get(x), a2.get(x)) for x in (g["neighbours"].split(",") if g and g["neighbours"] else [])} & quiz)
for k in nbs:
    for n in nbs[k]:
        if k not in nbs[n]: bad.append(f"Nachbarschaft einseitig: {k}-{n}")
for k, cde, cen, ct, lv in rows:
    q, g, wb = prop[k], gn.get(XK.get(k, k)), XK.get(k, k)
    if g and norm(g["capital"]) not in (norm(cen), norm(cde)): bad.append(f"Hauptstadt {k}: {cen} | GeoNames {g['capital']}")
    p = pop.get(wb, (0, 900) if k == "VAT" else None); y = gdp.get(wb)
    if y and y[0] < 2022: y = None
    e = {"i": k, "f": {"KOS": "xk"}.get(k, g["iso"].lower() if g else ""), "de": NAME.get(k, (q["NAME_DE"],))[0], "en": NAME.get(k, (0, q["NAME_EN"].replace("The ", "")))[1], "ct": ct, "c": cde, "ce": cen, "lv": int(lv),
         "p": int(p[1]), "py": p[0], "a": AREA.get(k, g["areakm2"]), "ll": [round(q["LABEL_Y"], 1), round(q["LABEL_X"], 1)], "n": nbs[k]}
    if y: e["g"] = round(y[1] / 1e6); e["gy"] = y[0]
    if k in NOTE: e["q"] = NOTE[k][0]; e["cn"] = [NOTE[k][1], NOTE[k][2]]
    out.append(e)
out.sort(key=lambda e: norm(e["de"].replace("Ä", "A").replace("Ö", "O")))
print("\n".join(bad))
# Karten
tmp = os.path.join(SRC, "world.json"); json.dump({"type": "FeatureCollection", "features": feats}, open(tmp, "w"))
ms = os.path.join(SRC, "ms/node_modules/.bin/mapshaper"); topo = os.path.join(SRC, "world.topo.json")
subprocess.run([ms, "-i", tmp, "-filter", "i!=='BRT' && i!=='SCR' && i!=='PGA' && i!=='USG'", "-dissolve", "i", "copy-fields=de,en", "-simplify", "weighted", "interval=9km", "keep-shapes", "-clean", "-o", topo, "format=topojson", "quantization=36000", "id-field=i"], check=True, capture_output=True)
t = json.load(open(topo)); obj = list(t["objects"].values())[0]
world = {"t": t["transform"], "a": t["arcs"], "g": [[g["properties"]["i"] if "i" in g.get("properties", {}) else g["id"], g["properties"]["de"], g["properties"]["en"], g["arcs"] if g["type"] == "MultiPolygon" else [g["arcs"]]] for g in obj["geometries"] if g.get("arcs")]}
missing = quiz - {g[0] for g in world["g"]}; print("ohne Fläche (nur Punkt):", missing); assert missing <= {"VAT"}
js = lambda v: json.dumps(v, ensure_ascii=False, separators=(",", ":"))
def write(name, text): open(os.path.join(OUT, "app/data", name), "w", encoding="utf8").write(text); print(name, len(text) // 1024, "KB")
write("geo-shapes.js", "/* Ländergrenzen: Natural Earth 1:10m (gemeinfrei), deutsche Sicht, vereinfacht. Erzeugt von tools/geo/build-geo.py */\nwindow.SOR_GEO_SHAPES=" + js(world) + ";\n")
ST = """SH|Schleswig-Holstein|Kiel|2958519|15804.31;HH|Hamburg|Hamburg|1869473|755.09;NI|Niedersachsen|Hannover|8000826|47709.90;HB|Bremen|Bremen|706915|419.61;NW|Nordrhein-Westfalen|Düsseldorf|17986214|34112.65;HE|Hessen|Wiesbaden|6278594|21115.64;RP|Rheinland-Pfalz|Mainz|4123022|19857.96;BW|Baden-Württemberg|Stuttgart|11238761|35747.85;BY|Bayern|München|13245503|70541.77;SL|Saarland|Saarbrücken|1007342|2572.01;BE|Berlin|Berlin|3700577|891.12;BB|Brandenburg|Potsdam|2551889|29654.36;MV|Mecklenburg-Vorpommern|Schwerin|1573685|23294.83;SN|Sachsen|Dresden|4026599|18449.86;ST|Sachsen-Anhalt|Magdeburg|2120252|20554.84;TH|Thüringen|Erfurt|2078946|16202.39"""
EN = {"NI": "Lower Saxony", "NW": "North Rhine-Westphalia", "HE": "Hesse", "RP": "Rhineland-Palatinate", "BY": "Bavaria", "SN": "Saxony", "ST": "Saxony-Anhalt", "TH": "Thuringia", "MV": "Mecklenburg-Western Pomerania"}
CEN = {"BY": "Munich", "NI": "Hanover"}
states = [r.split("|") for r in ST.split(";")]; assert sum(int(s[3]) for s in states) == 83467117
sf = [f for f in json.load(open(os.path.join(SRC, "ne_10m_admin_1_states_provinces.geojson")))["features"] if f["properties"]["adm0_a3"] == "DEU"]
json.dump({"type": "FeatureCollection", "features": [{"type": "Feature", "properties": {"i": f["properties"]["iso_3166_2"][3:]}, "geometry": f["geometry"]} for f in sf]}, open(os.path.join(SRC, "de.json"), "w"))
subprocess.run([ms, "-i", os.path.join(SRC, "de.json"), "-proj", "+proj=lcc +lat_1=48.7 +lat_2=53.7 +lat_0=51 +lon_0=10.5", "-simplify", "weighted", "30%", "keep-shapes", "-clean", "-o", os.path.join(SRC, "de.svg"), "width=600", "id-field=i", "precision=0.1"], check=True, capture_output=True)
svg = open(os.path.join(SRC, "de.svg")).read(); vb = re.search(r'viewBox="([^"]+)"', svg).group(1)
paths = {}
for m in re.finditer(r'<path [^>]*>', svg):
    paths[re.search(r'id="([^"]+)"', m.group(0)).group(1)] = re.search(r' d="([^"]+)"', m.group(0)).group(1)
assert len(paths) == 16
write("geo-germany.js", "/* Bundesländer: Umrisse Natural Earth (gemeinfrei). Einwohner 2025 und Fläche 2023: Statistikportal des Bundes und der Länder. Erzeugt von tools/geo/build-geo.py */\nwindow.SOR_GERMANY=" + js({"viewBox": vb, "states": [{"i": s[0], "de": s[1], "en": EN.get(s[0], s[1]), "c": s[2], "ce": CEN.get(s[0], s[2]), "p": int(s[3]), "a": round(float(s[4])), "d": paths[s[0]]} for s in states]}) + ";\n")
write("geo-data.js", "/* 196 Staaten: 193 UN-Mitglieder, Vatikanstadt, Palästina, Kosovo. Erzeugt von tools/geo/build-geo.py\n * Einwohner und BIP: Weltbank (CC BY 4.0). Fläche und Nachbarn: GeoNames (CC BY 4.0), einzelne Flächen amtlich korrigiert.\n * Felder: i ISO-3, f Flaggendatei, de/en Name, ct Kontinent, c/ce Hauptstadt, q=0 nicht im Hauptstadt-Quiz, cn Anmerkung,\n * lv Bekanntheit 1 bis 3, p/py Einwohner und Jahr, a Fläche km², g/gy BIP in Mio. US-Dollar und Jahr, ll Lage, n Nachbarn */\nwindow.SOR_GEO={\"countries\":[\n" + ",\n".join(js(e) for e in out) + "\n]};\n")
# Flaggen (danach tools/geo/shrink-flags.py: große Wappen-Flaggen werden zu WebP)
fl = os.path.join(OUT, "app/assets/flags"); shutil.rmtree(fl, ignore_errors=True); os.makedirs(fl)
for e in out: shutil.copy(os.path.join(SRC, "fi/flags/4x3", e["f"] + ".svg"), fl)
subprocess.run([os.path.join(SRC, "svgo/node_modules/.bin/svgo"), "-q", "-f", fl, "--multipass", "-p", "1"], check=True)
sizes = sorted(((os.path.getsize(os.path.join(fl, x)), x) for x in os.listdir(fl)), reverse=True); print("Flaggen", len(sizes), sum(s for s, _ in sizes) // 1024, "KB", sizes[:6])
