/**
 * ============================================================================
 * AULA QUEST · DATA MODULE: 1.º ESO — LENGUA CASTELLANA Y LITERATURA
 * ============================================================================
 * Contenido completo extraído de los PDFs oficiales LOMLOE de 1.º ESO:
 *  - Apuntes de Lengua Castellana y Literatura — 1.º ESO (4 temas completos en studyNotes)
 *  - Banco de Actividades Resueltas — Lengua 1.º ESO (100 ejercicios resueltos:
 *    20 Multiple Choice + 20 Spot the Mistake + 20 Gap-Fill + 20 Odd One Out +
 *    20 parejas Drag & Drop / Memory Cards).
 *
 * Compatible con file:// (sin fetch) y GitHub Pages.
 */
window.AULA_DATA = window.AULA_DATA || {};

window.AULA_DATA["1-eso-lengua"] = {
  meta: {
    key: "1-eso-lengua",
    course: "1-eso",
    courseLabel: "1.º ESO",
    subject: "lengua",
    subjectLabel: "Lengua Castellana",
    langCode: "es-ES",
    heroBadge: "📚 1.º ESO · LENGUA CASTELLANA · 100 ACTIVIDADES OFICIALES LOMLOE",
    heroTitle: "Domina la Lengua de 1.º ESO con los apuntes y 100 retos",
    heroDesc: "Repasa Comunicación y texto, Acentuación e hiatos, Morfología y Sintaxis básica (Sujeto y Predicado) con los apuntes completos de 1.º ESO y los 100 ejercicios resueltos en 16 minijuegos.",
    labels: {
      block1Name: "Desafío de Lengua",
      block1Sub: "4 temas oficiales de 1.º ESO + 10 mecánicas dinámicas",
      block1Tags: ["Comunicación y Texto", "Acentuación y Tilde", "Morfología", "Sujeto y Predicado"],
      block1MenuTitle: "Elige un tema de Lengua (1.º ESO)",
      block1MenuSub: "Selecciona una mecánica o deja «Mezcla Dinámica» y pulsa un tema. Abre «📖 Apuntes» en cada tarjeta para repasar toda la teoría.",
      block2Name: "Arena de Léxico y Conceptos",
      block2Sub: "20 parejas oficiales + 20 Palabra Intrusa + Ahorcado y Dictado",
      block2Tags: ["Memory 3D y Arrastra", "20 Palabra Intrusa", "Ahorcado ❤️", "Dictado 🔊"],
      block2MenuTitle: "Arena de Léxico y Conceptos (1.º ESO)",
      block2MenuSub: "Practica las 20 parejas de definiciones y los 20 retos de Palabra Intrusa del banco oficial de 1.º ESO.",
      infiniteName: "Modo Infinito",
      infiniteSub: "Alterna los 16 juegos de Lengua 1.º ESO sin repetir",
      pairLeftTitle: "Concepto (arrastra o toca)",
      pairRightTitle: "Definición o función (suelta aquí)",
      langTagA: "CONCEPTO",
      langTagB: "DEFINICIÓN",
      listenPrompt: "Pulsa para escuchar el término en español y selecciónalo o escríbelo correctamente (¡atención a las tildes!):",
      hangmanHintPrefix: "Definición o función",
      scrambleHintPrefix: "Pista del concepto",
      mechanics: {
        "gap-fill": { label: "1. Completa el Hueco", icon: "✍️", desc: "20 retos de Gap-Fill" },
        "multiple-choice": { label: "2. Test Rápido", icon: "🎯", desc: "20 preguntas de examen" },
        "sentence-scramble": { label: "3. Ordena la Oración", icon: "🧱", desc: "Construye la frase" },
        "spot-mistake": { label: "4. Caza el Error", icon: "🔍", desc: "20 faltas ortográficas" },
        "true-false": { label: "5. Verdadero o Falso", icon: "⚖️", desc: "¿Correcta o tiene falta?" },
        "match-halves": { label: "6. Une Reglas y Claves", icon: "🔗", desc: "Conecta concepto y clave" },
        "verb-sprint": { label: "7. Sprint Verbal ⏱️", icon: "⚡", desc: "Conjuga en 15 segundos" },
        "time-expression": { label: "8. Conector Exacto", icon: "🕰️", desc: "Elige el nexo adecuado" },
        "comp-sup-builder": { label: "9. Taller de Formas", icon: "📏", desc: "Tildes, plurales y grados" },
        "modal-scenarios": { label: "10. Casos Prácticos", icon: "🚦", desc: "Dudas reales de Lengua" },
        "memory-cards": { label: "11. Memory 3D", icon: "🃏", desc: "20 parejas en 3D" },
        "drag-drop": { label: "12. Arrastra y Une", icon: "🧲", desc: "Asocia concepto y función" },
        "odd-one-out": { label: "13. Palabra Intrusa", icon: "🕵️", desc: "20 retos oficiales" },
        "hangman": { label: "14. Ahorcado", icon: "❤️", desc: "Adivina letra a letra" },
        "word-scramble": { label: "15. Anagrama", icon: "🔤", desc: "Ordena las letras" },
        "listening-challenge": { label: "16. Dictado Express 🎧", icon: "🔊", desc: "Escucha en español" }
      }
    }
  },

  grammarTopics: [
    {
      id: "comunicacion-texto-1eso",
      title: "Tema 1. La comunicación, el texto y sus propiedades",
      shortDesc: "Elementos de la comunicación, funciones del lenguaje y propiedades textuales",
      icon: "💬",
      studyNotes: {
        summary: "La <strong>comunicación</strong> es el proceso mediante el cual un <strong>emisor</strong> transmite una información (<strong>mensaje</strong>) a un <strong>receptor</strong> a través de un medio físico o digital (<strong>canal</strong>), utilizando un sistema de signos compartido (<strong>código</strong>) dentro de una situación determinada (<strong>contexto</strong>).",
        tables: [
          {
            title: "Las 6 funciones del lenguaje",
            headers: ["Función del lenguaje", "Elemento central", "Intención y ejemplo"],
            rows: [
              ["<strong>Referencial</strong>", "Contexto / Referente", "Informa de manera objetiva: <em>Mañana hay examen de lengua.</em>"],
              ["<strong>Expresiva</strong>", "Emisor", "Manifiesta emociones u opiniones: <em>¡Qué alegría verte por fin!</em>"],
              ["<strong>Apelativa</strong>", "Receptor", "Busca provocar una respuesta o conducta: <em>Cierra la ventana, por favor.</em>"],
              ["<strong>Poética</strong>", "Mensaje", "Cuida la forma y la belleza del texto: <em>El tiempo vuela entre las hojas.</em>"],
              ["<strong>Fática</strong>", "Canal", "Abre, comprueba o mantiene abierto el contacto: <em>¿Me oyes bien? Vale, dime.</em>"],
              ["<strong>Metalingüística</strong>", "Código", "Habla sobre la propia lengua: <em>«Árbol» es un sustantivo llano.</em>"]
            ]
          },
          {
            title: "Propiedades fundamentales del texto",
            headers: ["Propiedad", "En qué consiste"],
            rows: [
              ["<strong>Adecuación</strong>", "Adapta el registro (formal o coloquial) y el vocabulario al destinatario y a la situación."],
              ["<strong>Coherencia</strong>", "Mantiene la unidad temática y el orden lógico de las ideas sin contradicciones."],
              ["<strong>Cohesión</strong>", "Conecta las oraciones y párrafos mediante conectores, pronombres, elipsis y sinónimos."]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: No confundas coherencia (sentido global y tema del texto) con cohesión (enlaces y mecanismos gramaticales que unen unas frases con otras)."
        ]
      },
      questions: [
        { sentence: "En «¡Qué alegría verte por fin!», predomina la función: ___", keyword: "estado de ánimo del emisor", options: ["Expresiva", "Referencial", "Fática", "Metalingüística"], correct: 0, base: "Expresiva", ruleTitle: "Función expresiva", explanation: "Expresa el estado de ánimo o emociones del emisor." },
        { sentence: "En «¿Me oyes bien? Dime algo», predomina la función: ___", keyword: "comprueba el canal", options: ["Fática", "Poética", "Apelativa", "Referencial"], correct: 0, base: "Fática", ruleTitle: "Función fática", explanation: "Abre, comprueba o mantiene abierto el canal de comunicación." },
        { sentence: "La propiedad textual que adapta el vocabulario al destinatario y situación es la: ___", keyword: "registro y contexto", options: ["Adecuación", "Coherencia", "Cohesión", "Sintaxis"], correct: 0, base: "Adecuación", ruleTitle: "Adecuación textual", explanation: "Ajusta el registro (formal/coloquial) y el vocabulario al destinatario y al contexto." },
        { sentence: "¿A qué género literario pertenece una obra escrita en diálogo para ser representada? ___", keyword: "representación escénica", options: ["Dramático o teatral", "Lírico", "Narrativo", "Ensayístico"], correct: 0, base: "Dramático o teatral", ruleTitle: "Género dramático", explanation: "El género dramático o teatral está concebido en diálogos y acotaciones para su representación escénica." },
        { sentence: "En «Tus ojos son dos luceros», hay una: ___", keyword: "sin nexo «como»", options: ["Metáfora", "Comparación", "Hipérbole", "Aliteración"], correct: 0, base: "Metáfora", ruleTitle: "Metáfora", explanation: "Identificación directa entre plano real e imaginario sin nexo «como»." }
      ]
    },
    {
      id: "acentuacion-diacritica-1eso",
      title: "Tema 2. Acentuación, diptongos, hiatos y tilde diacrítica",
      shortDesc: "Agudas, llanas, esdrújulas, sobresdrújulas, diptongos, hiatos y monosílabos",
      icon: "✍️",
      studyNotes: {
        summary: "Las reglas generales de acentuación dependen de la posición de la <strong>sílaba tónica</strong>. Además, los <strong>hiatos de vocal cerrada tónica</strong> (<code>í, ú</code>) rompen la regla general y la <strong>tilde diacrítica</strong> diferencia monosílabos homófonos.",
        tables: [
          {
            title: "Reglas generales de acentuación",
            headers: ["Tipo de palabra", "Sílaba tónica", "Regla de acentuación y ejemplos"],
            rows: [
              ["<strong>Agudas</strong>", "Última sílaba", "Llevan tilde si terminan en <strong>vocal, -n o -s</strong>: <em>sofá, camión, compás</em> (sin tilde: <em>reloj, papel</em>)."],
              ["<strong>Llanas o graves</strong>", "Penúltima sílaba", "Llevan tilde cuando <strong>NO</strong> terminan en vocal, -n o -s: <em>árbol, lápiz, álbum</em> (sin tilde: <em>mesa, libros</em>)."],
              ["<strong>Esdrújulas</strong>", "Antepenúltima sílaba", "<strong>Siempre llevan tilde</strong>: <em>sábado, rápido, bolígrafo</em>."],
              ["<strong>Sobresdrújulas</strong>", "Anterior a la antepenúltima", "<strong>Siempre llevan tilde</strong>: <em>cuéntamelo, devuélveselo</em>."]
            ]
          },
          {
            title: "Diptongos, hiatos y tilde diacrítica esencial",
            headers: ["Concepto", "Regla clave y ejemplos"],
            rows: [
              ["<strong>Diptongo</strong>", "Dos vocales en la <strong>misma sílaba</strong> (abierta <em>a, e, o</em> + cerrada átona <em>i, u</em>; cerrada átona + abierta; o dos cerradas distintas <em>iu, ui</em>). Sigue las reglas generales: <em>cua-dro, ai-re, ciu-dad, cuí-da-te</em>."],
              ["<strong>Hiato</strong>", "Dos vocales juntas en <strong>sílabas distintas</strong>. Dos abiertas (<em>ca-er, po-e-ta</em>) siguen reglas generales; vocal cerrada tónica (<strong>í, ú</strong>) + abierta átona (<em>pa-ís, rí-o, ba-úl</em>) <strong>siempre lleva tilde</strong>."],
              ["<strong>Tilde diacrítica</strong>", "<strong>él</strong> (pron.) / <strong>el</strong> (art.); <strong>tú</strong> (pron.) / <strong>tu</strong> (pos.); <strong>mí</strong> (pron.) / <strong>mi</strong> (pos./nota); <strong>sí</strong> (afirm./refl.) / <strong>si</strong> (cond.); <strong>dé</strong> (verbo dar) / <strong>de</strong> (prep.); <strong>sé</strong> (saber/ser) / <strong>se</strong> (pron.)."]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: El pronombre «ti» nunca lleva tilde.",
          "Recuerda también acentuar siempre los hiatos de cerrada tónica como día, policía, búho o maíz."
        ]
      },
      questions: [
        { sentence: "«___ (El / Él) me dijo que el tren salía a las ocho.»", keyword: "pronombre personal", options: ["Él", "El", "Éle", "Al"], correct: 0, base: "Él", ruleTitle: "Tilde diacrítica: él / el", explanation: "«Él» lleva tilde cuando es pronombre personal; «el» sin tilde es artículo." },
        { sentence: "«No ___ (se / sé) por qué Pedro se marchó tan pronto.»", keyword: "verbo saber", options: ["sé", "se", "sè", "sea"], correct: 0, base: "sé", ruleTitle: "Tilde diacrítica: sé / se", explanation: "«Sé» del verbo saber o ser lleva tilde diacrítica; «se» pronombre no lleva." },
        { sentence: "«Si ___ (tú / tu) quieres, mañana vamos en tu bicicleta.»", keyword: "pronombre sujeto", options: ["tú", "tu", "tù", "ti"], correct: 0, base: "tú", ruleTitle: "Tilde diacrítica: tú / tu", explanation: "«Tú» pronombre personal lleva tilde; «tu» posesivo va sin tilde." },
        { sentence: "La palabra «___» lleva tilde obligatoria por ser un hiato de vocal cerrada tónica.", keyword: "hiato í / ú", options: ["búho", "aire", "ciudad", "cuadro"], correct: 0, base: "búho", ruleTitle: "Hiato con cerrada tónica", explanation: "En «bú-ho» la «h» intercalada no impide el hiato y la cerrada tónica «ú» siempre lleva tilde." },
        { sentence: "¿Qué palabra es llana con tilde por acabar en consonante distinta de -n o -s? ___", keyword: "llana con tilde", options: ["álbum", "compás", "sábado", "reloj"], correct: 0, base: "álbum", ruleTitle: "Palabras llanas con tilde", explanation: "«Ál-bum» es llana y acaba en -m (no es vocal, -n ni -s), por eso lleva tilde." }
      ]
    },
    {
      id: "morfologia-categorias-1eso",
      title: "Tema 3. Morfología: categorías gramaticales y formación de palabras",
      shortDesc: "Sustantivos, determinantes, pronombres, adjetivos, verbos, invariables y formación",
      icon: "🧩",
      studyNotes: {
        summary: "La <strong>morfología</strong> estudia la estructura interna de las palabras y su clasificación en categorías gramaticales (variables e invariables), así como los procedimientos de formación de palabras.",
        tables: [
          {
            title: "Categorías gramaticales (variables e invariables)",
            headers: ["Categoría", "Características y ejemplos"],
            rows: [
              ["<strong>Sustantivos</strong>", "Comunes (<em>ciudad</em>) / propios (<em>Málaga</em>); concretos (<em>mesa</em>) / abstractos (<em>paz, envidia</em>); contables (<em>moneda</em>) / no contables (<em>agua, arena</em>); individuales (<em>oveja</em>) / colectivos (<em>rebaño</em>)."],
              ["<strong>Determinantes y pronombres</strong>", "<strong>Determinantes</strong> acompañan al sustantivo (<em>este perro, mi mochila, tres libros</em>). <strong>Pronombres</strong> lo sustituyen sin núcleo detrás (<em>Yo lo vi, Este es mío, Algunos vinieron</em>)."],
              ["<strong>Adjetivos calificativos</strong>", "Grados: <strong>positivo</strong> (<em>alto</em>), <strong>comparativo</strong> de superioridad/igualdad/inferioridad (<em>más/tan/menos alto que/como</em>) y <strong>superlativo</strong> (<em>altísimo, el más alto</em>)."],
              ["<strong>Verbos</strong>", "Raíz o lexema + desinencias (persona, número, tiempo, modo, aspecto). Tres conjugaciones: <strong>1.ª (-ar)</strong>, <strong>2.ª (-er)</strong>, <strong>3.ª (-ir)</strong>."],
              ["<strong>Palabras invariables</strong>", "<strong>Adverbios</strong> (<em>hoy, allí, bien, muy</em>), <strong>preposiciones</strong> (<em>a, ante, bajo, con, contra, de, desde, durante, en, entre, hacia, hasta, mediante, para, por, según, sin, so, sobre, tras...</em>), <strong>conjunciones</strong> (<em>y, ni, o, pero, sino, porque</em>) e <strong>interjecciones</strong> (<em>¡ah!, ¡ay!</em>)."]
            ]
          },
          {
            title: "Formación de palabras",
            headers: ["Procedimiento", "Explicación y ejemplos"],
            rows: [
              ["<strong>Primitivas</strong>", "Solo raíz sin afijos derivativos: <em>pan</em>."],
              ["<strong>Derivadas</strong>", "Añaden <strong>prefijo</strong> delante (<em>prehistoria, submarino</em>) o <strong>sufijo</strong> detrás (<em>panadero</em>)."],
              ["<strong>Compuestas</strong>", "Unen dos o más lexemas: <em>sacapuntas, abrelatas, paraguas</em>."]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: Distingue bien entre determinante («Mi amigo llegó») y pronombre («El mío llegó»).",
          "No confundas un sustantivo colectivo («manada», singular que nombra un conjunto) con uno individual en plural («lobos»)."
        ]
      },
      questions: [
        { sentence: "El sustantivo «rebaño» es: ___", keyword: "conjunto perceptible en singular", options: ["Colectivo y concreto", "Individual y abstracto", "Propio y contable", "Colectivo y abstracto"], correct: 0, base: "Colectivo y concreto", ruleTitle: "Sustantivo colectivo concreto", explanation: "En singular designa un conjunto perceptible por los sentidos." },
        { sentence: "El sustantivo «envidia» es: ___", keyword: "sentimiento no tangible", options: ["Común y abstracto", "Concreto e individual", "Colectivo y concreto", "Propio y abstracto"], correct: 0, base: "Común y abstracto", ruleTitle: "Sustantivo abstracto", explanation: "Designa un sentimiento no tangible -> común y abstracto." },
        { sentence: "En «Este cuaderno es mío», la palabra «Este» es: ___", keyword: "acompaña a «cuaderno»", options: ["Determinante demostrativo", "Pronombre demostrativo", "Adjetivo", "Adverbio"], correct: 0, base: "Determinante demostrativo", ruleTitle: "Determinante demostrativo", explanation: "Acompaña al sustantivo «cuaderno» y concuerda con él." },
        { sentence: "En «Aquellos llegaron tarde», la palabra «Aquellos» es: ___", keyword: "sin sustantivo detrás", options: ["Pronombre demostrativo", "Determinante", "Sustantivo", "Conjunción"], correct: 0, base: "Pronombre demostrativo", ruleTitle: "Pronombre demostrativo", explanation: "Sustituye al sustantivo sin acompañarlo." },
        { sentence: "El grado del adjetivo en «Es tan rápido como tú» es: ___", keyword: "tan + adj. + como", options: ["Comparativo de igualdad", "Superioridad", "Superlativo", "Positivo"], correct: 0, base: "Comparativo de igualdad", ruleTitle: "Comparativo de igualdad", explanation: "La estructura «tan + adjetivo + como» expresa comparativo de igualdad." },
        { sentence: "El adjetivo «altísimo» está en grado: ___", keyword: "sufijo -ísimo", options: ["Superlativo absoluto", "Positivo", "Comparativo", "Superlativo relativo"], correct: 0, base: "Superlativo absoluto", ruleTitle: "Superlativo absoluto", explanation: "El sufijo «-ísimo» expresa el grado máximo sin comparar con un grupo." },
        { sentence: "¿Cuál de estas palabras es una preposición? ___", keyword: "lista oficial", options: ["Mediante", "Pero", "Muy", "Ayer"], correct: 0, base: "Mediante", ruleTitle: "Preposiciones", explanation: "«Mediante» forma parte de la lista oficial de preposiciones." },
        { sentence: "En «Mañana lloverá mucho», «mañana» es un: ___", keyword: "invariable, modifica al verbo", options: ["Adverbio de tiempo", "Sustantivo", "Adjetivo", "Determinante"], correct: 0, base: "Adverbio de tiempo", ruleTitle: "Adverbio de tiempo", explanation: "Es invariable y modifica al verbo «lloverá» indicando cuándo ocurre." },
        { sentence: "La palabra «sacapuntas» se ha formado por: ___", keyword: "saca + puntas", options: ["Composición", "Derivación", "Parasíntesis", "Acortamiento"], correct: 0, base: "Composición", ruleTitle: "Palabras compuestas", explanation: "Une dos lexemas independientes: saca + puntas." },
        { sentence: "La palabra «submarino» lleva el prefijo: ___", keyword: "delante de la raíz mar-", options: ["sub-", "-ino", "mar-", "subma-"], correct: 0, base: "sub-", ruleTitle: "Prefijación", explanation: "Lleva el prefijo «sub-» delante de la raíz «mar-»." },
        { sentence: "El conjunto «lápiz, goma, estuche, cuaderno» forma un: ___", keyword: "útiles escolares", options: ["Campo léxico/semántico escolar", "Campo de muebles", "Familia léxica", "Sinónimos"], correct: 0, base: "Campo léxico/semántico escolar", ruleTitle: "Campo semántico", explanation: "Comparten el rasgo de significado de útiles escolares." }
      ]
    },
    {
      id: "sintaxis-basica-1eso",
      title: "Tema 4. Sintaxis básica: Sujeto y Predicado",
      shortDesc: "Prueba de la concordancia, sujeto omitido, impersonales, PN y PV",
      icon: "🏗️",
      studyNotes: {
        summary: "La <strong>oración</strong> es una unidad con sentido completo y al menos un <strong>verbo en forma personal</strong>. Se divide en dos constituyentes inmediatos: <strong>Sujeto</strong> y <strong>Predicado</strong>.",
        tables: [
          {
            title: "Constituyentes de la oración simple",
            headers: ["Constituyente", "Cómo reconocerlo y ejemplos"],
            rows: [
              ["<strong>Sujeto</strong>", "Grupo nominal o pronombre que concuerda en <strong>número y persona</strong> con el verbo. <strong>Prueba de la concordancia</strong>: cambia el número del verbo y observa qué cambia obligatoriamente (<em>Me gusta el helado → Me gustan los helados</em>; sujeto: <em>los helados</em>)."],
              ["<strong>Sujeto Omitido (SO) e Impersonales</strong>", "<strong>SO</strong>: no aparece escrito, se deduce por el verbo (<em>Llegamos tarde → SO: nosotros/as</em>). <strong>Impersonales</strong>: carecen de sujeto (<em>Llueve mucho; Hay tres alumnos; Hoy hace mucho frío</em>)."],
              ["<strong>Predicado Nominal (PN)</strong>", "Verbo copulativo (<strong>ser, estar, parecer</strong>) + <strong>Atributo</strong> (concuerda con el sujeto y se sustituye por el pronombre neutro <strong>lo</strong>: <em>Laura está contenta → Laura lo está</em>)."],
              ["<strong>Predicado Verbal (PV)</strong>", "Su núcleo es cualquier verbo predicativo (no copulativo) que expresa una acción o proceso (<em>Los jugadores entrenaron toda la tarde</em>)."]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: El sujeto no siempre va al principio de la frase ni es siempre quien realiza la acción.",
          "Aplica siempre la prueba de concordancia con el verbo."
        ]
      },
      questions: [
        { sentence: "¿Cuál es el sujeto de «Me encantan las películas de aventuras»? ___", keyword: "concuerda en plural con encantan", options: ["Las películas de aventuras", "Yo", "Me", "Aventuras"], correct: 0, base: "Las películas de aventuras", ruleTitle: "Prueba de la concordancia", explanation: "«Las películas de aventuras» concuerda en plural con «encantan» (en singular: «Me encanta la película»)." },
        { sentence: "La oración «Hoy hace mucho frío en Burgos» es: ___", keyword: "verbo meteorológico", options: ["Impersonal", "Copulativa", "De sujeto omitido", "Pasiva"], correct: 0, base: "Impersonal", ruleTitle: "Oraciones impersonales", explanation: "Los verbos meteorológicos o de fenómenos climáticos («hacer frío», «llover») carecen de sujeto." },
        { sentence: "En «Tu hermana parece cansada», el predicado es: ___", keyword: "verbo parecer + atributo", options: ["Nominal", "Verbal", "Impersonal", "Intransitivo"], correct: 0, base: "Nominal", ruleTitle: "Predicado Nominal", explanation: "El verbo copulativo «parecer» junto al atributo «cansada» forma un Predicado Nominal." },
        { sentence: "El atributo de «Los alumnos están muy contentos» se sustituye por: ___", keyword: "pronombre neutro", options: ["Lo", "Los", "Les", "Las"], correct: 0, base: "Lo", ruleTitle: "Sustitución del Atributo por «lo»", explanation: "Todo atributo se sustituye por el pronombre neutro invariable «lo» («Los alumnos lo están»)." }
      ]
    }
  ],

  engineBanks: {
    mode: "es-lengua",

    // MODALIDAD 2 DEL PDF: 20 SPOT THE MISTAKE COMPLETOS
    curatedMistakes: [
      { topicId: "acentuacion-diacritica-1eso", tokens: ["El", "examen", "de", "matematicas", "será", "el", "viernes."], badIndex: 3, fix: "matemáticas", rule: "«Matemáticas» es esdrújula -> siempre lleva tilde." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["Dime", "si", "tu", "hermano", "se", "queda", "con", "tí."], badIndex: 7, fix: "ti", accepts: ["ti."], rule: "«Ti» es un monosílabo sin tilde diacrítica (nunca lleva tilde)." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["No", "se", "si", "el", "autobús", "pasará", "hoy."], badIndex: 1, fix: "sé", rule: "«Sé» del verbo saber lleva tilde diacrítica." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["El", "té", "verde", "es", "muy", "bueno", "para", "mi."], badIndex: 7, fix: "mí", accepts: ["mí."], rule: "«Mí» (pronombre personal tras preposición) lleva tilde diacrítica." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["Ayer", "vimos", "un", "buho", "enorme", "en", "el", "bosque."], badIndex: 3, fix: "búho", rule: "«Búho» tiene hiato con vocal cerrada tónica (ú) -> siempre lleva tilde." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["Tu", "sabes", "que", "tu", "mochila", "está", "en", "el", "aula."], badIndex: 0, fix: "Tú", rule: "«Tú» (pronombre personal sujeto) lleva tilde diacrítica." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["Ojalá", "tu", "padre", "te", "de", "permiso", "para", "ir."], badIndex: 4, fix: "dé", rule: "«Dé» (forma del verbo dar) lleva tilde diacrítica." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["El", "ladrón", "huyo", "rápidamente", "por", "el", "callejón."], badIndex: 2, fix: "huyó", rule: "«Huyó» es palabra aguda acabada en vocal -> lleva tilde." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["El", "césped", "estaba", "muy", "humedo", "tras", "la", "lluvia."], badIndex: 4, fix: "húmedo", rule: "«Húmedo» es palabra esdrújula -> siempre lleva tilde." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["Mi", "prima", "María", "vive", "en", "un", "pais", "muy", "lejano."], badIndex: 6, fix: "país", rule: "«País» es hiato con vocal cerrada tónica (í) -> siempre lleva tilde." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["El", "lápiz", "azul", "es", "de", "el,", "pero", "la", "goma", "es", "mía."], badIndex: 5, fix: "él", accepts: ["él,"], rule: "«Él» (pronombre personal) lleva tilde diacrítica." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["Ayer", "compré", "un", "album", "nuevo", "para", "mis", "fotos."], badIndex: 3, fix: "álbum", rule: "«Álbum» es llana acabada en -m -> lleva tilde." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["Si", "me", "preguntas", "si", "quiero", "helado,", "te", "diré", "que", "si."], badIndex: 9, fix: "sí", accepts: ["sí."], rule: "«Sí» como adverbio de afirmación lleva tilde diacrítica." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["El", "joven", "perdió", "el", "equilibrio", "y", "se", "cayo", "al", "suelo."], badIndex: 7, fix: "cayó", rule: "«Cayó» es palabra aguda acabada en vocal -> lleva tilde." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["Guardamos", "los", "libros", "viejos", "en", "el", "baul."], badIndex: 6, fix: "baúl", accepts: ["baúl."], rule: "«Baúl» es hiato con vocal cerrada tónica (ú) -> siempre lleva tilde." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["El", "martes", "tuvimos", "una", "reunión", "muy", "util", "en", "clase."], badIndex: 6, fix: "útil", rule: "«Útil» es llana acabada en -l -> lleva tilde." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["No", "me", "gusta", "el", "cafe", "demasiado", "caliente."], badIndex: 4, fix: "café", rule: "«Café» es palabra aguda acabada en vocal -> lleva tilde." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["La", "policia", "llegó", "en", "cinco", "minutos", "al", "lugar."], badIndex: 1, fix: "policía", rule: "«Policía» forma un hiato con vocal cerrada tónica (í) -> lleva tilde." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["Debes", "estudiar", "la", "leccion", "antes", "de", "cenar."], badIndex: 3, fix: "lección", rule: "«Lección» es palabra aguda acabada en -n -> lleva tilde." },
      { topicId: "acentuacion-diacritica-1eso", tokens: ["Entregame", "el", "cuaderno", "cuando", "termines."], badIndex: 0, fix: "Entrégame", rule: "«Entrégame» es palabra esdrújula -> siempre lleva tilde." }
    ],

    // MODALIDAD 3 DEL PDF: 20 GAP-FILL COMPLETOS
    gapFillItems: [
      { topicId: "acentuacion-diacritica-1eso", sentence: "«___ (El / Él) me dijo que el tren salía a las ocho.»", keyword: "pronombre personal sujeto (con tilde)", base: "El / Él", answer: "Él", accepts: ["él", "Él el", "Él / el", "él el", "él / el"], rule: "«Él» (pronombre personal) lleva tilde diacrítica; «el» (artículo) no lleva." },
      { topicId: "acentuacion-diacritica-1eso", sentence: "«No ___ (se / sé) por qué Pedro se marchó tan pronto.»", keyword: "1.ª persona del verbo saber", base: "se / sé", answer: "sé", accepts: ["sé se", "sé / se"], rule: "«Sé» (verbo saber) lleva tilde diacrítica; «se» (pronombre) no lleva." },
      { topicId: "acentuacion-diacritica-1eso", sentence: "«Si ___ (tú / tu) quieres, mañana vamos en tu bicicleta.»", keyword: "pronombre personal sujeto", base: "tú / tu", answer: "tú", accepts: ["tú tu", "tú / tu"], rule: "«Tú» (pronombre personal) lleva tilde diacrítica; «tu» (determinante posesivo) no lleva." },
      { topicId: "morfologia-categorias-1eso", sentence: "«Ayer nosotros ___ (andar, pret. perf. simple) diez kilómetros.»", keyword: "verbo irregular en pasado", base: "andar", answer: "anduvimos", rule: "El pretérito perfecto simple de «andar» es irregular: anduve, anduvimos." },
      { topicId: "morfologia-categorias-1eso", sentence: "«El plural de la palabra jabalí es ___.»", keyword: "plural culto de aguda en -í", base: "jabalí", answer: "jabalíes", accepts: ["jabalís"], rule: "Los sustantivos acabados en -í tónica forman preferentemente el plural en -íes: jabalíes." },
      { topicId: "morfologia-categorias-1eso", sentence: "«El sustantivo colectivo que designa un conjunto de abejas es ___.»", keyword: "sustantivo colectivo", base: "conjunto de abejas", answer: "enjambre", rule: "El sustantivo colectivo para un conjunto de abejas es «enjambre»." },
      { topicId: "morfologia-categorias-1eso", sentence: "«El sustantivo colectivo que designa un conjunto de barcos es ___.»", keyword: "sustantivo colectivo", base: "conjunto de barcos", answer: "flota", rule: "El sustantivo colectivo para un conjunto de barcos es «flota»." },
      { topicId: "morfologia-categorias-1eso", sentence: "«El superlativo culto del adjetivo fuerte es ___.»", keyword: "superlativo culto", base: "fuerte", answer: "fortísimo", rule: "El superlativo culto de «fuerte» pierde el diptongo ue -> fortísimo." },
      { topicId: "morfologia-categorias-1eso", sentence: "«El superlativo culto del adjetivo pobre es ___.»", keyword: "superlativo culto", base: "pobre", answer: "paupérrimo", accepts: ["pobrísimo"], rule: "El superlativo culto de «pobre» es «paupérrimo» (también se admite «pobrísimo»)." },
      { topicId: "sintaxis-basica-1eso", sentence: "«Me ___ (gustar, presente) mucho las novelas históricas.»", keyword: "concordancia con sujeto plural", base: "gustar", answer: "gustan", rule: "El sujeto es «las novelas históricas» (plural), por eso el verbo va en plural: gustan." },
      { topicId: "acentuacion-diacritica-1eso", sentence: "«El perro ___ (huir, pret. perf. simple) cuando oyó el trueno.»", keyword: "aguda acabada en vocal", base: "huir", answer: "huyó", rule: "La 3.ª persona del pasado de «huir» es «huyó» (aguda acabada en vocal)." },
      { topicId: "morfologia-categorias-1eso", sentence: "«Nosotros siempre ___ (haber, pret. imperf. indicativo) llegado puntuales.»", keyword: "hiato í-a + H", base: "haber", answer: "habíamos", rule: "Pretérito imperfecto de indicativo de haber (nosotros): habíamos." },
      { topicId: "morfologia-categorias-1eso", sentence: "«El gentilicio de las personas nacidas en Cádiz es ___.»", keyword: "gentilicio", base: "Cádiz", answer: "gaditano", accepts: ["gaditana", "gaditano / gaditana"], rule: "Quienes nacen en Cádiz son gaditanos o gaditanas." },
      { topicId: "morfologia-categorias-1eso", sentence: "«La palabra subterráneo se ha formado mediante el prefijo ___.»", keyword: "prefijo (debajo de)", base: "subterráneo", answer: "sub-", accepts: ["sub"], rule: "«Subterráneo» lleva el prefijo «sub-» (debajo de) delante de la raíz «terr-»." },
      { topicId: "morfologia-categorias-1eso", sentence: "«En «El agua está fría», el determinante el es de género ___.»", keyword: "sustantivo femenino con a- tónica", base: "género de 'el' en 'el agua'", answer: "femenino", rule: "«Agua» es femenino («fría»); ante a- tónica se usa la forma femenina «el» para evitar cacofonía." },
      { topicId: "sintaxis-basica-1eso", sentence: "«Ayer ___ (haber, pret. perf. simple) tres accidentes en la carretera.»", keyword: "verbo impersonal (siempre singular)", base: "haber", answer: "hubo", rule: "«Haber» impersonal va siempre en 3.ª persona del singular: hubo (nunca «hubieron»)." },
      { topicId: "morfologia-categorias-1eso", sentence: "«La primera persona del singular del presente de subjuntivo de caber es ___.»", keyword: "verbo irregular", base: "caber (yo, subjuntivo)", answer: "quepa", rule: "El presente de subjuntivo de «caber» es irregular: yo quepa, tú quepas..." },
      { topicId: "morfologia-categorias-1eso", sentence: "«El adjetivo amable es de ___ terminación(es) en cuanto al género.»", keyword: "invariable en género", base: "número de terminaciones", answer: "una", accepts: ["1"], rule: "«Amable» tiene la misma forma para masculino y femenino -> adjetivo de una terminación." },
      { topicId: "sintaxis-basica-1eso", sentence: "«En «Llegamos cansados a casa», el sujeto omitido es ___.»", keyword: "1.ª persona plural", base: "sujeto omitido", answer: "nosotros", accepts: ["nosotras", "nosotros / nosotras"], rule: "La desinencia «-amos» de «Llegamos» indica Sujeto Omitido: nosotros / nosotras." },
      { topicId: "comunicacion-texto-1eso", sentence: "«La figura retórica de «Tengo tanta sed que me bebería un río» es una ___.»", keyword: "exageración desmedida", base: "figura literaria", answer: "hipérbole", rule: "Exagerar desmesuradamente («me bebería un río») es una hipérbole." }
    ],

    // MODALIDAD 4 DEL PDF: 20 ODD ONE OUT COMPLETOS
    oddOneOutItems: [
      { words: ["Mesa", "silla", "sofá", "alegría"], intruder: "alegría", icon: "🪑", rule: "Es un sustantivo abstracto; los demás son concretos." },
      { words: ["Manada", "jauría", "ejército", "lobos"], intruder: "lobos", icon: "🐺", rule: "Es un sustantivo individual en plural; los demás son colectivos." },
      { words: ["Camión", "reloj", "sofá", "árbol"], intruder: "árbol", icon: "🌳", rule: "Es palabra llana; las demás son agudas." },
      { words: ["Lápiz", "césped", "móvil", "compás"], intruder: "compás", icon: "🧭", rule: "Es palabra aguda; las demás son llanas." },
      { words: ["País", "baúl", "raíz", "aire"], intruder: "aire", icon: "🌬️", rule: "Tiene diptongo; las demás tienen hiato de vocal cerrada tónica." },
      { words: ["A", "ante", "bajo", "pero"], intruder: "pero", icon: "🔗", rule: "Es una conjunción; las demás son preposiciones." },
      { words: ["Hoy", "aquí", "despacio", "rápido"], intruder: "rápido", icon: "⚡", rule: "Es adjetivo; los demás son adverbios." },
      { words: ["Yo", "tú", "nosotros", "mi"], intruder: "mi", icon: "👤", rule: "Es determinante posesivo; los demás son pronombres." },
      { words: ["Panadero", "panadería", "empanada", "pantalón"], intruder: "pantalón", icon: "🥖", rule: "No pertenece a la familia léxica de «pan»." },
      { words: ["Sacapuntas", "paraguas", "telaraña", "submarino"], intruder: "submarino", icon: "🧱", rule: "Es palabra derivada (prefijo + raíz + sufijo); las demás son compuestas." },
      { words: ["Ser", "estar", "parecer", "correr"], intruder: "correr", icon: "🏃", rule: "Es verbo predicativo; los demás son verbos copulativos." },
      { words: ["Agua", "arena", "harina", "moneda"], intruder: "moneda", icon: "🪙", rule: "Es sustantivo contable; los demás son no contables." },
      { words: ["Cantar", "bailar", "saltar", "comer"], intruder: "comer", icon: "🍽️", rule: "Pertenece a la 2.ª conjugación (-er); los demás son de la 1.ª (-ar)." },
      { words: ["Novela", "cuento", "leyenda", "soneto"], intruder: "soneto", icon: "📜", rule: "Es un subgénero lírico; los demás son subgéneros narrativos." },
      { words: ["Este", "ese", "aquel", "tres"], intruder: "tres", icon: "🔢", rule: "Es determinante numeral; los demás son demostrativos." },
      { words: ["Y", "e", "ni", "desde"], intruder: "desde", icon: "🧩", rule: "Es preposición; las demás son conjunciones." },
      { words: ["Sábado", "médico", "pájaro", "ventana"], intruder: "ventana", icon: "🪟", rule: "Es palabra llana; las demás son esdrújulas." },
      { words: ["Málaga", "Guadalquivir", "Cervantes", "montaña"], intruder: "montaña", icon: "⛰️", rule: "Es sustantivo común; los demás son sustantivos propios." },
      { words: ["Dulce", "amargo", "salado", "ruidoso"], intruder: "ruidoso", icon: "🔊", rule: "Pertenece al sentido del oído; los demás al sentido del gusto." },
      { words: ["Tragedia", "comedia", "drama", "fábula"], intruder: "fábula", icon: "🎭", rule: "Pertenece a la narrativa; los demás son subgéneros teatrales." }
    ],

    verbSprintItems: [
      { base: "andar", promptLabel: "Pretérito perfecto simple (nosotros)", answer: "anduvimos", note: "El pasado de «andar» es irregular: anduvimos." },
      { base: "huir", promptLabel: "Pretérito perfecto simple (él)", answer: "huyó", note: "«Huyó» es aguda acabada en vocal -> lleva tilde." },
      { base: "haber", promptLabel: "Pretérito imperfecto indicativo (nosotros)", answer: "habíamos", note: "Lleva H y tilde por hiato í-a: habíamos." },
      { base: "haber", promptLabel: "Pretérito perfecto simple (impersonal)", answer: "hubo", note: "«Haber» impersonal va siempre en singular: hubo." },
      { base: "caber", promptLabel: "Presente de subjuntivo (yo)", answer: "quepa", note: "Caber es irregular en subjuntivo: quepa." },
      { base: "caer", promptLabel: "Pretérito perfecto simple (él)", answer: "cayó", note: "«Cayó» es aguda acabada en vocal -> lleva tilde." },
      { base: "dar", promptLabel: "Presente de subjuntivo (él)", answer: "dé", note: "«Dé» del verbo dar lleva tilde diacrítica." },
      { base: "saber", promptLabel: "Presente de indicativo (yo)", answer: "sé", note: "«Sé» del verbo saber lleva tilde diacrítica." },
      { base: "entregar", promptLabel: "Imperativo + me (tú)", answer: "entrégame", note: "«Entrégame» es esdrújula -> siempre lleva tilde." },
      { base: "gustar", promptLabel: "Presente con «las novelas» (ellas)", answer: "gustan", note: "Concuerda en plural con el sujeto «las novelas»: gustan." }
    ],
    timeExpressions: [
      { sentence: "No fui al partido ___ tenía mucha fiebre.", correct: "porque", distractors: ["mediante", "sino", "aunque"], rule: "«Porque» es una conjunción causal que explica el motivo." },
      { sentence: "Quise salir al patio, ___ empezó a llover muy fuerte.", correct: "pero", distractors: ["porque", "ni", "desde"], rule: "«Pero» es una conjunción adversativa que expresa contraste." },
      { sentence: "Resolvimos el problema ___ la ayuda de un esquema.", correct: "mediante", distractors: ["pero", "muy", "ayer"], rule: "«Mediante» es una preposición que indica el medio o instrumento." },
      { sentence: "___ lloverá mucho en toda la provincia.", correct: "Mañana", distractors: ["Este", "Muy", "Sino"], rule: "«Mañana» actúa aquí como adverbio de tiempo." },
      { sentence: "No quiero un lápiz rojo, ___ uno azul.", correct: "sino", distractors: ["si no", "porque", "aunque"], rule: "«Sino» contrapone un elemento a una negación anterior." },
      { sentence: "La cohesión conecta las ideas ___ conectores y sinónimos.", correct: "mediante", distractors: ["pero", "aunque", "sino"], rule: "«Mediante» es preposición (a través de / con)." }
    ],
    builderItems: [
      { kindLabel: "Hiato cerrada tónica", base: "buho", targetType: "Escribe la palabra con la tilde correcta", answer: "búho", note: "Hiato con vocal cerrada tónica (ú) -> siempre lleva tilde." },
      { kindLabel: "Hiato cerrada tónica", base: "policia", targetType: "Escribe la palabra con la tilde correcta", answer: "policía", note: "Hiato í-a -> siempre lleva tilde en la í." },
      { kindLabel: "Llana acabada en -m", base: "album", targetType: "Escribe la palabra con la tilde correcta", answer: "álbum", note: "Llana que no acaba en vocal, -n ni -s -> lleva tilde." },
      { kindLabel: "Esdrújula", base: "matematicas", targetType: "Escribe la palabra con la tilde correcta", answer: "matemáticas", note: "Todas las palabras esdrújulas llevan tilde." },
      { kindLabel: "Superlativo culto", base: "fuerte", targetType: "Escribe su superlativo culto", answer: "fortísimo", note: "Superlativo culto de fuerte -> fortísimo." },
      { kindLabel: "Superlativo culto", base: "pobre", targetType: "Escribe su superlativo culto", answer: "paupérrimo", note: "Superlativo culto de pobre -> paupérrimo." },
      { kindLabel: "Plural en -í", base: "jabalí", targetType: "Escribe su plural correcto", answer: "jabalíes", note: "Plural de jabalí -> jabalíes." },
      { kindLabel: "Gentilicio", base: "Cádiz", targetType: "Escribe el gentilicio masculino", answer: "gaditano", note: "Nacido en Cádiz -> gaditano." }
    ],
    modalScenarios: [
      { situation: "📞 Estás hablando por teléfono y quieres comprobar si te oyen.", sentence: "«¿Me oyes bien? Dime algo» cumple la función ___.", options: ["fática", "poética", "metalingüística", "referencial"], correct: 0, rule: "La función fática comprueba o mantiene abierto el canal." },
      { situation: "📚 Explicas una regla de Lengua dentro de clase.", sentence: "«'Árbol' es un sustantivo llano» cumple la función ___.", options: ["metalingüística", "apelativa", "fática", "expresiva"], correct: 0, rule: "La función metalingüística usa el código para hablar de la propia lengua." },
      { situation: "🎁 Le das un detalle a tu mejor amigo y usas el pronombre «ti».", sentence: "Este cuaderno nuevo es para ___.", options: ["ti", "tí", "tú", "tu"], correct: 0, rule: "El pronombre «ti» NUNCA lleva tilde diacrítica." },
      { situation: "🌧️ Hablas del tiempo meteorológico de hoy.", sentence: "«Hoy hace mucho frío en Burgos» es una oración ___.", options: ["impersonal", "copulativa", "pasiva", "con sujeto omitido"], correct: 0, rule: "Los verbos meteorológicos forman oraciones impersonales sin sujeto." },
      { situation: "📝 Tu amigo duda entre escribir «coherencia» o «cohesión» para los enlaces.", sentence: "Los conectores, pronombres y sinónimos garantizan la ___ del texto.", options: ["cohesión", "coherencia", "adecuación", "métrica"], correct: 0, rule: "La cohesión son los enlaces gramaticales entre oraciones; la coherencia es el sentido global." },
      { situation: "🚗 Hablas de varios accidentes ocurridos ayer con el verbo haber.", sentence: "Ayer ___ tres accidentes en la carretera.", options: ["hubo", "hubieron", "habían", "han habido"], correct: 0, rule: "«Haber» impersonal va siempre en singular: hubo." }
    ],
    halvesSets: {
      default: [
        { left: "La función referencial", right: "informa de manera objetiva sobre el contexto." },
        { left: "La función metalingüística", right: "emplea la lengua para hablar del propio código." },
        { left: "La adecuación textual", right: "adapta el registro y vocabulario al destinatario." },
        { left: "Los hiatos con vocal cerrada tónica", right: "llevan tilde siempre aunque rompan la regla general." },
        { left: "El pronombre personal «ti»", right: "no lleva tilde diacrítica nunca." },
        { left: "El sustantivo colectivo", right: "nombra en singular un conjunto de seres." },
        { left: "El Predicado Nominal", right: "se forma con ser, estar o parecer más un Atributo." },
        { left: "La prueba de la concordancia", right: "permite localizar el sujeto cambiando el número del verbo." }
      ]
    },
    trueFalseItems: [
      { sentence: "«El pronombre personal 'ti' nunca lleva tilde diacrítica.»", isCorrect: true, rule: "Verdadero: «ti» nunca lleva tilde." },
      { sentence: "«En 'Me encantan las películas de aventuras', el sujeto es 'yo'.»", isCorrect: false, rule: "Falso: el sujeto es «las películas de aventuras» porque concuerda en plural con «encantan»." },
      { sentence: "«La palabra 'búho' lleva tilde por formar un hiato con vocal cerrada tónica.»", isCorrect: true, rule: "Verdadero: la 'h' intercalada no impide el hiato y la 'ú' tónica siempre se acentúa." },
      { sentence: "«En 'Este cuaderno es mío', la palabra 'Este' es un pronombre demostrativo.»", isCorrect: false, rule: "Falso: como acompaña al sustantivo «cuaderno», es un determinante demostrativo." },
      { sentence: "«Todo atributo en un predicado nominal se sustituye por el pronombre neutro 'lo'.»", isCorrect: true, rule: "Verdadero: «Los alumnos están muy contentos» -> «Los alumnos lo están»." },
      { sentence: "«Coherencia y cohesión significan exactamente lo mismo.»", isCorrect: false, rule: "Falso: coherencia es unidad temática y sentido global; cohesión son los enlaces gramaticales." }
    ],
    scrambleSentences: [
      { words: ["El", "emisor", "transmite", "un", "mensaje", "al", "receptor."], full: "El emisor transmite un mensaje al receptor.", rule: "Elementos fundamentales del proceso comunicativo." },
      { words: ["Las", "palabras", "esdrújulas", "siempre", "llevan", "tilde."], full: "Las palabras esdrújulas siempre llevan tilde.", rule: "Regla general de acentuación de las esdrújulas." },
      { words: ["El", "determinante", "acompaña", "al", "sustantivo", "y", "concuerda."], full: "El determinante acompaña al sustantivo y concuerda.", rule: "Diferencia clave frente al pronombre, que sustituye al sustantivo." },
      { words: ["El", "atributo", "siempre", "se", "sustituye", "por", "lo."], full: "El atributo siempre se sustituye por lo.", rule: "Prueba básica para identificar el atributo del Predicado Nominal." }
    ]
  },

  // MODALIDAD 5 DEL PDF: LAS 20 PAREJAS OFICIALES DE DRAG & DROP / MEMORY CARDS
  vocabularyCategories: [
    {
      id: "bloque1-comunicacion-texto",
      title: "Comunicación y Propiedades del Texto",
      esTitle: "PDF 1.º ESO · Parejas 1 a 6",
      fromPdf: true,
      icon: "💬",
      desc: "Elementos de la comunicación, funciones del lenguaje y propiedades textuales.",
      items: [
        { en: "Emisor", es: "Quien produce y envía el mensaje.", icon: "🗣️" },
        { en: "Código", es: "Conjunto de signos y reglas compartidos.", icon: "🔑" },
        { en: "Función apelativa", es: "Busca una reacción o conducta en el receptor.", icon: "📢" },
        { en: "Función metalingüística", es: "Emplea la lengua para hablar de la propia lengua.", icon: "📖" },
        { en: "Coherencia", es: "Unidad temática y sentido lógico del texto.", icon: "🧠" },
        { en: "Cohesión", es: "Conexión gramatical entre las oraciones del texto.", icon: "🔗" }
      ]
    },
    {
      id: "bloque2-acentuacion-1eso",
      title: "Acentuación, Diptongos e Hiatos",
      esTitle: "PDF 1.º ESO · Parejas 7 a 10",
      fromPdf: true,
      icon: "✍️",
      desc: "Reglas esenciales de sílaba tónica, diptongos e hiatos.",
      items: [
        { en: "Palabra aguda", es: "Sílaba tónica en última posición.", icon: "🔚" },
        { en: "Palabra llana", es: "Sílaba tónica en penúltima posición.", icon: "⬅️" },
        { en: "Hiato", es: "Dos vocales seguidas en sílabas diferentes.", icon: "✂️" },
        { en: "Diptongo", es: "Dos vocales unidas en la misma sílaba.", icon: "🤝" }
      ]
    },
    {
      id: "bloque3-morfologia-1eso",
      title: "Morfología y Formación de Palabras",
      esTitle: "PDF 1.º ESO · Parejas 11 a 16",
      fromPdf: true,
      icon: "🧩",
      desc: "Sustantivos, determinantes, pronombres, adverbios y palabras compuestas.",
      items: [
        { en: "Sustantivo colectivo", es: "Nombra en singular un conjunto de seres.", icon: "🐑" },
        { en: "Sustantivo abstracto", es: "Designa ideas o sentimientos no tangibles.", icon: "💭" },
        { en: "Determinante", es: "Acompaña al sustantivo y concuerda con él.", icon: "🏷️" },
        { en: "Pronombre", es: "Sustituye al sustantivo en la oración.", icon: "🔄" },
        { en: "Adverbio", es: "Palabra invariable que indica lugar, tiempo o modo.", icon: "🧭" },
        { en: "Palabra compuesta", es: "Formada por la unión de dos o más lexemas.", icon: "🧱" }
      ]
    },
    {
      id: "bloque4-sintaxis-literatura-1eso",
      title: "Sintaxis Básica y Recursos Literarios",
      esTitle: "PDF 1.º ESO · Parejas 17 a 20",
      fromPdf: true,
      icon: "🏗️",
      desc: "Predicado nominal, sujeto omitido, metáfora y personificación.",
      items: [
        { en: "Predicado nominal", es: "Verbo copulativo más atributo.", icon: "⚖️" },
        { en: "Sujeto omitido", es: "No aparece escrito, se deduce por la desinencia verbal.", icon: "🕵️" },
        { en: "Metáfora", es: "Identificación directa entre plano real e imaginario.", icon: "✨" },
        { en: "Personificación", es: "Atribuir rasgos humanos a seres inanimados.", icon: "🌬️" }
      ]
    }
  ]
};
