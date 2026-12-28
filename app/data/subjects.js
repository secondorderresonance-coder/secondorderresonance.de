/*
 * Weitere Schulfächer. Eine Stelle für Titel, Links und Lernstand-IDs.
 *   SOR_SUBJECTS.list     Fächer für die Fächer-Seite
 *   SOR_SUBJECTS.chapters Geschichtskapitel (K-GES-1 …), auch in topics enthalten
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
        { id: "K-HIS-3", key: "jahr", icon: "🗓️", topic: t("Welches Jahr?", "Which year?"), text: t("Ordne dem Ereignis das richtige Jahr zu.", "Match the event with the right year."), level: 3, subject: "geschichte" },
        { id: "K-HIS-4", key: "quiz", icon: "❓", topic: t("Geschichtsquiz", "History quiz"), text: t("Zehn Fragen aus allen Kapiteln.", "Ten questions from all chapters."), level: 2, subject: "geschichte" },
        { id: "K-HIS-5", key: "begriffe", icon: "🏷️", topic: t("Begriffe", "Key terms"), text: t("Polis, Limes, Restauration: Was ist gemeint?", "Polis, Limes, restoration: what do they mean?"), level: 2, subject: "geschichte" },
        { id: "K-HIS-6", key: "person", icon: "🕵️", topic: t("Wer war’s?", "Who was it?"), text: t("Drei Hinweise, eine berühmte Person.", "Three clues, one famous person."), level: 2, subject: "geschichte" },
        { id: "K-DEU-1", key: "artikel", icon: "🏷️", topic: t("Der, die, das", "Der, die, das"), text: t("Welcher Artikel gehört zum Nomen?", "Which article belongs to the noun?"), level: 1, subject: "deutsch" },
        { id: "K-DEU-2", key: "mehrzahl", icon: "👥", topic: t("Einzahl und Mehrzahl", "Singular and plural"), text: t("Ein Haus, viele …? Schreib es richtig.", "Ein Haus, viele …? Spell it correctly."), level: 1, subject: "deutsch" },
        { id: "K-DEU-3", key: "richtig", icon: "✅", topic: t("Richtig geschrieben?", "Spelled correctly?"), text: t("Vier Schreibweisen, eine stimmt.", "Four spellings, one is right."), level: 1, subject: "deutsch" },
        { id: "K-DEU-4", key: "blitz", icon: "⚡", topic: t("Blitzwörter", "Flash words"), text: t("Das Wort blitzt kurz auf. Merk es dir und schreib es.", "The word flashes briefly. Remember it and write it."), level: 1, subject: "deutsch" },
        { id: "K-DEU-5", key: "stolper", icon: "🪨", topic: t("Stolperwörter", "Tricky words"), text: t("das oder dass, seit oder seid, wieder oder wider?", "das or dass, seit or seid, wieder or wider?"), level: 2, subject: "deutsch" },
        { id: "K-DEU-6", key: "wortart", icon: "🔤", topic: t("Wortarten", "Parts of speech"), text: t("Nomen, Verb, Adjektiv und mehr im Satz erkennen.", "Spot nouns, verbs, adjectives and more in a sentence."), level: 1, subject: "deutsch" },
        { id: "K-DEU-7", key: "faelle", icon: "4️⃣", topic: t("Die vier Fälle", "The four cases"), text: t("Wer, wessen, wem oder wen?", "Who, whose, to whom or whom?"), level: 2, subject: "deutsch" },
        { id: "K-DEU-8", key: "satzglied", icon: "🧩", topic: t("Satzglieder", "Parts of a sentence"), text: t("Subjekt, Prädikat, Objekt und Adverbiale.", "Subject, predicate, object and adverbial."), level: 2, subject: "deutsch" },
        { id: "K-DEU-9", key: "verben", icon: "⏱️", topic: t("Zeitformen", "Verb tenses"), text: t("ich gehe, ich ging, ich bin gegangen.", "ich gehe, ich ging, ich bin gegangen."), level: 2, subject: "deutsch" },
        { id: "K-DEU-10", key: "komma", icon: "🖊️", topic: t("Komma-Profi", "Comma pro"), text: t("Wo gehört das Komma hin?", "Where does the comma go?"), level: 2, subject: "deutsch" },
        { id: "K-ENG-1", key: "vokabeln", icon: "🃏", topic: t("Vokabeln", "Vocabulary"), text: t("Such das passende Wort aus. Themen frei wählbar.", "Pick the matching word. Choose your topics."), level: 1, subject: "englisch" },
        { id: "K-ENG-2", key: "schreiben", icon: "⌨️", topic: t("Vokabeln schreiben", "Write vocabulary"), text: t("Vom deutschen Wort zum englischen, selbst getippt.", "From the German word to the English one, typed by you."), level: 2, subject: "englisch" },
        { id: "K-ENG-3", key: "hoeren", icon: "👂", topic: t("Hören", "Listening"), text: t("Hör genau hin: Welches Wort war das?", "Listen closely: which word was it?"), level: 1, subject: "englisch" },
        { id: "K-ENG-4", key: "verben", icon: "🔁", topic: t("Unregelmäßige Verben", "Irregular verbs"), text: t("go, went, gone: 40 wichtige Verben.", "go, went, gone: 40 important verbs."), level: 2, subject: "englisch" },
        { id: "K-ENG-5", key: "zeiten", icon: "⏳", topic: t("Zeitformen", "Tenses"), text: t("Vom simple present bis zu den If-Sätzen.", "From the simple present to conditionals."), level: 2, subject: "englisch" },
        { id: "K-ENG-6", key: "grammatik", icon: "🧱", topic: t("Grammatik gemischt", "Mixed grammar"), text: t("a oder an, much oder many, who oder which?", "a or an, much or many, who or which?"), level: 2, subject: "englisch" },
        { id: "K-ENG-7", key: "satz", icon: "🚂", topic: t("Sätze bauen", "Build sentences"), text: t("Bring die Wörter in die richtige Reihenfolge.", "Put the words in the right order."), level: 2, subject: "englisch" }
    ];
    // Geschichte: Kapitel [Kennung, Symbol, Epoche, Klasse (Gymnasium Bayern, 0 = zusätzlich), Titel, title]. Reihenfolge = K-GES-Nummer, deshalb nur hinten ergänzen.
    // Inhalte: data/history/*.js
    var chapters = [
        ["steinzeit", "🪨", "A", 6, "Steinzeit", "Stone Age"],
        ["aegypten", "🔺", "A", 6, "Ägypten", "Egypt"],
        ["mesopotamien", "🏺", "A", 0, "Mesopotamien, Indus und China", "Mesopotamia, Indus and China"],
        ["griechenland", "🏛️", "A", 6, "Griechenland und die Demokratie", "Greece and democracy"],
        ["alexander", "🐎", "A", 0, "Alexander und der Hellenismus", "Alexander and Hellenism"],
        ["republik", "🗳️", "A", 6, "Rom: die Republik", "Rome: the republic"],
        ["kaiserzeit", "🏟️", "A", 6, "Rom: die Kaiserzeit", "Rome: the empire"],
        ["spaetantike", "✝️", "A", 6, "Christentum und das Ende Roms", "Christianity and the end of Rome"],
        ["islam", "🕌", "M", 6, "Byzanz und der Islam", "Byzantium and Islam"],
        ["franken", "👑", "M", 6, "Karl der Große und die Franken", "Charlemagne and the Franks"],
        ["reich", "⚔️", "M", 7, "König, Reich und Papst", "King, empire and pope"],
        ["dorf", "🌾", "M", 7, "Dorf, Burg und Kloster", "Village, castle and monastery"],
        ["stadt", "🏘️", "M", 7, "Stadt, Handel und Pest", "Towns, trade and plague"],
        ["kreuzzuege", "🛡️", "M", 7, "Kreuzzüge und Staufer", "Crusades and the Staufer"],
        ["renaissance", "🎨", "N", 7, "Renaissance und Buchdruck", "Renaissance and printing"],
        ["entdecker", "⛵", "N", 7, "Entdeckungen und Eroberungen", "Discoveries and conquests"],
        ["reformation", "📖", "N", 7, "Reformation und Bauernkrieg", "Reformation and Peasants’ War"],
        ["dreissig", "🕯️", "N", 7, "Der Dreißigjährige Krieg", "The Thirty Years’ War"],
        ["absolutismus", "☀️", "N", 7, "Absolutismus und Barock", "Absolutism and Baroque"],
        ["aufklaerung", "💡", "N", 8, "Aufklärung und die USA", "Enlightenment and the USA"],
        ["revolution", "🇫🇷", "I", 8, "Die Französische Revolution", "The French Revolution"],
        ["napoleon", "🎖️", "I", 8, "Napoleon und das Königreich Bayern", "Napoleon and the Kingdom of Bavaria"],
        ["vormaerz", "📜", "I", 8, "Vormärz und Revolution 1848", "The road to the revolution of 1848"],
        ["industrie", "🏭", "I", 8, "Industrialisierung und soziale Frage", "Industrialisation and the social question"],
        ["kaiserreich", "🦅", "I", 8, "Das Deutsche Kaiserreich", "The German Empire"],
        ["imperialismus", "🗺️", "I", 8, "Imperialismus und Kolonien", "Imperialism and colonies"],
        ["weltkrieg1", "🪖", "Z", 8, "Der Erste Weltkrieg", "The First World War"],
        ["sowjetunion", "🚩", "Z", 8, "Russische Revolution und Stalin", "Russian Revolution and Stalin"],
        ["weimar", "🏛️", "Z", 9, "Die Weimarer Republik", "The Weimar Republic"],
        ["ns", "⚫", "Z", 9, "Nationalsozialismus: Weg in die Diktatur", "Nazism: the road to dictatorship"],
        ["weltkrieg2", "⚫", "Z", 9, "Der Zweite Weltkrieg", "The Second World War"],
        ["holocaust", "🕯️", "Z", 9, "Der Holocaust", "The Holocaust"],
        ["widerstand", "🥀", "Z", 9, "Widerstand gegen Hitler", "Resistance against Hitler"],
        ["nachkrieg", "🧱", "Z", 9, "Neuanfang nach 1945", "A new start after 1945"],
        ["kalterkrieg", "❄️", "Z", 9, "Der Kalte Krieg", "The Cold War"],
        ["dekolonisation", "🌍", "Z", 9, "Kolonien werden unabhängig", "Colonies become independent"],
        ["geteilt", "🚧", "Z", 10, "Zwei deutsche Staaten", "Two German states"],
        ["einheit", "🕊️", "Z", 10, "Friedliche Revolution und Einheit", "Peaceful Revolution and unity"],
        ["europa", "🇪🇺", "Z", 10, "Europa wächst zusammen", "Europe grows together"],
        ["global", "🌐", "Z", 10, "Globalisierung, Terror und neue Kriege", "Globalisation, terror and new wars"],
        ["nahost", "🤝", "Z", 10, "Der Konflikt um Israel und Palästina", "The conflict over Israel and Palestine"],
        ["menschenrechte", "⚖️", "Q", 9, "Menschenrechte und Frauenrechte", "Human rights and women’s rights"],
        ["juedisch", "✡️", "Q", 12, "Jüdisches Leben in Deutschland", "Jewish life in Germany"],
        ["bayern", "🥨", "Q", 11, "Bayern und seine Menschen", "Bavaria and its people"],
        ["usa", "🗽", "Q", 13, "Geschichte der USA", "History of the USA"],
        ["china", "🐉", "Q", 13, "China auf dem Weg zur Weltmacht", "China on its way to world power"],
        ["afrika", "🦁", "Q", 0, "Afrikas Reiche", "Africa’s empires"],
        ["technik", "⚙️", "Q", 0, "Erfindungen, die alles änderten", "Inventions that changed everything"]
    ].map(function (c, i) { return { id: "K-GES-" + (i + 1), key: "k-" + c[0], ch: c[0], chapter: true, icon: c[1], era: c[2], grade: c[3], topic: t(c[4], c[5]), level: c[3] && c[3] < 8 ? 1 : c[3] > 10 ? 3 : 2, subject: "geschichte" }; });
    topics = topics.concat(chapters);
    var PAGE = { deutsch: "deutsch.html", englisch: "englisch.html", geografie: "geografie.html", chemie: "elemente.html", geschichte: "geschichte.html" };
    topics.forEach(function (x) { x.subject = x.subject || "geografie"; x.href = PAGE[x.subject] + (x.chapter ? "?kapitel=" + x.ch : "?spiel=" + x.key); });
    root.SOR_SUBJECTS = {
        topics: topics,
        chapters: chapters,
        byId: function (id) { return topics.filter(function (x) { return x.id === id; })[0] || null; },
        of: function (subject) { return topics.filter(function (x) { return x.subject === subject; }); },
        list: [
            { id: "mathe", icon: "∑", href: "ueben.html", title: t("Mathe", "Maths"), text: t("Klasse 1 bis Master, mit Lösungsweg und Prüfungstrainer.", "Grade 1 to master’s level, with worked solutions and exam trainer."), color: "#f5c518" },
            { id: "deutsch", icon: "📖", href: PAGE.deutsch, title: t("Deutsch", "German"), text: t("Rechtschreibung, Wortarten, Fälle, Kommas: zehn Übungen von der Grundschule bis zur Mittelstufe.", "Spelling, parts of speech, cases, commas: ten exercises from primary to lower secondary school."), color: "#fb923c", isNew: true },
            { id: "englisch", icon: "💬", href: PAGE.englisch, title: t("Englisch", "English"), text: t("192 Vokabeln nach Themen, Hören, Verben, Grammatik und Sätze bauen.", "192 words by topic, listening, verbs, grammar and building sentences."), color: "#38bdf8", isNew: true },
            { id: "listen", icon: "📝", href: "liste.html", title: t("Eigene Lernlisten", "Your own study lists"), text: t("Vokabeln oder Fragen eintippen und sofort damit üben. Teilen per Link.", "Type in vocabulary or questions and practise right away. Share by link."), color: "#4ade80", isNew: true },
            { id: "physik", icon: "⚙", href: "kurs.html", title: t("Physik & Technik", "Physics & engineering"), text: t("Kurse von Mechanik bis Regelungstechnik.", "Courses from mechanics to control engineering."), color: "#60a5fa" },
            { id: "geografie", icon: "🌍", href: PAGE.geografie, title: t("Geografie", "Geography"), text: t("Dreh den Globus: 196 Länder, Hauptstädte, Flaggen und Wirtschaft.", "Spin the globe: 196 countries, capitals, flags and economies."), color: "#35e0c4" },
            { id: "chemie", icon: "⚗", href: PAGE.chemie, title: t("Chemie: Periodensystem", "Chemistry: periodic table"), text: t("118 Elemente zum Anfassen, mit drei Spielen.", "118 elements to explore, with three games."), color: "#8b5cf6" },
            { id: "geschichte", icon: "⌛", href: PAGE.geschichte, title: t("Geschichte", "History"), text: t("48 Kapitel von der Steinzeit bis heute, mit Quiz, Zeitstrahl und Spielen.", "48 chapters from the Stone Age to today, with quizzes, a timeline and games."), color: "#e94560" }
        ]
    };
})(typeof window !== "undefined" ? window : globalThis);
