/**
 * ============================================================================
 * CERODUDAS · 3.º ESO INGLÉS — MÓDULOS ESPECÍFICOS: PRESENTES, PASADOS Y FUTUROS
 * ============================================================================
 * Añade 3 temas dedicados (Presentes, Pasados y Futuros) a 3.º ESO Inglés
 * conservando intacto el Tema 1 de revisión general/mix de tiempos verbales.
 * Nivel A2+ / B1 inicial · LOMLOE Andalucía (Decreto 102/2023).
 * Compatible 100 % con file:// (sin fetch).
 */
(function () {
  "use strict";

  window.SUPERIOR_DATA = window.SUPERIOR_DATA || {};
  const mod = window.SUPERIOR_DATA["3-eso-ingles"];
  if (!mod) return;

  const extraNotes = [
    {
      id: "3eso-ing-presentes",
      title: "Presentes (Simple, Continuous y Present Perfect)",
      icon: "🟢",
      summary: "Contraste Present Simple vs. Present Continuous, Present Perfect Simple (ever, never, just, already, yet, for, since), stative verbs y marcadores clave.",
      sections: [
        {
          heading: "1. Present Simple vs. Present Continuous vs. Present Perfect Simple",
          table: {
            headers: ["Tiempo", "Estructura (+ / − / ?)", "Uso principal", "Marcadores temporales"],
            rows: [
              ["Present Simple", "V (-s/-es 3.ª sg.) | don't/doesn't + inf. | Do/Does + suj + inf.?", "Rutinas, hábitos, hechos generales y horarios fijos.", "always, usually, often, sometimes, never, every day, once a week"],
              ["Present Continuous", "am/is/are + V-ing | am not/isn't/aren't + V-ing | Am/Is/Are...?", "Acciones ocurriendo ahora mismo o situaciones temporales.", "now, right now, at the moment, today, this week, Look!, Listen!"],
              ["Present Perfect Simple", "have/has + participio (3.ª col./-ed) | haven't/hasn't + part.", "Experiencias sin fecha concreta, pasado con efecto presente o acción que continúa.", "ever, never, just, already (+), yet (−/?), for (duración), since (inicio)"]
            ]
          },
          callout: "Stative Verbs (verbos de estado): like, love, hate, want, need, know, understand, believe, remember, own NO suelen ir en forma continua (-ing): I know the answer (nunca I am knowing)."
        },
        {
          heading: "2. Claves de Present Perfect: already / yet / just y for / since",
          bullets: [
            "just (acabar de) y already (ya) van entre have/has y el participio en afirmativa: She has just arrived. / We have already finished.",
            "yet va siempre al final de la oración en negativa (todavía no) e interrogativa (ya): Have you done your homework yet? / I haven't seen it yet.",
            "for + período de tiempo (for two hours, for three years); since + punto exacto de inicio (since 2021, since Monday, since I was ten)."
          ]
        }
      ],
      alerts: [
        "En 3.ª persona singular de Present Simple, en negativa y pregunta la -s desaparece porque ya la lleva doesn't / Does (He doesn't play, nunca He doesn't plays).",
        "Nunca uses Present Perfect con fechas pasadas cerradas como yesterday o last week; para eso se usa Past Simple."
      ],
      questions: [
        { sentence: "My brother usually ___ to school by bike, even when it is cold.", keyword: "usually (rutina habitual → Present Simple 3.ª sg.)", base: "go", options: ["goes", "is going", "has gone", "go"], correct: 0, ruleTitle: "Present Simple en 3.ª persona", explanation: "«Usually» expresa rutina habitual. Con «my brother» (he) añadimos -es: goes." },
        { sentence: "Be quiet, please! The baby ___ in the next room right now.", keyword: "right now (acción en progreso ahora mismo)", base: "sleep", options: ["is sleeping", "sleeps", "has slept", "sleeping"], correct: 0, ruleTitle: "Present Continuous ahora mismo", explanation: "«Right now» y «Be quiet!» indican una acción en desarrollo en este instante: is sleeping." },
        { sentence: "I ___ the rules of this board game, so we can start playing.", keyword: "stative verb (verbo de conocimiento/estado)", base: "understand", options: ["understand", "am understanding", "understands", "have understanding"], correct: 0, ruleTitle: "Stative Verbs sin -ing", explanation: "«Understand» es un verbo de estado y no se conjuga en continuo: I understand." },
        { sentence: "She ___ never ___ Japanese food, but she wants to try sushi.", keyword: "never (experiencia vital sin fecha concreta)", base: "try", options: ["has ... tried", "is ... trying", "does ... try", "have ... tried"], correct: 0, accepts: ["has tried"], ruleTitle: "Present Perfect con never", explanation: "Para experiencias vitales con «never» usamos Present Perfect Simple: has never tried." },
        { sentence: "We have lived in this neighbourhood ___ 2019.", keyword: "2019 es un punto exacto de inicio", base: "since / for", options: ["since", "for", "yet", "already"], correct: 0, ruleTitle: "Since vs. For", explanation: "Con una fecha o momento de inicio exacto (2019) usamos «since»; «for» se usa con duraciones." },
        { sentence: "Have you finished your English project ___?", keyword: "interrogativa al final de frase (¿ya?)", base: "yet / already / just", options: ["yet", "already", "just", "since"], correct: 0, ruleTitle: "Yet en preguntas", explanation: "En preguntas de Present Perfect, «yet» va al final de la oración." },
        { sentence: "Look! That dog ___ after the postman across the street.", keyword: "Look! (acción ocurriendo delante de nosotros)", base: "run", options: ["is running", "runs", "has run", "are running"], correct: 0, ruleTitle: "Present Continuous con Look!", explanation: "«Look!» pide Present Continuous. Además «run» dobla la consonante final: is running." },
        { sentence: "My cousin ___ meat because she is a vegetarian.", keyword: "hábito permanente en negativa (3.ª sg.)", base: "not eat", options: ["doesn't eat", "isn't eating", "don't eat", "doesn't eats"], correct: 0, accepts: ["does not eat"], ruleTitle: "Negativa de Present Simple", explanation: "Un hábito permanente pide Present Simple negativo con «doesn't» + infinitivo sin -s." },
        { sentence: "We ___ already ___ our tickets for the school trip.", keyword: "already en afirmativa (acción ya completada)", base: "buy", options: ["have ... bought", "are ... buying", "has ... bought", "do ... buy"], correct: 0, accepts: ["have bought"], ruleTitle: "Present Perfect con already", explanation: "Con «we» y «already» usamos have + participio irregular de buy (bought)." },
        { sentence: "This week I ___ with my grandparents while my parents paint our house.", keyword: "this week (situación temporal)", base: "stay", options: ["am staying", "stay", "have stayed", "stays"], correct: 0, ruleTitle: "Present Continuous para situaciones temporales", explanation: "«This week» describe una situación temporal (no una rutina fija), por lo que pide Present Continuous: am staying." },
        { sentence: "How long ___ you ___ your best friend?", keyword: "How long + verbo de estado know", base: "know", options: ["have ... known", "are ... knowing", "do ... know", "has ... known"], correct: 0, accepts: ["have known"], ruleTitle: "Present Perfect con How long", explanation: "Para preguntar cuánto tiempo lleva vigente un estado desde el pasado hasta hoy usamos Present Perfect: have you known." },
        { sentence: "Water ___ at 100 degrees Celsius.", keyword: "verdad científica universal", base: "boil", options: ["boils", "is boiling", "has boiled", "boil"], correct: 0, ruleTitle: "Present Simple en hechos científicos", explanation: "Las leyes científicas y verdades universales se expresan siempre en Present Simple: boils." }
      ],
      timeExpressions: [
        { sentence: "We have lived in Granada ___ 2018.", correct: "since", distractors: ["for", "yet", "right now"], rule: "Con un año de inicio exacto (2018) en Present Perfect usamos «since»." },
        { sentence: "She hasn't finished her presentation ___.", correct: "yet", distractors: ["already", "just", "since"], rule: "En negativas de Present Perfect al final de la frase usamos «yet»." },
        { sentence: "Look! The students are preparing the lab ___.", correct: "right now", distractors: ["every day", "usually", "since 2020"], rule: "Present Continuous encaja con marcadores del instante actual como «right now»." },
        { sentence: "Tom ___ walks to school because he lives nearby.", correct: "usually", distractors: ["at the moment", "yet", "since"], rule: "Los adverbios de frecuencia como «usually» acompañan al Present Simple." },
        { sentence: "I have known my best friend ___ six years.", correct: "for", distractors: ["since", "yet", "now"], rule: "Con una duración total («six years») usamos «for»." },
        { sentence: "We have ___ arrived at the station; the train is still here.", correct: "just", distractors: ["yet", "always", "every week"], rule: "«Just» (acabar de) va entre have/has y el participio en afirmativa." }
      ]
    },
    {
      id: "3eso-ing-pasados",
      title: "Pasados (Past Simple, Continuous y Used to)",
      icon: "⏪",
      summary: "Contraste Past Simple vs. Past Continuous (when / while), Present Perfect vs. Past Simple y hábitos pasados con used to.",
      sections: [
        {
          heading: "1. Past Simple vs. Past Continuous vs. Used to",
          table: {
            headers: ["Estructura", "Forma (+ / − / ?)", "Uso principal", "Marcadores clave"],
            rows: [
              ["Past Simple", "V-ed / 2.ª col. | didn't + inf. | Did + suj + inf.?", "Acciones terminadas en un momento concreto del pasado o sucesión de hechos.", "yesterday, last night/week, in 2020, two days ago, when"],
              ["Past Continuous", "was/were + V-ing | wasn't/weren't + V-ing", "Acción larga en progreso en un instante pasado o interrumpida por otra.", "at 8 pm yesterday, all afternoon, while, as"],
              ["Used to + inf.", "used to + inf. | didn't use to + inf. | Did... use to?", "Hábitos o estados repetidos en el pasado que ya no ocurren hoy.", "when I was a child, years ago, in the past"]
            ]
          },
          callout: "Regla de oro When / While: While / As + Past Continuous (acción larga de fondo) | When + Past Simple (acción corta que interrumpe): While I was walking home, it started to rain."
        },
        {
          heading: "2. Contraste clave: Past Simple vs. Present Perfect",
          bullets: [
            "Past Simple: tiempo acabado y especificado (I visited Rome last summer).",
            "Present Perfect: tiempo no especificado o aún abierto (I have visited Rome twice / I have read three chapters today).",
            "En negativa e interrogativa de used to desaparece la -d final: Did you use to play tennis? / I didn't use to like olives."
          ]
        }
      ],
      alerts: [
        "Con didn't y Did el verbo principal vuelve SIEMPRE a infinitivo (She didn't go, nunca She didn't went).",
        "No olvides quitar la -d en didn't use to / Did you use to...?"
      ],
      questions: [
        { sentence: "While we ___ dinner, the lights suddenly went out.", keyword: "While + acción larga interrumpida por Past Simple", base: "have", options: ["were having", "had", "was having", "have had"], correct: 0, ruleTitle: "Past Continuous con While", explanation: "«While» introduce la acción en progreso (Past Continuous). Con «we»: were having." },
        { sentence: "Yesterday evening, my sister ___ her keys in the park.", keyword: "Yesterday evening (tiempo pasado acabado)", base: "lose", options: ["lost", "was losing", "has lost", "losed"], correct: 0, ruleTitle: "Past Simple con verbo irregular", explanation: "«Yesterday evening» exige Past Simple. El pasado irregular de lose es lost." },
        { sentence: "I was reading a comic when my phone ___.", keyword: "when + acción corta que interrumpe", base: "ring", options: ["rang", "was ringing", "rung", "rings"], correct: 0, ruleTitle: "Past Simple interrumpiendo Past Continuous", explanation: "La interrupción puntual tras «when» va en Past Simple: rang (ring – rang – rung)." },
        { sentence: "Did you ___ to the museum last Saturday?", keyword: "interrogativa de Past Simple (Did + infinitivo)", base: "go", options: ["go", "went", "gone", "going"], correct: 0, ruleTitle: "Did + infinitivo", explanation: "Tras «Did» el verbo va siempre en infinitivo sin cambios: Did you go?" },
        { sentence: "When I was eight years old, I ___ cartoons every morning.", keyword: "hábito pasado que ya no ocurre (used to)", base: "used to / watch", options: ["used to watch", "use to watch", "was watching", "am used to watch"], correct: 0, ruleTitle: "Used to para hábitos pasados", explanation: "Para hábitos repetidos en la infancia usamos «used to + infinitivo»: used to watch." },
        { sentence: "At 9 o'clock last night, they ___ a football match on TV.", keyword: "hora concreta del pasado (At 9 o'clock last night)", base: "watch", options: ["were watching", "watched", "was watching", "have watched"], correct: 0, ruleTitle: "Past Continuous en una hora concreta", explanation: "Una acción en desarrollo a una hora exacta del pasado pide Past Continuous: were watching." },
        { sentence: "He ___ like broccoli when he was a child, but now he loves it.", keyword: "negativa de used to (sin -d)", base: "not use to", options: ["didn't use to", "didn't used to", "wasn't used to", "doesn't use to"], correct: 0, accepts: ["did not use to"], ruleTitle: "Negativa de used to", explanation: "En negativa con «didn't», «use» pierde la -d: didn't use to." },
        { sentence: "She ___ to London three years ago.", keyword: "three years ago (marcador de Past Simple)", base: "travel", options: ["travelled", "has travelled", "was travelling", "travels"], correct: 0, accepts: ["traveled"], ruleTitle: "Past Simple con ago", explanation: "«Ago» señala un momento pasado cerrado y exige Past Simple: travelled." },
        { sentence: "We ___ anything at the shopping centre because everything was too expensive.", keyword: "negativa de Past Simple (didn't + inf.)", base: "not buy", options: ["didn't buy", "didn't bought", "weren't buying", "haven't bought"], correct: 0, accepts: ["did not buy"], ruleTitle: "Negativa en Past Simple", explanation: "«Didn't» + infinitivo del verbo principal: didn't buy." },
        { sentence: "While Tom was cooking, his brother ___ the table.", keyword: "dos acciones largas simultáneas en el pasado", base: "set", options: ["was setting", "set", "were setting", "has set"], correct: 0, ruleTitle: "Acciones paralelas en Past Continuous", explanation: "Dos acciones simultáneas en progreso en el pasado van ambas en Past Continuous: was setting." },
        { sentence: "___ you ___ to live in Málaga before moving here?", keyword: "pregunta sobre estado pasado (Did ... use to)", base: "use to", options: ["Did ... use", "Did ... used", "Were ... using", "Have ... used"], correct: 0, accepts: ["Did use"], ruleTitle: "Interrogativa con used to", explanation: "La forma interrogativa es Did + sujeto + use to + infinitivo." },
        { sentence: "I ___ my ankle while I was playing basketball yesterday.", keyword: "acción puntual que ocurre durante otra larga", base: "twist", options: ["twisted", "was twisting", "have twisted", "twist"], correct: 0, ruleTitle: "Past Simple + While + Past Continuous", explanation: "La acción breve (torcerse el tobillo) va en Past Simple: twisted." }
      ],
      timeExpressions: [
        { sentence: "My parents visited Lisbon two years ___.", correct: "ago", distractors: ["yet", "since", "right now"], rule: "«Ago» se coloca al final con Past Simple para indicar cuánto tiempo hace." },
        { sentence: "___ I was studying, my brother turned on the music.", correct: "While", distractors: ["Ago", "Since", "Yet"], rule: "«While» introduce la acción larga en Past Continuous." },
        { sentence: "At 9 pm ___, we were watching a documentary.", correct: "yesterday", distractors: ["tomorrow", "next week", "usually"], rule: "«At 9 pm yesterday» sitúa una acción en progreso en un momento concreto del pasado." },
        { sentence: "She called me ___ I was getting on the bus.", correct: "while", distractors: ["ago", "already", "next month"], rule: "«While» + Past Continuous marca el telón de fondo de la interrupción." },
        { sentence: "We didn't go to the beach ___ because it rained.", correct: "last weekend", distractors: ["next weekend", "right now", "tomorrow"], rule: "«Last weekend» es marcador típico de Past Simple." },
        { sentence: "I was walking home ___ I saw my English teacher.", correct: "when", distractors: ["ago", "yet", "since"], rule: "«When» suele introducir la acción breve en Past Simple que interrumpe." }
      ]
    },
    {
      id: "3eso-ing-futuros",
      title: "Futuros (Will, Be going to y Presentes de futuro)",
      icon: "🚀",
      summary: "Elección precisa entre will, be going to, Present Continuous para citas confirmadas y Present Simple para horarios fijos.",
      sections: [
        {
          heading: "1. Las 4 formas de expresar el futuro en 3.º ESO",
          table: {
            headers: ["Forma de futuro", "Uso exacto", "Ejemplo contextualizado"],
            rows: [
              ["will / won't + inf.", "Decisiones espontáneas al hablar, promesas, ofrecimientos y predicciones basadas en opiniones (I think, probably, maybe).", "It's cold in here. I'll close the window. / I think Spain will win."],
              ["be going to + inf.", "Planes e intenciones decididos antes de hablar, y predicciones basadas en evidencias visibles actuales.", "I'm going to study Medicine. / Look at those dark clouds! It's going to rain."],
              ["Present Continuous", "Citas, viajes o planes ya confirmados con fecha/hora/lugar (arrangements).", "We are meeting Laura at 6 pm outside the cinema."],
              ["Present Simple", "Horarios oficiales fijos (trenes, vuelos, clases, cine, programas).", "The train to Seville leaves at 8:15 tomorrow morning."]
            ]
          },
          callout: "Truco rápido: ¿Lo acabas de decidir ahora? → will. ¿Ya lo tenías planeado o ves la prueba? → be going to. ¿Cita cerrada en agenda? → Present Continuous. ¿Horario oficial? → Present Simple."
        }
      ],
      alerts: [
        "Después de will / won't el verbo va SIEMPRE en infinitivo sin to (She will come, nunca She will to come).",
        "Con horarios de trenes, aviones o clases (The flight departs at 7 am) se usa Present Simple, aunque hablen de mañana."
      ],
      questions: [
        { sentence: "Look at those black clouds! It ___ very soon.", keyword: "evidencia visual presente (Look at those black clouds!)", base: "rain", options: ["is going to rain", "will rain", "rains", "is raining"], correct: 0, ruleTitle: "Be going to con evidencia", explanation: "Cuando hay una prueba visible en el presente (nubes negras), usamos be going to: is going to rain." },
        { sentence: "Those bags look really heavy. I ___ you carry them!", keyword: "ofrecimiento espontáneo en el momento de hablar", base: "help", options: ["will help", "am going to help", "help", "am helping"], correct: 0, accepts: ["'ll help"], ruleTitle: "Will para ofrecimientos espontáneos", explanation: "Los ofrecimientos y decisiones tomadas en el acto se expresan con will ('ll): will help." },
        { sentence: "The train to Córdoba ___ at 7:45 tomorrow morning.", keyword: "horario oficial de transporte (timetable)", base: "leave", options: ["leaves", "will leave", "is going to leave", "is leaving"], correct: 0, ruleTitle: "Present Simple para horarios", explanation: "Los horarios fijos de trenes, aviones o clases usan Present Simple: leaves." },
        { sentence: "I have already booked the table: we ___ dinner with Ana at 9 pm tonight.", keyword: "cita confirmada con reserva previa (arrangement)", base: "have", options: ["are having", "will have", "have", "going to have"], correct: 0, ruleTitle: "Present Continuous para citas cerradas", explanation: "Un plan ya concertado con fecha y hora (mesa reservada) usa Present Continuous: are having." },
        { sentence: "I think people ___ electric flying cars in 2060.", keyword: "I think (predicción basada en opinión personal)", base: "drive", options: ["will drive", "are driving", "drive", "are going to driving"], correct: 0, ruleTitle: "Will en predicciones con I think", explanation: "Tras «I think / probably / maybe» para predicciones lejanas usamos will: will drive." },
        { sentence: "This summer, my cousins ___ learn how to surf in Cádiz.", keyword: "intención o plan personal decidido de antemano", base: "be going to", options: ["are going to", "will to", "is going to", "go to"], correct: 0, ruleTitle: "Be going to para planes", explanation: "Con «my cousins» (they) para un plan veraniego usamos are going to." },
        { sentence: "I promise I ___ anyone your secret.", keyword: "promesa (I promise)", base: "not tell", options: ["won't tell", "am not telling", "don't tell", "not will tell"], correct: 0, accepts: ["will not tell"], ruleTitle: "Will / Won't para promesas", explanation: "Las promesas se expresan con will / won't: won't tell." },
        { sentence: "Watch out! That boy is riding too fast; he ___ off his bike!", keyword: "evidencia inminente (Watch out!)", base: "fall", options: ["is going to fall", "will fall", "falls", "is falling"], correct: 0, ruleTitle: "Predicción inminente con be going to", explanation: "Un peligro visible e inminente pide be going to: is going to fall." },
        { sentence: "What time ___ the concert ___ on Friday?", keyword: "horario oficial de un evento", base: "start", options: ["does ... start", "will ... starting", "is ... start", "do ... start"], correct: 0, accepts: ["does start"], ruleTitle: "Present Simple en horarios de eventos", explanation: "El horario programado de un concierto usa Present Simple: does the concert start." },
        { sentence: "We don't have any bread left. — Don't worry, I ___ to the bakery now.", keyword: "decisión espontánea al instante", base: "go", options: ["'ll go", "am going to go", "go", "am going"], correct: 0, accepts: ["will go"], ruleTitle: "Decisión espontánea con will", explanation: "Al decidirlo en ese preciso momento respondemos con will ('ll go)." },
        { sentence: "She ___ the dentist tomorrow at 10:30; she has an appointment.", keyword: "cita médica ya concertada", base: "see", options: ["is seeing", "will see", "sees", "going to see"], correct: 0, ruleTitle: "Present Continuous para citas", explanation: "Una cita confirmada (appointment) se expresa con Present Continuous: is seeing." },
        { sentence: "Do you think our team ___ the tournament next month?", keyword: "Do you think (predicción/opinión)", base: "win", options: ["will win", "is winning", "wins", "is going to winning"], correct: 0, ruleTitle: "Interrogativa con will", explanation: "Con «Do you think...?» para predecir un resultado usamos will + infinitivo: will win." }
      ],
      timeExpressions: [
        { sentence: "We are meeting our friends at the cinema ___ at 7 pm.", correct: "tonight", distractors: ["yesterday", "last night", "two days ago"], rule: "«Tonight» acompaña a Present Continuous con valor de plan futuro confirmado." },
        { sentence: "I think electric cars will be much cheaper ___.", correct: "in the future", distractors: ["last year", "yesterday", "two weeks ago"], rule: "«In the future» encaja con predicciones usando will." },
        { sentence: "My family is going to travel to Asturias ___.", correct: "next summer", distractors: ["last summer", "yesterday", "ago"], rule: "«Next summer» marca un plan futuro con be going to." },
        { sentence: "The coach to Sevilla leaves at 8:00 ___.", correct: "tomorrow morning", distractors: ["yesterday morning", "last Monday", "three days ago"], rule: "«Tomorrow morning» con horario oficial encaja con Present Simple de futuro." },
        { sentence: "Look at those dark clouds! It is going to rain ___.", correct: "soon", distractors: ["yesterday", "last week", "ago"], rule: "«Soon» expresa inminencia futura con be going to." },
        { sentence: "She will probably finish the robotics project ___.", correct: "next week", distractors: ["last week", "yesterday", "two months ago"], rule: "«Next week» + «probably» es marcador clásico de futuro con will." }
      ]
    }
  ];

  const extraBlocks = [
    {
      id: "3eso-ing-b-pres",
      title: "Bloque Extra A. Presentes (Simple, Continuous y Present Perfect)",
      instructions: "Complete the sentences choosing the right present tense (Present Simple, Present Continuous or Present Perfect Simple):",
      items: extraNotes[0].questions.slice(0, 10).map((q) => ({
        q: `${q.sentence} (${q.base})`,
        sol: q.options[0],
        check: (q.accepts && q.accepts[0]) || q.options[0],
        exp: q.explanation
      }))
    },
    {
      id: "3eso-ing-b-past",
      title: "Bloque Extra B. Pasados (Past Simple, Continuous y Used to)",
      instructions: "Complete the sentences with Past Simple, Past Continuous or used to:",
      items: extraNotes[1].questions.slice(0, 10).map((q) => ({
        q: `${q.sentence} (${q.base})`,
        sol: q.options[0],
        check: (q.accepts && q.accepts[0]) || q.options[0],
        exp: q.explanation
      }))
    },
    {
      id: "3eso-ing-b-fut",
      title: "Bloque Extra C. Futuros (Will, Be going to, Present Cont. y Simple)",
      instructions: "Choose or write the most accurate future form according to the context:",
      items: extraNotes[2].questions.slice(0, 10).map((q) => ({
        q: `${q.sentence} (${q.base})`,
        sol: q.options[0],
        check: (q.accepts && q.accepts[0]) || q.options[0],
        exp: q.explanation
      }))
    }
  ];

  // Insertamos los 3 temas específicos justo después del Tema 1 (revisión mixta), conservándolo intacto
  mod.notes.splice(1, 0, ...extraNotes);
  mod.examBlocks.push(...extraBlocks);
})();
