/*
 * SOR Klassen online: Klassen, Mitglieder und Aufträge über Supabase (supabase/klassen.sql)
 * ------------------------------------------------------------
 * Die Klassen werden in den lokalen Speicher gespiegelt (SOR.school, Kennung "r:…"), deshalb
 * funktionieren Dashboard, Aufträge und Konto genauso wie mit lokalen Klassen.
 *
 *   SOR_CLASS.online()            -> true, wenn ein Online-Konto oder Kinderkonto angemeldet ist
 *   SOR_CLASS.pull()              -> Promise<bool>, holt Klassen und Lernstände
 *   SOR_CLASS.create({name,grade}) / remove(id) / assign(id, {topicId,title,due,link}) / unassign(id, auftrag)
 *   SOR_CLASS.addKids(id, namen)  -> Promise<[{ nick, code }]>
 *   SOR_CLASS.newCode(id, mitglied) / removeMember(id, mitglied) / join(code) / leave(id)
 *   SOR_CLASS.forget()            -> entfernt gespiegelte Klassen und Lernstände von diesem Gerät
 */
(function (root) {
    "use strict";
    var t = function (de, en) { return root.$t ? root.$t(de, en) : de; }, CL = root.SOR_CLOUD, S = root.SOR;
    var ready = null;   // null = noch nicht geprüft
    function online() { return !!(CL && CL.enabled && (CL.kid.code() || (CL.user() && CL.user().id))); }
    function rid(id) { return String(id).replace(/^[rm]:/, ""); }
    function grade(g) { return /^\d+$/.test(g || "") ? Number(g) : g || null; }
    function dropProfiles() { var KEY = root.SOR_REWARDS ? SOR_REWARDS.KEY : "sor-rewards-v1", st = S.storage.get(KEY); if (!st || !st.profiles) return; Object.keys(st.profiles).forEach(function (k) { if (k.indexOf("m:") === 0) delete st.profiles[k]; }); S.storage.set(KEY, st); }
    function forget() { S.school.mirror([]); dropProfiles(); }
    function num(v) { return typeof v === "number" && isFinite(v) ? v : 0; }
    // Fremde Lernstände nur in der erwarteten Form übernehmen
    function safeProfile(m) {
        var p = m.progress || {}, o = { name: String(m.name || "").replace(/[<>]/g, "").slice(0, 40), remote: true, own: !!m.own, xp: num(p.xp), goal: num(p.goal) || 50, daily: {}, streak: { count: num((p.streak || {}).count), best: num((p.streak || {}).best), last: null }, badges: {}, mastery: {}, stats: {} };
        var day = function (x) { return typeof x === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x) ? x : null; };
        o.streak.last = day((p.streak || {}).last);
        Object.keys(p.daily || {}).forEach(function (k) { if (day(k)) { var d = p.daily[k] || {}; o.daily[k] = { xp: num(d.xp), correct: num(d.correct), total: num(d.total) }; } });
        Object.keys(p.mastery || {}).forEach(function (k) { if (/^(CM-[SE]|K-[A-Z0-9]+)-\d+$/.test(k)) { var x = p.mastery[k] || {}; o.mastery[k] = { score: Math.min(100, num(x.score)), correct: num(x.correct), total: num(x.total), last: day(x.last) }; } });
        ["correct", "total", "sessions", "perfect", "combo", "bestCombo", "goalDays", "hints"].forEach(function (k) { o.stats[k] = num((p.stats || {})[k]); });
        return o;
    }
    function assignments(c) { return (c.assignments || []).map(function (a) { return { id: a.id, topicId: a.topicId, title: String(a.title || ""), link: /^liste\.html#l=[A-Za-z0-9_-]+$/.test(a.link || "") ? a.link : null, due: a.due || null }; }); }

    function pull() {
        if (!online()) return Promise.resolve(false);
        var me = S.accounts.current(); if (!me) return Promise.resolve(false);
        if (me.role === "lehrkraft") return CL.rpc("class_list").then(function (r) {
            ready = r.ok; if (!r.ok || !Array.isArray(r.json)) return false;
            dropProfiles();
            var st = S.storage.get(SOR_REWARDS.KEY) || { profiles: {} }; if (!st.profiles) st.profiles = {};
            S.school.mirror(r.json.map(function (c) {
                return { id: "r:" + c.id, remote: true, name: c.name, grade: grade(c.grade), code: c.code, teacherId: me.id, createdAt: c.createdAt, assignments: assignments(c), members: (c.members || []).map(function (m) { st.profiles["m:" + m.id] = safeProfile(m); return "m:" + m.id; }) };
            }));
            S.storage.set(SOR_REWARDS.KEY, st); return true;
        });
        var got = CL.kid.code() ? CL.rpc("kid_load", { p_code: CL.kid.code() }).then(function (r) { return { ok: r.ok, json: r.json && r.json.classes }; }) : CL.rpc("my_classes");
        return got.then(function (r) {
            ready = r.ok; if (!r.ok || !Array.isArray(r.json)) return false;
            S.school.mirror(r.json.map(function (c) { return { id: "r:" + c.id, remote: true, name: c.name, grade: grade(c.grade), code: c.code, teacherId: null, members: [me.id], assignments: assignments(c) }; }));
            return true;
        });
    }
    function done(p) { return p.then(function (r) { if (!r.ok) return { ok: false, error: r.status === 0 ? t("Keine Verbindung zum Server.", "No connection to the server.") : t("Das hat leider nicht geklappt.", "That did not work, unfortunately."), json: null }; return pull().then(function () { return { ok: true, json: r.json }; }); }); }
    root.SOR_CLASS = {
        online: online, available: function () { return ready === true; }, pull: pull, forget: forget,
        create: function (o) { return done(CL.rpc("class_create", { p_name: o.name, p_grade: o.grade === null || o.grade === undefined ? null : String(o.grade) })); },
        remove: function (id) { return done(CL.rpc("class_delete", { p_id: rid(id) })); },
        assign: function (id, o) { return done(CL.rpc("class_assign", { p_id: rid(id), p_topic: o.topicId, p_title: o.title || "", p_due: o.due || null, p_link: o.link || null })); },
        unassign: function (id, a) { return done(CL.rpc("class_unassign", { p_id: rid(id), p_assignment: a })); },
        addKids: function (id, names) { return done(CL.rpc("class_add_kids", { p_id: rid(id), p_names: names })); },
        newCode: function (id, m) { return CL.rpc("class_new_code", { p_id: rid(id), p_member: rid(m) }).then(function (r) { return { ok: r.ok && !!r.json, json: r.json }; }); },
        removeMember: function (id, m) { return done(CL.rpc("class_remove_member", { p_id: rid(id), p_member: rid(m) })); },
        join: function (code) {
            var c = String(code || "").trim().toUpperCase(), kc = CL.kid.code();
            return CL.rpc(kc ? "kid_join" : "class_join", kc ? { p_code: kc, p_class: c } : { p_class: c }).then(function (r) {
                if (r.ok && !r.json) return { ok: false, error: t("Diesen Klassencode gibt es nicht. Schau noch einmal genau hin.", "This class code does not exist. Please check it again.") };
                return done(Promise.resolve(r));
            });
        },
        leave: function (id) { var kc = CL.kid.code(); return done(CL.rpc(kc ? "kid_leave" : "class_leave", kc ? { p_code: kc, p_id: rid(id) } : { p_id: rid(id) })); }
    };
})(window);
