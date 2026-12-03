/**
 * CeroDudas Superior · 4.º ESO — Lengua Castellana y Literatura (LOMLOE Andalucía · Decreto 102/2023)
 * Manual Completo (4 bloques) + Batería de 60 ejercicios resueltos (6 bloques × 10)
 */
window.SUPERIOR_DATA = window.SUPERIOR_DATA || {};

window.SUPERIOR_DATA["4-eso-lengua"] = {
  meta: {
    key: "4-eso-lengua",
    course: "4-eso",
    courseLabel: "4.º ESO",
    subject: "lengua",
    subjectLabel: "Lengua Castellana y Literatura",
    normativa: "LOMLOE · Decreto 102/2023 y Orden de 30 de mayo de 2023 (Junta de Andalucía)",
    subtitle: "Saberes Básicos: Español de América y Andaluz, Géneros periodísticos y ensayo, Oración Compuesta (GTG) y Literatura Contemporánea",
    pdfApuntes: "4 ESO/Lengua/Apuntes de Lengua Castellana y Literatura - 4.º ESO (LOMLOE Andalucía).pdf",
    pdfExamen: "4 ESO/Lengua/Modelo de Examen y Batería de Actividades - Lengua 4.º ESO.pdf"
  },

  notes: [
    {
      id: "4eso-len-n1",
      title: "1. Las lenguas y sus hablantes: El español en el mundo y el andaluz",
      icon: "🌎",
      summary: "El español como lengua pluricéntrica (500+ millones de hablantes, 21 países) y los lazos históricos, fónicos y gramaticales entre el andaluz y el español de América.",
      sections: [
        {
          heading: "1.1. Español de América y su relación con la modalidad andaluza",
          paragraphs: [
            "El español es una <strong>lengua pluricéntrica</strong> con más de 500 millones de hablantes nativos, oficial en 21 países. El <strong>español de América</strong> comparte rasgos fónicos y gramaticales esenciales con la <strong>modalidad lingüística andaluza</strong> debido a que Sevilla y Cádiz fueron los puertos de salida hacia América durante los siglos XVI y XVII:"
          ],
          bullets: [
            "<strong>Rasgos fónicos compartidos:</strong> Seseo generalizado en toda América, yeísmo mayoritario, aspiración o pérdida de -s implosiva (especialmente en las zonas costeras y caribeñas, las llamadas «tierras bajas») y neutralización de -r/-l.",
            "<strong>Rasgos gramaticales y léxicos:</strong> Uso exclusivo de <em>ustedes</em> para la 2.ª persona del plural (rasgo coincidente con el andaluz occidental), <em>voseo</em> pronominal y verbal en zonas como el Río de la Plata (<em>vos tenés, vos sos</em>), preferencia por el pretérito perfecto simple frente al compuesto y léxico enriquecido por voces indígenas (<em>patata, cacahuete, huracán, canoa, tiza</em>)."
          ]
        }
      ],
      alerts: [
        "La norma panhispánica es coordinada conjuntamente por la RAE y la ASALE (Asociación de Academias de la Lengua Española)."
      ]
    },
    {
      id: "4eso-len-n2",
      title: "2. Comunicación: Medios de comunicación, Publicidad y Ensayo",
      icon: "📰",
      summary: "Clasificación de los géneros periodísticos (informativos, de opinión y mixtos/híbridos) y características del ensayo.",
      sections: [
        {
          heading: "2.1. Géneros periodísticos y ensayo",
          bullets: [
            "<strong>Informativos:</strong> La <em>noticia</em> (relato objetivo de un hecho actual que responde a qué, quién, cuándo, dónde, cómo y por qué —6 W—, organizado en titular, entradilla o <em>lead</em> y cuerpo en pirámide invertida) y el <em>reportaje</em> (investigación amplia firmada sobre un tema de interés).",
            "<strong>De opinión:</strong> El <em>editorial</em> (postura ideológica del periódico, sin firma), el <em>artículo de opinión</em> y la <em>columna</em> (análisis subjetivo firmado por un colaborador con estilo literario) y las <em>cartas al director</em>.",
            "<strong>Mixtos o híbridos:</strong> La <em>crónica</em> (narración cronológica de un acontecimiento por un corresponsal que añade valoración personal) y la <em>entrevista</em>."
          ],
          paragraphs: [
            "El <strong>ensayo</strong> es un género literario en prosa en el que el autor reflexiona con libertad estructural y voluntad estética sobre temas filosóficos, históricos, científicos o sociales para invitar al lector a pensar."
          ]
        }
      ],
      alerts: [
        "No confundas editorial (sin firma, voz del medio) con columna o artículo de opinión (siempre firmados por su autor)."
      ]
    },
    {
      id: "4eso-len-n3",
      title: "3. Reflexión sobre la lengua: Sintaxis de la Oración Compuesta (GTG)",
      icon: "🏗️",
      summary: "Yuxtaposición, coordinación (5 subtipos), subordinadas sustantivas, subordinadas de relativo (especificativas y explicativas) y construcciones adverbiales y bimembres.",
      sections: [
        {
          heading: "3.1. Cuadro completo de la Oración Compuesta (GTG)",
          table: {
            headers: ["Tipo de relación", "Subtipos y nexos principales", "Clave de reconocimiento y ejemplo"],
            rows: [
              ["<strong>Yuxtapuestas</strong>", "Sin nexo; separadas por coma, punto y coma o dos puntos.", "Mantienen relación semántica implícita: <em>Llegué, vi, vencí.</em>"],
              ["<strong>Coordinadas</strong><br>(Proposiciones independientes al mismo nivel)", "<strong>Copulativas:</strong> y, e, ni.<br><strong>Disyuntivas:</strong> o, u, o bien.<br><strong>Adversativas:</strong> pero, mas, sino (que), aunque (= pero).<br><strong>Explicativas:</strong> es decir, o sea, esto es.<br><strong>Distributivas:</strong> ya… ya, bien… bien.", "Ninguna proposición forma parte de la otra; si se separan mantienen sentido completo.<br><em>Estudió mucho, pero no aprobó.</em>"],
              ["<strong>Subordinadas Sustantivas</strong>", "Conjunciones <em>que, si</em>; interrogativos/exclamativos (<em>qué, quién, cuándo, dónde, cómo</em>); o infinitivo sin nexo.", "Equivalen a un grupo nominal y se sustituyen por <strong>eso</strong> (o esas cosas). Funciones: Sujeto (<em>Me alegra que vengas</em>), CD (<em>Dijo que llegaría tarde</em>), Término de prep. en CRég/CN/CAdj (<em>Tengo ganas de que empiece</em>)."],
              ["<strong>Subordinadas de Relativo (Adjetivas)</strong>", "Pronombres relativos (<em>que, quien, el cual</em>), determinante relativo (<em>cuyo</em>) y adverbios relativos (<em>donde, cuando, como</em>).", "Llevan antecedente expreso al que modifican (CN) y el relativo cumple una función sintáctica dentro de la subordinada. <strong>Especificativas</strong> (sin comas) y <strong>Explicativas</strong> (entre comas)."],
              ["<strong>Construcciones Adverbiales y Bimembres</strong>", "Temporales (<em>cuando, mientras</em>), modales (<em>según, como</em>), causales (<em>porque, ya que</em>), finales (<em>para que</em>), ilativas (<em>así que, luego</em>), condicionales (<em>si, con tal de que</em>), concesivas (<em>aunque, a pesar de que</em>), consecutivas (<em>tan… que</em>) y comparativas (<em>más… que</em>).", "Expresan circunstancias lógicas o establecen relaciones de causa-efecto, condición, obstáculo o comparación entre dos miembros."]
            ]
          }
        }
      ],
      alerts: [
        "Para saber si un «que» es conjunción (sustantiva) o pronombre relativo (adjetiva): si lleva antecedente y puedes sustituirlo por «el cual / la cual», es RELATIVO."
      ]
    },
    {
      id: "4eso-len-n4",
      title: "4. Educación Literaria: De la Ilustración al Siglo XXI",
      icon: "📚",
      summary: "Siglo XVIII (Ilustración/Neoclasicismo), Siglo XIX (Romanticismo, Realismo, Naturalismo) y Siglo XX (Modernismo, Gen. del 98, Vanguardias, Gen. del 27, Posguerra y Boom hispanoamericano).",
      sections: [
        {
          heading: "4.1. Siglo XVIII (Ilustración y Neoclasicismo)",
          paragraphs: [
            "Predominio de la razón, el espíritu crítico y el afán didáctico. Destacan el ensayo de <strong>Benito Jerónimo Feijoo</strong> y <strong>Gaspar Melchor de Jovellanos</strong>, la prosa satírica de <strong>José Cadalso</strong> (<em>Cartas marruecas</em>) y la comedia neoclásica de <strong>Leandro Fernández de Moratín</strong> (<em>El sí de las niñas</em>, sometida a las tres unidades de acción, lugar y tiempo)."
          ]
        },
        {
          heading: "4.2. Siglo XIX (Romanticismo, Realismo y Naturalismo)",
          paragraphs: [
            "El <strong>Romanticismo</strong> exalta la libertad, el yo subjetivo, la rebeldía y lo misterioso: <strong>José de Espronceda</strong>, <strong>Duque de Rivas</strong> (<em>Don Álvaro</em>), <strong>José Zorrilla</strong> (<em>Don Juan Tenorio</em>), <strong>Mariano José de Larra</strong> (artículos de costumbres) y, en el posromanticismo, <strong>Gustavo Adolfo Bécquer</strong> (<em>Rimas</em>) y <strong>Rosalía de Castro</strong>. Hacia 1870 surge el <strong>Realismo</strong>, centrado en el análisis objetivo de la sociedad contemporánea con narrador omnisciente: <strong>Benito Pérez Galdós</strong> (<em>Fortunata y Jacinta</em>), <strong>Leopoldo Alas «Clarín»</strong> (<em>La Regenta</em>) y <strong>Emilia Pardo Bazán</strong> (introductora del Naturalismo)."
          ]
        },
        {
          heading: "4.3. Fin de siglo y Siglo XX (Modernismo, Gen. del 98, Gen. del 27 y Posguerra)",
          paragraphs: [
            "El <strong>Modernismo</strong> (Rubén Darío) busca la belleza sensorial y la musicalidad; la <strong>Generación del 98</strong> (Unamuno, Baroja, Azorín, Antonio Machado, Valle-Inclán) reflexiona con estilo sobrio sobre la decadencia de España. Tras las <strong>Vanguardias</strong> (Ramón Gómez de la Serna) y el <strong>Novecentismo</strong> (Juan Ramón Jiménez, Ortega y Gasset), la <strong>Generación del 27</strong> (Federico García Lorca, Rafael Alberti, Luis Cernuda, Pedro Salinas, Vicente Aleixandre) fusiona tradición popular y vanguardia. Tras la Guerra Civil destacan el teatro social y existencial (<strong>Buero Vallejo</strong>), la narrativa de posguerra (<strong>Camilo José Cela, Carmen Laforet, Miguel Delibes</strong>) y el auge de la narrativa hispanoamericana (<strong>Jorge Luis Borges, Julio Cortázar, Gabriel García Márquez</strong>)."
          ]
        }
      ],
      alerts: [
        "Claves rápidas: 98 = problema de España y estilo sobrio; Modernismo = evasión y musicalidad; 27 = síntesis de tradición popular (romancero, Góngora) + vanguardias (surrealismo)."
      ]
    }
  ],

  examBlocks: [
    {
      id: "4eso-len-b1",
      title: "Bloque 1. El Español de América y su Relación con el Andaluz",
      instructions: "Responde sobre el español atlántico, voseo, americanismos y norma panhispánica:",
      items: [
        { q: "Explica las razones históricas por las que los rasgos fónicos y gramaticales del andaluz influyeron decisivamente en el español de América.", sol: "Sevilla y Cádiz concentraron la salida de barcos y colonos durante los siglos XVI y XVII (Casa de Contratación), llevando consigo la norma meridional (seseo, yeísmo, aspiración de -s, uso de ustedes).", exp: "De ahí la estrecha unidad del llamado «español atlántico»." },
        { q: "Enumera cuatro rasgos fónicos compartidos entre el español atlántico (Andalucía y Canarias) y las zonas costeras americanas.", sol: "1) Seseo; 2) Yeísmo; 3) Aspiración o pérdida de -s implosiva; 4) Neutralización de -r/-l implosivas.", exp: "Especialmente visibles en las «tierras bajas» costeras y caribeñas." },
        { q: "Define qué es el voseo, señala en qué países hispanoamericanos tiene prestigio culto y conjuga en presente de indicativo el verbo tener y ser con vos.", sol: "Uso de «vos» en lugar de «tú» con formas verbales propias (agudas). Prestigio culto en Argentina, Uruguay y Paraguay (Río de la Plata). Presente: vos tenés, vos sos.", exp: "Rasgo plenamente aceptado en la norma culta rioplatense." },
        { q: "Explica el fenómeno gramatical del uso de ustedes en América y compáralo con Andalucía occidental y oriental.", sol: "En toda América se usa exclusivamente «ustedes» + verbo en 3.ª persona para el plural. En Andalucía occidental se usa «ustedes» (con 3.ª o 2.ª persona); en Andalucía oriental se mantiene «vosotros».", exp: "Ejemplo claro de convergencia entre andaluz occidental y América." },
        { q: "Identifica cinco indigenismos americanos incorporados al español general (procedentes del taíno, náhuatl o quechua).", sol: "Taíno: huracán, canoa, hamaca; Náhuatl: chocolate, tomate, aguacate, tiza; Quechua: patata/papa, cóndor, cancha.", exp: "Enriquecieron el léxico común de todo el mundo hispanohablante." },
        { q: "Relaciona cada americanismo con su equivalente peninsular: carro, computadora, celular, platicar, plata (dinero), chompa.", sol: "carro = coche; computadora = ordenador; celular = móvil; platicar = charlar/conversar; plata = dinero; chompa = jersey/chaqueta.", exp: "Variación léxica diatópica dentro del mismo idioma." },
        { q: "Explica qué es el spanglish y en qué zonas geográficas se produce este fenómeno de contacto lingüístico.", sol: "Modalidad híbrida nacida del contacto intenso entre español e inglés (préstamos, calcos y alternancia de código), especialmente en EE. UU. (frontera con México, California, Texas, Florida, Nueva York) y Puerto Rico.", exp: "Ejemplo típico: «parquear la troca»." },
        { q: "Indica qué institución coordina la norma panhispánica junto con la RAE (ASALE) y explica qué significa que el español sea una lengua pluricéntrica.", sol: "La ASALE (Asociación de Academias de la Lengua Española). Pluricéntrica significa que no existe una única norma culta central, sino varias normas cultas igual de legítimas en los distintos países.", exp: "Obras conjuntas: NGLE, Ortografía (2010), DLE." },
        { q: "Localiza los rasgos propios del español de América en: «Che, ¿vos sabés si mañana llegan ustedes en el colectivo de las ocho?».", sol: "Interjección «che» (rioplatense), voseo pronominal y verbal («vos sabés»), uso de «ustedes» como plural de confianza y americanismo léxico «colectivo» (= autobús).", exp: "Ejemplo característico del español rioplatense." },
        { q: "Redacta una breve reflexión sobre la unidad del idioma español dentro de su diversidad geográfica.", sol: "Pese a sus ricas variantes fónicas y léxicas, el español mantiene una extraordinaria cohesión gramatical y ortográfica que permite la comprensión mutua entre más de 500 millones de hablantes.", exp: "La diversidad enriquece la lengua sin romper su unidad." }
      ]
    },
    {
      id: "4eso-len-b2",
      title: "Bloque 2. Géneros Periodísticos, Publicidad y Ensayo",
      instructions: "Analiza géneros periodísticos, modalización, verificación informativa y opinión:",
      items: [
        { q: "Diferencia entre noticia, reportaje y crónica atendiendo a su objetividad, extensión y presencia de firma.", sol: "Noticia: objetiva, breve, generalmente sin firma. Reportaje: objetivo/investigación amplia, extenso y firmado. Crónica: híbrido (narra hechos cronológicamente + valoración personal), firmado por un corresponsal.", exp: "Tres pilares de la prensa escrita y digital." },
        { q: "Explica la estructura de pirámide invertida de una noticia y enumera las seis preguntas básicas (6 W) a las que responde el lead o entradilla.", sol: "Ordena la información de mayor a menor importancia. Las 6 W: qué (What), quién (Who), cuándo (When), dónde (Where), cómo (How) y por qué (Why).", exp: "Permite conocer lo esencial desde el primer párrafo." },
        { q: "Compara un editorial y una columna de opinión en cuanto a autoría, estilo y función ideológica.", sol: "Editorial: anónimo (sin firma), estilo serio e institucional, representa la línea ideológica del periódico. Columna: firmada por un colaborador, estilo personal y literario, expresa su opinión individual.", exp: "Ambos pertenecen a los géneros de opinión." },
        { q: "Identifica cuatro recursos persuasivos utilizados en los anuncios publicitarios (eslogan, estereotipos, funciones del lenguaje, figuras retóricas).", sol: "Eslogan breve y memorable; estereotipos aspiracionales; función apelativa (imperativos) y poética; figuras retóricas (metáfora, hipérbole, juegos de palabras).", exp: "Combinan código verbal y visual para persuadir." },
        { q: "Diferencia entre publicidad comercial y propaganda aportando un ejemplo de cada una.", sol: "Publicidad comercial busca vender un producto/servicio (anuncio de zapatillas). Propaganda busca difundir ideas políticas, sociales o conductas (campaña de la DGT o electoral).", exp: "Difieren en la finalidad: económica vs. ideológica/cívica." },
        { q: "Define el género literario del ensayo y cita tres grandes ensayistas españoles del siglo XX.", sol: "Prosa reflexiva, subjetiva, de estructura libre y voluntad estética sobre temas culturales o sociales. Ejemplos: José Ortega y Gasset, Miguel de Unamuno y María Zambrano.", exp: "También destacan Azorín o Gregorio Marañón." },
        { q: "Señala qué rasgos de subjetividad (modalización) aparecen en: «Es absolutamente lamentable que nadie asuma responsabilidades ante este desastre ecológico».", sol: "Adverbio intensificador («absolutamente»), adjetivo valorativo («lamentable»), sustantivo connotativo peyorativo («desastre») y modo subjuntivo («asuma»).", exp: "Muestran claramente la indignación del emisor." },
        { q: "Distingue entre información veraz, opinión fundada y desinformación (fake news), proponiendo tres criterios para verificar una noticia digital.", sol: "Información veraz: hechos comprobables; opinión fundada: juicio con argumentos; fake news: bulo deliberado. Criterios: 1) contrastar fuente y autoría; 2) comprobar fecha y datos originales; 3) verificar en medios fiables/fact-checkers.", exp: "Competencia mediática esencial en 4.º ESO." },
        { q: "Redacta un titular informativo y otro sensacionalista para un mismo hecho de actualidad escolar.", sol: "Informativo: «El IES amplía el horario de biblioteca hasta las 19:00». Sensacionalista: «¡Revolución total en el instituto: un cambio inesperado que dejará a todos sin palabras!».", exp: "El primero es objetivo y preciso; el segundo usa clickbait y exclamación." },
        { q: "Escribe un breve artículo de opinión (10 líneas) con tesis, dos argumentos y conclusión sobre la inteligencia artificial en la educación.", sol: "Estructura modelo: Tesis (la IA es útil si se usa con sentido crítico), Arg. 1 (personaliza el repaso y resuelve dudas al instante), Arg. 2 (riesgo de dependencia si sustituye el esfuerzo propio), Conclusión (educar en su uso ético y responsable).", exp: "Incluye conectores (En primer lugar, Sin embargo, En conclusión)." }
      ]
    },
    {
      id: "4eso-len-b3",
      title: "Bloque 3. Oraciones Yuxtapuestas y Coordinadas",
      instructions: "Indica si son yuxtapuestas o coordinadas y su subtipo exacto:",
      items: [
        { q: "Mis padres compraron las entradas y nosotros preparamos el equipaje.", sol: "Coordinada copulativa (nexo: y)", check: "coordinada copulativa", exp: "Suma dos proposiciones independientes mediante «y»." },
        { q: "¿Prefieres estudiar en la biblioteca o te quedas repasando en casa?", sol: "Coordinada disyuntiva (nexo: o)", check: "coordinada disyuntiva", exp: "Plantea alternancia o elección entre dos opciones." },
        { q: "El equipo jugó un gran partido, pero no consiguió marcar ningún gol.", sol: "Coordinada adversativa (nexo: pero)", check: "coordinada adversativa", exp: "Contrapone dos ideas (adversativa restrictiva)." },
        { q: "No solo entregó el proyecto a tiempo, sino que obtuvo la máxima nota.", sol: "Coordinada copulativa enfática / correlativa (no solo… sino que)", check: "coordinada copulativa", exp: "En la NGLE, «no solo… sino que» suma dos hechos (valor copulativo aditivo)." },
        { q: "Ese fármaco es analgésico, es decir, calma eficazmente el dolor.", sol: "Coordinada explicativa (nexo: es decir)", check: "coordinada explicativa", exp: "La segunda proposición aclara el significado de la primera." },
        { q: "Unos días lee novelas policiacas, otros días prefiere libros de historia.", sol: "Yuxtapuesta con valor distributivo (o coordinada distributiva)", check: "yuxtapuesta", exp: "Unidas por coma con elementos correlativos («unos días… otros días»)." },
        { q: "Llegó cansadísimo del viaje, se duchó rápido, se acostó enseguida.", sol: "Oración compuesta por yuxtaposición (tres proposiciones separadas por comas)", check: "yuxtapuesta", exp: "Ausencia de nexos explícitos entre las tres proposiciones." },
        { q: "Ni me llamó por teléfono ni respondió a ninguno de mis mensajes.", sol: "Coordinada copulativa (nexo correlativo negativo: ni… ni)", check: "coordinada copulativa", exp: "Suma dos proposiciones negativas." },
        { q: "Haz todos los ejercicios de repaso u obtendrás un mal resultado.", sol: "Coordinada disyuntiva (nexo: u, variante ante o-)", check: "coordinada disyuntiva", exp: "Se usa «u» en lugar de «o» para evitar cacofonía ante «obtendrás»." },
        { q: "No fuimos a la playa el domingo, sino que hicimos una ruta por la sierra.", sol: "Coordinada adversativa excluyente (nexo: sino que)", check: "coordinada adversativa", exp: "La segunda proposición corrige o sustituye a la primera negada." }
      ]
    },
    {
      id: "4eso-len-b4",
      title: "Bloque 4. Oraciones Subordinadas Sustantivas",
      instructions: "Delimita la subordinada sustantiva, sustitúyela por «eso» e indica su función sintáctica:",
      items: [
        { q: "Nos alegra muchísimo que hayáis aprobado todas las asignaturas.", sol: "Sub. Sust.: «que hayáis aprobado todas las asignaturas» → Función: Sujeto (Nos alegra eso / Nos alegran esas cosas)", check: "sujeto", exp: "Concuerda con «alegra» (si pasa a plural «esas cosas», el verbo cambia a «alegran»)." },
        { q: "El director confirmó ayer que las obras terminarán en septiembre.", sol: "Sub. Sust.: «que las obras terminarán en septiembre» → Función: CD (El director lo confirmó)", check: "CD", exp: "Sustituible por «eso» y por «lo»." },
        { q: "Dime inmediatamente quién ha dejado la puerta del laboratorio abierta.", sol: "Sub. Sust. interrogativa indirecta: «quién ha dejado la puerta del laboratorio abierta» → Función: CD (Dímelo)", check: "CD", exp: "Introducida por el pronombre interrogativo «quién» (que es sujeto dentro de la subordinada)." },
        { q: "Aún no sabemos si podremos asistir al concierto del próximo viernes.", sol: "Sub. Sust. interrogativa indirecta total: «si podremos asistir al concierto del próximo viernes» → Función: CD (No lo sabemos)", check: "CD", exp: "Introducida por la conjunción completiva «si»." },
        { q: "Mis amigos están muy orgullosos de haber ganado el torneo regional.", sol: "Sub. Sust. de infinitivo: «haber ganado el torneo regional» → Función: Término de prep. en CAdj («orgullosos de eso»)", check: "término de CAdj", exp: "Complementa al adjetivo «orgullosos» a través de la preposición «de»." },
        { q: "Confío plenamente en que tomes la decisión más acertada.", sol: "Sub. Sust.: «que tomes la decisión más acertada» → Función: Término de prep. en CRég («Confío en eso»)", check: "término de CRég", exp: "«Confiar en» rige la preposición «en» → CRég." },
        { q: "Tengo la firme esperanza de que todo se solucione pronto.", sol: "Sub. Sust.: «que todo se solucione pronto» → Función: Término de prep. en CN («esperanza de eso»)", check: "término de CN", exp: "Complementa al sustantivo «esperanza»." },
        { q: "Fumar perjudica gravemente la salud cardiovascular.", sol: "Sub. Sust. de infinitivo: «Fumar» → Función: Sujeto (Eso perjudica la salud)", check: "sujeto", exp: "Infinitivo sin nexo en función de sujeto." },
        { q: "Pregúntale al conserje dónde se celebra la reunión de delegados.", sol: "Sub. Sust. interrogativa indirecta: «dónde se celebra la reunión de delegados» → Función: CD (Pregúntaselo)", check: "CD", exp: "«Dónde» es adverbio interrogativo (CCL dentro de la subordinada)." },
        { q: "Me preocupa bastante que no hayas descansado suficiente esta semana.", sol: "Sub. Sust.: «que no hayas descansado suficiente esta semana» → Función: Sujeto (Me preocupa eso)", check: "sujeto", exp: "Concuerda con el verbo «preocupa»." }
      ]
    },
    {
      id: "4eso-len-b5",
      title: "Bloque 5. Subordinadas de Relativo (Adjetivas) y Construcciones Adverbiales",
      instructions: "Clasifica la subordinada e indica la función del relativo cuando proceda:",
      items: [
        { q: "La novela que me recomendaste en Navidad me ha parecido extraordinaria.", sol: "Sub. de relativo especificativa (CN de «novela»). Función del relativo «que»: CD (me la recomendaste).", check: "relativo especificativa", exp: "Sin comas; «que» sustituye a «la novela» como CD de «recomendaste»." },
        { q: "Los alumnos, que habían estudiado toda la semana, aprobaron sin dificultad.", sol: "Sub. de relativo explicativa (CN de «alumnos»). Función del relativo «que»: Sujeto.", check: "relativo explicativa", exp: "Va entre comas y «que» concuerda como sujeto de «habían estudiado»." },
        { q: "Visitamos el pueblo donde nació Federico García Lorca.", sol: "Sub. de relativo especificativa (CN de «pueblo»). Función del adverbio relativo «donde»: CCL.", check: "relativo especificativa", exp: "Antecedente expreso «pueblo» + adverbio relativo «donde» (= en el cual)." },
        { q: "La escritora cuya novela ganó el premio firmará ejemplares hoy.", sol: "Sub. de relativo especificativa (CN de «escritora»). «Cuya»: determinante posesivo relativo dentro del sujeto «cuya novela».", check: "relativo especificativa", exp: "«Cuya» indica posesión y concuerda con «novela»." },
        { q: "No pudimos salir de excursión porque cayó una tormenta torrencial.", sol: "Construcción subordinada causal (nexo: porque).", check: "causal", exp: "Expresa el motivo o causa real del hecho." },
        { q: "Te dejo mis apuntes de Sintaxis para que repases este fin de semana.", sol: "Construcción subordinada final (nexo: para que).", check: "final", exp: "Expresa el propósito o finalidad." },
        { q: "Aunque estaba lloviendo a cántaros, salimos a correr por el paseo marítimo.", sol: "Construcción subordinada concesiva (nexo: aunque).", check: "concesiva", exp: "Señala un obstáculo que no impide que se cumpla la principal." },
        { q: "Si terminas pronto los deberes, iremos al cine esta tarde.", sol: "Construcción subordinada condicional (nexo: si).", check: "condicional", exp: "Prótasis condicional + apódosis principal." },
        { q: "Hablaba tan deprisa que nadie entendía sus explicaciones.", sol: "Construcción consecutiva intensiva (estructura correlativa: tan… que).", check: "consecutiva", exp: "Expresa la consecuencia derivada de una intensidad." },
        { q: "Ya han dado las nueve, así que debemos entrar en clase inmediatamente.", sol: "Construcción ilativa (nexo: así que).", check: "ilativa", exp: "Introduce una consecuencia lógica tras pausa (coma)." }
      ]
    },
    {
      id: "4eso-len-b6",
      title: "Bloque 6. Educación Literaria: Siglos XVIII, XIX y XX",
      instructions: "Responde sobre la literatura española e hispanoamericana desde la Ilustración hasta el s. XX:",
      items: [
        { q: "Explica las características del teatro neoclásico a partir de El sí de las niñas de Leandro Fernández de Moratín.", sol: "Respeto estricto a las tres unidades (acción, lugar y tiempo), verosimilitud, separación de lo trágico y lo cómico y finalidad didáctica (crítica a los matrimonios concertados).", exp: "Obra cumbre de la comedia neoclásica (1806)." },
        { q: "Enumera cinco rasgos esenciales del Romanticismo y ejemplifícalos con autores españoles del siglo XIX.", sol: "1) Subjetivismo y yo lírico (Bécquer); 2) Libertad y rebeldía (Espronceda); 3) Naturaleza atormentada y misterio (Duque de Rivas, Zorrilla); 4) Evasión histórica/medieval; 5) Crítica social y costumbrismo (Larra).", exp: "Reacción apasionada frente a la razón neoclásica." },
        { q: "Compara la poesía romántica exaltada de José de Espronceda con la poesía intimista de Gustavo Adolfo Bécquer.", sol: "Espronceda: tono grandilocuente, polimetría, personajes marginales rebeldes (Canción del pirata). Bécquer: poesía breve, sobria, musical, asonante e intimista (Rimas) sobre el amor, el desengaño y la creación poética.", exp: "Romanticismo pleno vs. Posromanticismo." },
        { q: "Define el Realismo y el Naturalismo destacando las obras maestras de Galdós, Clarín y Emilia Pardo Bazán.", sol: "Realismo: retrato objetivo y minucioso de la burguesía (Galdós: Fortunata y Jacinta; Clarín: La Regenta). Naturalismo: extrema el realismo añadiendo determinismo biológico y ambiental (Emilia Pardo Bazán: Los pazos de Ulloa).", exp: "Narrativa hegemónica de la segunda mitad del s. XIX." },
        { q: "Contrasta el Modernismo (Rubén Darío) y la Generación del 98 (Unamuno, Baroja, Azorín, Machado) en temas y estilo.", sol: "Modernismo: esteticismo, cosmopolitismo, exotismo, sensorialidad y ritmo brillante. Gen. del 98: preocupación existencial y por la crisis de España (Castilla), estilo sobrio, antirretórico y reflexivo.", exp: "Dos respuestas literarias a la crisis de fin de siglo (1898)." },
        { q: "Explica la evolución poética de Antonio Machado desde Soledades hasta Campos de Castilla.", sol: "En Soledades (1903/1907) predomina el simbolismo intimista (el tiempo, la nostalgia, la tarde). En Campos de Castilla (1912) se abre al paisaje castellano y a la reflexión crítica sobre España (estética del 98).", exp: "Culmina con Nuevas canciones y poesía de guerra." },
        { q: "Analiza cómo la Generación del 27 (Lorca, Alberti, Cernuda, Salinas) logra sintetizar la tradición popular y las vanguardias.", sol: "Combinan metros y motivos tradicionales (romance, cancionero, Góngora) con imágenes audaces y libertad asociativa de las vanguardias (especialmente el surrealismo: Poeta en Nueva York, Romancero gitano).", exp: "Equilibrio entre lo culto/vanguardista y lo popular." },
        { q: "Explica el simbolismo trágico de La casa de Bernarda Alba de Federico García Lorca.", sol: "Conflicto entre autoridad tiránica (Bernarda, el bastón, el luto, los muros blancos) y deseo de libertad/pasión (Adela, el caballo garañón, el vestido verde, el calor asfixiante), que desemboca en tragedia.", exp: "Obra maestra del teatro trágico lorquiano (1936)." },
        { q: "Resume las tendencias de la novela española de posguerra citando La familia de Pascual Duarte (Cela), Nada (Laforet) y Cinco horas con Mario (Delibes).", sol: "Años 40: tremendismo (La familia de Pascual Duarte) y novela existencial (Nada). Años 50: realismo social. Años 60: renovación experimental y monólogo interior (Cinco horas con Mario).", exp: "Evolución desde el dolor existencial hasta la experimentación formal." },
        { q: "Explica qué fue el Boom de la narrativa hispanoamericana y qué es el realismo mágico en Cien años de soledad de Gabriel García Márquez.", sol: "El Boom (años 60-70) supuso la proyección mundial de narradores hispanoamericanos (Borges, Cortázar, García Márquez, Vargas Llosa). El realismo mágico integra elementos fantásticos con total naturalidad en la vida cotidiana de Macondo.", exp: "Novela clave de la literatura universal del siglo XX." }
      ]
    }
  ]
};
