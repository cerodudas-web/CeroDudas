/**
 * ============================================================================
 * CERODUDAS · 1.º BACH. INGLÉS I — MÓDULOS ESPECÍFICOS: PRESENTES, PASADOS Y FUTUROS
 * ============================================================================
 * Añade 3 temas dedicados (Presentes, Pasados y Futuros) a 1.º de Bachillerato
 * conservando intacto el Tema 1 de revisión integral de tiempos y hábitos.
 * Nivel B1+ / B2 inicial · Enfoque PAU Andalucía (Decreto 103/2023).
 * Compatible 100 % con file:// (sin fetch).
 */
(function () {
  "use strict";

  window.SUPERIOR_DATA = window.SUPERIOR_DATA || {};
  const mod = window.SUPERIOR_DATA["1-bach-ingles"];
  if (!mod) return;

  const extraNotes = [
    {
      id: "1bach-ing-presentes",
      title: "Presentes (Los 4 Presentes, Stative/Dynamic y Matices B2)",
      icon: "🟢",
      summary: "Dominio B2 de Present Simple, Present Continuous (incl. always + -ing), Present Perfect Simple vs. Continuous y verbos estativos con cambio semántico.",
      sections: [
        {
          heading: "1. Contraste avanzado de los 4 tiempos de presente (PAU / B2)",
          table: {
            headers: ["Tiempo", "Matiz avanzado de uso", "Ejemplo B2"],
            rows: [
              ["Present Simple", "Verdades permanentes, resúmenes de tramas (libros/películas), titulares y verbos estativos.", "In the novel, the protagonist discovers a hidden letter."],
              ["Present Continuous", "Tendencias en evolución, temporalidad y quejas por hábitos molestos con always / constantly.", "He is always interrupting me during meetings!"],
              ["Present Perfect Simple", "Acción terminada con impacto actual, cantidad (How many) y verbos estativos con for/since.", "They have published four research papers this year."],
              ["Present Perfect Continuous", "Enfoque en la actividad ininterrumpida o repetida hasta el presente con huella visible.", "I have been trying to reach customer service for over an hour."]
            ]
          },
          callout: "Trampa PAU — Verbos con cambio de significado: «The soup tastes amazing» (cualidad → Simple) vs. «The chef is tasting the soup» (acción voluntaria → Continuous). Igual con weigh, appear, look, smell, think, see, have."
        }
      ],
      alerts: [
        "Con «It's the first / second time...» se usa SIEMPRE Present Perfect Simple: It's the first time I have driven an electric car (nunca I drive).",
        "Con «always / constantly / forever + Present Continuous» expresamos irritación o queja ante una conducta repetitiva."
      ],
      questions: [
        { sentence: "It's the second time this week that he ___ his lab coat at home!", keyword: "It's the first/second time + Present Perfect Simple", base: "leave", options: ["has left", "leaves", "is leaving", "has been leaving"], correct: 0, ruleTitle: "It's the first/second time + Present Perfect", explanation: "La estructura «It's the first/second time (that)...» exige siempre Present Perfect Simple: has left." },
        { sentence: "My flatmate ___ always ___ dirty dishes in the sink; it drives me crazy!", keyword: "always + queja/irritación (Present Continuous)", base: "leave", options: ["is ... leaving", "has ... left", "does ... leave", "leaves"], correct: 0, accepts: ["is leaving"], ruleTitle: "Present Continuous con always (queja)", explanation: "Para quejarnos de un hábito molesto repetitivo usamos Present Continuous + always: is always leaving." },
        { sentence: "The chef ___ the sauce right now to check if it needs more salt.", keyword: "taste como acción voluntaria (dynamic verb)", base: "taste", options: ["is tasting", "tastes", "has tasted", "taste"], correct: 0, ruleTitle: "Stative vs. Dynamic: taste", explanation: "Probar activamente la comida es una acción voluntaria → Present Continuous: is tasting." },
        { sentence: "This organic olive oil ___ slightly spicy.", keyword: "taste como cualidad sensorial (stative verb)", base: "taste", options: ["tastes", "is tasting", "has been tasting", "taste"], correct: 0, ruleTitle: "Stative verb: taste (saber a)", explanation: "Describir el sabor de un alimento es un estado → Present Simple: tastes." },
        { sentence: "I ___ to contact the embassy all week, but the line is constantly busy.", keyword: "all week + actividad repetida no concluida", base: "try", options: ["have been trying", "have tried", "am trying", "try"], correct: 0, ruleTitle: "Present Perfect Continuous por insistencia", explanation: "Actividad repetida desde el pasado hasta ahora sin concluir: have been trying." },
        { sentence: "How long ___ your sister ___ a member of the debate club?", keyword: "How long + verbo de estado be", base: "be", options: ["has ... been", "is ... being", "has ... been being", "does ... be"], correct: 0, accepts: ["has been"], ruleTitle: "Present Perfect Simple con be", explanation: "El verbo «be» no usa Present Perfect Continuous en este sentido; con «How long»: has your sister been." },
        { sentence: "Our team ___ three prototypes so far, and the latest one works flawlessly.", keyword: "three prototypes + so far (resultado cuantificado)", base: "build", options: ["has built", "has been building", "is building", "builds"], correct: 0, ruleTitle: "Present Perfect Simple con resultado", explanation: "Al especificar el número exacto completado («three prototypes») usamos Present Perfect Simple: has built." },
        { sentence: "She ___ the headteacher at 11 am to discuss the scholarship.", keyword: "see con valor dinámico (reunirse con alguien)", base: "see", options: ["is seeing", "sees", "has seen", "see"], correct: 0, ruleTitle: "Dynamic use: see (reunirse)", explanation: "Cuando «see» significa reunirse/tener cita con alguien, admite forma continua: is seeing." },
        { sentence: "Your eyes are red! ___ you ___ onions?", keyword: "evidencia física reciente (actividad en progreso previa)", base: "chop", options: ["Have ... been chopping", "Do ... chop", "Have ... chopped", "Are ... chopping"], correct: 0, accepts: ["Have been chopping"], ruleTitle: "Present Perfect Continuous con efecto visible", explanation: "Los ojos rojos evidencian la actividad recién realizada: Have you been chopping...?" },
        { sentence: "The parcel ___ almost five kilos, so shipping will be expensive.", keyword: "weigh como estado/medida (stative)", base: "weigh", options: ["weighs", "is weighing", "has been weighing", "weigh"], correct: 0, ruleTitle: "Stative verb: weigh", explanation: "Indicar cuánto pesa un objeto es un estado → Present Simple: weighs." },
        { sentence: "Lately, more teenagers ___ podcasts instead of watching traditional television.", keyword: "Lately + tendencia en curso", base: "listen to", options: ["have been listening to", "listen to", "have listened to", "listens to"], correct: 0, accepts: ["are listening to"], ruleTitle: "Tendencias recientes (Lately)", explanation: "«Lately» combina de forma natural con Present Perfect Continuous (have been listening to) para hábitos recientes." },
        { sentence: "I ___ never ___ why some people refuse to read instructions.", keyword: "never + verbo de estado understand", base: "understand", options: ["have ... understood", "have ... been understanding", "am ... understanding", "do ... understand"], correct: 0, accepts: ["have understood"], ruleTitle: "Present Perfect Simple con stative verb", explanation: "«Understand» es estativo y con «never» exige Present Perfect Simple: have never understood." }
      ],
      timeExpressions: [
        { sentence: "My neighbour is ___ playing loud music at 2 am!", correct: "constantly", distractors: ["yesterday", "by 2030", "last week"], rule: "«Always / constantly» + Present Continuous expresa queja por un hábito molesto." },
        { sentence: "___ that she has won the regional debate competition.", correct: "It's the second time", distractors: ["Yesterday", "Next year", "Two years ago"], rule: "«It's the first/second time» exige Present Perfect Simple." },
        { sentence: "Our lab has tested four vaccines ___.", correct: "so far", distractors: ["yesterday", "by 2035", "last month"], rule: "«So far» señala resultados acumulados hasta el presente." },
        { sentence: "___, young readers have been choosing audiobooks more frequently.", correct: "Lately", distractors: ["Last century", "By tomorrow", "Ago"], rule: "«Lately» encaja con tendencias recientes en Present Perfect Continuous." }
      ]
    },
    {
      id: "1bach-ing-pasados",
      title: "Pasados (Narrative Tenses, Past Perfect Continuous y Hábitos)",
      icon: "⏪",
      summary: "Dominio de los 4 tiempos narrativos del pasado (incluyendo Past Perfect Continuous), contraste used to / would / be & get used to e inversiones con Hardly / No sooner.",
      sections: [
        {
          heading: "1. Narrative Tenses y Past Perfect Continuous (Nivel B2)",
          table: {
            headers: ["Tiempo / Estructura", "Forma", "Uso exacto en narración y PAU"],
            rows: [
              ["Past Simple / Continuous", "V-ed / 2.ª col. | was/were + V-ing", "Acciones principales terminadas vs. telón de fondo o acción interrumpida."],
              ["Past Perfect Simple", "had + participio", "Acción ya completada ANTES de otro punto pasado (resultado/cantidad previa)."],
              ["Past Perfect Continuous", "had been + V-ing", "Duración o actividad prolongada ANTES de otro hecho pasado, a menudo con huella visible (He was tired because he had been running)."],
              ["used to vs. would", "used to + inf. | would + inf.", "used to: estados y acciones pasadas. would: SOLO acciones repetidas (nunca estados)."],
              ["be / get used to + -ing", "be/get used to + V-ing / sust.", "Estar acostumbrado o acostumbrarse a algo (en presente, pasado o futuro)."]
            ]
          },
          callout: "Inversión PAU en pasado: Hardly had + sujeto + participio + when + Past Simple | No sooner had + sujeto + participio + than + Past Simple."
        }
      ],
      alerts: [
        "No confundas used to + infinitivo (solía) con be/get used to + -ing (estar/acostumbrarse a): I am used to driving on the left.",
        "Con Past Perfect Continuous enfatizamos duración previa (for two hours before...); con verbos de estado (know, own, be) usa siempre Past Perfect Simple."
      ],
      questions: [
        { sentence: "Her boots were covered in mud because she ___ through the forest for hours.", keyword: "for hours + evidencia visible en pasado (were covered)", base: "hike", options: ["had been hiking", "hiked", "was hiking", "has been hiking"], correct: 0, ruleTitle: "Past Perfect Continuous con evidencia pasada", explanation: "Duración previa a un estado pasado («were covered») → Past Perfect Continuous: had been hiking." },
        { sentence: "Hardly ___ we ___ the cinema when the storm broke out.", keyword: "Inversión enfática: Hardly + had + sujeto + participio + when", base: "leave", options: ["had ... left", "did ... leave", "were ... leaving", "have ... left"], correct: 0, accepts: ["had left"], ruleTitle: "Inversión Hardly had... when", explanation: "«Hardly» al inicio invierte auxiliar + sujeto en Past Perfect: Hardly had we left." },
        { sentence: "When I moved to Edinburgh, it took me months to ___ the rainy weather.", keyword: "acostumbrarse a un sustantivo (get used to)", base: "get used to", options: ["get used to", "used to", "be use to", "would"], correct: 0, ruleTitle: "Get used to + sustantivo/-ing", explanation: "El proceso de adaptación se expresa con «get used to + sustantivo/-ing»." },
        { sentence: "They ___ for three hours before they finally spotted the summit.", keyword: "for three hours + before + Past Simple", base: "climb", options: ["had been climbing", "climbed", "were climbing", "have been climbing"], correct: 0, ruleTitle: "Past Perfect Continuous antes de otro hecho", explanation: "Enfatiza la duración de 3 horas previa al momento pasado («spotted»): had been climbing." },
        { sentence: "We ___ each other for ten years before we decided to start a company together.", keyword: "verbo estativo know + for ten years before...", base: "know", options: ["had known", "had been knowing", "knew", "have known"], correct: 0, ruleTitle: "Past Perfect Simple con verbos estativos", explanation: "«Know» es estativo y no admite forma continua → Past Perfect Simple: had known." },
        { sentence: "No sooner ___ the plane ___ than the passengers began to applaud.", keyword: "Inversión PAU: No sooner + had + sujeto + participio + than", base: "land", options: ["had ... landed", "did ... land", "was ... landing", "has ... landed"], correct: 0, accepts: ["had landed"], ruleTitle: "Inversión No sooner had... than", explanation: "«No sooner» exige inversión en Past Perfect y enlaza con «than»: No sooner had the plane landed." },
        { sentence: "When we were kids, my grandparents ___ a house by the lake.", keyword: "verbo de estado (own) en el pasado → solo used to", base: "own", options: ["used to own", "would own", "were owning", "got used to owning"], correct: 0, ruleTitle: "Used to vs. Would con estados", explanation: "«Own» es un verbo de estado: solo es correcto «used to own» (nunca «would own»)." },
        { sentence: "By the time the rescue team arrived, the climbers ___ already ___ four litres of water.", keyword: "cantidad exacta previa (four litres) antes de arrived", base: "drink", options: ["had ... drunk", "had ... been drinking", "drank", "were ... drinking"], correct: 0, accepts: ["had drunk"], ruleTitle: "Past Perfect Simple con cantidad", explanation: "Al indicar una cantidad completada («four litres») usamos Past Perfect Simple: had already drunk." },
        { sentence: "At first, working from 6 am was tough, but now she ___ early.", keyword: "estar acostumbrada ahora → be used to + -ing", base: "wake up", options: ["is used to waking up", "used to wake up", "is used to wake up", "would wake up"], correct: 0, ruleTitle: "Be used to + -ing", explanation: "Tras «be used to», «to» es preposición y exige gerundio (-ing): is used to waking up." },
        { sentence: "While I was looking through old boxes, I ___ my grandfather's pocket watch.", keyword: "interrupción puntual durante Past Continuous", base: "find", options: ["found", "had been finding", "was finding", "have found"], correct: 0, ruleTitle: "Past Simple interrumpiendo Past Continuous", explanation: "El hallazgo puntual va en Past Simple: found." },
        { sentence: "Every summer in the 1990s, our whole family ___ to the same campsite in Tarifa.", keyword: "acción repetida en el pasado (would / used to)", base: "drive", options: ["would drive", "was driving", "had driven", "is used to driving"], correct: 0, accepts: ["used to drive"], ruleTitle: "Would para hábitos repetidos pasados", explanation: "Para acciones repetidas en el pasado («Every summer») funciona «would drive» (o «used to drive»)." },
        { sentence: "He was out of breath because he ___ upstairs with two heavy suitcases.", keyword: "causa previa en proceso (resultado pasado: was out of breath)", base: "run", options: ["had been running", "ran", "has been running", "was run"], correct: 0, ruleTitle: "Past Perfect Continuous como causa", explanation: "Explica el estado pasado («was out of breath») mediante la actividad inmediatamente anterior: had been running." }
      ],
      timeExpressions: [
        { sentence: "Hardly had we left the building ___ the alarm went off.", correct: "when", distractors: ["than", "tomorrow", "by next week"], rule: "La correlación exacta en inversión PAU es «Hardly had... when»." },
        { sentence: "No sooner had the lecture ended ___ students crowded around the speaker.", correct: "than", distractors: ["when", "tomorrow", "since"], rule: "La correlación exacta en inversión PAU es «No sooner had... than»." },
        { sentence: "They had been negotiating ___ before signing the final treaty.", correct: "for hours", distractors: ["next week", "tomorrow", "at the moment"], rule: "«For hours + before + Past Simple» pide Past Perfect Continuous." },
        { sentence: "___ the ambulance arrived, the volunteers had already secured the area.", correct: "By the time", distractors: ["Tomorrow", "Next month", "Soon"], rule: "«By the time» + Past Simple enlaza con Past Perfect Simple." }
      ]
    },
    {
      id: "1bach-ing-futuros",
      title: "Futuros (Future Continuous, Future Perfect y Perfect Continuous)",
      icon: "🚀",
      summary: "Sistema completo de futuro B2: will, be going to, Future Continuous, Future Perfect Simple, Future Perfect Continuous (will have been + V-ing), be about to y cláusulas temporales.",
      sections: [
        {
          heading: "1. Todos los tiempos y matices de futuro (Nivel B1+/B2)",
          table: {
            headers: ["Forma de futuro", "Estructura", "Uso preciso en 1.º Bachillerato", "Marcadores clave"],
            rows: [
              ["Future Continuous", "will be + V-ing", "Acción en desarrollo en un instante futuro o planes corteses/rutinarios.", "this time next month, at 9 pm tomorrow"],
              ["Future Perfect Simple", "will have + participio", "Acción completada ANTES de un límite futuro.", "by next Friday, by 2040, by the time + Pres. Simple"],
              ["Future Perfect Continuous", "will have been + V-ing", "DURACIÓN acumulada de una acción hasta un punto futuro concreto.", "by next September ... for 25 years"],
              ["be about to / be due to", "am/is/are about to + inf.", "Acción inminente (a punto de) o programada oficialmente (due to).", "just about to, due to arrive at..."]
            ]
          },
          callout: "Regla crítica PAU: Tras when, as soon as, until, before, after, once, by the time, NEVER use will → By the time you finish (nunca will finish), I will have cooked dinner."
        }
      ],
      alerts: [
        "Si la oración combina «by + punto futuro» Y «for + duración» (By June, she ... for ten years), la respuesta de examen es Future Perfect Continuous (will have been + V-ing), salvo con stative verbs.",
        "Con stative verbs (be, know, have, own) usa siempre Future Perfect Simple: By May, we will have known each other for 10 years."
      ],
      questions: [
        { sentence: "By next September, Professor García ___ at this university for 25 years.", keyword: "By next September + for 25 years (duración hasta punto futuro)", base: "teach", options: ["will have been teaching", "will be teaching", "will teach", "is teaching"], correct: 0, ruleTitle: "Future Perfect Continuous", explanation: "La combinación «By + fecha futura» + «for + duración» con verbo de acción pide Future Perfect Continuous: will have been teaching." },
        { sentence: "By the time we reach Lisbon, we ___ for over six hours non-stop.", keyword: "By the time + for over six hours (duración acumulada)", base: "drive", options: ["will have been driving", "will drive", "are driving", "will have drive"], correct: 0, ruleTitle: "Future Perfect Continuous con By the time", explanation: "Enfatiza las 6 horas de conducción acumuladas hasta llegar a Lisboa: will have been driving." },
        { sentence: "By next Friday, the committee ___ the final list of scholarship winners.", keyword: "By next Friday (acción completada, sin duración)", base: "announce", options: ["will have announced", "will have been announcing", "will be announcing", "announces"], correct: 0, ruleTitle: "Future Perfect Simple", explanation: "Acción puntual ya concluida antes del próximo viernes: will have announced." },
        { sentence: "By June, my parents ___ married for thirty years.", keyword: "By June + for thirty years + verbo estativo be", base: "be", options: ["will have been", "will have been being", "will be being", "are going to be"], correct: 0, ruleTitle: "Future Perfect Simple con stative verb", explanation: "Aunque hay duración («for thirty years»), «be» es estativo y exige Future Perfect Simple: will have been." },
        { sentence: "Don't call her at 9 pm tonight; she ___ her favourite series.", keyword: "acción en progreso a una hora exacta futura", base: "watch", options: ["will be watching", "will have watched", "watches", "will have been watching"], correct: 0, ruleTitle: "Future Continuous", explanation: "Acción en curso a las 9 pm: will be watching." },
        { sentence: "Hurry up! The boarding gate is ___ close in two minutes.", keyword: "inminencia (a punto de)", base: "about to", options: ["about to", "going", "will", "due"], correct: 0, ruleTitle: "Be about to + infinitivo", explanation: "Para acciones totalmente inminentes usamos «be about to + infinitivo»." },
        { sentence: "Once the engineers ___ the safety tests, the bridge will open to traffic.", keyword: "cláusula temporal con Once (Present Simple o Present Perfect, nunca will)", base: "complete", options: ["complete", "will complete", "will have completed", "are going to complete"], correct: 0, accepts: ["have completed"], ruleTitle: "Cláusula temporal con Once", explanation: "Tras «once / as soon as / when» con referencia futura nunca se usa will: complete (o have completed)." },
        { sentence: "This time tomorrow, we ___ our final Chemistry exam.", keyword: "This time tomorrow (acción en curso)", base: "sit", options: ["will be sitting", "will have sat", "sit", "will have been sitting"], correct: 0, ruleTitle: "Future Continuous con This time tomorrow", explanation: "En ese instante concreto estaremos haciendo el examen → Future Continuous: will be sitting." },
        { sentence: "In 2028, she ___ in the national orchestra for a full decade.", keyword: "punto futuro + for a full decade (verbo dinámico play)", base: "play", options: ["will have been playing", "will play", "is playing", "plays"], correct: 0, ruleTitle: "Future Perfect Continuous", explanation: "Duración continuada de una década hasta 2028: will have been playing." },
        { sentence: "By the end of the course, you ___ more than 500 new academic words.", keyword: "By the end of + cantidad concreta (resultado)", base: "learn", options: ["will have learnt", "will have been learning", "will be learning", "learn"], correct: 0, accepts: ["will have learned"], ruleTitle: "Future Perfect Simple con cantidad", explanation: "Cantidad completada antes de un límite futuro → Future Perfect Simple: will have learnt / learned." },
        { sentence: "The high-speed train is ___ arrive at Platform 4 at 10:15.", keyword: "programado oficialmente (be due to)", base: "due to", options: ["due to", "about", "will", "going"], correct: 0, ruleTitle: "Be due to + infinitivo", explanation: "«Be due to + infinitivo» expresa un horario o llegada oficialmente programada." },
        { sentence: "I promise I ___ you as soon as I hear any news from the university.", keyword: "promesa principal (will) + cláusula temporal (as soon as)", base: "call", options: ["will call", "will have called", "am calling", "call"], correct: 0, accepts: ["'ll call"], ruleTitle: "Will para promesas", explanation: "La proposición principal con «I promise» lleva will + infinitivo: will call." }
      ],
      timeExpressions: [
        { sentence: "___ next September, she will have been teaching here for 25 years.", correct: "By", distractors: ["Yesterday", "Last year", "Ago"], rule: "«By + fecha futura» junto con «for + duración» activa Future Perfect Continuous." },
        { sentence: "___ tomorrow morning, we will be presenting our research in Madrid.", correct: "This time", distractors: ["Last week", "Yesterday", "Two days ago"], rule: "«This time tomorrow morning» sitúa una acción en curso en Future Continuous." },
        { sentence: "___ the engineers finish the tests, the bridge will open to traffic.", correct: "Once", distractors: ["Yesterday", "Ago", "Last night"], rule: "«Once» + Present Simple introduce una cláusula temporal futura (sin will)." },
        { sentence: "Hurry up! The train is ___ depart in sixty seconds.", correct: "about to", distractors: ["yesterday", "ago", "since"], rule: "«Be about to + infinitivo» expresa inminencia futura." }
      ]
    }
  ];

  const extraBlocks = [
    {
      id: "1bach-ing-b-pres",
      title: "Block Extra A. Present Tenses & Stative/Dynamic Nuances (B2)",
      instructions: "Complete the sentences with the most accurate present tense:",
      items: extraNotes[0].questions.slice(0, 10).map((q) => ({
        q: `${q.sentence} (${q.base})`,
        sol: q.options[0],
        check: (q.accepts && q.accepts[0]) || q.options[0],
        exp: q.explanation
      }))
    },
    {
      id: "1bach-ing-b-past",
      title: "Block Extra B. Narrative Tenses, Past Perfect Continuous & Habits (B2)",
      instructions: "Complete the sentences using the right past tense, inversion or habit structure:",
      items: extraNotes[1].questions.slice(0, 10).map((q) => ({
        q: `${q.sentence} (${q.base})`,
        sol: q.options[0],
        check: (q.accepts && q.accepts[0]) || q.options[0],
        exp: q.explanation
      }))
    },
    {
      id: "1bach-ing-b-fut",
      title: "Block Extra C. Future Forms, Future Perfect & Future Perfect Continuous (B2)",
      instructions: "Complete the sentences using the most accurate future structure:",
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
