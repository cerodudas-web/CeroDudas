/**
 * CeroDudas Superior · 4.º ESO — Matemáticas (LOMLOE Andalucía · Decreto 102/2023 · Opción A y B)
 * Manual Completo (4 bloques) + Batería de 60 ejercicios resueltos (6 bloques × 10)
 */
window.SUPERIOR_DATA = window.SUPERIOR_DATA || {};

window.SUPERIOR_DATA["4-eso-matematicas"] = {
  meta: {
    key: "4-eso-matematicas",
    course: "4-eso",
    courseLabel: "4.º ESO",
    subject: "matematicas",
    subjectLabel: "Matemáticas",
    normativa: "LOMLOE · Decreto 102/2023 y Orden de 30 de mayo de 2023 (Opción A y Opción B · Andalucía)",
    subtitle: "Saberes Básicos: Números Reales, Radicales y Logaritmos, Álgebra, Funciones, Trigonometría, Geometría Analítica y Estadística",
    pdfApuntes: "4 ESO/Mates/Apuntes de Matemáticas - 4.º ESO (LOMLOE Andalucía).pdf",
    pdfExamen: "4 ESO/Mates/Modelo de Examen y Batería de Actividades - Matemáticas 4.º ESO.pdf"
  },

  notes: [
    {
      id: "4eso-mat-n1",
      title: "1. Sentido Numérico: Números Reales, Radicales y Logaritmos",
      icon: "🔢",
      summary: "Intervalos y valor absoluto, operaciones con radicales, racionalización (monomio y conjugado) y definición y propiedades de los logaritmos.",
      sections: [
        {
          heading: "1.1. Intervalos, valor absoluto y racionalización",
          paragraphs: [
            "<strong>Intervalos y valor absoluto:</strong> Abierto <code>(a, b) = {x ∈ ℝ : a < x < b}</code>; cerrado <code>[a, b] = {x ∈ ℝ : a ≤ x ≤ b}</code>; semiabiertos <code>(a, b]</code> y <code>[a, b)</code>; semirrectas <code>(−∞, a]</code> y <code>(b, +∞)</code>. El <strong>valor absoluto</strong> se define como <code>|x| = x</code> si <code>x ≥ 0</code>, y <code>|x| = −x</code> si <code>x < 0</code>.",
            "<strong>Operaciones con radicales y racionalización:</strong> Para multiplicar o dividir radicales de distinto índice se reducen a índice común (m.c.m. de los índices). Para <strong>racionalizar</strong>: si el denominador es <code>ⁿ√(aᵐ)</code>, se multiplica numerador y denominador por <code>ⁿ√(aⁿ⁻ᵐ)</code>; si es un binomio <code>(√a ± √b)</code>, se multiplica por su conjugado <code>(√a ∓ √b)</code> aprovechando <code>(√a + √b)(√a − √b) = a − b</code>."
          ],
          callout: "<strong>Definición y propiedades de los logaritmos (a > 0, a ≠ 1, N > 0):</strong><br>• <code>logₐ(N) = x ⇔ aˣ = N</code> | <code>logₐ(1) = 0</code> | <code>logₐ(a) = 1</code><br>• <strong>Producto:</strong> <code>logₐ(A·B) = logₐ(A) + logₐ(B)</code> | <strong>Cociente:</strong> <code>logₐ(A/B) = logₐ(A) − logₐ(B)</code><br>• <strong>Potencia:</strong> <code>logₐ(Aⁿ) = n·logₐ(A)</code> | <strong>Cambio de base:</strong> <code>logₐ(N) = log(N) / log(a)</code>"
        }
      ],
      alerts: [
        "El argumento de un logaritmo debe ser estrictamente positivo (N > 0). Nunca existe el logaritmo de 0 ni de un número negativo en ℝ."
      ]
    },
    {
      id: "4eso-mat-n2",
      title: "2. Sentido Algebraico: Ecuaciones, Inecuaciones y Estudio de Funciones",
      icon: "📈",
      summary: "Ecuaciones racionales, bicuadradas, irracionales, exponenciales y logarítmicas; inecuaciones no lineales y cuadro de funciones elementales.",
      sections: [
        {
          heading: "2.1. Resolución de ecuaciones e inecuaciones",
          bullets: [
            "<strong>Fracciones algebraicas y ecuaciones racionales:</strong> Se factorizan los denominadores, se calcula el m.c.m., se eliminan denominadores y se resuelve la ecuación resultante. Es obligatorio comprobar que ninguna solución anule los denominadores originales.",
            "<strong>Ecuaciones bicuadradas (ax⁴ + bx² + c = 0):</strong> Cambio <code>t = x²</code>, se resuelve <code>at² + bt + c = 0</code> y se deshace el cambio (<code>x = ±√t</code>).",
            "<strong>Ecuaciones irracionales:</strong> Se aísla un radical en un miembro y se elevan ambos miembros al cuadrado (repitiendo si hay dos radicales). Es imprescindible comprobar todas las soluciones en la ecuación inicial.",
            "<strong>Ecuaciones exponenciales y logarítmicas:</strong> En las exponenciales (<code>a^f(x) = a^g(x) ⇒ f(x) = g(x)</code>) se igualan bases, se aplica cambio de variable <code>t = aˣ</code> o se toman logaritmos. En las logarítmicas se agrupan los logaritmos en un único logaritmo a cada lado y se igualan argumentos (descartando soluciones con argumentos ≤ 0).",
            "<strong>Inecuaciones de 1.º y 2.º grado / racionales:</strong> Se pasa todo a un miembro (<code>P(x)/Q(x) ⋛ 0</code>), se hallan las raíces del numerador y denominador, se representan en la recta real y se estudia el signo en cada intervalo."
          ]
        },
        {
          heading: "2.2. Funciones elementales y características",
          table: {
            headers: ["Tipo de función", "Expresión y dominio", "Características gráficas clave"],
            rows: [
              ["<strong>Polinómica</strong>", "<code>f(x) = aₙxⁿ + … + a₀</code>; <code>Dom = ℝ</code>", "Continua en todo ℝ. Recta si grado 1; parábola si grado 2."],
              ["<strong>Proporcionalidad inversa</strong>", "<code>f(x) = k / (x − a) + b</code>; <code>Dom = ℝ − {a}</code>", "Hipérbola con asíntota vertical en <code>x = a</code> y horizontal en <code>y = b</code>."],
              ["<strong>Radical</strong>", "<code>f(x) = √(ax + b)</code>; Dom: <code>ax + b ≥ 0</code>", "Semiparábola horizontal creciente (si <code>a > 0</code>) desde <code>x = −b/a</code>."],
              ["<strong>Exponencial</strong>", "<code>f(x) = aˣ</code> (<code>a > 0, a ≠ 1</code>); <code>Dom = ℝ</code>", "Recorrido <code>(0, +∞)</code>. Pasa por <code>(0, 1)</code>. Creciente si <code>a > 1</code>, decreciente si <code>0 < a < 1</code>."],
              ["<strong>Logarítmica</strong>", "<code>f(x) = logₐ(x)</code>; <code>Dom = (0, +∞)</code>", "Simétrica de <code>aˣ</code> respecto a <code>y = x</code>. Pasa por <code>(1, 0)</code>; asíntota vertical en <code>x = 0</code>."]
            ]
          }
        }
      ],
      alerts: [
        "En ecuaciones irracionales, racionales y logarítmicas es OBLIGATORIO comprobar las soluciones en la ecuación original para descartar soluciones extrañas."
      ]
    },
    {
      id: "4eso-mat-n3",
      title: "3. Sentido Espacial y de la Medida: Trigonometría y Geometría Analítica",
      icon: "📐",
      summary: "Circunferencia goniométrica, signos por cuadrantes, identidades fundamentales, reducción al 1.º cuadrante, vectores, todas las ecuaciones de la recta y posición relativa.",
      sections: [
        {
          heading: "3.1. Trigonometría",
          paragraphs: [
            "En la <strong>circunferencia goniométrica</strong> (radio 1): <code>sen α = y</code>, <code>cos α = x</code>, <code>tg α = sen α / cos α</code>.",
            "<strong>Signos por cuadrantes:</strong> 1.º (todas +), 2.º (solo <em>sen</em> +), 3.º (solo <em>tg</em> +), 4.º (solo <em>cos</em> +). <strong>Relaciones fundamentales:</strong> <code>sen²α + cos²α = 1</code> y <code>1 + tg²α = 1 / cos²α</code>.",
            "<strong>Reducción al 1.º cuadrante:</strong> suplementarios (<code>180° − α</code>: igual seno, coseno opuesto), difieren en 180° (<code>180° + α</code>: seno y coseno opuestos) y opuestos (<code>360° − α</code>: seno opuesto, igual coseno)."
          ]
        },
        {
          heading: "3.2. Vectores y ecuaciones de la recta en el plano",
          paragraphs: [
            "Dado un punto <code>P(x₀, y₀)</code> y un vector director <code>v⃗ = (v₁, v₂)</code> (pendiente <code>m = v₂ / v₁</code>):"
          ],
          bullets: [
            "<strong>Vectorial:</strong> <code>(x, y) = (x₀, y₀) + t·(v₁, v₂)</code> | <strong>Paramétricas:</strong> <code>x = x₀ + t·v₁ ; y = y₀ + t·v₂</code>",
            "<strong>Continua:</strong> <code>(x − x₀)/v₁ = (y − y₀)/v₂</code> | <strong>Punto-pendiente:</strong> <code>y − y₀ = m·(x − x₀)</code>",
            "<strong>General o implícita:</strong> <code>Ax + By + C = 0</code> (vector normal <code>n⃗ = (A, B)</code>, director <code>v⃗ = (−B, A)</code>) | <strong>Explícita:</strong> <code>y = mx + n</code>.",
            "<strong>Posición relativa de dos rectas:</strong> Secantes si <code>A/A' ≠ B/B'</code> (perpendiculares si <code>m₁·m₂ = −1</code>); paralelas si <code>A/A' = B/B' ≠ C/C'</code>; coincidentes si <code>A/A' = B/B' = C/C'</code>."
          ]
        }
      ],
      alerts: [
        "Dos vectores u⃗ = (u₁, u₂) y v⃗ = (v₁, v₂) son perpendiculares si y solo si su producto escalar es cero: u₁v₁ + u₂v₂ = 0."
      ]
    },
    {
      id: "4eso-mat-n4",
      title: "4. Sentido Estocástico: Combinatoria, Probabilidad y Estadística Bidimensional",
      icon: "🎲",
      summary: "Permutaciones, Variaciones y Combinaciones (con y sin repetición), probabilidad condicionada, independencia, covarianza, correlación de Pearson y recta de regresión.",
      sections: [
        {
          heading: "4.1. Combinatoria",
          bullets: [
            "<strong>Permutaciones (importa el orden y entran todos):</strong> <code>Pₙ = n!</code> (con repetición: <code>PRₙ^(a,b…) = n! / (a!·b!…)</code>).",
            "<strong>Variaciones (importa el orden y no entran todos):</strong> <code>Vₘ,ₙ = m! / (m − n)!</code> (con repetición: <code>VRₘ,ₙ = mⁿ</code>).",
            "<strong>Combinaciones (NO importa el orden):</strong> <code>Cₘ,ₙ = m! / [n!·(m − n)!]</code>."
          ]
        },
        {
          heading: "4.2. Probabilidad condicionada y Estadística bidimensional",
          paragraphs: [
            "<strong>Probabilidad condicionada:</strong> <code>P(B|A) = P(A ∩ B) / P(A)</code>. Dos sucesos son <strong>independientes</strong> si <code>P(A ∩ B) = P(A)·P(B)</code>.",
            "<strong>Distribuciones bidimensionales (xᵢ, yᵢ):</strong> covarianza <code>σₓᵧ = (∑ xᵢ·yᵢ)/N − x̄·ȳ</code>, coeficiente de correlación de Pearson <code>r = σₓᵧ / (σₓ·σᵧ)</code> (si <code>|r|</code> se acerca a 1, la dependencia lineal es muy fuerte) y <strong>recta de regresión de Y sobre X</strong>: <code>y − ȳ = (σₓᵧ / σₓ²)·(x − x̄)</code>."
          ]
        }
      ],
      alerts: [
        "La recta de regresión pasa SIEMPRE por el centro de gravedad (x̄, ȳ) de la nube de puntos."
      ]
    }
  ],

  examBlocks: [
    {
      id: "4eso-mat-b1",
      title: "Bloque 1. Números Reales, Radicales y Logaritmos",
      instructions: "Resuelve operaciones con intervalos, radicales, racionalización y logaritmos:",
      items: [
        { q: "Expresa como intervalo y representa en la recta real: a) {x ∈ ℝ : −2 ≤ x < 5} | b) |x − 3| ≤ 4", sol: "a) [−2, 5) | b) [−1, 7]", exp: "b) −4 ≤ x − 3 ≤ 4 → sumando 3: −1 ≤ x ≤ 7 → [−1, 7]." },
        { q: "Reduce a índice común y simplifica: (√2 · ³√4) / ⁶√8 =", sol: "⁶√(2⁴) = ³√4 (o 2^(2/3))", exp: "m.c.m.(2,3,6) = 6: [⁶√(2³) · ⁶√(2⁴)] / ⁶√(2³) = ⁶√(2⁴) = ³√4." },
        { q: "Opera y simplifica: 2√45 − 3√20 + 4√80 − √125 =", sol: "11√5", check: "11√5", exp: "2(3√5) − 3(2√5) + 4(4√5) − 5√5 = (6 − 6 + 16 − 5)√5 = 11√5." },
        { q: "Racionaliza y simplifica: 12 / ³√9 =", sol: "4·³√3", check: "4*3√3", exp: "³√9 = ³√(3²). Multiplicamos arriba y abajo por ³√3: (12·³√3)/3 = 4·³√3." },
        { q: "Racionaliza y simplifica: (4 + √2) / (3 − √2) =", sol: "(14 + 7√2) / 7 = 2 + √2", check: "2+√2", exp: "Por conjugado (3 + √2): (12 + 4√2 + 3√2 + 2) / (9 − 2) = (14 + 7√2)/7 = 2 + √2." },
        { q: "Calcula por definición: a) log₂ 64 | b) log₃(1/27) | c) log₅ √125 | d) log 0,001", sol: "a) 6 | b) −3 | c) 3/2 | d) −3", exp: "2⁶=64; 3⁻³=1/27; √125=5^(3/2); 10⁻³=0,001." },
        { q: "Desarrolla aplicando propiedades: log [ (x³ · √y) / (100 · z²) ] =", sol: "3·log x + (1/2)·log y − 2 − 2·log z", exp: "log(x³) + log(y^(1/2)) − log(100) − log(z²); como log 100 = 2, resulta 3log x + (1/2)log y − 2 − 2log z." },
        { q: "Agrupa en un único logaritmo: 2·log A − (1/2)·log B + 3·log C − 1 =", sol: "log [ (A² · C³) / (10 · √B) ]", exp: "1 = log 10; los términos positivos van al numerador y los negativos al denominador." },
        { q: "Sabiendo que log 2 ≈ 0,301 y log 3 ≈ 0,477, calcula log 24 y log 1,5 sin calculadora.", sol: "log 24 ≈ 1,380; log 1,5 ≈ 0,176", exp: "log 24 = log(2³·3) = 3(0,301) + 0,477 = 1,380. log 1,5 = log(3/2) = 0,477 − 0,301 = 0,176." },
        { q: "Resuelve aplicando cambio de base: log₄ 32 + log₉ 27 =", sol: "4", check: "4", exp: "log₄ 32 = (log₂ 32)/(log₂ 4) = 5/2; log₉ 27 = (log₃ 27)/(log₃ 9) = 3/2 → 5/2 + 3/2 = 8/2 = 4." }
      ]
    },
    {
      id: "4eso-mat-b2",
      title: "Bloque 2. Ecuaciones, Inecuaciones y Sistemas No Lineales",
      instructions: "Resuelve cada ecuación, inecuación o sistema comprobando las soluciones cuando proceda:",
      items: [
        { q: "Resuelve la ecuación racional: 2/(x − 1) + 3/(x + 1) = 4/(x² − 1)", sol: "x = 1 (NO válida: anula el denominador) → Sin solución", exp: "m.c.m. = x²−1: 2(x+1) + 3(x−1) = 4 → 5x − 1 = 4 → x = 1, que anula x − 1 → sin solución real." },
        { q: "Resuelve la ecuación bicuadrada: x⁴ − 13x² + 36 = 0", sol: "x = ±3 y x = ±2", exp: "t² − 13t + 36 = 0 → t = 9 y t = 4 → x = ±3, x = ±2." },
        { q: "Resuelve la ecuación irracional: √(2x + 3) + x = 6", sol: "x = 3 (x = 11 es solución extraña)", check: "3", exp: "√(2x+3) = 6−x → 2x+3 = 36 − 12x + x² → x² − 14x + 33 = 0 → x = 3 (válida: 3+3=6) y x = 11 (falsa: 5+11≠6)." },
        { q: "Resuelve la ecuación irracional: √(x + 4) − √(x − 1) = 1", sol: "x = 5", check: "5", exp: "√(x+4) = 1 + √(x−1) → x+4 = 1 + 2√(x−1) + x−1 → 4 = 2√(x−1) → √(x−1) = 2 → x = 5 (válida: 3−2=1)." },
        { q: "Resuelve la ecuación exponencial: 3^(2x−1) = 27^(x+2)", sol: "x = −7", check: "-7", exp: "27^(x+2) = 3^(3x+6) → 2x − 1 = 3x + 6 → x = −7." },
        { q: "Resuelve la ecuación exponencial: 2^(x+1) + 2ˣ + 2^(x−1) = 28", sol: "x = 3", check: "3", exp: "2ˣ·(2 + 1 + 1/2) = 28 → 2ˣ·(7/2) = 28 → 2ˣ = 8 → x = 3." },
        { q: "Resuelve la ecuación logarítmica: log(x + 3) + log(x − 3) = log 16", sol: "x = 5 (x = −5 descartada)", check: "5", exp: "log[(x+3)(x−3)] = log 16 → x² − 9 = 16 → x² = 25 → x = 5 (x = −5 da log negativo)." },
        { q: "Resuelve la inecuación de 2.º grado: x² − 5x + 6 ≤ 0", sol: "x ∈ [2, 3]", exp: "Raíces x = 2 y x = 3. Parábola convexa: es ≤ 0 entre sus raíces → [2, 3]." },
        { q: "Resuelve la inecuación racional: (x − 4) / (x + 2) > 0", sol: "x ∈ (−∞, −2) ∪ (4, +∞)", exp: "Raíces x = 4 y x = −2. Signo positivo en (−∞, −2) y (4, +∞)." },
        { q: "Resuelve el sistema no lineal: { x² + y² = 25 ; x + y = 7 }", sol: "(3, 4) y (4, 3)", exp: "y = 7 − x → x² + (7−x)² = 25 → 2x² − 14x + 24 = 0 → x² − 7x + 12 = 0 → x = 3 (y = 4) y x = 4 (y = 3)." }
      ]
    },
    {
      id: "4eso-mat-b3",
      title: "Bloque 3. Estudio de Funciones Elementales",
      instructions: "Analiza dominios, continuidad, asíntotas, inversas, TVM y modelos exponenciales:",
      items: [
        { q: "Halla el dominio de: a) f(x) = (2x + 1)/(x² − 9) | b) g(x) = √(6 − 2x) | c) h(x) = log(x² − 4)", sol: "a) ℝ − {−3, 3} | b) (−∞, 3] | c) (−∞, −2) ∪ (2, +∞)", exp: "a) x²−9≠0; b) 6−2x≥0 → x≤3; c) x²−4>0 → |x|>2." },
        { q: "Dada la función definida a trozos f(x) = { x + 2 si x < 1 ; x² + 2 si x ≥ 1 }, represéntala y estudia su continuidad en x = 1.", sol: "Continua en x = 1 (límites laterales = f(1) = 3)", exp: "lim(x→1⁻)(x+2) = 3; lim(x→1⁺)(x²+2) = 3 = f(1) → continua en todo ℝ." },
        { q: "Identifica las asíntotas, el dominio y el recorrido de la hipérbola y = (2x − 5) / (x − 3).", sol: "AV: x = 3; AH: y = 2; Dom = ℝ − {3}; Rec = ℝ − {2}", exp: "Dividiendo: y = 2 + 1/(x − 3) → asíntotas en x = 3 e y = 2." },
        { q: "Representa y = 2^(x−1) indicando dominio, recorrido, punto de corte con el eje Y y monotonía.", sol: "Dom = ℝ; Rec = (0, +∞); Corte Y: (0, 1/2); Estrictamente creciente; AH: y = 0", exp: "Base 2 > 1 → creciente; f(0) = 2⁻¹ = 1/2." },
        { q: "Representa y = log₂(x + 3) señalando su dominio y su asíntota vertical.", sol: "Dom = (−3, +∞); AV: x = −3; Corte X: (−2, 0)", exp: "x + 3 > 0 → x > −3. Para y = 0: x + 3 = 1 → x = −2." },
        { q: "Halla la función inversa f⁻¹(x) de f(x) = (3x − 4) / 2 y comprueba que (f ∘ f⁻¹)(x) = x.", sol: "f⁻¹(x) = (2x + 4) / 3", exp: "y = (3x−4)/2 → 2y + 4 = 3x → x = (2y+4)/3. Comprobación: f((2x+4)/3) = (2x+4−4)/2 = x." },
        { q: "Calcula la tasa de variación media (TVM) de f(x) = x² − 3x + 2 en el intervalo [1, 4].", sol: "TVM = 2", check: "2", exp: "f(4) = 16 − 12 + 2 = 6; f(1) = 0 → TVM = (6 − 0)/(4 − 1) = 6/3 = 2." },
        { q: "Halla los puntos de corte con los ejes y el vértice de f(x) = −2x² + 8x − 6.", sol: "V(2, 2); Corte Y: (0, −6); Cortes X: (1, 0) y (3, 0)", exp: "xᵥ = −8/(−4) = 2, yᵥ = 2. −2(x²−4x+3) = 0 → x = 1, 3." },
        { q: "Un capital de 5.000 € se invierte al 4 % de interés compuesto anual. Escribe la función C(t) y calcula el capital a los 6 años.", sol: "C(t) = 5000 · 1,04ᵗ; C(6) ≈ 6326,60 €", exp: "5000 · 1,04⁶ ≈ 5000 · 1,265319 = 6326,60 €." },
        { q: "La población de una colonia de insectos sigue la ley P(t) = 200 · 3ᵗ (t en días). ¿Cuántos días tardará en alcanzar 16.200 individuos?", sol: "4 días", check: "4", exp: "200 · 3ᵗ = 16200 → 3ᵗ = 81 = 3⁴ → t = 4 días." }
      ]
    },
    {
      id: "4eso-mat-b4",
      title: "Bloque 4. Trigonometría",
      instructions: "Resuelve conversiones, razones por cuadrante, identidades y problemas geométricos:",
      items: [
        { q: "Convierte a radianes: 45°, 120°, 210°, 315°; y convierte a grados: π/6, 3π/4, 5π/3.", sol: "π/4, 2π/3, 7π/6, 7π/4 rad | 30°, 135°, 300°", exp: "Multiplicar por π/180 para radianes y por 180/π para grados." },
        { q: "Sabiendo que sen α = 3/5 y 90° < α < 180°, calcula cos α y tg α.", sol: "cos α = −4/5; tg α = −3/4", exp: "En el II cuadrante el coseno es negativo: cos α = −√(1 − 9/25) = −4/5; tg α = (3/5)/(−4/5) = −3/4." },
        { q: "Sabiendo que tg α = −2 y α ∈ IV cuadrante, halla sen α y cos α.", sol: "cos α = 1/√5 = √5/5; sen α = −2/√5 = −2√5/5", exp: "1 + 4 = 1/cos²α → cos α = +1/√5 (IV cuadrante); sen α = tg α · cos α = −2/√5." },
        { q: "Reduce al primer cuadrante y calcula sin calculadora: sen 150°, cos 225° y tg 300°.", sol: "sen 150° = 1/2; cos 225° = −√2/2; tg 300° = −√3", exp: "sen(180°−30°)=sen 30°; cos(180°+45°)=−cos 45°; tg(360°−60°)=−tg 60°." },
        { q: "Demuestra la identidad trigonométrica: (1 − cos²α) / cos²α = tg²α.", sol: "1 − cos²α = sen²α → sen²α / cos²α = (sen α / cos α)² = tg²α (Q.E.D.)", exp: "Usa la relación fundamental sen²α + cos²α = 1." },
        { q: "Demuestra la identidad trigonométrica: (sen α + cos α)² = 1 + 2·sen α·cos α.", sol: "sen²α + 2·sen α·cos α + cos²α = (sen²α + cos²α) + 2·sen α·cos α = 1 + 2·sen α·cos α (Q.E.D.)", exp: "Desarrolla el cuadrado de la suma y sustituye sen²α + cos²α = 1." },
        { q: "Resuelve el triángulo rectángulo ABC (A = 90°) sabiendo que la hipotenusa mide a = 20 cm y el ángulo B = 35°.", sol: "C = 55°; b ≈ 11,47 cm; c ≈ 16,38 cm", exp: "b = 20·sen 35° ≈ 11,47 cm; c = 20·cos 35° ≈ 16,38 cm." },
        { q: "Desde un punto en el suelo se ve el extremo superior de una torre bajo un ángulo de 40°. Si nos acercamos 30 metros hacia la torre, el ángulo pasa a ser de 65°. Halla la altura de la torre.", sol: "h ≈ 41,37 m", exp: "h = x·tg 65° = (x + 30)·tg 40° → x = 30·tg 40°/(tg 65° − tg 40°) ≈ 19,29 m → h ≈ 41,37 m." },
        { q: "Calcula el área de un pentágono regular inscrito en una circunferencia de radio 10 cm.", sol: "A ≈ 237,76 cm²", exp: "Ángulo central = 72° (mitad 36°): lado l = 2·10·sen 36° ≈ 11,76 cm; apotema ap = 10·cos 36° ≈ 8,09 cm → A = 5·l·ap/2 ≈ 237,76 cm²." },
        { q: "Dos barcos salen del puerto de Algeciras formando un ángulo de 50° a velocidades de 18 km/h y 24 km/h. ¿Qué distancia los separa al cabo de 2 horas?", sol: "d ≈ 37,26 km", exp: "En 2 h recorren 36 km y 48 km. Por el Teorema del Coseno: d = √(36² + 48² − 2·36·48·cos 50°) ≈ 37,26 km." }
      ]
    },
    {
      id: "4eso-mat-b5",
      title: "Bloque 5. Vectores y Geometría Analítica en el Plano",
      instructions: "Trabaja con vectores, ecuaciones de la recta, distancias y simetrías:",
      items: [
        { q: "Dados A(−2, 3) y B(4, −5), calcula las coordenadas del vector AB⃗, su módulo y el punto medio del segmento AB.", sol: "AB⃗ = (6, −8); |AB⃗| = 10; M(1, −1)", exp: "AB⃗ = (4−(−2), −5−3) = (6, −8); |AB⃗| = √(36+64) = 10; M = ((−2+4)/2, (3−5)/2) = (1, −1)." },
        { q: "Dados u⃗ = (3, −4) y v⃗ = (−2, 5), calcula 2u⃗ − 3v⃗ y halla k para que w⃗ = (k, 6) sea perpendicular a u⃗.", sol: "2u⃗ − 3v⃗ = (12, −23); k = 8", check: "8", exp: "2(3,−4) − 3(−2,5) = (12, −23). Perpendiculares: 3k − 24 = 0 → k = 8." },
        { q: "Escribe las ecuaciones vectorial, paramétricas, continua, general y explícita de la recta que pasa por P(1, −2) con vector director v⃗ = (3, 4).", sol: "Vec: (x,y)=(1,−2)+t(3,4) | Par: x=1+3t, y=−2+4t | Cont: (x−1)/3=(y+2)/4 | Gen: 4x−3y−10=0 | Expl: y=(4/3)x − 10/3", exp: "De la continua: 4(x−1) = 3(y+2) → 4x − 3y − 10 = 0." },
        { q: "Halla la ecuación general de la recta que pasa por A(2, 5) y B(−1, −4).", sol: "3x − y − 1 = 0", exp: "AB⃗ = (−3, −9) ∥ (1, 3) → (x−2)/1 = (y−5)/3 → 3x − y − 1 = 0." },
        { q: "Estudia la posición relativa de las rectas r: 2x − 3y + 6 = 0 y s: 4x − 6y − 5 = 0.", sol: "Paralelas", check: "paralelas", exp: "2/4 = −3/(−6) ≠ 6/(−5) → mismas pendientes pero distinto término independiente." },
        { q: "Halla el punto de intersección de las rectas r: x + y − 5 = 0 y s: 2x − y − 1 = 0.", sol: "P(2, 3)", exp: "Sumando ambas ecuaciones: 3x − 6 = 0 → x = 2; 2 + y = 5 → y = 3." },
        { q: "Escribe la ecuación explícita de la recta paralela a 3x + y − 2 = 0 que pasa por Q(−2, 4).", sol: "y = −3x − 2", check: "y=-3x-2", exp: "Pendiente m = −3: 4 = −3(−2) + n → n = −2 → y = −3x − 2." },
        { q: "Escribe la ecuación de la recta perpendicular a y = (2/3)x − 1 que pasa por R(4, −1).", sol: "y = (−3/2)x + 5", exp: "Pendiente perpendicular m' = −3/2: −1 = (−3/2)(4) + n → n = 5." },
        { q: "Comprueba analíticamente si los puntos A(1, 2), B(3, 6) y C(5, 10) están alineados.", sol: "Sí están alineados (AB⃗ = (2, 4) y BC⃗ = (2, 4) son proporcionales)", exp: "2/2 = 4/4 = 1 → los tres puntos pertenecen a la recta y = 2x." },
        { q: "Calcula la distancia entre los puntos P(−3, 2) y Q(5, 8) y halla el simétrico de P respecto a Q.", sol: "d(P, Q) = 10; Simétrico P'(13, 14)", exp: "d = √(8² + 6²) = 10. Q es punto medio de P y P': P' = 2Q − P = (10−(−3), 16−2) = (13, 14)." }
      ]
    },
    {
      id: "4eso-mat-b6",
      title: "Bloque 6. Combinatoria, Probabilidad y Estadística Bidimensional",
      instructions: "Resuelve los problemas de recuento, probabilidad condicionada y regresión lineal:",
      items: [
        { q: "¿Cuántos números de 4 cifras distintas pueden formarse con los dígitos {1, 2, 3, 4, 5, 6}? ¿Y si pueden repetirse?", sol: "Sin repetición: V₆,₄ = 360 | Con repetición: VR₆,₄ = 6⁴ = 1296", exp: "Importa el orden y no entran todos → Variaciones." },
        { q: "De una clase de 25 alumnos se elige una junta directiva formada por presidente, secretario y tesorero. ¿De cuántas formas puede hacerse?", sol: "V₂₅,₃ = 25 · 24 · 23 = 13 800 formas", check: "13800", exp: "Los cargos son distintos, por lo que importa el orden y no hay repetición." },
        { q: "Un examen consta de 10 preguntas y el alumno debe elegir 7 cualesquiera para responder. ¿Cuántas elecciones posibles existen?", sol: "C₁₀,₇ = 120 elecciones", check: "120", exp: "No importa el orden → C₁₀,₇ = 10! / (7!·3!) = (10·9·8)/6 = 120." },
        { q: "¿Cuántas palabras distintas (con o sin sentido) pueden formarse reordenando las letras de la palabra BANANA?", sol: "PR₆^(3,2,1) = 6! / (3!·2!) = 60 palabras", check: "60", exp: "6 letras con 3 «A» y 2 «N»: 720 / 12 = 60." },
        { q: "En un instituto el 60 % estudia inglés, el 30 % francés y el 15 % ambos idiomas. Elegido un alumno al azar, halla la probabilidad de que: a) estudie alguno de los dos idiomas; b) no estudie ninguno.", sol: "a) 0,75 (75 %) | b) 0,25 (25 %)", exp: "a) P(I∪F) = 0,60 + 0,30 − 0,15 = 0,75. b) 1 − 0,75 = 0,25." },
        { q: "Con los datos anteriores, si sabemos que un alumno estudia inglés, ¿cuál es la probabilidad de que también estudie francés?", sol: "P(F|I) = 0,15 / 0,60 = 0,25 (25 %)", check: "0,25", exp: "Fórmula de probabilidad condicionada: P(F∩I) / P(I) = 0,15 / 0,60 = 1/4." },
        { q: "Una fábrica tiene dos máquinas A y B que producen el 70 % y 30 % de los tornillos, con porcentajes de defectuosos del 2 % y 5 % respectivamente. Halla la probabilidad de que un tornillo elegido al azar sea defectuoso.", sol: "P(D) = 0,029 (2,9 %)", check: "0,029", exp: "Teorema de la Probabilidad Total: 0,70·0,02 + 0,30·0,05 = 0,014 + 0,015 = 0,029." },
        { q: "En la tabla bidimensional (X, Y): (1, 3), (2, 5), (3, 7), (4, 8), (5, 12), calcula las medias x̄, ȳ y la covarianza σₓᵧ.", sol: "x̄ = 3; ȳ = 7; σₓᵧ = 4,2", exp: "∑xᵢyᵢ = 3+10+21+32+60 = 126 → σₓᵧ = 126/5 − 3·7 = 25,2 − 21 = 4,2." },
        { q: "Calcula el coeficiente de correlación lineal de Pearson (r) de la distribución anterior e interpreta su valor.", sol: "σₓ = √2 ≈ 1,414; σᵧ = √9,2 ≈ 3,033; r ≈ 0,979 (correlación lineal positiva muy fuerte)", exp: "σₓ² = 55/5 − 9 = 2; σᵧ² = 291/5 − 49 = 9,2 → r = 4,2 / √18,4 ≈ 0,979." },
        { q: "Obtén la recta de regresión de Y sobre X del ejercicio 8 y estima el valor de y cuando x = 6.", sol: "y = 2,1x + 0,7; para x = 6 → ŷ = 13,3", check: "13,3", exp: "y − 7 = (4,2 / 2)(x − 3) → y = 2,1x + 0,7 → y(6) = 12,6 + 0,7 = 13,3." }
      ]
    }
  ]
};
