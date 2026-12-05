import { buildUdeaQuestion as q } from "./build-question";

/** Examen real de admisión UdeA · preguntas 11–20 (clave Método Q). */
export const UDEA_EXAMEN_REAL_11_20 = [
  q({
    id: "udea-real-11",
    examArea: "ORTOPEDIA",
    topic: "TENOSINOVITIS INFECCIOSA DE LOS FLEXORES",
    difficulty: "medium",
    tags: ["examen-real", "mano"],
    statement:
      "Hombre de 45 años quien sufrió una lesión punzante en la base del cuarto dedo derecho 48 horas antes. Presenta dolor intenso a la extensión de la articulación interfalángica proximal y edema y eritema a lo largo del dedo hasta la región medio palmar. ¿Cuáles de los siguientes son el diagnóstico más probable y el tratamiento inicial más adecuado?",
    options: [
      [
        "Absceso subcutáneo; drenaje quirúrgico y antibióticos orales",
        "El absceso es una colección localizada y fluctuante; aquí el compromiso sigue la vaina de todo el dedo hasta la palma.",
      ],
      [
        "Celulitis; antibióticos tópicos y férula de inmovilización",
        "La celulitis no causa dolor intenso a la extensión pasiva, y los antibióticos tópicos no tratan infecciones profundas.",
      ],
      [
        "Infección superficial; antibióticos orales y observación",
        "Subestimar la infección de la vaina lleva a necrosis tendinosa y rigidez del dedo.",
      ],
      ["Tenosinovitis infecciosa; antibióticos intravenosos y desbridamiento quirúrgico"],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ortopedia porque evalúa la tenosinovitis infecciosa de los flexores.\n\nLa clave no es la celulitis.\nLa clave es:\nHerida punzante en un dedo con dolor a la extensión pasiva y edema que sigue la vaina hasta la palma = tenosinovitis infecciosa (signos de Kanavel): antibióticos IV y drenaje quirúrgico.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 45 años.\n- Herida punzante.\n- Cuarto dedo.\n- 48 horas.\n- Dolor a la extensión.\n- Edema y eritema del dedo.\n- Extensión a la palma.\n\nEsto corresponde a:\nTenosinovitis infecciosa de los flexores.\n\nRecordemos los signos de Kanavel:\n• Dedo en flexión.\n• Edema fusiforme.\n• Dolor a la palpación de la vaina.\n• Dolor a la extensión pasiva (el más sensible).\n• S. aureus.\n\nPor lo tanto:\nAntibióticos IV y cirugía.\n\n¿Por qué la opción D es la respuesta correcta?\nEvita la necrosis del tendón y la rigidez.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no hay colección subcutánea; la infección está en la vaina.\n- Opción B: los antibióticos tópicos no llegan a la vaina.\n- Opción C: no es superficial y la vía oral es insuficiente.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Dedo rojo = celulitis.\"\nPero el examen exige priorizar:\nLa vaina.\nEl dato decisivo es:\nDolor a la extensión.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Kanavel.\n2. Antibióticos IV.\n3. Cirugía.\n4. Lavado de la vaina.\n5. Rehabilitación.\n\nPerlas de examen\n✅ Kanavel.\n✅ Extensión pasiva.\n✅ Edema fusiforme.\n✅ Urgencia quirúrgica.\n✅ S. aureus.\n\nReferencias\n• Green's Operative Hand Surgery.\n• Campbell. Cirugía ortopédica.\n• Mandell. Enfermedades infecciosas.",
    correct: "D",
    explanation:
      "Signos de Kanavel: (1) dedo en semiflexión, (2) edema fusiforme simétrico, (3) dolor a lo largo de la vaina flexora y (4) dolor intenso a la extensión pasiva (el más sensible). Herida punzante en la cara volar + estos signos = tenosinovitis infecciosa del flexor.\n\nEs una urgencia quirúrgica: antibiótico intravenoso (cubrir S. aureus y estreptococo; considerar SAMR) y lavado/desbridamiento de la vaina. Solo en presentaciones muy tempranas (<24–48 h) se intenta antibiótico IV con vigilancia estricta.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, dedo hinchado entero que grita cuando lo estiras = Kanavel. Va a quirófano con antibiótico IV.",
    keyPoints: [
      "Signos de Kanavel: flexión, edema fusiforme, dolor en la vaina y a la extensión pasiva.",
      "Tratamiento: antibiótico IV + lavado quirúrgico de la vaina.",
      "Complicación: necrosis tendinosa y diseminación a espacios palmares.",
    ],
  }),
  q({
    id: "udea-real-12",
    examArea: "PEDIATRÍA",
    topic: "LABIO Y PALADAR HENDIDO",
    difficulty: "easy",
    tags: ["examen-real", "cirugia-plastica"],
    statement:
      "Recién nacido en casa a quien traen a evaluación porque le identifican un defecto en el labio. Examen físico: fisura labiopalatina unilateral completa. Los padres solicitan orientación sobre el momento en que le deben realizar la cirugía. ¿Cuál de los siguientes es el mejor momento para realizar la reparación quirúrgica para optimizar los resultados funcionales y estéticos?",
    options: [
      [
        "A los 12 meses de edad",
        "Alrededor de los 9–12 meses se cierra el paladar (antes del desarrollo del habla), no el labio.",
      ],
      ["A los 3 meses de edad"],
      [
        "A los 6 meses de edad",
        "Esperar más allá de los 3 meses no mejora el resultado del labio y retrasa la reparación estética y funcional.",
      ],
      [
        "En ese momento",
        "La cirugía neonatal inmediata tiene más riesgo anestésico y peores resultados; primero se optimiza la alimentación y el ortopédico prequirúrgico.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa el momento de la queiloplastia.\n\nLa clave no es operar ya.\nLa clave es:\nLabio hendido = queiloplastia alrededor de los 3 meses (regla de los 10: 10 semanas, 10 libras, Hb 10); el paladar se repara alrededor de los 9-12 meses, antes del lenguaje.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Recién nacido.\n- Fisura labiopalatina unilateral completa.\n- Padres preguntan cuándo operar.\n\nEsto corresponde a:\nFisura labiopalatina.\n\nRecordemos:\n• Labio: 3 meses.\n• Paladar: 9-12 meses.\n• Alimentación con biberones especiales.\n• Equipo multidisciplinario.\n• Injerto alveolar: 8-11 años.\n\nPor lo tanto:\n3 meses.\n\n¿Por qué la opción B es la respuesta correcta?\nEl niño tolera mejor la anestesia y los tejidos son más fáciles de manejar.\n\n¿Por qué fallan las otras opciones?\n- Opción A: a los 12 meses se repara el paladar, no el labio.\n- Opción C: a los 6 meses se retrasa sin beneficio.\n- Opción D: el recién nacido tiene mayor riesgo anestésico.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Mientras antes, mejor.\"\nPero el examen exige priorizar:\nLa seguridad anestésica.\nEl dato decisivo es:\nRegla de los 10.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Alimentación.\n2. Equipo.\n3. Labio a los 3 meses.\n4. Paladar a los 9-12 meses.\n5. Fonoaudiología.\n\nPerlas de examen\n✅ Regla de los 10.\n✅ Labio a los 3 meses.\n✅ Paladar antes del año.\n✅ Otitis media.\n✅ Equipo multidisciplinario.\n\nReferencias\n• American Cleft Palate-Craniofacial Association Parameters (2018).\n• Nelson. Tratado de pediatría.\n• Grabb y Smith. Cirugía plástica.",
    correct: "B",
    explanation:
      "Secuencia habitual del manejo de la fisura labiopalatina:\n• Queiloplastia (labio): ~3 meses — 'regla de los 10': 10 semanas, 10 libras, hemoglobina 10 g/dL.\n• Palatoplastia: 9–12 meses, antes de que el niño empiece a hablar.\n• Injerto óseo alveolar: 7–11 años (dentición mixta).\n• Rinoplastia/ortognática: tras el crecimiento.\nMientras tanto: alimentación con biberones especiales, ortopedia prequirúrgica (moldeamiento nasoalveolar) y manejo multidisciplinario.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, regla de los 10 para el labio (~3 meses) y el paladar antes del año para que hable bien.",
    keyPoints: [
      "Labio: ~3 meses (regla de los 10).",
      "Paladar: 9–12 meses, antes del habla.",
      "Injerto alveolar: dentición mixta (7–11 años).",
    ],
  }),
  q({
    id: "udea-real-13",
    examArea: "CIRUGÍA",
    topic: "FRACTURA DE MANDÍBULA",
    difficulty: "hard",
    tags: ["examen-real", "trauma-facial", "cirugia-plastica"],
    statement:
      "Hombre de 30 años, consulta al servicio de urgencias tras recibir un golpe directo en la mandíbula durante un partido de fútbol. Refiere dolor y dificultad para la apertura oral. Examen físico: trismus, maloclusión y equimosis en el piso de la boca. Radiografías oblicuas de mandíbula y Towne invertida: fractura del ángulo mandibular derecho, favorable, sin desplazamiento significativo. ¿Cuál de las siguientes es la conducta más apropiada?",
    options: [
      ["Administrar antibióticos y analgesia, con remisión para tratamiento quirúrgico diferido"],
      [
        "Ordenar analgésico, dieta líquida estricta y seguimiento ambulatorio con cirujano plástico",
        "Omite el antibiótico: la fractura del ángulo con dientes en el trazo se considera abierta a la cavidad oral, y la maloclusión exige fijación.",
      ],
      [
        "Ordenar tratamiento con analgesia y reposo mandibular",
        "Con maloclusión no basta el reposo; además, falta la cobertura antibiótica de una fractura abierta a boca.",
      ],
      [
        "Realizar reducción cerrada con fijación intermaxilar inmediata",
        "La fijación no es una urgencia inmediata; además, el ángulo se trata preferiblemente con reducción abierta y osteosíntesis, de forma diferida y programada.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía maxilofacial porque evalúa la fractura de mandíbula.\n\nLa clave no es la fijación inmediata en urgencias.\nLa clave es:\nFractura de ángulo mandibular con equimosis del piso de la boca = fractura abierta a la cavidad oral: antibiótico, analgesia y remisión para tratamiento quirúrgico diferido (reducción abierta y fijación interna).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 30 años.\n- Golpe en la mandíbula.\n- Dolor.\n- Trismus.\n- Maloclusión.\n- Equimosis del piso de la boca.\n- Fractura de ángulo favorable.\n- Sin desplazamiento significativo.\n\nEsto corresponde a:\nFractura del ángulo mandibular.\n\nRecordemos:\n• Equimosis del piso de la boca: signo de fractura mandibular.\n• Fracturas con dientes: abiertas a la boca.\n• Antibiótico profiláctico.\n• Maloclusión: indicación de corrección.\n• Fijación interna diferida.\n\nPor lo tanto:\nAntibiótico y remisión.\n\n¿Por qué la opción A es la respuesta correcta?\nPreviene la infección y asegura la corrección de la oclusión.\n\n¿Por qué fallan las otras opciones?\n- Opción B: omite el antibiótico en una fractura abierta a la boca.\n- Opción C: la maloclusión no se corrige con reposo.\n- Opción D: la fijación se hace de forma programada por el especialista.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"No está desplazada = manejo conservador.\"\nPero el examen exige priorizar:\nLa maloclusión.\nEl dato decisivo es:\nEquimosis del piso de la boca.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Vía aérea.\n2. Radiografía.\n3. Antibiótico.\n4. Analgesia.\n5. Cirugía diferida.\n\nPerlas de examen\n✅ Equimosis sublingual.\n✅ Maloclusión.\n✅ Fractura abierta.\n✅ Antibiótico.\n✅ Fijación interna.\n\nReferencias\n• AO Surgery Reference: Mandible Fractures.\n• Peterson. Cirugía oral y maxilofacial.\n• Sabiston. Tratado de cirugía.",
    correct: "A",
    explanation:
      "Las fracturas mandibulares que comprometen el área dentada (ángulo con tercer molar, cuerpo, sínfisis) se consideran abiertas a la cavidad oral: requieren antibiótico (p. ej. ampicilina-sulbactam o clindamicina) y analgesia.\n\nLa maloclusión indica que la fractura altera la oclusión y debe fijarse: el estándar en el ángulo es reducción abierta y fijación interna (placa de Champy), de manera programada (idealmente en los primeros días). La equimosis del piso de la boca es un signo clásico de fractura mandibular.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, fractura de mandíbula con dientes = fractura abierta → antibiótico. Si muerde mal, necesita cirugía; no se resuelve con reposo.",
    keyPoints: [
      "Fractura mandibular en zona dentada = fractura abierta → antibiótico.",
      "Maloclusión → indicación de reducción y fijación.",
      "Ángulo: osteosíntesis programada (placa de Champy).",
    ],
  }),
  q({
    id: "udea-real-14",
    examArea: "ORTOPEDIA",
    topic: "LESIÓN DEL PLEXO BRAQUIAL",
    difficulty: "hard",
    tags: ["examen-real", "trauma", "nervio-periferico"],
    statement:
      "Hombre de 32 años, acude al servicio de urgencias después de un accidente de tránsito. Examen físico: hombro derecho caído, incapacidad para abducir el brazo y flexionar el codo, pérdida de la sensibilidad táctil en la cara lateral del brazo. Radiografía: sin fracturas. ¿Cuál de las siguientes es la conducta más adecuada?",
    options: [
      [
        "Cirugía exploratoria de emergencia",
        "La exploración inmediata se reserva para heridas penetrantes limpias o lesión vascular asociada, no para la tracción cerrada.",
      ],
      ["Evaluación quirúrgica diferida y electromiografía a las 3 semanas"],
      [
        "Fisioterapia temprana y analgésicos",
        "La fisioterapia se da, pero sin estudio electrofisiológico ni seguimiento quirúrgico se pierde la ventana para reconstruir (ideal antes de 3–6 meses).",
      ],
      [
        "Inmovilización y electromiografía",
        "La EMG inmediata no sirve: la degeneración walleriana tarda ~3 semanas en manifestarse; la inmovilización prolongada causa rigidez.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ortopedia porque evalúa la lesión del plexo braquial.\n\nLa clave no es la cirugía de emergencia.\nLa clave es:\nTrauma cerrado con hombro caído, sin abducción ni flexión del codo y anestesia lateral del brazo = lesión del tronco superior (C5-C6, Erb): electromiografía a las 3-4 semanas y evaluación quirúrgica diferida.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 32 años.\n- Accidente de tránsito.\n- Hombro caído.\n- Sin abducción.\n- Sin flexión del codo.\n- Anestesia lateral del brazo.\n- Sin fracturas.\n\nEsto corresponde a:\nLesión del plexo braquial superior (C5-C6).\n\nRecordemos:\n• C5-C6: Erb (hombro y bíceps).\n• C8-T1: Klumpke (mano).\n• EMG: útil a partir de 3 semanas (degeneración walleriana).\n• Cirugía: 3-6 meses si no hay recuperación.\n• Abierta o con lesión vascular: exploración temprana.\n\nPor lo tanto:\nEMG a las 3 semanas.\n\n¿Por qué la opción B es la respuesta correcta?\nLa EMG temprana es falsamente normal; a las 3 semanas define la lesión.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la cirugía urgente se reserva para heridas abiertas o lesión vascular.\n- Opción C: omite el estudio que define el pronóstico y la cirugía.\n- Opción D: la EMG inmediata no muestra la denervación.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Parálisis = operar ya.\"\nPero el examen exige priorizar:\nEl tiempo de la EMG.\nEl dato decisivo es:\nTrauma cerrado.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Examen.\n2. Descartar fractura y lesión vascular.\n3. Rehabilitación.\n4. EMG a 3-4 semanas.\n5. Cirugía si no recupera.\n\nPerlas de examen\n✅ Erb C5-C6.\n✅ Klumpke C8-T1.\n✅ EMG a 3 semanas.\n✅ Cirugía a 3-6 meses.\n✅ Walleriana.\n\nReferencias\n• Campbell. Cirugía ortopédica.\n• Green's Operative Hand Surgery.\n• Rockwood y Green. Fracturas en el adulto.",
    correct: "B",
    explanation:
      "Lesión del tronco superior del plexo braquial (C5–C6, tipo Erb) por tracción cerrada: falla de abducción (deltoides, supraespinoso) y flexión del codo (bíceps), anestesia en la cara lateral del brazo.\n\nManejo: fisioterapia para mantener arcos de movimiento, y estudio electrodiagnóstico (EMG/velocidades de conducción) a las 3–4 semanas, cuando ya se ve la denervación. Si no hay recuperación clínica o electromiográfica, se reconstruye (neurólisis, injertos, transferencias nerviosas) idealmente antes de 3–6 meses. La RM ayuda a detectar avulsiones radiculares.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, la EMG antes de 3 semanas sale 'mentirosa'. Tracción cerrada = esperar, rehabilitar y estudiar a las 3 semanas.",
    keyPoints: [
      "C5–C6: no abduce el hombro ni flexiona el codo; anestesia lateral del brazo.",
      "EMG útil a las 3–4 semanas (degeneración walleriana).",
      "Sin recuperación → cirugía antes de 3–6 meses.",
    ],
  }),
  q({
    id: "udea-real-15",
    examArea: "GINECOBSTETRICIA",
    topic: "COLESTASIS INTRAHEPÁTICA DEL EMBARAZO",
    difficulty: "easy",
    tags: ["examen-real", "dermatosis-embarazo"],
    statement:
      "Mujer de 25 años. Primigestante en el tercer trimestre. Comenzó con prurito intenso en las palmas y las plantas que luego se generalizó. Sin lesiones primarias en piel. ¿Cuál de los siguientes es el diagnóstico más probable?",
    options: [
      ["Colestasis intrahepática del embarazo"],
      [
        "Erupción atópica del embarazo",
        "Suele iniciar antes (primer y segundo trimestre) con lesiones eccematosas o papulares en flexuras.",
      ],
      [
        "Penfigoide gestacional",
        "Inicia con pápulas y placas urticariformes periumbilicales que evolucionan a ampollas: sí hay lesiones primarias.",
      ],
      [
        "Prurigo simple del embarazo",
        "Presenta pápulas excoriadas en superficies extensoras, no prurito aislado sin lesiones.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa las dermatosis del embarazo.\n\nLa clave no es la erupción atópica.\nLa clave es:\nPrurito intenso que empieza en palmas y plantas en el tercer trimestre, sin lesiones primarias = colestasis intrahepática del embarazo: medir ácidos biliares.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 25 años.\n- Primigestante.\n- Tercer trimestre.\n- Prurito en palmas y plantas.\n- Luego generalizado.\n- Sin lesiones primarias.\n\nEsto corresponde a:\nColestasis intrahepática del embarazo.\n\nRecordemos:\n• Prurito sin lesiones, de predominio nocturno.\n• Ácidos biliares mayores de 10.\n• Riesgo fetal: muerte, prematuridad, meconio.\n• Ácido ursodesoxicólico.\n• Parto a las 36-39 semanas según ácidos biliares.\n\nPor lo tanto:\nColestasis.\n\n¿Por qué la opción A es la respuesta correcta?\nSin lesiones primarias y en palmas y plantas es su forma típica.\n\n¿Por qué fallan las otras opciones?\n- Opción B: la erupción atópica tiene lesiones eccematosas y empieza antes.\n- Opción C: el penfigoide da pápulas y ampollas periumbilicales.\n- Opción D: el prurigo tiene pápulas excoriadas.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Prurito en el embarazo = normal.\"\nPero el examen exige priorizar:\nEl riesgo fetal.\nEl dato decisivo es:\nPalmas y plantas sin lesiones.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Ácidos biliares.\n3. Transaminasas.\n4. Ursodesoxicólico.\n5. Parto programado.\n\nPerlas de examen\n✅ Palmas y plantas.\n✅ Sin lesiones.\n✅ Ácidos biliares.\n✅ Ursodesoxicólico.\n✅ Riesgo de muerte fetal.\n\nReferencias\n• RCOG Green-top Guideline No. 43: Intrahepatic Cholestasis of Pregnancy (2022).\n• SMFM Consult Series: Intrahepatic Cholestasis of Pregnancy (2021).\n• Williams. Obstetricia.",
    correct: "A",
    explanation:
      "Prurito sin lesiones primarias (solo excoriaciones secundarias), de predominio palmoplantar y nocturno, en el tercer trimestre = colestasis intrahepática del embarazo.\n\nDiagnóstico: ácidos biliares séricos >10 µmol/L (y transaminasas elevadas). Riesgo fetal: muerte fetal, parto pretérmino, meconio; el riesgo sube con ácidos biliares ≥100 µmol/L. Tratamiento: ácido ursodesoxicólico y terminación del embarazo según el nivel de ácidos biliares (36–39 semanas). Desaparece tras el parto.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, piquiña en palmas y plantas sin brotes en el tercer trimestre: pide ácidos biliares. La que arriesga es el bebé.",
    keyPoints: [
      "Prurito palmoplantar sin lesiones primarias en el 3.er trimestre.",
      "Ácidos biliares >10 µmol/L confirman.",
      "Ácido ursodesoxicólico y terminación según ácidos biliares.",
    ],
  }),
  q({
    id: "udea-real-16",
    examArea: "SALUD PÚBLICA",
    topic: "INTERPRETACIÓN DEL VALOR P",
    difficulty: "medium",
    tags: ["examen-real", "epidemiologia", "bioestadistica"],
    statement:
      "Un ensayo clínico, doble ciego, aleatorizado y controlado con placebo con asignación 1:1, evaluó el efecto de tirzepatida sobre la muerte por causas cardiovasculares en pacientes con insuficiencia cardiaca. Se encontró una disminución en la frecuencia de muerte por causas cardiovasculares en el grupo de tirzepatida en comparación con el placebo, resultado con un valor p de 0.03. ¿Cuál de los siguientes enunciados es la interpretación correcta de este resultado?",
    options: [
      [
        "El fármaco sí es efectivo porque el valor p es menor a 0.05",
        "Un p <0,05 indica significancia estadística, no prueba la eficacia ni dice nada del tamaño o la relevancia clínica del efecto.",
      ],
      ["El valor p no prueba que el fármaco sea la causa de la reducción de la muerte"],
      [
        "Existe una probabilidad del 97% de que el fármaco sea efectivo",
        "Error clásico: el valor p no es la probabilidad de que la hipótesis sea verdadera.",
      ],
      [
        "No existe evidencia en contra de la hipótesis nula del estudio",
        "Al contrario: un p de 0,03 sí aporta evidencia en contra de la hipótesis nula (permite rechazarla con α = 0,05).",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de epidemiología porque evalúa la interpretación del valor p.\n\nLa clave no es \"p menor de 0,05 = funciona\".\nLa clave es:\nEl valor p es la probabilidad de obtener un resultado igual o más extremo si la hipótesis nula fuera cierta; no prueba causalidad ni da la probabilidad de que el fármaco funcione.\n\n¿Qué está ocurriendo realmente?\nEl estudio presenta:\n- Ensayo aleatorizado.\n- Doble ciego.\n- Placebo.\n- Tirzepatida.\n- Menos muertes cardiovasculares.\n- p = 0,03.\n\nEsto corresponde a:\nResultado estadísticamente significativo.\n\nRecordemos:\n• p: compatibilidad de los datos con H0.\n• No es probabilidad de que H0 sea cierta.\n• No mide el tamaño del efecto.\n• Usar intervalos de confianza.\n• Significancia no es relevancia clínica.\n\nPor lo tanto:\nEl p no prueba causalidad.\n\n¿Por qué la opción B es la respuesta correcta?\nDescribe el límite real del valor p.\n\n¿Por qué fallan las otras opciones?\n- Opción A: el valor p no demuestra efectividad por sí solo.\n- Opción C: el valor p no es la probabilidad de que el fármaco funcione.\n- Opción D: p = 0,03 sí es evidencia en contra de la hipótesis nula.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"p de 0,03 = 97 % de que funciona.\"\nPero el examen exige priorizar:\nLa definición.\nEl dato decisivo es:\nEl p asume H0 cierta.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Hipótesis nula.\n2. Valor p.\n3. Intervalo de confianza.\n4. Tamaño del efecto.\n5. Relevancia clínica.\n\nPerlas de examen\n✅ p no es probabilidad de H0.\n✅ p no es causalidad.\n✅ Intervalos de confianza.\n✅ Error tipo I.\n✅ Relevancia clínica.\n\nReferencias\n• Wasserstein RL, Lazar NA. ASA Statement on p-Values (2016).\n• Greenland S, et al. Eur J Epidemiol (2016).\n• Gordis. Epidemiología.",
    correct: "B",
    explanation:
      "El valor p es la probabilidad de observar un resultado igual o más extremo que el obtenido SI la hipótesis nula fuera cierta. p = 0,03 significa que, sin efecto real, un resultado así ocurriría el 3% de las veces: hay evidencia para rechazar H0 con α = 0,05.\n\nLo que NO significa: que haya 97% de probabilidad de que el fármaco funcione, ni que el efecto sea grande o clínicamente importante, ni que esté 'probada' la causalidad. Para eso se miran el tamaño del efecto, el intervalo de confianza, la validez del diseño y la replicación (declaración de la ASA sobre el valor p).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, el valor p no prueba nada: solo dice qué tan raro sería tu resultado si el fármaco no sirviera.",
    keyPoints: [
      "Valor p = P(datos igual o más extremos | H0 cierta).",
      "No es la probabilidad de que H1 sea verdadera.",
      "Significancia estadística ≠ relevancia clínica ni prueba causal.",
    ],
  }),
  q({
    id: "udea-real-17",
    examArea: "GINECOBSTETRICIA",
    topic: "QUISTE SIMPLE DE OVARIO",
    difficulty: "hard",
    tags: ["examen-real", "masa-anexial"],
    statement:
      "Mujer de 32 años, consulta por dolor pélvico poco intenso, intermitente, sin otros síntomas asociados. Ecografía transvaginal: quiste simple de 8 cm en ovario izquierdo, útero y ovario derecho normales. Marcadores tumorales (entre paréntesis el valor de referencia): Ca 125: 24 UI/ml (<35UI/ml), antígeno carcinoembrionario: 1.18 ng/ml (<5 ng/ml), alfafetoproteína: 0.15 UI/mL (<5 UI/mL), deshidrogenasa láctica: 180 UI/L (<350 UI/L), βHCG: 0.02 mUI/mL (0 – 5 mUI/mL). ¿Cuál de las siguientes es la conducta más adecuada?",
    options: [
      [
        "Cirugía electiva para resección del quiste de ovario",
        "En una premenopáusica, un quiste simple <10 cm con marcadores normales tiene riesgo de malignidad casi nulo; la cirugía se reserva si persiste, crece o da síntomas importantes.",
      ],
      [
        "Cirugía inmediata para resección del quiste de ovario",
        "La cirugía urgente es para torsión o ruptura con hemoperitoneo; el dolor es leve e intermitente.",
      ],
      [
        "Tomografía de abdomen y pelvis para caracterizar mejor la lesión",
        "La TC no caracteriza mejor que la ecografía las lesiones anexiales; si hiciera falta otra imagen, sería la resonancia.",
      ],
      ["Vigilancia con ecografía transvaginal cada 3 meses esperando involución"],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ginecología porque evalúa el quiste ovárico simple.\n\nLa clave no es la cirugía.\nLa clave es:\nMujer premenopáusica con quiste simple unilocular menor de 10 cm, marcadores normales y pocos síntomas = probablemente funcional y benigno: vigilancia ecográfica.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 32 años.\n- Dolor leve intermitente.\n- Quiste simple de 8 cm.\n- Ca 125 normal.\n- AFP, LDH y βHCG normales.\n\nEsto corresponde a:\nQuiste simple benigno.\n\nRecordemos:\n• Simple: anecoico, pared delgada, sin tabiques.\n• Premenopausia: casi siempre funcional.\n• Menos de 10 cm: vigilar.\n• Cirugía: mayor de 10 cm, crece, síntomas o signos de malignidad.\n• Riesgo de torsión si es grande.\n\nPor lo tanto:\nVigilancia.\n\n¿Por qué la opción D es la respuesta correcta?\nLa mayoría involuciona sola.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no hay indicación de cirugía electiva en un quiste simple asintomático menor de 10 cm.\n- Opción B: no hay urgencia ni signos de torsión.\n- Opción C: la ecografía es mejor que la TAC para caracterizar el ovario.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"8 cm = grande = operar.\"\nPero el examen exige priorizar:\nLas características.\nEl dato decisivo es:\nSimple y marcadores normales.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Ecografía.\n2. Marcadores.\n3. Clasificar (IOTA, O-RADS).\n4. Vigilancia.\n5. Cirugía si persiste o crece.\n\nPerlas de examen\n✅ Quiste simple.\n✅ Premenopausia.\n✅ Menos de 10 cm.\n✅ Ecografía.\n✅ O-RADS.\n\nReferencias\n• ACOG Practice Bulletin No. 174: Adnexal Masses (2016).\n• O-RADS US Risk Stratification (2020).\n• Berek y Novak. Ginecología.",
    correct: "D",
    explanation:
      "Quiste simple (unilocular, anecoico, pared delgada, sin componente sólido ni flujo) en mujer premenopáusica = O-RADS 2 (riesgo de malignidad <1%). Con marcadores normales (incluidos los de células germinales por la edad), el manejo es expectante: la mayoría son funcionales y desaparecen.\n\nO-RADS/ACOG: quistes simples entre 5 y <10 cm en premenopáusicas → control ecográfico (8–12 semanas). Se opera si persiste o crece, si llega a ≥10 cm, si aparecen componentes sólidos o si hay complicación (torsión, ruptura). Advertir a la paciente los signos de torsión.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, quiste simple en mujer joven con marcadores normales: se vigila. La mayoría se van solos.\n\n*Clave elaborada por el equipo Método Q (el examen no trae respuestas).*",
    keyPoints: [
      "Quiste simple premenopáusico <10 cm = O-RADS 2 → vigilancia.",
      "Operar si persiste, crece, ≥10 cm, tiene sólido o se complica.",
      "Imagen complementaria: resonancia, no tomografía.",
    ],
  }),
  q({
    id: "udea-real-18",
    examArea: "GINECOBSTETRICIA",
    topic: "ENDOMETRIOMA EN LA PERIMENOPAUSIA",
    difficulty: "hard",
    tags: ["examen-real", "masa-anexial"],
    statement:
      "Mujer 48 años, asintomática, en control de riesgo cardiovascular. Revisión por sistemas y antecedentes negativos. Examen físico: masa de 7 cm en hipogastrio, resto normal. Ecografía transvaginal: imagen sugestiva de endometrioma. Marcadores tumorales (entre paréntesis el valor de referencia): Ca 125: 40 UI/ml (<35 UI/ml), antígeno carcinoembrionario: 1.05 ng/ml (<5 ng/ml). ¿Cuál de las siguientes es la conducta más adecuada?",
    options: [
      ["Cirugía para resección del quiste de ovario"],
      [
        "Completar estudio con βHCG, alfafetoproteína y deshidrogenasa láctica",
        "Los marcadores de células germinales son útiles en niñas, adolescentes y mujeres jóvenes, no a los 48 años.",
      ],
      [
        "Tomografía de abdomen y pelvis para caracterizar mejor la lesión",
        "La TC no caracteriza mejor una masa anexial que la ecografía; ya hay indicación quirúrgica.",
      ],
      [
        "Vigilancia con ecografía cada 3 meses en espera de involución",
        "Los endometriomas no involucionan, y a esta edad, con 7 cm y CA-125 elevado, aumenta el riesgo de transformación maligna (carcinoma de células claras o endometrioide).",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ginecología porque evalúa el endometrioma en la perimenopausia.\n\nLa clave no es vigilar.\nLa clave es:\nMujer de 48 años con masa anexial de 7 cm sugestiva de endometrioma y Ca 125 levemente elevado = el endometrioma no involuciona y en la perimenopausia aumenta el riesgo de malignidad: cirugía.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 48 años.\n- Asintomática.\n- Masa de 7 cm.\n- Endometrioma.\n- Ca 125 de 40.\n- CEA normal.\n\nEsto corresponde a:\nEndometrioma en la perimenopausia.\n\nRecordemos:\n• Endometrioma: no involuciona.\n• Ca 125: sube en endometriosis.\n• Mayor de 45 años y mayor de 5-6 cm: riesgo de cáncer (endometrioide, células claras).\n• Cirugía.\n• AFP, LDH y βHCG: tumores germinales en jóvenes.\n\nPor lo tanto:\nCirugía.\n\n¿Por qué la opción A es la respuesta correcta?\nDiagnostica y trata, y descarta malignidad.\n\n¿Por qué fallan las otras opciones?\n- Opción B: los marcadores germinales se piden en jóvenes.\n- Opción C: la TAC no caracteriza mejor el ovario que la ecografía.\n- Opción D: el endometrioma no involuciona.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Benigno = vigilar.\"\nPero el examen exige priorizar:\nLa edad.\nEl dato decisivo es:\n48 años.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Ecografía.\n2. Ca 125.\n3. Edad y tamaño.\n4. Cirugía.\n5. Patología.\n\nPerlas de examen\n✅ Endometrioma no involuciona.\n✅ Ca 125 sube.\n✅ Perimenopausia.\n✅ Células claras.\n✅ Cirugía.\n\nReferencias\n• ESHRE Guideline: Endometriosis (2022).\n• ACOG Practice Bulletin No. 174: Adnexal Masses (2016).\n• Berek y Novak. Ginecología.",
    correct: "A",
    explanation:
      "A diferencia del quiste funcional, el endometrioma no desaparece. En la perimenopausia (≥45 años), un endometrioma grande (>6–7 cm) se asocia a mayor riesgo de malignización (carcinoma de células claras y endometrioide), y la ESHRE recomienda resección quirúrgica para estudio histológico. El CA-125 discretamente elevado puede deberse a la endometriosis, pero no tranquiliza.\n\nLa vía usual es laparoscópica (quistectomía o anexectomía según edad y deseo reproductivo; a los 48 años suele preferirse la anexectomía).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, endometrioma grande cerca de la menopausia = pieza para patología. No se vigila esperando que se vaya.\n\n*Clave elaborada por el equipo Método Q (el examen no trae respuestas).*",
    keyPoints: [
      "El endometrioma no involuciona con vigilancia.",
      "Perimenopausia + endometrioma grande → cirugía (riesgo de malignidad).",
      "Marcadores germinales: solo en pacientes jóvenes.",
    ],
  }),
  q({
    id: "udea-real-19",
    examArea: "GINECOBSTETRICIA",
    topic: "ANTICONCEPCIÓN DE EMERGENCIA",
    difficulty: "medium",
    tags: ["examen-real", "planificacion"],
    statement:
      "Mujer de 38 años, separada, 2 hijos. Consulta porque 4 días antes tuvo relación sexual sin protección y no desea un embarazo. Refiere ciclos regulares y su última menstruación fue 10 días antes. Antecedentes: hipertensión arterial en tratamiento con losartán, fumadora de 10 cigarrillos al día hace 20 años. Examen físico: presión arterial 150/95 mmHg, peso 76 kg, talla 154 cm. Con respecto a los métodos hormonales de emergencia ¿cuál de las siguientes es la mejor alternativa para ella?",
    options: [
      [
        "Levonorgestrel",
        "Su eficacia es máxima en las primeras 72 horas y cae con un IMC >30 (ella tiene 32 kg/m²).",
      ],
      [
        "Levonorgestrel + etinil estradiol",
        "El método combinado es menos eficaz, más emetizante y contiene estrógeno.",
      ],
      [
        "Método Yuzpe",
        "Es el mismo esquema combinado con estrógeno: menos eficaz y menos tolerado.",
      ],
      ["Ulipristal"],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ginecología porque evalúa la anticoncepción de emergencia.\n\nLa clave no es el levonorgestrel.\nLa clave es:\nRelación sin protección hace 4 días (96 horas) con IMC de 32 = el ulipristal es más eficaz hasta 120 horas y en obesidad; los estrógenos están contraindicados por hipertensión y tabaquismo.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 38 años.\n- Relación hace 4 días.\n- Día 10 del ciclo.\n- Hipertensión no controlada.\n- Fumadora.\n- IMC de 32.\n\nEsto corresponde a:\nAnticoncepción de emergencia en mujer con riesgo cardiovascular.\n\nRecordemos:\n• Levonorgestrel: hasta 72 horas, menor eficacia con IMC mayor de 30.\n• Ulipristal: hasta 120 horas, más eficaz.\n• Yuzpe: estrógenos, menos eficaz y más efectos.\n• DIU de cobre: el más eficaz, hasta 5 días.\n\nPor lo tanto:\nUlipristal.\n\n¿Por qué la opción D es la respuesta correcta?\nMantiene eficacia a las 96 horas y en obesidad.\n\n¿Por qué fallan las otras opciones?\n- Opción A: pierde eficacia después de 72 horas y en obesidad.\n- Opción B: los estrógenos no se recomiendan en hipertensión no controlada y tabaquismo.\n- Opción C: el Yuzpe usa estrógenos y es menos eficaz.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Píldora del día después = levonorgestrel.\"\nPero el examen exige priorizar:\nEl tiempo y el peso.\nEl dato decisivo es:\n4 días e IMC de 32.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Tiempo.\n2. IMC.\n3. Contraindicaciones.\n4. Ulipristal o DIU de cobre.\n5. Anticoncepción regular.\n\nPerlas de examen\n✅ Ulipristal: 120 horas.\n✅ Levonorgestrel: 72 horas.\n✅ IMC mayor de 30.\n✅ DIU de cobre.\n✅ Sin estrógenos.\n\nReferencias\n• FSRH Guideline: Emergency Contraception (2023).\n• OMS. Criterios médicos de elegibilidad para el uso de anticonceptivos (2015).\n• Speroff. Endocrinología ginecológica clínica.",
    correct: "D",
    explanation:
      "Datos clave: han pasado 96 horas (4 días), la paciente tiene obesidad (IMC = 76 / 1,54² ≈ 32 kg/m²) y está a mitad de ciclo (día 10, cerca de la ovulación).\n\nEl acetato de ulipristal 30 mg es eficaz hasta 120 horas, mantiene mejor la eficacia al acercarse la ovulación y pierde menos eficacia con la obesidad que el levonorgestrel. El método no hormonal más eficaz es el DIU de cobre (hasta 5 días), pero la pregunta pide métodos hormonales. La emergencia hormonal de una sola toma no tiene contraindicación por HTA o tabaquismo, aunque el esquema Yuzpe (estrógenos) es menos eficaz.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, después de 72 horas o con IMC >30, el hormonal ganador es el ulipristal. Si te dejan escoger cualquiera, DIU de cobre.",
    keyPoints: [
      "Ulipristal: hasta 120 h, mejor eficacia periovulatoria y en obesidad.",
      "Levonorgestrel: ideal <72 h; eficacia baja si IMC >30.",
      "DIU de cobre: el más eficaz de todos (hasta 5 días).",
    ],
  }),
  q({
    id: "udea-real-20",
    examArea: "GINECOBSTETRICIA",
    topic: "SANGRADO UTERINO ANORMAL",
    difficulty: "medium",
    tags: ["examen-real", "palm-coein"],
    statement:
      "Mujer de 30 años, soltera, consulta porque desde 8 meses antes presenta menstruaciones más frecuentes y abundantes asociado a aparición de dolor pélvico. Sin vida sexual activa en el último año. Actualmente no tiene ningún tratamiento. ¿Cuáles de los siguientes exámenes se deben solicitar?",
    options: [
      [
        "Biopsia endometrial, hemograma y TSH",
        "La biopsia de endometrio se reserva para ≥45 años o menores con factores de riesgo (obesidad, anovulación crónica, falla terapéutica).",
      ],
      [
        "Ecografía pélvica transabdominal, hemograma, ferritina",
        "Tener o no vida sexual reciente no contraindica la vía transvaginal, que es más precisa; además falta la TSH.",
      ],
      ["Ecografía pélvica transvaginal, hemograma, TSH"],
      [
        "TAC simple de pelvis, TSH y hemograma",
        "La TC no es el estudio para evaluar útero y endometrio.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ginecología porque evalúa el sangrado uterino anormal.\n\nLa clave no es la biopsia.\nLa clave es:\nMujer de 30 años con menstruaciones más frecuentes y abundantes y dolor pélvico = sangrado uterino anormal: ecografía transvaginal, hemograma y TSH (y prueba de embarazo).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 30 años.\n- 8 meses.\n- Menstruaciones frecuentes.\n- Abundantes.\n- Dolor pélvico.\n- Sin vida sexual en el último año.\n\nEsto corresponde a:\nSangrado uterino anormal.\n\nRecordemos PALM-COEIN:\n• Pólipo, adenomiosis, leiomioma, malignidad.\n• Coagulopatía, ovulatoria, endometrial, iatrogénica, no clasificada.\n• Ecografía transvaginal: estructural.\n• Hemograma: anemia.\n• TSH: disfunción tiroidea.\n• Biopsia: mayores de 45 o con riesgo.\n\nPor lo tanto:\nEcografía, hemograma y TSH.\n\n¿Por qué la opción C es la respuesta correcta?\nBusca causas estructurales y endocrinas y la anemia.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la biopsia no es rutinaria a los 30 años sin factores de riesgo.\n- Opción B: la ecografía transabdominal es menos sensible y la ferritina no busca la causa.\n- Opción D: la TAC no evalúa bien el útero.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"No tiene vida sexual = no transvaginal.\"\nPero el examen exige priorizar:\nEl mejor estudio.\nEl dato decisivo es:\nDolor y sangrado (estructural).\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Embarazo.\n2. Hemograma.\n3. TSH.\n4. Ecografía transvaginal.\n5. Biopsia si hay riesgo.\n\nPerlas de examen\n✅ PALM-COEIN.\n✅ Transvaginal.\n✅ TSH.\n✅ Hemograma.\n✅ Biopsia mayores de 45.\n\nReferencias\n• FIGO Classification System PALM-COEIN (2018).\n• ACOG Practice Bulletin No. 128: Abnormal Uterine Bleeding (2012).\n• Berek y Novak. Ginecología.",
    correct: "C",
    explanation:
      "Sangrado uterino anormal (más frecuente y abundante) con dolor pélvico en mujer de 30 años. El estudio inicial según PALM-COEIN (FIGO):\n• Prueba de embarazo (si aplica).\n• Hemograma (anemia) ± ferritina.\n• TSH (disfunción tiroidea = causa ovulatoria/endocrina).\n• Ecografía transvaginal: identifica pólipos, adenomiosis, miomas (la 'PALM' estructural), y el dolor sugiere adenomiosis o endometriosis.\nLa paciente ha tenido vida sexual, así que la vía transvaginal es aceptable y más precisa. Biopsia solo con ≥45 años o factores de riesgo.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, sangrado anormal: hemograma, TSH y ecografía transvaginal. La biopsia es para la que tiene ≥45 años o riesgo.",
    keyPoints: [
      "SUA: hemograma, TSH, β-hCG y ecografía transvaginal.",
      "Biopsia endometrial: ≥45 años o factores de riesgo.",
      "Dolor + sangrado abundante: pensar adenomiosis/miomas/endometriosis.",
    ],
  }),
];
