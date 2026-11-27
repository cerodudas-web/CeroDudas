/**
 * ============================================================================
 * AULA QUEST · DATA MODULE: 2.º ESO — LENGUA CASTELLANA Y LITERATURA (NGLE)
 * ============================================================================
 * Contenido completo extraído de los PDFs oficiales LOMLOE y NGLE de 2.º ESO:
 *  - Apuntes de Lengua Castellana y Literatura — 2.º ESO (4 temas completos en studyNotes)
 *  - Banco de Actividades Resueltas — Lengua 2.º ESO (100 ejercicios resueltos:
 *    20 Multiple Choice + 20 Spot the Mistake + 20 Gap-Fill + 20 Odd One Out +
 *    20 parejas Drag & Drop / Memory Cards).
 *
 * Compatible con file:// (sin fetch) y GitHub Pages.
 */
window.AULA_DATA = window.AULA_DATA || {};

window.AULA_DATA["2-eso-lengua"] = {
  meta: {
    key: "2-eso-lengua",
    course: "2-eso",
    courseLabel: "2.º ESO",
    subject: "lengua",
    subjectLabel: "Lengua Castellana",
    langCode: "es-ES",
    heroBadge: "🔥 2.º ESO · LENGUA CASTELLANA (NGLE) · 100 ACTIVIDADES OFICIALES",
    heroTitle: "Domina Lengua de 2.º ESO según la NGLE con 100 retos",
    heroDesc: "Estudia Parasíntesis, Perífrasis y valores de «se», Sintaxis NGLE (CD, CI, CRV, Atr, CC, CAg), Ortografía avanzada (puntuación y leísmo/laísmo) y Métrica/Literatura con apuntes y 100 ejercicios resueltos.",
    labels: {
      block1Name: "Desafío de Lengua (NGLE)",
      block1Sub: "4 temas oficiales de 2.º ESO + 10 mecánicas dinámicas",
      block1Tags: ["Parasíntesis y «se»", "Sintaxis NGLE", "Puntuación y Laísmo", "Métrica y Figuras"],
      block1MenuTitle: "Elige un tema de Lengua (2.º ESO · NGLE)",
      block1MenuSub: "Selecciona una mecánica o deja «Mezcla Dinámica» y pulsa un tema. Abre «📖 Apuntes» para consultar tablas NGLE y alertas de examen.",
      block2Name: "Arena de Conceptos y Pruebas",
      block2Sub: "20 parejas oficiales + 20 Palabra Intrusa + Ahorcado y Dictado",
      block2Tags: ["Memory 3D y Arrastra", "20 Palabra Intrusa", "Ahorcado ❤️", "Dictado 🔊"],
      block2MenuTitle: "Arena de Conceptos y Pruebas (2.º ESO)",
      block2MenuSub: "Domina las 20 parejas oficiales de definiciones/pruebas y los 20 retos de Palabra Intrusa de 2.º ESO.",
      infiniteName: "Modo Infinito",
      infiniteSub: "Alterna los 16 juegos de Lengua 2.º ESO sin repetir",
      pairLeftTitle: "Concepto (arrastra o toca)",
      pairRightTitle: "Definición o prueba (suelta aquí)",
      langTagA: "CONCEPTO",
      langTagB: "PRUEBA",
      listenPrompt: "Pulsa para escuchar el término en español y selecciónalo o escríbelo correctamente (¡atención a las tildes!):",
      hangmanHintPrefix: "Definición o prueba",
      scrambleHintPrefix: "Pista del concepto",
      mechanics: {
        "gap-fill": { label: "1. Completa el Hueco", icon: "✍️", desc: "20 retos sintaxis/morf." },
        "multiple-choice": { label: "2. Test Rápido NGLE", icon: "🎯", desc: "20 preguntas de examen" },
        "sentence-scramble": { label: "3. Ordena la Oración", icon: "🧱", desc: "Construye la sintaxis" },
        "spot-mistake": { label: "4. Caza el Error", icon: "🔍", desc: "20 errores normativos" },
        "true-false": { label: "5. Verdadero o Falso", icon: "⚖️", desc: "¿Normativa o error?" },
        "match-halves": { label: "6. Une Reglas y Pruebas", icon: "🔗", desc: "Conecta concepto y prueba" },
        "verb-sprint": { label: "7. Sprint Verbal ⏱️", icon: "⚡", desc: "Conjuga en 15 segundos" },
        "time-expression": { label: "8. Conector y Nexo", icon: "🕰️", desc: "Elige el conector ideal" },
        "comp-sup-builder": { label: "9. Taller Morfológico", icon: "📏", desc: "Parasíntesis y diacrítica" },
        "modal-scenarios": { label: "10. Trampas de Examen", icon: "🚦", desc: "Puntuación, laísmo y «se»" },
        "memory-cards": { label: "11. Memory 3D", icon: "🃏", desc: "20 parejas en 3D" },
        "drag-drop": { label: "12. Arrastra y Une", icon: "🧲", desc: "Asocia concepto y prueba" },
        "odd-one-out": { label: "13. Palabra Intrusa", icon: "🕵️", desc: "20 retos oficiales" },
        "hangman": { label: "14. Ahorcado", icon: "❤️", desc: "Adivina letra a letra" },
        "word-scramble": { label: "15. Anagrama", icon: "🔤", desc: "Ordena las letras" },
        "listening-challenge": { label: "16. Dictado Express 🎧", icon: "🔊", desc: "Escucha en español" }
      }
    }
  },

  grammarTopics: [
    {
      id: "morfologia-avanzada-2eso",
      title: "Tema 1. Morfología avanzada: parasíntesis, perífrasis y valores de «se»",
      shortDesc: "Estructura de la palabra, parasíntesis, perífrasis verbales y valores de «se»",
      icon: "⚙️",
      studyNotes: {
        summary: "Profundizamos en la <strong>estructura de la palabra</strong> (lexema, morfemas flexivos y derivativos), la <strong>parasíntesis</strong>, las <strong>perífrasis verbales</strong> como núcleo único y los <strong>valores del pronombre «se»</strong> en 2.º ESO.",
        tables: [
          {
            title: "Estructura de la palabra y parasíntesis",
            headers: ["Concepto", "Explicación y ejemplos"],
            rows: [
              ["<strong>Lexema / raíz</strong>", "Aporta el significado léxico nuclear (<em>mar-, libr-</em>)."],
              ["<strong>Morfemas flexivos</strong>", "Indican género, número y desinencias verbales."],
              ["<strong>Morfemas derivativos</strong>", "<strong>Prefijos</strong> delante (no cambian categoría: <em>deshacer</em>) y <strong>sufijos</strong> detrás (suelen cambiarla: <em>rápido → rápidamente</em>)."],
              ["<strong>Parasíntesis</strong>", "Añade prefijo y sufijo <strong>simultáneamente</strong> sin que existan por separado ni prefijo+lexema ni lexema+sufijo (<em>envejecer</em>: no existen *enveje ni *vejecer; <em>aterrizar</em>: no existen *aterri ni *terrizar)."]
            ]
          },
          {
            title: "Perífrasis verbales y valores de «se»",
            headers: ["Clasificación", "Estructura / Valor y ejemplos"],
            rows: [
              ["<strong>Perífrasis de obligación</strong>", "<em>tener que + inf., deber + inf., haber de + inf.</em> (<em>Tienes que estudiar</em>)."],
              ["<strong>Perífrasis de probabilidad</strong>", "<em>deber de + inf.</em> (<em>Deben de ser las cinco</em>)."],
              ["<strong>Perífrasis aspectuales</strong>", "<em>empezar a / ponerse a + inf.</em> (incoativa), <em>estar + gerundio</em> (durativa), <em>llevar + participio</em> (resultativa)."],
              ["<strong>Valores de «se» en 2.º ESO</strong>", "<strong>Variante de CI</strong> (<em>le/les</em> ante <em>lo/la/los/las</em>: <em>Se lo dije</em>); <strong>reflexivo</strong> (<em>Pedro se peina</em> = a sí mismo); <strong>recíproco</strong> (<em>Ana y Luis se abrazaron</em> = mutuamente); <strong>dativo concordado o ético</strong> (<em>Se comió toda la sopa</em>)."]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: No confundas una perífrasis («Voy a salir ahora» = futuro próximo) con un verbo de movimiento + complemento («Voy a la biblioteca»)."
        ]
      },
      questions: [
        { sentence: "En «Mis primos se escriben cartas todos los meses», el valor de «se» es: ___", keyword: "acción mutua: el uno al otro", options: ["Recíproco", "Reflexivo", "Variante de CI", "Impersonal"], correct: 0, base: "Recíproco", ruleTitle: "«Se» recíproco", explanation: "Indica una acción mutua («el uno al otro»)." },
        { sentence: "En «Se lo advertí ayer por la tarde», «se» funciona como: ___", keyword: "sustituye a «le» delante de «lo»", options: ["Variante de CI (le/les)", "Reflexivo", "Recíproco", "Dativo"], correct: 0, base: "Variante de CI", ruleTitle: "Variante de CI (le/les)", explanation: "Delante de los pronombres «lo, la, los, las», el CI «le/les» se transforma en «se»." },
        { sentence: "En «Carlos se lava los dientes después de comer», «se» es: ___", keyword: "acción sobre sí mismo; «los dientes» es CD", options: ["Pronombre reflexivo (CI)", "Recíproco", "Variante de le", "Parte del verbo"], correct: 0, base: "Pronombre reflexivo (CI)", ruleTitle: "«Se» reflexivo con función de CI", explanation: "La acción recae sobre sí mismo y, al haber ya CD («los dientes»), el pronombre «se» funciona como CI." },
        { sentence: "La palabra «envejecer» se ha formado por: ___", keyword: "en- y -ecer simultáneamente", options: ["Parasíntesis", "Prefijación", "Composición", "Acronimia"], correct: 0, base: "Parasíntesis", ruleTitle: "Parasíntesis", explanation: "Añade «en-» y «-ecer» simultáneamente sin que existan *enveje ni *vejecer." },
        { sentence: "¿Cuál de estas construcciones es una perífrasis verbal de obligación? ___", keyword: "núcleo único obligativo", options: ["Tienes que repasar el tema", "Voy a la biblioteca", "Quiero un helado", "Deben de ser las seis"], correct: 0, base: "Tienes que repasar el tema", ruleTitle: "Perífrasis de obligación", explanation: "«Tener que + infinitivo» forma un único núcleo verbal con valor obligativo." },
        { sentence: "En «Deben de ser las cuatro de la tarde», la perífrasis expresa: ___", keyword: "deber de + infinitivo", options: ["Probabilidad o suposición", "Obligación", "Acción acabada", "Inicio"], correct: 0, base: "Probabilidad o suposición", ruleTitle: "Perífrasis de probabilidad", explanation: "«Deber de + infinitivo» indica conjetura, cálculo o probabilidad." }
      ]
    },
    {
      id: "sintaxis-ngle-2eso",
      title: "Tema 2. Sintaxis de la oración simple: grupos y funciones (NGLE)",
      shortDesc: "Grupos sintácticos (GN, GAdj, GAdv, GPrep, GV) y funciones: Atr, CD, CI, CRV, CC, CAg",
      icon: "🔬",
      studyNotes: {
        summary: "Según la <strong>NGLE</strong>, los <strong>grupos sintácticos</strong> se nombran según su núcleo: <strong>Grupo Nominal (GN)</strong> (<em>las nuevas normas</em>), <strong>Grupo Adjetival (GAdj)</strong> (<em>muy cansado</em>), <strong>Grupo Adverbial (GAdv)</strong> (<em>bastante lejos</em>), <strong>Grupo Preposicional (GPrep)</strong> (enlace + término: <em>en el patio</em>) y <strong>Grupo Verbal (GV)</strong>.",
        tables: [
          {
            title: "Funciones sintácticas y pruebas de reconocimiento (NGLE)",
            headers: ["Función sintáctica", "Pruebas de reconocimiento (NGLE)", "Ejemplo resuelto"],
            rows: [
              ["<strong>Atributo (Atr)</strong>", "Con <em>ser, estar, parecer</em>. Concuerda con el sujeto y se sustituye por el pronombre neutro <strong>lo</strong>.", "<em>El coche es rápido → Lo es.</em>"],
              ["<strong>Complemento Directo (CD)</strong>", "Se sustituye por <strong>lo, la, los, las</strong> y pasa a ser <strong>Sujeto Paciente</strong> al transformar a voz pasiva.", "<em>Leí el libro → Lo leí / El libro fue leído.</em>"],
              ["<strong>Complemento Indirecto (CI)</strong>", "Destinatario; se sustituye por <strong>le, les</strong> (o <strong>se</strong> ante <em>lo/la/los/las</em>) y no cambia en pasiva.", "<em>Entregó el paquete a su madre → Le entregó el paquete.</em>"],
              ["<strong>Comp. de Régimen Verbal (CRV)</strong>", "GPrep exigido por el verbo. Se sustituye por pronombre tónico conservando la preposición.", "<em>Confío en tu palabra → Confío en ello.</em>"],
              ["<strong>Comp. Circunstancial (CC)</strong>", "Indica lugar, tiempo, modo, causa, finalidad, instrumento o compañía. Suele ser eliminable.", "<em>Llegamos ayer en tren</em> (CCT / CCInstr)."],
              ["<strong>Comp. Agente (CAg)</strong>", "En oraciones pasivas, señala quién realiza la acción; va introducido por <strong>por</strong>.", "<em>La obra fue inaugurada por el alcalde.</em>"]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: No llames CD a un grupo con «a» que en realidad es CI («Dieron un premio a los ganadores» → «Les dieron un premio»; el CD es «un premio»)."
        ]
      },
      questions: [
        { sentence: "En «Entregamos los exámenes corregidos a los alumnos», «los exámenes corregidos» es: ___", keyword: "se sustituye por «los» y pasa a sujeto en pasiva", options: ["CD", "CI", "Atributo", "CRV"], correct: 0, base: "CD", ruleTitle: "Complemento Directo (CD)", explanation: "Se sustituye por «los» («Los entregamos») y pasa a Sujeto Paciente en pasiva." },
        { sentence: "En «Entregamos los exámenes corregidos a los alumnos», «a los alumnos» es: ___", keyword: "destinatario sustituible por «les»", options: ["CI", "CD", "CCL", "CRV"], correct: 0, base: "CI", ruleTitle: "Complemento Indirecto (CI)", explanation: "Indica el destinatario y se sustituye por «les» («Les entregamos los exámenes»)." },
        { sentence: "En «Confío plenamente en tus posibilidades», «en tus posibilidades» es: ___", keyword: "preposición exigida por «confiar en»", options: ["CRV", "CCL", "CCM", "CD"], correct: 0, base: "CRV", ruleTitle: "Complemento de Régimen Verbal (CRV)", explanation: "El verbo «confiar» exige la preposición «en» («Confío en ello»)." },
        { sentence: "En «Tus abuelos parecen muy satisfechos», «muy satisfechos» es: ___", keyword: "verbo copulativo; sustituible por «lo»", options: ["Atributo", "CCM", "CD", "CRV"], correct: 0, base: "Atributo", ruleTitle: "Atributo (Atr)", explanation: "Acompaña al verbo copulativo «parecer» y se sustituye por «lo» («Lo parecen»)." },
        { sentence: "En «El incendio fue extinguido por los bomberos», «por los bomberos» es: ___", keyword: "realiza la acción en voz pasiva", options: ["CAg", "CCCausa", "CRV", "CCM"], correct: 0, base: "CAg", ruleTitle: "Complemento Agente (CAg)", explanation: "En voz pasiva, el grupo introducido por «por» que realiza la acción es el Complemento Agente." },
        { sentence: "¿Cuál es el núcleo del GPrep «desde la ventana de mi cuarto»? ___", keyword: "estructura binaria NGLE", options: ["No tiene núcleo (enlace + término)", "Desde", "Ventana", "Cuarto"], correct: 0, base: "No tiene núcleo", ruleTitle: "Grupo Preposicional (NGLE)", explanation: "En la NGLE el GPrep tiene estructura binaria: enlace (preposición) + término." },
        { sentence: "En «Acuérdate de traer el libro mañana», «de traer el libro» es: ___", keyword: "exigido por «acordarse de»", options: ["CRV", "CD", "CI", "CCT"], correct: 0, base: "CRV", ruleTitle: "CRV con «acordarse de»", explanation: "El verbo pronominal «acordarse» rige obligatoriamente la preposición «de» -> CRV." },
        { sentence: "En «El paquete llegó ayer por correo urgente», «por correo urgente» es: ___", keyword: "oración en voz activa", options: ["CC de Modo / Medio", "CAg", "CRV", "CD"], correct: 0, base: "CC de Modo / Medio", ruleTitle: "No es CAg en voz activa", explanation: "Al estar el verbo en voz activa («llegó»), no puede ser Complemento Agente: es CC de Modo / Medio." }
      ]
    },
    {
      id: "ortografia-normativa-2eso",
      title: "Tema 3. Ortografía y normativa avanzada",
      shortDesc: "Puntuación (coma, punto y coma, dos puntos), tilde diacrítica y leísmo/laísmo/loísmo",
      icon: "🛡️",
      studyNotes: {
        summary: "Dominamos la <strong>puntuación esencial</strong> (coma, punto y coma y dos puntos), los pares de <strong>tilde diacrítica adicional</strong> (<em>más/mas, aún/aun</em>) y el uso normativo de pronombres para evitar el <strong>laísmo y el loísmo</strong>.",
        tables: [
          {
            title: "Puntuación, tilde diacrítica y norma pronominal",
            headers: ["Bloque normativo", "Reglas clave y ejemplos"],
            rows: [
              ["<strong>La coma (,)</strong>", "Separa elementos de una enumeración, aísla vocativos (<em>Luis, ven aquí</em>) y encierra incisos (<em>Mi primo, que vive en Granada, llega hoy</em>)."],
              ["<strong>Punto y coma (;) y dos puntos (:)</strong>", "El <strong>punto y coma (;)</strong> separa enumeraciones complejas con comas internas (o antecede a conectores como <em>sin embargo</em>). Los <strong>dos puntos (:)</strong> introducen enumeraciones explicativas, citas textuales o conclusiones."],
              ["<strong>Tilde diacrítica adicional</strong>", "<strong>más</strong> (cantidad: <em>Quiero más tiempo</em>) / <strong>mas</strong> (= pero: <em>Lo intentó, mas no pudo</em>); <strong>aún</strong> (= todavía: <em>Aún no ha llegado</em>) / <strong>aun</strong> (= incluso: <em>Aun los expertos dudaron</em>)."],
              ["<strong>Leísmo, laísmo y loísmo</strong>", "Norma estándar: <strong>lo, la, los, las</strong> para el <strong>CD</strong> y <strong>le, les</strong> para el <strong>CI</strong>. El <strong>laísmo</strong> (<em>*La dije la verdad</em>) y el <strong>loísmo</strong> (<em>*Lo di un regalo</em>) son siempre incorrectos."]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: Nunca separes el sujeto y el verbo con una coma suelta (*Los alumnos de 2.º ESO, aprobaron → incorrecto)."
        ]
      },
      questions: [
        { sentence: "¿Qué oración contiene un caso de laísmo incorrecto? ___", keyword: "destinatario de «decir» exige «Le dije»", options: ["La dije que viniera pronto", "La vi en el parque", "La llamé ayer", "La saludé"], correct: 0, base: "La dije que viniera pronto", ruleTitle: "Laísmo incorrecto", explanation: "Con «decir», la persona destinataria es CI y exige «le»: «Le dije que viniera pronto»." },
        { sentence: "«___ (Aún / Aun) no han publicado las notas finales.»", keyword: "equivale a «todavía»", options: ["Aún", "Aun", "Aùn", "Ahún"], correct: 0, base: "Aún", ruleTitle: "Tilde en «aún» (= todavía)", explanation: "Cuando «aún» puede sustituirse por «todavía» lleva siempre tilde." },
        { sentence: "«___ (Aún / Aun) sin estudiar mucho, aprobó el examen.»", keyword: "equivale a «incluso»", options: ["Aun", "Aún", "Aùn", "Ahun"], correct: 0, base: "Aun", ruleTitle: "«Aun» sin tilde (= incluso)", explanation: "Cuando equivale a «incluso» o «ni siquiera» se escribe sin tilde." },
        { sentence: "«A mi amiga ___ regalaron un reloj.»", keyword: "CI femenino (evita el laísmo)", options: ["le", "la", "lo", "las"], correct: 0, base: "le", ruleTitle: "CI siempre con le / les", explanation: "«A mi amiga» es el destinatario (CI), por lo que corresponde «le»." }
      ]
    },
    {
      id: "literatura-metrica-2eso",
      title: "Tema 4. Literatura: géneros, métrica y figuras retóricas",
      shortDesc: "Lírica, narrativa y drama; sinalefa, ley del acento final, rima y figuras retóricas",
      icon: "✨",
      studyNotes: {
        summary: "Repasamos los <strong>tres grandes géneros literarios</strong>, el cómputo de sílabas en <strong>métrica básica</strong> (sinalefa, ley del acento final y tipos de rima) y las <strong>figuras retóricas</strong> fundamentales de 2.º ESO.",
        tables: [
          {
            title: "Géneros literarios y métrica básica",
            headers: ["Bloque", "Claves y ejemplos"],
            rows: [
              ["<strong>Géneros literarios</strong>", "<strong>Lírica</strong> (sentimientos y subjetividad, habitualmente en verso), <strong>Narrativa</strong> (narrador, personajes, espacio y tiempo: <em>cuento, novela, leyenda</em>) y <strong>Dramática o teatral</strong> (diálogos y acotaciones para representación)."],
              ["<strong>Sinalefa y ley del acento final</strong>", "<strong>Sinalefa</strong>: unión de vocal final de palabra + vocal inicial de la siguiente. <strong>Ley del acento final</strong>: palabra <strong>aguda (+1)</strong>, <strong>llana (0)</strong>, <strong>esdrújula (-1)</strong>. Arte menor (≤ 8 sílabas) vs. arte mayor (≥ 9 sílabas)."],
              ["<strong>Tipos de rima</strong>", "<strong>Consonante</strong>: coinciden vocales y consonantes desde la última vocal tónica (<em>ventana / campana</em>). <strong>Asonante</strong>: coinciden solo las vocales (<em>mesa / vela</em>)."]
            ]
          },
          {
            title: "Figuras retóricas esenciales",
            headers: ["Figura", "Definición y ejemplo"],
            rows: [
              ["<strong>Símil</strong>", "Comparación con nexo <em>como, cual, parece</em>: <em>ojos como estrellas</em>."],
              ["<strong>Metáfora</strong>", "Identificación directa sin nexo: <em>las perlas de tu boca</em>."],
              ["<strong>Personificación</strong>", "Cualidades humanas a seres inanimados: <em>el viento susurraba</em>."],
              ["<strong>Hipérbole</strong>", "Exageración expresiva: <em>me comería un elefante</em>."],
              ["<strong>Aliteración</strong>", "Repetición de sonidos: <em>el ruido con que rueda la ronca tempestad</em>."]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: Si aparece la palabra «como» o «parece» estableciendo una comparación, es símil, nunca metáfora."
        ]
      },
      questions: [
        { sentence: "El verso «Y todo un coro infantil» (7 sílabas) es de arte: ___", keyword: "hasta 8 sílabas = arte menor", options: ["Menor (heptasílabo)", "Mayor (endecasílabo)", "Mayor (alejandrino)", "Menor (octosílabo)"], correct: 0, base: "Menor (heptasílabo)", ruleTitle: "Versos de arte menor", explanation: "Los versos de hasta 8 sílabas son de arte menor; con 7 sílabas es heptasílabo." },
        { sentence: "Si un verso acaba en palabra esdrújula, al contar sus sílabas métricas: ___", keyword: "aguda +1, llana 0, esdrújula -1", options: ["Se resta 1", "Se suma 1", "Se queda igual", "Se suman 2"], correct: 0, base: "Se resta 1", ruleTitle: "Ley del acento final", explanation: "Si la última palabra es esdrújula se resta una sílaba métrica (-1)." },
        { sentence: "La unión de la vocal final de una palabra con la inicial de la siguiente en un verso se llama: ___", keyword: "licencia métrica fundamental", options: ["Sinalefa", "Hiato", "Sinéresis", "Diéresis"], correct: 0, base: "Sinalefa", ruleTitle: "Sinalefa", explanation: "La sinalefa une en una sola sílaba métrica la vocal final y la inicial contiguas." },
        { sentence: "Cuando en la rima coinciden únicamente las vocales desde la última vocal tónica, es: ___", keyword: "ejemplo: cielo / viento", options: ["Asonante", "Consonante", "Libre", "Blanca"], correct: 0, base: "Asonante", ruleTitle: "Rima asonante", explanation: "En la rima asonante solo coinciden los sonidos vocálicos desde la última sílaba tónica." },
        { sentence: "En «El viento susurraba entre los pinos», encontramos una: ___", keyword: "acción humana a la naturaleza", options: ["Personificación", "Hipérbole", "Metáfora", "Comparación"], correct: 0, base: "Personificación", ruleTitle: "Personificación", explanation: "Atribuye la acción humana de susurrar a un elemento natural (el viento)." }
      ]
    }
  ],

  engineBanks: {
    mode: "es-lengua",

    // MODALIDAD 2 DEL PDF: 20 SPOT THE MISTAKE COMPLETOS
    curatedMistakes: [
      { topicId: "ortografia-normativa-2eso", tokens: ["Los", "estudiantes", "de", "segundo", "curso,", "aprobaron", "todos."], badIndex: 4, fix: "curso", rule: "Nunca se debe separar el sujeto y el verbo con una coma suelta." },
      { topicId: "ortografia-normativa-2eso", tokens: ["Cuando", "vi", "a", "Marta", "en", "la", "estación,", "la", "di", "tu", "carta."], badIndex: 7, fix: "le", rule: "Laísmo incorrecto en CI femenino: el destinatario de «dar» exige «le»." },
      { topicId: "ortografia-normativa-2eso", tokens: ["Aún", "los", "jugadores", "más", "veteranos", "fallaron", "aquel", "penalti."], badIndex: 0, fix: "Aun", rule: "Cuando «aun» equivale a «incluso» se escribe sin tilde." },
      { topicId: "ortografia-normativa-2eso", tokens: ["No", "ha", "llegado", "aun", "el", "paquete", "que", "pedimos."], badIndex: 3, fix: "aún", rule: "Cuando «aún» equivale a «todavía» lleva tilde diacrítica." },
      { topicId: "ortografia-normativa-2eso", tokens: ["Quiero", "mas", "tiempo", "para", "terminar", "la", "redacción."], badIndex: 1, fix: "más", rule: "«Más» como adverbio de cantidad lleva tilde diacrítica." },
      { topicId: "ortografia-normativa-2eso", tokens: ["A", "Juan", "lo", "entregaron", "el", "trofeo", "al", "final", "del", "torneo."], badIndex: 2, fix: "le", rule: "Loísmo incorrecto en CI masculino: corresponde «le»." },
      { topicId: "ortografia-normativa-2eso", tokens: ["Habían", "muchas", "personas", "esperando", "en", "la", "puerta."], badIndex: 0, fix: "Había", rule: "El verbo «haber» impersonal va siempre en singular: Había." },
      { topicId: "ortografia-normativa-2eso", tokens: ["Detrás", "mío", "había", "un", "señor", "muy", "alto."], badIndex: 1, fix: "de mí", rule: "Tras adverbios como detrás, delante o encima va preposición + pronombre: detrás de mí." },
      { topicId: "sintaxis-ngle-2eso", tokens: ["Me", "acuerdo", "perfectamente", "que", "ayer", "tuvimos", "reunión."], badIndex: 3, fix: "de que", rule: "Queísmo: «acordarse de» exige siempre la preposición «de» (CRV)." },
      { topicId: "sintaxis-ngle-2eso", tokens: ["Pienso", "de que", "deberíamos", "salir", "media", "hora", "antes."], badIndex: 1, fix: "que", rule: "Dequeísmo incorrecto: con «pensar» se usa «que» sin preposición («Pienso que...»)." },
      { topicId: "ortografia-normativa-2eso", tokens: ["La", "gente", "llegaron", "muy", "cansadas", "del", "viaje."], badIndex: 2, fix: "llegó", rule: "«La gente» es sujeto singular -> el verbo debe concordar en singular: llegó." },
      { topicId: "morfologia-avanzada-2eso", tokens: ["Ayer", "trajieron", "todas", "las", "cajas", "nuevas", "al", "almacén."], badIndex: 1, fix: "trajeron", rule: "El pretérito perfecto simple irregular de «traer» es «trajeron» (sin i)." },
      { topicId: "morfologia-avanzada-2eso", tokens: ["Si", "no", "caberíamos", "todos", "en", "el", "coche,", "iremos", "en", "tren."], badIndex: 2, fix: "cabríamos", rule: "El condicional irregular de «caber» es «cabríamos»." },
      { topicId: "ortografia-normativa-2eso", tokens: ["Mi", "hermana,", "que", "estudia", "Medicina", "en", "Madrid", "llega", "hoy."], badIndex: 6, fix: "Madrid,", rule: "Hay que cerrar el inciso explicativo con una segunda coma: «Madrid,»." },
      { topicId: "ortografia-normativa-2eso", tokens: ["Los", "ingredientes", "son,", "harina,", "huevos", "y", "leche."], badIndex: 2, fix: "son:", rule: "Antes de una enumeración anunciada van dos puntos: «son:»." },
      { topicId: "ortografia-normativa-2eso", tokens: ["A", "mis", "padres", "les", "encantó", "las", "fotos", "de", "las", "vacaciones."], badIndex: 4, fix: "encantaron", rule: "El sujeto «las fotos» es plural -> debe concordar en plural: encantaron." },
      { topicId: "ortografia-normativa-2eso", tokens: ["No", "se", "lo", "digas", "a", "nadie,", "porfavor."], badIndex: 6, fix: "por favor", accepts: ["por favor."], rule: "La locución «por favor» se escribe siempre en dos palabras." },
      { topicId: "ortografia-normativa-2eso", tokens: ["Hizo", "tanto", "frío", "anoche", "que", "se", "heló", "las", "tuberías."], badIndex: 6, fix: "helaron", rule: "El sujeto «las tuberías» es plural -> el verbo debe ir en plural: helaron." },
      { topicId: "ortografia-normativa-2eso", tokens: ["El", "equipo", "ganó", "el", "partido,", "sin", "embargo", "no", "se", "clasificó."], badIndex: 4, fix: "partido;", rule: "Delante del conector «sin embargo» en oraciones extensas corresponde punto y coma: «partido;»." },
      { topicId: "morfologia-avanzada-2eso", tokens: ["Andé", "durante", "tres", "horas", "buscando", "la", "dirección."], badIndex: 0, fix: "Anduve", rule: "El pretérito perfecto simple fuerte de «andar» es «Anduve» (nunca «Andé»)." }
    ],

    // MODALIDAD 3 DEL PDF: 20 GAP-FILL COMPLETOS
    gapFillItems: [
      { topicId: "sintaxis-ngle-2eso", sentence: "Sustituye el CD: «Compramos las entradas ayer» → «___ compramos ayer.»", keyword: "pronombre de CD femenino plural", base: "CD", answer: "Las", rule: "«Las entradas» es CD femenino plural -> se sustituye por «Las»." },
      { topicId: "sintaxis-ngle-2eso", sentence: "Sustituye el CI: «Escribí un mensaje a mi prima» → «___ escribí un mensaje.»", keyword: "pronombre de CI singular", base: "CI", answer: "Le", rule: "«A mi prima» es el destinatario (CI) -> se sustituye por «Le»." },
      { topicId: "sintaxis-ngle-2eso", sentence: "Sustituye CD + CI: «Entregué el libro a Laura» → «___ entregué.»", keyword: "variante «se» + CD «lo» (2 pronombres)", base: "CD + CI", answer: "Se lo", accepts: ["se lo"], rule: "Ante «lo» (CD), el CI «le» cambia a «Se» -> «Se lo entregué»." },
      { topicId: "sintaxis-ngle-2eso", sentence: "Sustituye el Atributo: «Tu hermano parece muy cansado» → «Tu hermano ___ parece.»", keyword: "pronombre neutro", base: "Atributo", answer: "lo", rule: "Todo atributo se sustituye por el pronombre neutro «lo»." },
      { topicId: "sintaxis-ngle-2eso", sentence: "Sustituye el CRV: «Nos arrepentimos de nuestra decisión» → «Nos arrepentimos de ___.»", keyword: "pronombre tónico neutro", base: "CRV", answer: "ello", rule: "El CRV se sustituye por un pronombre tónico conservando la preposición: «de ello»." },
      { topicId: "sintaxis-ngle-2eso", sentence: "Pasa a pasiva identificando el CAg: «Los bomberos apagaron el fuego» → «El fuego fue apagado ___.»", keyword: "preposición por + agente", base: "CAg", answer: "por los bomberos", rule: "El sujeto agente de la activa pasa a Complemento Agente introducido por «por»." },
      { topicId: "morfologia-avanzada-2eso", sentence: "Forma el verbo parasintético derivado de tierra: ___.", keyword: "a- + terr- + -izar", base: "tierra", answer: "aterrizar", rule: "«Aterrizar» es parasintético (no existen *aterri ni *terrizar)." },
      { topicId: "morfologia-avanzada-2eso", sentence: "Forma el verbo parasintético derivado de gordo: ___.", keyword: "en- + gord- + -ar", base: "gordo", answer: "engordar", rule: "«Engordar» añade simultáneamente prefijo en- y sufijo -ar." },
      { topicId: "morfologia-avanzada-2eso", sentence: "Forma el verbo parasintético derivado de loco: ___.", keyword: "en- + loqu- + -ecer", base: "loco", answer: "enloquecer", rule: "«Enloquecer» es parasintético: prefijo en- + lexema + sufijo -ecer." },
      { topicId: "morfologia-avanzada-2eso", sentence: "Perífrasis de probabilidad (deber): «No contesta; ___ (estar) durmiendo.»", keyword: "deber de + infinitivo", base: "deber de + estar", answer: "debe de estar", rule: "La perífrasis de probabilidad se construye con «deber de + infinitivo»." },
      { topicId: "ortografia-normativa-2eso", sentence: "Pronombre adecuado: «A mi amiga ___ regalaron un reloj.»", keyword: "evita el laísmo", base: "CI femenino", answer: "le", rule: "«A mi amiga» es CI -> siempre «le»." },
      { topicId: "ortografia-normativa-2eso", sentence: "Completa con aún o aun: «___ no han publicado las notas finales.»", keyword: "equivale a «todavía»", base: "aún / aun", answer: "Aún", rule: "«Aún» con tilde equivale a «todavía»." },
      { topicId: "ortografia-normativa-2eso", sentence: "Completa con aún o aun: «___ sin estudiar mucho, aprobó el examen.»", keyword: "equivale a «incluso»", base: "aún / aun", answer: "Aun", rule: "«Aun» sin tilde equivale a «incluso»." },
      { topicId: "sintaxis-ngle-2eso", sentence: "Función sintáctica de «en mi primo» en «Confío en mi primo»: ___.", keyword: "sigla o nombre completo", base: "función NGLE", answer: "CRV", accepts: ["Complemento de Régimen Verbal", "Complemento de Régimen", "CRég"], rule: "«Confiar en» exige la preposición «en» -> CRV (Complemento de Régimen Verbal)." },
      { topicId: "sintaxis-ngle-2eso", sentence: "Función sintáctica de «muy rápido» en «El atleta corrió muy rápido»: ___.", keyword: "verbo predicativo (correr)", base: "función NGLE", answer: "CCM", accepts: ["Complemento Circunstancial de Modo", "CC de Modo"], rule: "Con el verbo predicativo «corrió», indica cómo corrió -> CCM (Complemento Circunstancial de Modo)." },
      { topicId: "sintaxis-ngle-2eso", sentence: "Función sintáctica de «muy rápido» en «El atleta es muy rápido»: ___.", keyword: "verbo copulativo (ser)", base: "función NGLE", answer: "Atributo", accepts: ["Atr"], rule: "Con el verbo copulativo «ser» es Atributo («El atleta lo es»)." },
      { topicId: "literatura-metrica-2eso", sentence: "Cómputo silábico: Un verso de 10 sílabas terminado en aguda mide ___ sílabas métricas.", keyword: "ley del acento final (+1)", base: "10 + 1", answer: "11", accepts: ["once"], rule: "Cuando el verso termina en palabra aguda se suma 1 sílaba: 10 + 1 = 11." },
      { topicId: "literatura-metrica-2eso", sentence: "Cómputo silábico: Un verso de 12 sílabas terminado en esdrújula mide ___ sílabas métricas.", keyword: "ley del acento final (-1)", base: "12 - 1", answer: "11", accepts: ["once"], rule: "Cuando el verso termina en palabra esdrújula se resta 1 sílaba: 12 - 1 = 11." },
      { topicId: "morfologia-avanzada-2eso", sentence: "En «Mis amigos se saludaron en el patio», el valor de «se» es ___.", keyword: "acción mutua", base: "valor de «se»", answer: "recíproco", accepts: ["pronombre recíproco"], rule: "Se saludan unos a otros (mutuamente) -> valor recíproco." },
      { topicId: "sintaxis-ngle-2eso", sentence: "En «El puente fue diseñado por un arquitecto», el sujeto paciente es ___.", keyword: "quien recibe la acción", base: "sujeto paciente", answer: "El puente", accepts: ["puente"], rule: "En esta oración pasiva, «El puente» es el sujeto paciente que concuerda con «fue diseñado»." }
    ],

    // MODALIDAD 4 DEL PDF: 20 ODD ONE OUT COMPLETOS
    oddOneOutItems: [
      { words: ["Ser", "estar", "parecer", "vivir"], intruder: "vivir", icon: "⚡", rule: "Es verbo predicativo; los demás son copulativos." },
      { words: ["Lo", "la", "los", "le"], intruder: "le", icon: "🎯", rule: "Es pronombre de CI; los demás son de CD." },
      { words: ["Aterrizar", "envejecer", "enloquecer", "submarino"], intruder: "submarino", icon: "⚙️", rule: "Es palabra prefijada/derivada; las demás son parasintéticas." },
      { words: ["Tienes que estudiar", "debes salir", "has de venir", "quiero dormir"], intruder: "quiero dormir", icon: "🧩", rule: "No es perífrasis verbal («dormir» equivale a «eso», CD); las demás son perífrasis de obligación." },
      { words: ["Confiar en", "acordarse de", "depender de", "leer un libro"], intruder: "leer un libro", icon: "🔬", rule: "Lleva CD («un libro»); los demás exigen CRV con preposición." },
      { words: ["Símil", "metáfora", "hipérbole", "sinalefa"], intruder: "sinalefa", icon: "✨", rule: "Es un fenómeno métrico; los demás son tropos o figuras retóricas." },
      { words: ["Soneto", "romance", "décima", "novela"], intruder: "novela", icon: "📜", rule: "Es prosa narrativa; los demás son composiciones poéticas." },
      { words: ["Ayer", "mañana", "entonces", "allí"], intruder: "allí", icon: "🧭", rule: "Es adverbio de lugar; los demás son adverbios de tiempo." },
      { words: ["Porque", "puesto que", "ya que", "aunque"], intruder: "aunque", icon: "🔗", rule: "Es conjunción concesiva; las demás son causales." },
      { words: ["Grupo nominal", "grupo adjetival", "grupo adverbial", "oración compuesta"], intruder: "oración compuesta", icon: "🏗️", rule: "Es una unidad oracional; los demás son grupos sintácticos (sintagmas)." },
      { words: ["En el parque", "por la mañana", "con alegría", "muy alto"], intruder: "muy alto", icon: "🏷️", rule: "Es un Grupo Adjetival (GAdj); los demás son Grupos Preposicionales (GPrep)." },
      { words: ["Anduve", "cupe", "traje", "canté"], intruder: "canté", icon: "⏱️", rule: "Es un pretérito regular; los demás son pretéritos fuertes irregulares." },
      { words: ["Coma", "punto y coma", "dos puntos", "tilde"], intruder: "tilde", icon: "✍️", rule: "Es un signo diacrítico de acentuación; los demás son signos de puntuación." },
      { words: ["Tragedia", "comedia", "entremés", "leyenda"], intruder: "leyenda", icon: "🎭", rule: "Pertenece a la narrativa; los demás son subgéneros teatrales." },
      { words: ["Él", "tú", "mí", "ti"], intruder: "ti", icon: "🎯", rule: "Nunca lleva tilde diacrítica; los demás sí." },
      { words: ["Tener que", "deber", "haber de", "empezar a"], intruder: "empezar a", icon: "🚦", rule: "Es una perífrasis aspectual (incoativa); las demás son modales de obligación." },
      { words: ["Sujeto", "predicado", "atributo", "lexema"], intruder: "lexema", icon: "🧬", rule: "Es una unidad morfológica; los demás son funciones sintácticas." },
      { words: ["Deshacer", "imposible", "prehistoria", "sacacorchos"], intruder: "sacacorchos", icon: "🧱", rule: "Es palabra compuesta; las demás son prefijadas." },
      { words: ["Octosílabo", "heptasílabo", "hexasílabo", "endecasílabo"], intruder: "endecasílabo", icon: "📏", rule: "Es verso de arte mayor (11 sílabas); los demás son de arte menor." },
      { words: ["Ojos como soles", "rápido como el rayo", "cual perla", "las perlas de tu boca"], intruder: "las perlas de tu boca", icon: "💎", rule: "Es metáfora sin nexo; las demás son símiles (llevan «como» o «cual»)." }
    ],

    verbSprintItems: [
      { base: "andar", promptLabel: "Pretérito perfecto simple (yo)", answer: "anduve", note: "Pretérito fuerte irregular de andar: anduve (nunca andé)." },
      { base: "traer", promptLabel: "Pretérito perfecto simple (ellos)", answer: "trajeron", note: "Pretérito irregular de traer: trajeron (sin i)." },
      { base: "caber", promptLabel: "Condicional simple (nosotros)", answer: "cabríamos", note: "Condicional irregular de caber: cabríamos (nunca caberíamos)." },
      { base: "caber", promptLabel: "Pretérito perfecto simple (yo)", answer: "cupe", note: "Pretérito fuerte irregular de caber: cupe." },
      { base: "haber", promptLabel: "Pretérito imperfecto (impersonal)", answer: "había", note: "«Haber» impersonal va siempre en singular: había." },
      { base: "tierra (parasíntesis)", promptLabel: "Verbo parasintético derivado", answer: "aterrizar", note: "a- + terr- + -izar simultáneamente -> aterrizar." },
      { base: "gordo (parasíntesis)", promptLabel: "Verbo parasintético derivado", answer: "engordar", note: "en- + gord- + -ar simultáneamente -> engordar." },
      { base: "loco (parasíntesis)", promptLabel: "Verbo parasintético derivado", answer: "enloquecer", note: "en- + loqu- + -ecer simultáneamente -> enloquecer." },
      { base: "viejo (parasíntesis)", promptLabel: "Verbo parasintético derivado", answer: "envejecer", note: "en- + vej- + -ecer simultáneamente -> envejecer." },
      { base: "helar", promptLabel: "Pretérito perfecto simple (las tuberías)", answer: "helaron", note: "Concuerda en plural con «las tuberías»: se helaron." }
    ],
    timeExpressions: [
      { sentence: "Lo intentó con todas sus fuerzas, ___ no pudo conseguirlo.", correct: "mas", distractors: ["más", "aún", "porque"], rule: "«Mas» sin tilde equivale a «pero»." },
      { sentence: "___ no ha llegado el paquete que pedimos el lunes.", correct: "Aún", distractors: ["Aun", "Mas", "Aunque"], rule: "«Aún» con tilde equivale a «todavía»." },
      { sentence: "___ los jugadores más veteranos fallaron aquel penalti.", correct: "Aun", distractors: ["Aún", "Más", "Porque"], rule: "«Aun» sin tilde equivale a «incluso»." },
      { sentence: "Quiero ___ tiempo para terminar la redacción.", correct: "más", distractors: ["mas", "aun", "sino"], rule: "«Más» con tilde es adverbio de cantidad." },
      { sentence: "El equipo ganó el partido; ___, no se clasificó.", correct: "sin embargo", distractors: ["porque", "puesto que", "ya que"], rule: "«Sin embargo» introduce un contraste (precedido de punto y coma)." },
      { sentence: "Me acuerdo perfectamente ___ ayer tuvimos reunión.", correct: "de que", distractors: ["que", "en que", "por que"], rule: "«Acordarse de» exige siempre la preposición «de»." }
    ],
    builderItems: [
      { kindLabel: "Parasíntesis", base: "tierra", targetType: "Forma el verbo parasintético", answer: "aterrizar", note: "a- + terr- + -izar -> aterrizar." },
      { kindLabel: "Parasíntesis", base: "gordo", targetType: "Forma el verbo parasintético", answer: "engordar", note: "en- + gord- + -ar -> engordar." },
      { kindLabel: "Parasíntesis", base: "loco", targetType: "Forma el verbo parasintético", answer: "enloquecer", note: "en- + loqu- + -ecer -> enloquecer." },
      { kindLabel: "Parasíntesis", base: "viejo", targetType: "Forma el verbo parasintético", answer: "envejecer", note: "en- + vej- + -ecer -> envejecer." },
      { kindLabel: "Diacrítica (= todavía)", base: "aun", targetType: "Escribe la forma correcta", answer: "aún", note: "Equivale a «todavía» -> lleva tilde." },
      { kindLabel: "Diacrítica (cantidad)", base: "mas", targetType: "Escribe la forma correcta", answer: "más", note: "Adverbio de cantidad -> lleva tilde." },
      { kindLabel: "Métrica (aguda +1)", base: "10 sílabas + aguda", targetType: "Escribe el número de sílabas métricas", answer: "11", note: "Verso terminado en palabra aguda suma 1 sílaba: 10 + 1 = 11." },
      { kindLabel: "Métrica (esdrújula -1)", base: "12 sílabas + esdrújula", targetType: "Escribe el número de sílabas métricas", answer: "11", note: "Verso terminado en palabra esdrújula resta 1 sílaba: 12 - 1 = 11." }
    ],
    modalScenarios: [
      { situation: "📬 Le entregas una carta a Marta (CI femenino).", sentence: "Cuando vi a Marta en la estación, ___ di tu carta.", options: ["le", "la", "lo", "les"], correct: 0, rule: "Evita el laísmo: el destinatario (CI) siempre lleva «le»." },
      { situation: "🏆 Le entregan un trofeo a Juan (CI masculino).", sentence: "A Juan ___ entregaron el trofeo al final del torneo.", options: ["le", "lo", "la", "los"], correct: 0, rule: "Evita el loísmo: el destinatario (CI) siempre lleva «le»." },
      { situation: "⏰ No miras el reloj pero supones qué hora es (probabilidad).", sentence: "___ ser las cinco porque ya empieza a oscurecer.", options: ["Deben de", "Deben", "Tienen que", "Han de"], correct: 0, rule: "«Deber de + infinitivo» expresa probabilidad o aproximación." },
      { situation: "📝 Tienes examen mañana y necesitas expresar obligación.", sentence: "___ repasar el tema antes de la prueba.", options: ["Tienes que", "Debes de", "Voy a la", "Quiero"], correct: 0, rule: "«Tener que + infinitivo» es perífrasis modal de obligación." },
      { situation: "🔎 Quieres evitar el dequeísmo con el verbo «pensar».", sentence: "Pienso ___ deberíamos salir media hora antes.", options: ["que", "de que", "en que", "a que"], correct: 0, rule: "«Pensar» lleva CD sin preposición: «Pienso que...»." },
      { situation: "📍 Quieres indicar posición detrás de ti de forma normativa.", sentence: "Detrás ___ había un señor muy alto.", options: ["de mí", "mío", "mí", "de mi"], correct: 0, rule: "Tras adverbios de lugar va «de + pronombre tónico»: detrás de mí." }
    ],
    halvesSets: {
      default: [
        { left: "El Atributo (Atr)", right: "se sustituye por «lo» con ser, estar o parecer." },
        { left: "El Complemento Directo (CD)", right: "pasa a Sujeto Paciente al transformar a voz pasiva." },
        { left: "El Complemento Indirecto (CI)", right: "se sustituye por le/les (o se ante lo/la/los/las)." },
        { left: "El Complemento de Régimen (CRV)", right: "es exigido por el verbo con preposición fija." },
        { left: "El Complemento Agente (CAg)", right: "realiza la acción en la oración pasiva con «por»." },
        { left: "La parasíntesis añade", right: "prefijo + lexema + sufijo simultáneamente." },
        { left: "Si aparece «como» o «parece»", right: "es símil, nunca metáfora." },
        { left: "Un verso terminado en aguda", right: "suma una sílaba métrica al final (+1)." }
      ]
    },
    trueFalseItems: [
      { sentence: "«En 'Voy a la biblioteca', 'Voy a' forma una perífrasis verbal.»", isCorrect: false, rule: "Falso: aquí «ir» conserva su significado literal de movimiento + CCL; sí sería perífrasis en «Voy a salir ahora»." },
      { sentence: "«En la NGLE, el Grupo Preposicional no tiene núcleo, sino enlace + término.»", isCorrect: true, rule: "Verdadero: el GPrep tiene estructura binaria (enlace + término)." },
      { sentence: "«'Los estudiantes de segundo curso, aprobaron todos' está bien puntuada.»", isCorrect: false, rule: "Falso: nunca se debe separar el sujeto del verbo con una coma suelta." },
      { sentence: "«'La dije que viniera pronto' es un ejemplo de laísmo incorrecto.»", isCorrect: true, rule: "Verdadero: el CI exige «Le dije que viniera pronto»." },
      { sentence: "«Un verso de 12 sílabas terminado en esdrújula mide 11 sílabas métricas.»", isCorrect: true, rule: "Verdadero: según la ley del acento final, esdrújula resta 1 sílaba." },
      { sentence: "«'Tus ojos brillan como estrellas' es una metáfora.»", isCorrect: false, rule: "Falso: al llevar el nexo comparativo «como», es un símil." }
    ],
    scrambleSentences: [
      { words: ["El", "complemento", "directo", "pasa", "a", "sujeto", "en", "pasiva."], full: "El complemento directo pasa a sujeto en pasiva.", rule: "Prueba fundamental NGLE para identificar el CD." },
      { words: ["Nunca", "separes", "el", "sujeto", "del", "verbo", "con", "coma."], full: "Nunca separes el sujeto del verbo con coma.", rule: "Regla esencial de puntuación normativa." },
      { words: ["El", "viento", "susurraba", "entre", "los", "pinos", "altos."], full: "El viento susurraba entre los pinos altos.", rule: "Ejemplo de personificación en literatura." },
      { words: ["La", "obra", "fue", "inaugurada", "por", "el", "alcalde."], full: "La obra fue inaugurada por el alcalde.", rule: "Oración pasiva con Sujeto Paciente y Complemento Agente." }
    ]
  },

  // MODALIDAD 5 DEL PDF: LAS 20 PAREJAS OFICIALES DE DRAG & DROP / MEMORY CARDS
  vocabularyCategories: [
    {
      id: "bloque1-sintaxis-ngle-2eso",
      title: "Funciones Sintácticas (NGLE)",
      esTitle: "PDF 2.º ESO · Parejas 1 a 5",
      fromPdf: true,
      icon: "🔬",
      desc: "Pruebas de reconocimiento de Atributo, CD, CI, CRV y CAg.",
      items: [
        { en: "Atributo", es: "Se sustituye por lo con ser, estar, parecer.", icon: "🏷️" },
        { en: "Complemento Directo", es: "Pasa a Sujeto Paciente al transformar a voz pasiva.", icon: "🎯" },
        { en: "Complemento Indirecto", es: "Se sustituye por le / les o se.", icon: "🎁" },
        { en: "Complemento de Régimen", es: "Exigido por el verbo con preposición fija.", icon: "🔗" },
        { en: "Complemento Agente", es: "Realiza la acción en la oración pasiva (por).", icon: "🛡️" }
      ]
    },
    {
      id: "bloque2-morfologia-se-2eso",
      title: "Morfología, Perífrasis y «Se»",
      esTitle: "PDF 2.º ESO · Parejas 6 a 12",
      fromPdf: true,
      icon: "⚙️",
      desc: "Parasíntesis, lexema, morfema flexivo, perífrasis y valores de «se».",
      items: [
        { en: "Parasíntesis", es: "Prefijo + lexema + sufijo añadidos simultáneamente.", icon: "🧬" },
        { en: "Lexema", es: "Raíz que aporta el significado léxico nuclear.", icon: "🌱" },
        { en: "Morfema flexivo", es: "Indica género, número o desinencia verbal.", icon: "🔄" },
        { en: "Perífrasis obligativa", es: "Tener que / deber + infinitivo.", icon: "📌" },
        { en: "Perífrasis de probabilidad", es: "Deber de + infinitivo.", icon: "🔮" },
        { en: "«Se» recíproco", es: "Acción mutua entre dos o más sujetos.", icon: "🤝" },
        { en: "«Se» reflexivo", es: "El sujeto realiza y recibe la acción sobre sí mismo.", icon: "🪞" }
      ]
    },
    {
      id: "bloque3-normativa-metrica-2eso",
      title: "Normativa y Métrica Básica",
      esTitle: "PDF 2.º ESO · Parejas 13 a 18",
      fromPdf: true,
      icon: "📏",
      desc: "Laísmo, sinalefa, ley del acento final y tipos de rima.",
      items: [
        { en: "Laísmo", es: "Uso incorrecto de la/las en lugar de le/les.", icon: "🚫" },
        { en: "Sinalefa", es: "Unión métrica de vocal final e inicial entre palabras.", icon: "🎵" },
        { en: "Verso agudo", es: "Suma una sílaba métrica al final (+1).", icon: "➕" },
        { en: "Verso esdrújulo", es: "Resta una sílaba métrica al final (-1).", icon: "➖" },
        { en: "Rima consonante", es: "Coinciden vocales y consonantes desde la tónica.", icon: "🔔" },
        { en: "Rima asonante", es: "Coinciden solo las vocales desde la tónica.", icon: "🎶" }
      ]
    },
    {
      id: "bloque4-figuras-retoricas-2eso",
      title: "Figuras Retóricas Clave",
      esTitle: "PDF 2.º ESO · Parejas 19 a 20 + refuerzo",
      fromPdf: true,
      icon: "✨",
      desc: "Símil, hipérbole y recursos literarios del temario de 2.º ESO.",
      items: [
        { en: "Símil", es: "Comparación explícita con nexo (como, parece).", icon: "⚖️" },
        { en: "Hipérbole", es: "Exageración expresiva de la realidad.", icon: "📣" },
        { en: "Metáfora", es: "Identificación directa sin nexo comparativo.", icon: "💎" },
        { en: "Personificación", es: "Cualidades humanas a seres inanimados.", icon: "🌬️" },
        { en: "Aliteración", es: "Repetición expresiva de un mismo sonido.", icon: "🌊" }
      ]
    }
  ]
};
