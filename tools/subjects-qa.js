/*
 * Prüft Geografie-, Chemie- und Geschichtsdaten sowie alle Geografie-Spiele. Aufruf: node tools/subjects-qa.js [Runden]
 *  - 196 Länder, Hauptstadt und Name eindeutig, Flaggen vorhanden, Nachbarn gegenseitig, Zahlen plausibel
 *  - 16 Bundesländer, Summe der Einwohner und Fläche stimmt
 *  - Spiele: vier verschiedene Antworten, Lösung passt, Reihenfolgen eindeutig
 */
const fs = require("fs"), path = require("path"), vm = require("vm"), root = path.join(__dirname, "..");
const en = process.env.SOR_LANG === "en", errors = [], check = (c, m) => { if (!c) errors.push(m); };
const win = { $t: (d, e) => en ? e : d, SOR_I18N: { lang: en ? "en" : "de" }, localStorage: { getItem: () => null }, requestAnimationFrame: () => 0, document: { querySelector: () => null }, matchMedia: () => ({ matches: false }) }; win.window = win;
const ctx = vm.createContext(Object.assign(win, { console }));
for (const f of ["data/geo-data.js", "data/geo-shapes.js", "data/geo-germany.js", "data/elements.js", "data/history.js", "data/subjects.js", "modules/geo-globe.js", "modules/geo-games.js"]) vm.runInContext(fs.readFileSync(path.join(root, "app", f), "utf8"), ctx, { filename: f });
const C = win.SOR_GEO.countries, by = Object.fromEntries(C.map(c => [c.i, c]));
check(C.length === 196, "Länderzahl " + C.length);
for (const k of ["i", "de", "en"]) check(new Set(C.map(c => c[k])).size === 196, "doppelt: " + k);
const shapes = new Set(win.SOR_GEO_SHAPES.g.map(g => g[0]));
for (const c of C) {
    check(fs.existsSync(path.join(root, "app/assets/flags", c.f)), "Flagge fehlt " + c.f);
    check(shapes.has(c.i) || c.i === "VAT", "Umriss fehlt " + c.i);
    check(c.p > 500 && c.a > 0 && Math.abs(c.ll[0]) <= 90, "Werte " + c.i);
    if (c.g) { const k = c.g * 1e6 / c.p; check(k > 100 && k < 350000 && c.gy >= 2022, "BIP " + c.i + " " + k); }
    c.n.forEach(x => check(by[x] && by[x].n.includes(c.i), "Nachbar " + c.i + " " + x));
}
const S = win.SOR_GERMANY.states; check(S.length === 16, "Bundesländer"); check(S.reduce((s, x) => s + x.p, 0) === 83467117, "Einwohner Summe"); check(Math.abs(S.reduce((s, x) => s + x.a, 0) - 357684) < 10, "Fläche Summe");
const E = win.SOR_ELEMENTS; check(E.length === 118 && E.every((e, i) => e.z === i + 1), "Elemente"); check(new Set(E.map(e => e.s)).size === 118 && new Set(E.filter(e => e.g).map(e => e.g + "/" + e.p)).size === E.filter(e => e.g).length, "Elementplätze");
const H = win.SOR_HISTORY; check(new Set(H.events.map(e => e.y)).size === H.events.length, "Jahr doppelt"); H.events.forEach((e, i) => { const p = H.epochs.find(x => x.id === e.e); check(e.y >= p.from && e.y < p.to && (!i || e.y > H.events[i - 1].y), "Ereignis " + e.de); });
// Spiele
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, pick = a => a[Math.floor(Math.random() * a.length)];
const N = Number(process.argv[2]) || 300, F = win.SOR_GEO_FMT; let total = 0;
const strip = h => h.replace(/<[^>]+>/g, "").trim();
for (const key of win.SOR_SUBJECTS.of("geografie").map(t => t.key)) for (const region of ["W", "EU", "AS", "AF", "NA", "SA", "OC"]) for (const d of [1, 2, 3]) {
    const make = win.SOR_GEO_GAMES(key, region); let seen = {};
    for (let i = 0; i < N; i++) {
        const q = make({ d, i, shuffle, pick, fresh: (l, k) => { let f = l.filter(x => !seen[k(x)]); if (!f.length) { seen = {}; f = l; } const x = pick(f); seen[k(x)] = true; return x; } }); total++;
        const at = `${key}/${region}/${d}`;
        if (/undefined|NaN|\bnull\b/.test([q.q, q.options, q.info, q.clues, q.accept, (q.items || []).map(x => x.html + x.val)].flat().filter(x => x !== undefined).join("|"))) errors.push(at + " Text: " + q.q);
        if (q.kind === "choice") { check(new Set(q.options).size === q.options.length, at + " doppelte Antwort"); check(q.options.length >= 2 && q.answer >= 0 && q.answer < q.options.length, at + " Antwortzahl " + q.options.length); if (key !== "vergleich" && key !== "bundesland" && key !== "detektiv") check(q.options.length === 4, at + " nur " + q.options.length); if (key === "detektiv") check(q.options.length === 6, at + " nur " + q.options.length); }
        if (q.kind === "order") { check(q.items.length === 4, at + " nur " + q.items.length + " Karten"); check(new Set(q.items.map(x => x.val)).size === q.items.length, at + " gleiche Anzeige " + q.items.map(x => x.val)); }
    }
}
console.log(`subjects-qa: ${C.length} Länder, ${E.length} Elemente, ${H.events.length} Ereignisse, ${total} Geografie-Aufgaben`);
if (errors.length) { [...new Set(errors)].slice(0, 30).forEach(e => console.log(" - " + e)); console.log("\nResult: FAILED"); process.exit(1); }
console.log("Result: OK");
