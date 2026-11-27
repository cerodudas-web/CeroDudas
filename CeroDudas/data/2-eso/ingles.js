/**
 * ============================================================================
 * AULA QUEST · DATA MODULE: 2.º ESO — INGLÉS
 * ============================================================================
 * Contiene el 100 % del contenido original de English Quest 2º ESO:
 *  - 8 temas de gramática con preguntas curadas + Apuntes del Tema completos
 *    (resumen, tablas de repaso y alertas de examen).
 *  - Bancos combinatorios del Motor Generador Infinito.
 *  - 12 categorías de vocabulario (142 palabras, incluidas las 84 del PDF U1–U3).
 *
 * Compatible con file:// (sin fetch) y GitHub Pages.
 */
window.AULA_DATA = window.AULA_DATA || {};

window.AULA_DATA["2-eso-ingles"] = {
  meta: {
    key: "2-eso-ingles",
    course: "2-eso",
    courseLabel: "2.º ESO",
    subject: "ingles",
    subjectLabel: "Inglés",
    langCode: "en-GB",
    heroBadge: "⚡ 2.º ESO · INGLÉS · 16 MECÁNICAS + MOTOR INFINITO",
    heroTitle: "Domina el inglés de 2.º ESO sin repetir nunca",
    heroDesc: "Practica los 8 temas clave de gramática, todas las palabras del PDF (Units 1–3) y el léxico del curso con 16 minijuegos dinámicos, apuntes de repaso y sistema anti-repetición.",
    labels: {
      block1Name: "Grammar Challenge",
      block1Sub: "10 mecánicas interactivas + generador dinámico",
      block1Tags: ["Gap-Fill & Quiz", "Scramble & Mistake", "Verb Sprint ⏱️", "Modals & Halves"],
      block1MenuTitle: "Elige un tema de Gramática",
      block1MenuSub: "Selecciona primero el tipo de juego (o deja «Mezcla») y pulsa un tema. También puedes abrir los Apuntes del Tema en cualquier momento.",
      block2Name: "Vocabulary Arena",
      block2Sub: "142 palabras (PDF Units 1–3 + curso) en 6 juegos",
      block2Tags: ["Memory & Drag-Drop", "Odd One Out", "Hangman ❤️", "Listening 🔊"],
      block2MenuTitle: "Arena de Vocabulario (PDF U1–U3 + 2.º ESO)",
      block2MenuSub: "Elige una de las 6 mecánicas de vocabulario y selecciona cualquier categoría del PDF o del curso.",
      infiniteName: "Modo Infinito",
      infiniteSub: "Alterna los 16 juegos sin repetir preguntas",
      pairLeftTitle: "Inglés (arrastra o toca)",
      pairRightTitle: "Español (suelta o toca aquí)",
      langTagA: "EN",
      langTagB: "ES",
      listenPrompt: "Pulsa para escuchar la palabra o expresión en inglés y responde:",
      hangmanHintPrefix: "Significado en español",
      scrambleHintPrefix: "Pista en español",
      mechanics: {
        "gap-fill": { label: "1. Gap-Fill", icon: "✍️", desc: "Escribe el hueco" },
        "multiple-choice": { label: "2. Multiple Choice", icon: "🎯", desc: "Test de 4 opciones" },
        "sentence-scramble": { label: "3. Sentence Scramble", icon: "🧱", desc: "Ordena las palabras" },
        "spot-mistake": { label: "4. Spot the Mistake", icon: "🔍", desc: "Caza el error y corrígelo" },
        "true-false": { label: "5. True or False", icon: "⚖️", desc: "¿Correcta o trampa?" },
        "match-halves": { label: "6. Match the Halves", icon: "🔗", desc: "Une inicios y finales" },
        "verb-sprint": { label: "7. Verb Sprint ⏱️", icon: "⚡", desc: "Conjuga en 15 segundos" },
        "time-expression": { label: "8. Time Expression", icon: "🕰️", desc: "Elige la palabra chivata" },
        "comp-sup-builder": { label: "9. Comp & Sup Builder", icon: "📏", desc: "Transforma el adjetivo" },
        "modal-scenarios": { label: "10. Modal Scenarios", icon: "🚦", desc: "Elige el modal ideal" },
        "memory-cards": { label: "11. Memory Cards", icon: "🃏", desc: "Parejas en 3D" },
        "drag-drop": { label: "12. Drag & Drop", icon: "🧲", desc: "Arrastra o toca" },
        "odd-one-out": { label: "13. Odd One Out", icon: "🕵️", desc: "Encuentra la intrusa" },
        "hangman": { label: "14. Hangman", icon: "❤️", desc: "Ahorcado con pistas" },
        "word-scramble": { label: "15. Word Scramble", icon: "🔤", desc: "Ordena las letras" },
        "listening-challenge": { label: "16. Listening 🎧", icon: "🔊", desc: "Escucha en inglés" }
      }
    }
  },

  grammarTopics: [
    {
      id: "present-simple-continuous",
      title: "Present Simple vs. Continuous",
      shortDesc: "Rutinas (usually) vs. ahora mismo (right now)",
      icon: "⏳",
      notes: {
        summary: "Usamos <strong>Present Simple</strong> para hábitos, rutinas y verdades generales, y <strong>Present Continuous</strong> para acciones que ocurren en este mismo instante o situaciones temporales.",
        tables: [
          {
            title: "Comparativa de estructuras y palabras clave",
            headers: ["Tiempo", "Afirmativa", "Negativa / Pregunta", "Palabras chivatas"],
            rows: [
              ["Present Simple", "I/You/We/They + V<br>He/She/It + V(-s/-es)", "don't / doesn't + V base<br>Do / Does + suj + V base?", "always, usually, often, sometimes, never, every day"],
              ["Present Continuous", "am / is / are + V(-ing)", "am not / isn't / aren't + V(-ing)<br>Am / Is / Are + suj + V(-ing)?", "now, right now, at the moment, today, Look!, Listen!"]
            ]
          },
          {
            title: "Ortografía de 3.ª persona (-s/-es) y gerundio (-ing)",
            headers: ["Regla", "Ejemplo Present Simple", "Ejemplo Present Continuous"],
            rows: [
              ["Consonante + y", "study → studies", "study → studying (nunca pierde la y)"],
              ["Acabado en -e muda", "make → makes", "make → making (cae la -e)"],
              ["CVC corto tónico", "run → runs", "run → running / swim → swimming"]
            ]
          }
        ],
        examAlerts: [
          "¡Cuidado con los Stative Verbs (like, love, hate, know, want, understand)! Normalmente NO llevan -ing: «I like pizza», nunca «I am liking».",
          "En negativa e interrogativa de Present Simple, la -s desaparece del verbo porque ya la lleva doesn't / Does: «He doesn't play» (NO «doesn't plays»)."
        ]
      },
      questions: [
        { sentence: "Tom usually ___ jokes at parties.", keyword: "usually (rutina)", options: ["tells", "is telling", "tell", "telling"], correct: 0, base: "tell", ruleTitle: "Present Simple en 3ª persona", explanation: "'Usually' indica rutina -> Present Simple. Con 'Tom' (he), añadimos '-s': tells." },
        { sentence: "Look! My friends ___ to a concert right now.", keyword: "Look! / right now", options: ["are going", "go", "goes", "going"], correct: 0, base: "go", ruleTitle: "Present Continuous ahora mismo", explanation: "'Look!' y 'right now' piden Present Continuous: am/is/are + verbo(-ing)." },
        { sentence: "I ___ chatting online every evening.", keyword: "every evening + like", options: ["don't like", "am not liking", "doesn't like", "not like"], correct: 0, base: "not like", ruleTitle: "Negativa de Present Simple", explanation: "Con 'I' en negativa usamos 'don't' + verbo base. 'Like' no suele ir en -ing." },
        { sentence: "Listen! What ___ those girls ___ at the moment?", keyword: "Listen! / at the moment", options: ["are / speaking", "do / speak", "is / speaking", "are / speak"], correct: 0, base: "speak", ruleTitle: "Interrogativa en Present Continuous", explanation: "'At the moment' pide Present Continuous. Para 'those girls' (they): are ... speaking." },
        { sentence: "My sister ___ Biology every day.", keyword: "every day (3ª persona)", options: ["studies", "is studying", "study", "studying"], correct: 0, base: "study", ruleTitle: "Consonante + y -> -ies", explanation: "Con 'she' en Present Simple, 'study' cambia la '-y' por '-ies': studies." }
      ]
    },
    {
      id: "past-simple-continuous",
      title: "Past Simple vs. Continuous",
      shortDesc: "Acciones terminadas vs. en progreso (when / while)",
      icon: "⏪",
      notes: {
        summary: "<strong>Past Simple</strong> narra acciones cortas o terminadas en el pasado. <strong>Past Continuous</strong> describe una acción larga que estaba en progreso en un momento concreto o cuando otra la interrumpió.",
        tables: [
          {
            title: "Formas y usos clave",
            headers: ["Tiempo", "Estructura", "Negativa / Pregunta", "Uso principal"],
            rows: [
              ["Past Simple", "V-ed (reg.) / 2.ª col. (irreg.)<br>To be: was / were", "didn't + V base<br>Did + suj + V base?", "Acción acabada (yesterday, last week, ago) o interrupción."],
              ["Past Continuous", "was / were + V(-ing)", "wasn't / weren't + V(-ing)<br>Was / Were + suj + V(-ing)?", "Acción en progreso a una hora concreta (at 9 p.m. yesterday)."]
            ]
          },
          {
            title: "Conectores estrella: WHEN vs. WHILE",
            headers: ["Conector", "Qué suele llevar detrás", "Ejemplo"],
            rows: [
              ["WHEN (cuando)", "Past Simple (acción corta que interrumpe)", "We were skiing <b>when</b> a blizzard <b>started</b>."],
              ["WHILE / AS (mientras)", "Past Continuous (acción larga en progreso)", "I heard Dad shout <b>while</b> I <b>was watching</b> TV."]
            ]
          }
        ],
        examAlerts: [
          "Tras didn't o Did el verbo SIEMPRE vuelve al infinitivo: «didn't go», nunca «didn't went».",
          "El verbo to be en pasado (was / were) NUNCA usa did: «Were you at home?», no «Did you were»."
        ]
      },
      questions: [
        { sentence: "We ___ down the mountain when a blizzard started.", keyword: "when + Past Simple", options: ["were skiing", "skied", "was skiing", "are skiing"], correct: 0, base: "ski", ruleTitle: "Past Continuous + when + Past Simple", explanation: "La acción larga en progreso va en Past Continuous (were skiing) antes de 'when + Past Simple'." },
        { sentence: "I heard Dad shout ___ I was watching TV.", keyword: "delante de was watching", options: ["while", "when", "yesterday", "ago"], correct: 0, base: "while", ruleTitle: "While vs. When", explanation: "'While' va delante de la acción en progreso en Past Continuous." },
        { sentence: "My parents ___ to the cinema last Saturday.", keyword: "last Saturday (negativa)", options: ["didn't go", "didn't went", "weren't going", "don't go"], correct: 0, base: "not go", ruleTitle: "Past Simple negativo", explanation: "Con 'didn't' el verbo vuelve al infinitivo sin 'to': didn't go." },
        { sentence: "At 9 o'clock last night, Emma ___ an email.", keyword: "At 9 o'clock last night", options: ["was writing", "wrote", "is writing", "were writing"], correct: 0, base: "write", ruleTitle: "Hora concreta del pasado", explanation: "Para una hora exacta del pasado usamos Past Continuous: was writing." },
        { sentence: "___ your friends at the museum yesterday?", keyword: "be en pasado + yesterday", options: ["Were", "Did", "Was", "Are"], correct: 0, base: "be", ruleTitle: "Was / Were sin 'Did'", explanation: "El verbo 'to be' en pasado no usa 'did'. Para 'your friends' (they): Were." }
      ]
    },
    {
      id: "future-will-going-to",
      title: "Future: Will vs. Be Going To",
      shortDesc: "Predicciones/opiniones vs. planes y evidencias",
      icon: "🔮",
      notes: {
        summary: "Para hablar del futuro en 2.º ESO distinguimos <strong>will</strong> (opiniones, predicciones sin prueba visual y decisiones espontáneas) frente a <strong>be going to</strong> (planes ya pensados y predicciones con pista visible).",
        tables: [
          {
            title: "Cuándo elegir Will o Be Going To",
            headers: ["Forma", "Estructura", "Cuándo se usa", "Ejemplo"],
            rows: [
              ["Will / Won't", "will ('ll) / won't + V base", "Predicciones con I think / I'm sure; decisiones en el momento; promesas.", "I think humans <b>will live</b> on Mars."],
              ["Be going to", "am / is / are + going to + V base", "Planes e intenciones ya decididas; evidencias claras en el presente.", "Look at those black clouds! It <b>is going to rain</b>."]
            ]
          }
        ],
        examAlerts: [
          "Después de will / won't el verbo va en infinitivo puro SIN 'to' y SIN '-s': «She will travel» (no «will to travel»).",
          "Con «I don't think» se niega think, NO will: «I don't think he will enjoy it» (no «I don't think he won't»)."
        ]
      },
      questions: [
        { sentence: "I think humans ___ on Mars in 2100.", keyword: "I think (opinión)", options: ["will live", "are going to live", "live", "living"], correct: 0, base: "live", ruleTitle: "Will para predicciones de opinión", explanation: "Con 'I think' o 'I'm sure' usamos 'will' + infinitivo sin 'to'." },
        { sentence: "Look at those black clouds! It ___ soon.", keyword: "evidencia visual", options: ["is going to rain", "will raining", "rains", "going to rain"], correct: 0, base: "rain", ruleTitle: "Be going to con evidencia", explanation: "Cuando ves una pista clara ahora (nubes negras), usamos 'be going to'." },
        { sentence: "We bought the tickets. We ___ London next July.", keyword: "plan ya decidido", options: ["are going to visit", "will visited", "visit", "are visit"], correct: 0, base: "visit", ruleTitle: "Be going to para planes", explanation: "Para planes ya pensados de antemano usamos 'am/is/are + going to + infinitivo'." },
        { sentence: "'The phone is ringing!' — 'Don't worry, I ___ it.'", keyword: "decisión espontánea", options: ["'ll answer", "am going to answer", "answered", "will answering"], correct: 0, base: "answer", ruleTitle: "Will para decisiones en el acto", explanation: "Las decisiones tomadas al momento de hablar van con 'will' ('ll)." },
        { sentence: "He hates horror films. I don't think he ___ this movie.", keyword: "I don't think", options: ["will enjoy", "won't enjoy", "is enjoy", "going to enjoy"], correct: 0, base: "enjoy", ruleTitle: "I don't think + will", explanation: "Negamos 'think' ('I don't think') y dejamos 'will' en afirmativa." }
      ]
    },
    {
      id: "present-perfect",
      title: "Present Perfect",
      shortDesc: "Experiencias con ever, never, just, already, yet, for, since",
      icon: "🏆",
      notes: {
        summary: "El <strong>Present Perfect</strong> (<code>have / has + participio</code>) conecta el pasado con el presente: experiencias de vida sin fecha exacta, acciones recién acabadas o situaciones que empezaron antes y siguen hoy.",
        tables: [
          {
            title: "Marcadores imprescindibles de Present Perfect",
            headers: ["Partícula", "Tipo de frase y posición", "Significado", "Ejemplo"],
            rows: [
              ["ever", "Preguntas (antes del participio)", "alguna vez", "Have you <b>ever</b> ridden a camel?"],
              ["never", "Afirmativa con sentido negativo", "nunca", "I have <b>never</b> seen snow."],
              ["just", "Afirmativa (entre have y participio)", "acabar de", "We have <b>just</b> won!"],
              ["already", "Afirmativa (entre have y participio)", "ya", "She has <b>already</b> done it."],
              ["yet", "Negativa y pregunta (SIEMPRE al final)", "todavía / ya", "Paula hasn't finished <b>yet</b>."],
              ["for / since", "Duración vs. momento de inicio", "durante / desde", "<b>for</b> 3 years · <b>since</b> 2015"]
            ]
          }
        ],
        examAlerts: [
          "Been vs. Gone: «He has gone to Italy» = se fue y sigue allí. «He has been to Italy» = fue y ya volvió.",
          "Nunca pongas fechas cerradas del pasado (yesterday, last year, ago) con Present Perfect: esas piden Past Simple."
        ]
      },
      questions: [
        { sentence: "Have you ___ ridden a camel in the desert?", keyword: "experiencia en pregunta", options: ["ever", "never", "yet", "already"], correct: 0, base: "ever", ruleTitle: "Ever en preguntas", explanation: "'Ever' ('alguna vez') se usa en preguntas de Present Perfect." },
        { sentence: "I'm happy! We have ___ won the tournament.", keyword: "acabar de (en medio)", options: ["just", "yet", "since", "ago"], correct: 0, base: "just", ruleTitle: "Just: acción reciente", explanation: "'Just' va entre 'have/has' y el participio para expresar 'acabar de'." },
        { sentence: "Paula hasn't finished her Science project ___.", keyword: "negativa + al final", options: ["yet", "already", "just", "never"], correct: 0, base: "yet", ruleTitle: "Yet al final de negativas", explanation: "'Yet' ('todavía') se coloca al final en negativas y preguntas." },
        { sentence: "My dad has worked as an engineer ___ 2015.", keyword: "fecha concreta (2015)", options: ["since", "for", "from", "already"], correct: 0, base: "since", ruleTitle: "Since vs. For", explanation: "'Since' indica el punto exacto de inicio (2015); 'for' indica duración." },
        { sentence: "Mark isn't here. He has ___ to Italy on holiday.", keyword: "sigue allí", options: ["gone", "been", "went", "go"], correct: 0, base: "go", ruleTitle: "Been vs. Gone", explanation: "'Has gone' = se fue y aún sigue allí. 'Has been' = fue y ya volvió." }
      ]
    },
    {
      id: "comparatives-superlatives",
      title: "Comparatives & Superlatives",
      shortDesc: "Cortos (-er/-est), largos (more/the most) e irregulares",
      icon: "📏",
      notes: {
        summary: "Comparamos dos elementos con el <strong>Comparativo (+ than)</strong> y destacamos el máximo de un grupo con el <strong>Superlativo (the ...)</strong>. También expresamos igualdad con <code>as + adjetivo + as</code>.",
        tables: [
          {
            title: "Reglas de formación",
            headers: ["Tipo de adjetivo", "Comparativo (+ than)", "Superlativo (the ...)", "Ejemplos"],
            rows: [
              ["Corto (1 sílaba)", "adj + -er than", "the + adj + -est", "tall → taller / the tallest"],
              ["Corto CVC", "duplica consonante + -er", "the + duplica + -est", "big → bigger / the biggest; hot → hotter"],
              ["Acabado en cons. + y", "-y → -ier than", "the + -iest", "heavy → heavier / the heaviest"],
              ["Largo (2+ sílabas)", "more + adj + than", "the most + adj", "exciting → more exciting / the most exciting"],
              ["Irregulares", "better / worse / further", "the best / the worst / the furthest", "good → better → the best · bad → worse → the worst"]
            ]
          }
        ],
        examAlerts: [
          "¡Prohibido duplicar! Nunca digas «more taller» ni «the most highest».",
          "No olvides «than» en comparativos («faster than») ni «the» delante del superlativo («the highest»)."
        ]
      },
      questions: [
        { sentence: "An elephant is much ___ than a turtle.", keyword: "heavy + than", options: ["heavier", "heavyer", "more heavy", "the heaviest"], correct: 0, base: "heavy", ruleTitle: "Adjetivos en consonante + -y", explanation: "En comparativo, la '-y' cambia a '-ier': heavier than." },
        { sentence: "What is ___ mountain in Spain? Mount Teide.", keyword: "in Spain (superlativo)", options: ["the highest", "higher than", "the most high", "most highest"], correct: 0, base: "high", ruleTitle: "Superlativo corto", explanation: "El superlativo de adjetivos cortos es 'the + adjetivo + -est'." },
        { sentence: "Science is ___ interesting subject at school.", keyword: "adjetivo largo", options: ["the most", "the more", "most", "more than"], correct: 0, base: "interesting", ruleTitle: "Superlativo largo", explanation: "Con adjetivos largos usamos 'the most + adjetivo'." },
        { sentence: "This book is awesome! It's ___ than the film.", keyword: "good + than (irregular)", options: ["better", "gooder", "more good", "the best"], correct: 0, base: "good", ruleTitle: "Irregular: good -> better", explanation: "El comparativo de 'good' es 'better' y su superlativo 'the best'." },
        { sentence: "Tom is 1.70 m and I am 1.70 m too. I'm ___ tall ___ him.", keyword: "igualdad", options: ["as / as", "so / than", "more / than", "less / as"], correct: 0, base: "as", ruleTitle: "Igualdad: as ... as", explanation: "Para comparar cosas iguales usamos 'as + adjetivo + as'." }
      ]
    },
    {
      id: "quantifiers",
      title: "Quantifiers",
      shortDesc: "Some, any, much, many, a lot of, enough",
      icon: "🛒",
      notes: {
        summary: "Los cuantificadores indican cantidad y dependen de dos cosas: si el sustantivo es <strong>contable o incontable</strong>, y si la oración es <strong>afirmativa, negativa o interrogativa</strong>.",
        tables: [
          {
            title: "Guía rápida de cuantificadores",
            headers: ["Cuantificador", "Sustantivos", "Tipo de oración", "Ejemplo"],
            rows: [
              ["some", "Contables plural / Incontables", "Afirmativas (y ofertas)", "There is <b>some</b> juice."],
              ["any", "Contables plural / Incontables", "Negativas y preguntas", "There aren't <b>any</b> bears."],
              ["many / How many", "Contables en plural", "Negativas y preguntas", "How <b>many</b> cups are there?"],
              ["much / How much", "Incontables (money, water, time)", "Negativas y preguntas", "How <b>much</b> money do we need?"],
              ["a lot of", "Contables e incontables", "Sobre todo afirmativas", "We've got <b>a lot of</b> salad."],
              ["(not) enough", "Contables e incontables", "Delante del sustantivo", "There aren't <b>enough</b> chairs."]
            ]
          }
        ],
        examAlerts: [
          "Money, time, information, homework y bread son INCONTABLES en inglés: siempre van en singular y con «How much».",
          "Posición de enough: DELANTE de sustantivos («enough chairs»), pero DETRÁS de adjetivos («tall enough»)."
        ]
      },
      questions: [
        { sentence: "There aren't ___ polar bears in Antarctica.", keyword: "negativa (aren't)", options: ["any", "some", "much", "a"], correct: 0, base: "any", ruleTitle: "Any en negativas", explanation: "En negativas y preguntas usamos 'any'; 'some' va en afirmativas." },
        { sentence: "How ___ money do we need for the trip?", keyword: "money (incontable)", options: ["much", "many", "a lot", "some"], correct: 0, base: "much", ruleTitle: "How much + incontables", explanation: "'Money' y 'time' son incontables, por eso van con 'How much'." },
        { sentence: "How ___ paper cups are there on the table?", keyword: "paper cups (contable)", options: ["many", "much", "any", "enough"], correct: 0, base: "many", ruleTitle: "How many + contables", explanation: "'Paper cups' es contable en plural -> 'How many'." },
        { sentence: "We've got ___ salad and cola for everyone.", keyword: "afirmativa (gran cantidad)", options: ["a lot of", "many", "much", "any"], correct: 0, base: "a lot of", ruleTitle: "A lot of en afirmativas", explanation: "'A lot of' sirve para contables e incontables en afirmativa." },
        { sentence: "There are 15 students and 10 chairs. There aren't ___ chairs!", keyword: "cantidad insuficiente", options: ["enough", "some", "much", "a lot"], correct: 0, base: "enough", ruleTitle: "(Not) enough", explanation: "'Enough' va delante del sustantivo para indicar suficiencia." }
      ]
    },
    {
      id: "modal-verbs",
      title: "Modal Verbs",
      shortDesc: "Must, mustn't, should, don't have to, could",
      icon: "🚦",
      notes: {
        summary: "Los verbos modales expresan obligación, prohibición, consejo o habilidad. Son invariables (no llevan -s en he/she/it) y van siempre seguidos de <strong>infinitivo SIN 'to'</strong> (salvo el semimodal <em>have to</em>).",
        tables: [
          {
            title: "Significado y contraste clave",
            headers: ["Modal", "Función", "Ejemplo"],
            rows: [
              ["must / have to", "Obligación (interna vs. norma externa)", "Students <b>have to</b> wear a uniform."],
              ["mustn't", "Prohibición estricta (¡NO puedes!)", "You <b>mustn't</b> use your mobile in the exam."],
              ["don't / doesn't have to", "Ausencia de obligación (no hace falta)", "It's Saturday, we <b>don't have to</b> get up early."],
              ["should / shouldn't", "Consejo o recomendación", "You <b>should</b> go to the dentist."],
              ["can / could", "Habilidad en presente / pasado", "<b>Could</b> she play the guitar at age six?"]
            ]
          }
        ],
        examAlerts: [
          "¡Trampa clásica de examen! «Mustn't» (prohibido) NO significa lo mismo que «don't have to» (no es obligatorio).",
          "Jamás escribas «should to go», «musts» ni «Did you could?»."
        ]
      },
      questions: [
        { sentence: "You ___ use your mobile during the exam. It's forbidden!", keyword: "prohibición estricta", options: ["mustn't", "don't have to", "should", "must"], correct: 0, base: "mustn't", ruleTitle: "Mustn't (prohibición)", explanation: "'Mustn't' significa que algo está estrictamente prohibido." },
        { sentence: "Tomorrow is Saturday, so we ___ get up early.", keyword: "no es obligatorio", options: ["don't have to", "mustn't", "shouldn't", "must"], correct: 0, base: "don't have to", ruleTitle: "Don't have to", explanation: "'Don't have to' indica que algo NO es necesario ni obligatorio." },
        { sentence: "He has got a toothache. He ___ go to the dentist.", keyword: "consejo", options: ["should", "should to", "mustn't", "have to"], correct: 0, base: "should", ruleTitle: "Modales sin 'to'", explanation: "Tras 'should', 'must', 'can' o 'could' el verbo va sin 'to'." },
        { sentence: "___ she play the guitar when she was six?", keyword: "pasado + habilidad", options: ["Could", "Can", "Did can", "Must"], correct: 0, base: "Could", ruleTitle: "Could en pasado", explanation: "'Could' expresa habilidad en el pasado y no usa 'did'." },
        { sentence: "At school, students ___ wear a uniform every day.", keyword: "norma externa", options: ["have to", "mustn't", "shouldn't", "can't"], correct: 0, base: "have to", ruleTitle: "Have to: obligación externa", explanation: "'Have to' expresa una obligación impuesta por normas externas." }
      ]
    },
    {
      id: "first-conditional",
      title: "First Conditional",
      shortDesc: "If + Present Simple, will / won't + verbo base",
      icon: "🔀",
      notes: {
        summary: "El <strong>First Conditional</strong> expresa situaciones futuras reales o muy probables: si ocurre una condición en <em>Present Simple</em>, sucederá un resultado con <em>will / won't</em>.",
        tables: [
          {
            title: "Fórmula del Primer Condicional",
            headers: ["Cláusula de Condición", "Cláusula de Resultado", "Ejemplo completo"],
            rows: [
              ["If + Present Simple", "will / won't + V base", "<b>If</b> you <b>study</b> hard, you <b>will pass</b> the exam."],
              ["Resultado primero (sin coma)", "if + Present Simple", "We<b>'ll stay</b> at home <b>if</b> it <b>rains</b>."],
              ["Unless (= If ... not)", "Verbo en afirmativa tras unless", "We'll have a picnic <b>unless</b> it <b>rains</b>."]
            ]
          }
        ],
        examAlerts: [
          "¡Regla de oro! NUNCA pongas «will» ni «won't» en la parte del «If»: «If she doesn't hurry» (NO «If she won't hurry»).",
          "Si la frase empieza con If, lleva coma en medio. Si el If va en el centro, NO lleva coma."
        ]
      },
      questions: [
        { sentence: "If you study hard, you ___ the English exam.", keyword: "resultado futuro", options: ["will pass", "pass", "passed", "would pass"], correct: 0, base: "pass", ruleTitle: "Estructura First Conditional", explanation: "Condición en Present Simple ('If you study') + resultado con 'will + infinitivo'." },
        { sentence: "If she ___ hurry, she will miss the train.", keyword: "If + negativa", options: ["doesn't", "won't", "didn't", "isn't"], correct: 0, base: "not", ruleTitle: "Nunca 'will' tras 'If'", explanation: "Después de 'If' usamos Present Simple ('doesn't hurry'), nunca 'won't'." },
        { sentence: "We'll have a picnic ___ it rains tomorrow.", keyword: "a menos que / si no", options: ["unless", "if", "when", "while"], correct: 0, base: "unless", ruleTitle: "Unless = If ... not", explanation: "'Unless it rains' equivale a 'If it doesn't rain'." },
        { sentence: "What ___ if global warming continues?", keyword: "pregunta resultado", options: ["will happen", "happens", "is happening", "would happen"], correct: 0, base: "happen", ruleTitle: "Pregunta en 1er Condicional", explanation: "El resultado interrogativo lleva 'will + verbo base': What will happen...?" },
        { sentence: "If you mix vinegar and baking soda, there ___ a reaction.", keyword: "there + be futuro", options: ["will be", "is going", "are", "was"], correct: 0, base: "be", ruleTitle: "There will be", explanation: "Tras condición en Present Simple ('mix'), el resultado va con 'will be'." }
      ]
    }
  ],

  engineBanks: {
    mode: "en-2eso",
    subjects: [
      { text: "I", is3s: false, bePres: "am", bePast: "was", have: "have", negDo: "don't", doAux: "do" },
      { text: "You", is3s: false, bePres: "are", bePast: "were", have: "have", negDo: "don't", doAux: "do" },
      { text: "Tom", is3s: true, bePres: "is", bePast: "was", have: "has", negDo: "doesn't", doAux: "does" },
      { text: "Sarah", is3s: true, bePres: "is", bePast: "was", have: "has", negDo: "doesn't", doAux: "does" },
      { text: "My brother", is3s: true, bePres: "is", bePast: "was", have: "has", negDo: "doesn't", doAux: "does" },
      { text: "Our teacher", is3s: true, bePres: "is", bePast: "was", have: "has", negDo: "doesn't", doAux: "does" },
      { text: "We", is3s: false, bePres: "are", bePast: "were", have: "have", negDo: "don't", doAux: "do" },
      { text: "My friends", is3s: false, bePres: "are", bePast: "were", have: "have", negDo: "don't", doAux: "do" },
      { text: "The students", is3s: false, bePres: "are", bePast: "were", have: "have", negDo: "don't", doAux: "do" }
    ],
    verbs: [
      { base: "watch", third: "watches", ing: "watching", past: "watched", part: "watched", obj: "a horror film" },
      { base: "play", third: "plays", ing: "playing", past: "played", part: "played", obj: "basketball in the park" },
      { base: "study", third: "studies", ing: "studying", past: "studied", part: "studied", obj: "English at home" },
      { base: "clean", third: "cleans", ing: "cleaning", past: "cleaned", part: "cleaned", obj: "the bathroom" },
      { base: "make", third: "makes", ing: "making", past: "made", part: "made", obj: "dinner for the family" },
      { base: "write", third: "writes", ing: "writing", past: "wrote", part: "written", obj: "an email to London" },
      { base: "read", third: "reads", ing: "reading", past: "read", part: "read", obj: "a comic novel" },
      { base: "ride", third: "rides", ing: "riding", past: "rode", part: "ridden", obj: "a bike to school" },
      { base: "eat", third: "eats", ing: "eating", past: "ate", part: "eaten", obj: "a healthy meal" },
      { base: "visit", third: "visits", ing: "visiting", past: "visited", part: "visited", obj: "the Science museum" },
      { base: "wash", third: "washes", ing: "washing", past: "washed", part: "washed", obj: "the car" },
      { base: "swim", third: "swims", ing: "swimming", past: "swam", part: "swum", obj: "in the swimming pool" },
      { base: "run", third: "runs", ing: "running", past: "ran", part: "run", obj: "around the park" },
      { base: "fly", third: "flies", ing: "flying", past: "flew", part: "flown", obj: "to Dublin" },
      { base: "take", third: "takes", ing: "taking", past: "took", part: "taken", obj: "photos of nature" },
      { base: "do", third: "does", ing: "doing", past: "did", part: "done", obj: "the washing up" },
      { base: "buy", third: "buys", ing: "buying", past: "bought", part: "bought", obj: "souvenirs at the shop" },
      { base: "climb", third: "climbs", ing: "climbing", past: "climbed", part: "climbed", obj: "up the hill" },
      { base: "cook", third: "cooks", ing: "cooking", past: "cooked", part: "cooked", obj: "pasta for lunch" },
      { base: "drive", third: "drives", ing: "driving", past: "drove", part: "driven", obj: "to the coast" }
    ],
    psMarkers: ["usually", "always", "often", "every weekend"],
    pcMarkers: ["right now", "at the moment", "today"],
    pastMarkers: ["yesterday", "last week", "two days ago", "last Saturday"],
    interruptions: [
      "when the phone rang",
      "when it started to rain",
      "when a bee flew into the room",
      "when the teacher arrived",
      "when the lights went out"
    ],
    compSupAdj: [
      { base: "tall", comp: "taller", sup: "the tallest", note: "Adjetivo corto (1 sílaba): añade -er / the -est." },
      { base: "fast", comp: "faster", sup: "the fastest", note: "Adjetivo corto: añade -er / the -est." },
      { base: "happy", comp: "happier", sup: "the happiest", note: "Acabado en consonante + y: cambia -y por -ier / -iest." },
      { base: "easy", comp: "easier", sup: "the easiest", note: "Acabado en consonante + y: cambia -y por -ier / -iest." },
      { base: "heavy", comp: "heavier", sup: "the heaviest", note: "Acabado en consonante + y: cambia -y por -ier / -iest." },
      { base: "big", comp: "bigger", sup: "the biggest", note: "Consonante-vocal-consonante: duplica la 'g': bigger / biggest." },
      { base: "hot", comp: "hotter", sup: "the hottest", note: "Consonante-vocal-consonante: duplica la 't': hotter / hottest." },
      { base: "exciting", comp: "more exciting", sup: "the most exciting", note: "Adjetivo largo: more + adj / the most + adj." },
      { base: "interesting", comp: "more interesting", sup: "the most interesting", note: "Adjetivo largo: more + adj / the most + adj." },
      { base: "expensive", comp: "more expensive", sup: "the most expensive", note: "Adjetivo largo: more + adj / the most + adj." },
      { base: "good", comp: "better", sup: "the best", note: "Irregular: good -> better -> the best." },
      { base: "bad", comp: "worse", sup: "the worst", note: "Irregular: bad -> worse -> the worst." }
    ],
    adverbsList: [
      { adj: "angry", adv: "angrily", sentence: "He shouted ___ because someone took his seat.", rule: "Adjetivos acabados en -y cambian a -ily: angrily." },
      { adj: "easy", adv: "easily", sentence: "Don't worry, you will pass the test ___.", rule: "Easy acaba en -y -> easily." },
      { adj: "happy", adv: "happily", sentence: "The children played ___ in the garden.", rule: "Happy acaba en -y -> happily." },
      { adj: "hungry", adv: "hungrily", sentence: "The dog ate its dinner ___.", rule: "Hungry acaba en -y -> hungrily." },
      { adj: "loud", adv: "loudly", sentence: "The fans cheered ___ at the stadium.", rule: "Se añade -ly al adjetivo: loudly." },
      { adj: "quick", adv: "quickly", sentence: "She finished her homework ___ and went out.", rule: "Se añade -ly al adjetivo: quickly." },
      { adj: "slow", adv: "slowly", sentence: "It is foggy today, so drive ___.", rule: "Se añade -ly al adjetivo: slowly." },
      { adj: "good", adv: "well", sentence: "My sister can play the guitar very ___.", rule: "¡Irregular! El adverbio de 'good' es 'well'." },
      { adj: "fast", adv: "fast", sentence: "Usain Bolt can run extremely ___.", rule: "¡Irregular! 'Fast' es igual como adjetivo y adverbio (nunca 'fastly')." },
      { adj: "hard", adv: "hard", sentence: "To get good marks, students must study ___.", rule: "¡Ojo! El adverbio de esfuerzo de 'hard' es 'hard' (no 'hardly')." }
    ],
    quantifierNouns: [
      { noun: "apples", countable: true },
      { noun: "paper cups", countable: true },
      { noun: "sausages", countable: true },
      { noun: "biscuits", countable: true },
      { noun: "horror films", countable: true },
      { noun: "books", countable: true },
      { noun: "water", countable: false },
      { noun: "money", countable: false },
      { noun: "time", countable: false },
      { noun: "lemonade", countable: false },
      { noun: "information", countable: false },
      { noun: "traffic", countable: false }
    ],
    modalScenarios: [
      { situation: "📚 Estás en una biblioteca silenciosa y hay un cartel de 'SILENCE'.", sentence: "You ___ speak loudly in the library.", options: ["mustn't", "don't have to", "should", "could"], correct: 0, rule: "Está estrictamente prohibido hablar alto -> mustn't." },
      { situation: "😴 Tu amigo está agotado porque se acostó a las 2 a.m.", sentence: "He ___ go to bed earlier tonight.", options: ["should", "mustn't", "has to", "couldn't"], correct: 0, rule: "Para dar un buen consejo usamos 'should'." },
      { situation: "🗓️ Mañana es domingo y no hay instituto.", sentence: "We ___ wake up at 7 a.m. tomorrow.", options: ["don't have to", "mustn't", "must", "shouldn't"], correct: 0, rule: "Cuando NO es obligatorio hacer algo usamos 'don't have to'." },
      { situation: "🦷 Tu hermano tiene un dolor de muelas terrible.", sentence: "He ___ eat so many sweets and biscuits.", options: ["shouldn't", "must", "doesn't have to", "could"], correct: 0, rule: "Para aconsejar que algo no conviene usamos 'shouldn't'." },
      { situation: "🏫 Es obligatorio llevar uniforme en este colegio.", sentence: "Students ___ wear a uniform every day.", options: ["have to", "mustn't", "shouldn't", "couldn't"], correct: 0, rule: "Para normas externas impuestas usamos 'have to'." },
      { situation: "👶 Hablas de cuando tenías solo cuatro años.", sentence: "When I was four, I ___ read very well yet.", options: ["couldn't", "can't", "mustn't", "don't have to"], correct: 0, rule: "Para falta de capacidad en el pasado usamos 'couldn't'." },
      { situation: "☀️ Hace muchísimo sol en la playa en agosto.", sentence: "You ___ put on sun cream to avoid sunburn.", options: ["should", "mustn't", "don't have to", "couldn't"], correct: 0, rule: "Es una recomendación saludable -> should." },
      { situation: "🚫 Hay una señal de 'NO PARKING' en la puerta del hospital.", sentence: "Drivers ___ park in front of the hospital.", options: ["mustn't", "don't have to", "should", "have to"], correct: 0, rule: "Prohibición por norma o señal -> mustn't." }
    ],
    halvesSets: {
      "first-conditional": [
        { left: "If you study hard,", right: "you will pass the English exam." },
        { left: "If it rains this afternoon,", right: "we'll watch a comedy at home." },
        { left: "Unless she leaves early,", right: "she will miss her flight." },
        { left: "If we recycle more rubbish,", right: "we'll help the environment." },
        { left: "If you don't wear sun cream,", right: "you will get terrible sunburn." },
        { left: "I'll call a mechanic", right: "if my car breaks down." },
        { left: "If they invite their friends,", right: "they'll have a great party." },
        { left: "You won't be healthy", right: "unless you eat vegetables." }
      ],
      "past-simple-continuous": [
        { left: "I was walking the dog", right: "when I saw my best friend." },
        { left: "While she was cooking dinner,", right: "her phone suddenly rang." },
        { left: "They were skiing down the hill", right: "when the blizzard started." },
        { left: "As Tom was cleaning the floor,", right: "his sister was washing the car." },
        { left: "We were watching a horror film", right: "when the lights went out." },
        { left: "While the students were writing,", right: "the teacher walked around the class." },
        { left: "He fell off his bike", right: "while he was cycling fast." },
        { left: "When the bus finally arrived,", right: "we were waiting at the bus stop." }
      ]
    },
    curatedMistakes: [
      { topicId: "present-simple-continuous", tokens: ["He", "don't", "like", "horror", "films."], badIndex: 1, fix: "doesn't", rule: "Con He/She/It negamos en Present Simple con 'doesn't', no 'don't'." },
      { topicId: "present-simple-continuous", tokens: ["Look!", "They", "play", "basketball", "right", "now."], badIndex: 2, fix: "are playing", rule: "'Look!' y 'right now' piden Present Continuous: are playing." },
      { topicId: "past-simple-continuous", tokens: ["We", "didn't", "went", "to", "the", "cinema", "yesterday."], badIndex: 2, fix: "go", rule: "Después de 'didn't' el verbo vuelve al infinitivo: didn't go." },
      { topicId: "past-simple-continuous", tokens: ["Were", "he", "sleeping", "when", "you", "arrived?"], badIndex: 0, fix: "Was", rule: "Con 'he/she/it' usamos 'Was' en Past Continuous, no 'Were'." },
      { topicId: "future-will-going-to", tokens: ["She", "will", "travels", "to", "Dublin", "tomorrow."], badIndex: 2, fix: "travel", rule: "Detrás de 'will' el verbo va en infinitivo sin '-s': will travel." },
      { topicId: "present-perfect", tokens: ["I", "have", "saw", "that", "documentary", "twice."], badIndex: 2, fix: "seen", rule: "El Present Perfect se forma con have/has + Past Participle (seen)." },
      { topicId: "present-perfect", tokens: ["Paula", "hasn't", "finished", "her", "homework", "already."], badIndex: 5, fix: "yet.", accepts: ["yet"], rule: "Al final de una frase negativa usamos 'yet', no 'already'." },
      { topicId: "comparatives-superlatives", tokens: ["This", "comedy", "is", "more", "funny", "than", "that", "one."], badIndex: 4, fix: "funnier", rule: "El comparativo de 'funny' es 'funnier than' (sin 'more')." },
      { topicId: "quantifiers", tokens: ["How", "many", "money", "do", "you", "need?"], badIndex: 1, fix: "much", rule: "'Money' es incontable -> How much money." },
      { topicId: "modal-verbs", tokens: ["You", "should", "to", "drink", "more", "water."], badIndex: 2, fix: "drink", rule: "Los modales ('should, must, can') van seguidos de infinitivo SIN 'to'." },
      { topicId: "first-conditional", tokens: ["If", "it", "will", "rain,", "we", "will", "stay", "at", "home."], badIndex: 2, fix: "rains,", accepts: ["rains"], rule: "En la parte del 'If' nunca va 'will': If it rains (Present Simple)." },
      { topicId: "modal-verbs", tokens: ["My", "sister", "can", "speaks", "English", "very", "well."], badIndex: 3, fix: "speak", rule: "Detrás de 'can' el verbo siempre va en forma base sin '-s'." }
    ],
    gapFillItems: [
      { topicId: "present-simple-continuous", sentence: "Tom usually ___ (tell) jokes at parties.", keyword: "usually -> rutina (3.ª persona)", base: "tell", answer: "tells", rule: "'Usually' indica rutina -> Present Simple. Con 'Tom' (he) añadimos -s: tells." },
      { topicId: "present-simple-continuous", sentence: "Look! My friends ___ (go) to a concert right now.", keyword: "Look! + right now", base: "go", answer: "are going", accepts: ["'re going"], rule: "'Look!' y 'right now' piden Present Continuous: are going." },
      { topicId: "past-simple-continuous", sentence: "We ___ (ski) down the mountain when a blizzard started.", keyword: "acción en progreso + when", base: "ski", answer: "were skiing", rule: "Acción larga en progreso en pasado antes de 'when' -> Past Continuous: were skiing." },
      { topicId: "past-simple-continuous", sentence: "My parents ___ (not go) to the cinema last Saturday.", keyword: "last Saturday (negativa)", base: "not go", answer: "didn't go", accepts: ["did not go"], rule: "En Past Simple negativo usamos 'didn't + infinitivo': didn't go." },
      { topicId: "future-will-going-to", sentence: "I think humans ___ (live) on Mars in 2100.", keyword: "I think (predicción)", base: "live", answer: "will live", accepts: ["'ll live"], rule: "Con 'I think' usamos 'will + verbo base': will live." },
      { topicId: "future-will-going-to", sentence: "Look at those black clouds! It ___ (rain) soon.", keyword: "evidencia visual presente", base: "rain", answer: "is going to rain", accepts: ["'s going to rain"], rule: "Con evidencia clara en el presente usamos 'be going to': is going to rain." },
      { topicId: "present-perfect", sentence: "Have you ___ (alguna vez) ridden a camel in the desert?", keyword: "experiencia en pregunta", base: "ever / never", answer: "ever", rule: "En preguntas sobre experiencias de vida en Present Perfect usamos 'ever'." },
      { topicId: "present-perfect", sentence: "Paula hasn't finished her Science project ___ (todavía).", keyword: "negativa al final", base: "already / yet", answer: "yet", rule: "'Yet' va al final de oraciones negativas e interrogativas en Present Perfect." },
      { topicId: "comparatives-superlatives", sentence: "An elephant is much ___ (heavy) than a turtle.", keyword: "comparativo (+ than)", base: "heavy", answer: "heavier", rule: "Acabado en consonante + y cambia a -ier en comparativo: heavier." },
      { topicId: "comparatives-superlatives", sentence: "What is ___ (high) mountain in Spain?", keyword: "superlativo (the ... -est)", base: "high", answer: "the highest", accepts: ["highest"], rule: "El superlativo de un adjetivo corto es 'the + adj + -est': the highest." },
      { topicId: "quantifiers", sentence: "How ___ (much / many) money do we need for the trip?", keyword: "money (incontable)", base: "much / many", answer: "much", rule: "'Money' es incontable en inglés -> How much." },
      { topicId: "modal-verbs", sentence: "You ___ (prohibido) use your mobile during the exam.", keyword: "prohibición estricta", base: "mustn't / don't have to", answer: "mustn't", accepts: ["must not"], rule: "Para expresar prohibición estricta usamos 'mustn't'." },
      { topicId: "first-conditional", sentence: "If you study hard, you ___ (pass) the English exam.", keyword: "First Conditional (resultado)", base: "pass", answer: "will pass", accepts: ["'ll pass"], rule: "En el First Conditional la cláusula principal lleva 'will + verbo base': will pass." },
      { topicId: "first-conditional", sentence: "If she ___ (not hurry), she will miss the train.", keyword: "If + Present Simple negativo", base: "not hurry", answer: "doesn't hurry", accepts: ["does not hurry"], rule: "En la cláusula con 'If' va Present Simple: doesn't hurry (nunca won't)." }
    ],
    oddOneOutItems: [
      { words: ["Comedy", "horror film", "documentary", "dentist"], intruder: "dentist", icon: "🎬", rule: "«Dentist» es una profesión; las demás son géneros cinematográficos." },
      { words: ["Always", "usually", "often", "right now"], intruder: "right now", icon: "⏳", rule: "«Right now» pide Present Continuous; los demás son adverbios de Present Simple." },
      { words: ["Must", "should", "could", "went"], intruder: "went", icon: "🚦", rule: "«Went» es el pasado de go; los demás son verbos modales." },
      { words: ["Water", "money", "homework", "biscuits"], intruder: "biscuits", icon: "🍪", rule: "«Biscuits» es contable plural; los demás son sustantivos incontables." },
      { words: ["Ever", "already", "yet", "yesterday"], intruder: "yesterday", icon: "🏆", rule: "«Yesterday» exige Past Simple (fecha cerrada); los demás son marcadores de Present Perfect." },
      { words: ["Taller", "faster", "heavier", "the tallest"], intruder: "the tallest", icon: "📏", rule: "«The tallest» está en grado superlativo; los demás son comparativos." },
      { words: ["Blizzard", "heatwave", "drought", "suitcase"], intruder: "suitcase", icon: "🌋", rule: "«Suitcase» es un objeto de viaje (maleta); los demás son fenómenos climáticos." },
      { words: ["Headache", "toothache", "sore throat", "ferry"], intruder: "ferry", icon: "🩺", rule: "«Ferry» es un medio de transporte; los demás son dolencias de salud." }
    ],
    trueFalseItems: [
      { sentence: "«If she will study hard, she will pass the exam.»", isCorrect: false, rule: "Falso: en el First Conditional NUNCA se pone 'will' en la cláusula del 'If' -> If she studies hard..." },
      { sentence: "«You mustn't use your mobile during the exam.»", isCorrect: true, rule: "Verdadero: 'mustn't' expresa prohibición estricta y va seguido de infinitivo sin 'to'." },
      { sentence: "«How many money do we need for the trip?»", isCorrect: false, rule: "Falso: 'money' es incontable en inglés, por lo que siempre lleva 'How much'." },
      { sentence: "«We were skiing down the mountain when a blizzard started.»", isCorrect: true, rule: "Verdadero: Past Continuous para la acción larga en progreso + 'when' + Past Simple." },
      { sentence: "«Paula hasn't finished her Science project already.»", isCorrect: false, rule: "Falso: al final de oraciones negativas en Present Perfect se usa 'yet', no 'already'." },
      { sentence: "«An elephant is much heavier than a turtle.»", isCorrect: true, rule: "Verdadero: 'heavy' acaba en consonante + y, por lo que su comparativo es 'heavier than'." }
    ],
    scrambleSentences: [
      { words: ["If", "you", "study", "hard,", "you", "will", "pass."], full: "If you study hard, you will pass.", rule: "First Conditional: If + Present Simple, will + infinitivo." },
      { words: ["Paula", "hasn't", "finished", "her", "project", "yet."], full: "Paula hasn't finished her project yet.", rule: "'Yet' se coloca al final en negativas de Present Perfect." },
      { words: ["Look", "at", "those", "clouds!", "It's", "going", "to", "rain."], full: "Look at those clouds! It's going to rain.", rule: "'Be going to' para predicciones basadas en evidencia visual." },
      { words: ["You", "mustn't", "speak", "loudly", "in", "the", "library."], full: "You mustn't speak loudly in the library.", rule: "'Mustn't' + verbo base expresa prohibición." }
    ]
  },

  vocabularyCategories: [
    {
      id: "u1-types-of-film",
      title: "Types of Film",
      esTitle: "PDF U1 · Tipos de película",
      fromPdf: true,
      icon: "🎬",
      desc: "Géneros de cine de la Unidad 1 del PDF adjunto.",
      items: [
        { en: "action film", es: "Película de acción", icon: "💥" },
        { en: "animated film", es: "Película de animación", icon: "🎨" },
        { en: "comedy", es: "Comedia", icon: "😂" },
        { en: "documentary", es: "Documental", icon: "🎥" },
        { en: "drama", es: "Drama", icon: "🎭" },
        { en: "fantasy film", es: "Película de fantasía", icon: "🧙" },
        { en: "historical film", es: "Película histórica", icon: "🏰" },
        { en: "horror film", es: "Película de terror", icon: "👻" },
        { en: "musical", es: "Musical", icon: "🎶" },
        { en: "science-fiction film", es: "Película de ciencia ficción", icon: "🚀" }
      ]
    },
    {
      id: "u1-film-adjectives",
      title: "Film Adjectives",
      esTitle: "PDF U1 · Adjetivos de películas",
      fromPdf: true,
      icon: "🌟",
      desc: "Adjetivos para describir películas de la Unidad 1 del PDF.",
      items: [
        { en: "boring", es: "aburrido/a", icon: "🥱" },
        { en: "brilliant", es: "brillante", icon: "✨" },
        { en: "confusing", es: "confuso/a", icon: "😵" },
        { en: "enjoyable", es: "divertido/a", icon: "😊" },
        { en: "exciting", es: "emocionante", icon: "🤩" },
        { en: "funny", es: "gracioso/a", icon: "🤣" },
        { en: "romantic", es: "romántico/a", icon: "💘" },
        { en: "sad", es: "triste", icon: "😢" },
        { en: "scary", es: "aterrador/a (de miedo)", icon: "😱" },
        { en: "serious", es: "serio/a", icon: "🧐" },
        { en: "silly", es: "tonto/a", icon: "🤪" },
        { en: "terrible", es: "terrible", icon: "👎" }
      ]
    },
    {
      id: "u2-jobs-home",
      title: "Jobs Around the Home",
      esTitle: "PDF U2 · Tareas del hogar",
      fromPdf: true,
      icon: "🏠",
      desc: "Tareas domésticas de la Unidad 2 del PDF adjunto.",
      items: [
        { en: "clean the bathroom", es: "limpiar el cuarto de baño", icon: "🧼" },
        { en: "do the laundry", es: "lavar la ropa", icon: "🧺" },
        { en: "do the shopping", es: "hacer la compra", icon: "🛒" },
        { en: "do the washing up", es: "lavar los platos", icon: "🍽️" },
        { en: "lay the table", es: "poner la mesa", icon: "🍴" },
        { en: "load the dishwasher", es: "poner el lavavajillas", icon: "🫧" },
        { en: "make dinner", es: "hacer la cena", icon: "🍲" },
        { en: "make your bed", es: "hacer la cama", icon: "🛏️" },
        { en: "take out the recycling", es: "sacar el reciclaje", icon: "♻️" },
        { en: "tidy your room", es: "ordenar tu cuarto", icon: "🧹" },
        { en: "wash the car", es: "lavar el coche", icon: "🚗" },
        { en: "wash the floor", es: "fregar el suelo", icon: "🪣" }
      ]
    },
    {
      id: "u2-jobs",
      title: "Jobs & Professions",
      esTitle: "PDF U2 · Profesiones",
      fromPdf: true,
      icon: "👩‍⚕️",
      desc: "Oficios y profesiones de la Unidad 2 del PDF adjunto.",
      items: [
        { en: "dentist", es: "dentista", icon: "🦷" },
        { en: "designer", es: "diseñador/a", icon: "🎨" },
        { en: "engineer", es: "ingeniero/a", icon: "⚙️" },
        { en: "farmer", es: "granjero/a", icon: "🚜" },
        { en: "journalist", es: "periodista", icon: "📰" },
        { en: "lawyer", es: "abogado/a", icon: "⚖️" },
        { en: "mechanic", es: "mecánico/a", icon: "🔧" },
        { en: "nurse", es: "enfermero/a", icon: "🩺" },
        { en: "personal trainer", es: "entrenador/a personal", icon: "🏋️" },
        { en: "police officer", es: "policía", icon: "👮" },
        { en: "receptionist", es: "recepcionista", icon: "🛎️" },
        { en: "shop assistant", es: "dependiente/a", icon: "🛍️" }
      ]
    },
    {
      id: "u3-verbs-movement",
      title: "Verbs of Movement",
      esTitle: "PDF U3 · Verbos de movimiento",
      fromPdf: true,
      icon: "🏃",
      desc: "Verbos de acción física de la Unidad 3 del PDF.",
      items: [
        { en: "climb", es: "escalar / trepar", icon: "🧗" },
        { en: "crawl", es: "gatear", icon: "👶" },
        { en: "dive", es: "bucear / tirarse de cabeza", icon: "🤿" },
        { en: "fall", es: "caer", icon: "🍂" },
        { en: "jump", es: "saltar", icon: "🦘" },
        { en: "pull", es: "tirar de", icon: "🪢" },
        { en: "push", es: "empujar", icon: "👐" },
        { en: "run", es: "correr", icon: "🏃" },
        { en: "swim", es: "nadar", icon: "🏊" },
        { en: "walk", es: "caminar / andar", icon: "🚶" }
      ]
    },
    {
      id: "u3-prepositions-movement",
      title: "Prepositions of Movement",
      esTitle: "PDF U3 · Preposiciones de movimiento",
      fromPdf: true,
      icon: "🧭",
      desc: "Preposiciones direccionales de la Unidad 3 del PDF.",
      items: [
        { en: "across", es: "a través de / al otro lado de", icon: "🌉" },
        { en: "along", es: "a lo largo de", icon: "🛣️" },
        { en: "around", es: "alrededor de", icon: "🔄" },
        { en: "down", es: "hacia abajo", icon: "⬇️" },
        { en: "into", es: "hacia dentro de", icon: "📥" },
        { en: "off", es: "fuera de / bajando de", icon: "💨" },
        { en: "onto", es: "sobre / encima de", icon: "⬆️" },
        { en: "over", es: "por encima de", icon: "⤴️" },
        { en: "through", es: "a través de (interior)", icon: "🚇" },
        { en: "up", es: "hacia arriba", icon: "🔼" }
      ]
    },
    {
      id: "u3-adjectives-adverbs",
      title: "Adjectives & Adverbs",
      esTitle: "PDF U3 · Adjetivos y adverbios",
      fromPdf: true,
      icon: "⚡",
      desc: "Pares de adjetivos y adverbios de modo de la Unidad 3 del PDF.",
      items: [
        { en: "angry", es: "enfadado/a (adj.)", icon: "😠" },
        { en: "angrily", es: "con enfado (adv.)", icon: "💢" },
        { en: "easy", es: "fácil (adj.)", icon: "👌" },
        { en: "easily", es: "fácilmente (adv.)", icon: "🪄" },
        { en: "fast", es: "rápido/a (adj. y adv.)", icon: "🐆" },
        { en: "good", es: "bueno/a (adj.)", icon: "👍" },
        { en: "well", es: "bien (adv.)", icon: "🌟" },
        { en: "happy", es: "feliz (adj.)", icon: "😄" },
        { en: "happily", es: "felizmente (adv.)", icon: "🎉" },
        { en: "hard", es: "difícil / duro", icon: "🪨" },
        { en: "hungry", es: "hambriento (adj.)", icon: "🍽️" },
        { en: "hungrily", es: "con hambre (adv.)", icon: "😋" },
        { en: "loud", es: "alto (adj.)", icon: "📢" },
        { en: "loudly", es: "en voz alta (adv.)", icon: "🔊" },
        { en: "quick", es: "rápido (adj.)", icon: "⏱️" },
        { en: "quickly", es: "rápidamente (adv.)", icon: "💨" },
        { en: "slow", es: "lento (adj.)", icon: "🐢" },
        { en: "slowly", es: "lentamente (adv.)", icon: "🐌" }
      ]
    },
    {
      id: "food-drink",
      title: "Food & Drink",
      esTitle: "Comida y bebida",
      icon: "🍔",
      desc: "Envases, ingredientes y alimentos cotidianos de 2º ESO.",
      items: [
        { en: "beef", es: "carne de ternera", icon: "🥩" },
        { en: "biscuit", es: "galleta", icon: "🍪" },
        { en: "carton of milk", es: "cartón de leche", icon: "🥛" },
        { en: "jar of jam", es: "tarro de mermelada", icon: "🍓" },
        { en: "tin of beans", es: "lata de alubias", icon: "🥫" },
        { en: "packet of crisps", es: "bolsa de patatas fritas", icon: "🍟" },
        { en: "healthy meal", es: "comida saludable", icon: "🥗" },
        { en: "slice of cake", es: "trozo de tarta", icon: "🍰" },
        { en: "apple juice", es: "zumo de manzana", icon: "🧃" },
        { en: "cup of tea", es: "taza de té", icon: "🍵" },
        { en: "hot soup", es: "sopa caliente", icon: "🍲" },
        { en: "sausages", es: "salchichas", icon: "🌭" }
      ]
    },
    {
      id: "travel-transport",
      title: "Travel & Transport",
      esTitle: "Viajes y transporte",
      icon: "✈️",
      desc: "Medios de transporte, aeropuerto y vacaciones.",
      items: [
        { en: "hot-air balloon", es: "globo aerostático", icon: "🎈" },
        { en: "the Underground", es: "el metro", icon: "🚇" },
        { en: "ferry", es: "transbordador (ferry)", icon: "⛴️" },
        { en: "tram", es: "tranvía", icon: "🚋" },
        { en: "suitcase", es: "maleta", icon: "🧳" },
        { en: "take off", es: "despegar (avión)", icon: "🛫" },
        { en: "land", es: "aterrizar", icon: "🛬" },
        { en: "miss a flight", es: "perder un vuelo", icon: "✈️" },
        { en: "hire a car", es: "alquilar un coche", icon: "🚗" },
        { en: "book a hostel", es: "reservar un albergue", icon: "🏨" },
        { en: "buy souvenirs", es: "comprar recuerdos", icon: "🛍️" },
        { en: "go abroad", es: "ir al extranjero", icon: "🌍" }
      ]
    },
    {
      id: "daily-routines",
      title: "Daily Routines",
      esTitle: "Rutinas diarias",
      icon: "⏰",
      desc: "Hábitos diarios y tiempo libre.",
      items: [
        { en: "get up early", es: "levantarse temprano", icon: "⏰" },
        { en: "have a lie-in", es: "remolonear en la cama", icon: "🛌" },
        { en: "do the ironing", es: "planchar la ropa", icon: "👕" },
        { en: "take the dog for a walk", es: "pasear al perro", icon: "🐕" },
        { en: "hang out with friends", es: "quedar con amigos", icon: "🧑‍🤝‍🧑" },
        { en: "surf the internet", es: "navegar por internet", icon: "💻" },
        { en: "go to the gym", es: "ir al gimnasio", icon: "🏋️" },
        { en: "study hard", es: "estudiar mucho", icon: "📚" },
        { en: "go to a concert", es: "ir a un concierto", icon: "🎤" },
        { en: "send text messages", es: "enviar mensajes", icon: "📱" }
      ]
    },
    {
      id: "health-body",
      title: "Health & Body",
      esTitle: "Salud y cuerpo",
      icon: "🩺",
      desc: "Dolencias y partes del cuerpo de 2º ESO.",
      items: [
        { en: "stomach ache", es: "dolor de estómago", icon: "🤢" },
        { en: "headache", es: "dolor de cabeza", icon: "🤕" },
        { en: "toothache", es: "dolor de muelas", icon: "🦷" },
        { en: "backache", es: "dolor de espalda", icon: "🦴" },
        { en: "sore throat", es: "dolor de garganta", icon: "🧣" },
        { en: "cough", es: "tos", icon: "😷" },
        { en: "sunburn", es: "quemadura solar", icon: "☀️" },
        { en: "bee sting", es: "picadura de abeja", icon: "🐝" },
        { en: "ankle", es: "tobillo", icon: "🦶" },
        { en: "shoulder", es: "hombro", icon: "💪" },
        { en: "brain", es: "cerebro", icon: "🧠" },
        { en: "muscle", es: "músculo", icon: "🏋️" }
      ]
    },
    {
      id: "weather-nature",
      title: "Weather & Nature",
      esTitle: "Clima y naturaleza",
      icon: "🌋",
      desc: "Fenómenos meteorológicos, desastres y paisajes.",
      items: [
        { en: "blizzard", es: "tormenta de nieve", icon: "❄️" },
        { en: "heatwave", es: "ola de calor", icon: "🔥" },
        { en: "foggy", es: "con niebla", icon: "🌫️" },
        { en: "thunder and lightning", es: "truenos y relámpagos", icon: "⚡" },
        { en: "drought", es: "sequía", icon: "🏜️" },
        { en: "flood", es: "inundación", icon: "🌊" },
        { en: "avalanche", es: "avalancha", icon: "🏔️" },
        { en: "waterfall", es: "cascada", icon: "💧" },
        { en: "coral reef", es: "arrecife de coral", icon: "🐠" },
        { en: "cliff", es: "acantilado", icon: "🪨" },
        { en: "wildfire", es: "incendio forestal", icon: "🌲" },
        { en: "hailstones", es: "granizo", icon: "🧊" }
      ]
    }
  ]
};
