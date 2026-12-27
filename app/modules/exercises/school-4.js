/* SOR Aufgaben: Zahlenraum Klasse 1 bis 4 (CM-S-51 … 54), halbschriftliches Rechnen (CM-S-55),
 * Normalverteilung (CM-S-57) und gebrochen-rationale Funktionen (CM-S-58). Format siehe exercise-engine.js */
(function (root) {
    "use strict";
    var E = root.SOR_EX || require("../exercise-engine.js");
    var TR = E.tr, A = E.A, H = E.H, M = E.M, n = H.n, m = H.m;
    function Q(q, a, hint, steps, ok) { return { q: q, a: a, hint: hint, steps: steps, ok: ok }; }
    var EN = E.lang() === "en";

    // ---------- Zahlen schreiben ----------
    // Ab 10 000 in Dreierblöcken: 352 418
    function big(x) { return x < 10000 ? String(x) : String(x).replace(/\B(?=(\d{3})+$)/g, "\u202f"); }

    var DE1 = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
    var DE10 = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];
    var EN1 = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
    var EN10 = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
    function de100(x, end) { if (x === 1) return end ? "eins" : "ein"; if (x < 20) return DE1[x]; var o = x % 10; return (o ? DE1[o] + "und" : "") + DE10[Math.floor(x / 10)]; }
    function de1000(x, end) { var h = Math.floor(x / 100), rest = x % 100; return (h ? DE1[h] + "hundert" : "") + (rest ? de100(rest, end) : ""); }
    function en1000(x) { var h = Math.floor(x / 100), rest = x % 100, s = h ? EN1[h] + " hundred" : ""; if (!rest) return s; return s + (h ? " and " : "") + (rest < 20 ? EN1[rest] : EN10[Math.floor(rest / 10)] + (rest % 10 ? "-" + EN1[rest % 10] : "")); }
    function word(x) {
        if (x === 0) return EN ? "zero" : "null";
        var th = Math.floor(x / 1000), rest = x % 1000;
        if (EN) return (th ? en1000(th) + " thousand" : "") + (rest ? (th ? (rest < 100 ? " and " : " ") : "") + en1000(rest) : "");
        return (th ? de1000(th, false) + "tausend" : "") + (rest ? de1000(rest, true) : "");
    }
    // Unabhängige Gegenprobe: Zahlwort wieder in eine Zahl übersetzen
    function unword(w) {
        var ones = EN ? EN1 : DE1, tens = EN ? EN10 : DE10;
        function small(s) {
            if (!s) return 0;
            if (s === "eins") return 1;
            var i = ones.indexOf(s); if (i !== -1) return i;
            i = tens.indexOf(s); if (i > 1) return i * 10;
            var p = s.split(EN ? "-" : "und");
            if (p.length !== 2) return NaN;
            return EN ? tens.indexOf(p[0]) * 10 + ones.indexOf(p[1]) : ones.indexOf(p[0]) + tens.indexOf(p[1]) * 10;
        }
        function part(s) {
            var p = s.split("hundert");
            if (EN) p = s.replace(/ hundred( and )?/, "|").split("|");
            return p.length === 2 ? small(p[0]) * 100 + small(p[1]) : small(s);
        }
        var q = EN ? w.replace(/ thousand( and )?/, "|").split("|").map(function (s) { return s.trim(); }) : w.split("tausend");
        return q.length === 2 ? part(q[0]) * 1000 + part(q[1]) : part(w);
    }

    // ---------- Stellenwerte ----------
    var PL = EN ? ["O", "T", "H", "Th", "TTh", "HTh"] : ["E", "Z", "H", "T", "ZT", "HT"];
    var PLN = EN ? ["ones", "tens", "hundreds", "thousands", "ten thousands", "hundred thousands"] : ["Einer", "Zehner", "Hunderter", "Tausender", "Zehntausender", "Hunderttausender"];
    function digits(x) { return String(x).split("").reverse().map(Number); }
    function fromDigits(ds) { return ds.reduce(function (s, v, i) { return s + v * Math.pow(10, i); }, 0); }
    function placeSteps(ds) { return ds.map(function (v, i) { return [v, i]; }).filter(function (p) { return p[0]; }).reverse().map(function (p) { return p[0] + " " + (p[0] === 1 && EN ? PLN[p[1]].replace(/s$/, "") : PLN[p[1]]) + " = " + big(p[0] * Math.pow(10, p[1])); }); }
    function table(ds) {
        var o = ds.map(function (_, i) { return i; }).reverse();
        return '<table class="extab"><tr>' + o.map(function (i) { return "<th>" + PL[i] + "</th>"; }).join("") + "</tr><tr>" + o.map(function (i) { return "<td>" + ds[i] + "</td>"; }).join("") + "</tr></table>";
    }
    // Zahl passend zu Zahlenraum und Schwierigkeit
    function pickN(r, d, max) {
        if (max === 20) return d === 1 ? r.int(11, 19) : r.int(3, 20);
        if (max === 100) return d === 1 ? r.int(21, 59) : r.int(21, 99);
        if (max === 1000) return d === 1 ? r.int(101, 499) : r.int(101, 999);
        return d === 1 ? r.int(1001, 9999) : d === 2 ? r.int(10001, 99999) : r.int(100001, 999999);
    }

    function stufen(max) {
        return function (r, d) {
            var x = pickN(r, d, max), ds;
            if (max === 20 && x < 11) x += 10;
            ds = digits(x);
            if (d === 1) return Q(TR("Welche Zahl steht in der Tabelle?", "Which number is in the table?") + table(ds), A.num(x), TR("Lies von links nach rechts.", "Read from left to right."), placeSteps(ds).concat([TR("Zahl: ", "Number: ") + big(x)]), fromDigits(ds) === x);
            var list = ds.map(function (v, i) { return [v, i]; }).filter(function (p) { return p[0]; });
            if (d === 3 && (max <= 100 || r.bool())) {
                // Entbündeln: 3Z 14E statt 4Z 4E
                var can = []; for (var i = 1; i < ds.length; i += 1) if (ds[i] > 0) can.push(i);
                var k = r.pick(can), e2 = ds.slice(); e2[k] -= 1; e2[k - 1] += 10;
                var txt = e2.map(function (v, j) { return [v, j]; }).filter(function (p) { return p[0]; }).reverse().map(function (p) { return p[0] + "&nbsp;" + PL[p[1]]; }).join(" ");
                return Q(TR("Aufgepasst! Welche Zahl ist das? ", "Watch out! Which number is this? ") + m(txt), A.num(x), TR("10 ", "10 ") + PLN[k - 1] + TR(" sind 1 ", " make 1 ") + PLN[k].replace(/s$/, "") + ".", [e2[k - 1] + " " + PL[k - 1] + " = 1 " + PL[k] + (ds[k - 1] ? " " + TR("und", "and") + " " + ds[k - 1] + " " + PL[k - 1] : ""), TR("Zahl: ", "Number: ") + big(x)], fromDigits(e2) === x);
            }
            list = d === 2 && max === 20 ? list.reverse() : r.shuffle(list);
            return Q(TR("Welche Zahl ist das? ", "Which number is this? ") + m(list.map(function (p) { return p[0] + "&nbsp;" + PL[p[1]]; }).join(" ")), A.num(x), TR("Sortiere zuerst: die größte Stelle kommt nach links. Fehlt eine Stelle, schreibe dort 0.", "Sort first: the largest place goes on the left. If a place is missing, write 0 there."), placeSteps(ds).concat([TR("Zahl: ", "Number: ") + big(x)]), list.reduce(function (s, p) { return s + p[0] * Math.pow(10, p[1]); }, 0) === x);
        };
    }

    // Geheimschrift: Quadrat = Hunderter, Strich = Zehner, Punkt = Einer
    function secretFig(ds, order) {
        var x = 10, s = "", groups = { 2: ds[2] || 0, 1: ds[1] || 0, 0: ds[0] || 0 }, i;
        order.forEach(function (g) {
            var c = groups[g]; if (!c) return;
            if (g === 2) { for (i = 0; i < c; i += 1) s += '<rect x="' + (x + (i % 5) * 28) + '" y="' + (12 + Math.floor(i / 5) * 32) + '" width="24" height="24" rx="2" fill="none" stroke="#f5c518" stroke-width="2.5"/>'; x += Math.min(c, 5) * 28 + 12; }
            if (g === 1) { for (i = 0; i < c; i += 1) s += '<line x1="' + (x + 4 + i * 10 + (i >= 5 ? 6 : 0)) + '" y1="12" x2="' + (x + 4 + i * 10 + (i >= 5 ? 6 : 0)) + '" y2="66" stroke="#35e0c4" stroke-width="3.5" stroke-linecap="round"/>'; x += c * 10 + (c > 5 ? 6 : 0) + 14; }
            if (g === 0) { for (i = 0; i < c; i += 1) s += '<circle cx="' + (x + 6 + (i % 5) * 15) + '" cy="' + (26 + Math.floor(i / 5) * 26) + '" r="5" fill="#e94560"/>'; x += Math.min(c, 5) * 15 + 12; }
        });
        var w = Math.max(x, 300);
        return H.fig('<g transform="translate(' + Math.round((w - x) / 2) + ' 0)">' + s + "</g>", w, 78, TR("Zahl in Geheimschrift", "Number in secret code"));
    }
    function geheim(max) {
        return function (r, d) {
            var x = pickN(r, d, max), ds = digits(x), fig, key = TR("Strich = 10, Punkt = 1", "line = 10, dot = 1");
            if (max === 1000) key = TR("Quadrat = 100, ", "square = 100, ") + key;
            var hint = key + ".", order = d === 1 ? [2, 1, 0] : r.shuffle([2, 1, 0]);
            fig = secretFig(ds, order);
            if (d < 3) return Q(TR("Geheimschrift! Welche Zahl ist das?", "Secret code! Which number is this?") + fig, A.num(x), hint, placeSteps(ds).concat([TR("Zahl: ", "Number: ") + x]), fromDigits(ds) === x);
            var add = x + 10 <= max && r.bool() ? 10 : 1; if (x + add > max) { x -= 10; ds = digits(x); fig = secretFig(ds, order); }
            return Q(TR("Geheimschrift! Male in Gedanken noch einen ", "Secret code! Imagine one more ") + (add === 10 ? TR("Strich", "line") : TR("Punkt", "dot")) + TR(" dazu. Welche Zahl ist es dann?", ". Which number is it then?") + fig, A.num(x + add), hint, [TR("Im Bild: ", "In the picture: ") + x, x + " + " + add + " = " + (x + add)], fromDigits(ds) + add === x + add);
        };
    }

    function nachbarn(max) {
        return function (r, d) {
            var x = pickN(r, d, max), st, lo;
            if (d === 1 || (max === 20 && d === 2)) {
                x = Math.min(x, max - 1);
                if (d === 2) return Q(TR("Welche Zahl liegt genau dazwischen? ", "Which number is exactly in between? ") + m((x - 1) + ", ▢, " + (x + 1)), A.num(x), TR("Zähle von ", "Count on from ") + (x - 1) + TR(" eins weiter.", "."), [(x - 1) + ", " + x + ", " + (x + 1)], (x - 1 + x + 1) / 2 === x);
                return Q(TR("Wie heißen die Nachbarzahlen von ", "What are the neighbours of ") + m(big(x)) + "?", A.multi([{ l: TR("davor", "before"), a: A.num(x - 1) }, { l: TR("danach", "after"), a: A.num(x + 1) }]), TR("Eins weniger und eins mehr.", "One less and one more."), [big(x) + " − 1 = " + big(x - 1), big(x) + " + 1 = " + big(x + 1)], (x + 1) - (x - 1) === 2);
            }
            if (d === 3 && max <= 100) { x = Math.min(x, max - 1); return Q(TR("Vor meiner Zahl steht die ", "The number just before mine is ") + m(x - 1) + TR(". Welche Zahl steht nach meiner Zahl?", ". Which number comes just after mine?"), A.num(x + 1), TR("Finde zuerst meine Zahl.", "Find my number first."), [TR("Meine Zahl: ", "My number: ") + x, TR("Danach: ", "After it: ") + (x + 1)], x - 1 + 2 === x + 1); }
            st = max === 1e6 ? (d === 2 ? 100 : 1000) : max === 1000 && d === 3 ? 100 : 10;
            if (x % st === 0) x += r.int(1, st - 1);
            if (max !== 1e6 && x >= max) x = max - r.int(1, st - 1);
            lo = Math.floor(x / st) * st;
            var nm = { 10: TR("Nachbarzehner", "neighbouring tens"), 100: TR("Nachbarhunderter", "neighbouring hundreds"), 1000: TR("Nachbartausender", "neighbouring thousands") }[st];
            return Q(TR("Wie heißen die " + nm + " von ", "What are the " + nm + " of ") + m(big(x)) + "?", A.multi([{ l: TR("davor", "before"), a: A.num(lo) }, { l: TR("danach", "after"), a: A.num(lo + st) }]), TR("Gesucht sind die nächsten glatten ", "Find the nearest multiples of ") + (EN ? st : { 10: "Zehner", 100: "Hunderter", 1000: "Tausender" }[st]) + TR(" links und rechts am Zahlenstrahl.", " to the left and right on the number line."), [big(lo) + " < " + big(x) + " < " + big(lo + st)], lo < x && x < lo + st && lo % st === 0);
        };
    }

    // Zahlenstrahl mit Pfeil: von s in cnt Schritten der Weite st
    function lineFig(s, st, cnt, at, mid) {
        var L = 22, W = 316, X = function (i) { return L + i * W / cnt; }, o = '<line x1="12" y1="56" x2="350" y2="56" stroke="#98a2bd" stroke-width="2"/>', half = cnt / 2;
        for (var i = 0; i <= cnt; i += 1) { var major = i === 0 || i === cnt || i === half; o += '<line x1="' + X(i) + '" y1="' + (major ? 46 : 50) + '" x2="' + X(i) + '" y2="' + (major ? 66 : 62) + '" stroke="#cdd4e6" stroke-width="' + (major ? 2 : 1.3) + '"/>'; }
        [0].concat(mid ? [half] : []).concat([cnt]).forEach(function (i) { o += '<text x="' + X(i) + '" y="82" text-anchor="' + (i === cnt && s + cnt * st > 9999 ? "end" : i === 0 ? "start" : "middle") + '" font-size="12" fill="#cdd4e6">' + big(s + i * st) + "</text>"; });
        o += '<path d="M' + X(at) + " 42 l-6 -11 h12 z" + '" fill="#f5c518"/><text x="' + X(at) + '" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="#f5c518">?</text>';
        return H.fig(o, 362, 92, TR("Zahlenstrahl mit Pfeil", "Number line with arrow"));
    }
    var LINES = {
        20: [[0, 1, 10], [0, 1, 20], [0, 1, 20]], 100: [[0, 10, 10], [10, 1, 10], [0, 5, 20]],
        1000: [[0, 100, 10], [100, 10, 10], [0, 50, 20]], 1000000: [[0, 1000, 10], [10000, 1000, 10], [0, 50000, 20]]
    };
    function strahl(max) {
        return function (r, d) {
            var c = LINES[max][d - 1], s = c[0], st = c[1], cnt = c[2], mid = d < 3, at;
            if (s) s = s * r.int(1, 9);
            do { at = r.int(1, cnt - 1); } while (mid && at === cnt / 2);
            var x = s + at * st;
            return Q(TR("Auf welche Zahl zeigt der Pfeil?", "Which number does the arrow point to?") + lineFig(s, st, cnt, at, mid), A.num(x), TR("Finde zuerst heraus, wie groß ein Schritt ist.", "First find out how big one step is."), [TR("Von ", "From ") + big(s) + TR(" bis ", " to ") + big(s + cnt * st) + TR(" sind es ", " there are ") + cnt + TR(" Schritte. Ein Schritt ist ", " steps. One step is ") + big(st) + ".", (s ? big(s) + " + " : "") + at + " · " + big(st) + " = " + big(x)], (x - s) / st === at);
        };
    }

    function wort(max) {
        return function (r, d) {
            var x = pickN(r, d, max), w;
            if (max === 20) x = d === 1 ? r.int(1, 12) : r.int(11, 20);
            if (max === 1e6 && d > 1) x = r.int(2, 99) * 1000 + (r.bool() ? r.int(1, 9) * 100 : 0);
            w = word(x);
            var back = unword(w) === x;
            if (d === 1 || (max === 20 && d === 2)) return Q(TR("Schreibe als Zahl: ", "Write as a number: ") + "<strong>" + w + "</strong>", A.num(x), x > 20 && !EN ? "Höre genau hin: Die Einer werden vor den Zehnern gesprochen." : TR("Sprich das Wort laut.", "Say the word out loud."), [w + " = " + big(x)], back);
            if (d === 2) {
                var ds = digits(x), sw = ds.slice(), i = max === 1e6 ? 3 : 0, wr = [];
                if (ds[i + 1] && ds[i] !== ds[i + 1] && ds[i]) { sw[i] = ds[i + 1]; sw[i + 1] = ds[i]; wr.push(fromDigits(sw)); }
                var u = Math.pow(10, i);
                [x + 10 * u, x + u, x - u, x - 10 * u].forEach(function (v) { if (v > u && v < max && wr.indexOf(v) === -1) wr.push(v); });
                return Q(TR("Welches Zahlwort passt zu ", "Which word matches ") + m(big(x)) + "?", A.choice(r, w, wr.map(word)), EN ? "Read the number from left to right." : "Achte auf Einer und Zehner: Die Einer werden zuerst gesprochen.", [big(x) + " = " + w], back);
            }
            return Q(TR("Schreibe als Wort: ", "Write in words: ") + m(big(x)), A.text(w), EN ? "Read the number from left to right." : x > 20 ? "Schreibe alles zusammen und klein. Die Einer kommen vor den Zehnern." : "Sprich die Zahl langsam. Schreibe alles klein.", [big(x) + " = " + w], back);
        };
    }

    [["CM-S-51", 20, "20", "20"], ["CM-S-52", 100, "100", "100"], ["CM-S-53", 1000, "1000", "1000"], ["CM-S-54", 1e6, "1 Million", "1 million"]].forEach(function (c) {
        var id = c[0].slice(-2), max = c[1], bis = TR(" bis ", " to ") + TR(c[2], c[3]);
        E.add({ id: "s" + id + "-stellenwert", topic: c[0], title: TR("Stellenwerte", "Place value") + bis, gen: stufen(max) });
        if (max <= 1000) E.add({ id: "s" + id + "-geheimschrift", topic: c[0], title: TR("Geheimschrift", "Secret code") + bis, gen: geheim(max) });
        E.add({ id: "s" + id + "-nachbarn", topic: c[0], title: TR("Nachbarzahlen", "Neighbouring numbers") + bis, gen: nachbarn(max) });
        E.add({ id: "s" + id + "-zahlenstrahl", topic: c[0], title: TR("Zahlenstrahl", "Number line") + bis, gen: strahl(max) });
        E.add({ id: "s" + id + "-zahlwort", topic: c[0], title: TR("Zahlwörter", "Number words") + bis, gen: wort(max) });
    });

    // ---------- Halbschriftlich rechnen: jeder Zwischenschritt ist ein eigenes Feld ----------
    var DOTS = "… ", TOG = TR("zusammen", "together");
    function parts(x) { return digits(x).map(function (v, i) { return v * Math.pow(10, i); }).filter(Boolean).reverse(); }
    E.add({ id: "s55-plus-minus", topic: "CM-S-55", title: TR("Plus und Minus in Schritten", "Addition and subtraction in steps"), gen: function (r, d) {
        var minus = d === 3 ? r.bool() : false, b = d === 1 ? r.int(2, 6) * 10 + r.int(1, 9) : r.int(1, 4) * 100 + r.int(1, 9) * 10 + r.int(1, 9), a = d === 1 ? r.int(120, 890) : r.int(120, 499);
        var s = a + b, from = minus ? s : a, sg = minus ? " − " : " + ", cur = from, ps = parts(b), fields = [], steps = [];
        ps.forEach(function (p, i) {
            var nx = minus ? cur - p : cur + p;
            fields.push({ l: (i ? DOTS : from) + sg + p, a: A.num(nx) });
            steps.push(cur + sg + p + " = " + nx); cur = nx;
        });
        return Q(TR("Rechne in Schritten: ", "Work it out in steps: ") + m(from + sg + b), A.multi(fields), TR("Zerlege ", "Split ") + b + TR(" in ", " into ") + ps.join(" + ") + TR(". Rechne immer mit dem letzten Ergebnis weiter.", ". Always carry on with the last result."), steps.concat([from + sg + b + " = " + cur]), minus ? cur === a : cur === s && s - b === a);
    } });
    E.add({ id: "s55-mal", topic: "CM-S-55", title: TR("Malnehmen in Schritten", "Multiplication in steps"), gen: function (r, d) {
        var a = r.int(3, 9), b = d === 1 ? 10 + r.int(2, 9) : d === 2 ? r.int(2, 9) * 10 + r.int(2, 9) : r.int(1, 4) * 100 + r.int(1, 9) * 10 + r.int(1, 9), ps = parts(b), sum = 0;
        var fields = ps.map(function (p) { sum += a * p; return { l: a + " · " + p, a: A.num(a * p) }; });
        fields.push({ l: TOG, a: A.num(a * b) });
        return Q(TR("Rechne in Schritten: ", "Work it out in steps: ") + m(a + " · " + b), A.multi(fields), TR("Zerlege ", "Split ") + b + TR(" in ", " into ") + ps.join(" + ") + TR(" und nimm jeden Teil mal ", " and multiply each part by ") + a + ".", ps.map(function (p) { return a + " · " + p + " = " + a * p; }).concat([ps.map(function (p) { return a * p; }).join(" + ") + " = " + a * b]), sum === a * b);
    } });
    E.add({ id: "s55-geteilt", topic: "CM-S-55", title: TR("Teilen in Schritten", "Division in steps"), gen: function (r, d) {
        var a = r.int(3, 9), b = d === 1 ? 10 + r.int(1, 9) : d === 2 ? r.int(2, 9) * 10 + r.int(1, 9) : r.int(1, 3) * 100 + r.int(1, 9) * 10 + r.int(1, 9), t = a * b, ps = parts(b), sum = 0;
        var fields = ps.map(function (p) { sum += p; return { l: a * p + " : " + a, a: A.num(p) }; });
        fields.push({ l: TOG, a: A.num(b) });
        return Q(TR("Rechne in Schritten: ", "Work it out in steps: ") + m(t + " : " + a), A.multi(fields), TR("Zerlege ", "Split ") + t + TR(" in Zahlen, die sich leicht durch ", " into numbers that are easy to divide by ") + a + TR(" teilen lassen: ", ": ") + ps.map(function (p) { return a * p; }).join(" + ") + ".", ps.map(function (p) { return a * p + " : " + a + " = " + p; }).concat([ps.join(" + ") + " = " + b, TR("Probe: ", "Check: ") + b + " · " + a + " = " + t]), sum * a === t);
    } });

    // ---------- Klasse 13: Normalverteilung ----------
    var pdf = function (z) { return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); };
    var Phi = function (z) { return 0.5 + (z >= 0 ? 1 : -1) * M.simpson(pdf, 0, Math.abs(z), 400); };
    var CTX = [
        [TR("Die Länge von Schrauben in mm", "The length of screws in mm"), 50, 2], [TR("Die Körpergröße in cm", "The height in cm"), 172, 8],
        [TR("Das Gewicht von Äpfeln in g", "The weight of apples in g"), 160, 12], [TR("Die Füllmenge von Flaschen in ml", "The fill volume of bottles in ml"), 500, 4]
    ];
    E.add({ id: "s57-normal", topic: "CM-S-57", title: TR("Normalverteilung", "Normal distribution"), gen: function (r, d) {
        var c = r.pick(CTX), mu = c[1] + r.int(-3, 3), sg = c[2], intro = c[0] + TR(" ist normalverteilt mit μ = ", " is normally distributed with μ = ") + mu + TR(" und σ = ", " and σ = ") + sg + ". ";
        if (d === 1) {
            var k = r.int(1, 3), v = ["", "68,3 %", "95,4 %", "99,7 %"], t = v.map(function (x) { return EN ? x.replace(",", ".") : x; }), p = 2 * Phi(k) - 1;
            return Q(intro + TR("Wie groß ist die Wahrscheinlichkeit für einen Wert zwischen ", "What is the probability of a value between ") + (mu - k * sg) + TR(" und ", " and ") + (mu + k * sg) + TR(" ungefähr?", ", approximately?"), A.choice(r, t[k], t.slice(1).concat(["50 %"]).filter(function (x) { return x !== t[k]; })), TR("Wie viele Standardabweichungen liegen die Grenzen von μ entfernt? Nutze die Sigma-Regeln.", "How many standard deviations are the limits away from μ? Use the sigma rules."), [mu + " ± " + k + " · " + sg + TR(" ist das ", " is the ") + k + TR("σ-Intervall.", "σ interval."), "P(μ − " + (k > 1 ? k : "") + "σ ≤ X ≤ μ + " + (k > 1 ? k : "") + "σ) ≈ " + t[k]], Math.abs(p * 100 - [0, 68.27, 95.45, 99.73][k]) < 0.01);
        }
        var z1 = r.pick([-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2]), z2, x1, x2, res;
        if (d === 2) {
            x1 = mu + z1 * sg; res = Phi(z1);
            return Q(intro + TR("Berechne P(X ≤ ", "Work out P(X ≤ ") + n(x1) + TR("). Runde auf drei Nachkommastellen.", "). Round to three decimal places."), A.num(res, { dec: 3 }), TR("Taschenrechner: kumulierte Normalverteilung. Oder standardisieren: z = (x − μ) / σ.", "Calculator: cumulative normal distribution. Or standardise: z = (x − μ) / σ."), ["z = (" + n(x1) + " − " + mu + ") : " + sg + " = " + n(z1), "P(X ≤ " + n(x1) + ") = Φ(" + n(z1) + ") ≈ " + n(res, 3)], M.near(Phi(z1) + Phi(-z1), 1, 1e-9));
        }
        z1 = r.pick([-2, -1.5, -1, -0.5]); z2 = r.pick([0.5, 1, 1.5, 2, 2.5]); x1 = mu + z1 * sg; x2 = mu + z2 * sg; res = Phi(z2) - Phi(z1);
        return Q(intro + TR("Berechne P(", "Work out P(") + n(x1) + " ≤ X ≤ " + n(x2) + TR("). Runde auf drei Nachkommastellen.", "). Round to three decimal places."), A.num(res, { dec: 3 }), "P(a ≤ X ≤ b) = P(X ≤ b) − P(X ≤ a).", ["P(X ≤ " + n(x2) + ") = Φ(" + n(z2) + ") ≈ " + n(Phi(z2), 4), "P(X ≤ " + n(x1) + ") = Φ(" + n(z1) + ") ≈ " + n(Phi(z1), 4), TR("Differenz ≈ ", "Difference ≈ ") + n(res, 3)], M.near(M.simpson(pdf, z1, z2, 800), res, 1e-8));
    } });

    // ---------- Klasse 11/12: gebrochen-rationale Funktionen ----------
    function fac(p) { return p === 0 ? "x" : "(x " + H.sg(-p) + ")"; }
    E.add({ id: "s58-asymptoten", topic: "CM-S-58", title: TR("Asymptoten und Nullstellen", "Asymptotes and zeros"), gen: function (r, d) {
        var a, b, p, q, s, f;
        if (d === 1) {
            a = r.nz(-5, 5); p = r.nz(-6, 6); do { b = r.int(-9, 9); } while (a * p + b === 0);
            f = function (x) { return (a * x + b) / (x - p); };
            return Q(TR("Bestimme die senkrechte und die waagrechte Asymptote von ", "Find the vertical and the horizontal asymptote of ") + m("f(x) = " + H.fr(H.lin([[a, "x"], [b, ""]]), H.lin([[1, "x"], [-p, ""]]))) + ".", A.multi([{ l: TR("senkrecht: x", "vertical: x"), a: A.num(p) }, { l: TR("waagrecht: y", "horizontal: y"), a: A.num(a) }]), TR("Senkrecht: Wo wird der Nenner null? Waagrecht: Was passiert für sehr große x?", "Vertical: where is the denominator zero? Horizontal: what happens for very large x?"), [TR("Nenner null: x = ", "Denominator zero: x = ") + n(p) + TR(", der Zähler ist dort nicht null.", ", the numerator is not zero there."), TR("Für x → ±∞ nähert sich f(x) dem Quotienten der höchsten Koeffizienten: y = ", "For x → ±∞ f(x) approaches the ratio of the leading coefficients: y = ") + n(a)], Math.abs(f(p + 1e-9)) > 1e6 && Math.abs(f(1e9) - a) < 1e-6);
        }
        if (d === 2) {
            var ps = r.shuffle([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]); p = ps[0]; q = ps[1]; s = ps[2];
            return Q(TR("Untersuche ", "Examine ") + m("f(x) = " + H.fr(fac(p) + " · " + fac(q), fac(p) + " · " + fac(s))) + TR(". Bestimme Nullstelle, Polstelle und hebbare Definitionslücke.", ". Find the zero, the pole and the removable gap."), A.multi([{ l: TR("Nullstelle", "zero"), a: A.num(q) }, { l: TR("Polstelle", "pole"), a: A.num(s) }, { l: TR("hebbare Lücke", "removable gap"), a: A.num(p) }]), TR("Welcher Faktor steht im Zähler und im Nenner? Er lässt sich kürzen.", "Which factor appears in both numerator and denominator? It cancels."), [fac(p) + TR(" kürzt sich: hebbare Lücke bei x = ", " cancels: removable gap at x = ") + n(p), TR("Übrig bleibt ", "What remains is ") + H.fr(fac(q), fac(s)) + TR(": Nullstelle x = ", ": zero x = ") + n(q) + TR(", Polstelle x = ", ", pole x = ") + n(s)], (function () { f = function (x) { return (x - p) * (x - q) / ((x - p) * (x - s)); }; return Math.abs(f(q)) < 1e-9 && Math.abs(f(s + 1e-9)) > 1e6 && Math.abs(f(p + 1e-7)) < 1e3; })());
        }
        p = r.nz(-4, 4); b = r.int(-5, 5); do { s = r.nz(-9, 9); } while (s === 0);
        // f(x) = (x² + bx + c)/(x − p) = x + (b + p) + s/(x − p)  mit c = s − p(b + p)
        var t = b + p, c = s - p * t;
        f = function (x) { return (x * x + b * x + c) / (x - p); };
        return Q(TR("Die Funktion ", "The function ") + m("f(x) = " + H.fr(H.poly([1, b, c]), H.lin([[1, "x"], [-p, ""]]))) + TR(" hat eine schräge Asymptote y = m · x + t. Bestimme m und t.", " has an oblique asymptote y = m · x + t. Find m and t."), A.multi([{ l: "m", a: A.num(1) }, { l: "t", a: A.num(t) }]), TR("Führe die Polynomdivision durch. Der Rest geht für x → ±∞ gegen null.", "Carry out polynomial division. The remainder tends to zero as x → ±∞."), [TR("Polynomdivision: f(x) = ", "Polynomial division: f(x) = ") + H.lin([[1, "x"], [t, ""]]) + " " + (s < 0 ? "− " : "+ ") + H.fr(Math.abs(s), H.lin([[1, "x"], [-p, ""]])), TR("Asymptote: y = ", "Asymptote: y = ") + H.lin([[1, "x"], [t, ""]])], Math.abs(f(1e5) - 1e5 - t) < 1e-3);
    } });
})(typeof window !== "undefined" ? window : globalThis);
