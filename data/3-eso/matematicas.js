/**
 * CeroDudas Superior · 3.º ESO — Matemáticas (LOMLOE Andalucía · Decreto 102/2023)
 * Manual Completo (4 bloques) + Batería de 70 ejercicios resueltos (7 bloques × 10)
 */
window.SUPERIOR_DATA = window.SUPERIOR_DATA || {};

window.SUPERIOR_DATA["3-eso-matematicas"] = {
  meta: {
    key: "3-eso-matematicas",
    course: "3-eso",
    courseLabel: "3.º ESO",
    subject: "matematicas",
    subjectLabel: "Matemáticas",
    normativa: "LOMLOE · Decreto 102/2023 y Orden de 30 de mayo de 2023 (Junta de Andalucía)",
    subtitle: "Saberes Básicos: Aritmética, Álgebra, Funciones, Geometría, Estadística y Probabilidad",
    pdfApuntes: "3 ESO/Mates/Apuntes de Matemáticas - 3.º ESO (LOMLOE Andalucía) (1).pdf",
    pdfExamen: "3 ESO/Mates/Modelo de Examen y Batería de Actividades - Matemáticas 3.º ESO.pdf"
  },

  notes: [
    {
      id: "3eso-mat-n1",
      title: "1. Sentido Numérico: Fracciones, Operaciones Combinadas, Potencias y Sucesiones",
      icon: "🔢",
      summary: "Conjuntos numéricos (ℕ, ℤ, ℚ, 𝕀, ℝ), paso de decimal a fracción generatriz, jerarquía estricta de operaciones, potencias, notación científica, radicales, errores y progresiones aritméticas y geométricas.",
      sections: [
        {
          heading: "1.1. Conjuntos numéricos y fracción generatriz",
          paragraphs: [
            "Los números naturales (<code>ℕ = {0, 1, 2…}</code>) y enteros (<code>ℤ = {…, −2, −1, 0, 1, 2…}</code>) se amplían con los <strong>números racionales (ℚ)</strong>, que pueden escribirse como cociente de dos enteros <code>a/b (b ≠ 0)</code>, y los <strong>irracionales (𝕀)</strong>, de expresión decimal infinita no periódica (<code>√2, √3, π, φ</code>). La unión de ambos forma los <strong>números reales (ℝ)</strong>."
          ],
          bullets: [
            "<strong>Decimal exacto a fracción:</strong> Se escribe el número sin coma en el numerador y la unidad seguida de tantos ceros como cifras decimales haya en el denominador. <em>Ejemplo:</em> <code>2,35 = 235/100 = 47/20</code>.",
            "<strong>Decimal periódico puro:</strong> Numerador: número completo sin coma menos la parte entera. Denominador: tantos nueves como cifras tenga el periodo. <em>Ejemplo:</em> <code>1,2727… = (127 − 1)/99 = 126/99 = 14/11</code>.",
            "<strong>Decimal periódico mixto:</strong> Numerador: número sin coma menos las cifras anteriores al periodo. Denominador: tantos nueves como cifras periódicas seguidos de tantos ceros como cifras del anteperiodo. <em>Ejemplo:</em> <code>0,4333… = (43 − 4)/90 = 39/90 = 13/30</code>."
          ]
        },
        {
          heading: "1.2. Operaciones con fracciones y jerarquía de operaciones combinadas",
          paragraphs: [
            "Para sumar o restar fracciones se reducen a común denominador mediante el mínimo común múltiplo (m.c.m.). Para multiplicar: <code>(a/b)·(c/d) = (a·c)/(b·d)</code>. Para dividir: <code>(a/b) ÷ (c/d) = (a·d)/(b·c)</code>. El resultado siempre debe darse como <strong>fracción irreducible</strong>.",
            "<strong>Orden estricto en operaciones combinadas:</strong> 1.º Corchetes y paréntesis (de dentro hacia fuera); 2.º Potencias y raíces; 3.º Multiplicaciones y divisiones (de izquierda a derecha); 4.º Sumas y restas (de izquierda a derecha)."
          ]
        },
        {
          heading: "1.3. Potencias, notación científica, radicales y errores",
          table: {
            headers: ["Propiedad / Concepto", "Expresión matemática", "Ejemplo aplicado"],
            rows: [
              ["Producto y cociente misma base", "<code>aᵐ · aⁿ = aᵐ⁺ⁿ</code> | <code>aᵐ / aⁿ = aᵐ⁻ⁿ</code>", "<code>2⁵ · 2⁻² = 2³ = 8</code>"],
              ["Potencia de potencia y exponente negativo", "<code>(aᵐ)ⁿ = aᵐ·ⁿ</code> | <code>a⁻ⁿ = 1 / aⁿ</code>", "<code>(3/4)⁻² = (4/3)² = 16/9</code>"],
              ["Notación científica", "<code>a × 10ⁿ</code> con <code>1 ≤ |a| < 10</code>, <code>n ∈ ℤ</code>", "<code>0,00045 = 4,5 × 10⁻⁴</code>"],
              ["Radicales y potencia fraccionaria", "<code>ⁿ√(aᵐ) = aᵐ/ⁿ</code> | <code>ⁿ√a · ⁿ√b = ⁿ√(a·b)</code>", "<code>√18 + √8 = 3√2 + 2√2 = 5√2</code>"],
              ["Error absoluto y relativo", "<code>Eₐ = |V_real − V_aprox|</code> | <code>Eᵣ = Eₐ / |V_real|</code>", "Aproximar <code>1/3 ≈ 0,33</code>: <code>Eₐ = 0,0033…</code>"]
            ]
          }
        },
        {
          heading: "1.4. Sucesiones y progresiones",
          paragraphs: [
            "Una <strong>progresión aritmética</strong> es una sucesión donde cada término se obtiene sumando al anterior una constante llamada diferencia (<code>d</code>): término general <code>aₙ = a₁ + (n − 1)·d</code> y suma de los <em>n</em> primeros términos <code>Sₙ = [(a₁ + aₙ)·n] / 2</code>.",
            "En una <strong>progresión geométrica</strong> cada término se obtiene multiplicando por una razón constante (<code>r</code>): <code>aₙ = a₁ · rⁿ⁻¹</code>, suma finita <code>Sₙ = a₁ · (rⁿ − 1) / (r − 1)</code> y suma de infinitos términos (si <code>|r| < 1</code>) <code>S∞ = a₁ / (1 − r)</code>."
          ]
        }
      ],
      alerts: [
        "En operaciones combinadas, simplifica siempre cada fracción intermedia antes de multiplicar o sumar para evitar números enormes.",
        "En notación científica la mantisa a debe cumplir estrictamente 1 ≤ |a| < 10."
      ]
    },
    {
      id: "3eso-mat-n2",
      title: "2. Sentido Algebraico: Polinomios, Ecuaciones, Sistemas y Funciones",
      icon: "📐",
      summary: "Polinomios, regla de Ruffini, Teorema del Resto, factorización, identidades notables, ecuaciones de 1.º y 2.º grado, sistemas lineales y estudio completo de funciones lineales y cuadráticas.",
      sections: [
        {
          heading: "2.1. Polinomios, regla de Ruffini y factorización",
          paragraphs: [
            "Para dividir un polinomio <code>P(x)</code> entre un binomio de la forma <code>(x − a)</code> se aplica la <strong>regla de Ruffini</strong>. Según el <strong>Teorema del Resto</strong>, el resto de dicha división es igual a <code>P(a)</code>. Si <code>P(a) = 0</code>, decimos que <em>a</em> es una <strong>raíz</strong> del polinomio y <code>(x − a)</code> es un factor.",
            "<strong>Pasos para factorizar un polinomio:</strong> 1.º Extraer factor común; 2.º Aplicar identidades notables; 3.º Buscar raíces enteras entre los divisores del término independiente mediante Ruffini."
          ],
          callout: "<strong>Identidades notables:</strong><br>• Cuadrado de una suma: <code>(a + b)² = a² + 2ab + b²</code><br>• Cuadrado de una diferencia: <code>(a − b)² = a² − 2ab + b²</code><br>• Suma por diferencia: <code>(a + b)(a − b) = a² − b²</code>"
        },
        {
          heading: "2.2. Ecuaciones de 1.º y 2.º grado y sistemas lineales",
          bullets: [
            "<strong>Ecuaciones de 1.º grado con denominadores:</strong> Se multiplica toda la ecuación por el m.c.m. de los denominadores, cuidando los signos menos delante de una fracción (cambian todos los signos del numerador).",
            "<strong>Ecuaciones de 2.º grado completas (ax² + bx + c = 0):</strong> <code>x = [−b ± √(b² − 4ac)] / (2a)</code>. El discriminante <code>Δ = b² − 4ac</code> indica el número de soluciones reales: si <code>Δ > 0</code> hay 2 soluciones distintas; si <code>Δ = 0</code> hay 1 solución doble; si <code>Δ < 0</code> no tiene solución real.",
            "<strong>Incompletas:</strong> Si <code>b = 0 → ax² + c = 0 → x = ±√(−c/a)</code>. Si <code>c = 0 → x(ax + b) = 0 → x₁ = 0, x₂ = −b/a</code>.",
            "<strong>Sistemas de dos ecuaciones con dos incógnitas:</strong> Métodos de <em>sustitución</em> (despejar una incógnita y sustituirla en la otra), <em>igualación</em> (despejar la misma incógnita en ambas e igualar) y <em>reducción</em> (multiplicar las ecuaciones para que una incógnita tenga coeficientes opuestos y sumar)."
          ]
        },
        {
          heading: "2.3. Estudio completo de funciones",
          paragraphs: [
            "Una <strong>función</strong> <code>y = f(x)</code> asocia a cada valor de la variable independiente <em>x</em> un único valor de la variable dependiente <em>y</em>."
          ],
          bullets: [
            "<strong>Dominio y Recorrido:</strong> <code>Dom(f)</code> es el conjunto de valores de <em>x</em> para los que existe imagen; <code>Rec(f)</code> o <code>Im(f)</code> es el conjunto de valores que toma <em>y</em>.",
            "<strong>Puntos de corte con los ejes:</strong> Con el eje X (<code>y = 0</code>, resolver <code>f(x) = 0</code>); con el eje Y (<code>x = 0</code>, calcular <code>f(0)</code>, como máximo un punto).",
            "<strong>Continuidad, monotonía y extremos:</strong> Continua si se dibuja sin levantar el lápiz (discontinuidad evitable, de salto finito o infinito). Creciente si al aumentar <em>x</em> aumenta <em>y</em>; decreciente si disminuye <em>y</em>. Cambios de crecimiento a decrecimiento generan <strong>máximos relativos</strong>, y viceversa, <strong>mínimos relativos</strong>.",
            "<strong>Simetría:</strong> Par (simétrica respecto al eje Y) si <code>f(−x) = f(x)</code>; impar (simétrica respecto al origen) si <code>f(−x) = −f(x)</code>.",
            "<strong>Función lineal/afín (y = mx + n):</strong> Recta con pendiente <code>m = (y₂ − y₁)/(x₂ − x₁)</code> (<code>m > 0</code> crece, <code>m < 0</code> decrece, <code>m = 0</code> constante) y ordenada en el origen <code>n</code> (corte <code>(0, n)</code>). Dos rectas son paralelas si <code>m₁ = m₂</code>.",
            "<strong>Función cuadrática (y = ax² + bx + c):</strong> Parábola. Si <code>a > 0</code> es convexa (ramas arriba, vértice mínimo); si <code>a < 0</code> es cóncava (ramas abajo, vértice máximo). Vértice en <code>xᵥ = −b/(2a)</code>, <code>yᵥ = f(xᵥ)</code>. Eje de simetría: <code>x = −b/(2a)</code>."
          ]
        }
      ],
      alerts: [
        "En ecuaciones con denominadores, un signo «−» delante de una fracción afecta a TODOS los términos de su numerador.",
        "Para factorizar un polinomio con coeficiente líder a ≠ 1, recuerda incluir siempre ese coeficiente delante de los factores."
      ]
    },
    {
      id: "3eso-mat-n3",
      title: "3. Sentido Espacial y de la Medida: Geometría Plana y del Espacio",
      icon: "🧊",
      summary: "Teorema de Pitágoras, Teorema de Tales, escalas de áreas (k²) y volúmenes (k³), y formulario completo de áreas y volúmenes de figuras planas y cuerpos geométricos.",
      sections: [
        {
          heading: "3.1. Pitágoras, Tales y Semejanza",
          paragraphs: [
            "<strong>Teorema de Pitágoras:</strong> En todo triángulo rectángulo, <code>a² = b² + c²</code> (siendo <em>a</em> la hipotenusa).",
            "<strong>Teorema de Tales:</strong> Si rectas paralelas cortan a dos secantes, los segmentos correspondientes son proporcionales (<code>AB/A'B' = BC/B'C' = AC/A'C'</code>). Si la razón de semejanza lineal es <code>k</code>, la razón de áreas es <code>k²</code> y la de volúmenes <code>k³</code>."
          ]
        },
        {
          heading: "3.2. Formulario completo de Áreas y Volúmenes",
          table: {
            headers: ["Figura / Cuerpo", "Área / Superficie", "Volumen"],
            rows: [
              ["Triángulo / Trapecio / Polígono reg.", "<code>(b·h)/2</code> | <code>[(B + b)·h]/2</code> | <code>(P·ap)/2</code>", "— (Figuras planas)"],
              ["Círculo y sector circular (ángulo α)", "<code>A = πr²</code> | <code>A_sector = (πr²·α)/360°</code>", "Longitud circunf.: <code>L = 2πr</code>"],
              ["Prisma y Cilindro", "<code>A_T = A_L + 2·A_base</code> (Cil.: <code>2πrh + 2πr²</code>)", "<code>V = A_base · h</code> (Cil.: <code>πr²h</code>)"],
              ["Pirámide y Cono (generatriz g)", "<code>A_T = A_L + A_base</code> (Cono: <code>πrg + πr²</code>)", "<code>V = (A_base · h)/3</code> (Cono: <code>πr²h/3</code>)"],
              ["Esfera (radio r)", "<code>A = 4πr²</code>", "<code>V = (4/3)πr³</code>"]
            ]
          }
        }
      ],
      alerts: [
        "En el cono, recuerda calcular primero la generatriz por Pitágoras: g = √(r² + h²).",
        "No confundas diámetro con radio: si te dan el diámetro d, divide entre 2 antes de aplicar πr² o (4/3)πr³."
      ]
    },
    {
      id: "3eso-mat-n4",
      title: "4. Sentido Estocástico: Estadística y Probabilidad",
      icon: "📊",
      summary: "Tablas de frecuencias, medidas de centralización (media, mediana, moda), dispersión (rango, varianza, desviación típica, CV), Regla de Laplace y experimentos compuestos.",
      sections: [
        {
          heading: "4.1. Estadística Descriptiva",
          paragraphs: [
            "En una tabla de frecuencias (<code>xᵢ</code>: dato o marca de clase; <code>fᵢ</code>: frecuencia absoluta; <code>hᵢ = fᵢ/N</code>: relativa; <code>Fᵢ</code>: acumulada):",
            "• <strong>Media:</strong> <code>x̄ = (∑ xᵢ·fᵢ) / N</code> · <strong>Mediana (Me):</strong> valor central ordenado (primer dato con <code>Fᵢ ≥ N/2</code>) · <strong>Moda (Mo):</strong> valor con mayor <code>fᵢ</code>.",
            "• <strong>Medidas de dispersión:</strong> Rango <code>R = x_máx − x_mín</code>, Varianza <code>σ² = (∑ xᵢ²·fᵢ)/N − x̄²</code>, Desviación típica <code>σ = √(σ²)</code> y <strong>Coeficiente de variación</strong> <code>CV = σ / |x̄|</code> (permite comparar la dispersión de dos distribuciones distintas)."
          ]
        },
        {
          heading: "4.2. Probabilidad",
          paragraphs: [
            "La <strong>Regla de Laplace</strong> establece <code>P(A) = casos favorables / casos posibles</code>.",
            "<strong>Propiedades:</strong> <code>P(Ā) = 1 − P(A)</code> y <code>P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</code>. En experimentos compuestos se aplican diagramas de árbol multiplicando probabilidades a lo largo de cada rama."
          ]
        }
      ],
      alerts: [
        "Para comparar qué grupo está más disperso cuando tienen medias distintas, usa SIEMPRE el Coeficiente de Variación (CV = σ / |x̄|), nunca la desviación típica aislada."
      ]
    }
  ],

  examBlocks: [
    {
      id: "3eso-mat-b1",
      title: "Bloque 1. Fracciones, Fracción Generatriz y Operaciones Combinadas",
      instructions: "Calcula la fracción generatriz irreducible y resuelve respetando estrictamente la jerarquía de operaciones:",
      items: [
        { q: "Halla la fracción generatriz irreducible de: a) 0,625 | b) 2,444… | c) 1,1818… | d) 0,23666…", sol: "a) 5/8 | b) 22/9 | c) 13/11 | d) 71/300", exp: "a) 625/1000 = 5/8; b) (24−2)/9 = 22/9; c) (118−1)/99 = 117/99 = 13/11; d) (236−23)/900 = 213/900 = 71/300." },
        { q: "(3/4 − 5/6) · (2/5 + 1/3) − 7/15 =", sol: "-19/36", check: "-19/36", exp: "(9−10)/12 · (6+5)/15 − 7/15 = (−1/12)·(11/15) − 7/15 = −11/180 − 84/180 = −95/180 = −19/36." },
        { q: "2 − [3/5 − (1/2 − 3/4) · 4/3] ÷ 5/6 =", sol: "22/25", check: "22/25", exp: "1/2 − 3/4 = −1/4; (−1/4)·(4/3) = −1/3; 3/5 − (−1/3) = 14/15; (14/15) ÷ (5/6) = 84/75 = 28/25; 2 − 28/25 = 22/25." },
        { q: "(1/2)² − (3/4 − 1) · (2/3)⁻¹ + √(9/16) =", sol: "11/8", check: "11/8", exp: "1/4 − (−1/4)·(3/2) + 3/4 = 1/4 + 3/8 + 3/4 = 1 + 3/8 = 11/8." },
        { q: "[2/3 + 1/6 · (4/5 − 2)] ÷ (1 − 3/4)² =", sol: "112/15", check: "112/15", exp: "4/5 − 2 = −6/5; 1/6·(−6/5) = −1/5; 2/3 − 1/5 = 7/15; (1−3/4)² = 1/16; (7/15) ÷ (1/16) = 112/15." },
        { q: "(0,333… + 1/2) · (1,5 − 2/3) ÷ 0,25 =", sol: "25/9", check: "25/9", exp: "(1/3 + 1/2)·(3/2 − 2/3) ÷ (1/4) = (5/6)·(5/6)·4 = (25/36)·4 = 25/9." },
        { q: "5/4 − {1/2 − [3/8 − (1/4 + 1/2) · 2/3]} =", sol: "5/8", check: "5/8", exp: "(1/4+1/2)·2/3 = (3/4)·(2/3) = 1/2; 3/8 − 1/2 = −1/8; 1/2 − (−1/8) = 5/8; 5/4 − 5/8 = 5/8." },
        { q: "[(−2/3)³ ÷ (4/9)²] + (1 − 5/3) · 3/4 =", sol: "-2", check: "-2", exp: "(−8/27) ÷ (16/81) = −3/2; (−2/3)·(3/4) = −1/2; −3/2 − 1/2 = −4/2 = −2." },
        { q: "De un depósito de agua se sacan primero los 2/5 de su capacidad y después 1/3 de lo que quedaba. Si aún quedan 400 litros, ¿cuál es la capacidad total?", sol: "1000 litros", check: "1000", exp: "Tras sacar 2/5 quedan 3/5. Se saca 1/3 de 3/5 = 1/5, luego quedan 2/5 del total = 400 L → Total = 400 · 5 / 2 = 1000 L." },
        { q: "Un comerciante rebaja un artículo un 20 % y posteriormente aplica un 10 % adicional sobre el precio rebajado. Si paga finalmente 144 €, ¿cuál era el precio inicial?", sol: "200 €", check: "200", exp: "Índice compuesto: 0,80 · 0,90 = 0,72. Entonces 0,72·P = 144 → P = 144 / 0,72 = 200 €." }
      ]
    },
    {
      id: "3eso-mat-b2",
      title: "Bloque 2. Potencias, Notación Científica y Radicales",
      instructions: "Simplifica aplicando las propiedades de las potencias y radicales, y opera en notación científica:",
      items: [
        { q: "Simplifica: (2⁻³ · 4² · 8⁻¹) / (16⁻² · 2⁵) =", sol: "2¹ = 2", check: "2", exp: "Numerador: 2⁻³·2⁴·2⁻³ = 2⁻². Denominador: 2⁻⁸·2⁵ = 2⁻³. Cociente: 2⁻² / 2⁻³ = 2¹ = 2." },
        { q: "Simplifica: (3⁴ · 9⁻² · 27) / (3⁻³ · 81) =", sol: "3² = 9", check: "9", exp: "Numerador: 3⁴·3⁻⁴·3³ = 3³. Denominador: 3⁻³·3⁴ = 3¹. Cociente: 3³ / 3¹ = 3² = 9." },
        { q: "Opera y expresa como potencia única: [(−2/5)³ · (−2/5)⁻⁴]⁻² ÷ (5/2)² =", sol: "(2/5)⁴", check: "(2/5)^4", exp: "[(−2/5)⁻¹]⁻² = (−2/5)² = (2/5)². Dividir entre (5/2)² equivale a multiplicar por (2/5)² → (2/5)⁴." },
        { q: "Calcula en notación científica: (4,5 × 10⁷) · (6 × 10⁻⁴) =", sol: "2,7 × 10⁴", check: "2,7*10^4", exp: "4,5 · 6 = 27; 27 × 10³ = 2,7 × 10⁴." },
        { q: "Calcula en notación científica: (3,2 × 10⁻⁵) ÷ (8 × 10⁻⁹) =", sol: "4 × 10³", check: "4*10^3", exp: "3,2 / 8 = 0,4; 10⁻⁵ / 10⁻⁹ = 10⁴ → 0,4 × 10⁴ = 4 × 10³." },
        { q: "Calcula en notación científica: 5,4 × 10⁶ + 7,2 × 10⁵ − 3 × 10⁴ =", sol: "6,09 × 10⁶", check: "6,09*10^6", exp: "Pasamos todo a 10⁶: (5,4 + 0,72 − 0,03) × 10⁶ = 6,09 × 10⁶." },
        { q: "Extrae factores del radical: a) √72 | b) √180 | c) ³√54 | d) √(32·x⁵·y⁴)", sol: "a) 6√2 | b) 6√5 | c) 3·³√2 | d) 4x²y²√(2x)", exp: "72=36·2 → 6√2; 180=36·5 → 6√5; 54=27·2 → 3·³√2; 32x⁵y⁴ = 16x⁴y⁴·2x → 4x²y²√(2x)." },
        { q: "Opera y simplifica: 3√12 − 2√27 + 5√48 − √75 =", sol: "15√3", check: "15√3", exp: "3(2√3) − 2(3√3) + 5(4√3) − 5√3 = (6 − 6 + 20 − 5)√3 = 15√3." },
        { q: "Opera y simplifica: 2√20 + 4√45 − 3√80 + √125 =", sol: "9√5", check: "9√5", exp: "2(2√5) + 4(3√5) − 3(4√5) + 5√5 = (4 + 12 − 12 + 5)√5 = 9√5." },
        { q: "Halla el error absoluto y el error relativo cometidos al aproximar 7/6 a las centésimas.", sol: "V_aprox = 1,17; Eₐ = 1/300 ≈ 0,0033; Eᵣ = 1/350 ≈ 0,00286 (0,29 %)", exp: "7/6 = 1,1666… ≈ 1,17. Eₐ = |7/6 − 117/100| = 1/300 ≈ 0,00333. Eᵣ = (1/300)/(7/6) = 1/350 ≈ 0,00286." }
      ]
    },
    {
      id: "3eso-mat-b3",
      title: "Bloque 3. Progresiones Aritméticas y Geométricas",
      instructions: "Aplica las fórmulas de término general y suma de progresiones:",
      items: [
        { q: "Halla el término general y el término a₂₅ de la progresión aritmética: 4, 9, 14, 19…", sol: "aₙ = 5n − 1; a₂₅ = 124", check: "124", exp: "d = 5, a₁ = 4 → aₙ = 4 + (n−1)·5 = 5n − 1 → a₂₅ = 5·25 − 1 = 124." },
        { q: "En una progresión aritmética se sabe que a₄ = 17 y a₁₀ = 41. Calcula la diferencia d y el primer término a₁.", sol: "d = 4; a₁ = 5", exp: "a₁₀ − a₄ = 6d → 41 − 17 = 24 → d = 4. Como a₄ = a₁ + 3d → 17 = a₁ + 12 → a₁ = 5." },
        { q: "Calcula la suma de los 30 primeros múltiplos positivos de 6.", sol: "2790", check: "2790", exp: "a₁ = 6, a₃₀ = 180 → S₃₀ = [(6 + 180)·30] / 2 = 186 · 15 = 2790." },
        { q: "En un anfiteatro la primera fila tiene 20 butacas y cada fila siguiente aumenta en 3 butacas. Si hay 18 filas, ¿cuántas butacas tiene la última fila y cuál es el aforo total?", sol: "a₁₈ = 71 butacas; Aforo total = 819 butacas", exp: "a₁₈ = 20 + 17·3 = 71. S₁₈ = [(20 + 71)·18] / 2 = 91 · 9 = 819." },
        { q: "Halla el término general y a₈ de la progresión geométrica: 3, 6, 12, 24…", sol: "aₙ = 3·2ⁿ⁻¹; a₈ = 384", check: "384", exp: "r = 2, a₁ = 3 → a₈ = 3 · 2⁷ = 3 · 128 = 384." },
        { q: "En una progresión geométrica a₂ = 12 y a₅ = 324. Halla la razón r y a₁.", sol: "r = 3; a₁ = 4", exp: "a₅ / a₂ = r³ → 324 / 12 = 27 → r = 3. Entonces a₁ = a₂ / r = 12 / 3 = 4." },
        { q: "Calcula la suma de los 7 primeros términos de la progresión geométrica 5, 15, 45…", sol: "5465", check: "5465", exp: "a₁ = 5, r = 3 → S₇ = 5·(3⁷ − 1)/(3 − 1) = 5·2186/2 = 5465." },
        { q: "Calcula la suma de todos los términos de la progresión geométrica infinita: 16, 8, 4, 2…", sol: "32", check: "32", exp: "a₁ = 16, r = 1/2 (|r| < 1) → S∞ = 16 / (1 − 1/2) = 32." },
        { q: "Una bacteria se biparticiona cada 20 minutos. Si inicialmente hay 10 bacterias, ¿cuántas habrá al cabo de 3 horas?", sol: "5120 bacterias", check: "5120", exp: "En 3 horas (180 min) hay 180/20 = 9 biparticiones: N = 10 · 2⁹ = 10 · 512 = 5120 bacterias." },
        { q: "Interpola tres medios aritméticos entre los números 7 y 27.", sol: "12, 17 y 22", exp: "Son 5 términos en total (a₁ = 7, a₅ = 27): d = (27 − 7)/4 = 5 → 7, 12, 17, 22, 27." }
      ]
    },
    {
      id: "3eso-mat-b4",
      title: "Bloque 4. Polinomios, Ruffini y Factorización",
      instructions: "Dados P(x) = 2x³ − 5x² + 3x − 1 y Q(x) = x² − 3x + 2, resuelve y factoriza:",
      items: [
        { q: "Calcula 2·P(x) − 3x·Q(x).", sol: "x³ − x² − 2", exp: "2P(x) = 4x³ − 10x² + 6x − 2; 3xQ(x) = 3x³ − 9x² + 6x. Restando: (4−3)x³ + (−10+9)x² + (6−6)x − 2 = x³ − x² − 2." },
        { q: "Desarrolla las identidades notables: a) (3x + 2)² | b) (2x² − 5)² | c) (4x + 3y)(4x − 3y)", sol: "a) 9x² + 12x + 4 | b) 4x⁴ − 20x² + 25 | c) 16x² − 9y²", exp: "Aplicando (a+b)², (a−b)² y (a+b)(a−b) = a² − b²." },
        { q: "Realiza la división de polinomios: (4x⁴ − 2x³ + 5x² − x + 3) ÷ (x² − x + 1).", sol: "Cociente: 4x² + 2x + 3; Resto: 0", exp: "División euclídea exacta: (x² − x + 1)(4x² + 2x + 3) = 4x⁴ − 2x³ + 5x² − x + 3." },
        { q: "Aplica la regla de Ruffini para dividir (3x⁴ − 5x² + 2x − 8) ÷ (x + 2) e indica cociente y resto.", sol: "Cociente: 3x³ − 6x² + 7x − 12; Resto: 16", exp: "Con raíz −2 y coeficientes [3, 0, −5, 2, −8] → [3, −6, 7, −12 | 16]." },
        { q: "Calcula el valor de k para que el polinomio P(x) = x³ − 4x² + kx + 6 sea divisible entre (x − 3).", sol: "k = 1", check: "1", exp: "Por el Teorema del Resto, P(3) = 0 → 27 − 36 + 3k + 6 = 0 → 3k − 3 = 0 → k = 1." },
        { q: "Factoriza completamente: A(x) = 3x³ − 12x", sol: "3x(x − 2)(x + 2)", exp: "Factor común 3x: 3x(x² − 4) = 3x(x − 2)(x + 2)." },
        { q: "Factoriza completamente: B(x) = x³ − 2x² − 5x + 6", sol: "(x − 1)(x + 2)(x − 3)", exp: "Ruffini con x = 1 → x² − x − 6 = (x + 2)(x − 3)." },
        { q: "Factoriza completamente: C(x) = x⁴ − 5x² + 4", sol: "(x − 1)(x + 1)(x − 2)(x + 2)", exp: "Bicuadrada: (x² − 1)(x² − 4) = (x − 1)(x + 1)(x − 2)(x + 2)." },
        { q: "Factoriza completamente: D(x) = 2x³ + 6x² − 8x − 24", sol: "2(x + 3)(x − 2)(x + 2)", exp: "Factor común 2: 2(x³ + 3x² − 4x − 12) = 2[x²(x+3) − 4(x+3)] = 2(x+3)(x−2)(x+2)." },
        { q: "Simplifica la fracción algebraica: (x² − 9) / (x² − 6x + 9)", sol: "(x + 3) / (x − 3)", exp: "Numerador: (x−3)(x+3). Denominador: (x−3)². Simplificando (x−3) queda (x+3)/(x−3)." }
      ]
    },
    {
      id: "3eso-mat-b5",
      title: "Bloque 5. Ecuaciones de 1.º y 2.º Grado y Sistemas Lineales",
      instructions: "Resuelve las ecuaciones, sistemas y el problema planteado:",
      items: [
        { q: "Resuelve: (2x − 1)/3 − (x + 4)/6 = (3x − 5)/2 − 1", sol: "x = 5/2", check: "5/2", exp: "m.c.m. = 6: 2(2x−1) − (x+4) = 3(3x−5) − 6 → 3x − 6 = 9x − 21 → 6x = 15 → x = 5/2." },
        { q: "Resuelve: 3·(x − 2)/4 − (2x − 5)/3 = x − (x + 1)/6", sol: "x = 4/9", check: "4/9", exp: "m.c.m. = 12: 9(x−2) − 4(2x−5) = 12x − 2(x+1) → x + 2 = 10x − 2 → 9x = 4 → x = 4/9." },
        { q: "Resuelve: 2x² − 7x + 3 = 0", sol: "x₁ = 3, x₂ = 1/2", exp: "x = [7 ± √(49 − 24)]/4 = (7 ± 5)/4 → x₁ = 3 y x₂ = 1/2." },
        { q: "Resuelve: (x + 2)² − (x − 1)(x + 1) = 3x² − 5", sol: "x = (2 ± √34) / 3", exp: "x² + 4x + 4 − (x² − 1) = 3x² − 5 → 4x + 5 = 3x² − 5 → 3x² − 4x − 10 = 0 → x = (4 ± √136)/6 = (2 ± √34)/3." },
        { q: "Resuelve las incompletas: a) 3x² − 75 = 0 | b) 5x² + 20x = 0", sol: "a) x = ±5 | b) x = 0 y x = −4", exp: "a) x² = 25 → x = ±5. b) 5x(x + 4) = 0 → x = 0, x = −4." },
        { q: "Halla los valores de m para que x² + mx + 9 = 0 tenga una única solución real doble.", sol: "m = 6 y m = −6", check: "±6", exp: "Discriminante Δ = 0: m² − 36 = 0 → m = ±6." },
        { q: "Resuelve por sustitución: { 3x − y = 7 ; 2x + 5y = 16 }", sol: "x = 3, y = 2", exp: "y = 3x − 7 → 2x + 5(3x − 7) = 16 → 17x = 51 → x = 3, y = 2." },
        { q: "Resuelve por igualación: { 2x + 3y = 12 ; 4x − y = 10 }", sol: "x = 3, y = 2", exp: "De la 2.ª: y = 4x − 10; de la 1.ª: y = (12 − 2x)/3 → 12x − 30 = 12 − 2x → 14x = 42 → x = 3, y = 2." },
        { q: "Resuelve por reducción: { 5x − 2y = 19 ; 3x + 4y = 1 }", sol: "x = 3, y = −2", exp: "Multiplicando la 1.ª por 2: 10x − 4y = 38; sumando con 3x + 4y = 1 → 13x = 39 → x = 3, y = −2." },
        { q: "Problema: En un garaje hay 45 vehículos entre coches y motos. Si se cuentan 140 ruedas en total, ¿cuántos coches y cuántas motos hay?", sol: "25 coches y 20 motos", exp: "x + y = 45; 4x + 2y = 140 → 2x + y = 70 → restando: x = 25 coches, y = 20 motos." }
      ]
    },
    {
      id: "3eso-mat-b6",
      title: "Bloque 6. Funciones Lineales y Cuadráticas",
      instructions: "Analiza rectas, parábolas, simetrías y problemas aplicados:",
      items: [
        { q: "Halla la ecuación de la recta que pasa por los puntos A(−1, 3) y B(3, 11).", sol: "y = 2x + 5", check: "y=2x+5", exp: "m = (11 − 3)/(3 − (−1)) = 8/4 = 2. Con A(−1, 3): 3 = 2(−1) + n → n = 5." },
        { q: "Escribe la ecuación de la recta paralela a y = −3x + 4 que pasa por el punto P(2, −1).", sol: "y = −3x + 5", check: "y=-3x+5", exp: "Misma pendiente m = −3: −1 = −3(2) + n → n = 5." },
        { q: "Halla los puntos de corte con los ejes de coordenadas de la recta 4x − 2y + 8 = 0.", sol: "Eje X: (−2, 0) | Eje Y: (0, 4)", exp: "Si y = 0 → 4x = −8 → x = −2. Si x = 0 → −2y = −8 → y = 4." },
        { q: "Calcula el vértice, el eje de simetría y los cortes con los ejes de la parábola y = x² − 6x + 5.", sol: "V(3, −4); eje x = 3; corte Y: (0, 5); cortes X: (1, 0) y (5, 0)", exp: "xᵥ = 6/2 = 3, yᵥ = 9 − 18 + 5 = −4. Raíces de x² − 6x + 5 = 0: x = 1 y x = 5." },
        { q: "Estudia y representa y = −x² + 4x − 3 indicando dominio, recorrido, crecimiento y extremo.", sol: "Dom = ℝ; Rec = (−∞, 1]; Máximo en V(2, 1); Crece (−∞, 2), Decrece (2, +∞)", exp: "a = −1 < 0 (cóncava). Vértice en xᵥ = −4/(−2) = 2, yᵥ = 1. Cortes X: (1, 0) y (3, 0)." },
        { q: "Determina la ecuación de una parábola cuyo vértice es V(2, −4) y pasa por el punto (0, 0).", sol: "y = x² − 4x", check: "y=x^2-4x", exp: "y = a(x − 2)² − 4. En (0, 0): 0 = 4a − 4 → a = 1 → y = (x − 2)² − 4 = x² − 4x." },
        { q: "Estudia la simetría (par o impar) de: a) f(x) = x⁴ − 3x² + 1 | b) g(x) = x³ − 5x", sol: "a) Par | b) Impar", exp: "a) f(−x) = f(x) (todos exponentes pares). b) g(−x) = −g(x) (todos exponentes impares)." },
        { q: "Halla el punto de intersección de las funciones f(x) = x² − 2x y g(x) = x + 4.", sol: "(4, 8) y (−1, 3)", exp: "x² − 2x = x + 4 → x² − 3x − 4 = 0 → x = 4 (y = 8) y x = −1 (y = 3)." },
        { q: "Una compañía telefónica cobra 12 € fijos al mes más 0,08 € por minuto consumido. Escribe la función coste C(x) y calcula cuánto pagará un cliente que habla 150 minutos.", sol: "C(x) = 12 + 0,08x; C(150) = 24 €", check: "24", exp: "C(150) = 12 + 0,08 · 150 = 12 + 12 = 24 €." },
        { q: "El beneficio de una empresa viene dado por B(x) = −2x² + 40x − 150 (en miles de euros), donde x son los artículos fabricados (en cientos). ¿Cuántos artículos maximizan el beneficio y cuál es ese beneficio máximo?", sol: "1000 artículos (x = 10 cientos); Beneficio máximo = 50 000 € (50 miles)", exp: "xᵥ = −40/(2·(−2)) = 10 cientos = 1000 artículos. B(10) = −200 + 400 − 150 = 50 miles de euros." }
      ]
    },
    {
      id: "3eso-mat-b7",
      title: "Bloque 7. Geometría, Estadística y Probabilidad",
      instructions: "Resuelve los problemas de cuerpos geométricos, estadística y probabilidad:",
      items: [
        { q: "Calcula el área y el perímetro de un rombo cuyas diagonales miden 16 cm y 12 cm.", sol: "Área = 96 cm²; Perímetro = 40 cm", exp: "A = (16·12)/2 = 96 cm². Lado por Pitágoras con semidiagonales 8 y 6: l = √(64+36) = 10 cm → P = 40 cm." },
        { q: "Dos triángulos son semejantes con razón de semejanza k = 2,5. Si el menor tiene un área de 24 cm² y un volumen asociado de 40 cm³, halla el área y el volumen del mayor.", sol: "Área = 150 cm²; Volumen = 625 cm³", exp: "A' = 24 · 2,5² = 24 · 6,25 = 150 cm². V' = 40 · 2,5³ = 40 · 15,625 = 625 cm³." },
        { q: "Calcula el área total y el volumen de un cilindro de radio 5 cm y altura 12 cm.", sol: "A_T = 170π ≈ 534,07 cm²; V = 300π ≈ 942,48 cm³", exp: "A_T = 2π(5)(12) + 2π(25) = 170π cm². V = π(25)(12) = 300π cm³." },
        { q: "Calcula el área total y el volumen de un cono de radio 6 cm y altura 8 cm.", sol: "A_T = 96π ≈ 301,59 cm²; V = 96π ≈ 301,59 cm³", exp: "Generatriz g = √(6²+8²) = 10 cm. A_T = π·6·10 + π·36 = 96π cm². V = (π·36·8)/3 = 96π cm³." },
        { q: "Calcula el área y el volumen de una esfera cuyo diámetro mide 18 cm.", sol: "A = 324π ≈ 1017,88 cm²; V = 972π ≈ 3053,63 cm³", exp: "Radio r = 9 cm. A = 4π·81 = 324π cm². V = (4/3)π·729 = 972π cm³." },
        { q: "En una clase, el número de libros leídos en un trimestre es: 0, 1, 2, 1, 3, 2, 4, 2, 1, 0, 2, 3, 1, 2, 4. Construye la tabla de frecuencias y calcula media, mediana y moda.", sol: "Media = 1,87; Mediana = 2; Moda = 2", exp: "N = 15. Frecuencias: 0(2), 1(4), 2(5), 3(2), 4(2). Suma = 28 → x̄ = 28/15 ≈ 1,87. Posición 8.ª → Me = 2. Mo = 2." },
        { q: "Calcula la varianza, la desviación típica y el coeficiente de variación de los datos: 4, 6, 8, 8, 10, 12.", sol: "x̄ = 8; σ² = 6,67 (20/3); σ ≈ 2,58; CV ≈ 0,323 (32,3 %)", exp: "∑xᵢ²/6 − 8² = 424/6 − 64 = 20/3 ≈ 6,67; σ = √(20/3) ≈ 2,58; CV = 2,58/8 ≈ 0,323." },
        { q: "En un grupo A la media es 6 y la desviación típica 1,5; en el grupo B la media es 70 y la desviación típica 14. ¿Qué grupo tiene los datos más dispersos?", sol: "El grupo A (CV_A = 0,25 > CV_B = 0,20)", exp: "CV_A = 1,5/6 = 0,25 (25 %); CV_B = 14/70 = 0,20 (20 %). El grupo A es más disperso." },
        { q: "Se extrae una carta de una baraja española de 40 cartas. Calcula la probabilidad de obtener: a) un oro; b) una figura (sota, caballo o rey); c) un oro o una figura.", sol: "a) 1/4 (0,25) | b) 3/10 (0,30) | c) 19/40 (0,475)", exp: "P(O) = 10/40; P(F) = 12/40; P(O∩F) = 3/40 → P(O∪F) = (10+12−3)/40 = 19/40." },
        { q: "En una urna hay 5 bolas rojas y 3 verdes. Se extraen dos bolas sin devolución. Halla la probabilidad de que: a) ambas sean rojas; b) sean de distinto color.", sol: "a) 5/14 (≈ 0,357) | b) 15/28 (≈ 0,536)", exp: "a) (5/8)·(4/7) = 20/56 = 5/14. b) P(RV)+P(VR) = (5/8)·(3/7) + (3/8)·(5/7) = 30/56 = 15/28." }
      ]
    }
  ]
};
