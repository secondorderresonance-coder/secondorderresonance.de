/*
 * SOR Geografie-Spiele. SOR_GEO_GAMES(key, region) liefert die make-Funktion für SOR_ROUND.
 * Daten: app/data/geo-data.js, geo-germany.js. Zahlenformat und Kennzahlen auch für den Entdecker-Globus (SOR_GEO_FMT).
 */
(function (root) {
    "use strict";
    var t = root.$t, en = root.SOR_I18N.lang === "en", ALL = root.SOR_GEO.countries, BY = {}, DEU = root.SOR_GERMANY.states, loc = en ? "en-GB" : "de-DE";
    ALL.forEach(function (c) { BY[c.i] = c; });
    var CT = { EU: t("Europa", "Europe"), AS: t("Asien", "Asia"), AF: t("Afrika", "Africa"), NA: t("Nordamerika", "North America"), SA: t("Südamerika", "South America"), OC: t("Ozeanien", "Oceania") };
    var VIEW = { EU: [52, 14, 2.6], AS: [32, 84, 1.45], AF: [3, 20, 1.6], NA: [38, -92, 1.6], SA: [-20, -60, 1.8], OC: [-18, 160, 1.6], W: [30, 12, 1] };
    var name = function (c) { return en ? c.en : c.de; }, cap = function (c) { return en ? c.ce : c.c; };
    var flag = function (c, cls) { return '<img class="flag ' + (cls || "") + '" src="./assets/flags/' + c.f + '" alt="" width="160" height="120" loading="eager">'; };
    function n(x, d) { return x.toLocaleString(loc, { maximumFractionDigits: d === undefined ? 0 : d, minimumFractionDigits: 0 }); }
    function people(p) { return p < 2000 ? t("rund ", "about ") + n(p) : p < 1e6 ? n(Math.round(p / 1000) * 1000) : p < 1e9 ? n(p / 1e6, 1) + t(" Mio.", " million") : n(p / 1e9, 2) + t(" Mrd.", " billion"); }
    function area(a) { return n(a, a < 10 ? 2 : 0) + " km²"; }
    function gdp(g) { return (g < 1000 ? n(g) + t(" Mio.", " million") : g < 1e6 ? n(g / 1000, g < 1e5 ? 1 : 0) + t(" Mrd.", " billion") : n(g / 1e6, 2) + t(" Bio.", " trillion")) + " US-$"; }
    var M = {
        p: { label: t("Einwohner", "Population"), more: t("Welches Land hat mehr Einwohner?", "Which country has more people?"), order: t("Ordne nach Einwohnern: Tippe zuerst das Land mit den <em>wenigsten</em> an.", "Order by population: tap the country with the <em>fewest</em> first."), get: function (c) { return c.p; }, fmt: people },
        a: { label: t("Fläche", "Area"), more: t("Welches Land ist größer (Fläche)?", "Which country is larger (area)?"), order: t("Ordne nach Fläche: Tippe zuerst das <em>kleinste</em> Land an.", "Order by area: tap the <em>smallest</em> country first."), get: function (c) { return c.a; }, fmt: area },
        g: { label: t("BIP", "GDP"), more: t("Welches Land hat das größere Bruttoinlandsprodukt (BIP)?", "Which country has the larger gross domestic product (GDP)?"), order: t("Ordne nach BIP: Tippe zuerst das Land mit dem <em>kleinsten</em> an.", "Order by GDP: tap the country with the <em>smallest</em> first."), get: function (c) { return c.g || 0; }, fmt: gdp },
        k: { label: t("BIP pro Kopf", "GDP per person"), more: t("Wo ist das BIP pro Kopf höher?", "Where is GDP per person higher?"), order: t("Ordne nach BIP pro Kopf: Tippe zuerst das Land mit dem <em>niedrigsten</em> an.", "Order by GDP per person: tap the <em>lowest</em> first."), get: function (c) { return c.g ? c.g * 1e6 / c.p : 0; }, fmt: function (x) { return n(Math.round(x / 10) * 10) + " US-$"; } },
        d: { label: t("Einwohner pro km²", "People per km²"), get: function (c) { return c.p / c.a; }, fmt: function (x) { return n(x, x < 10 ? 1 : 0) + t(" pro km²", " per km²"); } }
    };
    root.SOR_GEO_FMT = { M: M, CT: CT, VIEW: VIEW, name: name, cap: cap, flag: flag, by: BY };

    // Auswahl nach Region und Bekanntheit, bei kleinen Regionen notfalls eine Stufe mehr
    function pool(region, d) {
        var r = ALL.filter(function (c) { return region === "W" || c.ct === region; }), lv = d, out;
        do { out = r.filter(function (c) { return c.lv <= lv; }); lv += 1; } while (out.length < 10 && lv <= 3);
        return out;
    }
    var id = function (c) { return c.i; };
    // Diese Flaggen sind (fast) gleich und kommen nie gemeinsam als Antwort vor
    var TWINS = [["IDN", "MCO"], ["ROU", "TCD"]];
    function twin(a, b) { return TWINS.some(function (p) { return p.indexOf(a.i) !== -1 && p.indexOf(b.i) !== -1; }); }
    var ALIKE = [["NLD", "LUX", "HRV", "PRY"], ["RUS", "SVK", "SVN", "SRB"], ["IRL", "CIV", "ITA", "IND", "NER"], ["AUS", "NZL", "FJI", "TUV"], ["NOR", "ISL", "DNK", "FIN", "SWE"], ["BEL", "DEU", "ROU", "TCD", "AND", "MDA"], ["POL", "IDN", "MCO", "SGP", "AUT"], ["COL", "ECU", "VEN", "ARM"], ["MLI", "GIN", "SEN", "CMR", "BEN", "COG"], ["EGY", "SYR", "IRQ", "YEM", "SDN"], ["JOR", "PSE", "KWT", "ARE", "SDN"], ["HND", "NIC", "SLV", "GTM", "ARG", "URY"], ["TUR", "TUN", "PAK", "DZA", "AZE", "MDV"], ["USA", "LBR", "MYS", "CHL"], ["EST", "LVA", "LTU", "GAB", "SLE", "BWA"], ["HUN", "BGR", "TJK", "IRN", "OMN"]];
    // Falsche Antworten: zuerst derselbe Kontinent, bei Flaggen ähnliche
    function others(ctx, c, k, d, flags) {
        var a = [];
        if (flags && d > 1) ALIKE.forEach(function (g) { if (g.indexOf(c.i) !== -1) a = a.concat(ctx.shuffle(g).filter(function (x) { return x !== c.i && BY[x]; }).map(function (x) { return BY[x]; })); });
        a = a.concat(ctx.shuffle(ALL.filter(function (x) { return x.ct === c.ct && x.lv <= Math.max(d, c.lv); })), ctx.shuffle(ALL.filter(function (x) { return x.lv <= d; })));
        return a.filter(function (x, i) { return x !== c && a.indexOf(x) === i && !(flags && twin(x, c)); }).reduce(function (o, x) { if (o.length < k && !(flags && o.some(function (y) { return twin(x, y); }))) o.push(x); return o; }, []);
    }
    function choices(ctx, c, wrong, html, cls) { var all = ctx.shuffle([c].concat(wrong)); return { kind: "choice", options: all.map(html), answer: all.indexOf(c), cls: cls || "" }; }
    function mix(a, b) { Object.keys(b).forEach(function (k) { a[k] = b[k]; }); return a; }
    function facts(c) { return "<strong>" + name(c) + "</strong>: " + t("Hauptstadt ", "capital ") + cap(c) + ", " + people(c.p) + t(" Einwohner", " people") + ", " + CT[c.ct] + "." + (c.cn ? " " + c.cn[en ? 1 : 0] : ""); }

    function globeBox(el, label) {
        el.innerHTML = '<div class="rd-globe"><canvas role="application" aria-label="' + label + '"></canvas><div class="zoom"><button type="button" aria-label="' + t("Vergrößern", "Zoom in") + '">+</button><button type="button" aria-label="' + t("Verkleinern", "Zoom out") + '">−</button></div></div>';
        return el.querySelector("canvas");
    }
    function zoomBtns(el, g) { var b = el.querySelectorAll(".zoom button"); b[0].onclick = function () { g.zoomBy(1.5); }; b[1].onclick = function () { g.zoomBy(1 / 1.5); }; }

    var G = {
        finden: function (region) {
            return function (ctx) {
                var c = ctx.fresh(pool(region, ctx.d), id);
                return { q: t("Finde ", "Find ") + "<em>" + name(c) + "</em>", kind: "custom", info: facts(c), mount: function (el, api) {
                    var cv = globeBox(el, t("Globus. Pfeiltasten drehen, Plus und Minus zoomen, Enter wählt das Land in der Mitte.", "Globe. Arrow keys rotate, plus and minus zoom, Enter picks the country in the centre.")), tries = 0, col = {}, over = false;
                    var g = root.SOR_GLOBE.create(cv, { onPick: function (i) {
                        if (over || !i || col[i]) return;
                        if (i === c.i) { over = true; col[i] = "#4ade80"; g.colors(col); api.done(true, tries === 0); return; }
                        tries += 1; col[i] = "#e94560";
                        if (tries === 1) { g.colors(col); api.say(t("Das ist <strong>", "That is <strong>") + g.name(i) + t("</strong>. Noch ein Versuch! Tipp: ", "</strong>. One more try! Hint: ") + hint(c, i)); return; }
                        over = true; col[c.i] = "#f5c518"; g.colors(col); g.focus(c.i); api.done(false, false);
                    } }), v = VIEW[region === "W" ? c.ct : region];
                    zoomBtns(el, g); el.globe = g; cv.sorGlobe = g; g.colors({});
                    // Startblick: bei leichter Stufe schon auf dem richtigen Kontinent, sonst irgendwo
                    var s = region !== "W" || ctx.d === 1 ? v : VIEW.W; g.spinTo(s[0], s[1], s[2]);
                } };
            };
        },
        erkennen: function (region) {
            return function (ctx) {
                var c = ctx.fresh(pool(region, ctx.d), id);
                return mix({ q: t("Welches Land leuchtet?", "Which country is lit up?"), info: facts(c), pic: '<div class="gl-slot"></div>' }, mix(choices(ctx, c, others(ctx, c, 3, ctx.d), name), { after: c }));
            };
        },
        hauptstadt: function (region) {
            return function (ctx) {
                var c = ctx.fresh(pool(region, ctx.d).filter(function (x) { return x.q !== 0 && x.i !== "VAT" && x.i !== "SGP" && x.i !== "MCO" && x.i !== "SMR" && x.i !== "LUX" && x.i !== "DJI"; }), id), w = others(ctx, c, 6, ctx.d).filter(function (x) { return x.q !== 0; }).slice(0, 3), r = Math.random();
                if (ctx.d === 3 && r < 0.4) return { q: t("Wie heißt die Hauptstadt? ", "What is the capital? ") + "<em>" + name(c) + "</em>", kind: "text", accept: [c.c, c.ce].concat({ "UKR": ["Kyjiw", "Kiev"], "MDA": ["Kischinau", "Kishinev"], "USA": ["Washington"], "LKA": ["Kotte"], "MNG": ["Ulan Bator"], "MMR": ["Nay Pyi Taw"], "CHL": ["Santiago"], "MEX": ["Mexico Stadt", "Ciudad de Mexico"], "KIR": ["Tarawa", "Bairiki"], "GNQ": ["La Paz"], "TON": ["Nukualofa"] }[c.i] || []), info: facts(c) };
                if (r < 0.7) return mix({ q: t("Wie heißt die Hauptstadt? ", "What is the capital? ") + "<em>" + name(c) + "</em>", info: facts(c) }, choices(ctx, c, w, cap));
                return mix({ q: "<em>" + cap(c) + "</em>: " + t("Hauptstadt von welchem Land?", "the capital of which country?"), info: facts(c) }, choices(ctx, c, w, name));
            };
        },
        flagge: function (region) {
            return function (ctx) {
                var c = ctx.fresh(pool(region, ctx.d), id), w = others(ctx, c, 3, ctx.d, true), tw = TWINS.filter(function (p) { return p.indexOf(c.i) !== -1; })[0], add = tw ? " " + t("Fast dieselbe Flagge hat ", "Almost the same flag belongs to ") + name(BY[tw[0] === c.i ? tw[1] : tw[0]]) + "." : "";
                if (Math.random() < 0.5) return mix({ q: t("Zu welchem Land gehört diese Flagge?", "Which country does this flag belong to?"), pic: flag(c, "rd-flag"), info: facts(c) + add }, choices(ctx, c, w, name));
                return mix({ q: t("Welche Flagge gehört zu diesem Land? ", "Which flag belongs to this country? ") + "<em>" + name(c) + "</em>", info: facts(c) + add }, choices(ctx, c, w, function (x) { return flag(x); }, "pics"));
            };
        },
        vergleich: function (region) {
            return function (ctx) {
                var k = ctx.pick(ctx.d === 1 ? ["p", "a"] : ["p", "a", "g", "k"]), X = M[k], P = pool(region, ctx.d).filter(X.get), a = ctx.fresh(P, id), min = [2, 1.5, 1.2][ctx.d - 1], max = [15, 6, 3][ctx.d - 1], b, i = 0;
                do { b = ctx.pick(P); i += 1; } while (i < 600 && (b === a || Math.max(X.get(a), X.get(b)) / Math.min(X.get(a), X.get(b)) < min || (i < 300 && Math.max(X.get(a), X.get(b)) / Math.min(X.get(a), X.get(b)) > max)));
                var win = X.get(a) > X.get(b) ? a : b, all = ctx.shuffle([a, b]);
                return { q: X.more, kind: "choice", cls: "two", options: all.map(function (c) { return flag(c) + "<span>" + name(c) + '</span><span class="rd-val"></span>'; }), answer: all.indexOf(win), reveal: function (el) { el.querySelectorAll(".rd-val").forEach(function (v, j) { v.textContent = X.fmt(X.get(all[j])); }); }, info: X.label + ": " + name(win) + t(" liegt vorn, etwa ", " is ahead, about ") + n(X.get(win) / X.get(win === a ? b : a), 1) + t("-mal so viel.", " times as much.") + (k === "k" || k === "g" ? " " + t("Stand ", "As of ") + Math.min(a.gy, b.gy) + "." : "") };
            };
        },
        ordnen: function (region) {
            return function (ctx) {
                var k = ctx.pick(ctx.d === 1 ? ["p", "a"] : ["p", "a", "g", "k"]), X = M[k], P = pool(region, ctx.d).filter(X.get), min = [1.6, 1.35, 1.2][ctx.d - 1], got = [], i = 0;
                got.push(ctx.fresh(P, id));
                while (got.length < 4 && i < 900) { var c = ctx.pick(P); i += 1; if (got.every(function (x) { return x !== c && Math.max(X.get(x), X.get(c)) / Math.min(X.get(x), X.get(c)) >= min; })) got.push(c); }
                return { q: X.order, kind: "order", items: got.map(function (c) { return { html: '<span style="display:flex;align-items:center;gap:0.7rem">' + flag(c, "mini") + name(c) + "</span>", v: X.get(c), val: X.fmt(X.get(c)) }; }) };
            };
        },
        detektiv: function (region) {
            return function (ctx) {
                var P = pool(region, ctx.d).filter(function (c) { return c.g; }), c = ctx.fresh(P, id), nb = c.n.length;
                var clues = [
                    "🧭 " + t("Kontinent: ", "Continent: ") + CT[c.ct] + ". " + (nb ? t("Grenzt an ", "Borders ") + nb + (nb === 1 ? t(" Land.", " country.") : t(" Länder.", " countries.")) : t("Hat keine Landgrenze zu einem anderen Staat.", "Has no land border with another country.")),
                    "👥 " + people(c.p) + t(" Einwohner auf ", " people on ") + area(c.a) + ".",
                    "💶 " + t("BIP pro Kopf: etwa ", "GDP per person: about ") + M.k.fmt(M.k.get(c)) + ".",
                    nb ? "🤝 " + t("Ein Nachbarland ist ", "One neighbour is ") + name(BY[ctx.pick(c.n)]) + "." : "🌊 " + t("Ringsum liegt nur Meer.", "There is nothing but sea all around."),
                    "🏛️ " + t("Die Hauptstadt beginnt mit „", "The capital starts with “") + cap(c).charAt(0) + t("“.", "”."),
                    "🚩 " + t("Die Flagge: ", "The flag: ") + '<img class="flag" style="width:72px" src="./assets/flags/' + c.f + '" alt="">'
                ];
                return mix({ q: t("Welches Land wird gesucht?", "Which country are we looking for?"), clues: clues, open: 2, info: facts(c) }, choices(ctx, c, others(ctx, c, 5, ctx.d), name));
            };
        },
        bundesland: function () {
            var nm = function (s) { return en ? s.en : s.de; }, cp = function (s) { return en ? s.ce : s.c; }, city = { BE: 1, HB: 1, HH: 1 };
            function map(col, click) { return '<svg class="de-map" viewBox="' + root.SOR_GERMANY.viewBox + '" role="img" aria-label="' + t("Karte der Bundesländer", "Map of the German states") + '">' + DEU.slice().sort(function (a, b) { return b.a - a.a; }).map(function (s) { return '<path d="' + s.d + '" data-s="' + s.i + '"' + (click ? ' tabindex="0" role="button" aria-label="' + t("Bundesland auf der Karte", "State on the map") + '"' : "") + ' style="' + (col[s.i] ? "fill:" + col[s.i] : "") + '"/>'; }).join("") + "</svg>"; }
            function info(s) { return "<strong>" + nm(s) + "</strong>: " + (city[s.i] ? t("Stadtstaat", "city state") : t("Hauptstadt ", "capital ") + cp(s)) + ", " + people(s.p) + t(" Einwohner, ", " people, ") + area(s.a) + "."; }
            return function (ctx) {
                var kind = ctx.pick(ctx.d === 1 ? ["map", "find"] : ctx.d === 2 ? ["find", "cap", "map"] : ["cap", "rev", "find", "size"]), P = DEU.filter(function (s) { return kind === "cap" || kind === "rev" ? !city[s.i] : true; }), s = ctx.fresh(P, function (x) { return x.i; });
                var w = ctx.shuffle(P.filter(function (x) { return x !== s; })).slice(0, 3), col = {};
                if (kind === "map") { col[s.i] = "#f5c518"; return mix({ q: t("Welches Bundesland ist markiert?", "Which state is highlighted?"), pic: map(col), info: info(s) }, choices(ctx, s, w, nm)); }
                if (kind === "cap") return mix({ q: t("Wie heißt die Landeshauptstadt? ", "What is the state capital? ") + "<em>" + nm(s) + "</em>", info: info(s) }, choices(ctx, s, w, cp));
                if (kind === "rev") return mix({ q: "<em>" + cp(s) + "</em>: " + t("Landeshauptstadt von welchem Bundesland?", "the capital of which state?"), info: info(s) }, choices(ctx, s, w, nm));
                if (kind === "size") { var two = [s, ctx.pick(P.filter(function (x) { return Math.max(x.p, s.p) / Math.min(x.p, s.p) > 1.15; }))], win = two[0].p > two[1].p ? two[0] : two[1]; return { q: t("Welches Bundesland hat mehr Einwohner?", "Which state has more people?"), kind: "choice", cls: "two", options: two.map(function (x) { return "<span>" + nm(x) + '</span><span class="rd-val"></span>'; }), answer: two.indexOf(win), reveal: function (el) { el.querySelectorAll(".rd-val").forEach(function (v, j) { v.textContent = people(two[j].p); }); }, info: info(win) }; }
                return { q: t("Tippe auf ", "Tap ") + "<em>" + nm(s) + "</em>", kind: "custom", info: info(s), mount: function (el, api) {
                    el.innerHTML = map({}, true); var over = false, tries = 0, svg = el.firstChild;
                    function take(p) {
                        var i = p && p.getAttribute("data-s"); if (!i || over || p.style.fill) return;
                        if (i === s.i) { over = true; p.style.fill = "#4ade80"; api.done(true, tries === 0); return; }
                        tries += 1; p.style.fill = "#e94560";
                        if (tries === 1) { api.say(t("Das ist <strong>", "That is <strong>") + nm(DEU.filter(function (x) { return x.i === i; })[0]) + t("</strong>. Noch ein Versuch!", "</strong>. One more try!")); return; }
                        over = true; svg.querySelector('[data-s="' + s.i + '"]').style.fill = "#f5c518"; api.done(false, false);
                    }
                    svg.addEventListener("click", function (e) { take(e.target.closest("[data-s]")); });
                    svg.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); take(e.target.closest("[data-s]")); } });
                } };
            };
        }
    };
    // Himmelsrichtung vom falschen zum gesuchten Land
    function hint(c, wrongId) {
        var w = BY[wrongId]; if (!w) return CT[c.ct] + ".";
        var dy = c.ll[0] - w.ll[0], dx = ((c.ll[1] - w.ll[1] + 540) % 360 - 180) * Math.cos((c.ll[0] + w.ll[0]) / 2 * Math.PI / 180), a = Math.atan2(dy, dx) * 180 / Math.PI;
        var dir = t("Osten,Nordosten,Norden,Nordwesten,Westen,Südwesten,Süden,Südosten", "east,north-east,north,north-west,west,south-west,south,south-east").split(",")[(Math.round(a / 45) + 8) % 8];
        return t("Such weiter im ", "Look further ") + dir + "." + (w.ct !== c.ct ? " (" + CT[c.ct] + ")" : "");
    }
    root.SOR_GEO_GAMES = function (key, region) {
        var make = G[key](region);
        if (key !== "erkennen") return make;
        // Globus-Bild erst nach dem Einfügen aufbauen
        return function (ctx) {
            var q = make(ctx), c = q.after;
            root.requestAnimationFrame(function () {
                var slot = document.querySelector(".gl-slot"); if (!slot) return;
                var cv = globeBox(slot, t("Globus, ein Land ist gelb markiert", "Globe with one country highlighted in yellow")), col = {}, g = root.SOR_GLOBE.create(cv, {}); col[c.i] = "#f5c518"; g.active([]); g.colors(col); zoomBtns(slot, g);
                g.spinTo(c.ll[0], c.ll[1], Math.max(1.25, Math.min(4.5, Math.sqrt(900000 / Math.max(1500, c.a)) * 1.6)));
            });
            return q;
        };
    };
})(window);
