/**
 * CeroDudas Superior · 4.º ESO — Inglés (LOMLOE Andalucía · Decreto 102/2023 · Nivel B1 Consolidado)
 * Manual Completo (5 bloques) + Batería de 60 ejercicios resueltos (6 bloques × 10)
 */
window.SUPERIOR_DATA = window.SUPERIOR_DATA || {};

window.SUPERIOR_DATA["4-eso-ingles"] = {
  meta: {
    key: "4-eso-ingles",
    course: "4-eso",
    courseLabel: "4.º ESO",
    subject: "ingles",
    subjectLabel: "Inglés",
    langCode: "en-GB",
    normativa: "LOMLOE · Decreto 102/2023 y Orden de 30 de mayo de 2023 (Nivel B1 Consolidado · Andalucía)",
    subtitle: "Gramática avanzada B1: Tiempos perfectos y futuros, Reported Speech, Condicionales (0–3), Pasiva completa, Relativos y Gerundio/Infinitivo",
    pdfApuntes: "4 ESO/Inglés/Apuntes de Inglés - 4.º ESO (LOMLOE Andalucía).pdf",
    pdfExamen: "4 ESO/Inglés/Modelo de Examen y Batería de Actividades - Inglés 4.º ESO.pdf"
  },

  notes: [
    {
      id: "4eso-ing-n1",
      title: "1. Sistema Completo de Tiempos Verbales (Present, Past & Future)",
      icon: "⏳",
      summary: "Consolidación de Present Perfect Continuous, Past Perfect Simple, Future Continuous y Future Perfect Simple.",
      sections: [
        {
          heading: "1.1. Tiempos perfectos y futuros compuestos",
          paragraphs: [
            "Además de los tiempos simples y continuos básicos (<em>Present Simple/Continuous, Past Simple/Continuous, Present Perfect Simple, will, be going to</em>), en 4.º de ESO se consolidan:"
          ],
          bullets: [
            "<strong>Present Perfect Continuous (<code>have/has been + V-ing</code>):</strong> Enfatiza la duración de una acción que empezó en el pasado y sigue en el presente o acaba de terminar con efectos visibles (<em>It has been raining all morning; the ground is wet</em>).",
            "<strong>Past Perfect Simple (<code>had + participio pasado</code>):</strong> Indica el «pasado del pasado», una acción ocurrida antes de otra acción pasada en Past Simple (<em>By the time we got to the cinema, the film had already started</em>). Marcadores: <em>by the time, before, after, already, just, never</em>.",
            "<strong>Future Continuous (<code>will be + V-ing</code>):</strong> Acción que estará en pleno desarrollo en un instante concreto del futuro (<em>This time tomorrow, I will be flying to London</em>).",
            "<strong>Future Perfect Simple (<code>will have + participio pasado</code>):</strong> Acción que ya habrá finalizado antes de un momento límite futuro (<em>By 2030, scientists will have discovered new treatments</em>). Marcador clave: <em>by + expresión temporal</em>."
          ]
        }
      ],
      alerts: [
        "By + fecha futura (By 2035 / By the end of June) pide Future Perfect Simple (will have + participio).",
        "This time next week / tomorrow pide Future Continuous (will be + V-ing)."
      ]
    },
    {
      id: "4eso-ing-n2",
      title: "2. Estilo Indirecto (Reported Speech)",
      icon: "💬",
      summary: "Backshift verbal, cambios de pronombres y marcadores espacio-temporales, preguntas (Yes/No y Wh-) y órdenes/peticiones.",
      sections: [
        {
          heading: "2.1. Reglas y tabla de transformaciones",
          paragraphs: [
            "Cuando el verbo introductor va en pasado (<em>said, told + objeto, asked</em>), los tiempos retroceden un paso (<strong>backshift</strong>) y cambian pronombres y referencias: <code>this → that</code>, <code>these → those</code>, <code>here → there</code>, <code>now → then</code>, <code>today → that day</code>, <code>yesterday → the day before / the previous day</code>, <code>tomorrow → the next / following day</code>, <code>next week → the following week</code>, <code>ago → before</code>."
          ],
          table: {
            headers: ["Oración en Estilo Directo", "Transformación a Estilo Indirecto"],
            rows: [
              ["<strong>Present Simple / Continuous:</strong><br><em>\"I am working today,\" he said.</em>", "<strong>Past Simple / Continuous:</strong><br><em>He said (that) he was working that day.</em>"],
              ["<strong>Past Simple / Present Perfect:</strong><br><em>\"We saw the film yesterday,\" she told me.</em>", "<strong>Past Perfect Simple:</strong><br><em>She told me (that) they had seen the film the day before.</em>"],
              ["<strong>Modales:</strong> will / can / may / must (have to)", "Cambian a: <strong>would / could / might / had to</strong> (<em>should, would, could</em> no cambian)."],
              ["<strong>Yes/No Questions:</strong><br><em>\"Do you like jazz?\" he asked me.</em>", "<strong>if / whether + sujeto + verbo</strong> (sin auxiliar do/did):<br><em>He asked me if / whether I liked jazz.</em>"],
              ["<strong>Wh- Questions:</strong><br><em>\"Where did she go?\" they asked.</em>", "<strong>Wh- word + sujeto + verbo en afirmativa:</strong><br><em>They asked where she had gone.</em>"],
              ["<strong>Orders & Requests:</strong><br><em>\"Don't touch that!\" the teacher told us.</em>", "<strong>told / asked / ordered + objeto + (not) to + inf.:</strong><br><em>The teacher told us not to touch that.</em>"]
            ]
          }
        }
      ],
      alerts: [
        "En preguntas indirectas NO se invierte el orden sujeto-verbo ni se usan auxiliares do/does/did (*He asked where did she go → He asked where she had gone)."
      ]
    },
    {
      id: "4eso-ing-n3",
      title: "3. Todas las Oraciones Condicionales (Zero, First, Second & Third)",
      icon: "🔀",
      summary: "Dominio de los 4 tipos de condicionales, con énfasis en el Third Conditional para hipótesis imposibles sobre el pasado.",
      sections: [
        {
          heading: "3.1. Cuadro de los 4 tipos condicionales",
          bullets: [
            "<strong>Zero Conditional:</strong> <code>If + Present Simple, Present Simple</code> (leyes físicas y verdades generales).",
            "<strong>First Conditional:</strong> <code>If + Present Simple, will / can / may + infinitive</code> (situaciones reales o probables).",
            "<strong>Second Conditional:</strong> <code>If + Past Simple, would / could / might + infinitive</code> (hipótesis irreales o improbables en el presente/futuro).",
            "<strong>Third Conditional (hipótesis imposibles sobre el pasado, lamentaciones):</strong> <code>If + Past Perfect (had + participio), would / could / might have + participio</code>.<br><em>Ejemplo: If you had studied harder, you would have passed the exam.</em>"
          ]
        }
      ],
      alerts: [
        "En reescrituras: un hecho real pasado (I didn't set my alarm, so I woke up late) se reescribe con Third Conditional invirtiendo el signo (afirmativo ↔ negativo)."
      ]
    },
    {
      id: "4eso-ing-n4",
      title: "4. Voz Pasiva en Todos los Tiempos y Oraciones de Relativo",
      icon: "🔧",
      summary: "Fórmula universal de la voz pasiva (continuos, perfectos, modales, futuro) y contraste Defining vs. Non-defining Relative Clauses.",
      sections: [
        {
          heading: "4.1. Fórmula universal de la Voz Pasiva",
          paragraphs: [
            "<code>Sujeto paciente + verbo to be conjugado en el tiempo de la activa + participio pasado + (by + complemento agente)</code>.",
            "<strong>Ejemplos:</strong> <em>They are building a bridge → A bridge is being built</em>; <em>Someone has stolen my bike → My bike has been stolen</em>; <em>You must wear a helmet → A helmet must be worn</em>. (Nota: el agente <em>by people / by someone / by them</em> se omite)."
          ]
        },
        {
          heading: "4.2. Defining vs. Non-defining Relative Clauses",
          paragraphs: [
            "Las <strong>Defining</strong> aportan información indispensable para identificar el antecedente, <strong>no llevan comas</strong> y permiten usar <code>that</code> (en lugar de <em>who/which</em>) y omitir el relativo si es objeto.",
            "Las <strong>Non-defining</strong> aportan información adicional <strong>entre comas</strong>; <strong>nunca admiten <code>that</code></strong> ni permiten omitir el relativo (<em>Shakespeare, who was born in Stratford, wrote Hamlet</em>)."
          ]
        }
      ],
      alerts: [
        "En Non-defining Relative Clauses (entre comas) está terminantemente prohibido usar «that»."
      ]
    },
    {
      id: "4eso-ing-n5",
      title: "5. Gerundios (-ing) frente a Infinitivos (to + inf.) y Conectores B1",
      icon: "🎯",
      summary: "Reglas de uso de V-ing, to + infinitivo y verbos que cambian de significado (stop, remember, forget).",
      sections: [
        {
          heading: "5.1. Patrones de Gerundio vs. Infinitivo",
          bullets: [
            "<strong>Uso de Gerundio (V-ing):</strong> 1) Como sujeto de la frase (<em>Smoking is bad for your health</em>); 2) Después de cualquier preposición (<em>interested in learning, good at swimming</em>); 3) Tras verbos como <em>enjoy, avoid, mind, suggest, finish, admit, deny, miss, can't stand, look forward to</em>.",
            "<strong>Uso de Infinitivo con to:</strong> 1) Para expresar finalidad (<em>I went to London to improve my English</em>); 2) Detrás de adjetivos (<em>It is difficult to understand</em>); 3) Tras verbos como <em>decide, hope, plan, promise, refuse, afford, agree, manage, seem, want</em>.",
            "<strong>Verbos que cambian de significado:</strong> <code>stop + -ing</code> (dejar un hábito) vs. <code>stop + to inf.</code> (parar para hacer algo); <code>remember/forget + -ing</code> (recordar/olvidar algo ya hecho) vs. <code>+ to inf.</code> (recordar/olvidar una tarea pendiente)."
          ]
        }
      ],
      alerts: [
        "Atención a «look forward to»: aquí «to» es preposición, por lo que SIEMPRE va seguido de gerundio (I look forward to hearing from you)."
      ]
    }
  ],

  examBlocks: [
    {
      id: "4eso-ing-b1",
      title: "Block 1. Advanced Verb Tenses (Perfect & Future Tenses)",
      instructions: "Complete the sentences with the appropriate tense of the verbs in brackets:",
      items: [
        { q: "By the time we arrived at the station, the train ___ (already / leave).", sol: "had already left", check: "had already left", exp: "'By the time' + Past Simple pide Past Perfect Simple (pasado del pasado)." },
        { q: "She is exhausted because she ___ (work) in the garden all morning.", sol: "has been working", check: "has been working", exp: "Present Perfect Continuous: duración con efecto visible en el presente (exhausted)." },
        { q: "This time next week, we ___ (lie) on a beach in Cádiz!", sol: "will be lying", check: "will be lying", exp: "'This time next week' pide Future Continuous (lie → lying)." },
        { q: "By 2035, electric cars ___ (replace) most petrol vehicles.", sol: "will have replaced", check: "will have replaced", exp: "'By 2035' pide Future Perfect Simple (will have + participio)." },
        { q: "How long ___ you ___ (learn) English before you moved to London?", sol: "had / been learning (o had / learnt)", check: "had / been learning", exp: "Duración anterior a un hecho pasado → Past Perfect Continuous (o Past Perfect)." },
        { q: "I ___ (never / see) such an exciting football match before last night.", sol: "had never seen", check: "had never seen", exp: "Experiencia anterior a un momento del pasado ('before last night') → Past Perfect." },
        { q: "Look at the mess in the kitchen! What ___ the children ___ (do)?", sol: "have / been doing", check: "have / been doing", exp: "Evidencia visible en el presente de una actividad reciente → Present Perfect Continuous." },
        { q: "Don't phone me between 7 and 8 pm; I ___ (have) dinner then.", sol: "will be having", check: "will be having", exp: "Acción en progreso en una franja futura → Future Continuous." },
        { q: "When I opened my bag, I realised I ___ (forget) my keys at home.", sol: "had forgotten", check: "had forgotten", exp: "Olvidar ocurrió antes de darse cuenta → Past Perfect Simple." },
        { q: "By the end of June, students ___ (finish) all their final exams.", sol: "will have finished", check: "will have finished", exp: "'By the end of June' → Future Perfect Simple." }
      ]
    },
    {
      id: "4eso-ing-b2",
      title: "Block 2. Reported Speech (Statements, Questions, Commands & Suggestions)",
      instructions: "Rewrite each sentence in Reported Speech:",
      items: [
        { q: "\"I am preparing my presentation now,\" said Laura.", sol: "Laura said (that) she was preparing her presentation then.", exp: "am preparing → was preparing; my → her; now → then." },
        { q: "\"We bought a new flat here last month,\" they told us.", sol: "They told us (that) they had bought a new flat there the month before (the previous month).", exp: "Past Simple → Past Perfect; here → there; last month → the previous month." },
        { q: "\"I won't be able to attend the meeting tomorrow,\" Mark said.", sol: "Mark said (that) he wouldn't be able to attend the meeting the next / following day.", exp: "won't → wouldn't; tomorrow → the following day." },
        { q: "\"You must hand in your essays on Friday,\" the teacher told the class.", sol: "The teacher told the class (that) they had to hand in their essays on Friday.", exp: "must (obligación) → had to; your → their." },
        { q: "\"Have you ever visited the Prado Museum?\" she asked me.", sol: "She asked me if / whether I had ever visited the Prado Museum.", exp: "Yes/No question → if/whether + orden afirmativo + Past Perfect." },
        { q: "\"Did you enjoy the concert yesterday?\" Tom asked Sarah.", sol: "Tom asked Sarah if / whether she had enjoyed the concert the day before.", exp: "Se elimina 'did' y Past Simple retrocede a Past Perfect." },
        { q: "\"Where are you going to spend your holidays?\" my aunt asked us.", sol: "My aunt asked us where we were going to spend our holidays.", exp: "Wh- question → where + sujeto + verbo (sin inversión)." },
        { q: "\"Why didn't you call me earlier?\" he asked his sister.", sol: "He asked his sister why she hadn't called him earlier.", exp: "didn't call → hadn't called; me → him." },
        { q: "\"Switch off your phones before entering the cinema,\" the usher told us.", sol: "The usher told us to switch off our phones before entering the cinema.", exp: "Orden afirmativa: told + objeto + to + infinitivo." },
        { q: "\"Don't touch the wet paint!\" the painter warned the kids.", sol: "The painter warned the kids not to touch the wet paint.", exp: "Orden negativa: warned + objeto + not to + infinitivo." }
      ]
    },
    {
      id: "4eso-ing-b3",
      title: "Block 3. All Conditionals (Types 0, 1, 2 & 3)",
      instructions: "Complete or rewrite the sentences using the appropriate conditional structure:",
      items: [
        { q: "If she ___ (study) harder last term, she would have passed all her subjects.", sol: "had studied", check: "had studied", exp: "Third Conditional: would have passed → If + Past Perfect." },
        { q: "If I ___ (know) his phone number, I would call him right now.", sol: "knew", check: "knew", exp: "Second Conditional: would call → If + Past Simple." },
        { q: "They won't let you into the concert unless you ___ (show) your ticket.", sol: "show", check: "show", exp: "First Conditional con unless + Present Simple." },
        { q: "What would you have done if you ___ (miss) the last flight?", sol: "had missed", check: "had missed", exp: "Third Conditional: would have done → if + Past Perfect." },
        { q: "If you heat water to 100°C, it ___ (evaporate).", sol: "evaporates", check: "evaporates", exp: "Zero Conditional (ley física): Present Simple 3.ª sg." },
        { q: "We ___ (not get) lost if we had brought a map.", sol: "wouldn't have got", check: "wouldn't have got", exp: "Third Conditional negativa: wouldn't have + participio." },
        { q: "If he ___ (arrive) on time tomorrow, we will start the meeting at 10.", sol: "arrives", check: "arrives", exp: "First Conditional: If + Present Simple (3.ª sg.: arrives)." },
        { q: "Rewrite: I didn't set my alarm, so I woke up late. → If I ___", sol: "If I had set my alarm, I wouldn't have woken up late.", exp: "Hecho pasado → Third Conditional invirtiendo el signo." },
        { q: "Rewrite: She doesn't speak German, so she can't apply for that job. → If she ___", sol: "If she spoke German, she could apply for that job.", exp: "Hecho presente → Second Conditional." },
        { q: "Rewrite: Take a coat or you will catch a cold. → Unless you ___", sol: "Unless you take a coat, you will catch a cold.", exp: "Unless = If you don't + Present Simple afirmativo." }
      ]
    },
    {
      id: "4eso-ing-b4",
      title: "Block 4. Passive Voice in All Tenses",
      instructions: "Transform the active sentences into passive sentences:",
      items: [
        { q: "They are building a new hospital in our neighbourhood.", sol: "A new hospital is being built in our neighbourhood.", exp: "Present Continuous Passive: is being + participio." },
        { q: "Someone has broken the classroom window.", sol: "The classroom window has been broken.", exp: "Present Perfect Passive: has been + participio (sin agente)." },
        { q: "The company will launch the new smartphone next month.", sol: "The new smartphone will be launched by the company next month.", exp: "Future Simple Passive: will be + participio." },
        { q: "You must keep all medicines out of the reach of children.", sol: "All medicines must be kept out of the reach of children.", exp: "Modal Passive: must be + participio." },
        { q: "They were repairing the bridge when the storm started.", sol: "The bridge was being repaired when the storm started.", exp: "Past Continuous Passive: was being + participio." },
        { q: "Had they invited you to the wedding?", sol: "Had you been invited to the wedding?", exp: "Past Perfect Passive interrogativa: Had + sujeto + been + participio?" },
        { q: "People should recycle plastic bottles and paper.", sol: "Plastic bottles and paper should be recycled.", exp: "Modal Passive: should be + participio." },
        { q: "Someone will deliver the parcel tomorrow morning.", sol: "The parcel will be delivered tomorrow morning.", exp: "Future Simple Passive: will be delivered." },
        { q: "Scientists have discovered a new planet outside our solar system.", sol: "A new planet has been discovered outside our solar system by scientists.", exp: "Present Perfect Passive: has been discovered." },
        { q: "They didn't announce the winner until midnight.", sol: "The winner wasn't announced until midnight.", exp: "Past Simple Passive negativa: wasn't announced." }
      ]
    },
    {
      id: "4eso-ing-b5",
      title: "Block 5. Defining & Non-Defining Relative Clauses",
      instructions: "Combine each pair of sentences using a relative pronoun/adverb. Add commas where necessary:",
      items: [
        { q: "Cervantes died in 1616. He wrote Don Quixote.", sol: "Cervantes, who wrote Don Quixote, died in 1616.", exp: "Non-defining (nombre propio) → entre comas, solo 'who' (nunca 'that')." },
        { q: "That is the restaurant. We celebrated my birthday there.", sol: "That is the restaurant where we celebrated my birthday.", exp: "Defining con adverbio relativo de lugar 'where'." },
        { q: "The athlete won the gold medal. Her coach is from Granada.", sol: "The athlete whose coach is from Granada won the gold medal.", exp: "Posesión → 'whose'." },
        { q: "My new smartphone was very expensive. It has an amazing camera.", sol: "My new smartphone, which has an amazing camera, was very expensive.", exp: "Non-defining (antecedente ya determinado 'My new smartphone') → entre comas con 'which'." },
        { q: "The woman is our new headteacher. You were talking to her.", sol: "The woman (who / that) you were talking to is our new headteacher.", exp: "Defining con relativo objeto → puede omitirse." },
        { q: "Seville is famous for its April Fair. It is the capital of Andalusia.", sol: "Seville, which is the capital of Andalusia, is famous for its April Fair.", exp: "Non-defining entre comas con 'which' (nunca 'that')." },
        { q: "I will never forget the day. I met my best friend on that day.", sol: "I will never forget the day (when / that) I met my best friend.", exp: "Antecedente temporal → 'when'." },
        { q: "The film was directed by Pedro Almodóvar. We watched it last night.", sol: "The film (which / that) we watched last night was directed by Pedro Almodóvar.", exp: "Defining con relativo objeto → opcional." },
        { q: "Mr Smith is retiring next year. He has taught Maths for thirty years.", sol: "Mr Smith, who has taught Maths for thirty years, is retiring next year.", exp: "Non-defining con nombre propio → entre comas y 'who'." },
        { q: "Is there a shop near here? I can buy a charger there.", sol: "Is there a shop near here where I can buy a charger?", exp: "Lugar donde ocurre la acción → 'where'." }
      ]
    },
    {
      id: "4eso-ing-b6",
      title: "Block 6. Gerunds (-ing) vs. Infinitives (to + inf.)",
      instructions: "Complete the sentences with the gerund or the infinitive of the verbs in brackets:",
      items: [
        { q: "I really enjoy ___ (read) detective novels before going to sleep.", sol: "reading", check: "reading", exp: "'Enjoy' va siempre seguido de gerundio (-ing)." },
        { q: "She promised ___ (help) me with my physics homework.", sol: "to help", check: "to help", exp: "'Promise' va seguido de to + infinitivo." },
        { q: "___ (travel) abroad is one of the best ways to learn a language.", sol: "Travelling", check: "Travelling", exp: "Verbo en función de sujeto de la oración → gerundio (en-GB: Travelling)." },
        { q: "Are you interested in ___ (join) our school theatre club?", sol: "joining", check: "joining", exp: "Después de preposición ('in') va siempre gerundio." },
        { q: "They couldn't afford ___ (buy) tickets for the final match.", sol: "to buy", check: "to buy", exp: "'Afford' exige to + infinitivo." },
        { q: "He stopped ___ (smoke) two years ago because of his health.", sol: "smoking", check: "smoking", exp: "'Stop + -ing' = abandonar un hábito." },
        { q: "On our way home, we stopped ___ (buy) some fresh bread.", sol: "to buy", check: "to buy", exp: "'Stop + to inf.' = detenerse para hacer algo." },
        { q: "Please remember ___ (lock) the front door when you leave!", sol: "to lock", check: "to lock", exp: "'Remember + to inf.' = recordar una tarea pendiente." },
        { q: "I clearly remember ___ (visit) Paris when I was eight years old.", sol: "visiting", check: "visiting", exp: "'Remember + -ing' = recordar un hecho del pasado." },
        { q: "It is essential ___ (protect) endangered species from extinction.", sol: "to protect", check: "to protect", exp: "Detrás de adjetivo ('essential') va siempre to + infinitivo." }
      ]
    }
  ]
};
