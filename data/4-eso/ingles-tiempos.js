/**
 * ============================================================================
 * CERODUDAS · 4.º ESO INGLÉS — MÓDULOS ESPECÍFICOS: PRESENTES, PASADOS Y FUTUROS
 * ============================================================================
 * Añade 3 temas dedicados (Presentes, Pasados y Futuros) a 4.º ESO Inglés
 * conservando intacto el Tema 1 de revisión general/mix de tiempos verbales.
 * Nivel B1 Consolidado · LOMLOE Andalucía (Decreto 102/2023).
 * Compatible 100 % con file:// (sin fetch).
 */
(function () {
  "use strict";

  window.SUPERIOR_DATA = window.SUPERIOR_DATA || {};
  const mod = window.SUPERIOR_DATA["4-eso-ingles"];
  if (!mod) return;

  const extraNotes = [
    {
      id: "4eso-ing-presentes",
      title: "Presentes (Simple, Continuous, Perfect y Perfect Continuous)",
      icon: "🟢",
      summary: "Consolidación de Present Simple/Continuous, stative verbs con cambio de significado y contraste Present Perfect Simple vs. Continuous.",
      sections: [
        {
          heading: "1. Cuadro de tiempos de presente en 4.º ESO (Nivel B1)",
          table: {
            headers: ["Tiempo", "Estructura", "Enfoque / Matiz clave", "Marcadores"],
            rows: [
              ["Present Simple", "V (-s/-es) | don't/doesn't", "Rutinas, hechos permanentes y estados.", "usually, rarely, every week, twice a month"],
              ["Present Continuous", "am/is/are + V-ing", "Acción en progreso, temporalidad o cambios graduales.", "currently, at present, these days, right now"],
              ["Present Perfect Simple", "have/has + participio", "Enfatiza el RESULTADO completado o la CANTIDAD (How many / How much).", "already, yet, just, ever, never, so far, recently"],
              ["Present Perfect Continuous", "have/has been + V-ing", "Enfatiza la DURACIÓN o actividad reciente con efecto visible (How long).", "all morning, for hours, since 8 am, lately"]
            ]
          },
          callout: "Stative verbs con doble valor: «I think it's great» (opinión = estado → Simple) vs. «I am thinking about moving» (acción mental = proceso → Continuous). Igual con have (poseer vs. tomar/disfrutar) y see (ver vs. quedar con alguien)."
        }
      ],
      alerts: [
        "Con How many / cantidad exacta usa Present Perfect Simple (She has written three emails); con duración/actividad usa Continuous (She has been writing emails all morning).",
        "Los verbos de estado puro (know, believe, own, belong) nunca van en Present Perfect Continuous: I have known him for 5 years (nunca have been knowing)."
      ],
      questions: [
        { sentence: "She is exhausted because she ___ for her exams all morning.", keyword: "all morning + efecto visible actual (duración)", base: "study", options: ["has been studying", "has studied", "is studying", "studies"], correct: 0, ruleTitle: "Present Perfect Continuous por duración", explanation: "«All morning» y el resultado físico visible (exhausted) piden Present Perfect Continuous: has been studying." },
        { sentence: "How many books ___ you ___ so far this year?", keyword: "How many + so far (cantidad/resultado)", base: "read", options: ["have ... read", "have ... been reading", "are ... reading", "do ... read"], correct: 0, accepts: ["have read"], ruleTitle: "Present Perfect Simple con How many", explanation: "Cuando preguntamos por una cantidad completada («How many») usamos Present Perfect Simple: have you read." },
        { sentence: "I ___ we should recycle more plastic at school.", keyword: "think con valor de opinión (stative verb)", base: "think", options: ["think", "am thinking", "have been thinking", "thinks"], correct: 0, ruleTitle: "Stative verb: think (opinión)", explanation: "Cuando «think» significa opinar es estativo y va en Present Simple: I think." },
        { sentence: "Don't disturb Alex; he ___ about which university degree to choose.", keyword: "think con valor de acción mental en progreso", base: "think", options: ["is thinking", "thinks", "has thought", "think"], correct: 0, ruleTitle: "Dynamic use: think (reflexionar)", explanation: "Cuando «think about» significa estar considerando/reflexionando sí admite continuo: is thinking." },
        { sentence: "We ___ each other since we started primary school.", keyword: "know (stative verb) + since", base: "know", options: ["have known", "have been knowing", "are knowing", "know"], correct: 0, ruleTitle: "Verbos estativos en Present Perfect Simple", explanation: "«Know» no admite forma continua; con «since» usamos Present Perfect Simple: have known." },
        { sentence: "Look at the wet streets! It ___ heavily for the last two hours.", keyword: "for the last two hours + efecto visible (calles mojadas)", base: "rain", options: ["has been raining", "rains", "is raining", "has rain"], correct: 0, ruleTitle: "Present Perfect Continuous con efecto visible", explanation: "Acción prolongada reciente con evidencia actual: has been raining." },
        { sentence: "Global temperatures ___ faster every decade.", keyword: "cambio o tendencia gradual en desarrollo", base: "rise", options: ["are rising", "rise", "have risen", "rises"], correct: 0, ruleTitle: "Present Continuous para tendencias", explanation: "Los procesos de cambio gradual en curso se expresan con Present Continuous: are rising." },
        { sentence: "I ___ my keys three times this month!", keyword: "cantidad exacta (three times) en periodo no acabado", base: "lose", options: ["have lost", "have been losing", "lose", "am losing"], correct: 0, ruleTitle: "Present Perfect Simple con repeticiones", explanation: "Con número exacto de veces («three times») se usa Present Perfect Simple: have lost." },
        { sentence: "They ___ a wonderful time on their school exchange in Dublin right now.", keyword: "have con valor dinámico (pasarlo bien)", base: "have", options: ["are having", "have", "has", "have had"], correct: 0, ruleTitle: "Dynamic use: have a good time", explanation: "«Have a wonderful time» no expresa posesión sino experiencia, por eso usa Present Continuous: are having." },
        { sentence: "How long ___ your dad ___ in that hospital?", keyword: "How long + verbo dinámico (work)", base: "work", options: ["has ... been working", "is ... working", "does ... work", "have ... been working"], correct: 0, accepts: ["has been working"], ruleTitle: "Present Perfect Continuous con How long", explanation: "Con «How long» y un verbo de acción (work) destacamos la duración continua: has your dad been working." },
        { sentence: "This smartphone ___ to Marta; don't take it.", keyword: "belong (verbo de estado de pertenencia)", base: "belong", options: ["belongs", "is belonging", "has been belonging", "belong"], correct: 0, ruleTitle: "Stative verb: belong", explanation: "«Belong» es siempre estativo y lleva Present Simple: belongs." },
        { sentence: "Someone ___ my sandwich! The plate is completely empty.", keyword: "acción completada con resultado final visible", base: "eat", options: ["has eaten", "has been eating", "eats", "is eating"], correct: 0, ruleTitle: "Resultado completo vs. en progreso", explanation: "Si el plato está totalmente vacío, la acción terminó por completo → Present Perfect Simple: has eaten." }
      ],
      timeExpressions: [
        { sentence: "She has been preparing for the marathon ___.", correct: "all morning", distractors: ["yesterday", "next month", "by 2030"], rule: "«All morning» destaca la duración continua en Present Perfect Continuous." },
        { sentence: "How many essays have you written ___ this term?", correct: "so far", distractors: ["yesterday", "tomorrow", "ago"], rule: "«So far» (hasta ahora) acompaña al Present Perfect Simple." },
        { sentence: "I have been feeling much more energetic ___.", correct: "lately", distractors: ["last year", "by Friday", "ago"], rule: "«Lately» es marcador típico de Present Perfect Continuous." },
        { sentence: "More students are using digital notebooks ___.", correct: "these days", distractors: ["last week", "two years ago", "by 2035"], rule: "«These days» expresa tendencias actuales en Present Continuous." }
      ]
    },
    {
      id: "4eso-ing-pasados",
      title: "Pasados (Past Simple, Continuous, Past Perfect y Hábitos)",
      icon: "⏪",
      summary: "Narración en pasado con Past Simple, Past Continuous, Past Perfect Simple («pasado del pasado») y contraste used to / would.",
      sections: [
        {
          heading: "1. Tiempos narrativos y Past Perfect Simple",
          table: {
            headers: ["Tiempo", "Estructura", "Función narrativa", "Marcadores clave"],
            rows: [
              ["Past Simple", "V-ed / 2.ª col. | didn't + inf.", "Acciones principales terminadas y secuencia cronológica.", "yesterday, ago, last month, when, then"],
              ["Past Continuous", "was/were + V-ing", "Escenario de fondo o acción en desarrollo interrumpida.", "while, as, at 10 pm last night"],
              ["Past Perfect Simple", "had + participio (3.ª col./-ed)", "«Pasado del pasado»: acción ocurrida ANTES de otra en Past Simple.", "by the time, before, after, already, never, just"],
              ["used to / would", "used to + inf. (estados y hábitos) | would + inf. (solo hábitos)", "Costumbres pasadas que ya no se mantienen.", "in those days, when we were younger"]
            ]
          },
          callout: "Clave de orden temporal: «By the time we arrived at the station (2.ª acción → Past Simple), the train had already left (1.ª acción → Past Perfect)»."
        }
      ],
      alerts: [
        "No uses Past Perfect si solo cuentas una serie de hechos en orden cronológico normal (I got up, had a shower and left).",
        "Recuerda: «would» sirve para hábitos pasados repetidos (We would play football every Sunday), pero NUNCA para estados (There used to be a park here, nunca There would be)."
      ],
      questions: [
        { sentence: "By the time we reached the cinema, the film ___ already ___.", keyword: "By the time + acción anterior a llegar (pasado del pasado)", base: "start", options: ["had ... started", "was ... starting", "has ... started", "did ... start"], correct: 0, accepts: ["had started"], ruleTitle: "Past Perfect con By the time", explanation: "La película empezó antes de que llegáramos → Past Perfect Simple: had already started." },
        { sentence: "She didn't want to see the movie because she ___ it twice before.", keyword: "before + acción previa a un verbo en pasado", base: "see", options: ["had seen", "saw", "was seeing", "has seen"], correct: 0, ruleTitle: "Past Perfect para causa anterior", explanation: "Haberla visto ocurrió antes de no querer verla → Past Perfect: had seen." },
        { sentence: "While the students ___ the experiment, the teacher took notes.", keyword: "While + acción en progreso en pasado", base: "do", options: ["were doing", "had done", "did", "was doing"], correct: 0, ruleTitle: "Past Continuous con While", explanation: "Con «While» y «the students» (they) usamos Past Continuous: were doing." },
        { sentence: "After they ___ all the museums, they had lunch near the river.", keyword: "After + primera acción completada antes de otra pasada", base: "visit", options: ["had visited", "were visiting", "have visited", "visit"], correct: 0, ruleTitle: "After + Past Perfect", explanation: "«After» introduce la acción que ocurrió primero: had visited." },
        { sentence: "There ___ a small bookshop on this corner, but now it is a café.", keyword: "estado pasado (verbo be → solo used to)", base: "be", options: ["used to be", "would be", "was being", "had been"], correct: 0, ruleTitle: "Used to para estados pasados", explanation: "Con el verbo de estado «be» solo se admite «used to be» (nunca «would be»)." },
        { sentence: "When I opened the fridge, I realised someone ___ all the cake.", keyword: "realised (Past Simple) + acción ocurrida antes", base: "eat", options: ["had eaten", "ate", "was eating", "has eaten"], correct: 0, ruleTitle: "Past Perfect tras realised", explanation: "El pastel desapareció antes de abrir la nevera → Past Perfect: had eaten." },
        { sentence: "I ___ never ___ snow until I went to Sierra Nevada last winter.", keyword: "never ... until + Past Simple", base: "see", options: ["had ... seen", "have ... seen", "was ... seeing", "did ... see"], correct: 0, accepts: ["had seen"], ruleTitle: "Past Perfect con never... until", explanation: "Experiencia inexistente hasta un punto pasado concreto → had never seen." },
        { sentence: "What ___ you ___ when the earthquake happened?", keyword: "acción en progreso interrumpida por happened", base: "do", options: ["were ... doing", "had ... done", "did ... do", "was ... doing"], correct: 0, accepts: ["were doing"], ruleTitle: "Pregunta en Past Continuous", explanation: "Pregunta por la acción en curso en el instante del terremoto: What were you doing?" },
        { sentence: "We ___ late for the concert because we had missed the bus.", keyword: "segunda acción (consecuencia en Past Simple)", base: "arrive", options: ["arrived", "had arrived", "were arriving", "have arrived"], correct: 0, ruleTitle: "Past Simple como consecuencia", explanation: "Perder el autobús fue primero (had missed); llegar tarde fue la consecuencia (Past Simple: arrived)." },
        { sentence: "When we spent summers at the village, my grandfather ___ us stories every night.", keyword: "hábito repetido en el pasado (acción, no estado)", base: "tell", options: ["would tell", "was telling", "had told", "has told"], correct: 0, accepts: ["used to tell"], ruleTitle: "Would / Used to para hábitos", explanation: "Para acciones repetidas en el pasado («every night») podemos usar «would tell» o «used to tell»." },
        { sentence: "He ___ his wallet, so he couldn't pay for the bus ticket.", keyword: "causa previa a couldn't pay", base: "forget", options: ["had forgotten", "forgot", "was forgetting", "has forgotten"], correct: 0, ruleTitle: "Past Perfect como causa previa", explanation: "Olvidar la cartera ocurrió antes de no poder pagar → Past Perfect: had forgotten." },
        { sentence: "I ___ not ___ such a difficult exam before last week.", keyword: "before last week (anterior a un punto pasado)", base: "take", options: ["had ... taken", "have ... taken", "was ... taking", "did ... take"], correct: 0, accepts: ["had taken"], ruleTitle: "Negativa de Past Perfect", explanation: "Antes de la semana pasada → Past Perfect: had not taken (hadn't taken)." }
      ],
      timeExpressions: [
        { sentence: "___ we reached the station, the last train had already departed.", correct: "By the time", distractors: ["Tomorrow", "Next week", "Right now"], rule: "«By the time» + Past Simple introduce la referencia posterior a un Past Perfect." },
        { sentence: "She had never flown in a helicopter ___ last summer.", correct: "before", distractors: ["tomorrow", "next month", "soon"], rule: "«Before + referencia pasada» acompaña al Past Perfect Simple." },
        { sentence: "___ they had finished the project, they celebrated together.", correct: "After", distractors: ["Right now", "Tomorrow", "Next week"], rule: "«After» introduce la acción completada primero en Past Perfect." },
        { sentence: "We would play in the square every evening ___.", correct: "in those days", distractors: ["next week", "tomorrow", "at the moment"], rule: "«In those days» enmarca hábitos pasados con would / used to." }
      ]
    },
    {
      id: "4eso-ing-futuros",
      title: "Futuros (Will, Going to, Future Continuous y Future Perfect)",
      icon: "🚀",
      summary: "Dominio de los futuros de 4.º ESO: will, be going to, Present Continuous/Simple futuros, Future Continuous y Future Perfect Simple.",
      sections: [
        {
          heading: "1. Futuros simples, continuos y perfectos (Nivel B1)",
          table: {
            headers: ["Tiempo futuro", "Estructura", "Uso principal", "Marcadores clave"],
            rows: [
              ["Will / Be going to", "will + inf. | am/is/are going to + inf.", "Will: decisión espontánea, promesa, opinión. Going to: plan previo o evidencia visible.", "I think, probably | Look!, next summer"],
              ["Present Cont. / Simple", "am/is/are + V-ing | V (-s/-es)", "Cont.: cita confirmada (arrangement). Simple: horario oficial fijo.", "at 6 pm tonight | The flight leaves at..."],
              ["Future Continuous", "will be + V-ing", "Acción en pleno desarrollo en un instante concreto del futuro.", "this time tomorrow / next week, at 8 pm tomorrow"],
              ["Future Perfect Simple", "will have + participio (3.ª col./-ed)", "Acción que YA habrá terminado antes de una fecha límite futura.", "by 2030, by the end of the month, by tomorrow"]
            ]
          },
          callout: "Contraste de examen: «This time tomorrow I will be flying to Rome» (en medio del vuelo) vs. «By 5 pm tomorrow I will have arrived in Rome» (vuelo ya terminado)."
        }
      ],
      alerts: [
        "La preposición «by» + momento futuro (by Friday, by 2040, by the time you arrive) es la señal típica de Future Perfect Simple (will have + participio).",
        "En oraciones temporales con when, as soon as, before, after, until nunca se pone will: Call me as soon as you arrive (nunca will arrive)."
      ],
      questions: [
        { sentence: "This time next week, we ___ on a sunny beach in Menorca!", keyword: "This time next week (acción en progreso en un punto futuro)", base: "relax", options: ["will be relaxing", "will have relaxed", "relax", "are going to relaxing"], correct: 0, ruleTitle: "Future Continuous con This time...", explanation: "«This time next week» indica una acción en curso en ese momento futuro: will be relaxing." },
        { sentence: "By the end of this month, I ___ all the chapters of the novel.", keyword: "By the end of this month (acción ya completada antes de límite)", base: "finish", options: ["will have finished", "will be finishing", "am finishing", "finish"], correct: 0, ruleTitle: "Future Perfect Simple con By...", explanation: "«By + fecha límite futura» exige Future Perfect Simple: will have finished." },
        { sentence: "Don't phone me at 8 pm tonight; I ___ my driving lesson.", keyword: "hora concreta del futuro (at 8 pm tonight)", base: "have", options: ["will be having", "will have had", "have", "am going to having"], correct: 0, ruleTitle: "Future Continuous a una hora exacta", explanation: "Acción en desarrollo a las 8 pm de esta noche: will be having." },
        { sentence: "By 2035, scientists ___ cleaner ways to store solar energy.", keyword: "By 2035 (logro completado antes de 2035)", base: "develop", options: ["will have developed", "will be developing", "are developing", "develop"], correct: 0, ruleTitle: "Future Perfect con By + año", explanation: "«By 2035» pide Future Perfect Simple: will have developed." },
        { sentence: "Please text me as soon as you ___ at the airport.", keyword: "cláusula temporal con as soon as (NUNCA will)", base: "arrive", options: ["arrive", "will arrive", "are going to arrive", "will have arrived"], correct: 0, ruleTitle: "Present Simple tras as soon as", explanation: "Tras conectores temporales de futuro (as soon as, when, until) usamos Present Simple: arrive." },
        { sentence: "Look at the traffic jam! We ___ late for the theatre.", keyword: "evidencia visible actual", base: "be", options: ["are going to be", "will have been", "are being", "be"], correct: 0, ruleTitle: "Be going to por evidencia", explanation: "El atasco visible permite predecir con evidencia: are going to be." },
        { sentence: "Our flight to Amsterdam ___ at 6:20 am next Tuesday.", keyword: "horario oficial de vuelo", base: "depart", options: ["departs", "will be departing", "will have departed", "is going to depart"], correct: 0, ruleTitle: "Present Simple en horarios", explanation: "Los horarios oficiales de vuelos usan Present Simple: departs." },
        { sentence: "I'm sure you ___ a fantastic job in the presentation tomorrow.", keyword: "I'm sure (predicción/ánimo)", base: "do", options: ["will do", "are doing", "will have done", "do"], correct: 0, ruleTitle: "Will con I'm sure", explanation: "Tras «I'm sure / I expect / I believe» usamos will + infinitivo: will do." },
        { sentence: "By the time he turns 30, he ___ in four different countries.", keyword: "By the time + Present Simple (acción completada antes)", base: "live", options: ["will have lived", "will be living", "lives", "is going to live"], correct: 0, ruleTitle: "Future Perfect con By the time", explanation: "«By the time + Present Simple» enlaza con Future Perfect Simple: will have lived." },
        { sentence: "We ___ our cousins at the station at 5 pm; they already sent us their train number.", keyword: "plan cerrado y confirmado (arrangement)", base: "meet", options: ["are meeting", "will have met", "meet", "will meet"], correct: 0, ruleTitle: "Present Continuous para planes confirmados", explanation: "Cita confirmada con hora exacta: are meeting." },
        { sentence: "At midnight on 31st December, millions of people ___ the New Year.", keyword: "instante exacto del futuro (At midnight)", base: "celebrate", options: ["will be celebrating", "will have celebrated", "celebrate", "are going to celebrate"], correct: 0, ruleTitle: "Future Continuous en un instante futuro", explanation: "Acción en pleno desarrollo a medianoche: will be celebrating." },
        { sentence: "I won't leave the library until I ___ this essay.", keyword: "cláusula temporal con until (sin will)", base: "finish", options: ["finish", "will finish", "will be finishing", "am going to finish"], correct: 0, accepts: ["have finished"], ruleTitle: "Present Simple tras until", explanation: "Tras «until» en referencia futura usamos Present Simple (o Present Perfect), nunca will: finish." }
      ],
      timeExpressions: [
        { sentence: "___ tomorrow, we will be flying over the Alps.", correct: "This time", distractors: ["Yesterday", "Last week", "Ago"], rule: "«This time tomorrow» es el marcador por excelencia de Future Continuous." },
        { sentence: "___ 2035, renewable energy will have replaced most fossil fuels.", correct: "By", distractors: ["Yesterday", "Since", "Ago"], rule: "«By + año futuro» exige Future Perfect Simple (will have + participio)." },
        { sentence: "Call me ___ you arrive at the hotel tomorrow.", correct: "as soon as", distractors: ["yesterday", "last night", "two days ago"], rule: "«As soon as» + Present Simple marca una condición temporal futura." },
        { sentence: "I won't go to bed ___ I finish revising for tomorrow's test.", correct: "until", distractors: ["yesterday", "ago", "last week"], rule: "«Until» + Present Simple enlaza con una oración principal en futuro." }
      ]
    }
  ];

  const extraBlocks = [
    {
      id: "4eso-ing-b-pres",
      title: "Bloque Extra A. Presentes (Simple, Continuous, Perfect & Perfect Continuous)",
      instructions: "Complete the sentences with the appropriate present tense:",
      items: extraNotes[0].questions.slice(0, 10).map((q) => ({
        q: `${q.sentence} (${q.base})`,
        sol: q.options[0],
        check: (q.accepts && q.accepts[0]) || q.options[0],
        exp: q.explanation
      }))
    },
    {
      id: "4eso-ing-b-past",
      title: "Bloque Extra B. Pasados (Past Simple, Continuous, Past Perfect & Habits)",
      instructions: "Complete the sentences using Past Simple, Past Continuous, Past Perfect or used to / would:",
      items: extraNotes[1].questions.slice(0, 10).map((q) => ({
        q: `${q.sentence} (${q.base})`,
        sol: q.options[0],
        check: (q.accepts && q.accepts[0]) || q.options[0],
        exp: q.explanation
      }))
    },
    {
      id: "4eso-ing-b-fut",
      title: "Bloque Extra C. Futuros (Will, Going to, Future Continuous & Future Perfect)",
      instructions: "Complete the sentences with the most accurate future structure:",
      items: extraNotes[2].questions.slice(0, 10).map((q) => ({
        q: `${q.sentence} (${q.base})`,
        sol: q.options[0],
        check: (q.accepts && q.accepts[0]) || q.options[0],
        exp: q.explanation
      }))
    }
  ];

  mod.notes.splice(1, 0, ...extraNotes);
  mod.examBlocks.push(...extraBlocks);
})();
