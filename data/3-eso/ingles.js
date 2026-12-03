/**
 * CeroDudas Superior · 3.º ESO — Inglés (LOMLOE Andalucía · Decreto 102/2023 · Nivel A2+/B1 inicial)
 * Manual Completo (5 bloques) + Batería de 60 ejercicios resueltos (6 bloques × 10)
 */
window.SUPERIOR_DATA = window.SUPERIOR_DATA || {};

window.SUPERIOR_DATA["3-eso-ingles"] = {
  meta: {
    key: "3-eso-ingles",
    course: "3-eso",
    courseLabel: "3.º ESO",
    subject: "ingles",
    subjectLabel: "Inglés",
    langCode: "en-GB",
    normativa: "LOMLOE · Decreto 102/2023 y Orden de 30 de mayo de 2023 (Nivel A2+ / B1 inicial · Andalucía)",
    subtitle: "Guía completa de gramática, tiempos verbales, estructuras sintácticas, vocabulario funcional y expresión escrita",
    pdfApuntes: "3 ESO/Inglés/Apuntes de Inglés - 3.º ESO (LOMLOE Andalucía).pdf",
    pdfExamen: "3 ESO/Inglés/Modelo de Examen y Batería de Actividades - Inglés 3.º ESO.pdf"
  },

  notes: [
    {
      id: "3eso-ing-n1",
      title: "1. Tabla Completa de Tiempos Verbales (Verb Tenses)",
      icon: "⏳",
      summary: "Present Simple/Continuous, Past Simple/Continuous, Present Perfect Simple, Future (Will & Be going to) y Stative Verbs.",
      sections: [
        {
          heading: "1.1. Cuadro de tiempos verbales de 3.º ESO",
          table: {
            headers: ["Tiempo verbal", "Afirmativa / Negativa / Interrogativa", "Usos y expresiones temporales (Time Expressions)"],
            rows: [
              ["<strong>Present Simple</strong>", "+: Suj + V (-s/-es 3.ª sg.)<br>−: Suj + don't / doesn't + inf.<br>?: Do / Does + suj + inf.?", "Rutinas, hábitos, verdades científicas y horarios fijos.<br><em>always, usually, often, sometimes, rarely, never, every day, once a week.</em>"],
              ["<strong>Present Continuous</strong>", "+: Suj + am/is/are + V-ing<br>−: Suj + am not/isn't/aren't + V-ing<br>?: Am/Is/Are + suj + V-ing?", "Acciones ocurriendo ahora mismo, situaciones temporales y planes futuros confirmados (<em>arrangements</em>).<br><em>now, right now, at the moment, today, this week, tonight.</em>"],
              ["<strong>Past Simple</strong>", "+: Suj + V-ed / 2.ª columna<br>−: Suj + didn't + inf.<br>?: Did + suj + inf.?", "Acciones terminadas en un tiempo pasado definido.<br><em>yesterday, last night/week/year, in 2020, two days ago, when.</em>"],
              ["<strong>Past Continuous</strong>", "+: Suj + was/were + V-ing<br>−: Suj + wasn't/weren't + V-ing<br>?: Was/Were + suj + V-ing?", "Acción en proceso en un momento del pasado, interrumpida por un Past Simple (<em>while/as + Past Cont.; when + Past Simple</em>).<br><em>at 8 pm yesterday, all morning, while.</em>"],
              ["<strong>Present Perfect Simple</strong>", "+: Suj + have/has + participio (3.ª col.)<br>−: Suj + haven't/hasn't + participio<br>?: Have/Has + suj + participio?", "Experiencias sin fecha concreta, acciones pasadas con resultado presente o iniciadas en el pasado que continúan.<br><em>ever, never, just (acabar de), already (ya, +), yet (ya/todavía, −/?), for (durante), since (desde).</em>"],
              ["<strong>Future: Will</strong>", "+: Suj + will ('ll) + inf.<br>−: Suj + won't + inf.<br>?: Will + suj + inf.?", "Decisiones espontáneas tomadas al hablar, promesas, ofrecimientos y predicciones basadas en opiniones (<em>I think, probably</em>).<br><em>tomorrow, next month, in the future, soon.</em>"],
              ["<strong>Future: Be going to</strong>", "+: Suj + am/is/are going to + inf.<br>−: Suj + am not/isn't/aren't going to + inf.<br>?: Am/Is/Are + suj + going to + inf.?", "Planes e intenciones futuras decididas con antelación, y predicciones basadas en evidencias visibles actuales.<br><em>tonight, this weekend, next summer.</em>"]
            ]
          },
          callout: "<strong>Nota sobre Stative Verbs:</strong> Verbos de estado, sentimiento o pensamiento (<em>like, love, hate, want, need, know, understand, believe, remember, own</em>) normalmente <strong>no</strong> se usan en tiempos continuos."
        }
      ],
      alerts: [
        "Para horarios de transporte fijos (The train leaves at 8:30) usamos Present Simple.",
        "Con evidencias visuales (Look at those black clouds!) usamos siempre be going to."
      ]
    },
    {
      id: "3eso-ing-n2",
      title: "2. Verbos Modales (Modal Verbs)",
      icon: "🚦",
      summary: "Habilidad y permiso (can, could, be able to), obligación (must, have to), prohibición vs. ausencia de obligación (mustn't vs. don't have to), consejo y probabilidad.",
      sections: [
        {
          heading: "2.1. Reglas y usos de los verbos modales",
          paragraphs: [
            "Los modales son invariables (no llevan <code>-s</code> en 3.ª persona), no usan auxiliares <em>do/does/did</em> en negativa o interrogativa y siempre van seguidos de <strong>infinitivo sin to</strong>:"
          ],
          bullets: [
            "<strong>Habilidad y permiso:</strong> <code>can</code> (presente: <em>I can swim</em>), <code>could</code> (pasado o petición educada: <em>Could you help me?</em>), <code>be able to</code> (resto de tiempos: <em>I will be able to go</em>).",
            "<strong>Obligación y necesidad:</strong> <code>must</code> (obligación fuerte o norma interna) y <code>have to</code> (obligación externa impuesta; en pasado se usa <code>had to</code>).",
            "<strong>Prohibición frente a ausencia de obligación:</strong> <code>mustn't</code> significa <strong>prohibición absoluta</strong> (<em>You mustn't smoke here</em>), mientras que <code>don't / doesn't have to</code> significa <strong>no es necesario / no hace falta</strong> (<em>You don't have to come if you are tired</em>).",
            "<strong>Consejo y probabilidad:</strong> <code>should / shouldn't</code> (consejo o recomendación); <code>may / might / could</code> (posibilidad)."
          ]
        }
      ],
      alerts: [
        "Trampa clásica: en pasado de obligación nunca uses *musted → usa siempre had to."
      ]
    },
    {
      id: "3eso-ing-n3",
      title: "3. Oraciones Condicionales (Conditionals: Types 0, 1 & 2)",
      icon: "🔀",
      summary: "Zero Conditional (verdades universales), First Conditional (situaciones probables y unless) y Second Conditional (hipótesis irreales y consejos con If I were you).",
      sections: [
        {
          heading: "3.1. Tipos 0, 1 y 2",
          bullets: [
            "<strong>Zero Conditional (verdades universales y leyes científicas):</strong> <code>If + Present Simple, Present Simple</code>. <em>Ejemplo:</em> <em>If you heat ice, it melts.</em>",
            "<strong>First Conditional (situaciones reales o muy probables en el futuro):</strong> <code>If + Present Simple, will / can / must + infinitive</code>. <em>Ejemplo:</em> <em>If it rains tomorrow, we will stay at home.</em> (<code>unless = if not</code>: <em>Unless you study, you won't pass</em>).",
            "<strong>Second Conditional (situaciones imaginarias, improbables o consejos):</strong> <code>If + Past Simple, would / could + infinitive</code>. <em>Ejemplo:</em> <em>If I won the lottery, I would travel around the world.</em> Con el verbo <em>to be</em> se prefiere <code>were</code> para todas las personas: <em>If I were you, I would apologise.</em>"
          ]
        }
      ],
      alerts: [
        "Nunca pongas will ni would dentro de la cláusula introducida por If o Unless."
      ]
    },
    {
      id: "3eso-ing-n4",
      title: "4. Voz Pasiva, Relativos, Comparativos y Cuantificadores",
      icon: "🧩",
      summary: "Present & Past Simple Passive, Defining Relative Clauses (who, which, that, where, when, whose), Comparatives & Superlatives y Quantifiers.",
      sections: [
        {
          heading: "4.1. Estructuras sintácticas clave",
          bullets: [
            "<strong>La Voz Pasiva (Present & Past Simple Passive):</strong> El objeto directo de la activa pasa a sujeto paciente. Estructura: <code>Sujeto + am/is/are (presente) o was/were (pasado) + Participio pasado + (by + agente)</code>. <em>Ejemplo:</em> <em>Millions of people speak English → English is spoken by millions of people.</em>",
            "<strong>Oraciones de Relativo Especificativas (Defining Relative Clauses):</strong> Identifican exactamente de qué persona o cosa hablamos (no llevan comas): <code>who / that</code> (personas), <code>which / that</code> (cosas o animales), <code>where</code> (lugares), <code>when</code> (tiempo) y <code>whose</code> (posesión: cuyo/a). El pronombre puede omitirse si funciona como objeto de la subordinada.",
            "<strong>Comparativos y Superlativos:</strong> Adjetivos de 1 sílaba: <em>cheap → cheaper than / the cheapest</em> (CVC duplica: <em>big → bigger</em>; -y → -ier: <em>happy → happier</em>). 2+ sílabas: <em>intelligent → more intelligent than / the most intelligent</em>. Irregulares: <em>good → better / the best; bad → worse / the worst; far → further / the furthest</em>. Igualdad: <code>as + adj + as</code>; inferioridad: <code>less + adj + than / the least + adj</code>.",
            "<strong>Cuantificadores:</strong> Contables plurales: <code>many, a few, too many, enough</code>. Incontables: <code>much, a little, too much, enough</code>. Ambos: <code>some (+), any (−/?), a lot of / lots of</code>."
          ]
        }
      ],
      alerts: [
        "Posición de enough: DELANTE de sustantivos (enough chairs) pero DETRÁS de adjetivos (tall enough)."
      ]
    },
    {
      id: "3eso-ing-n5",
      title: "5. Guía de Redacción (Writing: Opinion Essay / Email)",
      icon: "✍️",
      summary: "Estructura en tres partes y conectores esenciales de secuencia, adición, contraste, causa/consecuencia y opinión.",
      sections: [
        {
          heading: "5.1. Estructura y conectores para 3.º ESO",
          paragraphs: [
            "Todo texto escrito en 3.º de ESO debe estructurarse en tres partes claras: <strong>1. Introducción</strong> (presentar el tema), <strong>2. Desarrollo</strong> (1 o 2 párrafos con ideas y ejemplos) y <strong>3. Conclusión</strong> (resumen y opinión personal)."
          ],
          bullets: [
            "<strong>Secuencia:</strong> <em>Firstly, Secondly, Finally</em>",
            "<strong>Adición:</strong> <em>Moreover, In addition, Also</em>",
            "<strong>Contraste:</strong> <em>However, On the one hand / On the other hand, Although</em>",
            "<strong>Causa / Consecuencia:</strong> <em>Because, Therefore, As a result</em>",
            "<strong>Opinión:</strong> <em>In my opinion, I believe that</em>"
          ]
        }
      ],
      alerts: [
        "Revisa siempre la concordancia de 3.ª persona (-s), la puntuación tras conectores (However,) y evita traducciones literales del español."
      ]
    }
  ],

  examBlocks: [
    {
      id: "3eso-ing-b1",
      title: "Block 1. Mixed Verb Tenses (Present, Past, Present Perfect & Future)",
      instructions: "Complete the sentences with the correct form of the verbs in brackets:",
      items: [
        { q: "Look at those black clouds! It ___ (rain) in a few minutes.", sol: "is going to rain", check: "is going to rain", exp: "Predicción basada en evidencia visual clara → be going to." },
        { q: "While Sarah ___ (walk) to school, she ___ (find) a wallet.", sol: "was walking / found", check: "was walking / found", exp: "While + Past Continuous (acción en progreso) + Past Simple (interrupción)." },
        { q: "We ___ (live) in Málaga since 2018 and we love it here.", sol: "have lived", check: "have lived", exp: "Acción iniciada en el pasado que continúa con 'since' → Present Perfect Simple." },
        { q: "My brother usually ___ (play) basketball on Fridays, but today he ___ (study).", sol: "plays / is studying", check: "plays / is studying", exp: "'Usually' pide Present Simple (plays); 'today' como excepción temporal pide Present Continuous (is studying)." },
        { q: "___ you ever ___ (eat) Japanese food?", sol: "Have / eaten", check: "Have / eaten", exp: "Experiencia de vida con 'ever' → Present Perfect (Have you ever eaten?)." },
        { q: "Don't worry about the heavy bags. I ___ (help) you carry them!", sol: "will help ('ll help)", check: "will help", exp: "Ofrecimiento / decisión espontánea en el momento de hablar → will + infinitivo." },
        { q: "They ___ (not finish) their science project yet.", sol: "haven't finished", check: "haven't finished", exp: "'Yet' en negativa pide Present Perfect Simple: haven't finished." },
        { q: "The train to Madrid ___ (leave) at 8:30 every morning.", sol: "leaves", check: "leaves", exp: "Horario fijo de transporte → Present Simple (3.ª persona singular: leaves)." },
        { q: "What ___ you ___ (do) at 9 o'clock last night?", sol: "were / doing", check: "were / doing", exp: "Acción en proceso a una hora concreta del pasado → Past Continuous." },
        { q: "Next summer, we ___ (visit) my cousins in Dublin; we already have the tickets.", sol: "are going to visit (o are visiting)", check: "are going to visit", exp: "Plan confirmado con billetes ya comprados → be going to / Present Continuous." }
      ]
    },
    {
      id: "3eso-ing-b2",
      title: "Block 2. Modal Verbs (Ability, Obligation, Prohibition & Advice)",
      instructions: "Choose or write the correct modal verb (can, could, be able to, must, mustn't, have to, don't have to, should, shouldn't, might):",
      items: [
        { q: "You ___ use your mobile phone during the exam. It is strictly forbidden!", sol: "mustn't", check: "mustn't", exp: "Prohibición absoluta → mustn't." },
        { q: "Tomorrow is Sunday, so I ___ get up early for school.", sol: "don't have to", check: "don't have to", exp: "Ausencia de obligación (no hace falta) → don't have to." },
        { q: "You look exhausted. You ___ go to bed earlier tonight.", sol: "should", check: "should", exp: "Consejo o recomendación → should." },
        { q: "When I was five years old, I ___ ride a bike, but now I can.", sol: "couldn't", check: "couldn't", exp: "Falta de habilidad en el pasado → couldn't." },
        { q: "In Spain, drivers ___ wear a seatbelt by law.", sol: "have to / must", check: "have to", exp: "Obligación impuesta por ley → have to (o must)." },
        { q: "Take an umbrella just in case; it ___ rain later, though I'm not sure.", sol: "might / may", check: "might", exp: "Posibilidad incierta → might / may." },
        { q: "After practising for months, she will ___ play the guitar in the concert.", sol: "be able to", check: "be able to", exp: "Habilidad en futuro (tras will) → be able to (nunca *will can)." },
        { q: "Students ___ eat too much fast food if they want to stay healthy.", sol: "shouldn't", check: "shouldn't", exp: "Consejo negativo → shouldn't." },
        { q: "___ you pass me the salt, please?", sol: "Could / Can", check: "Could", exp: "Petición educada → Could / Can." },
        { q: "My father ___ work last Saturday because his company had an urgent order.", sol: "had to", check: "had to", exp: "Obligación en pasado → had to." }
      ]
    },
    {
      id: "3eso-ing-b3",
      title: "Block 3. Conditionals (Zero, First & Second Conditional)",
      instructions: "Complete the conditional sentences using the correct tense of the verbs in brackets:",
      items: [
        { q: "If you ___ (mix) red and yellow, you get orange.", sol: "mix", check: "mix", exp: "Zero Conditional (ley física/color): If + Present Simple, Present Simple." },
        { q: "If we don't hurry, we ___ (miss) the bus.", sol: "will miss", check: "will miss", exp: "First Conditional: If + Present Simple, will + infinitivo." },
        { q: "If I ___ (be) you, I would talk to the teacher about the problem.", sol: "were", check: "were", exp: "Second Conditional (consejo): con to be se usa 'were' para todas las personas." },
        { q: "She ___ (buy) a bigger house if she won the lottery.", sol: "would buy", check: "would buy", exp: "Second Conditional: would + infinitivo + if + Past Simple." },
        { q: "Unless you ___ (water) the plants, they will die.", sol: "water", check: "water", exp: "First Conditional con unless (= if not) + Present Simple afirmativo." },
        { q: "What ___ you ___ (do) if you found a diamond ring in the street?", sol: "would / do", check: "would / do", exp: "Pregunta en Second Conditional: What would you do if + Past Simple?" },
        { q: "If water reaches 100 degrees Celsius, it ___ (boil).", sol: "boils", check: "boils", exp: "Zero Conditional (ley científica): 3.ª persona singular → boils." },
        { q: "If Tom passes all his exams, his parents ___ (take) him to London.", sol: "will take", check: "will take", exp: "First Conditional: situación probable futura → will take." },
        { q: "We ___ (go) to the beach tomorrow if the weather is sunny.", sol: "will go", check: "will go", exp: "First Conditional: will go + if + Present Simple." },
        { q: "If I had more free time, I ___ (learn) how to play the piano.", sol: "would learn", check: "would learn", exp: "Second Conditional (hipótesis irreal presente): would learn." }
      ]
    },
    {
      id: "3eso-ing-b4",
      title: "Block 4. Passive Voice (Present Simple & Past Simple Passive)",
      instructions: "Rewrite these active sentences into the passive voice (omit the agent if it is unnecessary):",
      items: [
        { q: "Millions of tourists visit the Alhambra every year.", sol: "The Alhambra is visited by millions of tourists every year.", exp: "Present Simple Passive: is + visited." },
        { q: "Alexander Fleming discovered penicillin in 1928.", sol: "Penicillin was discovered by Alexander Fleming in 1928.", exp: "Past Simple Passive: was + discovered + agente relevante." },
        { q: "They grow olives and oranges in Andalusia.", sol: "Olives and oranges are grown in Andalusia.", exp: "Present Simple Passive plural (are grown); se omite 'by them'." },
        { q: "Someone stole my mountain bike yesterday afternoon.", sol: "My mountain bike was stolen yesterday afternoon.", exp: "Past Simple Passive (was stolen); se omite 'by someone'." },
        { q: "Cervantes wrote Don Quixote in the 17th century.", sol: "Don Quixote was written by Cervantes in the 17th century.", exp: "Past Simple Passive: was written + by Cervantes." },
        { q: "People speak Portuguese in Brazil.", sol: "Portuguese is spoken in Brazil.", exp: "Present Simple Passive (is spoken); se omite 'by people'." },
        { q: "The police arrested two thieves last night.", sol: "Two thieves were arrested (by the police) last night.", exp: "Past Simple Passive plural: were arrested." },
        { q: "My grandmother makes delicious chocolate cakes.", sol: "Delicious chocolate cakes are made by my grandmother.", exp: "Present Simple Passive plural: are made." },
        { q: "Gustave Eiffel designed the Eiffel Tower in Paris.", sol: "The Eiffel Tower in Paris was designed by Gustave Eiffel.", exp: "Past Simple Passive: was designed." },
        { q: "They clean the classrooms every afternoon.", sol: "The classrooms are cleaned every afternoon.", exp: "Present Simple Passive plural (are cleaned); se omite 'by them'." }
      ]
    },
    {
      id: "3eso-ing-b5",
      title: "Block 5. Defining Relative Clauses (who, which, that, where, when, whose)",
      instructions: "Join the sentences or fill in the gaps with the right relative pronoun. Put brackets around it if it can be omitted:",
      items: [
        { q: "That is the boy ___ won the national maths competition.", sol: "who / that", check: "who", exp: "Antecedente persona + función sujeto (no se puede omitir)." },
        { q: "This is the museum ___ Picasso's paintings are exhibited.", sol: "where", check: "where", exp: "Antecedente de lugar donde ocurre la acción → where." },
        { q: "The book ___ I am reading at the moment is fascinating.", sol: "(which / that)", check: "which", exp: "Objeto de la subordinada (hay sujeto 'I' detrás) → puede omitirse." },
        { q: "I have a friend ___ mother works as a pilot.", sol: "whose", check: "whose", exp: "Indica posesión («cuya madre») → whose." },
        { q: "Summer is the season ___ most people go on holiday.", sol: "when", check: "when", exp: "Antecedente temporal → when." },
        { q: "A vet is a doctor ___ looks after sick animals.", sol: "who / that", check: "who", exp: "Antecedente persona + función sujeto → who / that." },
        { q: "The laptop ___ my parents bought me is super fast.", sol: "(which / that)", check: "which", exp: "Antecedente cosa en función objeto → puede omitirse." },
        { q: "Combine: I met a girl. She speaks four languages.", sol: "I met a girl who / that speaks four languages.", exp: "Sustituimos 'She' por el pronombre relativo sujeto 'who/that'." },
        { q: "Combine: We stayed at a hotel. It was near the beach.", sol: "We stayed at a hotel which / that was near the beach.", exp: "Sustituimos 'It' por 'which/that'." },
        { q: "Combine: That is the park. We used to play football there.", sol: "That is the park where we used to play football.", exp: "Sustituimos 'there' por el adverbio relativo 'where'." }
      ]
    },
    {
      id: "3eso-ing-b6",
      title: "Block 6. Comparatives, Superlatives & Quantifiers",
      instructions: "Complete with the comparative/superlative form of the adjective or the correct quantifier (much, many, a few, a little, too, enough):",
      items: [
        { q: "Mount Everest is ___ (high) mountain in the world.", sol: "the highest", check: "the highest", exp: "Superlativo de adjetivo corto: the + adj + -est." },
        { q: "This exam was ___ (difficult) than the one we did last month.", sol: "more difficult", check: "more difficult", exp: "Comparativo de adjetivo largo: more + adj (+ than)." },
        { q: "Today is ___ (bad) day of my life! Everything went wrong.", sol: "the worst", check: "the worst", exp: "Superlativo irregular de bad → the worst." },
        { q: "My sister is not as ___ (tall) as my brother.", sol: "tall", check: "tall", exp: "En comparativa de igualdad (as + adj + as) el adjetivo va en grado positivo." },
        { q: "How ___ sugar do you take in your coffee?", sol: "much", check: "much", exp: "'Sugar' es incontable → How much." },
        { q: "There aren't ___ chairs for all the students in this room.", sol: "enough", check: "enough", exp: "'Enough' va delante del sustantivo 'chairs'." },
        { q: "I only have ___ euros left, so I can't buy that expensive jacket.", sol: "a few", check: "a few", exp: "'Euros' es contable plural → a few." },
        { q: "This coffee is ___ hot to drink right now; wait five minutes.", sol: "too", check: "too", exp: "'Too + adjetivo' indica exceso ('demasiado caliente')." },
        { q: "Learning English is ___ (good) way to communicate when travelling.", sol: "the best", check: "the best", exp: "Superlativo irregular de good → the best." },
        { q: "There were ___ people at the concert; we couldn't even move!", sol: "too many", check: "too many", exp: "'People' es contable plural + idea de exceso → too many." }
      ]
    }
  ]
};
