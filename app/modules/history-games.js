/*
 * Geschichte: baut die Aufgaben für Kapitel-Quiz und Spiele (sor-round.js)
 * ------------------------------------------------------------
 *   SOR_HIS_GAMES(key, filter)   key „k-aegypten“ (ein Kapitel) oder ein Spiel aus SOR_SUBJECTS, filter(kapitel) grenzt Quiz und Begriffe ein
 *   SOR_HIS_FMT.year(y, ca)      Jahreszahl als Text, SOR_HIS_FMT.num(text) geschützte Leerzeichen in großen Zahlen
 * Ein Kapitel-Quiz mischt die geschriebenen Fragen mit Fragen zu Begriffen und Jahreszahlen des Kapitels.
 * Ernste Themen (still) laufen ohne Konfetti und kommen in den gemischten Spielen nicht vor.
 */
(function (root) {
    "use strict";
    var t = root.$t || function (de) { return de; }, en = !!(root.SOR_I18N && root.SOR_I18N.lang === "en"), L = en ? 1 : 0;
    function year(y, ca) { return (ca ? t("um ", "c. ") : "") + (y < 0 ? -y + t(" v. Chr.", " BC") : y < 1000 ? y + t(" n. Chr.", " AD") : y); }
    function num(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0"); }
    var CH = root.SOR_CHAPTERS, META = {}; root.SOR_SUBJECTS.chapters.forEach(function (m) { META[m.ch] = m; });
    function term(b) { return b[L * 2]; } function def(b) { return b[L * 2 + 1]; }
    function name(e) { return en ? e.en : e.de; }

    function qFrage(ctx, ch, q) {
        var o = (L && q[3]) || q[2], all = ctx.shuffle(o); return { q: num(q[0 + L]), kind: "choice", options: all.map(num), answer: all.indexOf(o[0]), info: num(q[4 + L]), still: CH[ch].still };
    }
    // Erklärung verrät den Begriff? Dann andersherum fragen.
    function leaks(b) { var d = def(b).toLowerCase(); return term(b).toLowerCase().split(/[^a-zäöüßéè]+/).some(function (w) { return w.length > 4 && d.indexOf(w.slice(0, Math.max(5, w.length - 2))) !== -1; }); }
    function qBegriff(ctx, ch, b, pool) {
        var rest = ctx.shuffle(pool.filter(function (x) { return x !== b && term(x) !== term(b); })).slice(0, 3), all = ctx.shuffle([b].concat(rest)), info = "<strong>" + term(b) + ":</strong> " + def(b) + ".", back = leaks(b) || (ctx.d > 1 && Math.random() < 0.4);
        return back ? { q: t("Was bedeutet ", "What does this mean: ") + "<em>" + term(b) + "</em>?", kind: "choice", options: all.map(def), answer: all.indexOf(b), info: info, still: CH[ch].still }
            : { q: t("Welcher Begriff ist gemeint? ", "Which term is meant? ") + "<em>" + def(b) + "</em>", kind: "choice", options: all.map(term), answer: all.indexOf(b), info: info, still: CH[ch].still };
    }
    function years(ctx, y, ca) {
        var step = [120, 40, 12][ctx.d - 1] * (y < 500 ? 3 : y < 1400 ? 1.6 : 1), ys = [y], i = 0;
        if (y > 1850) step = Math.min(step, 24);
        if (ca) step = Math.max(step, 60);
        while (ys.length < 4 && i < 900) { i += 1; var z = Math.round(y + (Math.random() * 2 - 1) * step * 2.5); if (ca) z = Math.round(z / 50) * 50; if (z !== 0 && z <= 2025 && ys.every(function (x) { return Math.abs(x - z) >= step * 0.3; })) ys.push(z); }
        return ctx.shuffle(ys);
    }
    function qJahr(ctx, ch, d) { var ys = years(ctx, d[0]); return { q: "<em>" + d[1 + L] + "</em>: " + t("In welchem Jahr war das?", "In which year was that?"), kind: "choice", options: ys.map(function (y) { return year(y); }), answer: ys.indexOf(d[0]), info: "<strong>" + year(d[0]) + ":</strong> " + d[1 + L] + ".", still: CH[ch].still }; }

    function chapter(id) {
        var c = CH[id], items = [];
        c.q.forEach(function (x, i) { items.push(["q" + i, function (ctx) { return qFrage(ctx, id, x); }]); });
        c.b.forEach(function (x, i) { items.push(["b" + i, function (ctx) { return qBegriff(ctx, id, x, c.b); }]); });
        c.d.forEach(function (x, i) { if (!x[3]) items.push(["d" + i, function (ctx) { return qJahr(ctx, id, x); }]); });
        return function (ctx) { return ctx.fresh(items, function (x) { return x[0]; })[1](ctx); };
    }
    function open(filter) { return Object.keys(CH).filter(function (id) { return !CH[id].still && (!filter || filter(META[id])); }); }
    function quiz(filter) { var items = []; open(filter).forEach(function (id) { CH[id].q.forEach(function (x, i) { items.push([id + i, id, x]); }); }); return function (ctx) { var x = ctx.fresh(items, function (y) { return y[0]; }), q = qFrage(ctx, x[1], x[2]); q.info += link(x[1]); return q; }; }
    function begriffe(filter) { var items = []; open(filter).forEach(function (id) { CH[id].b.forEach(function (x, i) { items.push([id + i, id, x]); }); }); return function (ctx) { var x = ctx.fresh(items, function (y) { return y[0]; }), q = qBegriff(ctx, x[1], x[2], CH[x[1]].b); q.info += link(x[1]); return q; }; }
    function link(id) { return ' <span class="muted">' + t("Kapitel: ", "Chapter: ") + META[id].topic + "</span>"; }
    function person(ctx) {
        var P = root.SOR_PEOPLE, nm = function (p) { return (L && p[1]) || p[0]; }, pool = P.filter(function (p) { return p[6] <= ctx.d + (ctx.d === 1 ? 0 : 1); }), p = ctx.fresh(pool, function (x) { return x[0]; }), at = P.indexOf(p);
        // Ablenker aus der zeitlichen Nachbarschaft, damit die Lebensdaten allein nichts verraten
        var near = P.filter(function (x) { return x !== p && Math.abs(P.indexOf(x) - at) <= 9; }), all = ctx.shuffle([p].concat(ctx.shuffle(near).slice(0, 5)));
        return { q: t("Wer ist gesucht?", "Who are we looking for?"), clues: p[4 + L], open: 1, kind: "choice", options: all.map(nm), answer: all.indexOf(p), info: "<strong>" + nm(p) + "</strong> (" + ((L && p[3]) || p[2]) + "). " + p[4 + L][2], still: p[7] };
    }

    // Spiele zum Zeitstrahl: nur Ereignisse, die sich für ein Spiel eignen
    var H = root.SOR_HISTORY, EV = H.events.filter(function (e) { return !e.still; }), yk = function (e) { return e.y; };
    function pool(d) { return EV.filter(function (e) { return e.lv <= d; }); }
    function info(e) { return "<strong>" + year(e.y, e.ca) + ": " + name(e) + ".</strong> " + num(e.x[L]); }
    // Mindestabstand in Jahren, damit die Reihenfolge eindeutig und der Schwierigkeit angemessen ist
    function group(ctx, k, gap, max) { var P = pool(ctx.d), out = [ctx.fresh(P, yk)], i = 0; while (out.length < k && i < 1500) { var e = ctx.pick(P); i += 1; if (out.every(function (x) { var g = Math.abs(x.y - e.y); return g >= gap && (i > 600 || g <= max); })) out.push(e); } return out; }
    var G = {
        zeitstrahl: function (ctx) { return { q: t("Was geschah zuerst? Tippe die Ereignisse vom <em>ältesten</em> zum jüngsten an.", "What happened first? Tap the events from the <em>oldest</em> to the most recent."), kind: "order", items: group(ctx, 4, [60, 25, 8][ctx.d - 1], [5000, 900, 400][ctx.d - 1]).map(function (e) { return { html: name(e), v: e.y, val: year(e.y, e.ca) }; }) }; },
        frueher: function (ctx) { var a = group(ctx, 2, [100, 30, 5][ctx.d - 1], [5000, 400, 120][ctx.d - 1]), w = a[0].y < a[1].y ? a[0] : a[1]; return { q: t("Was war früher?", "What came first?"), kind: "choice", cls: "two", options: a.map(function (e) { return "<span>" + name(e) + '</span><span class="rd-val"></span>'; }), answer: a.indexOf(w), reveal: function (el) { el.querySelectorAll(".rd-val").forEach(function (v, j) { v.textContent = year(a[j].y, a[j].ca); }); }, info: info(w) }; },
        jahr: function (ctx) { var e = ctx.fresh(pool(ctx.d), yk), ys = years(ctx, e.y, e.ca); return { q: "<em>" + name(e) + "</em>: " + t("In welchem Jahr war das?", "In which year was that?"), kind: "choice", options: ys.map(function (y) { return year(y, e.ca); }), answer: ys.indexOf(e.y), info: info(e) }; },
        person: person
    };
    root.SOR_HIS_GAMES = function (key, filter) { return key.indexOf("k-") === 0 ? chapter(key.slice(2)) : key === "quiz" ? quiz(filter) : key === "begriffe" ? begriffe(filter) : G[key]; };
    root.SOR_HIS_FMT = { year: year, num: num, name: name, term: term, def: def, meta: META, L: L };
})(typeof window !== "undefined" ? window : globalThis);
