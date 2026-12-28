/*
 * SOR Weltkugel mit anklickbaren Ländern (Canvas, ohne Bibliothek)
 * ------------------------------------------------------------
 *   var g = SOR_GLOBE.create(canvas, { onPick: fn(id | null), onHover: fn(id | null, x, y) });
 *   g.colors({ DEU: "#f5c518" }, "#24505a")   Farben je Land, Standardfarbe
 *   g.active(["DEU", …] | null)                nur diese Länder sind anklickbar, der Rest ist gedimmt
 *   g.spinTo(lat, lon, zoom)                   dreht weich zu einem Punkt
 *   g.focus(id)                                dreht zum Land und wählt einen passenden Zoom
 *   g.zoomBy(f), g.name(id), g.has(id)
 * Tastatur: Pfeile drehen, + und − zoomen, Enter wählt das Land in der Mitte.
 * Grenzen: app/data/geo-shapes.js (Natural Earth, deutsche Sicht).
 */
(function (root) {
    "use strict";
    var D = Math.PI / 180, SHAPES = null, reduce = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // TopoJSON entpacken: je Land Ringe als Einheitsvektoren plus Länge/Breite für den Klicktest
    function decode() {
        if (SHAPES) return SHAPES;
        var S = root.SOR_GEO_SHAPES, k = S.t.scale, o = S.t.translate, pts = {}, info = {};
        (root.SOR_GEO ? root.SOR_GEO.countries : []).forEach(function (c) { info[c.i] = c; });
        var arcs = S.a.map(function (a) { var x = 0, y = 0; return a.map(function (p) { x += p[0]; y += p[1]; return [x * k[0] + o[0], y * k[1] + o[1]]; }); });
        function ring(ids) {
            var ll = [];
            ids.forEach(function (i) { var a = i < 0 ? arcs[~i].slice().reverse() : arcs[i]; ll = ll.concat(ll.length ? a.slice(1) : a); });
            var v = new Float32Array(ll.length * 3), box = [999, 999, -999, -999];
            ll.forEach(function (p, i) {
                var c = Math.cos(p[1] * D); v[i * 3] = c * Math.sin(p[0] * D); v[i * 3 + 1] = Math.sin(p[1] * D); v[i * 3 + 2] = c * Math.cos(p[0] * D);
                box[0] = Math.min(box[0], p[0]); box[1] = Math.min(box[1], p[1]); box[2] = Math.max(box[2], p[0]); box[3] = Math.max(box[3], p[1]);
            });
            return { ll: ll, v: v, box: box };
        }
        SHAPES = S.g.map(function (g) {
            var polys = g[3].map(function (p) { return p.map(ring); }), big = polys[0][0], c = info[g[0]];
            polys.forEach(function (p) { var b = p[0].box, a = big.box; if ((b[2] - b[0]) * (b[3] - b[1]) > (a[2] - a[0]) * (a[3] - a[1])) big = p[0]; });
            var b = big.box, lat = c ? c.ll[0] : (b[1] + b[3]) / 2, lon = c ? c.ll[1] : (b[0] + b[2]) / 2;
            return { id: g[0], de: g[1], en: g[2], polys: polys, lat: lat, lon: lon, size: Math.max((b[2] - b[0]) * Math.cos(lat * D), b[3] - b[1]) };
        });
        Object.keys(info).forEach(function (i) { if (!SHAPES.some(function (s) { return s.id === i; })) SHAPES.push({ id: i, de: info[i].de, en: info[i].en, polys: [], lat: info[i].ll[0], lon: info[i].ll[1], size: 0.05 }); });
        SHAPES.forEach(function (s) { pts[s.id] = s; }); SHAPES.byId = pts;
        return SHAPES;
    }
    function inRing(ll, x, y) {
        for (var i = 0, j = ll.length - 1, c = false; i < ll.length; j = i, i += 1) if ((ll[i][1] > y) !== (ll[j][1] > y) && x < (ll[j][0] - ll[i][0]) * (y - ll[i][1]) / (ll[j][1] - ll[i][1]) + ll[i][0]) c = !c;
        return c;
    }

    function create(cv, opts) {
        var L = decode(), ctx = cv.getContext("2d"), W = 0, H = 0, R0 = 0, dpr = 1, lat = 30, lon = 12, zoom = 1, cols = {}, base = "#24505a", act = null, dirty = true, anim = null, dead = false, hoverId = null, cross = false;
        function fit() { var r = cv.getBoundingClientRect(); if (!r.width) return; dpr = Math.min(2, root.devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); R0 = Math.min(W, H) * 0.445; dirty = true; }
        function clampLat(v) { return Math.max(-85, Math.min(85, v)); }
        function rot() { var a = lon * D, b = lat * D; return { sa: Math.sin(a), ca: Math.cos(a), sb: Math.sin(b), cb: Math.cos(b) }; }
        function project(la, lo, M, R) {
            var c = Math.cos(la * D), x = c * Math.sin(lo * D), y = Math.sin(la * D), z = c * Math.cos(lo * D), x1 = x * M.ca - z * M.sa, z1 = x * M.sa + z * M.ca;
            return [W / 2 + x1 * R, H / 2 - (y * M.cb - z1 * M.sb) * R, y * M.sb + z1 * M.cb];
        }
        function draw() {
            var R = R0 * zoom, M = rot(), i, cx = W / 2, cy = H / 2;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
            if (zoom < 2) { var g = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.12); g.addColorStop(0, "rgba(53,224,196,0.22)"); g.addColorStop(1, "rgba(53,224,196,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.12, 0, 7); ctx.fill(); }
            var o = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.4, R * 0.1, cx, cy, R); o.addColorStop(0, "#12263f"); o.addColorStop(1, "#081021");
            ctx.fillStyle = o; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
            // Gradnetz
            ctx.strokeStyle = "rgba(255,255,255,0.055)"; ctx.lineWidth = 1; ctx.beginPath();
            for (var la = -60; la <= 60; la += 30) grid(function (t) { return [la, t]; }, M, R);
            for (var lo = -180; lo < 180; lo += 30) grid(function (t) { return [t / 2, lo]; }, M, R);
            ctx.stroke();
            ctx.lineJoin = "round";
            var top = [];
            L.forEach(function (s) { if (cols[s.id] || s.id === hoverId) top.push(s); else country(s, M, R); });
            top.forEach(function (s) { country(s, M, R); });
            // Kleine Staaten als Punkt
            L.forEach(function (s) {
                if (act ? act.indexOf(s.id) === -1 : !(root.SOR_GEO && root.SOR_GEO.byId[s.id])) return;
                if (s.size * D * R > 9) return;
                var p = project(s.lat, s.lon, M, R); if (p[2] < 0.05) return;
                ctx.beginPath(); ctx.arc(p[0], p[1], cols[s.id] ? 7 : 4, 0, 7); ctx.fillStyle = cols[s.id] || base; ctx.fill();
                ctx.lineWidth = s.id === hoverId ? 2.5 : 1.2; ctx.strokeStyle = s.id === hoverId ? "#fff" : "rgba(238,241,247,0.75)"; ctx.stroke();
            });
            ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.strokeStyle = "rgba(53,224,196,0.35)"; ctx.lineWidth = 1; ctx.stroke();
            if (cross) { ctx.strokeStyle = "#f5c518"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - 12, cy); ctx.lineTo(cx - 4, cy); ctx.moveTo(cx + 4, cy); ctx.lineTo(cx + 12, cy); ctx.moveTo(cx, cy - 12); ctx.lineTo(cx, cy - 4); ctx.moveTo(cx, cy + 4); ctx.lineTo(cx, cy + 12); ctx.stroke(); }
        }
        function grid(f, M, R) { for (var t = -180, on = false; t <= 180; t += 6) { var q = f(t), p = project(q[0], q[1], M, R); if (p[2] < 0) { on = false; continue; } if (on) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); on = true; } }
        function country(s, M, R) {
            var dim = act && act.indexOf(s.id) === -1, vis = false, cx = W / 2, cy = H / 2;
            ctx.beginPath();
            var lines = new root.Path2D();
            s.polys.forEach(function (poly) {
                poly.forEach(function (r) {
                    var v = r.v, n = v.length, i, any = false, P = [];
                    for (i = 0; i < n; i += 3) {
                        var x1 = v[i] * M.ca - v[i + 2] * M.sa, z1 = v[i] * M.sa + v[i + 2] * M.ca, y1 = v[i + 1] * M.cb - z1 * M.sb, z = v[i + 1] * M.sb + z1 * M.cb;
                        if (z >= 0) any = true; else { var h = Math.sqrt(x1 * x1 + y1 * y1) || 1e-6; x1 /= h; y1 /= h; }   // hinter dem Horizont: auf den Rand legen
                        P.push(cx + x1 * R, cy - y1 * R, z);
                    }
                    if (!any) return;
                    vis = true;
                    for (i = 0; i < P.length; i += 3) { if (i) ctx.lineTo(P[i], P[i + 1]); else ctx.moveTo(P[i], P[i + 1]); if (P[i + 2] >= 0 && i && P[i - 1] >= 0) lines.lineTo(P[i], P[i + 1]); else lines.moveTo(P[i], P[i + 1]); }
                    ctx.closePath();
                });
            });
            if (!vis) return;
            ctx.globalAlpha = dim && !cols[s.id] ? 0.8 : 1;
            ctx.fillStyle = cols[s.id] || (dim ? "#1d3447" : base); ctx.fill("evenodd");
            if (s.id === hoverId && !dim) { ctx.fillStyle = "rgba(255,255,255,0.16)"; ctx.fill("evenodd"); }
            ctx.lineWidth = zoom > 4 ? 1.3 : 0.8; ctx.strokeStyle = "rgba(8,14,28,0.85)"; ctx.stroke(lines); ctx.globalAlpha = 1;
        }
        function loop() { if (dead) return; if (cv.isConnected === false) { dead = true; return; } if (dirty && W) { dirty = false; draw(); } root.requestAnimationFrame(loop); }

        function toLatLon(px, py) {
            var R = R0 * zoom, x = (px - W / 2) / R, y = -(py - H / 2) / R, q = x * x + y * y; if (q > 1) return null;
            var z = Math.sqrt(1 - q), M = rot(), Y = y * M.cb + z * M.sb, z1 = z * M.cb - y * M.sb, X = x * M.ca + z1 * M.sa, Z = z1 * M.ca - x * M.sa;
            return [Math.asin(Math.max(-1, Math.min(1, Y))) / D, Math.atan2(X, Z) / D];
        }
        function hit(px, py) {
            var R = R0 * zoom, M = rot(), inside = at(px, py), best = null, bd = inside && !(act && act.indexOf(inside) === -1) ? 7 : 13;
            // Punkte kleiner Staaten zuerst
            L.forEach(function (s) {
                if (s.size * D * R > 9 || (act ? act.indexOf(s.id) === -1 : !root.SOR_GEO.byId[s.id])) return;
                var p = project(s.lat, s.lon, M, R), d = Math.hypot(p[0] - px, p[1] - py); if (p[2] > 0 && d < bd) { bd = d; best = s.id; }
            });
            if (best) return best;
            // Daneben getippt: im Umkreis weitersuchen, damit schmale Küsten und Inseln treffbar bleiben
            for (var ri = 0; ri < 3; ri += 1) for (var ai = 0; ai < (ri ? 12 : 1); ai += 1) { var f = at(px + ri * 7 * Math.cos(ai * Math.PI / 6), py + ri * 7 * Math.sin(ai * Math.PI / 6)); if (f) return f; }
            return null;
        }
        function at(px, py) {
            var q = toLatLon(px, py); if (!q) return null;
            for (var i = 0; i < L.length; i += 1) for (var j = 0; j < L[i].polys.length; j += 1) {
                var p = L[i].polys[j], b = p[0].box; if (q[1] < b[0] || q[1] > b[2] || q[0] < b[1] || q[0] > b[3]) continue;
                if (inRing(p[0].ll, q[1], q[0]) && !p.slice(1).some(function (h) { return inRing(h.ll, q[1], q[0]); })) return L[i].id;
            }
            return null;
        }
        function pick(id) { if (id && act && act.indexOf(id) === -1) id = null; if (opts && opts.onPick) opts.onPick(id); }

        function spinTo(la, lo, z) {
            var a0 = lat, o0 = lon, z0 = zoom, d = ((lo - o0) % 360 + 540) % 360 - 180, t0 = root.performance.now(), z1 = z || zoom;
            la = clampLat(la);
            if (reduce) { lat = la; lon = o0 + d; zoom = z1; dirty = true; return; }
            var me = anim = {};
            (function step(now) { if (anim !== me || dead) return; var k = Math.min(1, Math.max(0, (now - t0) / 900)), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; lat = a0 + (la - a0) * e; lon = o0 + d * e; zoom = z0 * Math.pow(z1 / z0, e); dirty = true; if (k < 1) root.requestAnimationFrame(step); else anim = null; })(t0);
        }
        function zoomBy(f) { anim = null; zoom = Math.max(1, Math.min(14, zoom * f)); dirty = true; }

        // Maus, Finger, Tastatur
        var ptr = {}, moved = 0, pinch = 0;
        function xy(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
        cv.style.touchAction = "none";
        cv.addEventListener("pointerdown", function (e) { ptr[e.pointerId] = xy(e); moved = Object.keys(ptr).length > 1 ? 99 : 0; pinch = 0; anim = null; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* ok */ } });
        cv.addEventListener("pointermove", function (e) {
            var p = xy(e), ids = Object.keys(ptr);
            if (!ptr[e.pointerId]) { var h = hit(p[0], p[1]); if (h && act && act.indexOf(h) === -1) h = null; if (h !== hoverId) { hoverId = h; dirty = true; cv.style.cursor = h ? "pointer" : "grab"; } if (opts && opts.onHover) opts.onHover(h, p[0], p[1]); return; }
            var o = ptr[e.pointerId]; ptr[e.pointerId] = p;
            if (ids.length > 1) { var a = ptr[ids[0]], b = ptr[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoomBy(d / pinch); pinch = d; return; }
            moved += Math.hypot(p[0] - o[0], p[1] - o[1]);
            if (moved > 4) { var s = 57.3 / (R0 * zoom); lon -= (p[0] - o[0]) * s / Math.max(0.3, Math.cos(lat * D)); lat = clampLat(lat + (p[1] - o[1]) * s); dirty = true; if (opts && opts.onHover) opts.onHover(null); }
        });
        function up(e) { var was = ptr[e.pointerId]; delete ptr[e.pointerId]; pinch = 0; if (was && moved <= 4 && e.type === "pointerup") pick(hit(was[0], was[1])); }
        cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
        cv.addEventListener("pointerleave", function () { if (hoverId) { hoverId = null; dirty = true; } if (opts && opts.onHover) opts.onHover(null); });
        cv.addEventListener("wheel", function (e) { e.preventDefault(); zoomBy(Math.exp(-e.deltaY * 0.0016)); }, { passive: false });
        cv.tabIndex = 0;
        cv.addEventListener("focus", function () { if (cv.matches(":focus-visible")) { cross = true; dirty = true; } });
        cv.addEventListener("blur", function () { cross = false; dirty = true; });
        cv.addEventListener("keydown", function (e) {
            var s = 12 / zoom, k = e.key;
            if (k === "ArrowLeft") lon -= s; else if (k === "ArrowRight") lon += s; else if (k === "ArrowUp") lat = clampLat(lat + s); else if (k === "ArrowDown") lat = clampLat(lat - s);
            else if (k === "+" || k === "=") zoomBy(1.3); else if (k === "-") zoomBy(1 / 1.3); else if (k === "Enter" || k === " ") { e.stopPropagation(); pick(hit(W / 2, H / 2)); } else return;
            e.preventDefault(); anim = null; cross = true; dirty = true;
        });
        var ro = root.ResizeObserver ? new root.ResizeObserver(fit) : null; if (ro) ro.observe(cv); else root.addEventListener("resize", fit);
        fit(); loop();

        return {
            colors: function (c, b) { cols = c || {}; if (b) base = b; dirty = true; },
            active: function (a) { act = a; dirty = true; },
            spinTo: spinTo, zoomBy: zoomBy,
            focus: function (id, z) { var s = L.byId[id]; if (s) spinTo(s.lat, s.lon, z || Math.max(1.3, Math.min(9, 30 / Math.max(3, s.size)))); },
            name: function (id) { var s = L.byId[id]; return s ? (root.SOR_I18N && root.SOR_I18N.lang === "en" ? s.en : s.de) : ""; },
            has: function (id) { return !!L.byId[id]; },
            // für Tests: Bildschirmposition eines Landes, oder null wenn es auf der Rückseite liegt
            where: function (id) { var s = L.byId[id], p = project(s.lat, s.lon, rot(), R0 * zoom); return p[2] > 0 ? [p[0], p[1]] : null; }
        };
    }
    root.SOR_GLOBE = { create: create };
    if (root.SOR_GEO) { root.SOR_GEO.byId = {}; root.SOR_GEO.countries.forEach(function (c) { root.SOR_GEO.byId[c.i] = c; }); }
})(window);
