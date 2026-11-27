/**
 * ============================================================================
 * AULA QUEST · DATA MODULE: 1.º ESO — MATEMÁTICAS
 * ============================================================================
 * Contenido completo extraído de los PDFs oficiales LOMLOE de 1.º ESO:
 *  - Apuntes de Matemáticas — 1.º ESO (4 temas completos en studyNotes)
 *  - Banco de Actividades Resueltas — Matemáticas 1.º ESO (100 ejercicios resueltos:
 *    20 Multiple Choice + 20 Spot the Mistake + 20 Gap-Fill + 20 Odd One Out +
 *    20 parejas Drag & Drop / Memory Cards).
 *
 * Compatible con file:// (sin fetch) y GitHub Pages.
 */
window.AULA_DATA = window.AULA_DATA || {};

window.AULA_DATA["1-eso-matematicas"] = {
  meta: {
    key: "1-eso-matematicas",
    course: "1-eso",
    courseLabel: "1.º ESO",
    subject: "matematicas",
    subjectLabel: "Matemáticas",
    langCode: "es-ES",
    heroBadge: "📐 1.º ESO · MATEMÁTICAS · 100 ACTIVIDADES OFICIALES LOMLOE",
    heroTitle: "Domina las Matemáticas de 1.º ESO con apuntes y 100 retos",
    heroDesc: "Entrena Números enteros y divisibilidad, Fracciones, Potencias y porcentajes, Álgebra de 1.º grado y Geometría plana con fórmulas claras, alertas de examen y 16 minijuegos interactivos.",
    labels: {
      block1Name: "Desafío Matemático",
      block1Sub: "4 temas oficiales de 1.º ESO + 10 mecánicas de cálculo y álgebra",
      block1Tags: ["Enteros y m.c.m./m.c.d.", "Fracciones", "Potencias y %", "Ecuaciones y Áreas"],
      block1MenuTitle: "Elige un tema de Matemáticas (1.º ESO)",
      block1MenuSub: "Selecciona una mecánica o deja «Mezcla Dinámica» y pulsa un tema. Abre «📖 Apuntes» para repasar fórmulas y alertas de examen.",
      block2Name: "Arena de Fórmulas y Conceptos",
      block2Sub: "20 parejas de fórmulas + 20 Elemento Intruso + Ahorcado y Audio",
      block2Tags: ["Memory 3D y Arrastra", "20 Elemento Intruso", "Ahorcado ❤️", "Audio Fórmulas 🔊"],
      block2MenuTitle: "Arena de Fórmulas y Conceptos (1.º ESO)",
      block2MenuSub: "Domina las 20 parejas oficiales de fórmulas/equivalencias y los 20 retos de Elemento Intruso de 1.º ESO.",
      infiniteName: "Modo Infinito",
      infiniteSub: "Alterna los 16 juegos de Matemáticas 1.º ESO sin repetir",
      pairLeftTitle: "Expresión o concepto (arrastra o toca)",
      pairRightTitle: "Equivalencia o fórmula (suelta aquí)",
      langTagA: "CONCEPTO",
      langTagB: "FÓRMULA",
      listenPrompt: "Pulsa para escuchar el concepto o expresión matemática en español y responde:",
      hangmanHintPrefix: "Fórmula o definición",
      scrambleHintPrefix: "Pista matemática",
      mechanics: {
        "gap-fill": { label: "1. Resuelve y Escribe", icon: "✍️", desc: "20 cálculos paso a paso" },
        "multiple-choice": { label: "2. Test de Cálculo", icon: "🎯", desc: "20 problemas de examen" },
        "sentence-scramble": { label: "3. Ordena el Paso", icon: "🧱", desc: "Reconstruye la regla" },
        "spot-mistake": { label: "4. Caza el Error", icon: "🔍", desc: "20 errores matemáticos" },
        "true-false": { label: "5. Verdadero o Falso", icon: "⚖️", desc: "¿Igualdad cierta o trampa?" },
        "match-halves": { label: "6. Une Fórmulas", icon: "🔗", desc: "Conecta operación y valor" },
        "verb-sprint": { label: "7. Sprint de Cálculo ⏱️", icon: "⚡", desc: "Calcula en 15 segundos" },
        "time-expression": { label: "8. Pieza Clave", icon: "🧮", desc: "Completa la igualdad" },
        "comp-sup-builder": { label: "9. Taller Algebraico", icon: "📏", desc: "Transforma y despeja" },
        "modal-scenarios": { label: "10. Problemas Reales", icon: "🚦", desc: "Aplica la matemática" },
        "memory-cards": { label: "11. Memory 3D", icon: "🃏", desc: "20 parejas de fórmulas" },
        "drag-drop": { label: "12. Arrastra y Une", icon: "🧲", desc: "Concepto y equivalencia" },
        "odd-one-out": { label: "13. Elemento Intruso", icon: "🕵️", desc: "20 retos oficiales" },
        "hangman": { label: "14. Ahorcado", icon: "❤️", desc: "Adivina el concepto" },
        "word-scramble": { label: "15. Anagrama", icon: "🔤", desc: "Ordena las letras" },
        "listening-challenge": { label: "16. Audio Reto 🎧", icon: "🔊", desc: "Escucha y reconoce" }
      }
    }
  },

  grammarTopics: [
    {
      id: "enteros-jerarquia-divisibilidad-1eso",
      title: "Tema 1. Números enteros, jerarquía de operaciones y divisibilidad",
      shortDesc: "Jerarquía de operaciones, números enteros (ℤ), regla de signos y m.c.d. / m.c.m.",
      icon: "🔢",
      studyNotes: {
        summary: "Dominamos el orden exacto de la <strong>jerarquía de operaciones</strong>, las reglas de suma, resta, multiplicación y división con <strong>números enteros (ℤ)</strong> y el cálculo del <strong>m.c.d. y m.c.m.</strong> mediante descomposición en factores primos.",
        tables: [
          {
            title: "Jerarquía, Números Enteros y Divisibilidad",
            headers: ["Concepto", "Regla y ejemplos"],
            rows: [
              ["<strong>Jerarquía de operaciones</strong>", "<strong>1.º</strong> Paréntesis y corchetes · <strong>2.º</strong> Potencias y raíces · <strong>3.º</strong> Multiplicaciones y divisiones (de izquierda a derecha) · <strong>4.º</strong> Sumas y restas."],
              ["<strong>Suma y resta en ℤ</strong>", "<strong>Mismo signo:</strong> se suman sus valores absolutos y se mantiene el signo (<em>−4 − 6 = −10</em>).<br><strong>Distinto signo:</strong> se restan y se deja el signo del mayor en valor absoluto (<em>−8 + 5 = −3</em>)."],
              ["<strong>Regla de los signos (× y ÷)</strong>", "<strong>Signos iguales</strong> dan positivo: <em>(+) × (+) = +</em> ; <em>(−) × (−) = +</em>.<br><strong>Signos distintos</strong> dan negativo: <em>(+) × (−) = −</em>."],
              ["<strong>Números primos, m.c.d. y m.c.m.</strong>", "<strong>Primo:</strong> solo tiene dos divisores (1 y él mismo: <em>2, 3, 5, 7, 11, 13...</em>).<br><strong>m.c.d.:</strong> factores primos <em>comunes al menor exponente</em>.<br><strong>m.c.m.:</strong> factores primos <em>comunes y no comunes al mayor exponente</em>."]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: En operaciones como 3 + 2 × 5, se multiplica primero (3 + 10 = 13, nunca 5 × 5 = 25).",
          "Recuerda también que −(−4) = +4."
        ]
      },
      questions: [
        { sentence: "Calcula 4 + 3 × 5: ___", keyword: "primero se multiplica", options: ["19", "35", "12", "23"], correct: 0, base: "19", ruleTitle: "Jerarquía de operaciones", explanation: "Primero se multiplica: 3 × 5 = 15, y luego se suma: 4 + 15 = 19." },
        { sentence: "Calcula (−6) × (−4): ___", keyword: "menos por menos es más", options: ["+24", "−24", "−10", "+10"], correct: 0, base: "+24", ruleTitle: "Regla de los signos", explanation: "Al multiplicar dos números negativos, menos por menos es más: +24." },
        { sentence: "¿Cuál es el m.c.m.(12, 18)? ___", keyword: "12 = 2²×3 ; 18 = 2×3²", options: ["36", "6", "72", "18"], correct: 0, base: "36", ruleTitle: "Mínimo común múltiplo", explanation: "Comunes y no comunes al mayor exponente: 2² × 3² = 4 × 9 = 36." },
        { sentence: "¿Cuál es el m.c.d.(24, 36)? ___", keyword: "comunes al menor exponente", options: ["12", "6", "4", "72"], correct: 0, base: "12", ruleTitle: "Máximo común divisor", explanation: "Factores primos comunes al menor exponente: 2² × 3 = 12." },
        { sentence: "¿Cuál de estos números es primo? ___", keyword: "solo divisible entre 1 y sí mismo", options: ["29", "21", "27", "33"], correct: 0, base: "29", ruleTitle: "Números primos", explanation: "29 solo es divisible por 1 y 29 (21 = 3×7, 27 = 3³, 33 = 3×11)." }
      ]
    },
    {
      id: "fracciones-decimales-1eso",
      title: "Tema 2. Fracciones y números decimales",
      shortDesc: "Suma y resta con m.c.m., producto en línea, división en cruz y fracción irreducible",
      icon: "🍕",
      studyNotes: {
        summary: "Para operar con <strong>fracciones</strong> aplicamos el procedimiento específico de cada operación y simplificamos siempre hasta llegar a la <strong>fracción irreducible</strong>.",
        tables: [
          {
            title: "Operaciones fundamentales con fracciones",
            headers: ["Operación", "Procedimiento", "Ejemplo resuelto"],
            rows: [
              ["<strong>Suma y resta</strong>", "Reducir a común denominador usando el m.c.m. y operar los numeradores.", "<strong>1/2 + 1/3 = 3/6 + 2/6 = 5/6</strong>"],
              ["<strong>Multiplicación</strong>", "En línea: numerador por numerador y denominador por denominador.", "<strong>(2/5) × (3/4) = 6/20 = 3/10</strong>"],
              ["<strong>División</strong>", "Multiplicar en cruz (o multiplicar por la fracción inversa).", "<strong>(2/3) ÷ (4/5) = 10/12 = 5/6</strong>"],
              ["<strong>Fracción de una cantidad</strong>", "Multiplicar la cantidad por el numerador y dividir entre el denominador.", "<strong>3/4 de 20 = (20 × 3) ÷ 4 = 15</strong>"]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: Simplifica siempre el resultado final dividiendo numerador y denominador por el mismo número hasta obtener la fracción irreducible."
        ]
      },
      questions: [
        { sentence: "Simplifica la fracción 18/24 hasta hacerla irreducible: ___", keyword: "divide arriba y abajo entre 6", options: ["3/4", "9/12", "6/8", "2/3"], correct: 0, base: "3/4", ruleTitle: "Fracción irreducible", explanation: "Dividiendo numerador (18) y denominador (24) entre su m.c.d. (6) obtenemos 3/4." },
        { sentence: "Calcula 1/2 + 1/4: ___", keyword: "común denominador 4", options: ["3/4", "2/6", "1/6", "2/4"], correct: 0, base: "3/4", ruleTitle: "Suma de fracciones", explanation: "Reducimos a denominador común 4: 2/4 + 1/4 = 3/4." },
        { sentence: "Calcula (2/3) × (3/5): ___", keyword: "en línea y simplifica", options: ["2/5", "5/8", "6/8", "10/9"], correct: 0, base: "2/5", ruleTitle: "Multiplicación de fracciones", explanation: "En línea da 6/15, que simplificado dividiendo entre 3 es 2/5." },
        { sentence: "¿Cuánto es 2/5 de 40? ___", keyword: "(40 × 2) ÷ 5", options: ["16", "8", "20", "10"], correct: 0, base: "16", ruleTitle: "Fracción de una cantidad", explanation: "Multiplicamos 40 × 2 = 80 y dividimos entre 5: 80 ÷ 5 = 16." }
      ]
    },
    {
      id: "potencias-raices-proporcionalidad-1eso",
      title: "Tema 3. Potencias, raíces cuadradas y proporcionalidad",
      shortDesc: "Propiedades de potencias de igual base, raíces exactas, regla de tres y porcentajes",
      icon: "⚡",
      studyNotes: {
        summary: "Operamos con <strong>potencias de la misma base</strong> sumando, restando o multiplicando exponentes, calculamos <strong>raíces cuadradas exactas</strong> y resolvemos problemas de <strong>proporcionalidad directa y porcentajes</strong>.",
        tables: [
          {
            title: "Potencias, Raíces y Proporcionalidad Directa",
            headers: ["Bloque", "Fórmula y ejemplo"],
            rows: [
              ["<strong>Propiedades de potencias (misma base)</strong>", "<strong>Producto:</strong> <em>aᵐ × aⁿ = aᵐ⁺ⁿ</em>.<br><strong>Cociente:</strong> <em>aᵐ ÷ aⁿ = aᵐ⁻ⁿ</em>.<br><strong>Potencia de potencia:</strong> <em>(aᵐ)ⁿ = aᵐˣⁿ</em>.<br><strong>Exponente cero:</strong> todo número distinto de 0 elevado a 0 vale 1 (<em>5⁰ = 1</em>)."],
              ["<strong>Raíz cuadrada exacta</strong>", "<strong>√a = b</strong> porque <strong>b² = a</strong> (ej. <em>√49 = 7</em>)."],
              ["<strong>Proporcionalidad directa y %</strong>", "Dos magnitudes son directamente proporcionales si al multiplicar una por un número, la otra se multiplica por el mismo.<br><strong>p% de C = (p × C) ÷ 100</strong>."]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: 2³ significa 2 × 2 × 2 = 8, nunca 2 × 3 = 6.",
          "Además, (−3)² = +9 (el cuadrado afecta al signo dentro del paréntesis), pero −3² = −9."
        ]
      },
      questions: [
        { sentence: "El valor de 2⁴ es: ___", keyword: "2 × 2 × 2 × 2", options: ["16", "8", "6", "32"], correct: 0, base: "16", ruleTitle: "Definición de potencia", explanation: "2⁴ = 2 × 2 × 2 × 2 = 16 (nunca multipliques base por exponente)." },
        { sentence: "El valor de 7⁰ es: ___", keyword: "exponente 0", options: ["1", "0", "7", "−1"], correct: 0, base: "1", ruleTitle: "Potencia de exponente 0", explanation: "Todo número distinto de 0 elevado a 0 vale siempre 1." },
        { sentence: "Reduce a una sola potencia 5³ × 5⁴: ___", keyword: "misma base -> suma exponentes", options: ["5⁷", "5¹²", "25⁷", "5¹"], correct: 0, base: "5⁷", ruleTitle: "Producto de potencias de igual base", explanation: "Se mantiene la base 5 y se suman los exponentes: 3 + 4 = 7 -> 5⁷." },
        { sentence: "¿Cuánto es √81? ___", keyword: "9² = 81", options: ["9", "8", "40,5", "7"], correct: 0, base: "9", ruleTitle: "Raíz cuadrada exacta", explanation: "√81 = 9 porque 9² = 9 × 9 = 81." },
        { sentence: "Calcula el 25% de 80: ___", keyword: "(25 × 80) ÷ 100", options: ["20", "15", "25", "40"], correct: 0, base: "20", ruleTitle: "Cálculo de porcentaje", explanation: "El 25% es la cuarta parte: (25 × 80) ÷ 100 = 80 ÷ 4 = 20." },
        { sentence: "Si 3 cuadernos cuestan 6 €, ¿cuánto cuestan 5 cuadernos? ___", keyword: "proporcionalidad directa", options: ["10 €", "8 €", "9 €", "12 €"], correct: 0, base: "10 €", ruleTitle: "Reducción a la unidad / Regla de tres", explanation: "Cada cuaderno cuesta 6 ÷ 3 = 2 €, por tanto 5 cuadernos cuestan 5 × 2 = 10 €." }
      ]
    },
    {
      id: "algebra-geometria-plana-1eso",
      title: "Tema 4. Álgebra básica y geometría plana",
      shortDesc: "Monomios semejantes, ecuaciones de 1.º grado, áreas y perímetros de figuras planas",
      icon: "📐",
      studyNotes: {
        summary: "Operamos con <strong>monomios semejantes</strong>, despejamos la incógnita <code>x</code> en <strong>ecuaciones de 1.º grado</strong> y aplicamos las fórmulas de <strong>áreas y perímetros</strong> de las figuras planas.",
        tables: [
          {
            title: "Álgebra básica y Geometría Plana",
            headers: ["Bloque", "Reglas, fórmulas y ejemplos"],
            rows: [
              ["<strong>Monomios semejantes</strong>", "Solo se pueden sumar o restar monomios con la <strong>misma parte literal</strong> (<em>3x + 5x = 8x</em>; <em>2x + 3y</em> no se puede agrupar)."],
              ["<strong>Ecuaciones de 1.º grado</strong>", "Agrupamos términos con <em>x</em> en un miembro y números en el otro (lo que suma pasa restando, lo que multiplica pasa dividiendo).<br>Ejemplo: <em>3x − 5 = 10 → 3x = 15 → x = 5</em>."],
              ["<strong>Áreas y perímetros clave</strong>", "<strong>Rectángulo:</strong> <em>A = b × h</em> · <strong>Triángulo:</strong> <em>A = (b × h) ÷ 2</em> · <strong>Rombo:</strong> <em>A = (D × d) ÷ 2</em> · <strong>Círculo:</strong> <em>A = π × r²</em> · <strong>Circunferencia:</strong> <em>L = 2 × π × r</em> (π ≈ 3,14)."]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: Comprueba siempre tu solución de la ecuación sustituyendo el valor de x en el enunciado original.",
          "No confundas perímetro (suma de lados, en cm) con área (superficie, en cm²)."
        ]
      },
      questions: [
        { sentence: "Reduce 5x + 2x − 4x: ___", keyword: "5 + 2 − 4", options: ["3x", "11x", "3x³", "7x"], correct: 0, base: "3x", ruleTitle: "Suma y resta de monomios semejantes", explanation: "Operamos los coeficientes y mantenemos la parte literal x: (5 + 2 − 4)x = 3x." },
        { sentence: "Resuelve 2x + 3 = 11: ___", keyword: "2x = 11 − 3", options: ["x = 4", "x = 7", "x = 3", "x = 5"], correct: 0, base: "x = 4", ruleTitle: "Ecuación de 1.º grado", explanation: "El +3 pasa restando: 2x = 8 -> x = 8 ÷ 2 = 4." },
        { sentence: "Resuelve 3x − 6 = 9: ___", keyword: "3x = 9 + 6", options: ["x = 5", "x = 1", "x = 3", "x = 4"], correct: 0, base: "x = 5", ruleTitle: "Ecuación de 1.º grado", explanation: "El −6 pasa sumando: 3x = 15 -> x = 15 ÷ 3 = 5." },
        { sentence: "El área de un triángulo de base 10 cm y altura 6 cm es: ___", keyword: "(b × h) ÷ 2", options: ["30 cm²", "60 cm²", "16 cm²", "32 cm²"], correct: 0, base: "30 cm²", ruleTitle: "Área del triángulo", explanation: "A = (10 × 6) ÷ 2 = 60 ÷ 2 = 30 cm²." },
        { sentence: "El perímetro de un cuadrado de lado 7 cm es: ___", keyword: "suma de los 4 lados", options: ["28 cm", "49 cm", "14 cm", "21 cm"], correct: 0, base: "28 cm", ruleTitle: "Perímetro del cuadrado", explanation: "El perímetro es la suma de sus 4 lados iguales: 4 × 7 = 28 cm (49 cm² sería el área)." }
      ]
    }
  ],

  engineBanks: {
    mode: "es-matematicas",

    // MODALIDAD 2 DEL PDF: 20 SPOT THE MISTAKE COMPLETOS
    curatedMistakes: [
      { topicId: "enteros-jerarquia-divisibilidad-1eso", tokens: ["2", "+", "3", "×", "4", "=", "20"], badIndex: 6, fix: "14", rule: "Por jerarquía de operaciones, primero 3 × 4 = 12 y luego 2 + 12 = 14." },
      { topicId: "enteros-jerarquia-divisibilidad-1eso", tokens: ["−5", "−", "3", "=", "+8"], badIndex: 4, fix: "−8", accepts: ["-8"], rule: "Dos números negativos sumados mantienen el signo negativo: −5 − 3 = −8." },
      { topicId: "enteros-jerarquia-divisibilidad-1eso", tokens: ["(−2)", "×", "(−5)", "=", "−10"], badIndex: 4, fix: "+10", accepts: ["10"], rule: "Por la regla de los signos, menos por menos es más: +10." },
      { topicId: "fracciones-decimales-1eso", tokens: ["1/2", "+", "1/3", "=", "2/5"], badIndex: 4, fix: "5/6", rule: "Nunca se suman denominadores: con m.c.m.(2, 3) = 6 queda 3/6 + 2/6 = 5/6." },
      { topicId: "potencias-raices-proporcionalidad-1eso", tokens: ["3²", "=", "6"], badIndex: 2, fix: "9", rule: "3² significa multiplicar el 3 por sí mismo: 3 × 3 = 9 (no 3 × 2)." },
      { topicId: "potencias-raices-proporcionalidad-1eso", tokens: ["(−4)²", "=", "−16"], badIndex: 2, fix: "+16", accepts: ["16"], rule: "Base negativa entre paréntesis elevada a exponente par da positivo: (−4) × (−4) = +16." },
      { topicId: "potencias-raices-proporcionalidad-1eso", tokens: ["2³", "×", "2²", "=", "2⁶"], badIndex: 4, fix: "2⁵", accepts: ["2^5", "32"], rule: "En producto de potencias de igual base se suman los exponentes: 3 + 2 = 5 -> 2⁵." },
      { topicId: "potencias-raices-proporcionalidad-1eso", tokens: ["(3²)⁴", "=", "3⁶"], badIndex: 2, fix: "3⁸", accepts: ["3^8"], rule: "En potencia de una potencia se multiplican los exponentes: 2 × 4 = 8 -> 3⁸." },
      { topicId: "potencias-raices-proporcionalidad-1eso", tokens: ["10⁰", "=", "0"], badIndex: 2, fix: "1", rule: "Cualquier base distinta de 0 elevada a 0 vale siempre 1." },
      { topicId: "fracciones-decimales-1eso", tokens: ["(2/3)", "÷", "(1/2)", "=", "2/6"], badIndex: 4, fix: "4/3", rule: "La división de fracciones se multiplica en cruz: (2 × 2) / (3 × 1) = 4/3." },
      { topicId: "potencias-raices-proporcionalidad-1eso", tokens: ["El", "10%", "de", "250", "es", "2,5"], badIndex: 5, fix: "25", rule: "El 10% de 250 se calcula dividiendo entre 10: 250 ÷ 10 = 25." },
      { topicId: "algebra-geometria-plana-1eso", tokens: ["3x", "+", "2x", "=", "5x²"], badIndex: 4, fix: "5x", rule: "Al sumar monomios semejantes solo se suman coeficientes; el exponente no cambia: 5x." },
      { topicId: "algebra-geometria-plana-1eso", tokens: ["2x", "+", "3y", "=", "5xy"], badIndex: 4, fix: "2x + 3y", accepts: ["no se puede agrupar", "2x+3y"], rule: "No son monomios semejantes (distinta letra), por lo que no se pueden agrupar: queda 2x + 3y." },
      { topicId: "algebra-geometria-plana-1eso", tokens: ["En", "x + 5 = 12,", "x", "=", "17"], badIndex: 4, fix: "7", accepts: ["12 - 5 = 7"], rule: "Lo que está sumando (+5) pasa al otro miembro restando: x = 12 − 5 = 7." },
      { topicId: "algebra-geometria-plana-1eso", tokens: ["En", "4x = 20,", "x", "=", "16"], badIndex: 4, fix: "5", accepts: ["20 / 4 = 5"], rule: "El 4 que multiplica a la x pasa dividiendo: x = 20 ÷ 4 = 5." },
      { topicId: "enteros-jerarquia-divisibilidad-1eso", tokens: ["El", "número", "15", "es", "primo"], badIndex: 4, fix: "compuesto", rule: "15 es compuesto porque tiene más de dos divisores (15 = 3 × 5)." },
      { topicId: "enteros-jerarquia-divisibilidad-1eso", tokens: ["El", "m.c.d.(8, 12)", "es", "24"], badIndex: 3, fix: "4", rule: "24 es el m.c.m.(8, 12); el máximo común divisor m.c.d.(8, 12) es 4." },
      { topicId: "algebra-geometria-plana-1eso", tokens: ["El", "área", "del", "triángulo", "es", "b × h"], badIndex: 5, fix: "(b × h) ÷ 2", accepts: ["(b*h)/2", "b*h/2", "(b x h) / 2"], rule: "En el área del triángulo siempre hay que dividir entre 2: (b × h) ÷ 2." },
      { topicId: "potencias-raices-proporcionalidad-1eso", tokens: ["√36", "=", "18"], badIndex: 2, fix: "6", rule: "Hacer la raíz cuadrada no es dividir entre 2: √36 = 6 porque 6² = 36." },
      { topicId: "enteros-jerarquia-divisibilidad-1eso", tokens: ["12", "−", "(−3)", "=", "9"], badIndex: 4, fix: "15", rule: "Un signo menos delante de un paréntesis negativo pasa a más: 12 + 3 = 15." }
    ],

    // MODALIDAD 3 DEL PDF: 20 GAP-FILL COMPLETOS
    gapFillItems: [
      { topicId: "enteros-jerarquia-divisibilidad-1eso", sentence: "Calcula: −7 + 12 = ___", keyword: "distinto signo -> se restan", base: "enteros", answer: "5", accepts: ["+5"], rule: "Tienen distinto signo: 12 − 7 = 5 con el signo del mayor (+5)." },
      { topicId: "enteros-jerarquia-divisibilidad-1eso", sentence: "Calcula: (−18) ÷ 3 = ___", keyword: "menos entre más es menos", base: "división en ℤ", answer: "-6", accepts: ["−6"], rule: "18 ÷ 3 = 6 y menos entre más da negativo: −6." },
      { topicId: "enteros-jerarquia-divisibilidad-1eso", sentence: "Calcula: 10 − 2 × (3 + 1) = ___", keyword: "1.º paréntesis, 2.º producto", base: "jerarquía", answer: "2", rule: "Paréntesis: 3 + 1 = 4 -> Producto: 2 × 4 = 8 -> Resta: 10 − 8 = 2." },
      { topicId: "enteros-jerarquia-divisibilidad-1eso", sentence: "Calcula el m.c.m.(6, 8) = ___", keyword: "6 = 2×3 ; 8 = 2³", base: "m.c.m.", answer: "24", rule: "Factores comunes y no comunes al mayor exponente: 2³ × 3 = 8 × 3 = 24." },
      { topicId: "enteros-jerarquia-divisibilidad-1eso", sentence: "Calcula el m.c.d.(15, 25) = ___", keyword: "15 = 3×5 ; 25 = 5²", base: "m.c.d.", answer: "5", rule: "El único factor primo común al menor exponente es 5." },
      { topicId: "fracciones-decimales-1eso", sentence: "Calcula: 3/5 + 1/5 = ___", keyword: "mismo denominador", base: "fracciones", answer: "4/5", accepts: ["0,8", "0.8"], rule: "Al tener el mismo denominador (5), se suman los numeradores: 3 + 1 = 4 -> 4/5." },
      { topicId: "fracciones-decimales-1eso", sentence: "Fracción irreducible de 12/16 = ___", keyword: "divide entre 4", base: "simplificación", answer: "3/4", rule: "Dividiendo numerador y denominador entre 4 obtenemos 3/4." },
      { topicId: "fracciones-decimales-1eso", sentence: "Calcula y simplifica: (4/7) × (7/2) = ___", keyword: "28 / 14", base: "producto de fracciones", answer: "2", accepts: ["2/1"], rule: "(4 × 7) / (7 × 2) = 28 / 14 = 2." },
      { topicId: "fracciones-decimales-1eso", sentence: "Calcula: 3/4 de 100 = ___", keyword: "(100 × 3) ÷ 4", base: "fracción de cantidad", answer: "75", rule: "(100 ÷ 4) × 3 = 25 × 3 = 75." },
      { topicId: "fracciones-decimales-1eso", sentence: "Expresa 0,75 en fracción irreducible: ___", keyword: "75 / 100 simplificado", base: "decimal a fracción", answer: "3/4", rule: "0,75 = 75/100; dividiendo arriba y abajo entre 25 resulta 3/4." },
      { topicId: "potencias-raices-proporcionalidad-1eso", sentence: "Calcula la potencia: 3³ = ___", keyword: "3 × 3 × 3", base: "potencia", answer: "27", rule: "3³ = 3 × 3 × 3 = 27." },
      { topicId: "potencias-raices-proporcionalidad-1eso", sentence: "Completa el exponente: 6⁵ ÷ 6³ = 6 elevado a ___", keyword: "cociente -> resta exponentes", base: "5 − 3", answer: "2", accepts: ["6^2", "6²"], rule: "En división de potencias de la misma base se restan los exponentes: 5 − 3 = 2." },
      { topicId: "potencias-raices-proporcionalidad-1eso", sentence: "Calcula la raíz cuadrada: √144 = ___", keyword: "12 × 12 = 144", base: "raíz exacta", answer: "12", rule: "√144 = 12 porque 12² = 144." },
      { topicId: "potencias-raices-proporcionalidad-1eso", sentence: "Calcula el 20% de 150 = ___", keyword: "(20 × 150) ÷ 100", base: "porcentaje", answer: "30", rule: "(20 × 150) ÷ 100 = 3000 ÷ 100 = 30." },
      { topicId: "algebra-geometria-plana-1eso", sentence: "Lenguaje algebraico: «El doble de un número x más 3» = ___", keyword: "doble = 2x", base: "expresión algebraica", answer: "2x + 3", accepts: ["2x+3", "2*x+3"], rule: "El doble de x es 2x, y al sumarle 3 queda 2x + 3." },
      { topicId: "algebra-geometria-plana-1eso", sentence: "Resuelve la ecuación: x − 9 = 4 → x = ___", keyword: "4 + 9", base: "ecuación 1.º grado", answer: "13", accepts: ["x = 13", "x=13"], rule: "El −9 pasa sumando al segundo miembro: x = 4 + 9 = 13." },
      { topicId: "algebra-geometria-plana-1eso", sentence: "Resuelve la ecuación: 5x = 35 → x = ___", keyword: "35 ÷ 5", base: "ecuación 1.º grado", answer: "7", accepts: ["x = 7", "x=7"], rule: "El 5 que multiplica pasa dividiendo: x = 35 ÷ 5 = 7." },
      { topicId: "algebra-geometria-plana-1eso", sentence: "Resuelve la ecuación: 4x + 2 = 18 → x = ___", keyword: "4x = 16", base: "ecuación 1.º grado", answer: "4", accepts: ["x = 4", "x=4"], rule: "4x = 18 − 2 = 16 -> x = 16 ÷ 4 = 4." },
      { topicId: "algebra-geometria-plana-1eso", sentence: "Área de un rectángulo de 8 cm × 5 cm = ___ cm²", keyword: "A = b × h", base: "8 × 5", answer: "40", accepts: ["40 cm²", "40 cm2"], rule: "El área del rectángulo es base por altura: 8 × 5 = 40 cm²." },
      { topicId: "algebra-geometria-plana-1eso", sentence: "Perímetro de un triángulo equilátero de lado 9 cm = ___ cm", keyword: "3 lados iguales", base: "3 × 9", answer: "27", accepts: ["27 cm"], rule: "Un triángulo equilátero tiene 3 lados iguales: P = 3 × 9 = 27 cm." }
    ],

    // MODALIDAD 4 DEL PDF: 20 ODD ONE OUT COMPLETOS
    oddOneOutItems: [
      { words: ["2", "3", "5", "9"], intruder: "9", icon: "🔢", rule: "9 es un número compuesto (3 × 3); los demás son primos." },
      { words: ["1/2", "2/4", "3/6", "3/5"], intruder: "3/5", icon: "🍕", rule: "3/5 equivale a 0,6; las demás son fracciones equivalentes a 1/2." },
      { words: ["4", "9", "16", "20"], intruder: "20", icon: "⬛", rule: "20 no es un cuadrado perfecto; los demás son 2², 3² y 4²." },
      { words: ["−5", "−12", "−1", "+4"], intruder: "+4", icon: "➕", rule: "+4 es un número entero positivo; los demás son enteros negativos." },
      { words: ["12", "18", "24", "25"], intruder: "25", icon: "✖️", rule: "25 no es múltiplo de 6; los demás sí lo son." },
      { words: ["3x", "−5x", "7x", "4x²"], intruder: "4x²", icon: "🔤", rule: "4x² tiene grado 2 (no es monomio semejante a los demás, de grado 1)." },
      { words: ["Cuadrado", "rectángulo", "rombo", "triángulo"], intruder: "triángulo", icon: "📐", rule: "El triángulo tiene 3 lados; los demás son cuadriláteros (4 lados)." },
      { words: ["0,5", "1/2", "50%", "1/5"], intruder: "1/5", icon: "📊", rule: "1/5 equivale a 0,2 (20%); los demás equivalen todos a la mitad (0,5)." },
      { words: ["2³", "8", "√64", "6"], intruder: "6", icon: "⚡", rule: "Vale 6; todas las demás expresiones valen exactamente 8." },
      { words: ["cm", "m", "km", "cm²"], intruder: "cm²", icon: "📏", rule: "cm² es unidad de superficie (área); las demás son unidades de longitud." },
      { words: ["3/4", "6/8", "9/12", "4/3"], intruder: "4/3", icon: "🔄", rule: "4/3 es la fracción inversa; las demás son equivalentes a 3/4." },
      { words: ["10", "20", "35", "42"], intruder: "42", icon: "🖐️", rule: "42 no es divisible entre 5 (no acaba en 0 ni en 5)." },
      { words: ["x + 2 = 5", "2x = 6", "x − 1 = 2", "x + 1 = 5"], intruder: "x + 1 = 5", icon: "⚖️", rule: "Su solución es x = 4; en todas las demás ecuaciones la solución es x = 3." },
      { words: ["Base", "altura", "radio", "kilogramo"], intruder: "kilogramo", icon: "⚖️", rule: "El kilogramo es una unidad de masa; los demás son elementos geométricos." },
      { words: ["5⁰", "1⁷", "9 ÷ 9", "0⁵"], intruder: "0⁵", icon: "0️⃣", rule: "0⁵ vale 0; todas las demás expresiones valen 1." },
      { words: ["21", "14", "35", "25"], intruder: "25", icon: "7️⃣", rule: "25 no es múltiplo de 7; los demás sí (7×3, 7×2, 7×5)." },
      { words: ["Agudo", "recto", "obtuso", "equilátero"], intruder: "equilátero", icon: "🔺", rule: "Equilátero clasifica por lados; los demás son tipos de ángulos." },
      { words: ["1/4", "0,25", "25%", "40%"], intruder: "40%", icon: "¼", rule: "Todas las demás expresiones equivalen exactamente a un cuarto (25%)." },
      { words: ["(−2)²", "2²", "√16", "−2²"], intruder: "−2²", icon: "➖", rule: "−2² sin paréntesis vale −4; todas las demás expresiones valen +4." },
      { words: ["Suma", "resta", "multiplicación", "perímetro"], intruder: "perímetro", icon: "🧮", rule: "El perímetro es una magnitud geométrica; las demás son operaciones aritméticas." }
    ],

    verbSprintItems: [
      { base: "4 + 3 × 5", promptLabel: "Jerarquía de operaciones", answer: "19", note: "Primero 3 × 5 = 15, luego 4 + 15 = 19." },
      { base: "(−6) × (−4)", promptLabel: "Producto de enteros", answer: "24", note: "Menos por menos es más: +24." },
      { base: "−7 + 12", promptLabel: "Suma de enteros", answer: "5", note: "12 − 7 = 5." },
      { base: "2⁴", promptLabel: "Valor de la potencia", answer: "16", note: "2 × 2 × 2 × 2 = 16." },
      { base: "3³", promptLabel: "Valor de la potencia", answer: "27", note: "3 × 3 × 3 = 27." },
      { base: "7⁰", promptLabel: "Exponente cero", answer: "1", note: "Todo número distinto de 0 elevado a 0 vale 1." },
      { base: "√81", promptLabel: "Raíz cuadrada exacta", answer: "9", note: "9 × 9 = 81." },
      { base: "√144", promptLabel: "Raíz cuadrada exacta", answer: "12", note: "12 × 12 = 144." },
      { base: "2x + 3 = 11", promptLabel: "Despeja el valor de x", answer: "4", note: "2x = 8 -> x = 4." },
      { base: "25% de 80", promptLabel: "Porcentaje rápido", answer: "20", note: "La cuarta parte de 80 es 20." }
    ],
    timeExpressions: [
      { sentence: "En la propiedad de potencias: aᵐ × aⁿ = ___", correct: "aᵐ⁺ⁿ", distractors: ["aᵐ⁻ⁿ", "aᵐˣⁿ", "(a×a)ᵐ⁺ⁿ"], rule: "Al multiplicar potencias de la misma base se suman los exponentes." },
      { sentence: "En la propiedad de potencias: aᵐ ÷ aⁿ = ___", correct: "aᵐ⁻ⁿ", distractors: ["aᵐ⁺ⁿ", "aᵐˣⁿ", "1"], rule: "Al dividir potencias de la misma base se restan los exponentes." },
      { sentence: "En potencia de una potencia: (aᵐ)ⁿ = ___", correct: "aᵐˣⁿ", distractors: ["aᵐ⁺ⁿ", "aᵐ⁻ⁿ", "a⁰"], rule: "En potencia de otra potencia se multiplican los exponentes." },
      { sentence: "La fórmula del área de un triángulo es A = ___", correct: "(b × h) ÷ 2", distractors: ["b × h", "4 × l", "2 × π × r"], rule: "El área del triángulo es base por altura dividido entre 2." },
      { sentence: "La fórmula de la longitud de la circunferencia es L = ___", correct: "2 × π × r", distractors: ["π × r²", "b × h", "(D × d) ÷ 2"], rule: "La longitud de la circunferencia es 2 × π × r (π × r² es el área del círculo)." },
      { sentence: "Por la regla de los signos, (−) × (−) da siempre signo ___", correct: "positivo (+)", distractors: ["negativo (−)", "cero (0)", "del mayor"], rule: "Al multiplicar o dividir dos signos iguales el resultado es siempre positivo." }
    ],
    builderItems: [
      { kindLabel: "Fracción irreducible", base: "18/24", targetType: "Simplifica al máximo (a/b)", answer: "3/4", note: "Dividimos numerador y denominador entre 6: 3/4." },
      { kindLabel: "Fracción irreducible", base: "12/16", targetType: "Simplifica al máximo (a/b)", answer: "3/4", note: "Dividimos arriba y abajo entre 4: 3/4." },
      { kindLabel: "Decimal a fracción", base: "0,75", targetType: "Expresa como fracción irreducible", answer: "3/4", note: "75/100 simplificado entre 25 es 3/4." },
      { kindLabel: "Ecuación 1.º grado", base: "3x − 6 = 9", targetType: "Despeja el valor de x", answer: "5", note: "3x = 15 -> x = 5." },
      { kindLabel: "Ecuación 1.º grado", base: "4x + 2 = 18", targetType: "Despeja el valor de x", answer: "4", note: "4x = 16 -> x = 4." },
      { kindLabel: "Monomios semejantes", base: "5x + 2x − 4x", targetType: "Reduce a un solo monomio", answer: "3x", note: "(5 + 2 − 4)x = 3x." },
      { kindLabel: "Mínimo común múltiplo", base: "m.c.m.(12, 18)", targetType: "Escribe el valor numérico", answer: "36", note: "2² × 3² = 36." },
      { kindLabel: "Máximo común divisor", base: "m.c.d.(24, 36)", targetType: "Escribe el valor numérico", answer: "12", note: "2² × 3 = 12." }
    ],
    modalScenarios: [
      { situation: "📓 Si 3 cuadernos iguales cuestan 6 € en la papelería...", sentence: "¿Cuánto costarán 5 cuadernos? ___", options: ["10 €", "8 €", "9 €", "12 €"], correct: 0, rule: "Proporcionalidad directa: 1 cuaderno cuesta 2 €, así que 5 cuestan 10 €." },
      { situation: "🏷️ Una mochila cuesta 80 € y queremos calcular el 25% de su precio.", sentence: "El 25% de 80 € son ___.", options: ["20 €", "15 €", "25 €", "40 €"], correct: 0, rule: "El 25% equivale a dividir entre 4: 80 ÷ 4 = 20 €." },
      { situation: "📐 Quieres vallar un jardín cuadrado de 7 metros de lado.", sentence: "Necesitas calcular el perímetro, que mide ___.", options: ["28 m", "49 m", "14 m", "21 m"], correct: 0, rule: "El perímetro es la suma de los 4 lados: 4 × 7 = 28 m." },
      { situation: "🍕 Te comes 1/2 de pizza y tu amigo se come 1/4 de la misma pizza.", sentence: "En total os habéis comido ___ de la pizza.", options: ["3/4", "2/6", "1/6", "2/4"], correct: 0, rule: "1/2 + 1/4 = 2/4 + 1/4 = 3/4." },
      { situation: "🌡️ El termómetro marcaba −4 °C y la temperatura ha bajado otros 6 °C.", sentence: "La temperatura actual es de ___.", options: ["−10 °C", "−2 °C", "+10 °C", "+2 °C"], correct: 0, rule: "Enteros del mismo signo se suman y mantienen el signo: −4 − 6 = −10 °C." },
      { situation: "🧮 Traduces al lenguaje algebraico: «El triple de un número menos 5».", sentence: "La expresión algebraica correcta es ___.", options: ["3x − 5", "x³ − 5", "3(x − 5)", "x/3 − 5"], correct: 0, rule: "El triple de x es 3x; al restarle 5 queda 3x − 5." }
    ],
    halvesSets: {
      default: [
        { left: "Para hallar el m.c.d.", right: "tomamos solo factores comunes al menor exponente." },
        { left: "Para hallar el m.c.m.", right: "tomamos comunes y no comunes al mayor exponente." },
        { left: "Para dividir dos fracciones", right: "multiplicamos sus términos en cruz." },
        { left: "En producto de potencias de igual base", right: "se mantiene la base y se suman los exponentes." },
        { left: "Todo número distinto de cero elevado a 0", right: "es siempre igual a 1." },
        { left: "Solo se pueden sumar o restar monomios", right: "si tienen exactamente la misma parte literal." },
        { left: "El área de un triángulo se calcula", right: "multiplicando base por altura y dividiendo entre 2." },
        { left: "El área de un círculo es", right: "π multiplicado por el radio al cuadrado (π × r²)." }
      ]
    },
    trueFalseItems: [
      { sentence: "«En 3 + 2 × 5, el resultado correcto es 13.»", isCorrect: true, rule: "Verdadero: se multiplica primero (2 × 5 = 10) y luego se suma 3 + 10 = 13." },
      { sentence: "«(−3)² y −3² dan exactamente el mismo resultado (+9).»", isCorrect: false, rule: "Falso: (−3)² = +9, pero −3² sin paréntesis vale −9." },
      { sentence: "«Para sumar 1/2 + 1/3 sumamos arriba y abajo y da 2/5.»", isCorrect: false, rule: "Falso: hay que reducir a común denominador (m.c.m. = 6): 3/6 + 2/6 = 5/6." },
      { sentence: "«El número 29 es un número primo.»", isCorrect: true, rule: "Verdadero: solo es divisible entre 1 y 29." },
      { sentence: "«La expresión 2x + 3y no se puede agrupar en un solo monomio.»", isCorrect: true, rule: "Verdadero: no son monomios semejantes porque tienen distinta parte literal." },
      { sentence: "«El área de un triángulo de base 10 cm y altura 6 cm es 60 cm².»", isCorrect: false, rule: "Falso: hay que dividir entre 2 -> (10 × 6) ÷ 2 = 30 cm²." }
    ],
    scrambleSentences: [
      { words: ["Primero", "resolvemos", "paréntesis", "y", "después", "multiplicaciones."], full: "Primero resolvemos paréntesis y después multiplicaciones.", rule: "Orden fundamental de la jerarquía de operaciones." },
      { words: ["Menos", "por", "menos", "es", "siempre", "más."], full: "Menos por menos es siempre más.", rule: "Regla de los signos en la multiplicación y división de enteros." },
      { words: ["Todo", "número", "elevado", "a", "cero", "vale", "uno."], full: "Todo número elevado a cero vale uno.", rule: "Propiedad de las potencias con exponente cero (base ≠ 0)." },
      { words: ["El", "perímetro", "es", "la", "suma", "de", "los", "lados."], full: "El perímetro es la suma de los lados.", rule: "Diferencia clave entre perímetro (cm) y área (cm²)." }
    ]
  },

  // MODALIDAD 5 DEL PDF: LAS 20 PAREJAS OFICIALES DE DRAG & DROP / MEMORY CARDS
  vocabularyCategories: [
    {
      id: "bloque1-divisibilidad-potencias-1eso",
      title: "Divisibilidad y Potencias",
      esTitle: "PDF 1.º ESO · Parejas 1 a 7",
      fromPdf: true,
      icon: "⚡",
      desc: "Número primo, m.c.d., m.c.m. y propiedades de las potencias.",
      items: [
        { en: "Número primo", es: "Solo divisible entre 1 y sí mismo.", icon: "🔢" },
        { en: "m.c.d.", es: "Factores comunes al menor exponente.", icon: "📉" },
        { en: "m.c.m.", es: "Factores comunes y no comunes al mayor exponente.", icon: "📈" },
        { en: "aᵐ × aⁿ", es: "aᵐ⁺ⁿ", icon: "➕" },
        { en: "aᵐ ÷ aⁿ", es: "aᵐ⁻ⁿ", icon: "➖" },
        { en: "(aᵐ)ⁿ", es: "aᵐˣⁿ", icon: "✖️" },
        { en: "a⁰ (con a ≠ 0)", es: "1", icon: "1️⃣" }
      ]
    },
    {
      id: "bloque2-fracciones-porcentajes-1eso",
      title: "Porcentajes y Fracciones",
      esTitle: "PDF 1.º ESO · Parejas 8 a 10 y 20",
      fromPdf: true,
      icon: "🍕",
      desc: "Equivalencias entre porcentajes, fracciones y decimales.",
      items: [
        { en: "25%", es: "1/4 o 0,25", icon: "¼" },
        { en: "50%", es: "1/2 o 0,5", icon: "½" },
        { en: "75%", es: "3/4 o 0,75", icon: "¾" },
        { en: "Fracción irreducible", es: "No se puede simplificar más.", icon: "🎯" }
      ]
    },
    {
      id: "bloque3-geometria-areas-1eso",
      title: "Áreas y Geometría Plana",
      esTitle: "PDF 1.º ESO · Parejas 11 a 15",
      fromPdf: true,
      icon: "📐",
      desc: "Fórmulas esenciales de áreas y longitud de la circunferencia.",
      items: [
        { en: "Área del rectángulo", es: "b × h", icon: "▭" },
        { en: "Área del triángulo", es: "(b × h) ÷ 2", icon: "🔺" },
        { en: "Área del rombo", es: "(D × d) ÷ 2", icon: "🔶" },
        { en: "Área del círculo", es: "π × r²", icon: "🟢" },
        { en: "Longitud circunferencia", es: "2 × π × r", icon: "⭕" }
      ]
    },
    {
      id: "bloque4-lenguaje-algebraico-1eso",
      title: "Álgebra y Monomios",
      esTitle: "PDF 1.º ESO · Parejas 16 a 19",
      fromPdf: true,
      icon: "🔤",
      desc: "Monomios semejantes y traducción al lenguaje algebraico.",
      items: [
        { en: "Monomios semejantes", es: "Tienen exactamente la misma parte literal.", icon: "🧩" },
        { en: "El triple de un número", es: "3x", icon: "3️⃣" },
        { en: "La mitad de un número", es: "x / 2", icon: "➗" },
        { en: "Un número consecutivo a x", es: "x + 1", icon: "➡️" }
      ]
    }
  ]
};
