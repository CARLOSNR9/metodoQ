import { buildUdeaQuestion as q } from "./build-question";

/** Examen real de admisión UdeA · preguntas 31–40 (clave Método Q). */
export const UDEA_EXAMEN_REAL_31_40 = [
  q({
    id: "udea-real-31",
    examArea: "MEDICINA INTERNA",
    topic: "INSUFICIENCIA CARDÍACA CON FEVI REDUCIDA",
    difficulty: "hard",
    tags: ["examen-real", "cardiologia"],
    statement:
      "Hombre de 61 años. Consulta por disnea y bendopnea de varios meses de evolución que no han empeorado recientemente. Toma enalapril, espironolactona, empagliflozina 25 mg, metoprolol tartrato y furosemida intermitente a necesidad. Antecedente: infarto del miocardio 3 años antes. Examen físico: frecuencia cardiaca 109/min, pulso 89/min, hepatomegalia, edema bilateral con fóvea en extremidades inferiores. Laboratorio: potasio 3,3 mmol/L, creatinina 0,7 mg/dL, BNP elevado, Hb glicada 5 %. EKG: RR variable, QRS 100 mseg. Ecocardiograma: FEVI 35%. De acuerdo con las guías AHA y ESC ¿Cuál de las siguientes es la modificación a la terapia médica recomendada para disminuir la probabilidad de presentar eventos cardiovasculares en este paciente?",
    options: [
      [
        "Adicionar digoxina oral, cambiar a metoprolol a bisoprolol y suspender espironolactona",
        "La digoxina no reduce mortalidad y suspender la espironolactona quita uno de los cuatro pilares (el potasio bajo, de hecho, favorece mantenerla).",
      ],
      [
        "Aumentar furosemida, continuar metoprolol tartrato y enalapril",
        "El diurético alivia la congestión pero no reduce eventos; el metoprolol tartrato no es un betabloqueador con evidencia en IC.",
      ],
      ["Cambiar a metoprolol succinato, cambiar enalapril por sacubitril valsartan y disminuir empagliflozina a 10 mg"],
      [
        "Cambiar a nevibolol, cambiar IECA por ARA2 y suspender empagliflozina y remitir para terapia de resincronización",
        "El ARA2 solo se usa si no se tolera IECA/ARNI; suspender el iSGLT2 quita un pilar, y con QRS de 100 ms no hay indicación de resincronización.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cardiología porque evalúa la terapia de la insuficiencia cardíaca con FEVI reducida.\n\nLa clave no es la digoxina.\nLa clave es:\nIC con FEVI de 35 % sintomática = cuatro pilares en su forma con evidencia: betabloqueador con evidencia (metoprolol succinato, no tartrato), ARNI en lugar de IECA, antagonista mineralocorticoide e iSGLT2 a dosis de IC (empagliflozina 10 mg).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 61 años.\n- Infarto previo.\n- Disnea y bendopnea.\n- Edema.\n- Hepatomegalia.\n- FEVI de 35 %.\n- Metoprolol tartrato.\n- Enalapril.\n- Empagliflozina 25 mg.\n- K de 3,3.\n\nEsto corresponde a:\nIC con FEVI reducida en terapia subóptima.\n\nRecordemos los 4 pilares:\n• Betabloqueador: bisoprolol, carvedilol, metoprolol succinato, nebivolol.\n• ARNI (sacubitril-valsartán) preferido sobre IECA.\n• Espironolactona.\n• iSGLT2: empagliflozina 10 mg o dapagliflozina 10 mg.\n\nPor lo tanto:\nAjustar a fármacos con evidencia.\n\n¿Por qué la opción C es la respuesta correcta?\nUsa las formas y dosis que reducen eventos.\n\n¿Por qué fallan las otras opciones?\n- Opción A: suspender la espironolactona quita un pilar que reduce mortalidad.\n- Opción B: el metoprolol tartrato y el enalapril no son la terapia óptima.\n- Opción D: suspender empagliflozina quita un pilar y el QRS de 100 ms no indica resincronización.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Ya tiene betabloqueador.\"\nPero el examen exige priorizar:\nEl betabloqueador correcto.\nEl dato decisivo es:\nMetoprolol tartrato.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. ARNI.\n2. Betabloqueador con evidencia.\n3. Espironolactona.\n4. iSGLT2.\n5. Diurético según congestión.\n\nPerlas de examen\n✅ 4 pilares.\n✅ Metoprolol succinato.\n✅ ARNI.\n✅ Empagliflozina 10 mg.\n✅ Resincronización si QRS de 150 ms o más.\n\nReferencias\n• ESC Guidelines for Heart Failure (2021, actualización 2023).\n• AHA/ACC/HFSA Guideline for Heart Failure (2022).\n• Braunwald. Tratado de cardiología.",
    correct: "C",
    explanation:
      "Insuficiencia cardíaca con FEVI reducida (35%), sintomática (NYHA II–III), con probable fibrilación auricular (RR variable, déficit de pulso). Los cuatro pilares que reducen mortalidad y hospitalización:\n1. ARNI (sacubitril-valsartán): superior al IECA (PARADIGM-HF) → reemplazar enalapril (lavado de 36 h).\n2. Betabloqueador con evidencia: metoprolol SUCCINATO, bisoprolol o carvedilol (el tartrato no la tiene).\n3. ARM: espironolactona (mantener; además corrige la hipocalemia).\n4. iSGLT2: empagliflozina 10 mg es la dosis para IC; 25 mg es la dosis glucémica y este paciente no es diabético (HbA1c 5%).\nTerapia de resincronización: QRS ≥130–150 ms con BRIHH.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, los cuatro fantásticos: ARNI, betabloqueador correcto, espironolactona y gliflozina 10 mg.",
    keyPoints: [
      "4 pilares en ICFEr: ARNI/IECA, BB con evidencia, ARM, iSGLT2.",
      "BB con evidencia: metoprolol succinato, bisoprolol, carvedilol, nebivolol (>70 años).",
      "Empagliflozina/dapagliflozina 10 mg en IC.",
    ],
  }),
  q({
    id: "udea-real-32",
    examArea: "MEDICINA INTERNA",
    topic: "HIPERCOLESTEROLEMIA FAMILIAR E INTOLERANCIA A ESTATINAS",
    difficulty: "hard",
    tags: ["examen-real", "cardiologia", "lipidos"],
    statement:
      "Mujer de 55 años. Asiste a cita de control cardiovascular. Antecedente: obesidad y dislipidemia a temprana edad, en tratamiento con ezetimibe 25 mg día. Ha tomado atorvastatina y rosuvastatina que generaron intensas mialgias. Puntuación de la Red Holandesa de Clínicas de Lípidos (Score Holandés) con alta probabilidad de hipercolesterolemia familiar. Examen físico: sin xantomas o xantelasmas. Laboratorio colesterol total 250 mg/dL, triglicéridos 100 mg/dL, HDL 30 mg/dL, creatinfosfoquinasa 566 UI/L, ALT 76 UI/L. ¿Cuál de los siguientes es el esquema de tratamiento recomendado para esta paciente?",
    options: [
      ["Alirocumab"],
      [
        "Inclisiran y ácido bempedoico",
        "Son opciones de segunda línea con menos evidencia en desenlaces duros que los anticuerpos anti-PCSK9 en hipercolesterolemia familiar.",
      ],
      [
        "Orlistat y aumentar dosis de ezetimibe",
        "La dosis de ezetimibe es 10 mg/día (no se aumenta) y el orlistat no trata la hipercolesterolemia familiar.",
      ],
      [
        "Simvastatina",
        "Ya presentó intolerancia muscular a dos estatinas, con CK elevada; reintentar otra no es el esquema recomendado.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de endocrinología porque evalúa la hipercolesterolemia familiar con intolerancia a estatinas.\n\nLa clave no es otra estatina.\nLa clave es:\nHipercolesterolemia familiar probable con intolerancia documentada a dos estatinas (mialgias y CPK alta) y ya en ezetimiba = inhibidor de PCSK9 (alirocumab o evolocumab).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 55 años.\n- Dislipidemia temprana.\n- Score holandés alto.\n- Mialgias con atorvastatina y rosuvastatina.\n- Ezetimiba.\n- Colesterol total de 250.\n- CPK alta.\n- ALT alta.\n\nEsto corresponde a:\nHipercolesterolemia familiar con intolerancia a estatinas.\n\nRecordemos:\n• Estatinas: primera línea.\n• Intolerancia: probar otra estatina o dosis baja.\n• Ezetimiba.\n• iPCSK9: reducen LDL 60 % y eventos.\n• Ácido bempedoico e inclisirán: opciones adicionales.\n\nPor lo tanto:\nAlirocumab.\n\n¿Por qué la opción A es la respuesta correcta?\nEs potente, con evidencia en eventos y sin miotoxicidad.\n\n¿Por qué fallan las otras opciones?\n- Opción B: combina dos fármacos de menor evidencia en eventos para este escenario.\n- Opción C: el orlistat no baja el LDL de forma significativa y la ezetimiba no se usa a dosis mayores de 10 mg.\n- Opción D: ya tuvo miotoxicidad con estatinas y la CPK está alta.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Probar otra estatina.\"\nPero el examen exige priorizar:\nLa intolerancia documentada.\nEl dato decisivo es:\nDos estatinas con mialgias y CPK alta.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Score holandés.\n2. Estatina.\n3. Ezetimiba.\n4. iPCSK9.\n5. Tamizaje familiar.\n\nPerlas de examen\n✅ Score holandés.\n✅ iPCSK9.\n✅ Ezetimiba 10 mg.\n✅ Tamizaje en cascada.\n✅ Intolerancia a estatinas.\n\nReferencias\n• ESC/EAS Guidelines for Dyslipidaemias (2019, actualización 2025).\n• Sabatine MS, et al. FOURIER. N Engl J Med (2017).\n• Williams. Tratado de endocrinología.",
    correct: "A",
    explanation:
      "Hipercolesterolemia familiar probable (Dutch Lipid Clinic Network) con intolerancia a estatinas (mialgias con dos estatinas, CK elevada). LDL calculado (Friedewald): 250 − 30 − 100/5 = 200 mg/dL, muy por encima de la meta (<100, o <70/<55 según el riesgo), pese a ezetimibe.\n\nCuando no se pueden usar estatinas y el LDL sigue alto con ezetimibe, el paso recomendado son los anticuerpos monoclonales anti-PCSK9 (alirocumab o evolocumab), que bajan el LDL ~50–60% y reducen eventos (ODYSSEY OUTCOMES, FOURIER).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, HF que no tolera estatinas y sigue con LDL de 200: anti-PCSK9. Y recuerda, ezetimibe es 10 mg, no se sube.",
    keyPoints: [
      "Friedewald: LDL = CT − HDL − TG/5.",
      "Intolerancia a estatinas + LDL alto con ezetimibe → anti-PCSK9.",
      "Dutch Lipid Clinic Network: score para HF.",
    ],
  }),
  q({
    id: "udea-real-33",
    examArea: "CIRUGÍA",
    topic: "ENFERMEDAD ARTERIAL PERIFÉRICA",
    difficulty: "medium",
    tags: ["examen-real", "vascular"],
    statement:
      "Mujer de 77 años con dolor en las pantorrillas al caminar que mejora con el reposo. Antecedente: 4 hijos, dislipidemia e infarto del miocardio 10 años antes. Examen físico: dilatación varicosa tortuosa en cara interna de ambas piernas. Edema bilateral y pigmentación cutánea en tercio distal de las piernas, pulsos tibiales posteriores y pedios disminuidos. ¿Cuál de las siguientes es la conducta más adecuada?",
    options: [
      [
        "Iniciar daflón oral y escleroterapia venosa",
        "Trata la insuficiencia venosa, pero la claudicación con pulsos disminuidos es arterial y debe estudiarse primero.",
      ],
      [
        "Iniciar medias de gradiente de presión",
        "La compresión está contraindicada (o debe ajustarse) en enfermedad arterial significativa: primero hay que medir la perfusión.",
      ],
      ["Realizar doppler arterial miembros inferiores"],
      [
        "Realizar pletismografía miembros inferiores",
        "Aporta información venosa; no es el estudio inicial de la claudicación arterial.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía vascular porque evalúa la enfermedad arterial periférica.\n\nLa clave no son las várices.\nLa clave es:\nDolor en pantorrillas al caminar que cede con el reposo y pulsos distales disminuidos en paciente con aterosclerosis = claudicación arterial: estudio arterial (índice tobillo-brazo y Doppler arterial), aunque coexistan várices.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 77 años.\n- Claudicación.\n- Dislipidemia.\n- Infarto previo.\n- Várices.\n- Edema.\n- Pigmentación.\n- Pulsos distales disminuidos.\n\nEsto corresponde a:\nEnfermedad arterial periférica con insuficiencia venosa asociada.\n\nRecordemos:\n• Claudicación: dolor al caminar que cede al reposo.\n• ITB menor de 0,9: diagnóstico.\n• Doppler: localiza.\n• Medias de compresión: contraindicadas si hay isquemia importante.\n• Venoso: dolor al estar de pie, mejora al elevar.\n\nPor lo tanto:\nDoppler arterial.\n\n¿Por qué la opción C es la respuesta correcta?\nConfirma la enfermedad arterial antes de tratar las várices.\n\n¿Por qué fallan las otras opciones?\n- Opción A: tratar las várices no explica la claudicación.\n- Opción B: las medias de compresión pueden empeorar una isquemia no evaluada.\n- Opción D: la pletismografía no es el estudio de elección.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Tiene várices = es venoso.\"\nPero el examen exige priorizar:\nLos pulsos.\nEl dato decisivo es:\nClaudicación con pulsos disminuidos.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Pulsos.\n2. ITB.\n3. Doppler arterial.\n4. Estatina y antiagregante.\n5. Ejercicio supervisado.\n\nPerlas de examen\n✅ Claudicación.\n✅ ITB menor de 0,9.\n✅ Doppler.\n✅ Sin medias sin ITB.\n✅ Ejercicio.\n\nReferencias\n• ACC/AHA Guideline for Lower Extremity PAD (2024).\n• ESC Guidelines for Peripheral Arterial Diseases (2024).\n• Rutherford. Cirugía vascular.",
    correct: "C",
    explanation:
      "La paciente tiene dos enfermedades: insuficiencia venosa crónica (várices, edema, pigmentación) y enfermedad arterial periférica (claudicación intermitente que cede con el reposo + pulsos distales disminuidos + aterosclerosis conocida).\n\nLa claudicación con pulsos disminuidos obliga a estudiar la circulación arterial: índice tobillo-brazo (ITB <0,9) y ecografía Doppler arterial. Esto además es imprescindible antes de prescribir compresión (contraindicada si el ITB <0,5–0,6). Tratamiento de la EAP: ejercicio supervisado, estatina, antiagregante, dejar de fumar, cilostazol.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, si le duele al caminar y se le alivia al parar, es arterial aunque tenga várices. Mide el ITB/Doppler antes de ponerle medias.",
    keyPoints: [
      "Claudicación intermitente + pulsos disminuidos = EAP.",
      "Estudio: ITB y Doppler arterial.",
      "Medias de compresión: contraindicadas si hay isquemia significativa.",
    ],
  }),
  q({
    id: "udea-real-34",
    examArea: "MEDICINA INTERNA",
    topic: "DIAGNÓSTICO DE FIBRILACIÓN AURICULAR",
    difficulty: "easy",
    tags: ["examen-real", "cardiologia", "arritmias"],
    statement:
      "Hombre de 68 años, consulta por episodios recurrentes de palpitaciones rápidas y cansancio generalizado durante las últimas semanas. Usa un smartwatch con capacidad de monitoreo del ritmo cardíaco. Durante una caminata recibió una alerta de ritmo cardíaco irregular, con el siguiente reporte: frecuencia cardiaca promedio: 125 lat/min, duración del episodio: 3 minutos, variabilidad del ritmo cardíaco: alta irregularidad. Antecedentes: hipertensión arterial y diabetes mellitus tipo 2, controladas. No refiere antecedentes de otras enfermedades cardiovasculares ni eventos cerebrovasculares. ¿Cuál de las siguientes es la conducta inicial más adecuada para confirmar el diagnóstico?",
    options: [
      [
        "Aceptar el diagnóstico de fibrilación auricular sugerido por el smartwatch",
        "La alerta por fotopletismografía es solo un tamizaje; el diagnóstico exige un registro electrocardiográfico.",
      ],
      [
        "Indicar un ecocardiograma transtorácico",
        "El ecocardiograma se pide después de confirmar la FA, para evaluar estructura y función; no la diagnostica.",
      ],
      ["Realizar un electrocardiograma durante un episodio sospechoso"],
      [
        "Solicitar una prueba de esfuerzo con ejercicio",
        "No es el método para documentar una arritmia paroxística.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cardiología porque evalúa el diagnóstico de fibrilación auricular.\n\nLa clave no es el smartwatch.\nLa clave es:\nAlerta de ritmo irregular en un dispositivo portátil = sospecha; la FA se confirma con un ECG (12 derivaciones o monitoreo) que muestre al menos 30 segundos del ritmo.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 68 años.\n- Palpitaciones.\n- Cansancio.\n- Alerta del smartwatch.\n- FC de 125.\n- 3 minutos.\n- Ritmo irregular.\n- HTA.\n- DM2.\n\nEsto corresponde a:\nSospecha de FA paroxística.\n\nRecordemos:\n• Diagnóstico: ECG con FA de 30 segundos o más.\n• Smartwatch: tamizaje, no diagnóstico.\n• Holter o monitor de eventos.\n• Luego: CHA2DS2-VASc.\n• Ecocardiograma después del diagnóstico.\n\nPor lo tanto:\nECG durante el episodio.\n\n¿Por qué la opción C es la respuesta correcta?\nEs el estándar para confirmar la arritmia.\n\n¿Por qué fallan las otras opciones?\n- Opción A: el smartwatch no basta para diagnosticar.\n- Opción B: el ecocardiograma no muestra la arritmia.\n- Opción D: la prueba de esfuerzo no es para diagnosticar FA.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"El reloj ya lo dijo.\"\nPero el examen exige priorizar:\nLa confirmación.\nEl dato decisivo es:\nAlerta de dispositivo.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. ECG.\n2. Holter.\n3. CHA2DS2-VASc.\n4. Ecocardiograma.\n5. Anticoagular.\n\nPerlas de examen\n✅ 30 segundos.\n✅ ECG.\n✅ Smartwatch = tamizaje.\n✅ Holter.\n✅ CHA2DS2-VASc.\n\nReferencias\n• ESC Guidelines for Atrial Fibrillation (2024).\n• ACC/AHA/ACCP/HRS Guideline for Atrial Fibrillation (2023).\n• Braunwald. Tratado de cardiología.",
    correct: "C",
    explanation:
      "ESC 2020/2024: el diagnóstico de fibrilación auricular requiere documentación electrocardiográfica — ECG de 12 derivaciones o trazado de una derivación ≥30 segundos — sin ondas P discernibles y con RR irregular. Las alertas de relojes por fotopletismografía son tamizaje; un ECG de una derivación generado por el propio dispositivo puede servir si es interpretado por un médico.\n\nPara episodios paroxísticos: ECG durante los síntomas, Holter 24–48 h o monitor de eventos. Luego: CHA₂DS₂-VASc (este paciente: HTA 1 + DM 1 + edad 65–74 1 = 3 → anticoagular) y ecocardiograma.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, el reloj avisa, pero el que diagnostica es el electro. Sin ECG no hay FA.",
    keyPoints: [
      "FA se confirma con ECG (12 derivaciones o ≥30 s en una derivación).",
      "Paroxística: Holter o monitor de eventos.",
      "CHA₂DS₂-VASc ≥2 en hombres → anticoagular.",
    ],
  }),
  q({
    id: "udea-real-35",
    examArea: "MEDICINA INTERNA",
    topic: "SÍNDROME DE GILBERT",
    difficulty: "easy",
    tags: ["examen-real", "hepatologia"],
    statement:
      "Hombre de 25 años, consulta porque desde hace muchos años nota episodios intermitentes de ictericia en escleras, que usualmente aparecían con los resfriados. Recientemente, desde que inició ayuno intermitente, los episodios han aparecido más frecuentemente. No ha tenido dolor abdominal, ni acolia, su peso ha estado estable. Antecedentes: migraña, toma acetaminofén intermitentemente, máximo 2 g al día. Examen físico: hidratado, tinte ictérico en las escleras, sin ictericia en otras regiones corporales, no tiene hepatomegalia ni estigmas de enfermedad hepática. Laboratorio: bilirrubina total 4.5 mg/dL, bilirrubina directa 0.6 mg/dL, fosfatasa alcalina 90 UI/L, gammaglutamil transferasa 20 UI/L, AST 23 UI/L, ALT 28 UI/L, hemoglobina 15 g/dL, deshidrogenasa láctica 120 UI/L, haptoglobina 124 mg/dL (referencia 41 a 165 mg/dL). Ecografía abdominal normal. ¿Cuál de las siguientes condiciones explica mejor los síntomas de este paciente?",
    options: [
      [
        "Hemólisis",
        "La hemoglobina, la LDH y la haptoglobina son normales: no hay hemólisis.",
      ],
      [
        "Hepatitis B crónica",
        "Las transaminasas son normales y la hiperbilirrubinemia es indirecta; no hay daño hepatocelular.",
      ],
      [
        "Hepatotoxicidad por acetaminofén",
        "Con ≤2 g/día no se espera toxicidad, y daría elevación marcada de transaminasas.",
      ],
      ["Síndrome de Gilbert"],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de hepatología porque evalúa la hiperbilirrubinemia indirecta.\n\nLa clave no es la hemólisis.\nLa clave es:\nJoven con ictericia leve intermitente desencadenada por infecciones o ayuno, bilirrubina indirecta elevada, enzimas normales y sin hemólisis = síndrome de Gilbert.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 25 años.\n- Ictericia intermitente.\n- Con resfriados.\n- Con ayuno.\n- Bilirrubina total de 4,5.\n- Directa de 0,6.\n- Enzimas normales.\n- Hb normal.\n- LDH normal.\n- Haptoglobina normal.\n\nEsto corresponde a:\nSíndrome de Gilbert.\n\nRecordemos:\n• Déficit leve de UGT1A1.\n• Bilirrubina indirecta, menor de 5-6.\n• Desencadenantes: ayuno, infección, estrés.\n• Benigno.\n• Crigler-Najjar: más grave.\n\nPor lo tanto:\nGilbert.\n\n¿Por qué la opción D es la respuesta correcta?\nExplica el patrón y los desencadenantes.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no hay anemia, LDH alta ni haptoglobina baja.\n- Opción B: las transaminasas son normales.\n- Opción C: 2 g al día de acetaminofén no causa hepatotoxicidad y las enzimas son normales.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Ictericia = enfermedad hepática.\"\nPero el examen exige priorizar:\nEl tipo de bilirrubina.\nEl dato decisivo es:\nIndirecta con ayuno.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Fraccionar bilirrubina.\n2. Enzimas.\n3. Hemólisis.\n4. Diagnóstico.\n5. Tranquilizar.\n\nPerlas de examen\n✅ UGT1A1.\n✅ Indirecta.\n✅ Ayuno.\n✅ Benigno.\n✅ Sin tratamiento.\n\nReferencias\n• Sherlock. Enfermedades del hígado.\n• Sleisenger y Fordtran. Enfermedades gastrointestinales y hepáticas.\n• Harrison. Principios de medicina interna.",
    correct: "D",
    explanation:
      "Hiperbilirrubinemia INDIRECTA aislada (directa <20% del total), con transaminasas, fosfatasa alcalina, GGT y ecografía normales y sin hemólisis (Hb, LDH y haptoglobina normales), que aparece con el ayuno, las infecciones, el estrés o el ejercicio intenso = síndrome de Gilbert.\n\nEs una deficiencia leve de la UDP-glucuronosiltransferasa (gen UGT1A1), benigna, presente en 3–7% de la población. No requiere tratamiento; solo tranquilizar. Ojo con fármacos que se glucuronidan (irinotecán).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, joven con ictericia leve cuando ayuna o se enferma, todo normal excepto la indirecta: Gilbert. Se tranquiliza y punto.",
    keyPoints: [
      "Gilbert: hiperbilirrubinemia indirecta aislada, sin hemólisis.",
      "Desencadenantes: ayuno, infecciones, estrés, ejercicio.",
      "Benigno; no requiere tratamiento.",
    ],
  }),
  q({
    id: "udea-real-36",
    examArea: "MEDICINA INTERNA",
    topic: "HIPERPARATIROIDISMO PRIMARIO",
    difficulty: "medium",
    tags: ["examen-real", "endocrinologia"],
    statement:
      "Mujer de 58 años quien asiste a consulta de control de riesgo cardiovascular. Solo describe constipación en los últimos 3 meses. Antecedentes: Hipertensión diagnosticada 2 años antes. Toma irbesartán 300 mg al día, amlodipino 10 mg al día, espironolactona 25 mg/día y carvedilol 25 mg cada 12 horas. Examen físico: presión arterial 160 /90 mmHg (promedio de 3 mediciones), frecuencia cardiaca 78 lat/min, resto del examen sin hallazgos anormales. Laboratorio: calcio 12 mg/dL, potasio 4.0 mEq/L; sodio 138 mEq/L, creatinina 1,5 mg/dL, hemoglobina 13,5 g/dL, 25 hidroxi-vitamina D 36 ng/mL (ref: 30 – 40 ng/mL) y hormona paratiroidea 176 pg/dL (ref: 10 a 55 pg/dL). ¿Cuál de los siguientes es el diagnóstico correcto?",
    options: [
      [
        "Enfermedad renal crónica con hiperparatiroidismo secundario",
        "En el secundario el calcio es normal o bajo; aquí está alto.",
      ],
      [
        "Hipercalcemia por diuréticos",
        "Las tiazidas pueden subir el calcio, pero ella toma espironolactona; y la PTH estaría suprimida.",
      ],
      ["Hiperparatiroidismo primario"],
      [
        "Neoplasia oculta con hipercalcemia maligna",
        "La hipercalcemia maligna (PTHrP, metástasis) suprime la PTH.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de endocrinología porque evalúa la hipercalcemia.\n\nLa clave no es la neoplasia oculta.\nLa clave es:\nHipercalcemia con PTH elevada (inapropiada) y vitamina D normal = hiperparatiroidismo primario.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 58 años.\n- Estreñimiento.\n- HTA resistente.\n- Calcio de 12.\n- PTH de 176.\n- Vitamina D normal.\n- Creatinina de 1,5.\n\nEsto corresponde a:\nHiperparatiroidismo primario.\n\nRecordemos:\n• Calcio alto + PTH alta = primario.\n• Calcio alto + PTH baja = maligna u otra.\n• Secundario: calcio normal o bajo.\n• Adenoma (85 %).\n• Cirugía: calcio mayor de 1 mg/dL sobre el límite, TFG menor de 60, osteoporosis, litiasis.\n\nPor lo tanto:\nPrimario.\n\n¿Por qué la opción C es la respuesta correcta?\nLa PTH alta con calcio alto define el cuadro.\n\n¿Por qué fallan las otras opciones?\n- Opción A: en la ERC el calcio es normal o bajo.\n- Opción B: no toma tiazidas y la PTH estaría suprimida.\n- Opción D: en la hipercalcemia maligna la PTH está suprimida.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Creatinina alta = secundario.\"\nPero el examen exige priorizar:\nEl calcio.\nEl dato decisivo es:\nCalcio alto con PTH alta.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Calcio.\n2. PTH.\n3. Vitamina D.\n4. Imagen (sestamibi).\n5. Paratiroidectomía.\n\nPerlas de examen\n✅ PTH alta.\n✅ Adenoma.\n✅ Estreñimiento.\n✅ Sestamibi.\n✅ Cirugía.\n\nReferencias\n• International Workshop on Primary Hyperparathyroidism (2022).\n• Williams. Tratado de endocrinología.\n• Harrison. Principios de medicina interna.",
    correct: "C",
    explanation:
      "Hipercalcemia (12 mg/dL) con PTH ELEVADA (inapropiada) y vitamina D normal = hiperparatiroidismo primario (adenoma paratiroideo en ~85%). Clínica: 'huesos, piedras, quejidos abdominales (constipación) y gemidos psíquicos'; la HTA resistente y la disfunción renal pueden asociarse.\n\nIndicaciones de paratiroidectomía en asintomáticos: calcio >1 mg/dL sobre el límite superior, TFG <60, osteoporosis o fracturas vertebrales, nefrolitiasis/hipercalciuria, edad <50 años. Esta paciente cumple (calcio 12 y creatinina 1,5). Localizar con gammagrafía sestamibi y ecografía.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, calcio alto + PTH alta = primario. Calcio alto + PTH baja = maligno o vitamina D. Calcio normal/bajo + PTH alta = secundario.",
    keyPoints: [
      "Calcio ↑ + PTH ↑ = hiperparatiroidismo primario.",
      "Calcio ↑ + PTH ↓ = maligno (PTHrP), vitamina D, granulomas.",
      "Cirugía si Ca >1 mg/dL sobre límite, TFG <60, osteoporosis, litiasis, <50 años.",
    ],
  }),
  q({
    id: "udea-real-37",
    examArea: "NEUROLOGÍA",
    topic: "HEMATOMA EPIDURAL",
    difficulty: "medium",
    tags: ["examen-real", "trauma-craneoencefalico"],
    statement:
      "Hombre de 30 años quien bajo efectos del alcohol sufrió accidente de moto. Examen físico: Glasgow 13, lateropulsión, amnesia del evento. Herida de 5 cm en región temporal, con fractura lineal. ¿Cuál de los siguientes es el diagnóstico más probable?",
    options: [
      [
        "Contusión temporal",
        "Es posible, pero la fractura temporal apunta a la complicación clásica por lesión de la arteria meníngea media.",
      ],
      [
        "Daño axonal difuso",
        "Se asocia a mecanismos de aceleración-desaceleración con coma profundo desde el inicio (Glasgow bajo), no a Glasgow 13.",
      ],
      ["Hematoma epidural agudo"],
      [
        "Hematoma subdural",
        "Típico de ancianos y alcohólicos crónicos por ruptura de venas puente; no se asocia específicamente a fractura temporal.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurocirugía porque evalúa el hematoma epidural.\n\nLa clave no es el subdural.\nLa clave es:\nGolpe temporal con fractura lineal = lesión de la arteria meníngea media: hematoma epidural agudo.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 30 años.\n- Alcohol.\n- Accidente de moto.\n- Glasgow de 13.\n- Amnesia.\n- Herida temporal.\n- Fractura lineal.\n\nEsto corresponde a:\nHematoma epidural agudo.\n\nRecordemos:\n• Epidural: arteria meníngea media, biconvexo, intervalo lúcido.\n• Subdural: venas puente, semiluna, ancianos y alcohólicos.\n• Contusión: golpe-contragolpe.\n• DAI: aceleración, TAC casi normal.\n\nPor lo tanto:\nEpidural.\n\n¿Por qué la opción C es la respuesta correcta?\nLa fractura temporal es el sustrato típico.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la contusión no se relaciona tanto con la fractura temporal lineal.\n- Opción B: el daño axonal difuso da coma profundo, no Glasgow de 13.\n- Opción D: el subdural es venoso y no depende de la fractura temporal.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Alcohol = subdural.\"\nPero el examen exige priorizar:\nLa localización.\nEl dato decisivo es:\nFractura temporal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. ABC.\n2. Glasgow.\n3. TAC.\n4. Neurocirugía.\n5. Drenaje.\n\nPerlas de examen\n✅ Meníngea media.\n✅ Biconvexo.\n✅ Intervalo lúcido.\n✅ Fractura temporal.\n✅ Cirugía urgente.\n\nReferencias\n• Brain Trauma Foundation: Surgical Management of TBI (2006).\n• Youmans. Neurocirugía.\n• ATLS. Advanced Trauma Life Support, 10.ª ed.",
    correct: "C",
    explanation:
      "Fractura lineal de la escama temporal + trauma de alta energía en adulto joven = riesgo de lesión de la arteria meníngea media → hematoma epidural agudo (90% asociado a fractura).\n\nClínica clásica: pérdida breve de conciencia, intervalo lúcido y deterioro rápido con anisocoria (herniación uncal). En TC: lesión biconvexa (lente) que no cruza suturas. Tratamiento: craneotomía urgente si >30 cm³, >15 mm de espesor, desviación >5 mm o deterioro. El alcohol puede enmascarar la caída del Glasgow.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, fractura temporal = arteria meníngea media = epidural. Lente biconvexa que no cruza suturas.",
    keyPoints: [
      "Epidural: arteria meníngea media, fractura temporal, intervalo lúcido.",
      "TC: biconvexo, no cruza suturas.",
      "Subdural: venas puente, semiluna, ancianos y alcohólicos.",
    ],
  }),
  q({
    id: "udea-real-38",
    examArea: "NEUROLOGÍA",
    topic: "ABSCESO CEREBRAL Y EDEMA VASOGÉNICO",
    difficulty: "medium",
    tags: ["examen-real", "neuroinfeccion"],
    statement:
      "Hombre de 18 años quien tuvo episodio de sinusitis tratado parcialmente por farmaceuta. Después de interrogarlo y examinarlo, el médico considera que tiene un síndrome de hipertensión endocraneana. TAC simple y contrastada de cráneo: presencia de imagen compatible con absceso intracerebral frontal, marcado edema vasogénico. Además de la cirugía ¿Cuál de las siguientes es la mejor opción para tratarle el edema?",
    options: [
      [
        "Acetazolamida",
        "Reduce la producción de LCR (útil en hipertensión intracraneal idiopática), no el edema vasogénico.",
      ],
      ["Dexametasona"],
      [
        "Manitol",
        "Es un osmótico de rescate para herniación inminente, no el tratamiento del edema vasogénico perilesional.",
      ],
      [
        "Solución salina hipertónica",
        "Igual que el manitol: terapia osmótica temporal para crisis de hipertensión intracraneal.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurología porque evalúa el edema vasogénico.\n\nLa clave no es el manitol.\nLa clave es:\nAbsceso cerebral con edema vasogénico marcado e hipertensión endocraneana = dexametasona, que estabiliza la barrera hematoencefálica; se suma a cirugía y antibióticos.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 18 años.\n- Sinusitis mal tratada.\n- Hipertensión endocraneana.\n- Absceso frontal.\n- Edema vasogénico.\n\nEsto corresponde a:\nAbsceso cerebral con edema vasogénico.\n\nRecordemos los tipos de edema:\n• Vasogénico: tumor, absceso → dexametasona.\n• Citotóxico: isquemia → no corticoides.\n• Intersticial: hidrocefalia → derivación.\n• Manitol y salina: herniación aguda.\n\nPor lo tanto:\nDexametasona.\n\n¿Por qué la opción B es la respuesta correcta?\nActúa sobre el mecanismo del edema vasogénico.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la acetazolamida reduce LCR, no el edema.\n- Opción C: el manitol es medida de rescate en herniación.\n- Opción D: la salina hipertónica también es medida temporal.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Edema = manitol.\"\nPero el examen exige priorizar:\nEl tipo de edema.\nEl dato decisivo es:\nVasogénico.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Imagen.\n2. Antibióticos.\n3. Drenaje.\n4. Dexametasona.\n5. Foco sinusal.\n\nPerlas de examen\n✅ Vasogénico.\n✅ Dexametasona.\n✅ Citotóxico sin corticoides.\n✅ Sinusitis frontal.\n✅ Drenaje.\n\nReferencias\n• Brouwer MC, et al. Brain Abscess. N Engl J Med (2014).\n• Adams y Victor. Principios de neurología.\n• Youmans. Neurocirugía.",
    correct: "B",
    explanation:
      "El edema VASOGÉNICO (ruptura de la barrera hematoencefálica alrededor de tumores y abscesos) responde a corticoides: dexametasona (10 mg IV de carga, luego 4 mg cada 6 h), que estabiliza la barrera. En absceso se usa cuando hay efecto de masa importante o riesgo de herniación, por el tiempo más corto posible (puede reducir la penetración del antibiótico y la cápsula).\n\nLos osmóticos (manitol, salina hipertónica) son para crisis de hipertensión intracraneal o herniación. El edema CITOTÓXICO (isquemia) no responde a esteroides.\n\nAbsceso frontal tras sinusitis: flora estreptocócica y anaerobia → ceftriaxona + metronidazol + drenaje.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, edema vasogénico (tumor, absceso) = dexametasona. Edema citotóxico (infarto) = no esteroides.",
    keyPoints: [
      "Edema vasogénico → dexametasona.",
      "Manitol/salina hipertónica → herniación inminente.",
      "Absceso por sinusitis: ceftriaxona + metronidazol + drenaje.",
    ],
  }),
  q({
    id: "udea-real-39",
    examArea: "NEUROLOGÍA",
    topic: "DAÑO AXONAL DIFUSO",
    difficulty: "medium",
    tags: ["examen-real", "trauma-craneoencefalico"],
    statement:
      "Hombre de 32 años llevado a urgencias porque sufrió trauma encéfalo craneano grave al caer de un tercer piso. Examen físico: Glasgow 4/15, anisocoria por midriasis derecha. Después de dos días de estancia en UCI no recupera su estado neurológico. Tomografía de cráneo al segundo día: normal. ¿Cuál de los siguientes es el diagnóstico más probable?",
    options: [
      [
        "Contusión del mesencéfalo",
        "Una contusión de tronco con este compromiso suele ser visible o asociarse a otras lesiones en la TC.",
      ],
      ["Daño axonal difuso"],
      [
        "Disección de la arteria carótida",
        "Daría un infarto territorial visible a las 48 horas en la TC y déficit focal, no coma con TC normal.",
      ],
      [
        "Edema hidrostático",
        "No es una entidad que explique coma persistente con TC normal tras trauma grave.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurocirugía porque evalúa el daño axonal difuso.\n\nLa clave no es buscar una lesión focal.\nLa clave es:\nTCE grave por desaceleración con coma profundo persistente y TAC casi normal = daño axonal difuso.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 32 años.\n- Caída de tercer piso.\n- Glasgow de 4.\n- Anisocoria.\n- Sin mejoría en 2 días.\n- TAC normal.\n\nEsto corresponde a:\nDaño axonal difuso.\n\nRecordemos:\n• Aceleración-desaceleración.\n• Coma desde el inicio.\n• TAC normal o con petequias.\n• RM: lesiones en cuerpo calloso y tronco.\n• Mal pronóstico.\n\nPor lo tanto:\nDAI.\n\n¿Por qué la opción B es la respuesta correcta?\nExplica el coma con TAC normal.\n\n¿Por qué fallan las otras opciones?\n- Opción A: una contusión del mesencéfalo se vería en la imagen.\n- Opción C: la disección carotídea da déficit focal, no coma con TAC normal.\n- Opción D: el edema hidrostático no es una entidad del TCE.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"TAC normal = buen pronóstico.\"\nPero el examen exige priorizar:\nLa clínica.\nEl dato decisivo es:\nGlasgow de 4 con TAC normal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. TAC.\n2. Discordancia clínica.\n3. RM.\n4. Soporte.\n5. Pronóstico.\n\nPerlas de examen\n✅ Desaceleración.\n✅ TAC normal.\n✅ RM.\n✅ Cuerpo calloso.\n✅ Coma.\n\nReferencias\n• Youmans. Neurocirugía.\n• Brain Trauma Foundation Guidelines (2016).\n• Adams y Victor. Principios de neurología.",
    correct: "B",
    explanation:
      "Trauma de alta energía (aceleración-desaceleración-rotación) + coma profundo desde el inicio (Glasgow 4) + TC normal o casi normal que no explica el estado neurológico = daño axonal difuso.\n\nLas fuerzas de cizallamiento lesionan los axones en la unión sustancia gris-blanca, cuerpo calloso y tronco. La RM (secuencias de susceptibilidad SWI/GRE y difusión) es el estudio de elección y muestra microhemorragias. Pronóstico reservado; tratamiento de soporte y prevención de lesión secundaria.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, coma profundo con TAC 'limpia' = daño axonal difuso. Pide RM con SWI.",
    keyPoints: [
      "DAD: coma desde el inicio, TC normal o con petequias.",
      "Mecanismo: aceleración-desaceleración rotacional.",
      "Diagnóstico: RM (SWI, difusión).",
    ],
  }),
  q({
    id: "udea-real-40",
    examArea: "NEUROLOGÍA",
    topic: "ACV CEREBELOSO",
    difficulty: "hard",
    tags: ["examen-real", "acv"],
    statement:
      "Mujer de 40 años. Después de despertar en la mañana inició con vértigo, gran dificultad para sostenerse sentada o de pie porque se lateraliza, tuvo vómito y fue incapaz de abotonarse la camisa y ponerse los aretes porque no tenía la precisión para hacerlo. Una hora después inició cefalea occipital opresiva, intensidad de 6 /10 en la escala análoga visual del dolor, irradiada a toda la cabeza, la cual empeoró con el vómito y fue llevada a urgencias. Antecedente: migraña sin aura, resto negativo. Examen físico: presión arterial 176/108 mmHg, frecuencia cardiaca 90/minuto, frecuencia respiratoria 16/minuto, afebril. Minimental 30, sin alteración del habla, ni lenguaje. Fuerza 5 en las cuatro extremidades, no reportó alteración sensitiva, reflejos miotendinosos pendulares, sin alteración en los movimientos oculares, ni en campos visuales, cara simétrica, ataxia, disdiadococinesia. ¿Cuál de las siguientes es el tratamiento recomendado?",
    options: [
      [
        "Reducir la presión arterial 15%",
        "En ACV isquémico sin trombólisis se permite hipertensión hasta 220/120 mmHg; reducir 15% se indica solo por encima de ese umbral.",
      ],
      [
        "Realizar hemodilución con solución salina",
        "La hemodilución no ha demostrado beneficio en ACV isquémico.",
      ],
      ["Administrar ácido acetilsalicílico 300mg"],
      [
        "Iniciar alteplase 0.9 mg / kg",
        "ACV al despertar: la hora de inicio es desconocida (último momento visto normal = al acostarse); sin estudios de imagen avanzados no cumple la ventana.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurología porque evalúa el ACV cerebeloso.\n\nLa clave no es la trombólisis.\nLa clave es:\nSíndrome cerebeloso agudo (vértigo, lateropulsión, dismetría, disdiadococinesia) al despertar = ACV de hora de inicio desconocida: no trombólisis estándar; tras la imagen que descarta hemorragia, aspirina 300 mg y vigilar edema.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 40 años.\n- Al despertar.\n- Vértigo.\n- Lateropulsión.\n- Vómito.\n- Dismetría.\n- Cefalea occipital.\n- PA de 176/108.\n- Ataxia.\n- Disdiadococinesia.\n\nEsto corresponde a:\nACV isquémico cerebeloso.\n\nRecordemos:\n• Inicio al despertar: hora desconocida.\n• Sin trombólisis sin imagen avanzada.\n• Aspirina 160-325 mg en 24-48 horas.\n• PA: no bajar si es menor de 220/120.\n• Riesgo de edema e hidrocefalia.\n\nPor lo tanto:\nAspirina.\n\n¿Por qué la opción C es la respuesta correcta?\nPreviene la recurrencia temprana.\n\n¿Por qué fallan las otras opciones?\n- Opción A: sin trombólisis no se baja la PA si es menor de 220/120.\n- Opción B: la hemodilución no tiene beneficio.\n- Opción D: no se conoce la hora de inicio.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"ACV = alteplasa.\"\nPero el examen exige priorizar:\nEl tiempo.\nEl dato decisivo es:\nAl despertar.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. TAC.\n2. Hora de inicio.\n3. Aspirina.\n4. Vigilar edema.\n5. Prevención secundaria.\n\nPerlas de examen\n✅ Al despertar.\n✅ Aspirina.\n✅ PA menor de 220/120.\n✅ Edema cerebeloso.\n✅ Hidrocefalia.\n\nReferencias\n• AHA/ASA Guideline for Acute Ischemic Stroke (2019).\n• Adams y Victor. Principios de neurología.\n• Harrison. Principios de medicina interna.",
    correct: "C",
    explanation:
      "Síndrome cerebeloso agudo (vértigo, lateropulsión, ataxia, dismetría, disdiadococinesia, reflejos pendulares) al despertar = ACV isquémico de circulación posterior (cerebelo), en mujer joven: pensar también en disección vertebral.\n\nComo es un 'ACV del despertar', la hora de inicio es desconocida y queda fuera de ventana para alteplasa (salvo selección por RM con mismatch DWI-FLAIR). Tras descartar hemorragia con TC, el tratamiento es antiagregación con ASA 160–325 mg (300 mg) en las primeras 24–48 h. Presión permisiva hasta 220/120. Vigilar edema cerebeloso e hidrocefalia (puede requerir craniectomía suboccipital).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, si no sabes a qué hora empezó (se despertó así), no hay trombolítico sin imagen avanzada: TAC sin sangre → aspirina. Y no bajes la presión si está <220/120.\n\n*Clave elaborada por el equipo Método Q (el examen no trae respuestas).*",
    keyPoints: [
      "ACV al despertar = hora de inicio desconocida.",
      "Sin trombólisis: ASA 160–325 mg en 24–48 h.",
      "Presión permisiva hasta 220/120 si no se trombolisa.",
    ],
  }),
];
