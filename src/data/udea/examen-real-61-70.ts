import { buildUdeaQuestion as q } from "./build-question";

/** Examen real de admisión UdeA · preguntas 61–70 (clave Método Q). */
export const UDEA_EXAMEN_REAL_61_70 = [
  q({
    id: "udea-real-61",
    examArea: "PEDIATRÍA",
    topic: "INFECCIÓN URINARIA FEBRIL EN EL LACTANTE",
    difficulty: "medium",
    tags: ["examen-real", "nefrologia"],
    statement:
      "Lactante femenina de 4 meses llevada a consulta por sus padres debido a fiebre de 39° C de 48 horas de evolución, irritabilidad y rechazo al alimento. No presenta síntomas respiratorios ni digestivos. Examen físico: febril, buen estado general, sin signos de foco infeccioso evidente. Uroanálisis: nitritos positivos y leucocituria. Gram de orina con más de 1 bacilo gram negativo. ¿Cuál de las siguientes es la conducta más adecuada?",
    options: [
      [
        "Iniciar antibiótico oral empírico y dar de alta sin más estudios",
        "El antibiótico oral es válido si tolera la vía oral, pero rechaza el alimento, y todo lactante con IVU febril requiere ecografía renal.",
      ],
      ["Iniciar antibióticos endovenosos y solicitar una ecografía renal y de vías urinarias"],
      [
        "Realizar cistouretrografía miccional inmediatamente para descartar reflujo vesicoureteral",
        "La cistouretrografía no se hace de rutina tras el primer episodio ni durante la infección aguda; se indica si la ecografía es anormal o hay recurrencia.",
      ],
      [
        "Observar sin tratamiento y repetir el urocultivo en 48 horas",
        "Retrasar el tratamiento de una pielonefritis en un lactante aumenta el riesgo de cicatriz renal y sepsis.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la infección urinaria febril en el lactante.\n\nLa clave no es la cistografía inmediata.\nLa clave es:\nLactante menor de 6 meses con fiebre, rechazo al alimento y uroanálisis con nitritos, leucocituria y Gram positivo = pielonefritis: antibiótico IV (por la edad) y ecografía renal y de vías urinarias.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 4 meses.\n- Fiebre de 39 °C.\n- 48 horas.\n- Irritabilidad.\n- Rechazo al alimento.\n- Sin otro foco.\n- Nitritos positivos.\n- Leucocituria.\n- Bacilos gramnegativos.\n\nEsto corresponde a:\nInfección urinaria febril (pielonefritis).\n\nRecordemos:\n• Muestra por sonda o punción suprapúbica.\n• Menores de 3-6 meses o mal estado: IV.\n• Mayores y en buen estado: vía oral.\n• Ecografía en la primera ITU febril.\n• Cistouretrografía: si la ecografía es anormal o hay recurrencia.\n\nPor lo tanto:\nAntibiótico IV y ecografía.\n\n¿Por qué la opción B es la respuesta correcta?\nLa edad indica tratamiento IV y la ecografía busca malformaciones.\n\n¿Por qué fallan las otras opciones?\n- Opción A: a los 4 meses se prefiere la vía IV y la ecografía es obligatoria.\n- Opción C: la cistografía no es inmediata ni rutinaria en el primer episodio.\n- Opción D: una ITU febril en lactante no se observa sin tratamiento.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Buen estado = antibiótico oral.\"\nPero el examen exige priorizar:\nLa edad.\nEl dato decisivo es:\n4 meses.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Urocultivo por sonda.\n2. Antibiótico IV.\n3. Ecografía.\n4. Pasar a vía oral.\n5. Cistografía si está indicada.\n\nPerlas de examen\n✅ Nitritos y leucocitos.\n✅ Menor de 6 meses = IV.\n✅ Ecografía.\n✅ Cistografía selectiva.\n✅ Sonda.\n\nReferencias\n• AAP Clinical Practice Guideline: UTI in Febrile Infants 2-24 Months (2016).\n• NICE Guideline NG224: UTI in Under 16s (2022).\n• Nelson. Tratado de pediatría.",
    correct: "B",
    explanation:
      "Infección urinaria febril (pielonefritis) en lactante de 4 meses: fiebre sin foco, nitritos y leucocitos positivos, Gram con bacilos gramnegativos (urocultivo por sonda o punción antes del antibiótico).\n\nLa irritabilidad y el rechazo al alimento (no garantiza la vía oral) justifican hospitalizar e iniciar antibiótico parenteral (p. ej., ceftriaxona o aminoglucósido según epidemiología local), pasando a vía oral al mejorar (7–14 días en total). AAP: ecografía renal y de vías urinarias en todo niño de 2–24 meses con primera IVU febril; cistouretrografía solo si la ecografía es anormal o hay recurrencia.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, lactante con IVU febril que no come: antibiótico IV y ecografía renal. La cistografía no es de entrada.",
    keyPoints: [
      "IVU febril 2–24 meses: ecografía renal y vesical.",
      "Parenteral si no tolera vía oral, aspecto tóxico o <2–3 meses.",
      "Cistouretrografía: ecografía anormal o recurrencia.",
    ],
  }),
  q({
    id: "udea-real-62",
    examArea: "PSIQUIATRÍA",
    topic: "TRASTORNO BIPOLAR: EPISODIO MANÍACO",
    difficulty: "easy",
    tags: ["examen-real"],
    statement:
      "Hombre de 21 años. Traído al servicio de urgencias porque desde hace diez días \"está muy raro, mantiene muerto de la risa todo el tiempo y diciéndole a todos que encontró la cura contra el cáncer\", adicionalmente \"no para de caminar, caminó por más de 24 horas seguidas\", \"no volvió a dormir, si mucho se acuesta dos horas en la noche\", \"tampoco se queda callado, habla demasiado y dice que la mente va a mil kilómetros por hora\". Sin antecedentes de importancia. Sin alteraciones al examen físico. Sin alteraciones en los resultados de los exámenes de laboratorio. ¿Cuál de los siguientes es el diagnóstico más probable?",
    options: [
      [
        "Trastorno bipolar tipo I, episodio actual hipomanía",
        "La hipomanía dura ≥4 días, sin síntomas psicóticos ni deterioro grave; aquí hay ideas delirantes de grandeza y >7 días.",
      ],
      ["Trastorno bipolar tipo I, episodio actual manía"],
      [
        "Trastorno bipolar tipo II, episodio actual hipomanía",
        "Bipolar II exige hipomanía + depresión mayor y nunca manía; este cuadro es una manía.",
      ],
      [
        "Trastorno bipolar tipo II, episodio actual manía",
        "Combinación imposible: un solo episodio maníaco define el bipolar tipo I.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de psiquiatría porque evalúa el episodio maníaco.\n\nLa clave no es la hipomanía.\nLa clave es:\nÁnimo elevado con grandiosidad (cura del cáncer), menor necesidad de sueño, verborrea, fuga de ideas y gran actividad por más de 7 días, con deterioro marcado = episodio maníaco, que define trastorno bipolar tipo I.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 21 años.\n- 10 días.\n- Euforia.\n- Grandiosidad.\n- Camina 24 horas.\n- Duerme 2 horas.\n- Verborrea.\n- Fuga de ideas.\n- Laboratorios normales.\n\nEsto corresponde a:\nEpisodio maníaco.\n\nRecordemos (DSM-5):\n• Manía: 7 días o más, o hospitalización, deterioro grave o psicosis.\n• Hipomanía: 4 días o más, sin deterioro grave.\n• Bipolar I: al menos un episodio maníaco.\n• Bipolar II: hipomanía + depresión mayor.\n\nPor lo tanto:\nBipolar I, episodio maníaco.\n\n¿Por qué la opción B es la respuesta correcta?\nCumple duración y gravedad de manía.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la duración y el deterioro superan la hipomanía.\n- Opción C: el bipolar II requiere solo hipomanía y depresión.\n- Opción D: un episodio maníaco excluye el bipolar II.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Primer episodio = hipomanía.\"\nPero el examen exige priorizar:\nLa duración y el deterioro.\nEl dato decisivo es:\n10 días con grandiosidad.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Descartar tóxicos y orgánico.\n2. Duración.\n3. Deterioro.\n4. Clasificar.\n5. Estabilizador o antipsicótico.\n\nPerlas de examen\n✅ Manía 7 días.\n✅ Hipomanía 4 días.\n✅ Bipolar I = manía.\n✅ Grandiosidad.\n✅ Menos sueño.\n\nReferencias\n• DSM-5-TR.\n• CANMAT/ISBD Guidelines for Bipolar Disorder (2018).\n• Kaplan y Sadock. Sinopsis de psiquiatría.",
    correct: "B",
    explanation:
      "Episodio maníaco (DSM-5-TR): ánimo elevado/expansivo o irritable y aumento de la energía ≥7 días (o cualquier duración si requiere hospitalización), con ≥3 síntomas: grandiosidad (\"encontró la cura del cáncer\", de carácter delirante), menor necesidad de dormir, verborrea, fuga de ideas/taquipsiquia, aumento de la actividad, distractibilidad, conductas de riesgo — con deterioro marcado o psicosis.\n\nUn solo episodio maníaco basta para diagnosticar trastorno bipolar tipo I (no requiere depresión previa). Descartar sustancias y causas médicas (laboratorios normales). Tratamiento: litio, valproato o antipsicóticos atípicos.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, ≥7 días + psicosis o deterioro = manía = bipolar I. La hipomanía no enloquece ni hospitaliza.",
    keyPoints: [
      "Manía: ≥7 días o hospitalización; puede haber psicosis.",
      "Hipomanía: ≥4 días, sin psicosis ni deterioro marcado.",
      "Un episodio maníaco = trastorno bipolar I.",
    ],
  }),
  q({
    id: "udea-real-63",
    examArea: "PSIQUIATRÍA",
    topic: "ESQUIZOFRENIA Y SÍNDROME METABÓLICO",
    difficulty: "medium",
    tags: ["examen-real", "antipsicoticos"],
    statement:
      "Mujer de 24 años. Traída al servicio de urgencias porque desde 7 meses antes la ven extraña: dice que \"el servicio de inteligencia de Rusia le tiene hackeado el celular\", tapizó el cuarto con cajas de huevos porque dice que \"así no le pueden escuchar el pensamiento\", se la pasa en su cuarto, en la cama, sentada y callada, aunque a veces habla sola, como alegando con otras personas. Examen físico: IMC de 32 Kg/m², sin otras alteraciones. Tóxicos en orina negativos. Resto de laboratorios sin hallazgos patológicos. ¿Cuál de las siguientes es la mejor opción de tratamiento para esta paciente?",
    options: [
      [
        "Clozapina",
        "Se reserva para esquizofrenia resistente (falla de 2 antipsicóticos) por el riesgo de agranulocitosis y su gran efecto metabólico.",
      ],
      [
        "Olanzapina",
        "Es de los antipsicóticos con mayor ganancia de peso y alteración metabólica; mala opción con IMC 32.",
      ],
      ["Risperidona"],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de psiquiatría porque evalúa la elección del antipsicótico.\n\nLa clave no es la olanzapina.\nLa clave es:\nPrimer episodio de esquizofrenia en paciente obesa = antipsicótico con menor riesgo metabólico, como la risperidona; la olanzapina engorda más y la clozapina se reserva para refractarios.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 24 años.\n- 7 meses.\n- Delirios de persecución.\n- Robo del pensamiento.\n- Alucinaciones auditivas.\n- Aislamiento.\n- IMC de 32.\n- Tóxicos negativos.\n\nEsto corresponde a:\nEsquizofrenia con obesidad.\n\nRecordemos:\n• Criterio: más de 6 meses.\n• Elegir antipsicótico según efectos adversos.\n• Olanzapina y clozapina: mayor riesgo metabólico.\n• Risperidona: menos metabólico, más prolactina.\n• Clozapina: tras falla de dos antipsicóticos.\n\nPor lo tanto:\nRisperidona.\n\n¿Por qué la opción C es la respuesta correcta?\nEs eficaz y con menor impacto metabólico.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la clozapina es para esquizofrenia refractaria.\n- Opción B: la olanzapina empeora la obesidad.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Olanzapina es la más eficaz.\"\nPero el examen exige priorizar:\nEl perfil metabólico.\nEl dato decisivo es:\nIMC de 32.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Diagnóstico.\n2. Descartar tóxicos.\n3. Elegir por perfil.\n4. Monitoreo metabólico.\n5. Clozapina si es refractaria.\n\nPerlas de examen\n✅ Más de 6 meses.\n✅ Olanzapina engorda.\n✅ Risperidona.\n✅ Clozapina refractaria.\n✅ Monitoreo metabólico.\n\nReferencias\n• APA Practice Guideline for Schizophrenia (2020).\n• NICE Guideline CG178: Psychosis and Schizophrenia in Adults (2014).\n• Kaplan y Sadock. Sinopsis de psiquiatría.",
    correct: "C",
    explanation:
      "Esquizofrenia (≥6 meses): delirios de persecución y de difusión/robo del pensamiento, alucinaciones auditivas (habla sola, 'alegando' con voces), síntomas negativos (aislamiento, abulia); tóxicos negativos.\n\nLa elección del antipsicótico se basa en el perfil de efectos adversos. Con obesidad (IMC 32) se evitan olanzapina y clozapina (máximo riesgo metabólico). Opciones con menor impacto metabólico: risperidona (riesgo intermedio; vigilar hiperprolactinemia), aripiprazol, ziprasidona, lurasidona. La clozapina queda para la esquizofrenia resistente o con riesgo suicida alto.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, paciente con obesidad: nada de olanzapina ni clozapina de entrada. Risperidona (o aripiprazol) y control metabólico.",
    keyPoints: [
      "Esquizofrenia: síntomas ≥6 meses.",
      "Mayor riesgo metabólico: clozapina y olanzapina.",
      "Clozapina: esquizofrenia resistente.",
    ],
  }),
  q({
    id: "udea-real-64",
    examArea: "PSIQUIATRÍA",
    topic: "TRASTORNO OBSESIVO-COMPULSIVO",
    difficulty: "easy",
    tags: ["examen-real"],
    statement:
      "Mujer de 33 años que trabaja como auxiliar en un laboratorio hematológico. Consulta por dos meses de insomnio de conciliación. Indica constantemente pensamientos desagradables e intrusivos acerca de la posibilidad de \"contagiarme de algo en el trabajo\", lo que la ha llevado a descuidar sus obligaciones laborales. Refiere \"esfuerzos mentales\" por controlar esos pensamientos, como la repetición constante de una misma palabra, pero \"nada de eso me sirve, si toco algo en el laboratorio me voy a contaminar\". ¿Cuál de los siguientes es el tratamiento farmacológico inicial más apropiado para la paciente?",
    options: [
      [
        "Pregabalina 75 miligramos cada 12 horas",
        "Tiene evidencia en ansiedad generalizada, no en TOC.",
      ],
      [
        "Risperidona 2 miligramos cada noche",
        "Los antipsicóticos solo se usan como potenciadores en TOC resistente a ISRS.",
      ],
      ["Sertralina 50 miligramos en la mañana"],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de psiquiatría porque evalúa el trastorno obsesivo-compulsivo.\n\nLa clave no es la pregabalina.\nLa clave es:\nPensamientos intrusivos de contaminación (obsesiones) con rituales mentales para neutralizarlos (compulsiones) que deterioran el funcionamiento = TOC: ISRS (sertralina) y terapia de exposición con prevención de respuesta.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 33 años.\n- Laboratorio hematológico.\n- Pensamientos intrusivos de contagio.\n- Repite palabras para controlarlos.\n- Insomnio.\n- Descuida el trabajo.\n\nEsto corresponde a:\nTrastorno obsesivo-compulsivo.\n\nRecordemos:\n• Obsesiones: intrusivas y egodistónicas.\n• Compulsiones: actos o rituales mentales.\n• ISRS en dosis altas.\n• Terapia de exposición.\n• Clomipramina como alternativa.\n• Antipsicótico: potenciador en refractarios.\n\nPor lo tanto:\nSertralina.\n\n¿Por qué la opción C es la respuesta correcta?\nEs el tratamiento farmacológico de primera línea.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la pregabalina no tiene eficacia en TOC.\n- Opción B: la risperidona solo potencia en casos refractarios.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Ansiedad = ansiolítico.\"\nPero el examen exige priorizar:\nEl diagnóstico.\nEl dato decisivo es:\nRituales mentales.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Diagnóstico.\n2. ISRS.\n3. Terapia de exposición.\n4. Aumentar dosis.\n5. Potenciar si falla.\n\nPerlas de examen\n✅ Obsesiones.\n✅ Rituales mentales.\n✅ ISRS.\n✅ Exposición.\n✅ Dosis altas.\n\nReferencias\n• APA Practice Guideline for OCD (2007, actualización 2013).\n• NICE Guideline CG31: OCD and BDD (2005).\n• Kaplan y Sadock. Sinopsis de psiquiatría.",
    correct: "C",
    explanation:
      "Trastorno obsesivo-compulsivo: obsesiones (pensamientos intrusivos, egodistónicos, de contaminación) y compulsiones, que pueden ser mentales (repetir una palabra para neutralizar la ansiedad), con deterioro funcional.\n\nTratamiento de primera línea: terapia cognitivo-conductual con exposición y prevención de respuesta (EPR) y/o ISRS (sertralina, fluoxetina, fluvoxamina, paroxetina), habitualmente a dosis más altas y por más tiempo que en depresión (respuesta en 8–12 semanas). Refractario: clomipramina o potenciación con antipsicótico (risperidona, aripiprazol).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, obsesión + compulsión (aunque sea mental) = TOC → ISRS y terapia de exposición. El antipsicótico solo potencia.",
    keyPoints: [
      "TOC: obsesiones + compulsiones (también mentales).",
      "Primera línea: ISRS a dosis altas + TCC con EPR.",
      "Refractario: clomipramina o potenciar con antipsicótico.",
    ],
  }),
  q({
    id: "udea-real-65",
    examArea: "PSIQUIATRÍA",
    topic: "DEPRESIÓN MAYOR VS DUELO",
    difficulty: "medium",
    tags: ["examen-real"],
    statement:
      "Mujer de 47 años, sobreviviente de accidente de tránsito en el que murió un familiar cercano siete meses antes, consulta refiriendo: \"Desde lo que pasó casi no como, no duermo bien, a veces tengo sueños con todo eso. Siempre estoy cansada, triste, no tengo ánimos de nada. Yo asistía a clases de pintura y lo disfrutaba mucho, ya ni eso me interesa. He tenido fallas en mi trabajo y muchas discusiones en casa con mis hijos. Ya no hago bien nada, pienso que sería mejor morirme, mi familia estaría mejor sin mí\". ¿Cuál es el diagnóstico más probable?",
    options: [
      [
        "Duelo prolongado",
        "El duelo prolongado exige ≥12 meses en adultos (DSM-5-TR) y se centra en el anhelo por el fallecido, no en culpa global y sentimientos de inutilidad.",
      ],
      [
        "Trastorno de estrés postraumático",
        "Tiene algún sueño, pero no se describen reexperimentación intrusiva, evitación ni hiperalerta como núcleo del cuadro.",
      ],
      ["Trastorno depresivo mayor"],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de psiquiatría porque evalúa la depresión mayor tras una pérdida.\n\nLa clave no es el duelo.\nLa clave es:\nTras una muerte, tristeza, anhedonia, alteración del sueño y el apetito, cansancio, sentimientos de inutilidad e ideas de muerte con deterioro funcional = trastorno depresivo mayor (no se excluye por el duelo).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 47 años.\n- Muerte de un familiar.\n- 7 meses.\n- Hiporexia.\n- Insomnio.\n- Cansancio.\n- Tristeza.\n- Anhedonia.\n- Culpa e inutilidad.\n- Ideas de muerte.\n- Fallas laborales.\n\nEsto corresponde a:\nTrastorno depresivo mayor.\n\nRecordemos:\n• Duelo: tristeza por el fallecido, autoestima conservada.\n• Depresión: inutilidad, culpa global, anhedonia generalizada.\n• Duelo prolongado: más de 12 meses, anhelo intenso.\n• TEPT: reexperimentación, evitación, hiperalerta.\n• Evaluar riesgo suicida.\n\nPor lo tanto:\nDepresión mayor.\n\n¿Por qué la opción C es la respuesta correcta?\nCumple criterios y tiene ideación de muerte con inutilidad.\n\n¿Por qué fallan las otras opciones?\n- Opción A: el duelo prolongado exige más de 12 meses en adultos y se centra en el anhelo del fallecido.\n- Opción B: los sueños no bastan; no hay evitación ni hiperalerta predominantes.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hubo una pérdida = duelo.\"\nPero el examen exige priorizar:\nLos síntomas.\nEl dato decisivo es:\nInutilidad e ideas de muerte.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Criterios.\n2. Riesgo suicida.\n3. Antidepresivo.\n4. Psicoterapia.\n5. Seguimiento.\n\nPerlas de examen\n✅ Anhedonia.\n✅ Inutilidad.\n✅ Ideas de muerte.\n✅ Duelo prolongado 12 meses.\n✅ Riesgo suicida.\n\nReferencias\n• DSM-5-TR.\n• APA Practice Guideline for Depression (2019).\n• Kaplan y Sadock. Sinopsis de psiquiatría.",
    correct: "C",
    explanation:
      "Cumple criterios de episodio depresivo mayor (≥5 síntomas, ≥2 semanas): ánimo triste, anhedonia (ya no disfruta la pintura), hiporexia, insomnio, fatiga, sentimientos de inutilidad ('ya no hago bien nada'), ideas de muerte ('sería mejor morirme, mi familia estaría mejor sin mí'), con deterioro laboral y familiar.\n\nEl DSM-5 eliminó la 'exclusión por duelo': si hay un episodio depresivo mayor, se diagnostica aunque exista una pérdida. Pistas a favor de depresión sobre duelo: autoestima baja y culpa generalizada, ideación suicida con sentimiento de ser una carga. Evaluar riesgo suicida de inmediato. Tratamiento: ISRS + psicoterapia.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, en el duelo la tristeza va en olas y es por el que se fue; en la depresión la persona se siente inútil y una carga. Y con ideación de muerte, evalúa riesgo suicida.",
    keyPoints: [
      "Depresión mayor: ≥5 síntomas ≥2 semanas, incluye ánimo triste o anhedonia.",
      "Duelo prolongado: ≥12 meses en adultos.",
      "Ideación de muerte: valorar riesgo suicida siempre.",
    ],
  }),
  q({
    id: "udea-real-66",
    examArea: "TOXICOLOGÍA",
    topic: "INTOXICACIÓN POR ACETAMINOFÉN",
    difficulty: "medium",
    tags: ["examen-real", "urgencias"],
    statement:
      "Mujer de 21 años. Consultó a urgencias tras ingerir 30 tabletas de acetaminofén de 500 mg 6 horas antes de la consulta. Refiere 2 episodios eméticos de contenido alimentario, sin otros síntomas. Antecedentes negativos. Examen físico: sin alteración en signos vitales, sin hallazgos de relevancia. Laboratorio: AST 80 UI/L, ALT 68 UI/L, bilirrubina total de 1,1 mg/dL, albúmina 4, glucosa 116 mg/dL, INR 1.1. ¿Cuál de las siguientes es la conducta más adecuada?",
    options: [
      [
        "Medir niveles de acetaminofén y esperar resultado para decidir si se inicia N-acetilcisteína",
        "Con ingesta tóxica (≥7,5–10 g) y transaminasas elevadas, no se espera el nivel: la eficacia de la NAC cae después de 8 horas.",
      ],
      [
        "Iniciar N-acetilcisteína oral, un sobre de 300 mg cada 8 horas por 72 horas",
        "Es una dosis mucolítica; la dosis antídoto oral es 140 mg/kg de carga y 70 mg/kg cada 4 h.",
      ],
      ["Administrar N-acetilcisteína 150 mg/Kg en 60 minutos y continuar por 20 horas"],
      [
        "Repetir medición de transaminasas en 12 horas y según resultado definir el inicio o no de antídoto",
        "Esperar el daño hepático para tratar es justamente lo que el antídoto busca prevenir.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa la intoxicación por acetaminofén.\n\nLa clave no es esperar los niveles.\nLa clave es:\nIngesta de 15 g de acetaminofén (dosis tóxica) con transaminasas ya elevadas = iniciar N-acetilcisteína IV de inmediato (150 mg/kg en 60 minutos y continuar por 20 horas).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 21 años.\n- 15 g de acetaminofén.\n- 6 horas.\n- Vómito.\n- AST de 80.\n- ALT de 68.\n- INR normal.\n\nEsto corresponde a:\nIntoxicación por acetaminofén con daño hepático inicial.\n\nRecordemos:\n• Tóxico: más de 150 mg/kg o más de 7,5-10 g.\n• Nomograma desde 4 horas.\n• Iniciar NAC antes de 8 horas.\n• Transaminasas altas = tratar.\n• NAC IV: 150 mg/kg en 1 hora, 50 mg/kg en 4 horas, 100 mg/kg en 16 horas.\n\nPor lo tanto:\nNAC IV.\n\n¿Por qué la opción C es la respuesta correcta?\nPreviene la necrosis hepática.\n\n¿Por qué fallan las otras opciones?\n- Opción A: con transaminasas altas no se espera el nivel.\n- Opción B: 300 mg cada 8 horas no es la dosis del antídoto.\n- Opción D: repetir en 12 horas retrasa el tratamiento.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Nivel antes de tratar.\"\nPero el examen exige priorizar:\nEl daño hepático.\nEl dato decisivo es:\nTransaminasas elevadas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Dosis.\n2. Tiempo.\n3. Transaminasas.\n4. NAC.\n5. Psiquiatría.\n\nPerlas de examen\n✅ 150 mg/kg.\n✅ Menos de 8 horas.\n✅ NAC IV.\n✅ Transaminasas.\n✅ Nomograma.\n\nReferencias\n• Chiew AL, et al. Australian and NZ Paracetamol Guidelines (2019).\n• Goldfrank's Toxicologic Emergencies.\n• Tintinalli. Medicina de urgencias.",
    correct: "C",
    explanation:
      "Ingesta de 15 g (30 × 500 mg), muy por encima de la dosis tóxica (>150 mg/kg o >7,5–10 g en adultos), con 6 horas de evolución y transaminasas ya elevadas.\n\nIndicación de N-acetilcisteína IV: protocolo de 21 horas — 150 mg/kg en 60 minutos, luego 50 mg/kg en 4 h y 100 mg/kg en 16 h (o el esquema de dos bolsas: 200 mg/kg en 4 h + 100 mg/kg en 16 h). La NAC es casi 100% eficaz si se inicia antes de 8 horas. Se mide el nivel a las 4 h o más (nomograma de Rumack-Matthew), pero no se retrasa la NAC si el nivel no estará antes de las 8 horas o si ya hay hepatotoxicidad.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, ingesta tóxica + transaminasas elevadas = NAC ya. El nomograma sirve para decidir, no para demorar.",
    keyPoints: [
      "Dosis tóxica: >150 mg/kg o >7,5–10 g.",
      "NAC IV: 150 mg/kg/1 h → 50 mg/kg/4 h → 100 mg/kg/16 h.",
      "Máxima eficacia si se inicia antes de 8 horas.",
    ],
  }),
  q({
    id: "udea-real-67",
    examArea: "TOXICOLOGÍA",
    topic: "INTOXICACIÓN POR ORGANOFOSFORADOS",
    difficulty: "medium",
    tags: ["examen-real", "urgencias"],
    statement:
      "Hombre de 32 años, agricultor. Llevado a urgencias porque 30 minutos antes fue encontrado por su esposa con alteración del estado de conciencia. Antecedente: depresión, sin ningún tratamiento farmacológico. Examen físico: presión arterial 100/60 mmHg, frecuencia cardiaca 64 lat/min, frecuencia respiratoria 18/min, saturando 94% a oxígeno ambiente, Glasgow 10/15, pupilas mióticas puntiformes, sialorrea, rinorrea, diaforesis, sibilancias leves, peristaltismo aumentado, con múltiples deposiciones líquidas y abundantes. EKG: ritmo sinusal, sin bloqueo de canales de sodio, QT corregido de 470 mseg. ¿Cuál De los siguientes es el mejor enfoque terapéutico?",
    options: [
      [
        "Administrar 1 gr/Kg de carbón activado en dosis única vía sonda nasogástrica",
        "Con Glasgow 10 y sin vía aérea protegida hay riesgo de broncoaspiración; además no trata el síndrome colinérgico, que es lo que mata.",
      ],
      ["Administrar 1 mg IV de atropina directo y sin diluir. Si no hay mejoría, duplicar la dosis"],
      [
        "Administrar dosis única de 2 gramos de sulfato de magnesio IV y tomar EKG de control",
        "El QTc de 470 ms no obliga al magnesio y no trata la crisis colinérgica.",
      ],
      [
        "Administrar líquidos endovenosos, dar tratamiento de soporte y continuar vigilancia",
        "El soporte es necesario, pero sin antídoto el broncoespasmo y la broncorrea pueden llevar a falla respiratoria.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa la intoxicación por organofosforados.\n\nLa clave no es el carbón activado.\nLa clave es:\nAgricultor con síndrome colinérgico (miosis, sialorrea, broncorrea, diarrea) = organofosforados: atropina 1-2 mg IV duplicando la dosis cada 5 minutos hasta secar las secreciones.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 32 años.\n- Agricultor.\n- Depresión.\n- Glasgow de 10.\n- Miosis puntiforme.\n- Sialorrea.\n- Rinorrea.\n- Diaforesis.\n- Sibilancias.\n- Diarrea.\n- QTc de 470.\n\nEsto corresponde a:\nIntoxicación por organofosforados.\n\nRecordemos:\n• Muscarínico: secreciones, miosis, bradicardia.\n• Nicotínico: fasciculaciones.\n• Atropina: duplicar hasta secar los bronquios.\n• Pralidoxima.\n• Descontaminar.\n\nPor lo tanto:\nAtropina.\n\n¿Por qué la opción B es la respuesta correcta?\nRevierte la broncorrea, que es lo que mata.\n\n¿Por qué fallan las otras opciones?\n- Opción A: el carbón no trata el síndrome colinérgico y hay riesgo de aspiración con Glasgow de 10.\n- Opción C: el magnesio no es el tratamiento y el QTc no es la prioridad.\n- Opción D: el soporte solo no revierte los síntomas.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Ingesta = carbón.\"\nPero el examen exige priorizar:\nEl antídoto.\nEl dato decisivo es:\nSíndrome colinérgico.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Protección del personal.\n2. Vía aérea.\n3. Atropina.\n4. Pralidoxima.\n5. Psiquiatría.\n\nPerlas de examen\n✅ Miosis.\n✅ Secreciones.\n✅ Atropina duplicada.\n✅ Secar bronquios.\n✅ Intento suicida.\n\nReferencias\n• Eddleston M, et al. Lancet (2008).\n• Goldfrank's Toxicologic Emergencies.\n• Tintinalli. Medicina de urgencias.",
    correct: "B",
    explanation:
      "Síndrome colinérgico muscarínico por inhibidores de colinesterasa (organofosforados/carbamatos) en un agricultor con depresión: miosis, sialorrea, rinorrea, diaforesis, broncorrea/sibilancias, hiperperistaltismo y diarrea (DUMBELS/SLUDGE), con alteración de conciencia.\n\nTratamiento: ABC y descontaminación de la piel, ATROPINA IV 1–2 mg (en bolo, sin diluir) duplicando la dosis cada 5 minutos hasta atropinizar (secreciones bronquiales secas, auscultación limpia, FC >80, PAS >80); luego infusión. Considerar oximas (pralidoxima) en organofosforados con síntomas nicotínicos. Benzodiacepinas si convulsiona. Evaluar riesgo suicida.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, el objetivo de la atropina es secar el pulmón, no dilatar la pupila. Dosis que se duplica cada 5 minutos hasta que el pecho suene limpio.",
    keyPoints: [
      "Organofosforados: síndrome muscarínico + nicotínico + SNC.",
      "Atropina 1–2 mg IV duplicando cada 5 min hasta secar secreciones bronquiales.",
      "Meta de atropinización: pulmón limpio, FC >80, PAS >80.",
    ],
  }),
  q({
    id: "udea-real-68",
    examArea: "MEDICINA INTERNA",
    topic: "ABSCESO RENAL",
    difficulty: "medium",
    tags: ["examen-real", "infectologia", "urologia"],
    statement:
      "Mujer de 30 años. En el servicio de urgencias le diagnostican pielonefritis derecha. Antecedentes negativos. Examen físico: signos vitales estables. Función renal conservada. Tomografía de abdomen contrastada: riñones sin hidronefrosis, imagen hipodensa en el riñón derecho, sin septos, con realce periférico de 20 mm única, sugestiva de absceso renal. ¿Cuál de las siguientes es la conducta correcta?",
    options: [
      ["Administrar antibiótico empírico según perfil de sensibilidad local por 10 días y control imagenológico"],
      [
        "Administrar ciprofloxacina 400 mg IV cada 12 horas por 10 días",
        "Fijar ciprofloxacina sin considerar la resistencia local (alta en Colombia para E. coli) no es la mejor conducta.",
      ],
      [
        "Realizar drenaje de la colección guiada por tomografía y administrar antibiótico empírico según perfil de sensibilidad local por 10 días",
        "El drenaje percutáneo se reserva para abscesos >3–5 cm o que no responden al antibiótico.",
      ],
      [
        "Remitir para realizar nefrostomía percutánea e iniciar antibiótico de amplio espectro",
        "La nefrostomía se indica en obstrucción (hidronefrosis), que esta paciente no tiene.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de urología porque evalúa el absceso renal.\n\nLa clave no es drenar todo.\nLa clave es:\nAbsceso renal menor de 3-5 cm en paciente estable = antibiótico solo (según perfil local) y control imagenológico; drenaje si es mayor o no responde.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 30 años.\n- Pielonefritis.\n- Estable.\n- Función renal normal.\n- Absceso de 20 mm.\n- Sin hidronefrosis.\n\nEsto corresponde a:\nAbsceso renal pequeño.\n\nRecordemos:\n• Menor de 3 cm: antibióticos.\n• 3-5 cm: antibióticos, drenaje si no mejora.\n• Mayor de 5 cm: drenaje percutáneo.\n• Nefrostomía: obstrucción.\n• Control con imagen.\n\nPor lo tanto:\nAntibióticos.\n\n¿Por qué la opción A es la respuesta correcta?\nLa mayoría de los abscesos pequeños resuelven sin drenaje.\n\n¿Por qué fallan las otras opciones?\n- Opción B: elegir ciprofloxacina sin considerar la resistencia local es riesgoso.\n- Opción C: el drenaje no es necesario en un absceso de 2 cm.\n- Opción D: la nefrostomía es para obstrucción, que no hay.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Absceso = drenar.\"\nPero el examen exige priorizar:\nEl tamaño.\nEl dato decisivo es:\n20 mm.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. TAC.\n2. Tamaño.\n3. Antibióticos.\n4. Control.\n5. Drenaje si falla.\n\nPerlas de examen\n✅ Menor de 3 cm.\n✅ Antibióticos.\n✅ Mayor de 5 cm = drenaje.\n✅ Perfil local.\n✅ Control con imagen.\n\nReferencias\n• EAU Guidelines on Urological Infections (2024).\n• Campbell-Walsh. Urología.\n• Mandell. Enfermedades infecciosas.",
    correct: "A",
    explanation:
      "Absceso renal pequeño (2 cm), único, en paciente estable, sin obstrucción. Los abscesos renales <3 cm responden en la mayoría de los casos solo a antibiótico (empírico según el perfil de resistencia local y ajustado al urocultivo/hemocultivo), con control por imagen.\n\nDrenaje percutáneo guiado: abscesos >3–5 cm, falla clínica a las 48–72 h o paciente séptico. Si hay obstrucción con infección: derivación urgente (nefrostomía o catéter JJ). Duración total: generalmente 2–4 semanas según evolución.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, absceso renal <3 cm y paciente estable: antibiótico y control. El drenaje es para los grandes o los que no mejoran.",
    keyPoints: [
      "Absceso renal <3 cm: antibiótico solo.",
      "Drenaje: >3–5 cm, sepsis o falla al tratamiento.",
      "Obstrucción + infección: nefrostomía o JJ urgente.",
    ],
  }),
  q({
    id: "udea-real-69",
    examArea: "CIRUGÍA",
    topic: "CRIPTORQUIDIA POSPUBERAL",
    difficulty: "medium",
    tags: ["examen-real", "urologia"],
    statement:
      "Adolescente de 16 años, consulta por ausencia del testículo derecho desde el nacimiento, sin sintomatología. Examen físico: pene con desarrollo normal, testículo izquierdo de volumen normal, sin masas ni dolor durante la evaluación, hemiescroto derecho con ausencia de testículo y no se palpa en canal inguinal. Clasificación Tanner genital 4. ¿Cuál de las siguientes es la conducta más adecuada?",
    options: [
      [
        "Realizar laparoscopia y si el testículo se encuentra intraabdominal, realizar orquidopexia",
        "Después de la pubertad el testículo intraabdominal ya no es funcional para la espermatogénesis y conserva el riesgo de cáncer.",
      ],
      ["Realizar laparoscopia y si el testículo se encuentra intraabdominal, realizar orquidectomía"],
      [
        "Realizar una ecografía Doppler testicular para evaluar la ubicación exacta para definir el tratamiento",
        "La ecografía tiene baja sensibilidad para el testículo intraabdominal y no cambia la conducta; la laparoscopia es diagnóstica y terapéutica.",
      ],
      [
        "Seguimiento ambulatorio con ecografía Doppler testicular y niveles de testosterona control para evaluar la necesidad de suplementación",
        "Dejar un testículo intraabdominal sin tratar expone al riesgo de tumor de células germinales sin vigilancia posible.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de urología porque evalúa la criptorquidia pospuberal.\n\nLa clave no es la orquidopexia.\nLa clave es:\nTestículo no descendido no palpable en un adolescente pospuberal con testículo contralateral normal = el testículo no es funcional y tiene riesgo de cáncer: laparoscopia y orquidectomía.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 16 años.\n- Ausencia del testículo derecho desde el nacimiento.\n- No palpable.\n- Testículo izquierdo normal.\n- Tanner 4.\n\nEsto corresponde a:\nCriptorquidia no palpable pospuberal.\n\nRecordemos:\n• Orquidopexia ideal: 6-18 meses.\n• Pospuberal: orquidectomía.\n• Laparoscopia: estudio de elección del no palpable.\n• Ecografía: poco útil.\n• Riesgo de seminoma.\n\nPor lo tanto:\nOrquidectomía.\n\n¿Por qué la opción B es la respuesta correcta?\nElimina el riesgo de cáncer de un testículo sin función.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la orquidopexia tardía no recupera la función y no elimina el riesgo.\n- Opción C: la ecografía no localiza de forma confiable el testículo intraabdominal.\n- Opción D: el seguimiento no resuelve el riesgo de cáncer.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Siempre conservar el testículo.\"\nPero el examen exige priorizar:\nLa edad.\nEl dato decisivo es:\n16 años con testículo contralateral normal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Examen.\n2. Laparoscopia.\n3. Localizar.\n4. Orquidectomía.\n5. Seguimiento del contralateral.\n\nPerlas de examen\n✅ Orquidopexia antes de 18 meses.\n✅ Pospuberal = orquidectomía.\n✅ Laparoscopia.\n✅ Ecografía poco útil.\n✅ Seminoma.\n\nReferencias\n• AUA Guideline: Evaluation and Treatment of Cryptorchidism (2018).\n• EAU Guidelines on Paediatric Urology (2024).\n• Campbell-Walsh. Urología.",
    correct: "B",
    explanation:
      "Testículo no palpable unilateral en un adolescente pospuberal (Tanner 4) con testículo contralateral normal.\n\nLa laparoscopia es el estudio de elección (diagnóstica y terapéutica); la ecografía no se recomienda para el no palpable. En pospuberales, el testículo intraabdominal no descendido tiene espermatogénesis prácticamente nula y riesgo aumentado de tumor de células germinales (seminoma), por lo que se realiza ORQUIDECTOMÍA (el contralateral sano mantiene la testosterona y la fertilidad). En niños, la orquidopexia se hace idealmente entre los 6 y 18 meses.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, criptorquidia en niño = orquidopexia antes de los 18 meses. Testículo intraabdominal en adolescente ya desarrollado = orquidectomía.",
    keyPoints: [
      "Testículo no palpable: laparoscopia (no ecografía).",
      "Orquidopexia ideal: 6–18 meses.",
      "Pospuberal intraabdominal con contralateral sano → orquidectomía.",
    ],
  }),
  q({
    id: "udea-real-70",
    examArea: "MEDICINA INTERNA",
    topic: "BACTERIURIA ASINTOMÁTICA",
    difficulty: "hard",
    tags: ["examen-real", "infectologia", "urologia"],
    statement:
      "Mujer de 30 años, consulta por 30 días de dolor lumbar derecho que se presenta con los movimientos, esfuerzos y cambios de posición. Revisión por sistemas: orina fétida y turbia sin disuria, polaquiuria, tenesmo urinario, fiebre, ni dolor abdominal. Antecedente: estrechez ureteral corregida e infecciones del tracto urinario a repetición en la niñez. Examen físico: presión arterial de 100/70 mmHg, frecuencia cardiaca 65/min, temperatura 36.8°C. Dolor a la palpación de región lumbar bilateral. Uroanálisis: nitritos negativos, 15 leucocitos por campo de alto poder y Gram con bacilos Gram negativos abundantes. Urocultivo: >100.000 unidades formadora de colonia de E. coli sensible a ciprofloxacina, trimetoprím sulfametoxazol, gentamicina y ceftriaxona. Creatinina 1.0 mg/dL. ¿Cuál de las siguientes es la conducta más adecuada?",
    options: [
      ["Ordenar antiinflamatorios no esteroideos, aumentar el consumo de líquidos y ejercicio terapéutico"],
      [
        "Tratar como infección urinaria alta sintomática con ciprofloxacina oral 500 mg cada día por 7 días",
        "No hay síntomas urinarios ni fiebre que indiquen pielonefritis; además la dosis de ciprofloxacina sería cada 12 horas.",
      ],
      [
        "Tratar como infección urinaria sintomática con ciprofloxacina oral 500mg cada 12 horas por 7 días y solicitar un UROTAC",
        "El dolor es mecánico (con movimientos y posición, bilateral a la palpación), no renal; la orina turbia o fétida no es síntoma de infección.",
      ],
      [
        "Tratar como infección urinaria sintomática con gentamicina 80mg intramuscular cada día por la alta tasa de resistencia a la ciprofloxacina en nuestro medio",
        "Igual que las otras: trata una bacteriuria que no requiere antibiótico, y con una dosis inadecuada.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa la bacteriuria asintomática.\n\nLa clave no es tratar el urocultivo.\nLa clave es:\nDolor lumbar mecánico (con movimientos y esfuerzos), sin fiebre ni síntomas urinarios, con urocultivo positivo = lumbalgia mecánica + bacteriuria asintomática: no dar antibiótico; AINE, líquidos y ejercicio.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 30 años.\n- Dolor lumbar de 30 días.\n- Con movimientos y cambios de posición.\n- Orina turbia y fétida.\n- Sin disuria.\n- Sin fiebre.\n- Dolor lumbar bilateral a la palpación.\n- Urocultivo positivo.\n- Creatinina normal.\n\nEsto corresponde a:\nLumbalgia mecánica con bacteriuria asintomática.\n\nRecordemos:\n• Bacteriuria asintomática: no tratar.\n• Excepciones: embarazo, procedimientos urológicos invasivos.\n• Pielonefritis: fiebre, dolor costovertebral, síntomas.\n• Lumbalgia mecánica: AINE y ejercicio.\n\nPor lo tanto:\nSin antibióticos.\n\n¿Por qué la opción A es la respuesta correcta?\nTrata la causa del dolor y evita antibióticos innecesarios.\n\n¿Por qué fallan las otras opciones?\n- Opción B: no hay fiebre ni síntomas que indiquen infección alta.\n- Opción C: tampoco hay indicación de UROTAC.\n- Opción D: no hay infección que tratar.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Urocultivo positivo = antibiótico.\"\nPero el examen exige priorizar:\nLos síntomas.\nEl dato decisivo es:\nDolor mecánico sin fiebre.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Características del dolor.\n2. Síntomas urinarios.\n3. Fiebre.\n4. No tratar bacteriuria.\n5. Manejo de la lumbalgia.\n\nPerlas de examen\n✅ Bacteriuria asintomática.\n✅ No tratar.\n✅ Embarazo = tratar.\n✅ Dolor mecánico.\n✅ Resistencia.\n\nReferencias\n• IDSA Clinical Practice Guideline for Asymptomatic Bacteriuria (2019).\n• ACP Guideline: Low Back Pain (2017).\n• Harrison. Principios de medicina interna.",
    correct: "A",
    explanation:
      "Dos problemas separados:\n1. Dolor lumbar MECÁNICO: aparece con movimientos, esfuerzos y cambios de posición, dolor a la palpación paravertebral bilateral, sin fiebre ni síntomas urinarios → lumbalgia inespecífica: AINE por corto tiempo, mantenerse activa y ejercicio terapéutico.\n2. BACTERIURIA ASINTOMÁTICA: urocultivo positivo sin síntomas de infección (la orina turbia o con mal olor NO son síntomas de IVU, según IDSA 2019). No se trata, salvo en embarazadas y antes de procedimientos urológicos con sangrado de mucosa. Tratarla aumenta la resistencia y no mejora desenlaces.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, urocultivo positivo no es igual a infección. Sin síntomas urinarios ni fiebre, no hay antibiótico; y si el dolor cambia con el movimiento, es de la espalda, no del riñón.\n\n*Clave elaborada por el equipo Método Q (el examen no trae respuestas).*",
    keyPoints: [
      "Bacteriuria asintomática: no tratar (excepto embarazo y procedimientos urológicos).",
      "Orina turbia o fétida no son síntomas de IVU.",
      "Dolor que cambia con movimiento y posición = lumbalgia mecánica.",
    ],
  }),
];
