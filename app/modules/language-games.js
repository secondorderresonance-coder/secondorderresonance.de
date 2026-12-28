/*
 * Deutsch und Englisch: baut die Aufgaben für sor-round.js
 * ------------------------------------------------------------
 *   SOR_LANG_GAMES.deutsch(key)            Übung aus data/deutsch.js
 *   SOR_LANG_GAMES.englisch(key, themen)   Übung aus data/englisch.js, themen = Liste von Themen-Kennungen oder leer
 */
(function (root) {
    "use strict";
    var t = root.$t || function (de) { return de; }, doc = root.document, L = !!(root.SOR_I18N && root.SOR_I18N.lang === "en");
    var D = root.SOR_DE, E = root.SOR_ENG, SP = root.SOR_SPEAK;
    // Bis zur aktuellen Stufe, aber vor allem Aufgaben dieser Stufe
    function level(ctx, list) { var hard = list.filter(function (x) { return x[0] === ctx.d; }), low = list.filter(function (x) { return x[0] < ctx.d; }); return low.length && Math.random() < 0.25 ? low : hard.length ? hard : list; }
    function draw(ctx, list, k) { return ctx.fresh(level(ctx, list), function (x) { return x[k || 1] + "|" + (x[2] || ""); }); }
    function choice(ctx, q, right, wrong, info) { var o = ctx.shuffle([right].concat(wrong)); return { q: q, kind: "choice", options: o, answer: o.indexOf(right), info: info }; }
    function gap(s) { return s.replace(/_/g, '<span class="lk" role="img" aria-label="' + t("Lücke", "gap") + '">&nbsp;</span>'); }
    function filled(s, a) { var parts = a.split(/, | … /), i = 0; return s.replace(/_/g, function () { return "<strong>" + (parts[i++] || parts[0]) + "</strong>"; }); }

    // Wort kurz zeigen, danach aus dem Kopf schreiben
    function flash(word, ms, info) {
        return { q: t("Merk dir das Wort und schreib es richtig.", "Remember the word and spell it correctly."), kind: "custom", info: info, mount: function (el, api) {
            var self = this, shown = 0;
            el.innerHTML = '<div class="flash" aria-live="assertive"></div><div class="flash-act"><button type="button" class="btn btn-primary" data-show>' + t("Wort zeigen", "Show the word") + '</button><button type="button" class="btn btn-ghost" data-say hidden>🔊 ' + t("Anhören", "Listen") + '</button></div><form class="rd-text" hidden><input class="input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="' + t("Wort schreiben", "Write the word") + '"><button class="btn btn-primary" type="submit">' + t("Prüfen", "Check") + "</button></form>";
            var box = el.querySelector(".flash"), b = el.querySelector("[data-show]"), f = el.querySelector("form"), inp = f.querySelector("input"), say = el.querySelector("[data-say]");
            if (SP && SP.has("de")) { say.hidden = false; say.onclick = function () { SP.sayText(word, "de"); }; }
            b.onclick = function () {
                shown += 1; if (shown > 1) self.hint = true; box.textContent = word; b.disabled = true; f.hidden = true;
                setTimeout(function () { if (!box.isConnected) return; box.textContent = "• • •"; b.disabled = false; b.textContent = t("Noch einmal zeigen", "Show again"); b.className = "btn btn-ghost"; f.hidden = false; inp.focus({ preventScroll: true }); }, ms);
            };
            f.onsubmit = function (ev) { ev.preventDefault(); var v = inp.value.trim(); if (!v || inp.disabled) return; inp.disabled = true; f.querySelector("button").hidden = true; b.hidden = true; box.textContent = word; api.done(v === word, shown <= 1); };
        } };
    }

    // Weitere richtige Lösungen: Mehrzahlformen und Verben, die das Perfekt je nach Bedeutung mit haben oder sein bilden
    var PL = { Konto: ["Kontos", "Konti"], Thema: ["Themata"] }, AUX = ["fahren", "fliegen", "ziehen", "frieren"];
    function forms(a, both) { var l = both ? [a, a.replace(/^(ist|hat)/, function (h) { return h === "ist" ? "hat" : "ist"; })] : [a]; return l.concat(l.map(function (f) { return "er " + f; }), l.map(function (f) { return "sie " + f; }), l.map(function (f) { return "es " + f; })); }

    var DE = {
        artikel: function (ctx) { var x = draw(ctx, D.nomen, 2), o = ["der", "die", "das"]; return { q: t("Welcher Artikel passt? ", "Which article fits? ") + "<em>" + x[2] + "</em>", kind: "choice", options: o, answer: o.indexOf(x[1]), info: "<strong>" + x[1] + " " + x[2] + "</strong>, die " + x[3] }; },
        mehrzahl: function (ctx) { var x = draw(ctx, D.nomen, 2); return { q: x[1] + " " + x[2] + ", " + t("viele …?", "many …?"), kind: "text", strict: true, accept: [x[3], "die " + x[3]].concat(PL[x[2]] || []), info: x[1] + " " + x[2] + ", <strong>die " + x[3] + "</strong>" }; },
        richtig: function (ctx) { var x = draw(ctx, D.richtig); return choice(ctx, t("Welche Schreibweise ist richtig?", "Which spelling is right?"), x[1], x.slice(2, 5), "<strong>" + x[1] + ".</strong> " + x[5]); },
        blitz: function (ctx) { var x = draw(ctx, D.blitz); return flash(x[1], [2600, 1900, 1500][ctx.d - 1], "<strong>" + x[1] + "</strong>"); },
        stolper: function (ctx) { var x = draw(ctx, D.stolper); return choice(ctx, gap(x[1]), x[2], [x[3]], filled(x[1], x[2]) + "<br>" + x[4]); },
        wortart: function (ctx) {
            var x = draw(ctx, D.wortart), all = [["Nomen", "Verb", "Adjektiv"], ["Nomen", "Verb", "Adjektiv", "Artikel", "Pronomen", "Präposition"], ["Nomen", "Verb", "Adjektiv", "Pronomen", "Präposition", "Konjunktion", "Adverb"]][x[0] - 1];
            var o = x[0] === 1 ? all : [x[2]].concat(ctx.shuffle(all.filter(function (w) { return w !== x[2]; })).slice(0, 3)).sort();
            return { q: t("Welche Wortart ist markiert?", "What part of speech is highlighted?") + "<br>" + x[1], kind: "choice", options: o, answer: o.indexOf(x[2]), info: "<strong>" + x[2] + ".</strong> " + WA[x[2]] };
        },
        faelle: function (ctx) { var x = draw(ctx, D.faelle), o = x[0] === 1 ? ["Nominativ", "Dativ", "Akkusativ"] : ["Nominativ", "Genitiv", "Dativ", "Akkusativ"]; return { q: t("In welchem Fall steht der markierte Teil?", "Which case is the highlighted part in?") + "<br>" + x[1], kind: "choice", options: o, answer: o.indexOf(x[2]), info: "<strong>" + x[2] + ".</strong> " + x[3] }; },
        satzglied: function (ctx) { var x = draw(ctx, D.satzglied), all = D.satzglied.map(function (y) { return y[0] <= x[0] ? y[2] : null; }).filter(function (y, i, a) { return y && y !== x[2] && a.indexOf(y) === i; }); return choice(ctx, t("Welches Satzglied ist markiert?", "Which part of the sentence is highlighted?") + "<br>" + x[1], x[2], ctx.shuffle(all).slice(0, 3), "<strong>" + x[2] + ".</strong> " + x[3]); },
        verben: function (ctx) {
            var x = draw(ctx, D.verben), perf = ctx.d > 1 && Math.random() < 0.5, a = perf ? x[3] : x[2];
            return { q: "<em>" + x[1] + "</em><br>" + (perf ? t("Perfekt: er, sie oder es …", "Perfekt: er, sie or es …") : t("Präteritum: er, sie oder es …", "Präteritum: er, sie or es …")), kind: "text", strict: true, accept: forms(a, perf && AUX.indexOf(x[1]) !== -1), info: x[1] + ", <strong>" + x[2] + "</strong>, <strong>" + x[3] + "</strong>" };
        },
        komma: function (ctx) { var x = draw(ctx, D.komma); return choice(ctx, t("Welcher Satz ist richtig?", "Which sentence is right?"), x[1], [x[2], x[3]], x[4]); }
    };
    var WA = { Nomen: t("Nomen benennen Lebewesen, Dinge oder Gefühle und werden großgeschrieben.", "Nouns name living things, objects or feelings and are capitalised."), Verb: t("Verben sagen, was jemand tut oder was geschieht.", "Verbs say what someone does or what happens."), Adjektiv: t("Adjektive beschreiben, wie etwas ist.", "Adjectives describe what something is like."), Artikel: t("Artikel begleiten ein Nomen: der, die, das, ein, eine.", "Articles go with a noun: der, die, das, ein, eine."), Pronomen: t("Pronomen stehen für ein Nomen: ich, er, sie, mir, dich.", "Pronouns stand for a noun: ich, er, sie, mir, dich."), "Präposition": t("Präpositionen zeigen ein Verhältnis: auf, unter, mit, wegen.", "Prepositions show a relation: auf, unter, mit, wegen."), Konjunktion: t("Konjunktionen verbinden Wörter oder Sätze: und, oder, weil, obwohl.", "Conjunctions link words or clauses: und, oder, weil, obwohl."), Adverb: t("Adverbien sagen, wann, wo, wie oder warum: heute, dort, gern.", "Adverbs say when, where, how or why: heute, dort, gern.") };

    // ---------- Englisch ----------
    function en1(w) { return w.split("/")[0]; }
    function words(themen) { var out = []; E.themen.forEach(function (th) { if (!themen || !themen.length || themen.indexOf(th.id) !== -1) th.w.forEach(function (w) { out.push([w[0], w[1], w[2], th]); }); }); return out; }
    function others(ctx, x) { return ctx.shuffle(x[3].w.filter(function (w) { return w[1] !== x[1]; })).slice(0, 3); }
    function EN(themen) {
        var W = words(themen);
        return {
            vokabeln: function (ctx) {
                var x = draw(ctx, W), o = others(ctx, x), back = Math.random() < 0.5, info = "<strong>" + en1(x[1]) + "</strong> = " + x[2];
                return back ? choice(ctx, t("Was heißt ", "What does this mean: ") + "<em>" + en1(x[1]) + "</em>?", x[2], o.map(function (w) { return w[2]; }), info) : choice(ctx, t("Auf Englisch: ", "In English: ") + "<em>" + x[2] + "</em>", en1(x[1]), o.map(function (w) { return en1(w[1]); }), info);
            },
            schreiben: function (ctx) { var x = draw(ctx, W), alt = x[1].split("/"); return { q: t("Schreib auf Englisch: ", "Write in English: ") + "<em>" + x[2] + "</em>", kind: "text", accept: alt.concat(alt.map(function (a) { return "the " + a; }), alt.map(function (a) { return "to " + a; }), alt.map(function (a) { return "a " + a; }), alt.map(function (a) { return "an " + a; })), info: x[2] + " = <strong>" + alt.join("</strong>, <strong>") + "</strong>" }; },
            hoeren: function (ctx) {
                var x = draw(ctx, W), w = en1(x[1]), o = ctx.shuffle([x].concat(others(ctx, x).map(function (y) { return [y[0], y[1], y[2]]; }))), can = SP && SP.has("en");
                if (!can) return { q: t("Dein Gerät hat keine englische Stimme. Lies das Wort und finde die Bedeutung: ", "Your device has no English voice. Read the word and find its meaning: ") + "<em>" + w + "</em>", kind: "choice", options: o.map(function (y) { return y[2]; }), answer: o.indexOf(x), info: "<strong>" + w + "</strong> = " + x[2] };
                setTimeout(function () { SP.sayText(w, "en"); }, 350);
                return { q: t("Was hast du gehört?", "What did you hear?"), pic: '<p style="text-align:center;margin:0.4rem 0 1rem"><button type="button" class="btn btn-ghost" onclick="SOR_SPEAK.sayText(\'' + w.replace(/[^A-Za-z ]/g, "") + '\',\'en\')">🔊 ' + t("Noch einmal hören", "Listen again") + "</button></p>", kind: "choice", options: o.map(function (y) { return ctx.d === 1 ? y[2] : en1(y[1]); }), answer: o.indexOf(x), info: "<strong>" + w + "</strong> = " + x[2] };
            },
            verben: function (ctx) { var x = draw(ctx, E.verben), part = ctx.d > 1 && Math.random() < 0.5, a = (part ? x[3] : x[2]).split("/"); return { q: "<em>" + x[1] + "</em> (" + x[4] + ")<br>" + (part ? "past participle: have …" : "simple past: yesterday I …"), kind: "text", accept: a.concat(a.map(function (f) { return (part ? "have " : "I ") + f; })), info: x[1] + ", <strong>" + x[2] + "</strong>, <strong>" + x[3].replace("/", "</strong> " + t("oder", "or") + " <strong>") + "</strong>" }; },
            zeiten: function (ctx) { return cloze(ctx, E.zeiten); },
            grammatik: function (ctx) { return cloze(ctx, E.grammatik); },
            satz: function (ctx) { var x = draw(ctx, E.satz), w = x[1].split("|"); return { q: t("Tippe die Teile in der richtigen Reihenfolge an: ", "Tap the parts in the right order: ") + "<em>" + x[2] + "</em>", kind: "order", inline: true, items: ctx.shuffle(w.map(function (s, i) { return { html: s, v: i, val: "" }; })), info: "<strong>" + w.join(" ") + "</strong>" }; }
        };
    }
    function cloze(ctx, list) { var x = draw(ctx, list); return choice(ctx, gap(x[1]), x[2], x.slice(3, 6), filled(x[1], x[2]) + "<br>" + x[L ? 7 : 6]); }
    root.SOR_LANG_GAMES = { deutsch: function (key) { return DE[key]; }, englisch: function (key, themen) { return EN(themen)[key]; }, flash: flash };
})(typeof window !== "undefined" ? window : globalThis);
