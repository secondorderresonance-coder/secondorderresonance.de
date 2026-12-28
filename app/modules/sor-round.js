/*
 * SOR Spielrunde: gemeinsames Gerüst für kurze Quizspiele (Geografie, Chemie, Geschichte)
 * ------------------------------------------------------------
 *   SOR_ROUND.play(host, { topic, make, difficulty, back })
 *     topic       Eintrag aus SOR_SUBJECTS.topics (id, topic, endless)
 *     make(ctx)   liefert eine Aufgabe. ctx.d Schwierigkeit 1 bis 3, ctx.fresh(liste, schluessel) zieht ohne Wiederholung
 *     difficulty  0 = automatisch nach Lernstand, sonst 1 bis 3
 *   Aufgabe:
 *     { q, kind: "choice", options: [html], answer, cls }      Auswahl, cls "two" | "pics" | ""
 *     { q, kind: "text", accept: [..], show }                  Eingabe, Akzente und Großschreibung sind egal
 *                                                              mit strict: true zählt die genaue Schreibweise
 *     { q, kind: "order", items: [{ html, v, val }] }          antippen in aufsteigender Reihenfolge von v
 *     { q, kind: "custom", mount(el, api) }                    eigene Fläche, meldet api.done(ok, ersterVersuch)
 *     dazu optional: clues [html] mit open (Anzahl offen), reveal(el), info (Erklärung nach der Antwort)
 *     still: true für ernste Themen, dann ohne Konfetti und Maskottchen
 * Zugang (sor-gate.js), XP und Sterne (rewards.js) laufen wie im Übungsbereich.
 */
