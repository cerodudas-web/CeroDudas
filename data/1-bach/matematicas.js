window.SUPERIOR_DATA = window.SUPERIOR_DATA || {};

window.SUPERIOR_DATA["1-bach-matematicas"] = {
  meta: {
    key: "1-bach-matematicas",
    course: "1-bach",
    courseLabel: "1.º de Bachillerato",
    subject: "matematicas",
    subjectLabel: "Matemáticas I",
    normativa: "LOMLOE · Decreto 103/2023 y Orden de 30 de mayo de 2023 (Modalidad Ciencias y Tecnología · Andalucía)",
    subtitle: "Números Complejos, Álgebra de Gauss, Trigonometría Analítica, Geometría Métrica, Límites, Continuidad y Derivadas.",
    pdfApuntes: "1 Bach/Mates/Apuntes de Matemáticas I - 1.º Bachillerato (LOMLOE Andalucía).pdf",
    pdfExamen: "1 Bach/Mates/Modelo de Examen y Batería de Actividades - Matemáticas I 1.º Bachillerato.pdf"
  },
  notes: [
    {
      id: "1bach-mat-n1",
      title: "1. Números Complejos y Álgebra Superior",
      icon: "ℂ",
      summary: "El cuerpo de los números complejos (binómica, polar y trigonométrica), Fórmula de Moivre, raíces n-ésimas, Método de Gauss y Binomio de Newton.",
      sections: [
        {
          heading: "1.1. El cuerpo de los números complejos (ℂ)",
          paragraphs: [
            "Definida la unidad imaginaria i = √(−1) (con potencias cíclicas cada 4: i⁰ = 1, i¹ = i, i² = −1, i³ = −i), un número complejo en forma binómica se expresa como z = a + bi (opuesto −z = −a − bi; conjugado z̄ = a − bi).",
            "Para dividir en forma binómica se multiplica numerador y denominador por el conjugado del denominador: (a + bi)/(c + di) = [(a + bi)(c − di)] / (c² + d²)."
          ],
          bullets: [
            "Forma polar z = r_α: módulo r = |z| = √(a² + b²) y argumento α = arctg(b/a), ajustado siempre al cuadrante de (a, b).",
            "Forma trigonométrica: z = r · (cos α + i · sen α).",
            "Producto en polar: r_α · r'_β = (r · r')_{α+β}. Cociente: r_α / r'_β = (r / r')_{α−β}.",
            "Potencia (Fórmula de Moivre): (r_α)ⁿ = (rⁿ)_{n·α}.",
            "Raíces n-ésimas: ⁿ√(r_α) = (ⁿ√r)_{(α + 360°·k)/n} para k = 0, 1, …, n − 1. Sus afijos forman un polígono regular de n lados."
          ]
        },
        {
          heading: "1.2. Método de Gauss y Binomio de Newton",
          paragraphs: [
            "El Método de Gauss transforma un sistema lineal de 3 ecuaciones con 3 incógnitas en un sistema escalonado equivalente mediante combinaciones lineales de filas.",
            "Binomio de Newton: (a + b)ⁿ = ∑ C(n, k) · aⁿ⁻ᵏ · bᵏ (para k = 0…n). El término de lugar k+1 es T_{k+1} = C(n, k) · aⁿ⁻ᵏ · bᵏ."
          ],
          bullets: [
            "Sistema Incompatible (SI): aparece una ecuación contradictoria del tipo 0 = k (con k ≠ 0). No tiene solución.",
            "Sistema Compatible Indeterminado (SCI): desaparece una ecuación (0 = 0). Tiene infinitas soluciones dependientes de parámetro (λ).",
            "Sistema Compatible Determinado (SCD): sistema triangular completo con solución única (x, y, z)."
          ]
        }
      ],
      alerts: [
        "Al pasar a forma polar, dibuja siempre el afijo (a, b) para no equivocarte de cuadrante: si a < 0, suma 180° al arctg(b/a)."
      ]
    },
    {
      id: "1bach-mat-n2",
      title: "2. Trigonometría Analítica y Geometría en el Plano",
      icon: "📐",
      summary: "Identidades de suma, diferencia, ángulo doble y mitad, teoremas del seno y del coseno, producto escalar, distancias, ángulos y circunferencia.",
      sections: [
        {
          heading: "2.1. Identidades trigonométricas y triángulos cualesquiera",
          table: {
            headers: ["Bloque", "Fórmulas fundamentales"],
            rows: [
              ["Suma y diferencia", "sen(α ± β) = sen α·cos β ± cos α·sen β | cos(α ± β) = cos α·cos β ∓ sen α·sen β"],
              ["Ángulo doble", "sen(2α) = 2·sen α·cos α | cos(2α) = cos²α − sen²α | tg(2α) = 2·tg α / (1 − tg²α)"],
              ["Ángulo mitad", "sen(α/2) = ±√[(1 − cos α)/2] | cos(α/2) = ±√[(1 + cos α)/2]"],
              ["Teorema del Seno", "a / sen A = b / sen B = c / sen C"],
              ["Teorema del Coseno", "a² = b² + c² − 2bc · cos A"]
            ]
          }
        },
        {
          heading: "2.2. Geometría Analítica Métrica",
          bullets: [
            "Producto escalar: u⃗ · v⃗ = u₁v₁ + u₂v₂ = |u⃗| · |v⃗| · cos α. Dos vectores son perpendiculares si u⃗ · v⃗ = 0.",
            "Ángulo entre dos rectas r y s: cos α = |u⃗_r · u⃗_s| / (|u⃗_r| · |u⃗_s|) (también válido con los vectores normales).",
            "Distancia de un punto P(x₀, y₀) a r: Ax + By + C = 0 → d(P, r) = |Ax₀ + By₀ + C| / √(A² + B²).",
            "Circunferencia de centro C(a, b) y radio R: (x − a)² + (y − b)² = R²."
          ]
        }
      ],
      alerts: [
        "En las fórmulas del ángulo mitad, el signo ± depende del cuadrante al que pertenezca α/2 (no α)."
      ]
    },
    {
      id: "1bach-mat-n3",
      title: "3. Análisis Matemático: Límites, Continuidad, Asíntotas y Derivadas",
      icon: "📈",
      summary: "Indeterminaciones (∞/∞, 0/0, ∞−∞, 1^∞), tipos de discontinuidad, asíntotas (AV, AH, AO), tabla completa de derivadas y aplicaciones.",
      sections: [
        {
          heading: "3.1. Cálculo de límites e indeterminaciones",
          bullets: [
            "∞ / ∞ en cociente de polinomios: grado num. > grado den. → ±∞; grados iguales → cociente de coeficientes líderes; grado num. < grado den. → 0.",
            "0 / 0: si son polinomios, factorizar por Ruffini y simplificar (x − a); si hay raíces cuadradas, multiplicar y dividir por el conjugado.",
            "∞ − ∞: operar la resta de fracciones algebraicas o multiplicar y dividir por el conjugado si hay radicales.",
            "1^∞ (Número e): si lim f(x) = 1 y lim g(x) = ∞, entonces lim [f(x)]^{g(x)} = e^{lim [f(x) − 1] · g(x)}."
          ]
        },
        {
          heading: "3.2. Continuidad y estudio de asíntotas",
          paragraphs: [
            "Una función es continua en x = a si: 1) ∃ f(a); 2) ∃ lim_{x→a} f(x) (límites laterales finitos e iguales); 3) lim_{x→a} f(x) = f(a). Tipos de discontinuidad: evitable (existe límite finito ≠ f(a) o no existe f(a)), de salto finito (límites laterales finitos distintos) y esencial o de salto infinito (algún límite lateral es ±∞)."
          ],
          bullets: [
            "Asíntota Vertical (AV): x = a si lim_{x→a±} f(x) = ±∞ (candidatos: puntos que anulan el denominador).",
            "Asíntota Horizontal (AH): y = k si lim_{x→±∞} f(x) = k (número finito).",
            "Asíntota Oblicua (AO): y = mx + n (solo si no hay AH en ese infinito), con m = lim_{x→±∞} [f(x)/x] (m ≠ 0) y n = lim_{x→±∞} [f(x) − mx]."
          ]
        },
        {
          heading: "3.3. Tabla completa de derivadas y aplicaciones",
          table: {
            headers: ["Función simple y = f(x)", "Derivada y'", "Compuesta y = g(u) (Regla de la Cadena)", "Derivada y'"],
            rows: [
              ["k (constante) | xⁿ", "0 | n·xⁿ⁻¹", "uⁿ | √u", "n·uⁿ⁻¹·u' | u' / (2√u)"],
              ["eˣ | aˣ", "eˣ | aˣ·ln a", "eᵘ | aᵘ", "eᵘ·u' | aᵘ·ln a·u'"],
              ["ln x | log_a x", "1/x | 1/(x·ln a)", "ln u | log_a u", "u'/u | u' / (u·ln a)"],
              ["sen x | cos x | tg x", "cos x | −sen x | 1/cos²x", "sen u | cos u | tg u", "cos u·u' | −sen u·u' | (1 + tg²u)·u'"],
              ["arcsen x | arccos x", "1/√(1−x²) | −1/√(1−x²)", "arctg x | arctg u", "1/(1+x²) | u' / (1+u²)"]
            ]
          },
          callout: "Aplicaciones: Recta tangente en x = a: y − f(a) = f'(a)·(x − a). Crecimiento (f' > 0), decrecimiento (f' < 0). Puntos singulares (f'(a) = 0): f''(a) < 0 máximo relativo, f''(a) > 0 mínimo relativo. Curvatura: convexa (f'' > 0), cóncava (f'' < 0), puntos de inflexión donde f'' = 0 y cambia de signo."
        }
      ],
      alerts: [
        "Si existe Asíntota Horizontal en +∞, nunca puede existir Asíntota Oblicua en +∞ (son excluyentes en el mismo infinito)."
      ]
    }
  ],
  examBlocks: [
    {
      id: "1bach-mat-b1",
      title: "Bloque 1. Números Complejos y Sistemas por Gauss",
      instructions: "Resuelve los ejercicios de números complejos, Gauss, Binomio de Newton y sistemas logarítmicos:",
      items: [
        { q: "Opera en forma binómica y simplifica: [ (3 − 2i)(4 + i) + i²⁷ ] / (2 − i) =", sol: "34/5 + (2/5)i", exp: "(3−2i)(4+i) = 14 − 5i; i²⁷ = i³ = −i → numerador: 14 − 6i. Multiplicando por (2+i)/(2+i): (28 + 14i − 12i + 6)/5 = (34 + 2i)/5." },
        { q: "Halla el valor de k para que el cociente (4 + ki) / (1 + 2i) sea: a) un número real; b) un imaginario puro.", sol: "a) k = 8 | b) k = −2", exp: "(4 + ki)(1 − 2i)/5 = [(4 + 2k) + (k − 8)i]/5. Real: k − 8 = 0 → k = 8. Imaginario puro: 4 + 2k = 0 → k = −2." },
        { q: "Pasa a forma polar y trigonométrica los complejos: a) z₁ = −1 + √3 i | b) z₂ = −2 − 2i", sol: "a) 2_{120°} = 2(cos 120° + i sen 120°) | b) (2√2)_{225°} = 2√2(cos 225° + i sen 225°)", exp: "a) r = √(1+3) = 2, II cuadrante → 120°. b) r = √8 = 2√2, III cuadrante → 225°." },
        { q: "Calcula utilizando la fórmula de Moivre en forma polar y expresa el resultado en binómica: (1 − i)⁶ =", sol: "8i", check: "8i", exp: "1 − i = (√2)_{315°} → (1 − i)⁶ = ((√2)⁶)_{6·315°} = 8_{1890°} = 8_{90°} = 8(cos 90° + i sen 90°) = 8i." },
        { q: "Calcula las cuatro raíces cuartas de z = −16 y represéntalas en el plano complejo.", sol: "2_{45°} = √2+√2i; 2_{135°} = −√2+√2i; 2_{225°} = −√2−√2i; 2_{315°} = √2−√2i", exp: "−16 = 16_{180°}. r = ⁴√16 = 2; argumentos (180° + 360°k)/4 = 45°, 135°, 225°, 315° (cuadrado inscrito en circunferencia de radio 2)." },
        { q: "Resuelve en ℂ la ecuación: z² − 4z + 13 = 0.", sol: "z₁ = 2 + 3i, z₂ = 2 − 3i", check: "2±3i", exp: "z = [4 ± √(16 − 52)]/2 = (4 ± √(−36))/2 = (4 ± 6i)/2 = 2 ± 3i." },
        { q: "Resuelve por el método de Gauss: { x + 2y − z = 4 ; 2x − y + 3z = 9 ; 3x + y − 2z = 1 }", sol: "SCD: x = 7/5, y = 14/5, z = 3", exp: "F2−2F1: −5y + 5z = 1; F3−3F1: −5y + z = −11. Restando: 4z = 12 → z = 3; y = 14/5; x = 7/5." },
        { q: "Clasifica y resuelve por Gauss: { x − y + 2z = 3 ; 2x + y − z = 1 ; 4x − y + 3z = 7 }", sol: "SCI: x = (4 − λ)/3, y = (5λ − 5)/3, z = λ (λ ∈ ℝ)", exp: "F2−2F1: 3y − 5z = −5; F3−4F1: 3y − 5z = −5 → 0 = 0 (infinitas soluciones dependientes de z = λ)." },
        { q: "Halla el término quinto del desarrollo del binomio de Newton (2x − 1/x)⁷.", sol: "280 / x", check: "280/x", exp: "T₅ (k = 4): C(7, 4) · (2x)³ · (−1/x)⁴ = 35 · 8x³ · (1/x⁴) = 280/x." },
        { q: "Resuelve el sistema logarítmico: { log x + log y = 3 ; log x − log y = 1 }", sol: "x = 100, y = 10", exp: "Sumando: 2·log x = 4 → log x = 2 → x = 100. Restando: 2·log y = 2 → log y = 1 → y = 10." }
      ]
    },
    {
      id: "1bach-mat-b2",
      title: "Bloque 2. Trigonometría Analítica y Resolución de Triángulos",
      instructions: "Aplica identidades trigonométricas, ecuaciones y teoremas de resolución de triángulos:",
      items: [
        { q: "Calcula sen 75° y cos 15° utilizando las fórmulas de suma y diferencia de ángulos (sin calculadora).", sol: "sen 75° = cos 15° = (√6 + √2) / 4", exp: "sen(45°+30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4. cos(45°−30°) coincide por ser ángulos complementarios." },
        { q: "Sabiendo que sen α = 4/5 (α ∈ II cuadrante), calcula sen(2α), cos(2α) y tg(2α).", sol: "sen(2α) = −24/25; cos(2α) = −7/25; tg(2α) = 24/7", exp: "En II cuadrante cos α = −3/5. sen(2α) = 2(4/5)(−3/5) = −24/25; cos(2α) = 9/25 − 16/25 = −7/25; tg(2α) = 24/7." },
        { q: "Sabiendo que cos α = −7/25 (180° < α < 270°), calcula sen(α/2) y cos(α/2).", sol: "sen(α/2) = 4/5; cos(α/2) = −3/5", exp: "90° < α/2 < 135° (II cuadrante: sen > 0, cos < 0). sen(α/2) = √[(1 + 7/25)/2] = 4/5; cos(α/2) = −√[(1 − 7/25)/2] = −3/5." },
        { q: "Demuestra la identidad: sen(2x) / (1 + cos(2x)) = tg x.", sol: "Demostrado usando sen(2x)=2senx·cosx y 1+cos(2x)=2cos²x", exp: "(2 sen x cos x) / (1 + cos²x − sen²x) = (2 sen x cos x) / (2 cos²x) = sen x / cos x = tg x." },
        { q: "Demuestra la identidad: cos⁴x − sen⁴x = cos(2x).", sol: "Demostrado factorizando suma por diferencia", exp: "cos⁴x − sen⁴x = (cos²x − sen²x)(cos²x + sen²x) = cos(2x) · 1 = cos(2x)." },
        { q: "Resuelve la ecuación trigonométrica en [0, 2π): 2·cos²x − 3·sen x = 0.", sol: "x = π/6 (30°) y x = 5π/6 (150°)", exp: "2(1 − sen²x) − 3 sen x = 0 → 2 sen²x + 3 sen x − 2 = 0 → sen x = 1/2 (sen x = −2 imposible) → π/6 y 5π/6." },
        { q: "Resuelve la ecuación trigonométrica en [0, 2π): sen(2x) = cos x.", sol: "x = π/6, π/2, 5π/6 y 3π/2", exp: "2 sen x cos x − cos x = 0 → cos x(2 sen x − 1) = 0 → cos x = 0 (π/2, 3π/2) o sen x = 1/2 (π/6, 5π/6)." },
        { q: "Resuelve el triángulo ABC sabiendo que a = 12 cm, B = 42° y C = 73° (Teorema del Seno).", sol: "A = 65°; b ≈ 8,86 cm; c ≈ 12,66 cm", exp: "A = 180° − 42° − 73° = 65°. b = 12·sen 42°/sen 65° ≈ 8,86 cm; c = 12·sen 73°/sen 65° ≈ 12,66 cm." },
        { q: "Resuelve el triángulo ABC sabiendo que a = 8 cm, b = 11 cm y C = 60° (Teorema del Coseno).", sol: "c = √97 ≈ 9,85 cm; A ≈ 44,7°; B ≈ 75,3°", exp: "c² = 64 + 121 − 2·8·11·cos 60° = 97 → c ≈ 9,85 cm. Por Teorema del Seno: sen A = 8·sen 60°/9,85 → A ≈ 44,7°, B ≈ 75,3°." },
        { q: "Calcula el área de un triángulo cuyos lados miden 7 cm, 9 cm y 12 cm.", sol: "14√5 ≈ 31,30 cm²", exp: "Fórmula de Herón: semiperímetro s = (7+9+12)/2 = 14 → Área = √(14·7·5·2) = √980 = 14√5 ≈ 31,30 cm²." }
      ]
    },
    {
      id: "1bach-mat-b3",
      title: "Bloque 3. Geometría Analítica Métrica en el Plano",
      instructions: "Resuelve problemas de vectores, distancias, rectas notables, simetría y circunferencia:",
      items: [
        { q: "Dados u⃗ = (2, −3) y v⃗ = (4, 1), calcula su producto escalar, sus módulos y el ángulo que forman.", sol: "u⃗·v⃗ = 5; |u⃗| = √13; |v⃗| = √17; α ≈ 70,35°", exp: "u⃗·v⃗ = 2·4 + (−3)·1 = 5. cos α = 5 / √221 ≈ 0,3363 → α ≈ 70,35°." },
        { q: "Halla un vector unitario y perpendicular al vector v⃗ = (5, −12).", sol: "(12/13, 5/13) o (−12/13, −5/13)", exp: "Vector perpendicular: (12, 5). Su módulo es √(144+25) = 13 → unitario: (12/13, 5/13)." },
        { q: "Calcula la distancia del punto P(3, −2) a la recta r: 3x − 4y + 8 = 0.", sol: "5 unidades", check: "5", exp: "d(P, r) = |3·3 − 4·(−2) + 8| / √(3² + (−4)²) = |9 + 8 + 8| / 5 = 25/5 = 5 u." },
        { q: "Halla la distancia entre las rectas paralelas r: 5x + 12y − 10 = 0 y s: 5x + 12y + 29 = 0.", sol: "3 unidades", check: "3", exp: "d(r, s) = |29 − (−10)| / √(5² + 12²) = 39 / 13 = 3 u." },
        { q: "Calcula el ángulo agudo que forman las rectas r: 2x − y + 3 = 0 y s: x + 3y − 1 = 0.", sol: "α ≈ 81,87°", exp: "Vectores normales (2, −1) y (1, 3): cos α = |2 − 3| / (√5 · √10) = 1/√50 ≈ 0,1414 → α ≈ 81,87°." },
        { q: "Dado el triángulo de vértices A(1, 1), B(5, 3) y C(3, 7), halla la ecuación de la mediatriz del lado AB.", sol: "2x + y − 8 = 0", check: "2x+y-8=0", exp: "Punto medio M(3, 2); vector AB = (4, 2) ∥ (2, 1) (vector normal de la mediatriz): 2(x − 3) + 1(y − 2) = 0 → 2x + y − 8 = 0." },
        { q: "Con los vértices anteriores, halla la ecuación de la altura que parte del vértice C y calcula el área del triángulo ABC.", sol: "Altura: 2x + y − 13 = 0 | Área = 10 u²", exp: "Altura por C(3, 7) perpendicular a AB(2, 1): 2(x−3)+(y−7)=0 → 2x+y−13=0. Área = ½|det(AB, AC)| = ½|4·6 − 2·2| = 10 u²." },
        { q: "Halla el punto simétrico de P(4, 1) respecto a la recta r: x + y − 3 = 0.", sol: "P'(2, −1)", check: "(2,-1)", exp: "Perpendicular por P: x − y − 3 = 0. Intersección M(3, 0). Simétrico P' = 2M − P = (6−4, 0−1) = (2, −1)." },
        { q: "Escribe la ecuación general de la circunferencia de centro C(−2, 3) que pasa por el punto P(1, 7).", sol: "x² + y² + 4x − 6y − 12 = 0", exp: "Radio R = d(C, P) = √(3² + 4²) = 5. (x + 2)² + (y − 3)² = 25 → x² + y² + 4x − 6y − 12 = 0." },
        { q: "Halla el centro y el radio de la circunferencia x² + y² − 6x + 4y − 12 = 0.", sol: "Centro C(3, −2); Radio R = 5", exp: "Completando cuadrados: (x − 3)² + (y + 2)² = 12 + 9 + 4 = 25 → C(3, −2) y R = 5." }
      ]
    },
    {
      id: "1bach-mat-b4",
      title: "Bloque 4. Límites, Indeterminaciones, Continuidad y Asíntotas",
      instructions: "Calcula límites, estudia continuidad con parámetros y halla asíntotas y dominios:",
      items: [
        { q: "Calcula: lim_{x→+∞} (3x³ − 5x + 1) / (2x³ + 4x² − 7) =", sol: "3/2", check: "3/2", exp: "Indeterminación ∞/∞ con igual grado (3): cociente de coeficientes líderes = 3/2." },
        { q: "Calcula: lim_{x→2} (x³ − 8) / (x² − 4) =", sol: "3", check: "3", exp: "Indeterminación 0/0: [(x − 2)(x² + 2x + 4)] / [(x − 2)(x + 2)] → (4 + 4 + 4) / 4 = 3." },
        { q: "Calcula: lim_{x→3} (√(x + 1) − 2) / (x − 3) =", sol: "1/4", check: "1/4", exp: "Multiplicando por conjugado (√(x+1)+2): (x − 3) / [(x − 3)(√(x+1)+2)] → 1 / (2 + 2) = 1/4." },
        { q: "Calcula: lim_{x→+∞} [ √(x² + 4x) − x ] =", sol: "2", check: "2", exp: "Indeterminación ∞ − ∞. Multiplicando por el conjugado: 4x / (√(x² + 4x) + x) → 4 / (1 + 1) = 2." },
        { q: "Calcula: lim_{x→+∞} ( (2x + 3) / (2x − 1) )^{3x+2} =", sol: "e⁶", check: "e^6", exp: "Indeterminación 1^∞: e^{lim [(4/(2x−1))·(3x+2)]} = e^{lim (12x+8)/(2x−1)} = e⁶." },
        { q: "Estudia la continuidad de f(x) = { (x² − 1)/(x − 1) si x < 1 ; 3 si x = 1 ; 2x si x > 1 } en x = 1 y clasifica la discontinuidad.", sol: "Discontinuidad evitable en x = 1", exp: "lim_{x→1⁻} (x+1) = 2; lim_{x→1⁺} 2x = 2; pero f(1) = 3 ≠ 2 → discontinuidad evitable." },
        { q: "Halla los parámetros a y b para que f(x) = { ax + 2 si x ≤ 1 ; x² + b si 1 < x < 3 ; 3x − 1 si x ≥ 3 } sea continua en todo ℝ.", sol: "a = −2, b = −1", exp: "En x = 3: 9 + b = 8 → b = −1. En x = 1: a + 2 = 1 + b = 0 → a = −2." },
        { q: "Halla todas las asíntotas (vertical, horizontal y oblicua) de f(x) = (x² − 4x + 3) / (x − 2).", sol: "AV: x = 2 | Sin AH | AO: y = x − 2", exp: "El denominador se anula en x = 2 (no anula numerador) → AV x = 2. Grado num = grado den + 1 → dividiendo, AO y = x − 2." },
        { q: "Halla las asíntotas de g(x) = (2x² + 1) / (x² − 9) y estudia la posición de la curva respecto a la asíntota horizontal.", sol: "AV: x = −3 y x = 3 | AH: y = 2 (curva por encima en +∞ y −∞)", exp: "g(x) − 2 = 19 / (x² − 9) > 0 cuando x → ±∞, luego se acerca a y = 2 por encima en ambos infinitos." },
        { q: "Halla el dominio de f(x) = ln( (x − 2) / (x + 5) ).", sol: "Dom = (−∞, −5) ∪ (2, +∞)", exp: "El argumento del logaritmo debe ser estrictamente positivo: (x − 2)/(x + 5) > 0 se cumple fuera del intervalo [−5, 2]." }
      ]
    },
    {
      id: "1bach-mat-b5",
      title: "Bloque 5. Cálculo de Derivadas (Regla de la Cadena)",
      instructions: "Calcula la función derivada f'(x) y simplifica al máximo:",
      items: [
        { q: "f(x) = (3x² − 2x + 1)⁵", sol: "f'(x) = 10(3x − 1)(3x² − 2x + 1)⁴", exp: "5(3x² − 2x + 1)⁴ · (6x − 2) = 10(3x − 1)(3x² − 2x + 1)⁴." },
        { q: "f(x) = (2x − 3) / (x² + 4)", sol: "f'(x) = (−2x² + 6x + 8) / (x² + 4)²", exp: "Regla del cociente: [2(x² + 4) − (2x − 3)·2x] / (x² + 4)² = (−2x² + 6x + 8) / (x² + 4)²." },
        { q: "f(x) = √(x³ − 5x + 2)", sol: "f'(x) = (3x² − 5) / [2√(x³ − 5x + 2)]", exp: "Derivada de √u es u'/(2√u)." },
        { q: "f(x) = e^{3x²−1} · (2x + 1)", sol: "f'(x) = e^{3x²−1} · (12x² + 6x + 2)", exp: "Producto: 6x·e^{3x²−1}(2x + 1) + e^{3x²−1}·2 = e^{3x²−1}(12x² + 6x + 2)." },
        { q: "f(x) = ln( (x + 1) / (x − 1) )", sol: "f'(x) = −2 / (x² − 1)", exp: "Propiedad de logaritmos: f(x) = ln(x + 1) − ln(x − 1) → f'(x) = 1/(x + 1) − 1/(x − 1) = −2/(x² − 1)." },
        { q: "f(x) = sen³(4x − 1)", sol: "f'(x) = 12·sen²(4x − 1)·cos(4x − 1)", exp: "Cadena en tres pasos: 3·sen²(4x − 1) · cos(4x − 1) · 4." },
        { q: "f(x) = cos(ln x) + tg(2x)", sol: "f'(x) = −sen(ln x)/x + 2 / cos²(2x)", exp: "Suma de dos funciones compuestas: −sen(ln x)·(1/x) + (1/cos²(2x))·2." },
        { q: "f(x) = arctg(3x − 2)", sol: "f'(x) = 3 / (9x² − 12x + 5)", exp: "u' / (1 + u²) = 3 / [1 + (3x − 2)²] = 3 / (9x² − 12x + 5)." },
        { q: "f(x) = 5^{sen x}", sol: "f'(x) = 5^{sen x} · ln 5 · cos x", exp: "Derivada de aᵘ es aᵘ · ln a · u'." },
        { q: "f(x) = xˣ (derivación logarítmica)", sol: "f'(x) = xˣ · (ln x + 1)", exp: "ln y = x·ln x → derivando: y'/y = 1·ln x + x·(1/x) = ln x + 1 → y' = xˣ·(ln x + 1)." }
      ]
    },
    {
      id: "1bach-mat-b6",
      title: "Bloque 6. Aplicaciones de la Derivada y Estudio Completo de Funciones",
      instructions: "Resuelve problemas de recta tangente, monotonía, curvatura, optimización y estudio gráfico:",
      items: [
        { q: "Halla la ecuación de la recta tangente y de la recta normal a f(x) = x³ − 2x + 4 en el punto de abscisa x = 1.", sol: "Tangente: y = x + 2 | Normal: y = −x + 4", exp: "f(1) = 3; f'(x) = 3x² − 2 → f'(1) = 1. Tangente: y − 3 = 1(x − 1). Normal (m = −1): y − 3 = −1(x − 1)." },
        { q: "Calcula en qué puntos la recta tangente a f(x) = x³ − 6x² + 9x + 1 es paralela al eje de abscisas.", sol: "(1, 5) y (3, 1)", exp: "Paralela al eje X → f'(x) = 0: 3x² − 12x + 9 = 0 → x = 1 (f(1) = 5) y x = 3 (f(3) = 1)." },
        { q: "Determina los intervalos de crecimiento y decrecimiento y los extremos relativos de f(x) = x³ − 3x² − 9x + 5.", sol: "Crece (−∞, −1) ∪ (3, +∞); Decrece (−1, 3); Máx(−1, 10), Mín(3, −22)", exp: "f'(x) = 3(x + 1)(x − 3) = 0 → x = −1 y x = 3. Signo de f': (+, −, +)." },
        { q: "Estudia la monotonía y los extremos relativos de la función racional f(x) = x² / (x − 1).", sol: "Crece (−∞, 0) ∪ (2, +∞); Decrece (0, 1) ∪ (1, 2); Máx(0, 0), Mín(2, 4)", exp: "Dom = ℝ − {1}. f'(x) = (x² − 2x)/(x − 1)² = 0 → x = 0 y x = 2." },
        { q: "Estudia la concavidad, convexidad y puntos de inflexión de f(x) = x⁴ − 6x² + 8.", sol: "Convexa (−∞, −1) ∪ (1, +∞); Cóncava (−1, 1); PI: (−1, 3) y (1, 3)", exp: "f''(x) = 12x² − 12 = 0 → x = ±1. Signo de f'': (+, −, +)." },
        { q: "Halla a, b, c para que f(x) = ax³ + bx² + cx tenga un extremo relativo en (1, −2) y un punto de inflexión en x = 2.", sol: "a = −1/2, b = 3, c = −9/2", exp: "f(1)=−2 → a+b+c=−2; f'(1)=0 → 3a+2b+c=0; f''(2)=0 → 12a+2b=0 (b=−6a). Resolviendo: a=−1/2, b=3, c=−9/2." },
        { q: "Optimización: Descompón el número 36 en dos sumandos positivos tales que el producto de uno de ellos por el cuadrado del otro sea máximo.", sol: "12 y 24 (producto máximo = 6912)", exp: "x = 36 − y; P(y) = (36 − y)y² = 36y² − y³ → P'(y) = 72y − 3y² = 0 → y = 24 (P''(24) = −72 < 0, máximo) y x = 12." },
        { q: "Optimización: Se quiere cercar un terreno rectangular de 800 m² junto a un río (en el lado del río no se pone valla). Halla las dimensiones para gastar la mínima cantidad de valla.", sol: "40 m (paralelo al río) × 20 m (perpendiculares); valla mínima = 80 m", exp: "x·y = 800; L(y) = 800/y + 2y → L'(y) = −800/y² + 2 = 0 → y = 20 m, x = 40 m." },
        { q: "Realiza el estudio completo y esboza la gráfica de f(x) = (x² + 1) / x.", sol: "Dom ℝ−{0}; Impar; AV x=0; AO y=x; Máx(−1, −2), Mín(1, 2)", exp: "f(x) = x + 1/x. f'(x) = 1 − 1/x² = 0 → x = ±1. Sin cortes con los ejes. Cóncava en (−∞, 0), convexa en (0, +∞)." },
        { q: "Realiza el estudio completo y esboza la gráfica de f(x) = x · e⁻ˣ.", sol: "Dom ℝ; Corte (0,0); AH y=0 en +∞; Máx(1, 1/e); PI(2, 2/e²)", exp: "f'(x) = (1 − x)e⁻ˣ = 0 → x = 1 (máximo). f''(x) = (x − 2)e⁻ˣ = 0 → x = 2 (inflexión). lim_{x→−∞} = −∞." }
      ]
    }
  ]
};
