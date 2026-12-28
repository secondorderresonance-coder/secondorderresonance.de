/*
 * Weitere Schulfächer. Eine Stelle für Titel, Links und Lernstand-IDs.
 *   SOR_SUBJECTS.list     Fächer für die Fächer-Seite
 *   SOR_SUBJECTS.topics   Spiele mit eigener Meisterschaft (K-GEO-1 …), Titel für Konto und Lehrkräfte-Ansicht
 */
(function (root) {
    "use strict";
    var t = function (de, en) { return root.$t ? root.$t(de, en) : de; };
    var topics = [
        { id: "K-GEO-1", key: "finden", icon: "🎯", topic: t("Länder finden", "Find countries"), text: t("Dreh den Globus und tippe auf das gesuchte Land.", "Spin the globe and tap the country."), level: 1 },
        { id: "K-GEO-2", key: "erkennen", icon: "🔎", topic: t("Länder erkennen", "Recognise countries"), text: t("Ein Land leuchtet. Welches ist es?", "One country lights up. Which one is it?"), level: 1 },
        { id: "K-GEO-3", key: "hauptstadt", icon: "🏛️", topic: t("Hauptstädte", "Capitals"), text: t("Vom Land zur Hauptstadt und zurück.", "From country to capital and back."), level: 1 },
        { id: "K-GEO-4", key: "flagge", icon: "🚩", topic: t("Flaggen", "Flags"), text: t("196 Flaggen, viele sehen sich ähnlich.", "196 flags, and many look alike."), level: 1 },
        { id: "K-GEO-5", key: "vergleich", icon: "⚖️", topic: t("Mehr oder weniger?", "More or less?"), text: t("Einwohner, Fläche, BIP: Wie weit kommst du ohne Fehler?", "Population, area, GDP: how far do you get without a mistake?"), level: 2, endless: true },
        { id: "K-GEO-6", key: "ordnen", icon: "📶", topic: t("Länder ordnen", "Rank countries"), text: t("Bringe vier Länder in die richtige Reihenfolge.", "Put four countries in the right order."), level: 2 },
        { id: "K-GEO-7", key: "detektiv", icon: "🕵️", topic: t("Länder-Detektiv", "Country detective"), text: t("Wenige Hinweise, ein Land. Je früher du es weißt, desto besser.", "Few clues, one country. The sooner you know it, the better."), level: 3 },
        { id: "K-GEO-8", key: "bundesland", icon: "🇩🇪", topic: t("Bundesländer", "German states"), text: t("16 Länder und ihre Hauptstädte auf der Karte.", "16 states and their capitals on the map."), level: 1 },
        { id: "K-PSE-1", key: "symbol", icon: "🔤", topic: t("Elementsymbole", "Element symbols"), text: t("Fe, Au, K: Was steckt dahinter?", "Fe, Au, K: what do they stand for?"), level: 2, subject: "chemie" },
        { id: "K-PSE-2", key: "platz", icon: "🎯", topic: t("Finde den Platz", "Find the spot"), text: t("Tippe das Element im Periodensystem an.", "Tap the element in the periodic table."), level: 2, subject: "chemie" },
        { id: "K-PSE-3", key: "steckbrief", icon: "🧪", topic: t("Element-Rätsel", "Element riddle"), text: t("Aus Verwendung und Lage das Element erraten.", "Guess the element from its use and position."), level: 3, subject: "chemie" },
        { id: "K-HIS-1", key: "zeitstrahl", icon: "📜", topic: t("Ereignisse ordnen", "Order events"), text: t("Bringe vier Ereignisse in die richtige Reihenfolge.", "Put four events in the right order."), level: 2, subject: "geschichte" },
        { id: "K-HIS-2", key: "frueher", icon: "⏳", topic: t("Was war früher?", "What came first?"), text: t("Zwei Ereignisse, eine Frage: Wie weit kommst du ohne Fehler?", "Two events, one question: how far do you get without a mistake?"), level: 1, subject: "geschichte", endless: true },
        { id: "K-HIS-3", key: "jahr", icon: "🗓️", topic: t("Welches Jahr?", "Which year?"), text: t("Ordne dem Ereignis das richtige Jahr zu.", "Match the event with the right year."), level: 3, subject: "geschichte" }
    ];
    var PAGE = { geografie: "geografie.html", chemie: "elemente.html", geschichte: "zeitreise.html" };
    topics.forEach(function (x) { x.subject = x.subject || "geografie"; x.href = PAGE[x.subject] + "?spiel=" + x.key; });
    root.SOR_SUBJECTS = {
        topics: topics,
        byId: function (id) { return topics.filter(function (x) { return x.id === id; })[0] || null; },
        of: function (subject) { return topics.filter(function (x) { return x.subject === subject; }); },
        list: [
            { id: "mathe", icon: "∑", href: "ueben.html", title: t("Mathe", "Maths"), text: t("Klasse 1 bis Master, mit Lösungsweg und Prüfungstrainer.", "Grade 1 to master’s level, with worked solutions and exam trainer."), color: "#f5c518" },
            { id: "physik", icon: "⚙", href: "kurs.html", title: t("Physik & Technik", "Physics & engineering"), text: t("Kurse von Mechanik bis Regelungstechnik.", "Courses from mechanics to control engineering."), color: "#60a5fa" },
            { id: "geografie", icon: "🌍", href: PAGE.geografie, title: t("Geografie", "Geography"), text: t("Dreh den Globus: 196 Länder, Hauptstädte, Flaggen und Wirtschaft.", "Spin the globe: 196 countries, capitals, flags and economies."), color: "#35e0c4", isNew: true },
            { id: "chemie", icon: "⚗", href: PAGE.chemie, title: t("Chemie: Periodensystem", "Chemistry: periodic table"), text: t("118 Elemente zum Anfassen, mit drei Spielen.", "118 elements to explore, with three games."), color: "#8b5cf6", isNew: true },
            { id: "geschichte", icon: "⌛", href: PAGE.geschichte, title: t("Geschichte: Zeitreise", "History: time travel"), text: t("Von der ersten Schrift bis heute auf einem Zeitstrahl.", "From the first writing to today on one timeline."), color: "#e94560", isNew: true }
        ]
    };
})(typeof window !== "undefined" ? window : globalThis);
