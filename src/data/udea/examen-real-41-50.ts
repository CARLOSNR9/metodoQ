import { buildUdeaQuestion as q } from "./build-question";

/** Examen real de admisión UdeA · preguntas 41–50 (clave Método Q). */
export const UDEA_EXAMEN_REAL_41_50 = [
  q({
    id: "udea-real-41",
    examArea: "NEUROLOGÍA",
    topic: "ESTADO EPILÉPTICO EN EPILEPSIA MIOCLÓNICA",
    difficulty: "hard",
    tags: ["examen-real", "epilepsia", "urgencias"],
    statement:
      "Hombre de 24 años. Llega a urgencias inconsciente, con crisis motora tónico clónica en las cuatro extremidades que inició 10 minutos antes y aún continúa. El video que traen los amigos en un teléfono celular muestra el inicio y corresponde a crisis mioclónicas. Los amigos informan que estaba ingiriendo licor, del cual aún no le notaban efecto y aseguran que no usó ninguna otra sustancia. Antecedentes: negativos. ¿Cuál de los siguientes es el medicamento indicado para tratar su crisis?",
    options: [
      ["Acido valproico venoso"],
      [
        "Fenitoína venosa",
        "La fenitoína puede empeorar las mioclonías y las epilepsias generalizadas idiopáticas como la mioclónica juvenil.",
      ],
      [
        "Fosfenitoína nasal",
        "La fosfenitoína no existe en presentación nasal y comparte el problema de la fenitoína en epilepsia mioclónica.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurología porque evalúa el estado epiléptico en epilepsia mioclónica.\n\nLa clave no es la fenitoína.\nLa clave es:\nJoven con crisis que inician como mioclonías y evolucionan a tónico-clónicas, desencadenadas por alcohol = epilepsia mioclónica juvenil: en estado epiléptico se prefiere el ácido valproico IV; la fenitoína puede empeorar las mioclonías.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 24 años.\n- Crisis tónico-clónica de 10 minutos.\n- Inicio mioclónico.\n- Alcohol.\n- Sin otras sustancias.\n- Sin antecedentes.\n\nEsto corresponde a:\nEstado epiléptico en epilepsia generalizada idiopática (mioclónica juvenil).\n\nRecordemos:\n• Primera línea: benzodiacepina.\n• Segunda línea: valproato, levetiracetam o fosfenitoína.\n• Mioclónica: valproato o levetiracetam.\n• Fenitoína, carbamazepina: empeoran mioclonías y ausencias.\n• Desencadenantes: alcohol, privación de sueño.\n\nPor lo tanto:\nÁcido valproico IV.\n\n¿Por qué la opción A es la respuesta correcta?\nEs eficaz en epilepsias generalizadas y no empeora las mioclonías.\n\n¿Por qué fallan las otras opciones?\n- Opción B: la fenitoína puede agravar las crisis mioclónicas.\n- Opción C: la fosfenitoína no se usa por vía nasal y tiene el mismo problema que la fenitoína.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Estado epiléptico = fenitoína.\"\nPero el examen exige priorizar:\nEl tipo de epilepsia.\nEl dato decisivo es:\nInicio mioclónico.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. ABC y glucosa.\n2. Benzodiacepina.\n3. Valproato IV.\n4. EEG.\n5. Mantenimiento con valproato o levetiracetam.\n\nPerlas de examen\n✅ Mioclónica juvenil.\n✅ Valproato.\n✅ Sin fenitoína.\n✅ Alcohol y sueño.\n✅ Levetiracetam alternativa.\n\nReferencias\n• AES Guideline: Convulsive Status Epilepticus (2016).\n• ILAE Position Paper on Juvenile Myoclonic Epilepsy (2022).\n• Adams y Victor. Principios de neurología.",
    correct: "A",
    explanation:
      "Estado epiléptico (crisis ≥5 minutos) en adulto joven cuyas crisis inician con mioclonías y se generalizan, con desencadenante típico (alcohol, trasnocho) = probable epilepsia mioclónica juvenil.\n\nPrimera línea en cualquier estado epiléptico: benzodiacepina (midazolam IM/IN, lorazepam o diazepam IV) — no está entre las opciones. Segunda línea (ESETT): valproato, levetiracetam o fosfenitoína tienen eficacia similar, pero en epilepsias generalizadas con mioclonías se prefiere ÁCIDO VALPROICO IV (20–40 mg/kg), porque los bloqueadores de canales de sodio (fenitoína, carbamazepina) pueden agravarlas.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, mioclonías + alcohol + joven = mioclónica juvenil. Su droga es el valproato; la fenitoína la empeora.\n\n*En el material original solo se leen tres opciones.*",
    keyPoints: [
      "Estado epiléptico: benzodiacepina primero, luego segunda línea.",
      "Epilepsia mioclónica juvenil → valproato (o levetiracetam).",
      "Fenitoína/carbamazepina agravan mioclonías y ausencias.",
    ],
  }),
  q({
    id: "udea-real-42",
    examArea: "GINECOBSTETRICIA",
    topic: "CRISIS HIPERTENSIVA EN PREECLAMPSIA",
    difficulty: "hard",
    tags: ["examen-real", "trastornos-hipertensivos"],
    statement:
      "Mujer de 40 años, 5 hijos. Desde la semana 14 de gestación tuvo cifras de presión arterial mayores a 140/90 mmHg, tratada con alfametildopa. En la semana 34 consulta por cefalea intensa de novo, y dolor en el epigastrio, sin otros síntomas. Examen físico al ingreso: presión arterial 162/110 mmHg frecuencia cardiaca 86 lat/min, cardiopulmonar normal, fetocardia: 146/min, edema de miembros inferiores grado II. Paraclínicos: hemoglobina 17 gr/dl, hematocrito 52 %, plaquetas 145.000 mm³, AST 72 U/L, ALT 70 UI/L, LDH 400 UI/L, proteínas en orina de 24 horas: 290 mg. Se le administraron 3 bolos de labetalol de 20, 40 y 80 mg y a los 15 minutos presenta presión arterial 180/100 mmHg. En el país hay desabastecimiento de nifedipino y no se tiene hidralazina disponible. ¿Cuál de los siguientes es el antihipertensivo más adecuado para continuar con el tratamiento?",
    options: [
      [
        "Alfametildopa",
        "Es un antihipertensivo oral de mantenimiento, de inicio lento; no sirve para una crisis hipertensiva.",
      ],
      [
        "Clonidina",
        "Tiene inicio de acción relativamente lento y no es la opción de rescate recomendada en crisis refractaria del embarazo.",
      ],
      [
        "Metoprolol",
        "Agregar otro betabloqueador tras dosis plenas de labetalol no aporta y aumenta el riesgo de bradicardia materna y fetal.",
      ],
      ["Nitroprusiato"],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa la crisis hipertensiva refractaria en preeclampsia.\n\nLa clave no son los antihipertensivos orales lentos.\nLa clave es:\nPreeclampsia con criterios de gravedad y PA de 160/110 o más que no responde a labetalol, sin nifedipino ni hidralazina = nitroprusiato en infusión, como último recurso por poco tiempo.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 40 años.\n- HTA crónica.\n- 34 semanas.\n- Cefalea.\n- Epigastralgia.\n- PA de 162/110.\n- Transaminasas altas.\n- Proteinuria de 290 mg.\n- Sin respuesta a labetalol.\n\nEsto corresponde a:\nPreeclampsia sobreagregada con criterios de gravedad y crisis hipertensiva refractaria.\n\nRecordemos:\n• Primera línea: labetalol IV, hidralazina IV, nifedipino oral.\n• Refractaria: nitroprusiato o nicardipino.\n• Nitroprusiato: riesgo de cianuro fetal, usar poco tiempo.\n• Sulfato de magnesio.\n• Terminar el embarazo.\n\nPor lo tanto:\nNitroprusiato.\n\n¿Por qué la opción D es la respuesta correcta?\nEs potente, de acción inmediata y titulable.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la alfametildopa es oral y lenta, para manejo crónico.\n- Opción B: la clonidina no es de elección en crisis obstétrica.\n- Opción C: el metoprolol no es de primera elección y ya falló un betabloqueador.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Nitroprusiato prohibido en el embarazo.\"\nPero el examen exige priorizar:\nControlar la crisis.\nEl dato decisivo es:\nSin otras opciones disponibles.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Labetalol, hidralazina o nifedipino.\n2. Sulfato de magnesio.\n3. Refractaria: nitroprusiato.\n4. Corticoide.\n5. Terminar el embarazo.\n\nPerlas de examen\n✅ 160/110 = urgencia.\n✅ Labetalol.\n✅ Nifedipino.\n✅ Nitroprusiato último recurso.\n✅ Magnesio.\n\nReferencias\n• ACOG Practice Bulletin No. 222: Gestational Hypertension and Preeclampsia (2020).\n• ACOG Committee Opinion No. 767: Acute-Onset Severe Hypertension (2019).\n• Williams. Obstetricia.",
    correct: "D",
    explanation:
      "Hipertensión crónica con preeclampsia sobreagregada con criterios de severidad (cefalea, epigastralgia, transaminasas elevadas) y crisis hipertensiva (≥160/110) refractaria a la escalera completa de labetalol IV (20–40–80 mg). Sin nifedipino ni hidralazina disponibles.\n\nEn la hipertensión grave refractaria del embarazo, la alternativa recomendada es el nitroprusiato de sodio en infusión (0,25–5 mcg/kg/min) en UCI con monitoría estricta, por el menor tiempo posible (riesgo teórico de toxicidad fetal por cianuro con uso >4 h). Además: sulfato de magnesio para prevención de eclampsia y planear la terminación del embarazo tras estabilizar.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, crisis que no cede con labetalol y no hay nifedipino ni hidralazina: nitroprusiato en UCI, corto. Magnesio sí o sí.\n\n*Clave elaborada por el equipo Método Q (el examen no trae respuestas).*",
    keyPoints: [
      "Crisis hipertensiva del embarazo: labetalol, nifedipino o hidralazina.",
      "Refractaria/sin alternativas: nitroprusiato en UCI por tiempo corto.",
      "Preeclampsia con severidad: sulfato de magnesio y terminar el embarazo.",
    ],
  }),
  q({
    id: "udea-real-43",
    examArea: "GINECOBSTETRICIA",
    topic: "ENDOMETRITIS POSPARTO",
    difficulty: "easy",
    tags: ["examen-real", "puerperio"],
    statement:
      "Mujer de 23 años. Ocho días antes tuvo parto instrumentado por expulsivo prolongado. Consulta por urgencias por dolor pélvico y sangrado vaginal de mal olor. Examen físico: presión arterial 100/60 mmHg, frecuencia cardiaca 120 lat/min, temperatura de 39°C, útero doloroso y se palpa a nivel umbilical, con sangrado vaginal de mal olor y tacto vaginal cérvix abierto. ¿Cuál de las siguientes es la combinación más adecuada para el tratamiento?",
    options: [
      ["Clindamicina + gentamicina"],
      [
        "Meropenem+ metronidazol",
        "Espectro excesivo y redundante (el meropenem ya cubre anaerobios); se reserva para casos resistentes.",
      ],
      [
        "Penicilina cristalina + metronidazol",
        "No cubre adecuadamente los bacilos gramnegativos aerobios, parte central de la flora polimicrobiana.",
      ],
      [
        "Vancomicina + clindamicina",
        "No cubre gramnegativos; la vancomicina no es necesaria de rutina.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa la endometritis posparto.\n\nLa clave no es el meropenem.\nLa clave es:\nFiebre posparto con útero doloroso y subinvolucionado y loquios fétidos tras parto instrumentado = endometritis: clindamicina + gentamicina IV.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 23 años.\n- 8 días posparto.\n- Parto instrumentado.\n- Expulsivo prolongado.\n- Fiebre de 39 °C.\n- Taquicardia.\n- Útero doloroso a nivel umbilical.\n- Sangrado fétido.\n\nEsto corresponde a:\nEndometritis posparto.\n\nRecordemos:\n• Factores: cesárea, trabajo prolongado, instrumentación.\n• Polimicrobiana: anaerobios y gramnegativos.\n• Clindamicina + gentamicina.\n• Agregar ampicilina si no mejora (enterococo).\n• Hasta 24-48 horas afebril.\n\nPor lo tanto:\nClindamicina + gentamicina.\n\n¿Por qué la opción A es la respuesta correcta?\nCubre anaerobios y gramnegativos con el esquema más estudiado.\n\n¿Por qué fallan las otras opciones?\n- Opción B: el meropenem es demasiado amplio para un primer episodio.\n- Opción C: la penicilina con metronidazol deja gramnegativos sin cubrir bien.\n- Opción D: la vancomicina no cubre gramnegativos.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Grave = carbapenémico.\"\nPero el examen exige priorizar:\nEl esquema estándar.\nEl dato decisivo es:\nInfección polimicrobiana pélvica.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Hemocultivos.\n2. Clindamicina + gentamicina.\n3. Descartar restos.\n4. Agregar ampicilina si falla.\n5. Buscar absceso o tromboflebitis.\n\nPerlas de examen\n✅ Loquios fétidos.\n✅ Útero doloroso.\n✅ Clindamicina + gentamicina.\n✅ Ampicilina si falla.\n✅ Tromboflebitis séptica.\n\nReferencias\n• ACOG Practice Bulletin No. 199: Prevention of Infection After Obstetric Delivery (2018).\n• OMS. Recommendations for Prevention and Treatment of Maternal Peripartum Infections (2015).\n• Williams. Obstetricia.",
    correct: "A",
    explanation:
      "Endometritis posparto: fiebre, útero doloroso y subinvolucionado, loquios fétidos, factores de riesgo (parto instrumentado, trabajo de parto prolongado). Es polimicrobiana (anaerobios, gramnegativos, estreptococos).\n\nEsquema de elección: clindamicina 900 mg IV cada 8 h + gentamicina 5 mg/kg IV cada 24 h, hasta 24–48 h afebril; si no mejora en 48–72 h, agregar ampicilina (enterococo) y buscar restos, abscesos o tromboflebitis pélvica séptica. La taquicardia y la presión limítrofe obligan a vigilar sepsis.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, endometritis posparto = clinda + genta. Si en 72 h no mejora, añade ampicilina y busca la causa.",
    keyPoints: [
      "Endometritis posparto: polimicrobiana.",
      "Clindamicina + gentamicina IV.",
      "Sin mejoría en 48–72 h: ampicilina, buscar absceso/restos/tromboflebitis.",
    ],
  }),
  q({
    id: "udea-real-44",
    examArea: "GINECOBSTETRICIA",
    topic: "RUPTURA PREMATURA DE MEMBRANAS PRETÉRMINO",
    difficulty: "medium",
    tags: ["examen-real", "rpm"],
    statement:
      "Mujer de 27 años con gestación de 29 semanas y 3 días. Acude al hospital de primer nivel porque presentó salida de líquido por vagina, con olor a \"límpido\", que aumentó al ponerse de pie. Examen físico: presión arterial 110/60 mmHg, frecuencia cardiaca 72 lat/min, frecuencia respiratoria 15/min, abdomen: útero grávido, fetocardia 160/min, sin contracciones y a la especuloscopia se observa franca salida de líquido claro por el orificio cervical externo. ¿Cuál de las siguientes conductas es correcta?",
    options: [
      [
        "Administrar bolo de 4 gr de sulfato de magnesio para uteroinhibición y neuroprotección",
        "No hay trabajo de parto: no se uteroinhibe. El magnesio para neuroprotección se da (<32 semanas) cuando el parto es inminente.",
      ],
      [
        "Aplicar protocolo de tratamiento expectante para intentar llegar a la semana 37",
        "Prolongar más allá de 34 semanas con membranas rotas aumenta el riesgo de corioamnionitis sin beneficio neonatal claro.",
      ],
      ["Iniciar protocolo de tratamiento expectante que intente llegar hasta la semana 34"],
      [
        "Realizar un tacto vaginal para determinar la dilatación y el borramiento para definir el tratamiento",
        "El tacto vaginal en RPM pretérmino sin trabajo de parto está contraindicado: aumenta el riesgo de infección.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa la RPM pretérmino.\n\nLa clave no es el tacto vaginal.\nLa clave es:\nRPM a las 29 semanas sin infección ni trabajo de parto = manejo expectante hasta las 34 semanas, con corticoide, antibióticos de latencia y magnesio si el parto es inminente antes de 32 semanas.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 29 semanas y 3 días.\n- Salida de líquido.\n- Aumenta al ponerse de pie.\n- Líquido claro por el cérvix.\n- Sin contracciones.\n- Signos estables.\n\nEsto corresponde a:\nRPM pretérmino.\n\nRecordemos:\n• Menos de 34 semanas: expectante.\n• 34 semanas o más: terminar.\n• Corticoide.\n• Antibióticos de latencia.\n• Magnesio antes de 32 semanas solo si el parto es inminente.\n• Nunca tacto vaginal.\n\nPor lo tanto:\nExpectante hasta 34 semanas.\n\n¿Por qué la opción C es la respuesta correcta?\nEquilibra el riesgo de prematuridad y de infección.\n\n¿Por qué fallan las otras opciones?\n- Opción A: el magnesio no es tocolítico eficaz y se da solo si el parto es inminente.\n- Opción B: llegar a 37 semanas aumenta el riesgo de infección sin beneficio.\n- Opción D: el tacto aumenta el riesgo de infección.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Ganar tiempo hasta término.\"\nPero el examen exige priorizar:\nEl límite de 34 semanas.\nEl dato decisivo es:\n29 semanas sin infección.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Especuloscopia.\n2. Sin tacto.\n3. Remitir.\n4. Corticoide y antibióticos.\n5. Parto a las 34 semanas.\n\nPerlas de examen\n✅ 34 semanas.\n✅ Sin tacto.\n✅ Latencia.\n✅ Corticoide.\n✅ Magnesio antes de 32.\n\nReferencias\n• ACOG Practice Bulletin No. 217: Prelabor Rupture of Membranes (2020).\n• RCOG Green-top Guideline No. 73: PPROM (2019).\n• Williams. Obstetricia.",
    correct: "C",
    explanation:
      "Ruptura prematura de membranas pretérmino (29+3 semanas) confirmada por especuloscopia, sin trabajo de parto, sin infección y con bienestar fetal.\n\nManejo expectante hasta las 34 semanas (en un nivel con UCI neonatal): corticoides para maduración pulmonar (betametasona 12 mg IM × 2), antibióticos de latencia (ampicilina + azitromicina/eritromicina), vigilancia de corioamnionitis y bienestar fetal; sulfato de magnesio para neuroprotección si el parto es inminente antes de 32 semanas. Evitar tactos vaginales.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, RPM pretérmino sin infección: espera hasta 34 con corticoide y antibiótico, y no metas los dedos.",
    keyPoints: [
      "RPMP <34 sem sin infección → expectante hasta 34 semanas.",
      "Corticoide + antibiótico de latencia; magnesio <32 sem si parto inminente.",
      "Evitar tacto vaginal.",
    ],
  }),
  q({
    id: "udea-real-45",
    examArea: "GINECOBSTETRICIA",
    topic: "FETO PEQUEÑO PARA LA EDAD GESTACIONAL",
    difficulty: "hard",
    tags: ["examen-real", "rciu"],
    statement:
      "Mujer de 25 años con embarazo de 33 semanas. Control prenatal normal. Antecedentes personales negativos. Trae una ecografía de control en la que reportan crecimiento en percentil 4, Doppler fetal y de arterias uterinas normales. ¿Cuál de las siguientes es la conducta más adecuada?",
    options: [
      ["Continuar vigilancia con Doppler y si evoluciona normal, programar terminación del embarazo en la semana 39"],
      [
        "Continuar vigilancia con Doppler y si evoluciona normal, programar terminación del embarazo en la semana 37",
        "La terminación a las 37 semanas corresponde a restricción con percentil <3 o Doppler alterado.",
      ],
      [
        "Programar para terminación del embarazo en la semana 34 mediante maduración e inducción del trabajo de parto",
        "Terminar a las 34 semanas con Doppler normal agrega morbilidad por prematuridad sin beneficio.",
      ],
      [
        "Realizar maduración pulmonar y terminar el embarazo en la semana 34",
        "Igual: no hay compromiso fetal que justifique un parto pretérmino.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa el feto pequeño para la edad gestacional.\n\nLa clave no es terminar pronto.\nLa clave es:\nPeso fetal entre percentil 3 y 10 con Doppler umbilical, cerebral y uterino normales = feto pequeño constitucional (PEG), no restricción: vigilar y terminar a las 39-40 semanas.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 25 años.\n- 33 semanas.\n- Control normal.\n- Percentil 4.\n- Doppler fetal normal.\n- Doppler uterino normal.\n\nEsto corresponde a:\nFeto pequeño para la edad gestacional.\n\nRecordemos (consenso Delphi y Barcelona):\n• PEG: percentil 3-10 con Doppler normal → 39-40 semanas.\n• RCIU: menor de percentil 3 o Doppler alterado.\n• RCIU estadio I: 37 semanas.\n• Estadios más altos: antes según Doppler.\n\nPor lo tanto:\nVigilar y terminar a las 39 semanas.\n\n¿Por qué la opción A es la respuesta correcta?\nEvita la prematuridad innecesaria.\n\n¿Por qué fallan las otras opciones?\n- Opción B: 37 semanas es para RCIU (menor de percentil 3 o Doppler alterado).\n- Opción C: terminar a las 34 semanas no tiene indicación.\n- Opción D: no hay indicación de maduración ni parto pretérmino.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Pequeño = restringido.\"\nPero el examen exige priorizar:\nEl Doppler.\nEl dato decisivo es:\nPercentil 4 con Doppler normal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Percentil.\n2. Doppler.\n3. Clasificar.\n4. Vigilancia.\n5. Parto según estadio.\n\nPerlas de examen\n✅ Percentil 3-10.\n✅ Doppler normal.\n✅ PEG.\n✅ 39-40 semanas.\n✅ Menor de percentil 3 = RCIU.\n\nReferencias\n• Figueras F, Gratacós E. Fetal Diagn Ther (2014).\n• ISUOG Practice Guidelines: Fetal Growth Restriction (2020).\n• Williams. Obstetricia.",
    correct: "A",
    explanation:
      "Peso fetal en percentil 4 (entre p3 y p10) a las 33 semanas con Doppler umbilical, cerebral y uterino normales: según el consenso Delphi/ISUOG corresponde a feto pequeño para la edad gestacional (PEG), no a restricción del crecimiento (que exige p<3, o p<10 con Doppler alterado).\n\nManejo: vigilancia seriada del crecimiento (cada 2 semanas) y Doppler. Si se mantiene normal, terminación a las 38–39 semanas (ACOG/SMFM: 38+0–39+6). Si el percentil cae <3 → 37 semanas; Doppler alterado → antes, según severidad.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, p3–p10 con Doppler normal = pequeño sano. Se vigila y se termina hacia las 39 semanas.\n\n*Clave elaborada por el equipo Método Q (el examen no trae respuestas).*",
    keyPoints: [
      "PEG: p3–p10 con Doppler normal.",
      "RCIU tardía: p<3, o p<10 con Doppler alterado.",
      "PEG con Doppler normal → terminar a las 38–39 semanas.",
    ],
  }),
  q({
    id: "udea-real-46",
    examArea: "OFTALMOLOGÍA",
    topic: "ABRASIÓN CORNEAL EN USUARIO DE LENTES DE CONTACTO",
    difficulty: "easy",
    tags: ["examen-real"],
    statement:
      "Hombre de 30 años quien el día anterior, luego de quitarse el lente de contacto, presentó sensación de cuerpo extraño y dolor. Ha ido mejorando, pero aún siente la molestia. No tiene secreción ni otros síntomas. Examen físico: ojo rojo, sin disminución de la visión, defecto epitelial en la córnea que tiñe con fluoresceína de aproximadamente 1 x1 mm. ¿Cuál de las siguientes es la conducta más adecuada?",
    options: [
      ["Antibiótico en gotas"],
      [
        "Antibiótico en gotas + lente de contacto blando terapéutico",
        "En usuarios de lentes de contacto se evita poner otro lente: aumenta el riesgo de queratitis por Pseudomonas.",
      ],
      [
        "Antibiótico en gotas + parche compresivo",
        "El parche no acelera la cicatrización y en usuarios de lentes favorece la infección por Pseudomonas.",
      ],
      [
        "Antibiótico en gotas + parche sin compresión",
        "El oclusor tampoco se recomienda en abrasiones de usuarios de lentes de contacto.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de oftalmología porque evalúa la abrasión corneal en usuario de lentes de contacto.\n\nLa clave no es el parche.\nLa clave es:\nAbrasión corneal pequeña en usuario de lentes de contacto = antibiótico tópico con cobertura antipseudomona, sin parche ni lente de contacto terapéutico, por el riesgo de úlcera por Pseudomonas.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 30 años.\n- Lente de contacto.\n- Cuerpo extraño.\n- Dolor.\n- Mejorando.\n- Sin secreción.\n- Visión normal.\n- Defecto de 1 × 1 mm.\n\nEsto corresponde a:\nAbrasión corneal en usuario de lentes.\n\nRecordemos:\n• Fluoresceína: tiñe el defecto.\n• Antibiótico tópico (quinolona).\n• Usuario de lentes: no parche.\n• Suspender el lente hasta curar.\n• Control en 24-48 horas.\n\nPor lo tanto:\nAntibiótico en gotas.\n\n¿Por qué la opción A es la respuesta correcta?\nPreviene la infección sin crear un ambiente cerrado.\n\n¿Por qué fallan las otras opciones?\n- Opción B: el lente terapéutico aumenta el riesgo de infección en este paciente.\n- Opción C: el parche compresivo favorece las úlceras por Pseudomonas.\n- Opción D: el parche, aun sin compresión, tampoco se recomienda.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Abrasión = parche.\"\nPero el examen exige priorizar:\nEl uso de lentes.\nEl dato decisivo es:\nUsuario de lentes de contacto.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Fluoresceína.\n2. Antibiótico.\n3. Sin parche.\n4. Sin lentes.\n5. Control.\n\nPerlas de examen\n✅ Pseudomonas.\n✅ Sin parche.\n✅ Quinolona.\n✅ Suspender lentes.\n✅ Control a 24-48 horas.\n\nReferencias\n• AAO Preferred Practice Pattern: Corneal Edema and Opacification / Bacterial Keratitis (2018).\n• Kanski. Oftalmología clínica.\n• Vaughan. Oftalmología general.",
    correct: "A",
    explanation:
      "Abrasión corneal pequeña (1 × 1 mm), sin infiltrado ni secreción, en usuario de lentes de contacto.\n\nManejo: antibiótico tópico con cobertura antipseudomonas (fluoroquinolona: ciprofloxacina, moxifloxacina) varias veces al día, analgesia, suspender el lente hasta curar, y control en 24–48 h. NO parche (no mejora la cicatrización y en usuarios de lentes aumenta el riesgo de úlcera infecciosa) y NO anestésicos tópicos para casa. Remitir si hay infiltrado, disminución de visión o no mejora.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, usuario de lentes con abrasión: gota antipseudomonas y nada de parches ni lentes.",
    keyPoints: [
      "Abrasión corneal: antibiótico tópico; en usuarios de LC, antipseudomonas.",
      "No parche, no lente terapéutico en usuarios de LC.",
      "Nunca formular anestésico tópico para uso en casa.",
    ],
  }),
  q({
    id: "udea-real-47",
    examArea: "OFTALMOLOGÍA",
    topic: "LEUCOCORIA",
    difficulty: "easy",
    tags: ["examen-real", "pediatria", "retinoblastoma"],
    statement:
      "Niño de 2 años. Desde 2 meses antes, en ocasiones, le notan un \"reflejo como de un gato\" en el ojo derecho, lo notan principalmente en las fotos. Sin otros síntomas. Antecedentes negativos. Examen físico: agudeza visual normal para la edad, no tiene ojo rojo ni secreciones, no se ve ningún reflejo anormal, oftalmoscopia directa aparenta ser normal. ¿Cuál de las siguientes es la conducta más adecuada?",
    options: [
      ["Valoración por oftalmología prioritaria"],
      [
        "Valoración por optometría prioritaria",
        "La leucocoria requiere fondo de ojo bajo dilatación por oftalmología (idealmente oncología ocular), no optometría.",
      ],
      [
        "Control en 3 meses para evaluar evolución y definir necesidad de remisión",
        "Esperar retrasa el diagnóstico de retinoblastoma, que compromete la visión y la vida.",
      ],
      [
        "Parchar el ojo afectado 2 horas al día y control en 3 meses",
        "La oclusión es para ambliopía; aquí no hay diagnóstico y lo que se busca es un tumor.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de oftalmología pediátrica porque evalúa la leucocoria.\n\nLa clave no es esperar.\nLa clave es:\nLeucocoria (\"ojo de gato\" en fotos) en un niño = retinoblastoma hasta demostrar lo contrario: valoración prioritaria por oftalmología con examen de fondo de ojo dilatado, aunque el examen inicial sea normal.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 2 años.\n- Reflejo blanco en fotos.\n- 2 meses.\n- Visión normal.\n- Oftalmoscopia directa aparentemente normal.\n\nEsto corresponde a:\nLeucocoria.\n\nRecordemos:\n• Retinoblastoma: causa más grave.\n• Otras: catarata, Coats, toxocariasis, retinopatía del prematuro.\n• Oftalmoscopia directa sin dilatar es poco sensible.\n• Remitir a oftalmología.\n• Estrabismo también puede ser signo.\n\nPor lo tanto:\nOftalmología prioritaria.\n\n¿Por qué la opción A es la respuesta correcta?\nUn diagnóstico temprano salva el ojo y la vida.\n\n¿Por qué fallan las otras opciones?\n- Opción B: el optometra no examina la retina con dilatación ni trata tumores.\n- Opción C: esperar 3 meses permite la diseminación del tumor.\n- Opción D: el parche no tiene indicación y retrasa el diagnóstico.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Examen normal = sano.\"\nPero el examen exige priorizar:\nEl relato de los padres.\nEl dato decisivo es:\nReflejo en las fotos.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Escuchar a los padres.\n2. Reflejo rojo.\n3. Remitir.\n4. Fondo de ojo dilatado.\n5. Imagen.\n\nPerlas de examen\n✅ Leucocoria.\n✅ Retinoblastoma.\n✅ Fotos.\n✅ Reflejo rojo.\n✅ Oftalmología prioritaria.\n\nReferencias\n• AAP Policy Statement: Red Reflex Examination (2023).\n• Kanski. Oftalmología clínica.\n• Nelson. Tratado de pediatría.",
    correct: "A",
    explanation:
      "Leucocoria ('ojo de gato' en las fotos) en un niño pequeño = retinoblastoma hasta demostrar lo contrario, aunque el examen en el consultorio parezca normal (la oftalmoscopia directa sin dilatar no ve la retina periférica).\n\nConducta: remisión PRIORITARIA a oftalmología para fondo de ojo bajo dilatación (y bajo anestesia si es necesario), ecografía ocular y RM. Otras causas: catarata congénita, enfermedad de Coats, toxocariasis, persistencia de vítreo primario, retinopatía del prematuro. En Colombia el retinoblastoma es un evento de interés en salud pública (cáncer infantil).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, si la mamá te muestra una foto con un ojo blanco, créele a la foto. Remisión prioritaria a oftalmología.",
    keyPoints: [
      "Leucocoria = retinoblastoma hasta demostrar lo contrario.",
      "Oftalmoscopia directa normal NO lo descarta.",
      "Remisión prioritaria a oftalmología (fondo de ojo dilatado).",
    ],
  }),
  q({
    id: "udea-real-48",
    examArea: "OFTALMOLOGÍA",
    topic: "AMBLIOPÍA Y OCLUSIÓN",
    difficulty: "medium",
    tags: ["examen-real", "pediatria", "estrabismo"],
    statement:
      "Niña de 4 años, consultan porque le notan desviación en uno de sus ojos desde 8 meses antes. Antecedentes negativos. Examen físico: visión 20/50 en ojo derecho y 20/20 en ojo izquierdo, endotropia en ojo derecho; resto de examen oftalmológico normal. ¿Cuál de las siguientes es la indicación más adecuada con respecto a la oclusión ocular mientras es evaluada por oftalmología?",
    options: [
      [
        "Ocluir el ojo derecho 12 horas al día",
        "Se ocluye el ojo sano, no el ambliope: tapar el ojo derecho empeoraría la ambliopía.",
      ],
      [
        "Ocluir el ojo derecho 2 horas al día",
        "Se ocluye el ojo sano, no el ambliope.",
      ],
      [
        "Ocluir el ojo izquierdo 12 horas al día",
        "En ambliopía moderada, 2 horas diarias son tan eficaces como 6 o más (PEDIG), con menos riesgo de ambliopía por oclusión del ojo sano.",
      ],
      ["Ocluir el ojo izquierdo 2 horas al día"],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de oftalmología pediátrica porque evalúa el tratamiento de la ambliopía.\n\nLa clave no es tapar el ojo malo.\nLa clave es:\nNiña con endotropía y visión de 20/50 en el ojo desviado = ambliopía moderada: ocluir el ojo sano (izquierdo) 2 horas al día para forzar el uso del ojo débil.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 4 años.\n- Desviación hace 8 meses.\n- Visión de 20/50 derecha.\n- 20/20 izquierda.\n- Endotropía derecha.\n\nEsto corresponde a:\nAmbliopía estrábica moderada.\n\nRecordemos:\n• Ocluir el ojo bueno.\n• Moderada (20/40-20/80): 2 horas al día.\n• Grave (peor de 20/100): 6 horas.\n• Mejor antes de 7 años.\n• Corregir defecto refractivo.\n\nPor lo tanto:\nOcluir el izquierdo 2 horas.\n\n¿Por qué la opción D es la respuesta correcta?\nEs igual de eficaz que periodos largos en la ambliopía moderada (estudio PEDIG).\n\n¿Por qué fallan las otras opciones?\n- Opción A: tapar el ojo derecho empeora la ambliopía.\n- Opción B: es el mismo error de tapar el ojo débil.\n- Opción C: 12 horas no aportan más beneficio y aumentan el riesgo de ambliopía en el ojo sano.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Tapar el ojo desviado.\"\nPero el examen exige priorizar:\nEstimular el ojo débil.\nEl dato decisivo es:\n20/50 derecho.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Agudeza visual.\n2. Refracción.\n3. Ocluir el ojo bueno.\n4. Control.\n5. Cirugía del estrabismo.\n\nPerlas de examen\n✅ Ojo bueno.\n✅ 2 horas.\n✅ PEDIG.\n✅ Antes de 7 años.\n✅ Endotropía.\n\nReferencias\n• PEDIG. Ophthalmology (2003).\n• AAO Preferred Practice Pattern: Amblyopia (2022).\n• Nelson. Tratado de pediatría.",
    correct: "D",
    explanation:
      "Estrabismo (endotropia derecha) con ambliopía del ojo derecho (20/50 vs 20/20). El tratamiento de la ambliopía es penalizar el ojo SANO (izquierdo) para obligar a usar el ambliope, junto con la corrección óptica.\n\nEstudios PEDIG: en ambliopía moderada (20/40–20/80), 2 horas diarias de oclusión son tan eficaces como 6 horas; en severa, 6 horas equivalen a tiempo completo. Menos horas = mejor adherencia y menor riesgo de ambliopía inversa. La ventana de tratamiento es la infancia temprana (mejor <7 años). Remitir a oftalmología pediátrica.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, se tapa el ojo BUENO. Ambliopía moderada: 2 horas al día bastan.",
    keyPoints: [
      "Ambliopía: ocluir el ojo sano.",
      "Moderada: 2 h/día; severa: 6 h/día (PEDIG).",
      "Mejor respuesta antes de los 7 años.",
    ],
  }),
  q({
    id: "udea-real-49",
    examArea: "ORTOPEDIA",
    topic: "PIE CAVO NEUROLÓGICO (CHARCOT-MARIE-TOOTH)",
    difficulty: "hard",
    tags: ["examen-real", "pediatria", "neuromuscular"],
    statement:
      "Niño de 10 años. Consulta por 6 meses de evolución de deformidad progresiva en ambos pies. Antecedentes personales: negativos. Examen físico: marcha en progresión negativa, signo de Trendelenburg negativo, signo de Adams negativo, sin discrepancia en la longitud de las extremidades. Pie izquierdo: talón neutro, eje talón dedos neutro, aumento de arco plantar. Pie derecho: talón varo, eje talón dedos pasa por 4 espacio interdigital, aumento del arco plantar, con zona de presión en cabeza del primer metatarsiano. Examen neurológico: dorsiflexores del tobillo 4/5, invertores del pie 5/5, evertores del pie 4/5 bilateral. Reflejos osteotendinosos patelar y aquiliano +/++++ bilateral. ¿Cuál de los siguientes es el examen que se debe solicitar?",
    options: [
      ["Electromiografía y velocidad de conducción nerviosa de 4 extremidades"],
      [
        "Rayos X AP de lateral columna lumbar y AP y lateral ambos pies con apoyo",
        "Las radiografías describen la deformidad, pero no explican la debilidad ni la hiporreflexia, que orientan a una neuropatía.",
      ],
      [
        "Resonancia magnética nuclear de columna lumbar sin contraste",
        "Se pensaría en disrafismo o médula anclada con signos de motoneurona superior o asimetría marcada; aquí la debilidad es distal, simétrica e hiporrefléxica.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ortopedia pediátrica porque evalúa el pie cavo.\n\nLa clave no es la radiografía.\nLa clave es:\nPie cavo bilateral progresivo con debilidad de dorsiflexores y evertores e hiporreflexia = neuropatía periférica (Charcot-Marie-Tooth): electromiografía y velocidades de conducción de las cuatro extremidades.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 10 años.\n- Deformidad progresiva.\n- Bilateral.\n- Arco plantar aumentado.\n- Talón varo.\n- Debilidad de dorsiflexores y evertores.\n- Reflejos disminuidos.\n\nEsto corresponde a:\nPie cavo neurológico.\n\nRecordemos:\n• Pie cavo bilateral: causa neurológica hasta demostrar lo contrario.\n• CMT: debilidad peronea, hiporreflexia.\n• Unilateral: lesión medular (RM).\n• EMG/VCN: neuropatía desmielinizante o axonal.\n• Estudio genético.\n\nPor lo tanto:\nEMG y VCN.\n\n¿Por qué la opción A es la respuesta correcta?\nDefine la neuropatía periférica.\n\n¿Por qué fallan las otras opciones?\n- Opción B: las radiografías describen la deformidad, no la causa.\n- Opción C: la RM lumbar sirve si hay signos de lesión central o asimetría.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Deformidad = rayos X.\"\nPero el examen exige priorizar:\nLa causa.\nEl dato decisivo es:\nDebilidad peronea e hiporreflexia.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Examen neurológico.\n2. EMG/VCN.\n3. Genética.\n4. Ortesis.\n5. Cirugía.\n\nPerlas de examen\n✅ Pie cavo bilateral.\n✅ CMT.\n✅ Hiporreflexia.\n✅ EMG.\n✅ Peroneos débiles.\n\nReferencias\n• Campbell. Cirugía ortopédica.\n• Tachdjian. Ortopedia pediátrica.\n• Nelson. Tratado de pediatría.",
    correct: "A",
    explanation:
      "Pie cavo-varo progresivo bilateral + debilidad distal de dorsiflexores y evertores (peroneos) + hiporreflexia (+/++++) = neuropatía periférica hereditaria: Charcot-Marie-Tooth (la más común, CMT1A por duplicación de PMP22).\n\nTodo pie cavo progresivo es neurológico hasta demostrar lo contrario. El estudio indicado es la electromiografía con velocidades de conducción nerviosa en las 4 extremidades (velocidad muy baja = desmielinizante CMT1; normal con amplitudes bajas = axonal CMT2), seguida de estudio genético. El prueba de Coleman define si el retropié varo es flexible.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, pie cavo que progresa + peroneos débiles + reflejos apagados = Charcot-Marie-Tooth. Pide neuroconducciones.\n\n*En el material original solo se leen tres opciones.*",
    keyPoints: [
      "Pie cavo progresivo = causa neurológica hasta demostrar lo contrario.",
      "CMT: debilidad peronea distal, hiporreflexia, pie cavo-varo.",
      "Estudio: EMG/velocidades de conducción y genética.",
    ],
  }),
  q({
    id: "udea-real-50",
    examArea: "MEDICINA DEL DEPORTE",
    topic: "ESGUINCE LATERAL DE TOBILLO",
    difficulty: "medium",
    tags: ["examen-real", "ortopedia", "lesiones-deportivas"],
    statement:
      "Hombre de 32 años quien sufrió trauma en inversión del tobillo derecho. Al llegar al servicio de urgencias se observa edema perimaleolar moderado, equimosis en cara medial y lateral del tobillo que va hasta la cara lateral y plantar del pie, marcha con cojera evitando el apoyo. Manifiesta dolor con la palpación. No hay dolor en la base del quinto metatarsiano. Radiografías anteroposterior, lateral y oblicua (mortaja): descarta fracturas. Adicional a suministrar analgesia ¿Cuál de las siguientes es la conducta adecuada?",
    options: [
      [
        "Recomendar apoyo precoz e iniciar fisioterapia de inmediato",
        "El tratamiento funcional aplica a los esguinces leves-moderados; con incapacidad para apoyar y equimosis extensa (grado III) se prefiere una inmovilización corta inicial.",
      ],
      ["Inmovilizar con férula, utilizar muletas y fisioterapia al terminar inmovilización"],
      [
        "Aplicar una férula y remitir para cirugía",
        "La cirugía no es el manejo inicial del esguince lateral, ni siquiera del grado III; se reserva para inestabilidad crónica.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina del deporte porque evalúa el esguince de tobillo grave.\n\nLa clave no es la cirugía.\nLa clave es:\nEsguince en inversión con edema, equimosis extensa e incapacidad para apoyar, sin fractura = esguince grave (grado III): férula, muletas y fisioterapia al terminar la inmovilización.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 32 años.\n- Inversión.\n- Edema moderado.\n- Equimosis extensa.\n- No apoya.\n- Dolor.\n- Sin fractura.\n\nEsto corresponde a:\nEsguince lateral de tobillo grave.\n\nRecordemos:\n• Grado I: distensión.\n• Grado II: ruptura parcial.\n• Grado III: ruptura completa.\n• Ottawa: radiografía.\n• Grado III: inmovilización corta (≈10 días).\n• Cirugía: rara.\n\nPor lo tanto:\nFérula y muletas.\n\n¿Por qué la opción B es la respuesta correcta?\nUna inmovilización corta reduce el dolor y mejora la recuperación.\n\n¿Por qué fallan las otras opciones?\n- Opción A: el apoyo precoz es para esguinces leves o moderados.\n- Opción C: la cirugía no está indicada de entrada.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Ruptura = cirugía.\"\nPero el examen exige priorizar:\nEl manejo funcional.\nEl dato decisivo es:\nNo apoya y equimosis extensa.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Ottawa.\n2. Radiografía.\n3. Inmovilizar.\n4. Muletas.\n5. Fisioterapia.\n\nPerlas de examen\n✅ Ottawa.\n✅ Grado III.\n✅ Férula corta.\n✅ Fisioterapia.\n✅ Cirugía rara.\n\nReferencias\n• Vuurberg G, et al. Ankle Sprain Guideline. Br J Sports Med (2018).\n• Brukner y Khan. Medicina deportiva clínica.\n• Rockwood y Green. Fracturas en el adulto.",
    correct: "B",
    explanation:
      "Esguince lateral de tobillo severo (probable grado III): incapacidad para apoyar, edema importante y equimosis extensa que llega al pie, con radiografías sin fractura (reglas de Ottawa aplicadas).\n\nEn esguinces severos, un periodo corto de inmovilización (férula/bota o yeso bajo la rodilla por ~10 días) con muletas mejora la recuperación frente a un vendaje simple (Lamb et al., Lancet 2009), seguido de rehabilitación funcional: rango de movimiento, fortalecimiento de peroneos y entrenamiento propioceptivo para prevenir la inestabilidad crónica. Los grados I–II se manejan con apoyo precoz y tratamiento funcional.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, esta es de medicina del deporte: el esguince que no deja apoyar se inmoviliza corto y después se rehabilita; la propiocepción es la que evita el siguiente esguince.\n\n*Clave elaborada por el equipo Método Q (el examen no trae respuestas). En el material original solo se leen tres opciones.*",
    keyPoints: [
      "Reglas de Ottawa para decidir radiografía.",
      "Esguince severo: inmovilización corta (~10 días) y luego rehabilitación.",
      "Propiocepción y peroneos: prevención de recaída e inestabilidad crónica.",
    ],
  }),
];
