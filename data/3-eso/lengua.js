/**
 * CeroDudas Superior · 3.º ESO — Lengua Castellana y Literatura (LOMLOE Andalucía · Decreto 102/2023)
 * Manual Completo (4 bloques) + Batería de 60 ejercicios resueltos (6 bloques × 10)
 */
window.SUPERIOR_DATA = window.SUPERIOR_DATA || {};

window.SUPERIOR_DATA["3-eso-lengua"] = {
  meta: {
    key: "3-eso-lengua",
    course: "3-eso",
    courseLabel: "3.º ESO",
    subject: "lengua",
    subjectLabel: "Lengua Castellana y Literatura",
    normativa: "LOMLOE · Decreto 102/2023 y Orden de 30 de mayo de 2023 (Junta de Andalucía)",
    subtitle: "Saberes Básicos: Plurilingüismo y modalidad andaluza, Comunicación, Morfología, Sintaxis GTG y Literatura",
    pdfApuntes: "3 ESO/Lengua/Apuntes de Lengua Castellana y Literatura - 3.º ESO (LOMLOE Andalucía) (1).pdf",
    pdfExamen: "3 ESO/Lengua/Modelo de Examen y Batería de Actividades - Lengua 3.º ESO.pdf"
  },

  notes: [
    {
      id: "3eso-len-n1",
      title: "1. Las lenguas y sus hablantes: Realidad plurilingüe y modalidad andaluza",
      icon: "🌍",
      summary: "Lenguas oficiales y cooficiales de España (art. 3 CE), dialectos históricos del latín y rasgos fónicos, morfosintácticos y léxicos de la modalidad lingüística andaluza.",
      sections: [
        {
          heading: "1.1. Realidad plurilingüe de España",
          paragraphs: [
            "Según la <strong>Constitución Española (art. 3)</strong>, el <strong>castellano</strong> es la lengua oficial del Estado, y son cooficiales en sus respectivas comunidades autónomas el <strong>catalán</strong> (y valenciano), el <strong>gallego</strong> y el <strong>euskera</strong> (única lengua prerromana no indoeuropea). También pervivieron dialectos históricos del latín como el asturleonés y el aragonés."
          ]
        },
        {
          heading: "1.2. La modalidad lingüística andaluza",
          paragraphs: [
            "La <strong>modalidad lingüística andaluza</strong> constituye una variedad meridional del español con plena validez comunicativa y gran riqueza expresiva. Sus rasgos más característicos son:"
          ],
          bullets: [
            "<strong>Plano fónico:</strong> <em>Seseo</em> (pronunciación de c/z como /s/, fenómeno plenamente aceptado en la norma culta), <em>ceceo</em> (pronunciación de s como /θ/), <em>yeísmo</em> (pronunciación de ll como /y/), aspiración o pérdida de -s final de sílaba (que provoca abertura vocálica en Andalucía oriental), relajación y pérdida de -d- intervocálica (<em>cansao</em>), confusión de -r y -l implosivas (<em>arma/alma</em>) y pronunciación fricativa de la <em>ch</em>.",
            "<strong>Plano morfosintáctico y léxico:</strong> En Andalucía occidental se sustituye <em>vosotros</em> por <em>ustedes</em> (tanto con verbos en 3.ª persona como en 2.ª: <em>ustedes vais</em>). En el vocabulario destacan numerosos arabismos (<em>alberca, aljibe, alcachofa</em>), arcaísmos conservados del español clásico (<em>aguaitar, liviano</em>) y gitanismos integrados (<em>chaval, camelar, pinrel</em>)."
          ]
        }
      ],
      alerts: [
        "El andaluz NO es un español mal hablado: es una evolución histórica natural del castellano reconocida en el Estatuto de Autonomía de Andalucía."
      ]
    },
    {
      id: "3eso-len-n2",
      title: "2. Comunicación: Propiedades textuales y tipología de textos",
      icon: "📝",
      summary: "Adecuación, coherencia y cohesión, y cuadro completo de los cinco grandes tipos de texto (narrativo, descriptivo, dialogado, expositivo y argumentativo).",
      sections: [
        {
          heading: "2.1. Propiedades del texto",
          paragraphs: [
            "Para que un enunciado constituya un texto debe cumplir tres propiedades: <strong>adecuación</strong> (adaptación al destinatario, situación comunicativa, canal e intención), <strong>coherencia</strong> (sentido global, selección de información relevante y progresión temática ordenada) y <strong>cohesión</strong> (mecanismos gramaticales y léxicos que conectan sus partes: repeticiones, sinónimos, hiperónimos, elipsis, deixis y marcadores discursivos)."
          ]
        },
        {
          heading: "2.2. Tipología textual",
          table: {
            headers: ["Tipo de texto", "Intención comunicativa", "Estructura y rasgos lingüísticos principales"],
            rows: [
              ["<strong>Narrativo</strong>", "Relatar hechos reales o ficticios ocurridos a unos personajes en un tiempo y espacio.", "Planteamiento, nudo y desenlace. Predominio de verbos de acción en pretérito perfecto simple e imperfecto, marcadores temporales y narrador (1.ª o 3.ª persona)."],
              ["<strong>Descriptivo</strong>", "Representar con palabras rasgos de personas, objetos, lugares o procesos.", "Descripción objetiva (técnica) o subjetiva (literaria). Abundancia de sustantivos, adjetivos calificativos, verbos copulativos, pretérito imperfecto y presente atemporal."],
              ["<strong>Dialogado</strong>", "Intercambiar información directamente entre dos o más interlocutores.", "Estilo directo (rayas o guiones) o indirecto. Uso de apelaciones, vocativos, pronombres personales de 1.ª/2.ª persona y modalidades interrogativa y exclamativa."],
              ["<strong>Expositivo</strong>", "Informar y explicar un tema de forma clara, ordenada y objetiva.", "Introducción, desarrollo y conclusión (estructura deductiva o inductiva). Registro formal, léxico denotativo, tecnicismos, 3.ª persona y conectores explicativos."],
              ["<strong>Argumentativo</strong>", "Defender una opinión (tesis) con razones (argumentos) para convencer al receptor.", "Tesis, cuerpo argumentativo (argumentos de autoridad, datos, ejemplos, analogía) y conclusión. Léxico valorativo, 1.ª persona y conectores causales/consecutivos."]
            ]
          }
        }
      ],
      alerts: [
        "Estructura deductiva (analizante): la idea principal aparece al principio. Estructura inductiva (sintetizante): la conclusión/tesis se formula al final."
      ]
    },
    {
      id: "3eso-len-n3",
      title: "3. Reflexión sobre la lengua: Morfología y Sintaxis de la Oración Simple (GTG)",
      icon: "🔬",
      summary: "Categorías gramaticales, formación de palabras (simples, derivadas, compuestas, parasintéticas), guía paso a paso de sintaxis de la oración simple y los 7 valores del pronombre «se».",
      sections: [
        {
          heading: "3.1. Categorías gramaticales y formación de palabras",
          paragraphs: [
            "Las clases de palabras se dividen en <strong>variables</strong> (sustantivo, adjetivo, determinante, pronombre y verbo) e <strong>invariables</strong> (adverbio, preposición, conjunción e interjección).",
            "Según su estructura interna, las palabras son: <strong>simples</strong> (un lexema + morfemas flexivos de género, número o desinencias verbales), <strong>derivadas</strong> (lexema + afijos derivativos: prefijos, sufijos o interfijos), <strong>compuestas</strong> (dos o más lexemas: <em>sacacorchos, pelirrojo</em>) y <strong>parasintéticas</strong> (prefijo + lexema + sufijo simultáneos, de modo que no existen por separado ni prefijo+lexema ni lexema+sufijo: <em>envejecer, aterrizar</em>; o bien composición + derivación: <em>quinceañero</em>)."
          ]
        },
        {
          heading: "3.2. Guía paso a paso para el análisis sintáctico de la oración simple (GTG)",
          bullets: [
            "<strong>1. Localizar el núcleo del predicado:</strong> Verbo conjugado, perífrasis verbal (<em>tener que + inf., estar + gerundio</em>) o locución verbal (<em>echar de menos, darse cuenta</em>).",
            "<strong>2. Identificar el Sujeto y el Predicado:</strong> Cambiar el verbo de número o persona; el grupo nominal que cambie obligatoriamente será el Sujeto (nunca lleva preposición). Sin sujeto léxico ni omitido es <strong>impersonal</strong> (verbos meteorológicos, <em>haber</em> en 3.ª sg., <em>hacer</em> con tiempo/clima, <em>se</em> impersonal).",
            "<strong>3. Clasificar el Predicado:</strong> Con verbo copulativo (<em>ser, estar, parecer</em>) es <strong>Predicado Nominal (PN)</strong> y lleva <strong>Atributo</strong> (sustituible por <em>lo</em>). Con cualquier otro verbo es <strong>Predicado Verbal (PV)</strong>.",
            "<strong>4. Complemento Directo (CD):</strong> Exige verbo transitivo. Se sustituye por <em>lo, la, los, las</em> y pasa a sujeto paciente en voz pasiva.",
            "<strong>5. Complemento Indirecto (CI):</strong> Destinatario con preposición <em>a</em>; se sustituye por <em>le, les</em> (o <em>se</em> ante <em>lo/la/los/las</em>).",
            "<strong>6. Complemento de Régimen (CRég):</strong> Grupo preposicional cuya preposición viene exigida por el verbo (<em>confiar en, arrepentirse de, insistir en</em>).",
            "<strong>7. Complemento Predicativo (CPvo):</strong> Adjetivo o GN que complementa a la vez al verbo predicativo y al sujeto o al CD, concordando en género y número (<em>Los alumnos llegaron cansados</em>).",
            "<strong>8. Complemento Agente (CAg):</strong> Solo en pasivas perifrásticas introducido por <em>por</em>; designa a quien realiza la acción.",
            "<strong>9. Complementos Circunstanciales (CC):</strong> Tiempo (CCT), lugar (CCL), modo (CCM), cantidad (CCCant), instrumento (CCInst), compañía (CCComp), causa (CCCausa) o finalidad (CCFin)."
          ]
        },
        {
          heading: "3.3. Valores del pronombre «se»",
          bullets: [
            "<strong>Variante de le/les:</strong> <em>Se lo entregué</em>.",
            "<strong>Reflexivo:</strong> <em>Juan se lava</em> (a sí mismo).",
            "<strong>Recíproco:</strong> <em>Ana y Luis se abrazan</em> (mutuamente).",
            "<strong>Morfema de verbo pronominal:</strong> <em>quejarse, atreverse, arrepentirse</em>.",
            "<strong>Dativo ético enfático:</strong> <em>Se comió todo el pastel</em> (eliminable).",
            "<strong>Marca de pasiva refleja:</strong> Con sujeto paciente concordado (<em>Se alquilan apartamentos</em>).",
            "<strong>Marca de impersonal refleja:</strong> Sin sujeto y verbo siempre en 3.ª sg. (<em>Se trabaja bien aquí</em>)."
          ]
        }
      ],
      alerts: [
        "No confundas CPvo (verbo predicativo: «Llegaron cansados», NO se sustituye por «lo») con Atributo (verbo copulativo: «Estaban cansados» → «Lo estaban»)."
      ]
    },
    {
      id: "3eso-len-n4",
      title: "4. Educación Literaria: Edad Media, Renacimiento y Barroco",
      icon: "📜",
      summary: "Panorama literario desde el siglo X hasta el XVII: lírica tradicional, Mester de Juglaría y Clerecía, Prerrenacimiento, Renacimiento (Garcilaso, ascética/mística, picaresca) y Barroco (Góngora, Quevedo, Lope, Calderón, Cervantes).",
      sections: [
        {
          heading: "4.1. Edad Media (ss. X–XV)",
          paragraphs: [
            "Sociedad estamental y teocéntrica. En poesía destacan la <strong>lírica tradicional</strong> (<em>jarchas</em> mozárabes, <em>cantigas de amigo</em> galaicoportuguesas, <em>villancicos</em> castellanos), el <strong>Mester de Juglaría</strong> (oral, anónimo, métrica irregular: <em>Cantar de Mio Cid</em>) y el <strong>Mester de Clerecía</strong> (escrito por clérigos con finalidad didáctica en cuaderna vía: Gonzalo de Berceo y el Arcipreste de Hita). En prosa sobresale Alfonso X el Sabio y Don Juan Manuel (<em>El conde Lucanor</em>). En el siglo XV (Prerrenacimiento) brillan <strong>Jorge Manrique</strong> (<em>Coplas por la muerte de su padre</em>) y <strong>Fernando de Rojas</strong> (<em>La Celestina</em>)."
          ]
        },
        {
          heading: "4.2. Renacimiento (s. XVI)",
          paragraphs: [
            "Humanismo antropocéntrico, equilibrio clásico y temas como el amor idealizado, la naturaleza (<em>locus amoenus</em>), la mitología y el paso del tiempo (<em>carpe diem, beatus ille</em>). <strong>Garcilaso de la Vega</strong> adapta el endecasílabo y el soneto italianos; en la segunda mitad del siglo destacan la poesía ascética de <strong>Fray Luis de León</strong> y la mística de <strong>San Juan de la Cruz</strong> y <strong>Santa Teresa de Jesús</strong>. En narrativa nace la novela picaresca con el <em>Lazarillo de Tormes</em> (1554)."
          ]
        },
        {
          heading: "4.3. Barroco (s. XVII)",
          paragraphs: [
            "Crisis política y económica, pesimismo y desengaño. En lírica conviven el <strong>Culteranismo</strong> de <strong>Luis de Góngora</strong> (belleza formal, cultismos, hipérbaton, metáforas complejas) y el <strong>Conceptismo</strong> de <strong>Francisco de Quevedo</strong> (agudeza mental, juegos de palabras, sátira). <strong>Lope de Vega</strong> revoluciona el teatro con su <em>Arte nuevo de hacer comedias</em> (mezcla de trágico y cómico, ruptura de las tres unidades, tres actos), continuado por <strong>Calderón de la Barca</strong> (<em>La vida es sueño</em>). <strong>Miguel de Cervantes</strong> crea la novela moderna con <em>Don Quijote de la Mancha</em> (1605 y 1615)."
          ]
        }
      ],
      alerts: [
        "Recuerda diferenciar bien: Culteranismo (Góngora = forma sensorial, cultismos, hipérbaton) frente a Conceptismo (Quevedo = ingenio conceptual, juegos de palabras, brevedad)."
      ]
    }
  ],

  examBlocks: [
    {
      id: "3eso-len-b1",
      title: "Bloque 1. Realidad Plurilingüe de España y Modalidad Andaluza",
      instructions: "Responde con precisión sobre las lenguas de España y los rasgos del andaluz:",
      items: [
        { q: "Indica cuáles son las lenguas cooficiales de España según la Constitución Española y señala cuál de ellas no procede del latín.", sol: "Catalán (y valenciano), gallego y euskera. El euskera es la única que no procede del latín (prerromana no indoeuropea).", exp: "Artículo 3 de la CE: castellano lengua oficial del Estado; catalán, gallego y euskera cooficiales en sus CC. AA." },
        { q: "Diferencia con un ejemplo entre lengua, dialecto histórico (cita los dos peninsulares) y variedad o modalidad lingüística.", sol: "Lengua: sistema codificado (español); dialecto histórico: derivado del latín sin consolidarse como lengua nacional (asturleonés, aragonés); modalidad: variedad regional de una lengua (andaluz).", exp: "El andaluz es una modalidad meridional del español, no un dialecto independiente del latín." },
        { q: "Explica qué es el seseo, en qué zonas de Andalucía predomina y por qué cuenta con pleno prestigio en la norma culta.", sol: "Pronunciación de c/z como /s/ (ej. zapato → sapato). Predomina en Sevilla, Córdoba y zona central; es norma culta en Andalucía, Canarias e Hispanoamérica.", exp: "Aceptado plenamente por la RAE y la ASALE como norma panhispánica." },
        { q: "Diferencia entre ceceo y yeísmo, indicando cuál de los dos fenómenos está extendido por casi todo el mundo hispánico.", sol: "Ceceo: pronunciar s como /θ/. Yeísmo: pronunciar ll como /y/. El yeísmo está extendido por casi todo el mundo hispánico.", exp: "El yeísmo es hoy mayoritario tanto en España como en América." },
        { q: "Analiza qué ocurre en Andalucía oriental (Granada, Almería, Jaén, Málaga) con las vocales cuando se pierde la -s final de sílaba.", sol: "Se produce una abertura vocálica que permite distinguir el plural del singular (ej. niño / niñɔ).", exp: "Rasgo distintivo del andaluz oriental frente a la aspiración de -s en Andalucía occidental." },
        { q: "Identifica el fenómeno fónico andaluz presente en cada palabra: a) cansaíllo | b) sordao | c) mushasho | d) arbañil.", sol: "a) Pérdida de -d- intervocálica; b) Rotacismo (-l > -r) + pérdida de -d-; c) Pronunciación fricativa de la ch; d) Confusión -l/-r implosivas (rotacismo).", exp: "Cuatro fenómenos fónicos característicos del habla andaluza." },
        { q: "Explica el uso morfosintáctico de ustedes en Andalucía occidental y pon un ejemplo de concordancia verbal.", sol: "Sustituye a vosotros tanto en trato formal como informal; puede concordar en 3.ª persona («ustedes van») o en 2.ª («ustedes vais»).", exp: "Rasgo compartido con Canarias e Hispanoamérica (en 3.ª persona)." },
        { q: "Señala el origen histórico (arabismo, arcaísmo o gitanismo) de las siguientes voces andaluzas: alberca, aguaitar, chaval, aljibe, camelar.", sol: "Arabismos: alberca, aljibe; Arcaísmo: aguaitar; Gitanismos: chaval, camelar.", exp: "Reflejan la historia multicultural de Andalucía." },
        { q: "Redacta un párrafo breve argumentando por qué los prejuicios lingüísticos contra el habla andaluza carecen de fundamento científico.", sol: "Desde la lingüística, ninguna variedad es superior a otra: el andaluz posee reglas sistemáticas propias, plena eficacia comunicativa y prestigio literario (Lorca, Machado, Juan Ramón Jiménez).", exp: "Los prejuicios son sociales o culturales, nunca lingüísticos." },
        { q: "Localiza en el mapa de Andalucía las dos grandes áreas dialectales (Andalucía occidental y oriental) y enumera tres provincias de cada una.", sol: "Occidental: Huelva, Sevilla, Cádiz (y parte de Córdoba). Oriental: Almería, Granada, Jaén (y gran parte de Málaga).", exp: "División tradicional basada en la abertura vocálica y el uso de ustedes." }
      ]
    },
    {
      id: "3eso-len-b2",
      title: "Bloque 2. Comunicación, Propiedades Textuales y Tipología de Textos",
      instructions: "Analiza propiedades textuales, cohesión, tipología y estilo indirecto:",
      items: [
        { q: "Define las tres propiedades fundamentales de todo texto: adecuación, coherencia y cohesión.", sol: "Adecuación: ajuste al contexto/destinatario; Coherencia: unidad temática y orden lógico; Cohesión: enlaces lingüísticos entre oraciones.", exp: "Son los tres requisitos para que un conjunto de enunciados sea un texto." },
        { q: "Identifica qué propiedad textual falla en este enunciado y corrígelo: «Estimado Sr. Director: Le escribo porque me mola mogollón currar en su empresa».", sol: "Falla la adecuación (mezcla registro formal y coloquial). Corrección: «Estimado Sr. Director: Le escribo porque estoy muy interesado en trabajar en su empresa».", exp: "El destinatario exige registro formal en todo el mensaje." },
        { q: "Señala el mecanismo de cohesión (sinonimia, hiperonimia, elipsis, deixis o conector) subrayado en: «Compré claveles y rosas; estas flores alegraron el salón».", sol: "Hiperonimia («flores» engloba a «claveles» y «rosas») acompañada de deixis anafórica («estas»).", check: "hiperonimia", exp: "Un hiperónimo sustituye a varios hipónimos anteriores para evitar repeticiones." },
        { q: "Clasifica según su tipología textual (narrativo, descriptivo, dialogado, expositivo o argumentativo): a) una receta de cocina; b) una columna de opinión; c) una leyenda; d) un retrato literario; e) una entrevista.", sol: "a) Expositivo (instructivo); b) Argumentativo; c) Narrativo; d) Descriptivo; e) Dialogado.", exp: "Cada género responde a una intención comunicativa predominante." },
        { q: "Diferencia entre una descripción técnica u objetiva y una descripción literaria o subjetiva aportando dos rasgos lingüísticos de cada una.", sol: "Objetiva: léxico denotativo, tecnicismos, adjetivos especificativos y 3.ª persona. Subjetiva: léxico connotativo, adjetivos valorativos y figuras retóricas (metáforas, símiles).", exp: "La técnica busca informar con precisión; la literaria busca estética y emoción." },
        { q: "Enumera los elementos estructurales de un texto narrativo y diferencia entre narrador interno (protagonista/testigo) y externo (omnisciente/objetivo).", sol: "Estructura: planteamiento, nudo y desenlace. Narrador interno participa en la historia (1.ª pers.); externo narra desde fuera (3.ª pers., omnisciente si sabe pensamientos o externo objetivo si solo observa).", exp: "Los elementos narrativos incluyen también personajes, tiempo y espacio." },
        { q: "Explica la diferencia entre estructura deductiva (analizante) e inductiva (sintetizante) en un texto expositivo.", sol: "Deductiva: la idea principal va al inicio y luego se desarrolla con ejemplos. Inductiva: primero se exponen datos/ejemplos y al final se extrae la idea principal.", exp: "También existe la estructura encuadrada (al principio y al final)." },
        { q: "Redacta una tesis clara sobre el uso del teléfono móvil en los institutos y apóyala con un argumento de autoridad y un argumento de datos.", sol: "Tesis: «Restringir el móvil en clase mejora el rendimiento». Autoridad: «Según la UNESCO, los dispositivos distraen la atención». Datos: «El 68 % del alumnado reconoce revisar notificaciones durante el estudio».", exp: "Combina tesis clara + autoridad experta + evidencia cuantitativa." },
        { q: "Sustituye los conectores repetidos por marcadores discursivos adecuados (oposición, consecuencia, adición, explicación): «Estudió mucho, pero suspendió; pero no se rindió, y volvió a intentarlo».", sol: "«Estudió mucho; sin embargo, suspendió; no obstante, no se rindió y, además, volvió a intentarlo».", exp: "Se eliminan las repeticiones de «pero» usando conectores contraargumentativos y aditivos." },
        { q: "Transforma este fragmento de estilo directo a estilo indirecto: «Marta preguntó a Carlos: —¿Vendrás mañana a mi fiesta?».", sol: "Marta preguntó a Carlos si iría al día siguiente a su fiesta.", exp: "Interrogativa total → conjunción «si», futuro → condicional, «mañana» → «al día siguiente», «mi» → «su»." }
      ]
    },
    {
      id: "3eso-len-b3",
      title: "Bloque 3. Morfología: Categorías Gramaticales y Formación de Palabras",
      instructions: "Segmenta morfológicamente e indica la clase de palabra y procedimiento de formación:",
      items: [
        { q: "despreocupados", sol: "des- (pref.) + pre- (pref.) + ocup- (lex.) + -ad- (suf.) + -o (flex. masc.) + -s (flex. pl.). Adjetivo derivado.", exp: "Palabra derivada por prefijación y sufijación (existen preocupar y preocupado)." },
        { q: "aguafiestas", sol: "agua- (lex. 1) + fiesta- (lex. 2) + -s (flex. pl. lexicalizado). Sustantivo compuesto.", exp: "Unión de dos lexemas: composición." },
        { q: "aterrizábamos", sol: "a- (pref.) + terr- (lex.) + -iz- (suf.) + -á- (VT) + -ba- (TAM) + -mos (PN). Verbo parasintético.", exp: "No existen *aterri ni *terrizar → parasíntesis." },
        { q: "submarinos", sol: "sub- (pref.) + mar- (lex.) + -in- (suf.) + -o (masc.) + -s (pl.). Sustantivo/adjetivo derivado.", exp: "Existe «marino», por lo que es derivada (no parasintética)." },
        { q: "ensordecedor", sol: "en- (pref.) + sord- (lex.) + -ec- (suf.) + -e- (VT) + -dor (suf.). Adjetivo derivado (sobre el parasintético ensordecer).", exp: "Base parasintética «ensordecer» + sufijo derivativo «-dor»." },
        { q: "polvareda", sol: "polv- (lex.) + -ar- (interfijo) + -eda (suf.). Sustantivo derivado.", exp: "El interfijo -ar- enlaza la raíz polv- con el sufijo colectivo -eda." },
        { q: "quinceañeras", sol: "quince (lex. 1) + añ- (lex. 2) + -er- (suf.) + -a (fem.) + -s (pl.). Sustantivo/adjetivo parasintético.", exp: "Composición + derivación simultáneas (no existen *quinceaño ni *añero con ese valor)." },
        { q: "rojiblanco", sol: "roj- (lex. 1) + -i- (vocal de enlace) + blanc- (lex. 2) + -o (masc.). Adjetivo compuesto.", exp: "Unión de dos adjetivos mediante vocal de enlace -i-." },
        { q: "imprescindible", sol: "im- (pref. alomorfo de in-) + prescind- (lex.) + -ible (suf.). Adjetivo derivado.", exp: "Derivado de «prescindir» mediante prefijo negativo y sufijo -ible." },
        { q: "empapelaron", sol: "em- (pref.) + papel- (lex.) + -a- (VT) + -ron (TAM/PN). Verbo parasintético.", exp: "No existen *empapel ni *papelar → parasíntesis." }
      ]
    },
    {
      id: "3eso-len-b4",
      title: "Bloque 4. Sintaxis de la Oración Simple (GTG / NGLE)",
      instructions: "Realiza el análisis sintáctico completo (sujeto, predicado, núcleo verbal y complementos):",
      items: [
        { q: "Los alumnos de tercero entregaron ayer sus trabajos al profesor de Lengua.", sol: "Suj: Los alumnos de tercero | PV: entregaron (N) + ayer (CCT) + sus trabajos (CD) + al profesor de Lengua (CI).", exp: "«sus trabajos» → los entregaron (CD); «al profesor de Lengua» → le entregaron (CI)." },
        { q: "Mi hermana pequeña parece muy cansada esta tarde tras el entrenamiento.", sol: "Suj: Mi hermana pequeña | PN: parece (V. cop.) + muy cansada (Atributo) + esta tarde (CCT) + tras el entrenamiento (CCT).", exp: "«muy cansada» se sustituye por «lo» (lo parece) → Atributo." },
        { q: "En Málaga hubo fuertes lluvias durante toda la madrugada del martes.", sol: "Oración impersonal (sin sujeto) | PV: En Málaga (CCL) + hubo (N) + fuertes lluvias (CD) + durante toda la madrugada del martes (CCT).", exp: "«Haber» existencial es impersonal; «fuertes lluvias» es CD («las hubo»)." },
        { q: "Todos los asistentes se arrepintieron profundamente de sus palabras.", sol: "Suj: Todos los asistentes | PV: se arrepintieron (N, verbo pronominal) + profundamente (CCM) + de sus palabras (CRég).", exp: "«Arrepentirse de» exige la preposición «de» → CRég («de ello»)." },
        { q: "La novela fue premiada por un jurado internacional en la feria del libro.", sol: "Suj. Paciente: La novela | PV (pasiva perifrástica): fue premiada (N) + por un jurado internacional (CAg) + en la feria del libro (CCL).", exp: "Oración pasiva: «por un jurado internacional» realiza la acción → CAg." },
        { q: "Los jugadores salieron bastante satisfechos del estadio tras la victoria.", sol: "Suj: Los jugadores | PV: salieron (N) + bastante satisfechos (CPvo del sujeto) + del estadio (CCL) + tras la victoria (CCT).", exp: "«bastante satisfechos» concuerda con «los jugadores» y acompaña a un verbo predicativo → CPvo." },
        { q: "A mis abuelos les encantan las novelas históricas de aventuras.", sol: "Suj: las novelas históricas de aventuras | PV: A mis abuelos (CI) + les (CI duplicado) + encantan (N).", exp: "Prueba de concordancia: si cambiamos a singular («encanta»), cambia «la novela» → Sujeto." },
        { q: "El entrenador eligió capitana del equipo a la jugadora más veterana.", sol: "Suj: El entrenador | PV: eligió (N) + capitana del equipo (CPvo del CD) + a la jugadora más veterana (CD).", exp: "«a la jugadora…» → la eligió capitana (CD); «capitana del equipo» → CPvo del CD." },
        { q: "El paquete llegó completamente destrozado por culpa del transporte.", sol: "Suj: El paquete | PV: llegó (N) + completamente destrozado (CPvo del sujeto) + por culpa del transporte (CCCausa).", exp: "Verbo predicativo + adjetivo concordado con el sujeto → CPvo." },
        { q: "¿A quién le diste las llaves del coche nuevo el domingo pasado?", sol: "SO: Tú | PV: A quién (CI) + le (CI) + diste (N) + las llaves del coche nuevo (CD) + el domingo pasado (CCT).", exp: "Oración interrogativa directa parcial con sujeto omitido «tú»." }
      ]
    },
    {
      id: "3eso-len-b5",
      title: "Bloque 5. Valores Gramaticales del Pronombre «se» y Perífrasis Verbales",
      instructions: "Identifica el valor exacto del pronombre «se» o clasifica la perífrasis verbal:",
      items: [
        { q: "Se venden pisos muy luminosos en el centro de Sevilla.", sol: "Marca de pasiva refleja (Sujeto paciente: «pisos muy luminosos»)", check: "pasiva refleja", exp: "Concuerda en plural con «pisos muy luminosos» (Se vende un piso)." },
        { q: "Los dos amigos se abrazaron emocionados en el aeropuerto.", sol: "Pronombre recíproco (función CD)", check: "recíproco", exp: "Se abrazaron mutuamente el uno al otro." },
        { q: "Se vive estupendamente en los pueblos de la sierra andaluza.", sol: "Marca de impersonal refleja", check: "impersonal refleja", exp: "Carece de sujeto y el verbo solo admite 3.ª persona del singular." },
        { q: "El libro se lo presté a Laura hace más de dos semanas.", sol: "Variante de le/les (función CI)", check: "variante de le", exp: "Ante «lo» (CD), el pronombre de CI «le» se transforma en «se»." },
        { q: "Mi hermano pequeño se peina todas las mañanas antes de salir.", sol: "Pronombre reflexivo (función CD)", check: "reflexivo", exp: "Realiza y recibe la acción sobre sí mismo." },
        { q: "El niño se bebió tres vasos de zumo de naranja de un trago.", sol: "Dativo ético (enfático)", check: "dativo ético", exp: "Puede suprimirse sin alterar el significado básico; aporta énfasis." },
        { q: "Nadie se atrevió a responder la última pregunta del examen.", sol: "Morfema de verbo pronominal (atreverse)", check: "pronominal", exp: "El verbo «atreverse» exige el pronombre como parte inseparable del núcleo verbal." },
        { q: "Clasifica la perífrasis (modal o aspectual) y su matiz: Debemos estudiar más para el examen final.", sol: "Perífrasis modal de obligación (deber + infinitivo)", check: "modal de obligación", exp: "Sin preposición «de», «deber + inf.» expresa obligación." },
        { q: "Clasifica la perífrasis y su matiz: Mi abuelo volvió a leer el Quijote este verano.", sol: "Perífrasis aspectual reiterativa (volver a + infinitivo)", check: "aspectual reiterativa", exp: "Indica repetición de una acción." },
        { q: "Clasifica la perífrasis y su matiz: Deben de ser las ocho de la tarde porque ya es de noche.", sol: "Perífrasis modal de probabilidad o suposición (deber de + infinitivo)", check: "modal de probabilidad", exp: "Con la preposición «de», indica conjetura o probabilidad." }
      ]
    },
    {
      id: "3eso-len-b6",
      title: "Bloque 6. Educación Literaria: Edad Media, Renacimiento y Barroco",
      instructions: "Desarrolla las cuestiones de historia de la literatura española (ss. X–XVII):",
      items: [
        { q: "Compara el Mester de Juglaría y el Mester de Clerecía atendiendo a su autoría, transmisión, finalidad y métrica.", sol: "Juglaría: anónimo, oral, entretenimiento/informativo, métrica irregular (tiradas asonantes). Clerecía: culto/clérigos con nombre (Berceo, Juan Ruiz), escrito, finalidad didáctico-moral, cuaderna vía (4 alejandrinos consonantes AAAA).", exp: "Dos oficios literarios complementarios de la Edad Media." },
        { q: "Explica la estructura interna y el tema principal del Cantar de Mio Cid.", sol: "Tema: pérdida y recuperación de la honra pública y privada del Cid. Estructura en 3 cantares: Destierro, Bodas y Afrenta de Corpes.", exp: "Único cantar de gesta castellano conservado casi completo." },
        { q: "Indica qué es una jarcha, en qué lengua estaba escrita y cuál es su tema habitual.", sol: "Breve composición lírica medieval (s. XI) en mozárabe (al final de una moaxaja árabe/hebrea) en la que una joven se lamenta por la ausencia de su amado (habib).", exp: "Primera manifestación lírica romance en la Península." },
        { q: "Explica el significado de los tópicos literarios ubi sunt y tempus fugit en las Coplas por la muerte de su padre de Jorge Manrique.", sol: "Tempus fugit: el tiempo huye veloz e irreversible hacia la muerte. Ubi sunt?: «¿Dónde están?» (pregunta retórica por los bienes y poderosos desaparecidos).", exp: "Manrique contrapone la fugacidad terrenal a la vida de la fama y la vida eterna." },
        { q: "Analiza la intención moral y los personajes principales de La Celestina de Fernando de Rojas.", sol: "Intención: advertir contra el amor loco y la codicia. Personajes: Calisto (noble egoísta), Melibea (pasional), Celestina (alcahueta codiciosa) y criados Pármeno y Sempronio.", exp: "Obra de transición entre Edad Media y Renacimiento (1499)." },
        { q: "Enumera las innovaciones métricas y temáticas que Garcilaso de la Vega introduce en la lírica española del Renacimiento.", sol: "Métrica: verso endecasílabo, soneto, lira, égloga y canción petrarquista. Temática: amor idealizado, naturaleza armónica (locus amoenus), mitología y carpe diem.", exp: "Consolida el petrarquismo italiano en España." },
        { q: "Diferencia entre poesía ascética (Fray Luis de León) y poesía mística (San Juan de la Cruz y Santa Teresa de Jesús).", sol: "Ascética: camino de esfuerzo moral y purificación para acercarse a Dios (anhelo de paz y retiro, beatus ille). Mística: expresión simbólica de la unión inefable del alma con Dios.", exp: "Dos corrientes de la lírica religiosa del segundo Renacimiento." },
        { q: "Explica los rasgos fundamentales de la novela picaresca a partir del Lazarillo de Tormes (autobiografía ficticia, antihéroe, estructura episódica).", sol: "Autobiografía ficticia en 1.ª persona dirigida a «Vuestra Merced»; protagonista antihéroe de origen humilde que sirve a varios amos en episodios sucesivos para sobrevivir y criticar la sociedad.", exp: "Publicada en 1554, inaugura el realismo moderno." },
        { q: "Compara el Culteranismo (Luis de Góngora) y el Conceptismo (Francisco de Quevedo) señalando sus recursos estilísticos propios.", sol: "Culteranismo (Góngora): belleza sensorial y dificultad formal (cultismos, hipérbaton, metáforas audaces, alusiones mitológicas). Conceptismo (Quevedo): agudeza e ingenio conceptual (dobles sentidos, antítesis, paradojas, elipsis, sátira).", exp: "Dos estéticas barrocas basadas en la dificultad y el ingenio." },
        { q: "Resume las principales novedades teatrales que Lope de Vega establece en su Arte nuevo de hacer comedias y explica el sentido de Don Quijote de la Mancha de Cervantes.", sol: "Lope: 3 actos, mezcla de trágico y cómico, ruptura de las 3 unidades, polimetría y figura del gracioso. Quijote (1605/1615): parodia de los libros de caballerías que evoluciona en reflexión profunda sobre idealismo vs. realismo y creación de la novela moderna.", exp: "Cumbres del Siglo de Oro español." }
      ]
    }
  ]
};
