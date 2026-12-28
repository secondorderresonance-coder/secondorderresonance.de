/*
 * SOR Vorlesen: liest Aufgaben für Leseanfänger vor (Klasse 1 und 2)
 * ------------------------------------------------------------
 *   SOR_SPEAK.ready()     true, wenn das Gerät eine eigene Stimme in der Seitensprache hat
 *   SOR_SPEAK.has(sprache), SOR_SPEAK.sayText(text, sprache)   einzelne Wörter auf „de“, „en“ und so weiter
 *   SOR_SPEAK.say(el)     liest den Text eines Elements vor, SOR_SPEAK.stop() bricht ab
 * Es werden nur Stimmen benutzt, die auf dem Gerät liegen (localService). Online-Stimmen mancher Browser
 * würden den Text an einen fremden Server schicken und bleiben deshalb außen vor.
 */
(function (root) {
    "use strict";
    var syn = root.speechSynthesis, en = root.SOR_I18N && root.SOR_I18N.lang === "en", want = en ? "en" : "de";
    function voice() { if (!syn) return null; var v = syn.getVoices().filter(function (x) { return x.localService && x.lang.toLowerCase().indexOf(want) === 0; }); return v.filter(function (x) { return x.default; })[0] || v[0] || null; }
    if (syn) syn.getVoices();   // manche Browser laden die Liste erst nach dem ersten Aufruf
    // Rechenzeichen und Stellenwerte in gesprochene Wörter übersetzen
    function words(s) {
        var W = en ? { p: " plus ", m: " minus ", t: " times ", d: " divided by ", e: " equals ", g: " blank ", E: " ones", Z: " tens" } : { p: " plus ", m: " minus ", t: " mal ", d: " geteilt durch ", e: " gleich ", g: " Lücke ", E: " Einer", Z: " Zehner" };
        return s.replace(/(\d)[\u00a0\u202f ](?=\d{3}(?!\d))/g, "$1").replace(/\u00a0|\u202f/g, " ").replace(/(\d)\s*(?:Z|T)(?![a-zäöü])/g, "$1" + W.Z).replace(/(\d)\s*(?:E|O)(?![a-zäöü])/g, "$1" + W.E)
            .replace(/\s*\+\s*/g, W.p).replace(/(^|[\d\s▢])\s*[−–]\s*(?=[\d▢])/g, "$1" + W.m).replace(/\s*·\s*/g, W.t).replace(/(\d)\s*:\s*(?=[\d▢])/g, function (x, a) { return a + W.d; }).replace(/\s*=\s*/g, W.e).replace(/[▢_]+/g, W.g).replace(/\s+/g, " ").trim();
    }
    function say(el) {
        var v = voice(); if (!v) return;
        var c = el.cloneNode(true); Array.prototype.forEach.call(c.querySelectorAll("svg,table"), function (x) { x.remove(); });
        syn.cancel(); var u = new root.SpeechSynthesisUtterance(words(c.textContent)); u.voice = v; u.lang = v.lang; u.rate = 0.88; syn.speak(u);
    }
    // Einzelne Wörter in einer bestimmten Sprache (Deutsch, Englisch, Lernlisten)
    function voiceFor(lang) { if (!syn) return null; var v = syn.getVoices().filter(function (x) { return x.localService && x.lang.toLowerCase().indexOf(lang) === 0; }); return v.filter(function (x) { return lang === "en" && /en[-_]gb/i.test(x.lang); })[0] || v.filter(function (x) { return x.default; })[0] || v[0] || null; }
    function sayText(s, lang) { var v = voiceFor(lang); if (!v) return false; syn.cancel(); var u = new root.SpeechSynthesisUtterance(s); u.voice = v; u.lang = v.lang; u.rate = 0.85; syn.speak(u); return true; }
    root.SOR_SPEAK = { has: function (lang) { return !!voiceFor(lang); }, sayText: sayText, ready: function () { return !!voice(); }, say: say, stop: function () { if (syn) syn.cancel(); }, words: words };
})(window);
