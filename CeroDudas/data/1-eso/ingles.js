/**
 * ============================================================================
 * AULA QUEST · DATA MODULE: 1.º ESO — INGLÉS (FIRST FOREIGN LANGUAGE)
 * ============================================================================
 * Contenido completo extraído de los PDFs oficiales LOMLOE de 1.º ESO:
 *  - Apuntes de Inglés (First Foreign Language) — 1.º ESO (4 bloques completos en studyNotes)
 *  - Banco de Actividades Resueltas — Inglés 1.º ESO (100 ejercicios resueltos:
 *    20 Multiple Choice + 20 Spot the Mistake + 20 Gap-Fill + 20 Odd One Out +
 *    20 parejas Drag & Drop / Memory Cards + bloques de vocabulario esencial).
 *
 * Pronunciación activa en inglés británico (en-GB) mediante Web Speech API.
 * Compatible con file:// (sin fetch) y GitHub Pages.
 */
window.AULA_DATA = window.AULA_DATA || {};

window.AULA_DATA["1-eso-ingles"] = {
  meta: {
    key: "1-eso-ingles",
    course: "1-eso",
    courseLabel: "1.º ESO",
    subject: "ingles",
    subjectLabel: "Inglés",
    langCode: "en-GB",
    heroBadge: "🚀 1.º ESO · INGLÉS (en-GB) · 100 ACTIVIDADES OFICIALES LOMLOE",
    heroTitle: "Domina el inglés de 1.º ESO con apuntes y 100 retos",
    heroDesc: "Practica To be, Have got, There is/are, Present Simple & Continuous, Cuantificadores, Can/Can't y Past Simple con apuntes de examen, pronunciación británica (en-GB) y 16 minijuegos.",
    labels: {
      block1Name: "Grammar Challenge",
      block1Sub: "4 unidades oficiales de 1.º ESO + 10 mecánicas dinámicas",
      block1Tags: ["To be & Have got", "Present Simple/Cont.", "Quantifiers & Can", "Past Simple"],
      block1MenuTitle: "Elige una unidad de Gramática (1.º ESO)",
      block1MenuSub: "Selecciona una mecánica o deja «Mezcla Dinámica» y pulsa una unidad. Abre «📖 Apuntes» para consultar tablas y Exam Alerts.",
      block2Name: "Vocabulary Arena",
      block2Sub: "Vocabulario oficial 1.º ESO + 20 parejas + 20 Odd One Out (en-GB 🔊)",
      block2Tags: ["Memory & Drag-Drop", "20 Odd One Out", "Hangman ❤️", "Listening en-GB 🔊"],
      block2MenuTitle: "Arena de Vocabulario (1.º ESO · en-GB)",
      block2MenuSub: "Practica las 20 parejas oficiales, los bloques de vocabulario del PDF y 20 retos de Odd One Out con pronunciación británica.",
      infiniteName: "Modo Infinito",
      infiniteSub: "Alterna los 16 juegos de Inglés 1.º ESO sin repetir",
      pairLeftTitle: "Inglés (arrastra, toca o escucha 🔊)",
      pairRightTitle: "Español (suelta o toca aquí)",
      langTagA: "EN",
      langTagB: "ES",
      listenPrompt: "Pulsa para escuchar la expresión en inglés británico (en-GB) y responde:",
      hangmanHintPrefix: "Significado en español",
      scrambleHintPrefix: "Pista en español",
      mechanics: {
        "gap-fill": { label: "1. Gap-Fill", icon: "✍️", desc: "20 huecos oficiales" },
        "multiple-choice": { label: "2. Multiple Choice", icon: "🎯", desc: "20 tests de examen" },
        "sentence-scramble": { label: "3. Sentence Scramble", icon: "🧱", desc: "Ordena las palabras" },
        "spot-mistake": { label: "4. Spot the Mistake", icon: "🔍", desc: "20 errores oficiales" },
        "true-false": { label: "5. True or False", icon: "⚖️", desc: "¿Correcta o trampa?" },
        "match-halves": { label: "6. Match the Halves", icon: "🔗", desc: "Une inicios y finales" },
        "verb-sprint": { label: "7. Verb Sprint ⏱️", icon: "⚡", desc: "Conjuga en 15 segundos" },
        "time-expression": { label: "8. Time Expression", icon: "🕰️", desc: "Elige la palabra chivata" },
        "comp-sup-builder": { label: "9. Verb & Form Builder", icon: "📏", desc: "Transforma la forma" },
        "modal-scenarios": { label: "10. Can / Quantifiers", icon: "🚦", desc: "Elige la opción ideal" },
        "memory-cards": { label: "11. Memory Cards", icon: "🃏", desc: "Parejas en 3D" },
        "drag-drop": { label: "12. Drag & Drop", icon: "🧲", desc: "Arrastra o toca" },
        "odd-one-out": { label: "13. Odd One Out", icon: "🕵️", desc: "20 intrusas oficiales" },
        "hangman": { label: "14. Hangman", icon: "❤️", desc: "Ahorcado con pistas" },
        "word-scramble": { label: "15. Word Scramble", icon: "🔤", desc: "Ordena las letras" },
        "listening-challenge": { label: "16. Listening 🎧", icon: "🔊", desc: "Pronunciación en-GB" }
      }
    }
  },

  grammarTopics: [
    {
      id: "unit1-tobe-havegot-thereis",
      title: "Unit 1. To be, Have got y There is / There are",
      shortDesc: "Identidad y edad (to be), posesión (have got) y existencia (there is/are + some/any)",
      icon: "🧩",
      studyNotes: {
        summary: "Dominamos las tres estructuras esenciales del arranque de 1.º ESO: <strong>To be</strong> (identidad, edad, origen y estado), <strong>Have got</strong> (posesión, rasgos físicos y familia sin auxiliar <em>do/does</em>) y <strong>There is / There are</strong> (existencia + <em>some / any</em>).",
        tables: [
          {
            title: "Estructuras fundamentales de la Unit 1",
            headers: ["Estructura", "Uso principal", "Formas y ejemplos"],
            rows: [
              ["<strong>To be</strong><br>(am / is / are)", "Identidad, edad, origen, profesión y estado.", "<strong>Afirm.:</strong> <em>I am 12 years old. / She is Spanish.</em><br><strong>Neg. / Preg.:</strong> <em>They aren't ready. / Are you tired? — Yes, I am.</em>"],
              ["<strong>Have got</strong><br>(have / has got)", "Posesión, rasgos físicos y familia (sin auxiliar <em>do/does</em>).", "<strong>Afirm.:</strong> <em>He has got blue eyes. / We have got a dog.</em><br><strong>Neg. / Preg.:</strong> <em>She hasn't got a bike. / Have you got brothers?</em>"],
              ["<strong>There is / There are</strong>", "Existencia o presencia en un lugar («hay»).", "<strong>Singular / incontable:</strong> <em>There is a book. / There isn't any milk.</em><br><strong>Plural:</strong> <em>There are some chairs. / Are there any lamps?</em>"]
            ]
          },
          {
            title: "Regla de some y any",
            headers: ["Cuantificador", "Cuándo se usa y ejemplo"],
            rows: [
              ["<strong>some</strong>", "Oraciones <strong>afirmativas</strong> y peticiones/ofrecimientos educados (<em>Would you like some water? / Can I have some apple juice, please?</em>)."],
              ["<strong>any</strong>", "Oraciones <strong>negativas</strong> e <strong>interrogativas</strong> generales (<em>There aren't any computers. / Is there any milk?</em>)."]
            ]
          }
        ],
        examAlerts: [
          "Exam Alert: En inglés la edad se expresa con to be (I am 13 years old, nunca *I have 13 years).",
          "Tampoco uses some en frases negativas (*There aren't some → There aren't any)."
        ]
      },
      questions: [
        { sentence: "My brother ___ twelve years old.", keyword: "edad -> to be", options: ["is", "have", "has got", "are"], correct: 0, base: "be", ruleTitle: "La edad se expresa con to be", explanation: "En inglés la edad siempre se expresa con el verbo 'to be': My brother is twelve years old." },
        { sentence: "___ your best friend got blue eyes?", keyword: "Have/Has got sin do/does", options: ["Has", "Do", "Does", "Is"], correct: 0, base: "have got", ruleTitle: "Interrogativa con Has got", explanation: "'Have/Has got' no usa auxiliar do/does. Con 'your best friend' (he/she) preguntamos con 'Has'." },
        { sentence: "There aren't ___ computers in this classroom.", keyword: "negativa plural", options: ["any", "some", "a", "much"], correct: 0, base: "some / any", ruleTitle: "Any en negativas", explanation: "En oraciones negativas con plural o incontables usamos siempre 'any'." },
        { sentence: "Can I have ___ apple juice, please?", keyword: "petición educada", options: ["some", "any", "a", "many"], correct: 0, base: "some / any", ruleTitle: "Some en peticiones educadas", explanation: "En peticiones y ofrecimientos educados (Can I have...? / Would you like...?) usamos 'some'." }
      ]
    },
    {
      id: "unit2-present-simple-continuous",
      title: "Unit 2. Present Simple vs. Present Continuous",
      shortDesc: "Rutinas (always/usually), acciones ahora (right now), adverbios y like/love + -ing",
      icon: "⏳",
      studyNotes: {
        summary: "Contrastamos el <strong>Present Simple</strong> (rutinas, hábitos y hechos generales) frente al <strong>Present Continuous</strong> (acciones en progreso ahora mismo), además de la posición de los <strong>adverbios de frecuencia</strong> y los <strong>verbos de preferencia + -ing</strong>.",
        tables: [
          {
            title: "Present Simple vs. Present Continuous",
            headers: ["Tiempo verbal", "Cuándo se usa + pistas", "Reglas de formación y ejemplos"],
            rows: [
              ["<strong>Present Simple</strong>", "Rutinas, hábitos y hechos generales.<br><strong>Pistas:</strong> <em>always, usually, often, sometimes, never, every day, on Mondays</em>.", "<strong>Afirm.:</strong> Verbo base; con <em>he / she / it</em> añade <strong>-s, -es</strong> (<em>watches, goes</em>) o <strong>-ies</strong> (consonante + y: <em>studies</em>).<br><strong>Neg. / Preg.:</strong> <em>don't / doesn't</em> + verbo base (<em>She doesn't play tennis. / Does he live here?</em>)."],
              ["<strong>Present Continuous</strong>", "Acciones que ocurren <strong>ahora mismo</strong>.<br><strong>Pistas:</strong> <em>now, right now, at the moment, Look!, Listen!</em>", "<strong>Estructura:</strong> <em>am / is / are + verbo-ing</em>.<br><strong>Ejemplos:</strong> <em>They are studying English right now. / She isn't sleeping. / Are you watching TV?</em>"]
            ]
          },
          {
            title: "Adverbios de frecuencia y verbos de preferencia",
            headers: ["Regla", "Explicación y ejemplo"],
            rows: [
              ["<strong>Posición de adverbios de frecuencia</strong>", "Se colocan <strong>delante</strong> del verbo principal (<em>I usually get up at seven</em>), pero <strong>detrás</strong> del verbo <em>to be</em> (<em>He is always late</em>)."],
              ["<strong>Verbos de preferencia</strong>", "Detrás de <em>like, love, hate, don't mind</em> el verbo siguiente termina en <strong>-ing</strong> (<em>I love reading comics</em>)."]
            ]
          }
        ],
        examAlerts: [
          "Exam Alert: Nunca añadas -s al verbo principal cuando ya aparece doesn't o Does (*Does she likes...? → Does she like...?)."
        ]
      },
      questions: [
        { sentence: "Look! The dog ___ in the garden right now.", keyword: "Look! + right now", options: ["is running", "runs", "run", "running"], correct: 0, base: "run", ruleTitle: "Present Continuous ahora mismo", explanation: "'Look!' y 'right now' piden Present Continuous: is running (dobla la 'n')." },
        { sentence: "Sarah ___ to school by bus every morning.", keyword: "rutina con she", options: ["goes", "go", "is going", "going"], correct: 0, base: "go", ruleTitle: "3.ª persona acabada en -o", explanation: "Rutina con 'she' -> Present Simple añade '-es' a 'go': goes." },
        { sentence: "My parents ___ late for work.", keyword: "adverbio detrás de to be", options: ["are never", "never are", "doesn't be", "is never"], correct: 0, base: "never be", ruleTitle: "Frecuencia detrás de to be", explanation: "Los adverbios de frecuencia se colocan DETRÁS del verbo 'to be': are never." },
        { sentence: "Tom ___ gets up at seven o'clock on Mondays.", keyword: "delante del verbo principal", options: ["usually", "gets usually", "is usually", "usually is"], correct: 0, base: "usually", ruleTitle: "Frecuencia delante del verbo principal", explanation: "El adverbio de frecuencia va DELANTE del verbo principal: Tom usually gets up." },
        { sentence: "What time ___ your sister finish school?", keyword: "pregunta 3.ª persona", options: ["does", "do", "is", "has"], correct: 0, base: "do / does", ruleTitle: "Interrogativa Present Simple (he/she/it)", explanation: "Con 'your sister' (she) usamos el auxiliar 'does' y dejamos 'finish' sin -s." },
        { sentence: "We love ___ video games at the weekend.", keyword: "love + verbo-ing", options: ["playing", "play", "plays", "to playing"], correct: 0, base: "play", ruleTitle: "Verbos de preferencia + -ing", explanation: "Detrás de 'love, like, hate, don't mind' el verbo siguiente termina en '-ing': playing." },
        { sentence: "Listen! Who ___ the piano upstairs?", keyword: "Listen! -> ahora mismo", options: ["is playing", "plays", "play", "played"], correct: 0, base: "play", ruleTitle: "Present Continuous con Listen!", explanation: "'Listen!' indica una acción en progreso ahora mismo -> is playing." }
      ]
    },
    {
      id: "unit3-quantifiers-can-prepositions",
      title: "Unit 3. Contables, incontables, cuantificadores y Can / Can't",
      shortDesc: "How much vs. How many, a lot of, modal Can/Can't y preposiciones de lugar",
      icon: "🚦",
      studyNotes: {
        summary: "Diferenciamos <strong>sustantivos contables e incontables</strong> para usar <code>How many / How much / a lot of</code>, expresamos habilidad y permiso con <strong>Can / Can't</strong> y situamos objetos con las <strong>preposiciones de lugar</strong>.",
        tables: [
          {
            title: "Contables, incontables, cuantificadores y Can / Can't",
            headers: ["Bloque", "Reglas clave y ejemplos"],
            rows: [
              ["<strong>Contables vs. Incontables</strong>", "<strong>Contables:</strong> tienen singular y plural (<em>an apple / two apples</em>). <strong>Incontables:</strong> no admiten plural ni artículo <em>a/an</em> (<em>water, milk, bread, cheese, money, homework, time</em>)."],
              ["<strong>Cuantificadores clave</strong>", "<strong>How many</strong> + contable plural (<em>How many brothers have you got?</em>) frente a <strong>How much</strong> + incontable (<em>How much water do you drink?</em>). <strong>A lot of</strong> sirve para ambos en afirmativa (<em>We've got a lot of books / time</em>)."],
              ["<strong>Modal Can / Can't</strong>", "Expresa habilidad o permiso (<em>I can swim, but I can't drive</em>). Es invariable y siempre va seguido de <strong>verbo base sin to</strong> (<em>Can you help me?</em>)."],
              ["<strong>Preposiciones de lugar</strong>", "<strong>in</strong> (dentro), <strong>on</strong> (sobre), <strong>under</strong> (debajo), <strong>next to</strong> (al lado), <strong>behind</strong> (detrás), <strong>in front of</strong> (delante), <strong>between</strong> (entre dos)."]
            ]
          }
        ],
        examAlerts: [
          "Exam Alert: Nunca escribas «to» después de can (*I can to play → I can play).",
          "Nunca uses «How much» con sustantivos contables en plural (para plural contable siempre es «How many»)."
        ]
      },
      questions: [
        { sentence: "How ___ water do you drink every day?", keyword: "water (incontable)", options: ["much", "many", "any", "a"], correct: 0, base: "much / many", ruleTitle: "How much + incontable", explanation: "'Water' es incontable, por eso preguntamos con 'How much'." },
        { sentence: "How ___ cousins have you got?", keyword: "cousins (contable plural)", options: ["many", "much", "some", "a lot"], correct: 0, base: "much / many", ruleTitle: "How many + contable plural", explanation: "'Cousins' es contable en plural -> 'How many'." },
        { sentence: "My little brother ___ swim very well.", keyword: "can + infinitivo sin to", options: ["can", "can to", "cans", "is can"], correct: 0, base: "can", ruleTitle: "Modal Can invariable y sin 'to'", explanation: "'Can' nunca lleva '-s' ni 'to' detrás: can swim." },
        { sentence: "The cat is sleeping ___ the sofa and the armchair.", keyword: "entre dos elementos", options: ["between", "under", "in", "on"], correct: 0, base: "between", ruleTitle: "Preposición between", explanation: "'Between' significa 'entre dos cosas o elementos'." }
      ]
    },
    {
      id: "unit4-past-simple-vocab",
      title: "Unit 4. Past Simple y vocabulario esencial de 1.º ESO",
      shortDesc: "Was/Were, verbos regulares (-ed) e irregulares, didn't/Did y vocabulario clave",
      icon: "⏪",
      studyNotes: {
        summary: "Usamos <strong>Past Simple</strong> con marcadores pasados (<em>yesterday, last week, last summer, two days ago</em>). Distinguimos <strong>to be en pasado</strong> (<em>was / were</em> sin <em>did</em>) del resto de verbos (regulares en <code>-ed</code> e irregulares).",
        tables: [
          {
            title: "Reglas del Past Simple",
            headers: ["Estructura", "Formas y ejemplos"],
            rows: [
              ["<strong>To be en pasado</strong>", "<strong>was</strong> (<em>I, he, she, it</em>) y <strong>were</strong> (<em>you, we, they</em>). Negativa: <em>wasn't / weren't</em>. No usa <em>did</em> (<em>Were you at home yesterday?</em>)."],
              ["<strong>Regulares e irregulares</strong>", "<strong>Regulares (+ -ed):</strong> <em>played, studied, stopped</em>.<br><strong>Irregulares clave:</strong> <em>go → went, have → had, see → saw, eat → ate, buy → bought, make → made</em>."],
              ["<strong>Negativa e interrogativa</strong>", "Usan <strong>didn't</strong> o <strong>Did + verbo en infinitivo sin to</strong> (<em>We didn't go to school yesterday. / Did you watch the match?</em>)."]
            ]
          },
          {
            title: "Bloques temáticos de vocabulario esencial (1.º ESO)",
            headers: ["Bloque temático", "Vocabulario esencial de repaso"],
            rows: [
              ["<strong>Daily Routines & Free Time</strong>", "<em>wake up, get dressed, have breakfast, go to school, do homework, tidy your room, hang out with friends, listen to music, play video games.</em>"],
              ["<strong>Family, Appearance & School</strong>", "<em>aunt, uncle, cousin, nephew, niece, curly / straight hair, tall / short, timetable, science lab, PE, geography, ICT.</em>"],
              ["<strong>Home, Food & Town</strong>", "<em>kitchen, bathroom, wardrobe, fridge, bread, chicken, cheese, vegetables, supermarket, bakery, library, museum, bus stop.</em>"]
            ]
          }
        ],
        examAlerts: [
          "Exam Alert: En preguntas y negativas con Did / didn't, el verbo principal vuelve siempre a su forma base (*Did you went? → Did you go?)."
        ]
      },
      questions: [
        { sentence: "___ you at the cinema yesterday evening?", keyword: "pasado de to be con you", options: ["Were", "Was", "Did", "Are"], correct: 0, base: "be", ruleTitle: "Were con you/we/they sin Did", explanation: "El pasado de 'to be' con 'you' es 'Were' y nunca usa 'Did'." },
        { sentence: "They ___ to London last summer.", keyword: "pasado irregular de go", options: ["went", "go", "goed", "were go"], correct: 0, base: "go", ruleTitle: "Irregular: go -> went", explanation: "'Go' es irregular: su Past Simple afirmativo es 'went'." },
        { sentence: "I ___ my homework yesterday because I was sick.", keyword: "didn't + forma base", options: ["didn't do", "didn't did", "don't do", "wasn't do"], correct: 0, base: "not do", ruleTitle: "Negativa en Past Simple", explanation: "Con 'didn't' el verbo principal vuelve a su forma base: didn't do." },
        { sentence: "Did Emma ___ a new jacket at the shopping centre?", keyword: "Did + infinitivo sin to", options: ["buy", "bought", "buys", "buying"], correct: 0, base: "buy", ruleTitle: "Pregunta con Did + verbo base", explanation: "Cuando ya aparece 'Did', el verbo va en infinitivo sin 'to': Did Emma buy...?" },
        { sentence: "There ___ a lot of snow in the mountains last winter.", keyword: "snow (incontable) en pasado", options: ["was", "were", "are", "had"], correct: 0, base: "there be", ruleTitle: "There was + incontable", explanation: "'Snow' es incontable singular; en pasado usamos 'There was'." }
      ]
    }
  ],

  engineBanks: {
    mode: "en-1eso",
    subjects: [
      { text: "I", is3s: false, bePres: "am", bePast: "was", have: "have", negDo: "don't", doAux: "do" },
      { text: "You", is3s: false, bePres: "are", bePast: "were", have: "have", negDo: "don't", doAux: "do" },
      { text: "Tom", is3s: true, bePres: "is", bePast: "was", have: "has", negDo: "doesn't", doAux: "does" },
      { text: "Sarah", is3s: true, bePres: "is", bePast: "was", have: "has", negDo: "doesn't", doAux: "does" },
      { text: "My brother", is3s: true, bePres: "is", bePast: "was", have: "has", negDo: "doesn't", doAux: "does" },
      { text: "We", is3s: false, bePres: "are", bePast: "were", have: "have", negDo: "don't", doAux: "do" },
      { text: "My parents", is3s: false, bePres: "are", bePast: "were", have: "have", negDo: "don't", doAux: "do" }
    ],
    verbs: [
      { base: "go", third: "goes", ing: "going", past: "went", part: "gone", obj: "to school by bus" },
      { base: "have", third: "has", ing: "having", past: "had", part: "had", obj: "breakfast at seven" },
      { base: "see", third: "sees", ing: "seeing", past: "saw", part: "seen", obj: "a brilliant film" },
      { base: "eat", third: "eats", ing: "eating", past: "ate", part: "eaten", obj: "pizza for dinner" },
      { base: "buy", third: "buys", ing: "buying", past: "bought", part: "bought", obj: "a new jacket" },
      { base: "make", third: "makes", ing: "making", past: "made", part: "made", obj: "a cheese sandwich" },
      { base: "play", third: "plays", ing: "playing", past: "played", part: "played", obj: "video games at home" },
      { base: "study", third: "studies", ing: "studying", past: "studied", part: "studied", obj: "French at school" },
      { base: "watch", third: "watches", ing: "watching", past: "watched", part: "watched", obj: "a comedy on TV" },
      { base: "do", third: "does", ing: "doing", past: "did", part: "done", obj: "an English exercise" },
      { base: "run", third: "runs", ing: "running", past: "ran", part: "run", obj: "in the garden" },
      { base: "visit", third: "visits", ing: "visiting", past: "visited", part: "visited", obj: "the museum" }
    ],
    psMarkers: ["always", "usually", "often", "every day", "on Mondays"],
    pcMarkers: ["now", "right now", "at the moment"],
    pastMarkers: ["yesterday", "last week", "last summer", "two days ago"],
    interruptions: ["when the bell rang", "when Dad arrived"],
    compSupAdj: [
      { base: "tall", comp: "taller", sup: "the tallest", note: "Adjetivo corto: añade -er / the -est." },
      { base: "short", comp: "shorter", sup: "the shortest", note: "Adjetivo corto: shorter / the shortest." },
      { base: "big", comp: "bigger", sup: "the biggest", note: "CVC corto: duplica la 'g': bigger / the biggest." },
      { base: "happy", comp: "happier", sup: "the happiest", note: "Consonante + y -> -ier / -iest." },
      { base: "good", comp: "better", sup: "the best", note: "Irregular: good -> better -> the best." },
      { base: "bad", comp: "worse", sup: "the worst", note: "Irregular: bad -> worse -> the worst." }
    ],
    adverbsList: [
      { adj: "quick", adv: "quickly", sentence: "She finishes her homework ___.", rule: "Se añade -ly: quickly." },
      { adj: "slow", adv: "slowly", sentence: "He walks ___ to school.", rule: "Se añade -ly: slowly." },
      { adj: "good", adv: "well", sentence: "My little brother can swim very ___.", rule: "Irregular: good -> well." }
    ],
    quantifierNouns: [
      { noun: "apples", countable: true },
      { noun: "books", countable: true },
      { noun: "computers", countable: true },
      { noun: "cousins", countable: true },
      { noun: "water", countable: false },
      { noun: "milk", countable: false },
      { noun: "bread", countable: false },
      { noun: "homework", countable: false }
    ],

    // MODALIDAD 2 DEL PDF: 20 SPOT THE MISTAKE COMPLETOS
    curatedMistakes: [
      { topicId: "unit1-tobe-havegot-thereis", tokens: ["My", "best", "friend", "have", "got", "two", "sisters", "and", "a", "dog."], badIndex: 3, fix: "has", rule: "3.ª persona singular ('My best friend') lleva 'has got'." },
      { topicId: "unit1-tobe-havegot-thereis", tokens: ["I", "have", "thirteen", "years", "old", "and", "I", "live", "in", "Málaga."], badIndex: 1, fix: "am", accepts: ["'m"], rule: "En inglés la edad se expresa con 'to be': I am thirteen years old." },
      { topicId: "unit2-present-simple-continuous", tokens: ["Does", "your", "brother", "likes", "playing", "football?"], badIndex: 3, fix: "like", rule: "Cuando ya aparece 'Does', el verbo principal va sin '-s': like." },
      { topicId: "unit2-present-simple-continuous", tokens: ["She", "doesn't", "goes", "to", "the", "gym", "on", "Tuesdays."], badIndex: 2, fix: "go", rule: "Tras 'doesn't', el verbo vuelve a su forma base sin '-es': go." },
      { topicId: "unit1-tobe-havegot-thereis", tokens: ["There", "aren't", "some", "apples", "in", "the", "fridge."], badIndex: 2, fix: "any", rule: "En frases negativas siempre usamos 'any', nunca 'some'." },
      { topicId: "unit3-quantifiers-can-prepositions", tokens: ["How", "much", "books", "are", "there", "in", "your", "school", "bag?"], badIndex: 1, fix: "many", rule: "'Books' es sustantivo contable en plural -> How many." },
      { topicId: "unit2-present-simple-continuous", tokens: ["Look!", "The", "children", "play", "basketball", "in", "the", "playground", "now."], badIndex: 3, fix: "are playing", rule: "'Look!' y 'now' piden Present Continuous: are playing." },
      { topicId: "unit2-present-simple-continuous", tokens: ["He", "always is", "happy", "when", "he", "visits", "his", "grandparents."], badIndex: 1, fix: "is always", rule: "Los adverbios de frecuencia van DETRÁS del verbo 'to be': is always." },
      { topicId: "unit3-quantifiers-can-prepositions", tokens: ["I", "can", "to speak", "English", "and", "a", "little", "French."], badIndex: 2, fix: "speak", rule: "'Can' siempre va seguido de infinitivo SIN 'to': I can speak." },
      { topicId: "unit4-past-simple-vocab", tokens: ["We", "didn't", "went", "to", "the", "beach", "last", "Sunday."], badIndex: 2, fix: "go", rule: "Con 'didn't' el verbo vuelve siempre a su forma base: didn't go." },
      { topicId: "unit4-past-simple-vocab", tokens: ["Did", "you", "saw", "that", "brilliant", "film", "on", "TV", "last", "night?"], badIndex: 2, fix: "see", rule: "En preguntas con 'Did', el verbo principal vuelve a su forma base: see." },
      { topicId: "unit4-past-simple-vocab", tokens: ["Where", "was", "your", "friends", "yesterday", "afternoon?"], badIndex: 1, fix: "were", rule: "'Your friends' es plural (they) -> en pasado corresponde 'were'." },
      { topicId: "unit3-quantifiers-can-prepositions", tokens: ["I", "need", "a", "bread", "and", "some", "cheese", "for", "my", "sandwich."], badIndex: 2, fix: "some", rule: "'Bread' es incontable y no admite el artículo 'a' -> some bread." },
      { topicId: "unit2-present-simple-continuous", tokens: ["My", "mum", "study", "English", "every", "evening", "at", "home."], badIndex: 2, fix: "studies", rule: "En 3.ª persona singular, consonante + y cambia a '-ies': studies." },
      { topicId: "unit1-tobe-havegot-thereis", tokens: ["There", "is", "three", "posters", "on", "my", "bedroom", "wall."], badIndex: 1, fix: "are", rule: "'Three posters' es plural -> There are." },
      { topicId: "unit2-present-simple-continuous", tokens: ["They", "are", "watch", "a", "comedy", "on", "TV", "at", "the", "moment."], badIndex: 2, fix: "watching", rule: "El Present Continuous se forma con be + verbo-ing: are watching." },
      { topicId: "unit1-tobe-havegot-thereis", tokens: ["She", "hasn't", "got", "not a", "computer", "in", "her", "room."], badIndex: 3, fix: "a", rule: "Doble negación incorrecta: basta con 'hasn't got a computer'." },
      { topicId: "unit4-past-simple-vocab", tokens: ["We", "buyed", "some", "souvenirs", "in", "Madrid", "two", "days", "ago."], badIndex: 1, fix: "bought", rule: "'Buy' es verbo irregular: su Past Simple es 'bought'." },
      { topicId: "unit2-present-simple-continuous", tokens: ["My", "sister", "hate", "getting", "up", "early", "on", "Mondays."], badIndex: 2, fix: "hates", rule: "En 3.ª persona singular ('My sister') añadimos '-s': hates." },
      { topicId: "unit3-quantifiers-can-prepositions", tokens: ["Is", "there", "any", "milks", "in", "the", "kitchen?"], badIndex: 3, fix: "milk", rule: "'Milk' es sustantivo incontable y no tiene forma plural: milk." }
    ],

    // MODALIDAD 3 DEL PDF: 20 GAP-FILL COMPLETOS
    gapFillItems: [
      { topicId: "unit1-tobe-havegot-thereis", sentence: "I ___ (be) very happy today because it's my birthday.", keyword: "to be (I)", base: "be", answer: "am", accepts: ["'m"], rule: "Con el sujeto 'I', el presente de 'to be' es 'am' ('m)." },
      { topicId: "unit1-tobe-havegot-thereis", sentence: "Tom ___ (have got) a new skateboard.", keyword: "posesión (he)", base: "have got", answer: "has got", accepts: ["'s got"], rule: "En 3.ª persona singular ('Tom') usamos 'has got' ('s got)." },
      { topicId: "unit1-tobe-havegot-thereis", sentence: "There ___ (not be) any milk in the bottle.", keyword: "incontable negativo", base: "not be", answer: "isn't", accepts: ["is not"], rule: "'Milk' es incontable singular -> There isn't / is not any milk." },
      { topicId: "unit2-present-simple-continuous", sentence: "My sister ___ (study) French at school every day.", keyword: "rutina (3.ª persona)", base: "study", answer: "studies", rule: "Con 'she' en Present Simple, consonante + y cambia a '-ies': studies." },
      { topicId: "unit2-present-simple-continuous", sentence: "Right now, we ___ (do) an English exercise.", keyword: "Right now -> Present Continuous", base: "do", answer: "are doing", accepts: ["'re doing"], rule: "'Right now' pide Present Continuous: we are doing." },
      { topicId: "unit2-present-simple-continuous", sentence: "___ (do) your parents work in a hospital?", keyword: "pregunta plural", base: "do", answer: "Do", rule: "'Your parents' equivale a 'they' -> preguntamos con 'Do'." },
      { topicId: "unit2-present-simple-continuous", sentence: "She ___ (not like) eating vegetables.", keyword: "negativa 3.ª persona", base: "not like", answer: "doesn't like", accepts: ["does not like"], rule: "Con 'she' negamos en Present Simple con 'doesn't + infinitivo': doesn't like." },
      { topicId: "unit2-present-simple-continuous", sentence: "Look! It ___ (rain) outside!", keyword: "Look! -> ahora mismo", base: "rain", answer: "is raining", accepts: ["'s raining"], rule: "'Look!' señala una acción ahora mismo -> It is raining." },
      { topicId: "unit3-quantifiers-can-prepositions", sentence: "How ___ (many / much) homework have you got today?", keyword: "homework (incontable)", base: "many / much", answer: "much", rule: "'Homework' es incontable en inglés -> How much homework." },
      { topicId: "unit3-quantifiers-can-prepositions", sentence: "I ___ (can / not) ride a horse, it's too difficult.", keyword: "habilidad negativa", base: "can / not", answer: "can't", accepts: ["cannot"], rule: "La negativa de 'can' es 'can't' o 'cannot'." },
      { topicId: "unit4-past-simple-vocab", sentence: "Yesterday I ___ (go) to the supermarket with my dad.", keyword: "Yesterday + irregular", base: "go", answer: "went", rule: "El pasado irregular de 'go' es 'went'." },
      { topicId: "unit4-past-simple-vocab", sentence: "We ___ (eat) pizza for dinner last Saturday.", keyword: "last Saturday + irregular", base: "eat", answer: "ate", rule: "El pasado irregular de 'eat' es 'ate'." },
      { topicId: "unit4-past-simple-vocab", sentence: "They ___ (not be) at school yesterday because it was Sunday.", keyword: "to be pasado plural", base: "not be", answer: "weren't", accepts: ["were not"], rule: "Con 'they' el pasado negativo de 'to be' es 'weren't / were not'." },
      { topicId: "unit4-past-simple-vocab", sentence: "___ (do) you visit the museum last week?", keyword: "pregunta Past Simple", base: "do", answer: "Did", rule: "Las preguntas en Past Simple (excepto to be) empiezan con 'Did'." },
      { topicId: "unit4-past-simple-vocab", sentence: "My brother ___ (not watch) TV last night; he read a book.", keyword: "negativa Past Simple", base: "not watch", answer: "didn't watch", accepts: ["did not watch"], rule: "En Past Simple negativo usamos 'didn't + verbo base': didn't watch." },
      { topicId: "unit4-past-simple-vocab", sentence: "She ___ (buy) a blue T-shirt two days ago.", keyword: "two days ago + irregular", base: "buy", answer: "bought", rule: "El pasado irregular de 'buy' es 'bought'." },
      { topicId: "unit1-tobe-havegot-thereis", sentence: "There ___ (be) twenty-five students in my class.", keyword: "plural presente", base: "be", answer: "are", rule: "Con sustantivo plural ('twenty-five students') usamos 'There are'." },
      { topicId: "unit2-present-simple-continuous", sentence: "He ___ (usually / get up) at half past seven.", keyword: "adverbio + 3.ª persona", base: "usually / get up", answer: "usually gets up", rule: "'Usually' va delante del verbo principal y 'he' añade '-s': usually gets up." },
      { topicId: "unit2-present-simple-continuous", sentence: "What ___ (you / do) at the moment?", keyword: "at the moment (pregunta)", base: "you / do", answer: "are you doing", rule: "'At the moment' pide Present Continuous interrogativo: are you doing." },
      { topicId: "unit4-past-simple-vocab", sentence: "They ___ (have) a great party last weekend.", keyword: "last weekend + irregular", base: "have", answer: "had", rule: "El pasado irregular de 'have' es 'had'." }
    ],

    // MODALIDAD 4 DEL PDF: 20 ODD ONE OUT COMPLETOS
    oddOneOutItems: [
      { words: ["Kitchen", "bathroom", "bedroom", "wardrobe"], intruder: "wardrobe", icon: "🏠", rule: "«Wardrobe» es un mueble (armario); las demás son habitaciones." },
      { words: ["Bread", "cheese", "chicken", "water"], intruder: "water", icon: "🍽️", rule: "«Water» es una bebida; los demás son alimentos sólidos." },
      { words: ["Aunt", "uncle", "cousin", "neighbour"], intruder: "neighbour", icon: "👨‍👩‍👧", rule: "«Neighbour» es vecino; los demás son familiares." },
      { words: ["Maths", "Geography", "Science", "library"], intruder: "library", icon: "📚", rule: "«Library» es un lugar; las demás son asignaturas." },
      { words: ["Supermarket", "bakery", "museum", "fridge"], intruder: "fridge", icon: "🏙️", rule: "«Fridge» es un electrodoméstico; los demás son edificios/tiendas." },
      { words: ["Always", "usually", "often", "yesterday"], intruder: "yesterday", icon: "⏰", rule: "«Yesterday» es marcador de pasado; los demás son adverbios de frecuencia." },
      { words: ["Now", "right now", "at the moment", "every day"], intruder: "every day", icon: "⏳", rule: "«Every day» indica rutina (Present Simple); los demás piden Present Continuous." },
      { words: ["Went", "saw", "ate", "played"], intruder: "played", icon: "⚡", rule: "«Played» es pasado regular (-ed); los demás son irregulares." },
      { words: ["In", "on", "under", "swim"], intruder: "swim", icon: "📍", rule: "«Swim» es un verbo; las demás son preposiciones de lugar." },
      { words: ["Curly", "straight", "wavy", "tall"], intruder: "tall", icon: "💇", rule: "«Tall» describe estatura; los demás describen el pelo." },
      { words: ["Trousers", "jacket", "trainers", "desk"], intruder: "desk", icon: "👕", rule: "«Desk» es un mueble (pupitre); las demás son prendas de ropa." },
      { words: ["Apple", "banana", "orange", "carrot"], intruder: "carrot", icon: "🥕", rule: "«Carrot» es verdura; las demás son frutas." },
      { words: ["Monday", "Wednesday", "Friday", "August"], intruder: "August", icon: "📅", rule: "«August» es un mes; los demás son días de la semana." },
      { words: ["Spring", "summer", "autumn", "sunny"], intruder: "sunny", icon: "☀️", rule: "«Sunny» es un adjetivo de clima; las demás son estaciones del año." },
      { words: ["Bus", "train", "underground", "street"], intruder: "street", icon: "🚌", rule: "«Street» es una vía urbana; los demás son medios de transporte." },
      { words: ["Water", "milk", "bread", "apple"], intruder: "apple", icon: "🍎", rule: "«Apple» es contable; los demás son incontables." },
      { words: ["Do", "does", "did", "was"], intruder: "was", icon: "🧩", rule: "«Was» es pasado de to be; los demás son auxiliares de do." },
      { words: ["Wake up", "get dressed", "have breakfast", "sleepy"], intruder: "sleepy", icon: "⏰", rule: "«Sleepy» es un adjetivo; las demás son rutinas diarias." },
      { words: ["Football", "tennis", "basketball", "guitar"], intruder: "guitar", icon: "🎸", rule: "«Guitar» es un instrumento musical; los demás son deportes." },
      { words: ["He", "she", "it", "they"], intruder: "they", icon: "👥", rule: "«They» es plural; los demás son 3.ª persona del singular." }
    ],

    modalScenarios: [
      { situation: "🏊 Tu hermano pequeño sabe nadar fenomenal.", sentence: "My little brother ___ swim very well.", options: ["can", "can to", "cans", "is can"], correct: 0, rule: "Habilidad en presente: 'can' + infinitivo sin 'to'." },
      { situation: "🐴 Nunca has montado a caballo y te resulta demasiado difícil.", sentence: "I ___ ride a horse, it's too difficult.", options: ["can't", "can", "must", "don't can"], correct: 0, rule: "Falta de habilidad: 'can't' (nunca 'don't can')." },
      { situation: "🧃 Pides educadamente un poco de zumo de manzana.", sentence: "Can I have ___ apple juice, please?", options: ["some", "any", "a", "many"], correct: 0, rule: "En peticiones educadas usamos 'some'." },
      { situation: "💧 Quieres preguntar cuánta agua bebe alguien (incontable).", sentence: "How ___ water do you drink every day?", options: ["much", "many", "any", "a"], correct: 0, rule: "'Water' es incontable -> How much." },
      { situation: "👨‍👩‍👧 Quieres saber cuántos primos tiene tu compañero (contable plural).", sentence: "How ___ cousins have you got?", options: ["many", "much", "some", "a lot"], correct: 0, rule: "'Cousins' es contable plural -> How many." },
      { situation: "🐱 El gato está durmiendo justo entre el sofá y el sillón.", sentence: "The cat is sleeping ___ the sofa and the armchair.", options: ["between", "under", "in", "on"], correct: 0, rule: "'Between' = entre dos elementos." }
    ],
    halvesSets: {
      default: [
        { left: "I am thirteen years old", right: "and I live in Málaga." },
        { left: "There aren't any", right: "computers in this classroom." },
        { left: "Look! The dog is", right: "running in the garden right now." },
        { left: "We love playing", right: "video games at the weekend." },
        { left: "How much homework", right: "have you got today?" },
        { left: "My little brother can", right: "swim very well." },
        { left: "We didn't go to", right: "the beach last Sunday." },
        { left: "Did you visit the", right: "museum last week?" }
      ]
    },
    trueFalseItems: [
      { sentence: "«I have thirteen years old.»", isCorrect: false, rule: "Falso: en inglés la edad se expresa con to be -> I am thirteen years old." },
      { sentence: "«There aren't any computers in this classroom.»", isCorrect: true, rule: "Verdadero: en oraciones negativas con plural usamos 'any'." },
      { sentence: "«Does your brother likes playing football?»", isCorrect: false, rule: "Falso: cuando ya aparece 'Does', el verbo principal va sin '-s' -> Does your brother like...?" },
      { sentence: "«My parents are never late for work.»", isCorrect: true, rule: "Verdadero: los adverbios de frecuencia van detrás del verbo 'to be'." },
      { sentence: "«I can to swim very well.»", isCorrect: false, rule: "Falso: el modal 'can' va seguido de infinitivo sin 'to' -> I can swim." },
      { sentence: "«We didn't go to the beach last Sunday.»", isCorrect: true, rule: "Verdadero: tras 'didn't' el verbo vuelve siempre a su forma base (go)." }
    ],
    scrambleSentences: [
      { words: ["My", "brother", "is", "twelve", "years", "old."], full: "My brother is twelve years old.", rule: "La edad se expresa siempre con el verbo 'to be'." },
      { words: ["Look!", "The", "dog", "is", "running", "right", "now."], full: "Look! The dog is running right now.", rule: "Present Continuous con 'Look!' y 'right now'." },
      { words: ["How", "much", "water", "do", "you", "drink?"], full: "How much water do you drink?", rule: "'Water' es incontable -> How much." },
      { words: ["They", "went", "to", "London", "last", "summer."], full: "They went to London last summer.", rule: "Past Simple irregular de 'go' -> went." }
    ]
  },

  // MODALIDAD 5 DEL PDF (20 PAREJAS OFICIALES) + BLOQUES DEL PDF DE APUNTES (PRONUNCIACIÓN en-GB)
  vocabularyCategories: [
    {
      id: "pdf-1eso-home-town",
      title: "Home, Food & Town",
      esTitle: "PDF 1.º ESO · Casa, comida y ciudad",
      fromPdf: true,
      icon: "🏠",
      desc: "Muebles, habitaciones, alimentos y lugares de la ciudad (en-GB 🔊).",
      items: [
        { en: "wardrobe", es: "Armario ropero", icon: "🚪" },
        { en: "fridge", es: "Nevera / frigorífico", icon: "🧊" },
        { en: "bakery", es: "Panadería", icon: "🥖" },
        { en: "bus stop", es: "Parada de autobús", icon: "🚏" },
        { en: "kitchen", es: "Cocina", icon: "🍳" },
        { en: "bathroom", es: "Cuarto de baño", icon: "🛁" },
        { en: "supermarket", es: "Supermercado", icon: "🛒" },
        { en: "library", es: "Biblioteca", icon: "📚" },
        { en: "museum", es: "Museo", icon: "🏛️" },
        { en: "vegetables", es: "Verduras", icon: "🥦" },
        { en: "bread", es: "Pan (incontable)", icon: "🍞" },
        { en: "cheese", es: "Queso (incontable)", icon: "🧀" },
        { en: "chicken", es: "Pollo", icon: "🍗" }
      ]
    },
    {
      id: "pdf-1eso-routines-freetime",
      title: "Daily Routines & Free Time",
      esTitle: "PDF 1.º ESO · Rutinas y tiempo libre",
      fromPdf: true,
      icon: "⏰",
      desc: "Acciones diarias y ocio de 1.º ESO con pronunciación británica.",
      items: [
        { en: "wake up", es: "Despertarse", icon: "🌅" },
        { en: "get dressed", es: "Vestirse", icon: "👕" },
        { en: "hang out with friends", es: "Pasar el rato con amigos", icon: "🧑‍🤝‍🧑" },
        { en: "tidy your room", es: "Ordenar tu habitación", icon: "🧹" },
        { en: "have breakfast", es: "Desayunar", icon: "🥣" },
        { en: "go to school", es: "Ir al instituto", icon: "🏫" },
        { en: "do homework", es: "Hacer los deberes", icon: "📝" },
        { en: "listen to music", es: "Escuchar música", icon: "🎧" },
        { en: "play video games", es: "Jugar a videojuegos", icon: "🎮" }
      ]
    },
    {
      id: "pdf-1eso-family-school",
      title: "Family, Appearance & School",
      esTitle: "PDF 1.º ESO · Familia, físico e instituto",
      fromPdf: true,
      icon: "🎒",
      desc: "Parientes, descripciones físicas y asignaturas escolares.",
      items: [
        { en: "timetable", es: "Horario escolar", icon: "📅" },
        { en: "science lab", es: "Laboratorio de ciencias", icon: "🔬" },
        { en: "curly hair", es: "Pelo rizado", icon: "💇" },
        { en: "straight hair", es: "Pelo liso", icon: "👱" },
        { en: "nephew", es: "Sobrino", icon: "👦" },
        { en: "niece", es: "Sobrina", icon: "👧" },
        { en: "aunt", es: "Tía", icon: "👩" },
        { en: "uncle", es: "Tío", icon: "👨" },
        { en: "cousin", es: "Primo / prima", icon: "🧒" },
        { en: "geography", es: "Geografía", icon: "🌍" },
        { en: "ICT", es: "Informática (TIC)", icon: "💻" },
        { en: "PE", es: "Educación Física", icon: "⚽" }
      ]
    },
    {
      id: "pdf-1eso-prepositions-time",
      title: "Prepositions & Time Expressions",
      esTitle: "PDF 1.º ESO · Preposiciones y tiempo",
      fromPdf: true,
      icon: "📍",
      desc: "Preposiciones de lugar, deberes y expresiones de tiempo clave.",
      items: [
        { en: "between", es: "Entre (dos cosas)", icon: "↔️" },
        { en: "behind", es: "Detrás de", icon: "⬅️" },
        { en: "in front of", es: "Delante de", icon: "➡️" },
        { en: "next to", es: "Al lado de", icon: "🧭" },
        { en: "under", es: "Debajo de", icon: "⬇️" },
        { en: "homework", es: "Deberes (incontable)", icon: "📓" },
        { en: "yesterday", es: "Ayer", icon: "⏪" },
        { en: "twice a week", es: "Dos veces a la semana", icon: "🔁" }
      ]
    }
  ]
};