(function (root) {
    "use strict";
    var t = root.$t || function (de) { return de; }, doc = root.document;
    function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").replace(/[^a-z0-9]/g, ""); }
    function exact(s) { return String(s || "").trim().replace(/\s+/g, " ").replace(/[’`´]/g, "'"); }
    function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i -= 1) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
    function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
    function bestKey(id) { return "sor-best-" + id; }
    function best(id) { try { return parseInt(root.localStorage.getItem(bestKey(id)), 10) || 0; } catch (e) { return 0; } }

    function play(host, o) {
        var REW = root.SOR_REWARDS, G = root.SOR_GATE, NAV = root.SOR_NAV, T = o.topic, total = T.endless ? 0 : 10;
        var S = { i: 0, ok: 0, xp: 0, res: [], seen: {} }, cur = null, phase = "", keyFn = null, record = best(T.id);
        host.innerHTML = "";
        var top = doc.createElement("div"), card = doc.createElement("section"); top.className = "rd-top"; card.className = "rd-card"; card.setAttribute("aria-live", "polite"); host.appendChild(top); host.appendChild(card);
        function drawTop() {
            var mid = "";
            if (total) { for (var k = 0; k < total; k += 1) mid += '<b class="' + (S.res[k] === undefined ? (k === S.i ? "now" : "") : S.res[k] ? "ok" : "no") + '"></b>'; mid = '<div class="rd-segs" role="img" aria-label="' + t("Aufgabe ", "Task ") + Math.min(total, S.i + 1) + t(" von ", " of ") + total + '">' + mid + "</div>"; }
            else mid = '<div class="rd-run">🔥 ' + S.ok + "<small>" + t("Rekord ", "Best ") + Math.max(record, S.ok) + "</small></div>";
            top.innerHTML = '<button type="button" class="x" aria-label="' + t("Beenden", "Quit") + '">✕</button>' + mid + '<span class="sor-pill xp">+' + S.xp + " XP</span>";
            top.querySelector(".x").onclick = leave;
        }
        function leave() { doc.removeEventListener("keydown", onKey); o.back(); }
        function onKey(e) { if (!card.isConnected) { doc.removeEventListener("keydown", onKey); return; } if (e.ctrlKey || e.metaKey || e.altKey) return; if (keyFn) keyFn(e); }
        doc.addEventListener("keydown", onKey);

        function next() {
            if (total && S.i >= total) return end();
            if (G && !G.canSolve()) { phase = "wall"; keyFn = null; card.innerHTML = ""; card.appendChild(G.wall({ back: T.href })); drawTop(); return; }
            var d = o.difficulty || REW.difficultyFor(REW.profile(), T.id);
            if (T.endless && !o.difficulty) d = Math.min(3, 1 + Math.floor(S.ok / 5));
            var ctx = { d: d, i: S.i, shuffle: shuffle, pick: pick, fresh: function (list, key) { var f = list.filter(function (x) { return !S.seen[key(x)]; }); if (!f.length) { S.seen = {}; f = list; } var x = pick(f); S.seen[key(x)] = true; return x; } };
            cur = o.make(ctx); cur.d = d; cur.hint = false; phase = "ask"; keyFn = null;
            drawTop();
            card.innerHTML = '<div class="rd-meta"><span>' + T.topic + "</span><span>" + (total ? t("Aufgabe ", "Task ") + (S.i + 1) + " / " + total + " " : "") + '<span title="' + t("Schwierigkeit", "Difficulty") + '">' + "●".repeat(d) + "○".repeat(3 - d) + "</span></span></div>" +
                '<h2 class="rd-q">' + cur.q + "</h2>" + (cur.pic || "") + '<div class="rd-body"></div><div class="rd-foot"></div>';
            if (S.i === 0 && G) { var b = G.badge(T.href); if (b) { b.style.marginBottom = "0.6rem"; card.insertBefore(b, card.firstChild); } }
            var body = card.querySelector(".rd-body"), foot = card.querySelector(".rd-foot");
            if (cur.clues) clues(body);
            ({ choice: choice, text: text, order: order, custom: custom })[cur.kind](body, foot);
            if (S.i || S.focus) { var h = card.getBoundingClientRect(); if (h.top < 60 || h.top > root.innerHeight * 0.6) root.scrollTo({ top: root.scrollY + h.top - 130, behavior: "auto" }); }
            S.focus = true;
        }
        function clues(body) {
            var ul = doc.createElement("ul"); ul.className = "rd-clues"; var open = cur.open || 1; body.appendChild(ul);
            var btn = doc.createElement("button"); btn.type = "button"; btn.className = "btn btn-ghost btn-sm"; btn.style.marginBottom = "1rem"; body.appendChild(btn);
            function show() { ul.innerHTML = cur.clues.slice(0, open).map(function (c) { return "<li>" + c + "</li>"; }).join(""); btn.hidden = open >= cur.clues.length || phase !== "ask"; btn.textContent = t("💡 Noch ein Hinweis", "💡 One more clue"); }
            btn.onclick = function () { open += 1; cur.hint = true; show(); }; cur.closeClues = function () { btn.hidden = true; }; show();
        }
        function choice(body) {
            var w = doc.createElement("div"); w.className = "rd-opts " + (cur.cls || "");
            w.innerHTML = cur.options.map(function (x, k) { return '<button type="button" class="rd-opt' + (cur.cls ? " big" : "") + '" data-k="' + k + '"' + (cur.cls === "pics" ? ' aria-label="' + t("Flagge", "Flag") + " " + (k + 1) + '"' : "") + '><kbd aria-hidden="true">' + (k + 1) + "</kbd>" + (cur.cls ? x : "<span>" + x + "</span>") + "</button>"; }).join("");
            body.appendChild(w);
            var bs = w.querySelectorAll(".rd-opt");
            function take(k) { if (phase !== "ask" || !bs[k]) return; bs.forEach(function (b, j) { b.disabled = true; if (j === cur.answer) b.classList.add("right"); else if (j === k) b.classList.add("wrong"); }); if (cur.reveal) cur.reveal(card); done(k === cur.answer, true); }
            w.onclick = function (e) { var b = e.target.closest(".rd-opt"); if (b) take(+b.getAttribute("data-k")); };
            keyFn = function (e) { if (/^[1-9]$/.test(e.key)) take(+e.key - 1); };
        }
        function text(body) {
            var f = doc.createElement("form"); f.className = "rd-text";
            f.innerHTML = '<input class="input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + t("Antwort", "Answer") + '" placeholder="' + t("Antwort eintippen", "Type your answer") + '"><button class="btn btn-primary" type="submit">' + t("Prüfen", "Check") + "</button>";
            body.appendChild(f); var inp = f.querySelector("input"); inp.focus({ preventScroll: true });
            f.onsubmit = function (e) { e.preventDefault(); if (phase !== "ask" || !inp.value.trim()) return; var v = norm(inp.value), ok = cur.accept.some(cur.strict ? function (a) { return exact(a) === exact(inp.value); } : function (a) { return norm(a) === v; });
                if (cur.strict && !ok && cur.accept.some(function (a) { return norm(a) === v; })) cur.info = t("Fast! Achte auf die genaue Schreibweise. ", "Almost! Watch the exact spelling. ") + (cur.info || "");
                inp.disabled = true; f.querySelector("button").hidden = true; done(ok, true); };
        }
        function order(body, foot) {
            var w = doc.createElement("div"), seq = [], items = cur.items; w.className = "rd-opts rd-order" + (cur.inline ? " words" : ""); var line = null; if (cur.inline) { line = doc.createElement("p"); line.className = "rd-line"; line.setAttribute("aria-live", "polite"); body.appendChild(line); }
            w.innerHTML = items.map(function (x, k) { return '<button type="button" class="rd-opt" data-k="' + k + '"><kbd>·</kbd><span>' + x.html + '</span><span class="rd-val"></span></button>'; }).join(""); body.appendChild(w);
            var bs = w.querySelectorAll(".rd-opt");
            function marks() { bs.forEach(function (b, k) { var p = seq.indexOf(k); b.classList.toggle("set", p !== -1); b.querySelector("kbd").textContent = p === -1 ? "·" : p + 1; }); if (line) line.innerHTML = seq.map(function (k) { return items[k].html; }).join(" "); }
            w.onclick = function (e) {
                var b = e.target.closest(".rd-opt"); if (!b || phase !== "ask") return; var k = +b.getAttribute("data-k"), p = seq.indexOf(k);
                if (p !== -1) seq.splice(p); else seq.push(k);
                if (seq.length === items.length - 1) items.forEach(function (_, j) { if (seq.indexOf(j) === -1) seq.push(j); });
                marks();
                foot.innerHTML = seq.length === items.length ? '<div class="rd-act"><span class="muted" style="font-size:0.9rem">' + t("Zum Ändern eine Karte noch einmal antippen.", "Tap a card again to change it.") + '</span><button type="button" class="btn btn-primary">' + t("Prüfen", "Check") + "</button></div>" : "";
                var c = foot.querySelector(".btn-primary"); if (c) c.onclick = check;
            };
            function check() {
                if (phase !== "ask") return;
                var right = items.map(function (_, k) { return k; }).sort(function (a, b) { return items[a].v - items[b].v; }), ok = true;
                bs.forEach(function (b, k) { var good = seq[right.indexOf(k)] === k; if (!good) ok = false; b.disabled = true; b.classList.add(good ? "right" : "wrong"); b.querySelector("kbd").textContent = right.indexOf(k) + 1; b.querySelector(".rd-val").innerHTML = items[k].val; });
                done(ok, true);
            }
            keyFn = function (e) { if (e.key === "Enter" && seq.length === items.length && !(e.target.closest && e.target.closest("button"))) { e.preventDefault(); check(); } };
        }
        function custom(body) { cur.mount(body, { done: function (ok, first) { if (phase === "ask") done(ok, first); }, say: function (h) { card.querySelector(".rd-foot").innerHTML = '<div class="rd-fb">' + h + "</div>"; } }); }

        function done(ok, first) {
            phase = "done"; if (G) G.use(); if (cur.closeClues) cur.closeClues();
            var r = REW.record({ topicId: T.id, correct: ok, difficulty: cur.d, hintUsed: cur.hint, firstTry: first });
            S.res[S.i] = ok; S.i += 1; if (ok) S.ok += 1; S.xp += r.xp;
            drawTop();
            var over = T.endless && !ok, foot = card.querySelector(".rd-foot");
            foot.innerHTML = '<div class="rd-fb ' + (ok ? "ok" : "no") + '"><strong>' + (ok ? "✓ " + t("Richtig!", "Correct!") : "✗ " + t("Leider nicht.", "Not quite.")) + "</strong>" + (ok ? ' <span class="muted">+' + r.xp + " XP</span>" : "") + (cur.info ? "<div>" + cur.info + "</div>" : "") + '</div><div class="rd-act"><button type="button" class="btn btn-primary">' + (over || (total && S.i >= total) ? t("Zum Ergebnis", "See result") : t("Weiter →", "Next →")) + "</button></div>";
            var b = foot.querySelector(".btn-primary"), go = function () { if (phase !== "done") return; phase = ""; if (over) end(); else next(); };
            b.onclick = go; b.focus({ preventScroll: true });
            var fr = foot.getBoundingClientRect(); if (fr.bottom > root.innerHeight) root.scrollBy({ top: fr.bottom - root.innerHeight + 16, behavior: root.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
            keyFn = function (e) { if (e.key === "Enter" && e.target !== b) { e.preventDefault(); go(); } };
            if (root.SOR_FX && !cur.still) { if (ok) root.SOR_FX.celebrate(foot.firstChild); else root.SOR_FX.miss(foot.firstChild); }
            (r.newBadges || []).forEach(function (x) { if (NAV) NAV.toast(x.icon + " <span><strong>" + x.title + "</strong> " + x.text + "</span>", 4200); });
            if (r.levelUp && NAV) NAV.toast("⬆️ <span>" + t("Stufe ", "Level ") + r.levelUp.level + ": " + r.levelUp.title + "</span>", 4200);
            if (NAV) NAV.refresh();
        }
        function end() {
            phase = "end"; keyFn = null;
            var fin = REW.finishSession({ total: S.i, correct: S.ok }), m = REW.profile().mastery[T.id], st = m ? REW.stars(m.score) : 0, isRec = T.endless && S.ok > record;
            if (isRec) { try { root.localStorage.setItem(bestKey(T.id), String(S.ok)); } catch (e) { /* ohne Speicher */ } }
            (fin.newBadges || []).forEach(function (x) { if (NAV) NAV.toast(x.icon + " <span><strong>" + x.title + "</strong> " + x.text + "</span>", 4200); });
            if (root.SOR_NAV) root.SOR_NAV.refresh();
            card.innerHTML = '<div class="rd-end"><div class="kicker">' + T.topic + '</div><div class="n">' + (total ? S.ok + " / " + total : S.ok) + "</div><p class=\"muted\">" + (total ? t("richtig beantwortet", "answered correctly") : isRec ? t("in Folge. Neuer Rekord!", "in a row. New record!") : t("in Folge. Dein Rekord: ", "in a row. Your best: ") + record) + '</p><p style="margin:0.6rem 0">' + (NAV ? NAV.stars(st) : "") + '</p><p class="muted">+' + S.xp + ' XP</p><div class="rd-act"><button type="button" class="btn btn-ghost">' + (T.chapter ? t("Zum Kapitel", "Back to chapter") : t("Anderes Spiel", "Other game")) + '</button><button type="button" class="btn btn-primary">' + t("Noch eine Runde", "Play again") + "</button></div></div>";
            card.querySelector(".btn-ghost").onclick = leave;
            card.querySelector(".btn-primary").onclick = function () { doc.removeEventListener("keydown", onKey); play(host, o); };
            card.querySelector(".btn-primary").focus({ preventScroll: true });
        }
        next();
    }

    // Spielkarten einer Fachseite
    function menu(host, subject) {
        var p = root.SOR_REWARDS.profile();
        host.className = "modes";
        host.innerHTML = root.SOR_SUBJECTS.of(subject).filter(function (x) { return !x.chapter; }).map(function (x) {
            var m = p.mastery[x.id], b = x.endless ? best(x.id) : 0;
            return '<a class="mode" href="' + x.href + '" data-game="' + x.key + '"><i aria-hidden="true">' + x.icon + "</i><strong>" + x.topic + "</strong><span>" + x.text + "</span>" + (x.endless && b ? '<span class="stars">' + t("Rekord ", "Best ") + b + "</span>" : root.SOR_NAV.stars(m ? root.SOR_REWARDS.stars(m.score) : 0)) + "</a>";
        }).join("");
    }
    /*
     * Fachseite verdrahten: #hub (Übersicht) und #play (Runde) wechseln über ?spiel=…, Zurück-Taste funktioniert.
     *   cfg: subject, make(key) -> make-Funktion, difficulty(), onHub(). Rückgabe: { go(url) } wechselt ohne Neuladen
     */
    function page(cfg) {
        var hub = doc.getElementById("hub"), pl = doc.getElementById("play"), here = root.location.pathname;
        function go(url) { root.history.pushState(null, "", url); show(); }
        function show() {
            var key = new URLSearchParams(root.location.search).get("spiel"), T = root.SOR_SUBJECTS.of(cfg.subject).filter(function (x) { return x.key === key; })[0];
            hub.hidden = !!T; pl.hidden = !T; pl.innerHTML = "";
            if (T) { root.scrollTo(0, 0); play(pl, { topic: T, make: cfg.make(key), difficulty: cfg.difficulty ? cfg.difficulty() : 0, back: function () { root.history.replaceState(null, "", T.chapter ? T.href : here); show(); } }); }
            else { menu(doc.getElementById("modes"), cfg.subject); if (cfg.onHub) cfg.onHub(); }
        }
        doc.getElementById("modes").addEventListener("click", function (e) { var a = e.target.closest("[data-game]"); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); go(a.getAttribute("href")); });
        root.addEventListener("popstate", show);
        show();
        return { go: go };
    }
    // Auswahlleiste: options [[wert, text]], merkt sich die Wahl
    function chips(el, options, key, onChange) {
        var v = options[0][0]; try { var s = root.localStorage.getItem(key); if (options.some(function (x) { return x[0] === s; })) v = s; } catch (e) { /* ok */ }
        function draw() { el.innerHTML = options.map(function (x) { return '<button type="button" data-v="' + x[0] + '" aria-pressed="' + (x[0] === v) + '">' + x[1] + "</button>"; }).join(""); }
        el.addEventListener("click", function (e) { var b = e.target.closest("[data-v]"); if (!b) return; v = b.getAttribute("data-v"); try { root.localStorage.setItem(key, v); } catch (x) { /* ok */ } draw(); if (onChange) onChange(v); });
        draw(); return { get: function () { return v; } };
    }
    root.SOR_ROUND = { play: play, menu: menu, page: page, chips: chips, shuffle: shuffle, pick: pick, norm: norm };
})(window);
