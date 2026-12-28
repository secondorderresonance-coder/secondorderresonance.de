/*
 * Prüft Geografie-, Chemie-, Geschichts-, Deutsch- und Englischdaten sowie alle Geografie-Spiele. Aufruf: node tools/subjects-qa.js [Runden]
 *  - 196 Länder, Hauptstadt und Name eindeutig, Flaggen vorhanden, Nachbarn gegenseitig, Zahlen plausibel
 *  - 16 Bundesländer, Summe der Einwohner und Fläche stimmt
 *  - Spiele: vier verschiedene Antworten, Lösung passt, Reihenfolgen eindeutig
 */
const fs = require("fs"), path = require("path"), vm = require("vm"), root = path.join(__dirname, "..");
const en = process.env.SOR_LANG === "en", errors = [], check = (c, m) => { if (!c) errors.push(m); };
const win = { $t: (d, e) => en ? e : d, SOR_I18N: { lang: en ? "en" : "de" }, localStorage: { getItem: () => null }, requestAnimationFrame: () => 0, document: { querySelector: () => null }, matchMedia: () => ({ matches: false }) }; win.window = win;
const ctx = vm.createContext(Object.assign(win, { console }));
for (const f of ["data/geo-data.js", "data/geo-shapes.js", "data/geo-germany.js", "data/elements.js", "data/history.js", "data/history/altertum.js", "data/history/neuzeit.js", "data/history/zeitgeschichte.js", "data/history/laengsschnitte.js", "data/subjects.js", "modules/history-games.js", "modules/geo-globe.js", "modules/geo-games.js"]) vm.runInContext(fs.readFileSync(path.join(root, "app", f), "utf8"), ctx, { filename: f });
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
// Geschichte: Kapitel vollständig in beiden Sprachen, Spiele liefern eindeutige Aufgaben
const CH = win.SOR_CHAPTERS, META = win.SOR_SUBJECTS.chapters, ids = Object.keys(CH); let nq = 0, his = 0;
check(META.length === ids.length && META.every(m => CH[m.ch]), "Kapitelliste passt nicht zu den Inhalten: " + ids.filter(i => !META.some(m => m.ch === i)));
check(new Set(META.map(m => m.topic)).size === META.length, "Kapiteltitel doppelt");
const words = x => typeof x === "string" && x.trim().length > 0, dash = x => typeof x === "string" && / [–—-] |;/.test(x);
for (const id of ids) {
    const c = CH[id], all = [c.span, c.lead, ...c.s, ...c.b].flat().concat(c.d.map(d => [d[1], d[2]]).flat(), c.q.map(q => [q[0], q[1], ...q[2], ...(q[3] || []), q[4], q[5]]).flat());
    check(all.every(words), id + ": leerer Text"); check(!all.some(dash), id + ": Gedankenstrich oder Semikolon: " + all.find(dash));
    check(c.s.length >= 3 && c.s.every(x => x.length === 4) && c.b.length >= 4 && c.b.every(x => x.length === 4) && c.q.length >= 4, id + ": Aufbau");
    c.q.forEach(q => { nq++; for (const o of [q[2], q[3] || q[2]]) check(o.length === 4 && new Set(o).size === 4, id + ": Antworten " + q[0]); check(q.length === 6, id + ": Felder " + q[0]); });
    c.d.forEach((d, i) => check(Number.isInteger(d[0]) && d[0] <= 2026 && (!i || d[0] >= c.d[i - 1][0]), id + ": Datum " + d[1]));
    check(c.q.length + c.b.length + c.d.filter(d => !d[3]).length >= 10, id + ": weniger als 10 verschiedene Aufgaben");
}
// Die richtige Antwort darf nicht auffällig oft die längste sein
for (const k of [2, 3]) { const Q = ids.flatMap(i => CH[i].q.map(q => (q[k] || q[2]).map(x => x.length))), lang = Q.filter(a => a[0] > Math.max(...a.slice(1))).length / Q.length; check(lang < 0.5, "Richtige Antwort zu oft die längste: " + Math.round(lang * 100) + " %"); }
H.events.forEach(e => check(CH[e.k], "Kapitel fehlt für " + e.de));
win.SOR_PEOPLE.forEach(p => check(p[4].length === 3 && p[5].length === 3 && [1, 2, 3].includes(p[6]) && ![...p[4], ...p[5]].some(h => p[0].split(" ").some(w => w.length > 4 && h.includes(w))), "Person " + p[0]));
for (const m of win.SOR_SUBJECTS.of("geschichte")) for (const d of [1, 2, 3]) {
    const make = win.SOR_HIS_GAMES(m.key, null); let seen = {};
    for (let i = 0; i < N; i++) {
        const q = make({ d, i, shuffle, pick, fresh: (l, k) => { let f = l.filter(x => !seen[k(x)]); if (!f.length) { seen = {}; f = l; } const x = pick(f); seen[k(x)] = true; return x; } }), at = m.key + "/" + d; his++;
        if (/undefined|NaN|\bnull\b/.test([q.q, q.options, q.info, q.clues, (q.items || []).map(x => x.html + x.val)].flat().filter(x => x !== undefined).join("|"))) errors.push(at + " Text: " + q.q);
        if (q.kind === "choice") { const n = m.key === "frueher" ? 2 : m.key === "person" ? 6 : 4; check(q.options.length === n && new Set(q.options).size === n && q.answer >= 0 && q.answer < n, at + " Antworten: " + strip(q.q)); }
        else check(q.items.length === 4 && new Set(q.items.map(x => x.v)).size === 4, at + " Karten");
        if (m.chapter && CH[m.ch].still) check(q.still, at + " still fehlt");
    }
}
// Deutsch und Englisch: Daten eindeutig, jede Übung liefert lösbare Aufgaben
for (const f of ["data/deutsch.js", "data/englisch.js", "modules/language-games.js"]) vm.runInContext(fs.readFileSync(path.join(root, "app", f), "utf8"), ctx);
const DE = win.SOR_DE, EN = win.SOR_ENG; let spr = 0;
const uniq = (l, k, m) => { const s = new Set(); l.forEach(x => { check(!s.has(x[k]), m + " doppelt: " + x[k]); s.add(x[k]); }); };
uniq(DE.nomen, 2, "Nomen"); uniq(DE.richtig, 1, "Rechtschreibung"); uniq(DE.blitz, 1, "Blitzwort"); uniq(DE.verben, 1, "Verb"); uniq(EN.verben, 1, "verb"); uniq(EN.satz, 1, "Satz");
for (const [n, l] of Object.entries(DE)) l.forEach(x => { check([1, 2, 3].includes(x[0]), n + ": Stufe " + x[1]); check(x.slice(1).every(words), n + ": leeres Feld " + x[1]); check(!x.some(dash), n + ": Gedankenstrich " + x[1]); });
DE.nomen.forEach(x => check(["der", "die", "das"].includes(x[1]), "Artikel " + x[2])); DE.stolper.concat(EN.zeiten, EN.grammatik).forEach(x => check(x[1].includes("_"), "Lücke fehlt: " + x[1]));
DE.faelle.concat(DE.satzglied, DE.wortart).forEach(x => check(/<[a-z]+>.+<\/[a-z]+>/.test(x[1]), "Markierung fehlt: " + x[1]));
for (const th of EN.themen) { uniq(th.w, 1, th.id); uniq(th.w, 2, th.id); check(th.w.length >= 8, th.id + " zu kurz"); }
for (const sub of ["deutsch", "englisch"]) for (const m of win.SOR_SUBJECTS.of(sub)) for (const d of [1, 2, 3]) {
    const make = sub === "deutsch" ? win.SOR_LANG_GAMES.deutsch(m.key) : win.SOR_LANG_GAMES.englisch(m.key, []), at = m.id + "/" + d; let seen = {};
    check(typeof make === "function", "Übung fehlt " + m.id); if (typeof make !== "function") continue;
    for (let i = 0; i < N; i++) {
        const q = make({ d, i, shuffle, pick, fresh: (l, k) => { let f = l.filter(x => !seen[k(x)]); if (!f.length) { seen = {}; f = l; } const x = pick(f); seen[k(x)] = true; return x; } }); spr++;
        if (/undefined|NaN|\bnull\b/.test([q.q, q.options, q.info, q.accept, (q.items || []).map(x => x.html)].flat().filter(x => x !== undefined).join("|"))) errors.push(at + " Text: " + q.q);
        if (q.kind === "choice") check(new Set(q.options).size === q.options.length && q.options.length >= 2 && q.answer >= 0, at + " Antworten: " + q.q + " " + q.options);
        if (q.kind === "text") check(q.accept.length && q.accept.every(words), at + " Lösung fehlt: " + q.q);
        if (q.kind === "order") check(new Set(q.items.map(x => x.html)).size === q.items.length, at + " gleiche Bausteine: " + q.q);
    }
}
console.log(`subjects-qa: ${C.length} Länder, ${E.length} Elemente, ${H.events.length} Ereignisse, ${total} Geografie-Aufgaben, ${ids.length} Kapitel, ${nq} Quizfragen, ${win.SOR_PEOPLE.length} Personen, ${spr} Sprach- und ${his} Geschichts-Aufgaben`);
if (errors.length) { [...new Set(errors)].slice(0, 30).forEach(e => console.log(" - " + e)); console.log("\nResult: FAILED"); process.exit(1); }
console.log("Result: OK");
