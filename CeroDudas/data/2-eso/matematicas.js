/**
 * ============================================================================
 * AULA QUEST · DATA MODULE: 2.º ESO — MATEMÁTICAS
 * ============================================================================
 * Contenido completo extraído de los PDFs oficiales LOMLOE de 2.º ESO:
 *  - Apuntes de Matemáticas — 2.º ESO (4 temas completos en studyNotes)
 *  - Banco de Actividades Resueltas — Matemáticas 2.º ESO (100 ejercicios resueltos:
 *    20 Multiple Choice + 20 Spot the Mistake + 20 Gap-Fill + 20 Odd One Out +
 *    20 parejas Drag & Drop / Memory Cards).
 *
 * Compatible con file:// (sin fetch) y GitHub Pages.
 */
window.AULA_DATA = window.AULA_DATA || {};

window.AULA_DATA["2-eso-matematicas"] = {
  meta: {
    key: "2-eso-matematicas",
    course: "2-eso",
    courseLabel: "2.º ESO",
    subject: "matematicas",
    subjectLabel: "Matemáticas",
    langCode: "es-ES",
    heroBadge: "🔥 2.º ESO · MATEMÁTICAS · 100 ACTIVIDADES OFICIALES LOMLOE",
    heroTitle: "Domina las Matemáticas de 2.º ESO con apuntes y 100 retos",
    heroDesc: "Practica Potencias negativas y Notación científica, Proporcionalidad inversa y porcentajes encadenados, Identidades notables, Ecuaciones de 2.º grado, Sistemas, Pitágoras, Tales y Volúmenes.",
    labels: {
      block1Name: "Desafío Matemático",
      block1Sub: "4 temas oficiales de 2.º ESO + 10 mecánicas de álgebra y cálculo",
      block1Tags: ["Notación Científica", "Prop. Inversa y %", "Identidades y 2.º Grado", "Pitágoras y Volúmenes"],
      block1MenuTitle: "Elige un tema de Matemáticas (2.º ESO)",
      block1MenuSub: "Selecciona una mecánica o deja «Mezcla Dinámica» y pulsa un tema. Abre «📖 Apuntes» para consultar fórmulas y alertas de examen.",
      block2Name: "Arena de Fórmulas y Teoremas",
      block2Sub: "20 parejas de fórmulas + 20 Elemento Intruso + Ahorcado y Audio",
      block2Tags: ["Memory 3D y Arrastra", "20 Elemento Intruso", "Ahorcado ❤️", "Audio Fórmulas 🔊"],
      block2MenuTitle: "Arena de Fórmulas y Teoremas (2.º ESO)",
      block2MenuSub: "Domina las 20 parejas oficiales de fórmulas/desarrollos y los 20 retos de Elemento Intruso de 2.º ESO.",
      infiniteName: "Modo Infinito",
      infiniteSub: "Alterna los 16 juegos de Matemáticas 2.º ESO sin repetir",
      pairLeftTitle: "Fórmula o concepto (arrastra o toca)",
      pairRightTitle: "Desarrollo o significado (suelta aquí)",
      langTagA: "FÓRMULA",
      langTagB: "DESARROLLO",
      listenPrompt: "Pulsa para escuchar el concepto o teorema matemático en español y responde:",
      hangmanHintPrefix: "Fórmula o desarrollo",
      scrambleHintPrefix: "Pista matemática",
      mechanics: {
        "gap-fill": { label: "1. Resuelve Paso a Paso", icon: "✍️", desc: "20 cálculos oficiales" },
        "multiple-choice": { label: "2. Test de Álgebra", icon: "🎯", desc: "20 problemas de examen" },
        "sentence-scramble": { label: "3. Ordena la Regla", icon: "🧱", desc: "Reconstruye el teorema" },
        "spot-mistake": { label: "4. Caza el Error", icon: "🔍", desc: "20 errores frecuentes" },
        "true-false": { label: "5. Verdadero o Falso", icon: "⚖️", desc: "¿Fórmula cierta o trampa?" },
        "match-halves": { label: "6. Une Desarrollos", icon: "🔗", desc: "Conecta fórmula y valor" },
        "verb-sprint": { label: "7. Sprint de Cálculo ⏱️", icon: "⚡", desc: "Calcula en 15 segundos" },
        "time-expression": { label: "8. Pieza Clave", icon: "🧮", desc: "Completa la identidad" },
        "comp-sup-builder": { label: "9. Taller Algebraico", icon: "📏", desc: "Desarrolla y calcula" },
        "modal-scenarios": { label: "10. Problemas Reales", icon: "🚦", desc: "Aplica la fórmula ideal" },
        "memory-cards": { label: "11. Memory 3D", icon: "🃏", desc: "20 parejas de fórmulas" },
        "drag-drop": { label: "12. Arrastra y Une", icon: "🧲", desc: "Fórmula y desarrollo" },
        "odd-one-out": { label: "13. Elemento Intruso", icon: "🕵️", desc: "20 retos oficiales" },
        "hangman": { label: "14. Ahorcado", icon: "❤️", desc: "Adivina el concepto" },
        "word-scramble": { label: "15. Anagrama", icon: "🔤", desc: "Ordena las letras" },
        "listening-challenge": { label: "16. Audio Reto 🎧", icon: "🔊", desc: "Escucha y reconoce" }
      }
    }
  },

  grammarTopics: [
    {
      id: "potencias-notacion-cientifica-2eso",
      title: "Tema 1. Potencias de exponente entero y notación científica",
      shortDesc: "Exponente negativo (a⁻ⁿ = 1/aⁿ), notación científica (a × 10ⁿ) y fracciones",
      icon: "🔬",
      studyNotes: {
        summary: "Ampliamos las potencias al <strong>exponente entero negativo</strong> (invirtiendo la base), expresamos cantidades muy grandes o muy pequeñas en <strong>notación científica</strong> y operamos respetando la jerarquía.",
        tables: [
          {
            title: "Exponente negativo y Notación Científica",
            headers: ["Concepto", "Fórmula y ejemplos"],
            rows: [
              ["<strong>Exponente negativo</strong>", "Invierte la base y cambia el exponente a positivo:<br><strong>a⁻ⁿ = 1 / aⁿ</strong> y <strong>(a/b)⁻ⁿ = (b/a)ⁿ</strong>.<br>Ejemplo: <em>2⁻³ = 1/2³ = 1/8</em>."],
              ["<strong>Notación científica</strong>", "Se escribe como <strong>a × 10ⁿ</strong> donde <strong>1 ≤ a < 10</strong> y <em>n</em> es un número entero.<br><strong>Números grandes</strong> (exponente +): <em>450 000 = 4,5 × 10⁵</em>.<br><strong>Números pequeños</strong> (exponente −): <em>0,0032 = 3,2 × 10⁻³</em>."],
              ["<strong>Operaciones combinadas</strong>", "Respeta siempre: <strong>1.º Paréntesis → 2.º Potencias → 3.º Multiplicaciones/divisiones → 4.º Sumas/restas</strong>."]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: Un exponente negativo NO hace negativo al resultado (3⁻² = 1/9, nunca −9).",
          "En notación científica, la parte entera solo puede tener una cifra distinta de cero (entre 1 y 9)."
        ]
      },
      questions: [
        { sentence: "El valor de 2⁻³ es: ___", keyword: "exponente negativo invierte la base", options: ["1/8", "−8", "−6", "1/6"], correct: 0, base: "1/8", ruleTitle: "Potencia de exponente negativo", explanation: "El exponente negativo invierte la base: 2⁻³ = 1 / 2³ = 1/8." },
        { sentence: "El valor de (3/5)⁻¹ es: ___", keyword: "elevar a −1 invierte la fracción", options: ["5/3", "−3/5", "3/5", "1/15"], correct: 0, base: "5/3", ruleTitle: "Fracción con exponente −1", explanation: "Elevar una fracción a −1 invierte numerador y denominador: (3/5)⁻¹ = 5/3." },
        { sentence: "Expresa 0,00045 en notación científica: ___", keyword: "la coma se mueve 4 puestos a la derecha", options: ["4,5 × 10⁻⁴", "45 × 10⁻⁵", "4,5 × 10⁴", "0,45 × 10⁻³"], correct: 0, base: "4,5 × 10⁻⁴", ruleTitle: "Notación científica (decimal pequeño)", explanation: "La parte entera debe estar entre 1 y 9 (4,5) y la coma se desplaza 4 lugares: 4,5 × 10⁻⁴." },
        { sentence: "Expresa 6,2 × 10⁵ en forma decimal: ___", keyword: "5 puestos a la derecha", options: ["620 000", "62 000", "6 200 000", "0,000062"], correct: 0, base: "620 000", ruleTitle: "De notación científica a decimal", explanation: "Desplazamos la coma 5 lugares a la derecha: 6,2 × 100 000 = 620 000." }
      ]
    },
    {
      id: "proporcionalidad-porcentajes-2eso",
      title: "Tema 2. Proporcionalidad directa, inversa y porcentajes",
      shortDesc: "Regla de tres directa e inversa, aumentos, descuentos e índices de variación",
      icon: "⚖️",
      studyNotes: {
        summary: "Distinguimos cuándo dos magnitudes se relacionan de forma <strong>directa</strong> o <strong>inversa</strong>, y calculamos <strong>aumentos y descuentos porcentuales</strong> mediante índices de variación.",
        tables: [
          {
            title: "Proporcionalidad Directa, Inversa y Porcentajes",
            headers: ["Tipo", "Característica y fórmula", "Ejemplo típico"],
            rows: [
              ["<strong>Proporcionalidad directa</strong>", "Si una sube, la otra sube en la misma proporción:<br><strong>a/b = c/x → x = (b × c) ÷ a</strong>", "Más kilos de fruta → mayor precio total."],
              ["<strong>Proporcionalidad inversa</strong>", "Si una sube, la otra baja en la misma proporción:<br><strong>a × b = c × x → x = (a × b) ÷ c</strong>", "Más obreros trabajando → menos días de obra."],
              ["<strong>Aumento / Disminución %</strong>", "<strong>Aumento del p%:</strong> multiplicar por <strong>(1 + p/100)</strong>.<br><strong>Descuento del p%:</strong> multiplicar por <strong>(1 − p/100)</strong>.", "Descuento del 20% sobre 50 € → <em>50 × 0,80 = 40 €</em>."]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: Dos descuentos seguidos del 10% y 20% NO equivalen a un 30% directo; se multiplican sus índices: 0,90 × 0,80 = 0,72 (descuento real del 28%)."
        ]
      },
      questions: [
        { sentence: "Si 4 pintores tardan 6 días en pintar una casa, ¿cuánto tardarán 8 pintores? ___", keyword: "proporcionalidad inversa: (4 × 6) ÷ 8", options: ["3 días", "12 días", "4 días", "2 días"], correct: 0, base: "3 días", ruleTitle: "Proporcionalidad inversa", explanation: "El doble de pintores tardará la mitad de tiempo: (4 × 6) ÷ 8 = 24 ÷ 8 = 3 días." },
        { sentence: "Una chaqueta de 60 € tiene un 20% de descuento. Su precio final es: ___", keyword: "60 × 0,80", options: ["48 €", "40 €", "52 €", "12 €"], correct: 0, base: "48 €", ruleTitle: "Disminución porcentual", explanation: "Pagamos el 80% del precio: 60 × 0,80 = 48 €." },
        { sentence: "Un artículo de 50 € sube un 10%. Su nuevo precio es: ___", keyword: "50 × 1,10", options: ["55 €", "60 €", "45 €", "51 €"], correct: 0, base: "55 €", ruleTitle: "Aumento porcentual", explanation: "Multiplicamos por el índice 1,10: 50 × 1,10 = 55 €." }
      ]
    },
    {
      id: "polinomios-identidades-ecuaciones-2eso",
      title: "Tema 3. Polinomios, identidades notables y ecuaciones",
      shortDesc: "Productos notables, ecuaciones de 2.º grado (completas e incompletas) y sistemas 2×2",
      icon: "🧮",
      studyNotes: {
        summary: "Desarrollamos y factorizamos las <strong>tres identidades notables</strong>, resolvemos <strong>ecuaciones de 2.º grado</strong> (analizando el discriminante <code>Δ</code>) y <strong>sistemas lineales 2×2</strong>.",
        tables: [
          {
            title: "Identidades Notables, Ecuaciones de 2.º Grado y Sistemas",
            headers: ["Bloque", "Fórmulas y métodos clave"],
            rows: [
              ["<strong>Identidades notables</strong>", "• <strong>Cuadrado de una suma:</strong> <em>(a + b)² = a² + 2ab + b²</em><br>• <strong>Cuadrado de una diferencia:</strong> <em>(a − b)² = a² − 2ab + b²</em><br>• <strong>Suma por diferencia:</strong> <em>(a + b)(a − b) = a² − b²</em>"],
              ["<strong>Ecuación de 2.º grado completa</strong><br>(ax² + bx + c = 0)", "<strong>x = [−b ± √(b² − 4ac)] ÷ (2a)</strong>.<br><strong>Discriminante Δ = b² − 4ac:</strong> si <em>Δ > 0</em> (2 soluciones), si <em>Δ = 0</em> (1 solución doble), si <em>Δ < 0</em> (ninguna solución real)."],
              ["<strong>Incompletas y Sistemas (2×2)</strong>", "<strong>Si b = 0:</strong> despeja <em>x²</em> y haz <em>±√</em>. <strong>Si c = 0:</strong> saca factor común <em>x</em> (una solución siempre es <em>x = 0</em>).<br><strong>Sistemas 2×2:</strong> sustitución, igualación y reducción."]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: Nunca olvides el doble producto 2ab en (x + 3)² = x² + 6x + 9 (error clásico: poner x² + 9)."
        ]
      },
      questions: [
        { sentence: "Desarrolla (x + 4)²: ___", keyword: "a² + 2ab + b²", options: ["x² + 8x + 16", "x² + 16", "x² + 4x + 16", "2x + 8"], correct: 0, base: "x² + 8x + 16", ruleTitle: "Cuadrado de una suma", explanation: "(x + 4)² = x² + 2·x·4 + 4² = x² + 8x + 16." },
        { sentence: "Desarrolla (x − 5)²: ___", keyword: "a² − 2ab + b²", options: ["x² − 10x + 25", "x² − 25", "x² + 10x + 25", "x² − 5x + 25"], correct: 0, base: "x² − 10x + 25", ruleTitle: "Cuadrado de una diferencia", explanation: "(x − 5)² = x² − 2·x·5 + 5² = x² − 10x + 25." },
        { sentence: "Desarrolla (x + 3)(x − 3): ___", keyword: "suma por diferencia", options: ["x² − 9", "x² + 9", "x² − 6x + 9", "2x − 9"], correct: 0, base: "x² − 9", ruleTitle: "Suma por diferencia", explanation: "Suma por diferencia es diferencia de cuadrados: x² − 3² = x² − 9." },
        { sentence: "Las soluciones de x² − 9 = 0 son: ___", keyword: "x = ±√9", options: ["x = 3 y x = −3", "solo x = 3", "x = 9 y x = −9", "no tiene"], correct: 0, base: "x = ±3", ruleTitle: "Ecuación de 2.º grado incompleta (b = 0)", explanation: "Despejamos x² = 9 -> x = ±√9 -> x = 3 y x = −3." },
        { sentence: "Las soluciones de x² − 5x = 0 son: ___", keyword: "factor común x(x − 5) = 0", options: ["x = 0 y x = 5", "x = 5 y x = −5", "solo x = 5", "x = 0 y x = −5"], correct: 0, base: "x = 0 y x = 5", ruleTitle: "Ecuación de 2.º grado incompleta (c = 0)", explanation: "Sacando factor común x(x − 5) = 0 obtenemos x = 0 y x = 5." },
        { sentence: "Las soluciones de x² − 5x + 6 = 0 son: ___", keyword: "2 + 3 = 5 y 2 × 3 = 6", options: ["2 y 3", "1 y 6", "−2 y −3", "2 y −3"], correct: 0, base: "2 y 3", ruleTitle: "Ecuación de 2.º grado completa", explanation: "Aplicando la fórmula general: x = (5 ± √(25 − 24)) / 2 = (5 ± 1) / 2 -> x = 3 y x = 2." },
        { sentence: "Si el discriminante Δ = b² − 4ac es negativo, la ecuación tiene: ___", keyword: "Δ < 0", options: ["Ninguna solución real", "2 soluciones", "1 solución", "Infinitas"], correct: 0, base: "Ninguna solución real", ruleTitle: "Discriminante negativo", explanation: "No existe la raíz cuadrada real de un número negativo, por lo que no tiene solución real." },
        { sentence: "En el sistema x + y = 10 y x − y = 2, los valores son: ___", keyword: "sumando: 2x = 12", options: ["x = 6, y = 4", "x = 5, y = 5", "x = 7, y = 3", "x = 8, y = 2"], correct: 0, base: "x = 6, y = 4", ruleTitle: "Sistema de ecuaciones 2×2 (reducción)", explanation: "Sumando ambas ecuaciones: 2x = 12 -> x = 6; sustituyendo: 6 + y = 10 -> y = 4." }
      ]
    },
    {
      id: "pitagoras-semejanza-volumenes-2eso",
      title: "Tema 4. Teorema de Pitágoras, semejanza y cuerpos geométricos",
      shortDesc: "Hipotenusa y catetos (h² = a² + b²), Tales, razones k² y k³, volúmenes de cuerpos",
      icon: "📐",
      studyNotes: {
        summary: "Aplicamos el <strong>Teorema de Pitágoras</strong> en triángulos rectángulos, las razones de áreas (<code>k²</code>) y volúmenes (<code>k³</code>) en <strong>figuras semejantes</strong> y las fórmulas de <strong>volumen de cuerpos geométricos</strong>.",
        tables: [
          {
            title: "Pitágoras, Semejanza y Volúmenes",
            headers: ["Bloque", "Fórmulas fundamentales"],
            rows: [
              ["<strong>Teorema de Pitágoras</strong>", "En todo triángulo rectángulo: <strong>h² = a² + b²</strong> (donde <em>h</em> es la hipotenusa opuesta al ángulo de 90°).<br>• <strong>Hallar hipotenusa:</strong> <em>h = √(a² + b²)</em><br>• <strong>Hallar un cateto:</strong> <em>a = √(h² − b²)</em>"],
              ["<strong>Tales y Semejanza (razón k)</strong>", "Dos figuras son semejantes si tienen ángulos iguales y lados proporcionales con razón <strong>k</strong>.<br>• <strong>Razón de áreas:</strong> <strong>k²</strong><br>• <strong>Razón de volúmenes:</strong> <strong>k³</strong>"],
              ["<strong>Volúmenes de cuerpos</strong>", "• <strong>Prisma y cilindro:</strong> <em>V = A_base × h</em> (cilindro: <em>π × r² × h</em>)<br>• <strong>Pirámide y cono:</strong> <em>V = (A_base × h) ÷ 3</em> (cono: <em>(π × r² × h) ÷ 3</em>)<br>• <strong>Esfera:</strong> <em>V = (4/3) × π × r³</em>"]
            ]
          }
        ],
        examAlerts: [
          "Ojo en el examen: En Pitágoras, si buscas la hipotenusa sumas; si buscas un cateto restas.",
          "Recuerda dividir entre 3 el volumen de pirámides y conos (terminan en vértice)."
        ]
      },
      questions: [
        { sentence: "Calcula la hipotenusa de un triángulo rectángulo con catetos 6 cm y 8 cm: ___", keyword: "√(36 + 64) = √100", options: ["10 cm", "14 cm", "12 cm", "9 cm"], correct: 0, base: "10 cm", ruleTitle: "Teorema de Pitágoras (hipotenusa)", explanation: "h = √(6² + 8²) = √(36 + 64) = √100 = 10 cm." },
        { sentence: "Si la hipotenusa mide 13 cm y un cateto 5 cm, el otro cateto mide: ___", keyword: "√(169 − 25) = √144", options: ["12 cm", "8 cm", "10 cm", "14 cm"], correct: 0, base: "12 cm", ruleTitle: "Teorema de Pitágoras (cateto)", explanation: "Para hallar un cateto restamos: a = √(13² − 5²) = √(169 − 25) = √144 = 12 cm." },
        { sentence: "Si dos figuras son semejantes con razón k = 3, la razón de sus áreas es: ___", keyword: "k² = 3²", options: ["9", "3", "6", "27"], correct: 0, base: "9", ruleTitle: "Razón de áreas en figuras semejantes", explanation: "La razón de las áreas es el cuadrado de la razón de semejanza: k² = 3² = 9." },
        { sentence: "El volumen de un prisma de área de la base 12 cm² y altura 5 cm es: ___", keyword: "V = A_base × h", options: ["60 cm³", "20 cm³", "17 cm³", "30 cm³"], correct: 0, base: "60 cm³", ruleTitle: "Volumen del prisma", explanation: "V = A_base × h = 12 × 5 = 60 cm³." },
        { sentence: "El volumen de una pirámide de área de la base 15 cm² y altura 6 cm es: ___", keyword: "(15 × 6) ÷ 3", options: ["30 cm³", "90 cm³", "45 cm³", "21 cm³"], correct: 0, base: "30 cm³", ruleTitle: "Volumen de la pirámide", explanation: "La pirámide se divide entre 3: V = (15 × 6) ÷ 3 = 90 ÷ 3 = 30 cm³." }
      ]
    }
  ],

  engineBanks: {
    mode: "es-matematicas",

    // MODALIDAD 2 DEL PDF: 20 SPOT THE MISTAKE COMPLETOS
    curatedMistakes: [
      { topicId: "potencias-notacion-cientifica-2eso", tokens: ["5⁻²", "=", "−25"], badIndex: 2, fix: "1/25", rule: "El exponente negativo invierte la base, no cambia el signo: 5⁻² = 1/5² = 1/25." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", tokens: ["(x + 3)²", "=", "x² + 9"], badIndex: 2, fix: "x² + 6x + 9", accepts: ["x^2+6x+9"], rule: "Falta el doble producto 2ab: (x + 3)² = x² + 6x + 9." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", tokens: ["(x − 2)²", "=", "x²", "−", "4x", "− 4"], badIndex: 5, fix: "+ 4", accepts: ["+4", "4"], rule: "El cuadrado del segundo término (−2)² es siempre positivo: + 4." },
      { topicId: "potencias-notacion-cientifica-2eso", tokens: ["Notación", "científica", "de", "3200:", "32 × 10²"], badIndex: 4, fix: "3,2 × 10³", accepts: ["3.2*10^3", "3,2*10^3", "3,2 x 10^3"], rule: "En notación científica la parte entera debe estar entre 1 y 9: 3,2 × 10³." },
      { topicId: "proporcionalidad-porcentajes-2eso", tokens: ["Si", "2", "grifos", "tardan", "6 h,", "4", "grifos", "tardan", "12 h"], badIndex: 8, fix: "3 h", accepts: ["3", "3 horas"], rule: "Es proporcionalidad inversa: el doble de grifos tarda la mitad -> (2 × 6) ÷ 4 = 3 h." },
      { topicId: "proporcionalidad-porcentajes-2eso", tokens: ["Dos", "descuentos", "del", "10%", "y", "10%", "equivalen", "al", "20%"], badIndex: 8, fix: "19%", accepts: ["19"], rule: "Se multiplican índices: 0,9 × 0,9 = 0,81 -> descuento real del 19%." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", tokens: ["En", "x² = 16,", "la", "solución", "es", "x = 4"], badIndex: 5, fix: "x = ±4", accepts: ["±4", "+-4", "4 y -4"], rule: "Una ecuación de 2.º grado x² = 16 tiene dos raíces opuestas: x = ±4." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", tokens: ["En", "x² − 4x = 0,", "la", "única", "solución", "es", "x = 4"], badIndex: 6, fix: "x = 0 y x = 4", accepts: ["0 y 4"], rule: "Al sacar factor común x(x − 4) = 0, siempre se obtiene también la solución x = 0." },
      { topicId: "pitagoras-semejanza-volumenes-2eso", tokens: ["Cateto", "con", "h = 5,", "b = 3:", "a", "=", "√(5² + 3²)"], badIndex: 6, fix: "√(5² − 3²)", accepts: ["-", "resta", "4"], rule: "Para hallar un cateto en Pitágoras se resta: a = √(5² − 3²) = √(25 − 9) = 4." },
      { topicId: "pitagoras-semejanza-volumenes-2eso", tokens: ["Volumen", "del", "cono", "=", "π × r² × h"], badIndex: 4, fix: "(π × r² × h) ÷ 3", accepts: ["(π*r^2*h)/3", "dividir entre 3"], rule: "El volumen del cono (igual que la pirámide) se divide siempre entre 3." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", tokens: ["3x²", "×", "2x³", "=", "6x⁶"], badIndex: 4, fix: "6x⁵", accepts: ["6x^5"], rule: "Al multiplicar potencias de la misma base se suman los exponentes: 2 + 3 = 5 -> 6x⁵." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", tokens: ["(2x)³", "=", "2x³"], badIndex: 2, fix: "8x³", accepts: ["8x^3"], rule: "El exponente 3 eleva también al coeficiente 2: 2³ · x³ = 8x³." },
      { topicId: "potencias-notacion-cientifica-2eso", tokens: ["2⁻¹", "+", "2⁻¹", "=", "2⁻²"], badIndex: 4, fix: "1", rule: "2⁻¹ = 1/2, por tanto 1/2 + 1/2 = 1 (en una suma no se suman los exponentes)." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", tokens: ["(x + 5)(x − 5)", "=", "x²", "+ 25"], badIndex: 3, fix: "− 25", accepts: ["-25", "−25"], rule: "Suma por diferencia es diferencia (resta) de cuadrados: x² − 25." },
      { topicId: "pitagoras-semejanza-volumenes-2eso", tokens: ["Si", "k = 2,", "la", "razón", "de", "volúmenes", "es", "4"], badIndex: 7, fix: "8", rule: "La razón de los volúmenes es k³ = 2³ = 8 (4 es la razón de las áreas k²)." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", tokens: ["En", "2(x − 3) = 10", "→", "2x − 3 = 10"], badIndex: 3, fix: "2x − 6 = 10", accepts: ["2x-6=10"], rule: "Por la propiedad distributiva, el 2 multiplica a ambos términos del paréntesis: 2x − 6 = 10." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", tokens: ["El", "grado", "de", "3x² + 5x⁴ − 7", "es", "2"], badIndex: 5, fix: "4", rule: "El grado de un polinomio es el mayor exponente de su variable: 4." },
      { topicId: "potencias-notacion-cientifica-2eso", tokens: ["0,05", "=", "5 × 10²"], badIndex: 2, fix: "5 × 10⁻²", accepts: ["5*10^-2", "5 x 10^-2"], rule: "Los números decimales menores que 1 llevan exponente negativo en notación científica: 5 × 10⁻²." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", tokens: ["x² + 4 = 0", "tiene", "solución", "real", "x = −2"], badIndex: 4, fix: "sin solución real", accepts: ["no tiene", "ninguna"], rule: "x² = −4 no tiene ninguna solución real porque ningún número real al cuadrado da negativo." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", tokens: ["(a + b)²", "−", "(a − b)²", "=", "0"], badIndex: 4, fix: "4ab", rule: "(a² + 2ab + b²) − (a² − 2ab + b²) = 2ab + 2ab = 4ab." }
    ],

    // MODALIDAD 3 DEL PDF: 20 GAP-FILL COMPLETOS
    gapFillItems: [
      { topicId: "potencias-notacion-cientifica-2eso", sentence: "Calcula como fracción: 3⁻² = ___", keyword: "1 / 3²", base: "exponente negativo", answer: "1/9", rule: "El exponente negativo invierte la base: 3⁻² = 1 / 3² = 1/9." },
      { topicId: "potencias-notacion-cientifica-2eso", sentence: "Calcula como fracción: (2/3)⁻² = ___", keyword: "(3/2)²", base: "fracción con exp. negativo", answer: "9/4", rule: "Invertimos la fracción y elevamos al cuadrado: (3/2)² = 9/4." },
      { topicId: "potencias-notacion-cientifica-2eso", sentence: "Expresa 75 000 en notación científica = ___", keyword: "a × 10ⁿ (puedes escribir 7,5 * 10^4)", base: "notación científica", answer: "7,5 × 10⁴", accepts: ["7,5*10^4", "7.5*10^4", "7,5 x 10^4", "7.5 x 10^4"], rule: "Desplazamos la coma 4 lugares a la izquierda: 7,5 × 10⁴." },
      { topicId: "potencias-notacion-cientifica-2eso", sentence: "Expresa 0,008 en notación científica = ___", keyword: "a × 10⁻ⁿ (puedes escribir 8 * 10^-3)", base: "notación científica", answer: "8 × 10⁻³", accepts: ["8*10^-3", "8 x 10^-3"], rule: "Desplazamos la coma 3 lugares a la derecha: 8 × 10⁻³." },
      { topicId: "proporcionalidad-porcentajes-2eso", sentence: "Si 3 obreros tardan 10 días, 5 obreros tardarán ___ días", keyword: "prop. inversa: (3 × 10) ÷ 5", base: "obreros y días", answer: "6", accepts: ["6 días"], rule: "Proporcionalidad inversa: (3 × 10) ÷ 5 = 30 ÷ 5 = 6 días." },
      { topicId: "proporcionalidad-porcentajes-2eso", sentence: "Precio de 80 € con un 15% de descuento = ___ €", keyword: "80 × 0,85", base: "descuento 15%", answer: "68", accepts: ["68 €"], rule: "Multiplicamos por el índice 0,85: 80 × 0,85 = 68 €." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", sentence: "Completa el término central: (x + 2)² = x² + ___ + 4", keyword: "doble producto 2 · x · 2", base: "identidad notable", answer: "4x", rule: "El término central es el doble producto: 2 · x · 2 = 4x." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", sentence: "Completa el último término: (x − 6)² = x² − 12x + ___", keyword: "(−6)²", base: "identidad notable", answer: "36", rule: "El último término es el cuadrado de 6: 6² = 36." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", sentence: "Desarrolla suma por diferencia: (2x + 1)(2x − 1) = ___ − 1", keyword: "(2x)²", base: "suma por diferencia", answer: "4x²", accepts: ["4x^2"], rule: "El cuadrado de 2x es (2x)² = 4x²." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", sentence: "Factoriza la diferencia de cuadrados: x² − 16 = (x + 4)(___)", keyword: "suma por diferencia", base: "factorización", answer: "x − 4", accepts: ["x-4"], rule: "x² − 16 = x² − 4² = (x + 4)(x − 4)." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", sentence: "Grado del polinomio 4x³ − 2x⁵ + x = ___", keyword: "mayor exponente", base: "grado", answer: "5", rule: "El mayor exponente de la variable x en el polinomio es 5." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", sentence: "Valor numérico de P(x) = 2x² − 3x + 1 para x = 2: ___", keyword: "2·(2)² − 3·(2) + 1", base: "P(2)", answer: "3", rule: "P(2) = 2 · 4 − 6 + 1 = 8 − 6 + 1 = 3." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", sentence: "Soluciones de x² − 25 = 0: x = ___", keyword: "raíz positiva y negativa (±5)", base: "ecuación incompleta", answer: "±5", accepts: ["+-5", "5 y -5", "+5 y -5", "-5 y 5", "5, -5", "x = 5 y x = -5"], rule: "x² = 25 -> x = ±√25 = ±5 (5 y −5)." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", sentence: "Soluciones de x² + 3x = 0: x = 0 y x = ___", keyword: "x(x + 3) = 0", base: "factor común", answer: "-3", accepts: ["−3"], rule: "Sacando factor común x(x + 3) = 0 -> x = 0 y x = −3." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", sentence: "Discriminante de x² − 4x + 4 = 0: Δ = ___", keyword: "b² − 4ac = (−4)² − 4·1·4", base: "discriminante", answer: "0", rule: "Δ = (−4)² − 4 · 1 · 4 = 16 − 16 = 0 (tiene una solución doble)." },
      { topicId: "polinomios-identidades-ecuaciones-2eso", sentence: "En el sistema x + y = 7 sabiendo que x = 4, entonces y = ___", keyword: "4 + y = 7", base: "sustitución", answer: "3", accepts: ["y = 3", "y=3"], rule: "Sustituyendo x = 4 en 4 + y = 7 obtenemos y = 7 − 4 = 3." },
      { topicId: "pitagoras-semejanza-volumenes-2eso", sentence: "Hipotenusa de un triángulo rectángulo de catetos 3 cm y 4 cm = ___ cm", keyword: "√(3² + 4²) = √25", base: "Pitágoras", answer: "5", accepts: ["5 cm"], rule: "Terna pitagórica clásica (3, 4, 5): h = √(9 + 16) = √25 = 5 cm." },
      { topicId: "pitagoras-semejanza-volumenes-2eso", sentence: "Diagonal de un rectángulo de 6 cm × 8 cm = ___ cm", keyword: "√(6² + 8²) = √100", base: "Pitágoras", answer: "10", accepts: ["10 cm"], rule: "La diagonal forma un triángulo rectángulo con los lados: d = √(36 + 64) = 10 cm." },
      { topicId: "pitagoras-semejanza-volumenes-2eso", sentence: "Volumen de un cubo de arista 4 cm = ___ cm³", keyword: "V = a³ = 4³", base: "4 × 4 × 4", answer: "64", accepts: ["64 cm³", "64 cm3"], rule: "El volumen del cubo es arista al cubo: 4³ = 64 cm³." },
      { topicId: "pitagoras-semejanza-volumenes-2eso", sentence: "Volumen de un cilindro con A_base = 10 cm² y h = 7 cm = ___ cm³", keyword: "V = A_base × h", base: "10 × 7", answer: "70", accepts: ["70 cm³", "70 cm3"], rule: "El volumen del cilindro es área de la base por la altura: 10 × 7 = 70 cm³." }
    ],

    // MODALIDAD 4 DEL PDF: 20 ODD ONE OUT COMPLETOS
    oddOneOutItems: [
      { words: ["(a + b)²", "(a − b)²", "(a + b)(a − b)", "a² + b²"], intruder: "a² + b²", icon: "🧮", rule: "a² + b² (suma de cuadrados) no es una identidad notable factorizable en números reales." },
      { words: ["3,2 × 10⁴", "5 × 10⁻²", "9,1 × 10⁷", "12 × 10³"], intruder: "12 × 10³", icon: "🔬", rule: "12 × 10³ está mal escrita en notación científica porque 12 es mayor o igual que 10." },
      { words: ["(3, 4, 5)", "(6, 8, 10)", "(5, 12, 13)", "(4, 5, 6)"], intruder: "(4, 5, 6)", icon: "📐", rule: "(4, 5, 6) no es terna pitagórica porque 4² + 5² = 41 ≠ 6² (36)." },
      { words: ["Sustitución", "igualación", "reducción", "Pitágoras"], intruder: "Pitágoras", icon: "⚖️", rule: "Pitágoras es un teorema geométrico; los demás son los 3 métodos de resolución de sistemas lineales." },
      { words: ["2⁻¹", "0,5", "1/2", "−2"], intruder: "−2", icon: "½", rule: "−2 es negativo; todas las demás expresiones equivalen a +0,5." },
      { words: ["Prisma", "cilindro", "cubo", "cono"], intruder: "cono", icon: "🍦", rule: "El cono acaba en vértice y su volumen se divide entre 3; los demás tienen dos bases paralelas (V = A_base × h)." },
      { words: ["x² − 4 = 0", "x² − 5x = 0", "x² − 3x + 2 = 0", "2x − 6 = 0"], intruder: "2x − 6 = 0", icon: "1️⃣", rule: "2x − 6 = 0 es una ecuación de 1.º grado; las demás son ecuaciones de 2.º grado." },
      { words: ["Obreros y días", "velocidad y tiempo", "grifos y horas", "kilos y precio"], intruder: "kilos y precio", icon: "🛒", rule: "Kilos y precio forman proporcionalidad directa; las demás parejas son de proporcionalidad inversa." },
      { words: ["x² + 2x + 1", "x² + 6x + 9", "x² + 4x + 4", "x² + 4x + 9"], intruder: "x² + 4x + 9", icon: "🧩", rule: "x² + 4x + 9 no es un cuadrado perfecto (para 9 al final el término central debería ser 6x)." },
      { words: ["Hipotenusa", "cateto", "ángulo recto", "radio"], intruder: "radio", icon: "⭕", rule: "El radio es un elemento de la circunferencia; los demás pertenecen al triángulo rectángulo." },
      { words: ["Δ > 0", "Δ = 0", "Δ < 0", "k³"], intruder: "k³", icon: "📦", rule: "k³ es la razón de volúmenes en semejanza; los demás son los tres casos del discriminante Δ." },
      { words: ["10⁻¹", "0,1", "1/10", "10⁰"], intruder: "10⁰", icon: "🔟", rule: "10⁰ vale 1; todas las demás expresiones valen una décima (0,1)." },
      { words: ["4x²", "−x²", "7x²", "4x³"], intruder: "4x³", icon: "3️⃣", rule: "4x³ es un monomio de grado 3; los demás son semejantes de grado 2." },
      { words: ["Pirámide", "cono", "tetraedro", "cilindro"], intruder: "cilindro", icon: "🛢️", rule: "El cilindro tiene dos bases circulares paralelas; los demás cuerpos terminan en un vértice." },
      { words: ["0,80", "−20%", "4/5", "1,20"], intruder: "1,20", icon: "📈", rule: "1,20 es el índice de un aumento del 20%; los demás representan un descuento del 20%." },
      { words: ["x = 2", "x = −2", "±2", "x = 4"], intruder: "x = 4", icon: "❌", rule: "x = 4 no es solución de la ecuación x² = 4 (sus soluciones son +2 y −2)." },
      { words: ["m³", "dm³", "litros", "m²"], intruder: "m²", icon: "📏", rule: "m² mide superficie (área); las demás miden volumen o capacidad." },
      { words: ["a² − b²", "x² − 9", "4x² − 1", "x² + 9"], intruder: "x² + 9", icon: "➕", rule: "x² + 9 es una suma de cuadrados; las demás son diferencias de cuadrados (suma por diferencia)." },
      { words: ["Tales", "Pitágoras", "semejanza", "m.c.d."], intruder: "m.c.d.", icon: "🔢", rule: "El m.c.d. pertenece a la divisibilidad aritmética; los demás son conceptos de geometría." },
      { words: ["3⁻¹", "1/3", "(3/1)⁻¹", "−1/3"], intruder: "−1/3", icon: "➖", rule: "−1/3 es negativo; todas las demás expresiones valen +1/3." }
    ],

    verbSprintItems: [
      { base: "2⁻³", promptLabel: "Potencia con exponente negativo", answer: "1/8", note: "1 / 2³ = 1/8." },
      { base: "3⁻²", promptLabel: "Potencia con exponente negativo", answer: "1/9", note: "1 / 3² = 1/9." },
      { base: "(3/5)⁻¹", promptLabel: "Fracción elevada a −1", answer: "5/3", note: "Se invierte la fracción: 5/3." },
      { base: "Catetos 3 y 4", promptLabel: "Calcula la hipotenusa (Pitágoras)", answer: "5", note: "√(3² + 4²) = √25 = 5." },
      { base: "Catetos 6 y 8", promptLabel: "Calcula la hipotenusa (Pitágoras)", answer: "10", note: "√(36 + 64) = √100 = 10." },
      { base: "h = 13, cateto = 5", promptLabel: "Calcula el otro cateto", answer: "12", note: "√(169 − 25) = √144 = 12." },
      { base: "Razón k = 3", promptLabel: "Razón de las áreas (k²)", answer: "9", note: "k² = 3² = 9." },
      { base: "Razón k = 2", promptLabel: "Razón de los volúmenes (k³)", answer: "8", note: "k³ = 2³ = 8." },
      { base: "Cubo de arista 4 cm", promptLabel: "Volumen del cubo (a³)", answer: "64", note: "4³ = 64 cm³." },
      { base: "Descuento 20% sobre 50 €", promptLabel: "Precio final (€)", answer: "40", note: "50 × 0,80 = 40 €." }
    ],
    timeExpressions: [
      { sentence: "El desarrollo del cuadrado de una suma es (a + b)² = ___", correct: "a² + 2ab + b²", distractors: ["a² + b²", "a² − 2ab + b²", "a² − b²"], rule: "Cuadrado del primero más el doble del primero por el segundo más cuadrado del segundo." },
      { sentence: "El desarrollo de suma por diferencia es (a + b)(a − b) = ___", correct: "a² − b²", distractors: ["a² + b²", "a² − 2ab + b²", "2a − 2b"], rule: "Suma por diferencia es igual a diferencia de cuadrados." },
      { sentence: "En la ecuación de 2.º grado, el discriminante es Δ = ___", correct: "b² − 4ac", distractors: ["b² + 4ac", "−b ± 4ac", "2a − b"], rule: "El discriminante es Δ = b² − 4ac (lo que va dentro de la raíz cuadrada)." },
      { sentence: "Para hallar un cateto desconocido en Pitágoras usamos a = ___", correct: "√(h² − b²)", distractors: ["√(h² + b²)", "h − b", "h² + b²"], rule: "Para hallar un cateto se resta el cuadrado del otro cateto al cuadrado de la hipotenusa." },
      { sentence: "El volumen de una pirámide o de un cono es V = ___", correct: "(A_base × h) ÷ 3", distractors: ["A_base × h", "(4/3) × π × r³", "2 × π × r × h"], rule: "Los cuerpos que acaban en vértice (pirámide y cono) dividen por 3 el producto A_base × h." },
      { sentence: "Para aplicar un aumento porcentual del 20% multiplicamos por ___", correct: "1,20", distractors: ["0,80", "0,20", "1,02"], rule: "1 + 20/100 = 1 + 0,20 = 1,20." }
    ],
    builderItems: [
      { kindLabel: "Identidad notable", base: "(x + 4)²", targetType: "Desarrolla el polinomio", answer: "x² + 8x + 16", note: "x² + 2·4·x + 16 = x² + 8x + 16." },
      { kindLabel: "Identidad notable", base: "(x − 5)²", targetType: "Desarrolla el polinomio", answer: "x² − 10x + 25", note: "x² − 2·5·x + 25 = x² − 10x + 25." },
      { kindLabel: "Suma por diferencia", base: "(x + 3)(x − 3)", targetType: "Desarrolla el polinomio", answer: "x² − 9", note: "Diferencia de cuadrados: x² − 9." },
      { kindLabel: "Exponente negativo", base: "(2/3)⁻²", targetType: "Calcula la fracción resultante", answer: "9/4", note: "(3/2)² = 9/4." },
      { kindLabel: "Valor numérico", base: "P(x) = 2x² − 3x + 1", targetType: "Calcula P(2)", answer: "3", note: "2(4) − 6 + 1 = 3." },
      { kindLabel: "Teorema de Pitágoras", base: "Catetos 6 cm y 8 cm", targetType: "Calcula la hipotenusa (cm)", answer: "10", note: "√(36 + 64) = 10." },
      { kindLabel: "Proporcionalidad inversa", base: "4 pintores → 6 días", targetType: "¿Cuántos días tardan 8 pintores?", answer: "3", note: "(4 × 6) ÷ 8 = 3." },
      { kindLabel: "Grado de un polinomio", base: "4x³ − 2x⁵ + x", targetType: "Escribe el grado del polinomio", answer: "5", note: "Mayor exponente de x: 5." }
    ],
    modalScenarios: [
      { situation: "🎨 4 pintores tardan 6 días en pintar una fachada. Si contratamos a 8 pintores...", sentence: "Como es proporcionalidad inversa, tardarán ___.", options: ["3 días", "12 días", "4 días", "2 días"], correct: 0, rule: "El doble de pintores tarda la mitad de días: (4 × 6) ÷ 8 = 3 días." },
      { situation: "🧥 Una chaqueta de 60 € tiene una rebaja del 20%.", sentence: "El precio final que pagas en caja es ___.", options: ["48 €", "40 €", "52 €", "12 €"], correct: 0, rule: "60 × 0,80 = 48 €." },
      { situation: "🪜 Apoyas una escalera en la pared formando un triángulo rectángulo de catetos 6 m y 8 m.", sentence: "La longitud de la escalera (hipotenusa) es de ___.", options: ["10 m", "14 m", "12 m", "9 m"], correct: 0, rule: "h = √(6² + 8²) = √100 = 10 m." },
      { situation: "🍦 Quieres calcular el volumen de un cono cuya base tiene área 15 cm² y su altura es 6 cm.", sentence: "Como acaba en vértice, su volumen es ___.", options: ["30 cm³", "90 cm³", "45 cm³", "21 cm³"], correct: 0, rule: "V = (A_base × h) ÷ 3 = (15 × 6) ÷ 3 = 30 cm³." },
      { situation: "🔬 En el laboratorio mides el grosor de una lámina: 0,00045 metros.", sentence: "Expresado en notación científica es ___.", options: ["4,5 × 10⁻⁴ m", "45 × 10⁻⁵ m", "4,5 × 10⁴ m", "0,45 × 10⁻³ m"], correct: 0, rule: "Parte entera entre 1 y 9 (4,5) y 4 saltos hacia la derecha -> 10⁻⁴." },
      { situation: "🧮 Resuelves una ecuación de 2.º grado y obtienes un discriminante Δ = −12.", sentence: "Eso significa que la ecuación tiene ___.", options: ["ninguna solución real", "dos soluciones reales", "una solución doble", "infinitas soluciones"], correct: 0, rule: "Si Δ < 0, no existe raíz cuadrada real y no hay soluciones reales." }
    ],
    halvesSets: {
      default: [
        { left: "Una potencia de exponente negativo a⁻ⁿ", right: "es igual a la inversa con exponente positivo (1 / aⁿ)." },
        { left: "En la proporcionalidad inversa", right: "el producto de las dos magnitudes es constante (a × b = c × x)." },
        { left: "El cuadrado de una suma (a + b)²", right: "es igual a a² + 2ab + b²." },
        { left: "Suma por diferencia (a + b)(a − b)", right: "es igual a la diferencia de cuadrados (a² − b²)." },
        { left: "Si el discriminante Δ es igual a cero", right: "la ecuación de 2.º grado tiene una solución real doble." },
        { left: "Según el Teorema de Pitágoras", right: "la hipotenusa al cuadrado es igual a la suma de los catetos al cuadrado." },
        { left: "Si la razón de semejanza es k", right: "la razón de las áreas es k² y la de los volúmenes es k³." },
        { left: "El volumen de una pirámide o un cono", right: "es el área de la base por la altura dividido entre 3." }
      ]
    },
    trueFalseItems: [
      { sentence: "«Un exponente negativo hace negativo al resultado: 3⁻² = −9.»", isCorrect: false, rule: "Falso: el exponente negativo invierte la base, no cambia el signo -> 3⁻² = 1/9." },
      { sentence: "«Dos descuentos seguidos del 10% y 20% equivalen a un descuento real del 28%.»", isCorrect: true, rule: "Verdadero: se multiplican los índices 0,90 × 0,80 = 0,72 (100% − 72% = 28% de descuento)." },
      { sentence: "«El desarrollo de (x + 3)² es x² + 9.»", isCorrect: false, rule: "Falso: nunca olvides el doble producto 2ab -> (x + 3)² = x² + 6x + 9." },
      { sentence: "«En Pitágoras, si buscas un cateto debes restar: a = √(h² − b²).»", isCorrect: true, rule: "Verdadero: para la hipotenusa se suma y para un cateto se resta." },
      { sentence: "«Si dos cuerpos son semejantes con razón k = 2, el mayor tiene 8 veces el volumen del menor.»", isCorrect: true, rule: "Verdadero: la razón de los volúmenes es k³ = 2³ = 8." },
      { sentence: "«En la ecuación incompleta x² − 5x = 0, la única solución es x = 5.»", isCorrect: false, rule: "Falso: al sacar factor común x(x − 5) = 0, las soluciones son x = 0 y x = 5." }
    ],
    scrambleSentences: [
      { words: ["Un", "exponente", "negativo", "invierte", "siempre", "la", "base."], full: "Un exponente negativo invierte siempre la base.", rule: "Propiedad fundamental: a⁻ⁿ = 1 / aⁿ." },
      { words: ["En", "el", "cuadrado", "de", "una", "suma", "hay", "doble", "producto."], full: "En el cuadrado de una suma hay doble producto.", rule: "(a + b)² = a² + 2ab + b²." },
      { words: ["Para", "hallar", "un", "cateto", "restamos", "los", "cuadrados."], full: "Para hallar un cateto restamos los cuadrados.", rule: "Despeje de un cateto en el Teorema de Pitágoras: a² = h² − b²." },
      { words: ["El", "volumen", "de", "la", "pirámide", "se", "divide", "entre", "tres."], full: "El volumen de la pirámide se divide entre tres.", rule: "V = (A_base × h) ÷ 3." }
    ]
  },

  // MODALIDAD 5 DEL PDF: LAS 20 PAREJAS OFICIALES DE DRAG & DROP / MEMORY CARDS
  vocabularyCategories: [
    {
      id: "bloque1-potencias-identidades-2eso",
      title: "Potencias e Identidades Notables",
      esTitle: "PDF 2.º ESO · Parejas 1 a 5",
      fromPdf: true,
      icon: "🧮",
      desc: "Exponentes negativos y desarrollos de los tres productos notables.",
      items: [
        { en: "a⁻ⁿ", es: "1 / aⁿ", icon: "🔄" },
        { en: "(a/b)⁻¹", es: "b / a", icon: "➗" },
        { en: "(a + b)²", es: "a² + 2ab + b²", icon: "➕" },
        { en: "(a − b)²", es: "a² − 2ab + b²", icon: "➖" },
        { en: "(a + b)(a − b)", es: "a² − b²", icon: "✖️" }
      ]
    },
    {
      id: "bloque2-ecuaciones-discriminante-2eso",
      title: "Ecuaciones de 2.º Grado y Discriminante",
      esTitle: "PDF 2.º ESO · Parejas 6 a 8",
      fromPdf: true,
      icon: "🔍",
      desc: "Fórmula del discriminante Δ y número de soluciones reales.",
      items: [
        { en: "Discriminante Δ", es: "b² − 4ac", icon: "🔺" },
        { en: "Δ < 0", es: "Sin solución real.", icon: "🚫" },
        { en: "Δ = 0", es: "Una solución real doble.", icon: "1️⃣" },
        { en: "Ecuación incompleta", es: "Falta el término b o el término c.", icon: "🧩" }
      ]
    },
    {
      id: "bloque3-pitagoras-semejanza-2eso",
      title: "Pitágoras, Semejanza y Proporcionalidad",
      esTitle: "PDF 2.º ESO · Parejas 9 a 12 y 18 a 20",
      fromPdf: true,
      icon: "📐",
      desc: "Teorema de Pitágoras, razones k² y k³, porcentajes y prop. inversa.",
      items: [
        { en: "Teorema de Pitágoras", es: "h² = a² + b²", icon: "📐" },
        { en: "Cateto desconocido", es: "a = √(h² − b²)", icon: "📏" },
        { en: "Razón de áreas", es: "k²", icon: "⬛" },
        { en: "Razón de volúmenes", es: "k³", icon: "📦" },
        { en: "Aumento del 20%", es: "Multiplicar por 1,20", icon: "📈" },
        { en: "Descuento del 20%", es: "Multiplicar por 0,80", icon: "🏷️" },
        { en: "Prop. inversa", es: "a × b = c × x", icon: "⚖️" }
      ]
    },
    {
      id: "bloque4-volumenes-cuerpos-2eso",
      title: "Volúmenes de Cuerpos Geométricos",
      esTitle: "PDF 2.º ESO · Parejas 13 a 17",
      fromPdf: true,
      icon: "📦",
      desc: "Fórmulas de volumen de prisma, pirámide, cilindro, cono y esfera.",
      items: [
        { en: "Volumen del prisma", es: "A_base × h", icon: "🧱" },
        { en: "Volumen de la pirámide", es: "(A_base × h) ÷ 3", icon: "🔺" },
        { en: "Volumen del cilindro", es: "π × r² × h", icon: "🛢️" },
        { en: "Volumen del cono", es: "(π × r² × h) ÷ 3", icon: "🍦" },
        { en: "Volumen de la esfera", es: "(4/3) × π × r³", icon: "🌐" }
      ]
    }
  ]
};
