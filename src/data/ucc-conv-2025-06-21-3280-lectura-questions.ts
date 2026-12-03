import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UCC — Edición 21 jun 2025 · Res. 3280 (#81–#90) y Lectura crítica (#91–#100).
 */
export const UCC_CONV_2025_06_21_3280_LECTURA_QUESTIONS: TrainingQuestion[] = [
  {
    id: "ucc-conv-2025-06-21-81",
    university: "UCC",
    examArea: "Salud Pública / Res. 3280 / Ruta materno-perinatal",
    topic: "Salud Pública",
    difficulty: "easy",
    tags: ["ucc", "convocatoria", "2025_06_21", "res_3280", "ruta_materna", "prenatal"],
    statement:
      "Gestante de 24 años, embarazo de 14 semanas confirmado por ecografía, acude a IPS de primer nivel en Colombia. No tiene comorbilidades. Según la Resolución 3280 de 2018 y la Ruta Integral de Atención Materno-Perinatal, ¿cuál es la recomendación MÁS apropiada respecto al número mínimo de controles prenatales durante todo el embarazo?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Controles prenatales solo en el momento del parto en institución de segundo nivel.",
        distractorProfile: "control_solo_parto",
        incorrectFeedback:
          "La atención prenatal debe iniciarse en primer trimestre con controles programados, no limitarse al parto.",
      },
      {
        id: "B",
        label: "B",
        text: "Un solo control prenatal en el tercer trimestre es suficiente si no hay complicaciones.",
        distractorProfile: "un_control_prenatal",
        incorrectFeedback:
          "La ruta materno-perinatal exige seguimiento periódico desde primer trimestre; un control único no cumple estándares mínimos.",
      },
      {
        id: "C",
        label: "C",
        text: "Al menos 5 controles prenatales distribuidos en el embarazo, con esquema definido por trimestre y registro en historia clínica.",
      },
      {
        id: "D",
        label: "D",
        text: "Mínimo 12 controles mensuales obligatorios desde la concepción sin excepción.",
        distractorProfile: "doce_controles_obligatorios",
        incorrectFeedback:
          "El estándar mínimo nacional es al menos 5 controles prenatales, no 12 mensuales rígidos.",
      },
    ],
    correctOptionId: "C",
    explanation:
      "Res. 3280/RIAS materno-perinatal: mínimo 5 controles prenatales en el embarazo, con componentes de promoción, prevención, tamizajes y educación según trimestre.\n\nLa resolución fija un mínimo de controles para la gestante de bajo riesgo, distribuidos por trimestre, que se intensifican al final del embarazo (en el tercer trimestre son más frecuentes). Las gestantes de alto riesgo reciben más controles y atención por especialista.",
    keyPoints: [
      "Ruta materna: mínimo 5 controles prenatales.",
      "Inicio en primer trimestre.",
      "Registro y continuidad en APS/red de servicios.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de salud pública porque evalúa el control prenatal en Colombia.\n\nLa clave no es un solo control.\nLa clave es:\nEl control prenatal se hace durante todo el embarazo, con esquema por trimestre y registro; la gestante sin riesgo debe tener varios controles (en la opción correcta, al menos 5).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 24 años.\n- 14 semanas.\n- Sin comorbilidades.\n- Primer nivel.\n\nEsto corresponde a:\nRuta materno-perinatal.\n\nRecordemos el control:\n• Inicio ideal antes de la semana 10.\n• Controles periódicos en los tres trimestres.\n• La guía colombiana de control prenatal (2013) recomienda 10 citas en nulíparas y 7 en multíparas sin complicaciones.\n• La OMS recomienda al menos 8 contactos.\n• Registro en historia clínica.\n\nPor lo tanto:\nSe programan controles periódicos.\n\n¿Por qué la opción C es la respuesta correcta?\nEs la única que plantea varios controles distribuidos en el embarazo.\n\n¿Por qué fallan las otras opciones?\n- Opción A: absurdo.\n- Opción B: insuficiente.\n- Opción D: rígido y sin base.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sin riesgo = pocos controles.\"\nPero el examen exige priorizar:\nLa continuidad.\nEl dato decisivo es:\nEsquema por trimestre.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Captación temprana.\n2. Controles periódicos.\n3. Laboratorios.\n4. Educación.\n5. Plan de parto.\n\nPerlas de examen\n✅ Captación antes de 10 semanas.\n✅ Varios controles.\n✅ OMS: 8 contactos.\n✅ Res 3280.\n✅ Registro.\n\nReferencias\n• Ministerio de Salud de Colombia: Resolución 3280 de 2018.\n• Ministerio de Salud de Colombia: Guía de práctica clínica para la prevención, detección temprana y tratamiento de las complicaciones del embarazo (2013).\n• OMS: Recomendaciones sobre atención prenatal para una experiencia positiva del embarazo (2016).",
  },
  {
    id: "ucc-conv-2025-06-21-82",
    university: "UCC",
    examArea: "Salud Pública / Res. 3280 / Tamizaje neonatal",
    topic: "Salud Pública",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "res_3280", "tamizaje_neonatal"],
    statement:
      "Recién nacido a término de 48 horas de vida, sin factores de riesgo, nacido en hospital de segundo nivel en Colombia. ¿Cuál tamizaje neonatal es obligatorio según la Res. 3280 y el Programa Ampliado de Inmunizaciones?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Ecocardiograma en todos los recién nacidos asintomáticos como único tamizaje obligatorio.",
        distractorProfile: "eco_unico_tamizaje",
        incorrectFeedback:
          "Ecocardiograma se indica según sospecha clínica o programas específicos; no sustituye tamizaje metabólico obligatorio.",
      },
      {
        id: "B",
        label: "B",
        text: "Tamizaje neonatal solo a los 6 meses de edad en consulta de crecimiento.",
        distractorProfile: "tamizaje_6_meses",
        incorrectFeedback:
          "El tamizaje metabólico neonatal debe realizarse en la primera semana de vida; retrasarlo pierde ventana terapéutica (ej. hipotiroidismo congénito).",
      },
      {
        id: "C",
        label: "C",
        text: "Mamografía neonatal de rutina antes del alta hospitalaria.",
        distractorProfile: "mamografia_neonato",
        incorrectFeedback:
          "La mamografía no es tamizaje neonatal; el panel incluye TSH, fenilcetonuria y otras enfermedades metabólicas/genéticas según programa nacional.",
      },
      {
        id: "D",
        label: "D",
        text: "Tamizaje metabólico neonatal (TSH, fenilcetonuria y enfermedades incluidas en el panel nacional) en las primeras 48–72 horas de vida, con toma de muestra de sangre en papel filtro.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de salud pública porque evalúa el tamizaje neonatal.\n\nLa clave no es el ecocardiograma.\nLa clave es:\nTodo recién nacido debe tener tamizaje metabólico (TSH para hipotiroidismo congénito y el panel nacional) en sangre en papel filtro, idealmente a las 48-72 horas.\n\n¿Qué está ocurriendo realmente?\nEl recién nacido presenta:\n- A término.\n- 48 horas.\n- Sin factores de riesgo.\n\nEsto corresponde a:\nTamizaje neonatal obligatorio.\n\nRecordemos el tamizaje:\n• Hipotiroidismo congénito: TSH (cordón o talón).\n• Panel ampliado según Ley 1980 de 2019.\n• Tamizaje auditivo y visual.\n• Oximetría para cardiopatías críticas.\n• Hemoclasificación.\n\nPor lo tanto:\nSe toma el tamizaje metabólico.\n\n¿Por qué la opción D es la respuesta correcta?\nEs el tamizaje obligatorio.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no es universal.\n- Opción B: tarde.\n- Opción C: absurdo.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sano = sin exámenes.\"\nPero el examen exige priorizar:\nEl tamizaje universal.\nEl dato decisivo es:\nRecién nacido de 48 horas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. TSH.\n2. Panel metabólico.\n3. Audición.\n4. Oximetría.\n5. Seguimiento.\n\nPerlas de examen\n✅ TSH.\n✅ Papel filtro.\n✅ 48-72 horas.\n✅ Hipotiroidismo congénito.\n✅ Oximetría.\n\nReferencias\n• Ley 1980 de 2019 (tamizaje neonatal), Colombia.\n• Ministerio de Salud de Colombia: Resolución 3280 de 2018.\n• Nelson. Tratado de pediatría.",
    correctOptionId: "D",
    explanation:
      "En Colombia, el **tamizaje neonatal** es obligatorio (Resolución 3280 de 2018 y Ley 1980 de 2019). Se toma una muestra de **sangre del talón en papel de filtro**:\n- Idealmente entre las **48 y 72 horas de vida** (o antes del alta), y siempre en la **primera semana**.\n- Incluye **TSH** para **hipotiroidismo congénito** (la enfermedad más frecuente del panel) y otras enfermedades metabólicas y genéticas, como la fenilcetonuria, según el panel nacional que se amplía de forma progresiva.\n- También se tamizan **audición** y **cardiopatías congénitas críticas** (oximetría de pulso).\n\nDetectar y tratar el hipotiroidismo congénito en las primeras 2 semanas evita la discapacidad intelectual. Por eso la muestra no puede esperar.\n\n**TRAMPA DEL EXAMEN:** Pensar que el tamizaje se puede diferir a los controles de crecimiento. El hipotiroidismo congénito no tratado en las primeras semanas causa daño neurológico irreversible.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., ningún recién nacido se va sin su gota de sangre en el papel filtro. Una TSH alta detectada a tiempo es la diferencia entre un niño sano y uno con discapacidad intelectual.",
    keyPoints: [
      "Tamizaje metabólico: 48–72 h de vida ideal.",
      "TSH y fenilcetonuria en panel nacional.",
      "Retraso compromete tratamiento precoz.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-83",
    university: "UCC",
    examArea: "Salud Pública / Res. 3280 / Cáncer de mama",
    topic: "Salud Pública",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "res_3280", "cancer_mama", "tamizaje"],
    statement:
      "Mujer de 52 años, sin antecedente personal de cáncer de mama, sin síntomas, acude a consulta en EPS de Colombia. Según la ruta de detección temprana de cáncer de mama (Res. 3280), ¿cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Solicitar mamografía de tamizaje cada 2 años en mujer de 50–69 años sin síntomas, complementada con examen clínico de mamas.",
      },
      {
        id: "B",
        label: "B",
        text: "No realizar tamizaje hasta los 70 años porque la incidencia es baja antes.",
        distractorProfile: "no_tamizaje_50_69",
        incorrectFeedback:
          "La ventana de tamizaje poblacional con mamografía incluye 50–69 años según ruta nacional.",
      },
      {
        id: "C",
        label: "C",
        text: "Biopsia mamaria de rutina anual en toda mujer asintomática mayor de 40 años.",
        distractorProfile: "biopsia_tamizaje_rutina",
        incorrectFeedback:
          "El tamizaje inicial es mamografía y examen clínico; la biopsia se indica ante hallazgos sospechosos.",
      },
      {
        id: "D",
        label: "D",
        text: "Solo autoexploración mensual sin mamografía ni valoración profesional.",
        distractorProfile: "solo_autoexploracion",
        incorrectFeedback:
          "La autoexploración no sustituye mamografía de tamizaje ni examen clínico en la ruta 3280.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de salud pública porque evalúa el tamizaje de cáncer de mama.\n\nLa clave no es la biopsia de rutina.\nLa clave es:\nMujer de 50-69 años sin síntomas = mamografía cada 2 años con examen clínico de mama.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 52 años.\n- Sin síntomas.\n- Sin antecedente.\n\nEsto corresponde a:\nTamizaje de cáncer de mama.\n\nRecordemos la ruta:\n• Examen clínico de mama desde los 40 años.\n• Mamografía bienal de 50 a 69 años.\n• Autoexamen: autoconocimiento, no sustituye.\n• Alto riesgo: plan individual.\n\nPor lo tanto:\nSe pide mamografía.\n\n¿Por qué la opción A es la respuesta correcta?\nSigue la ruta.\n\n¿Por qué fallan las otras opciones?\n- Opción B: retrasa.\n- Opción C: invasivo sin indicación.\n- Opción D: insuficiente.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Autoexamen basta.\"\nPero el examen exige priorizar:\nLa mamografía.\nEl dato decisivo es:\n52 años.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Edad.\n2. Riesgo.\n3. Mamografía.\n4. Examen clínico.\n5. BI-RADS.\n\nPerlas de examen\n✅ 50-69 años.\n✅ Cada 2 años.\n✅ Examen clínico.\n✅ BI-RADS.\n✅ Alto riesgo distinto.\n\nReferencias\n• Ministerio de Salud de Colombia: Resolución 3280 de 2018.\n• Instituto Nacional de Cancerología: Guía de práctica clínica de cáncer de mama.\n• USPSTF: Screening for Breast Cancer (2024).",
    correctOptionId: "A",
    explanation:
      "La **ruta de detección temprana del cáncer de mama** (Resolución 3280 de 2018) indica para mujeres **asintomáticas de riesgo promedio**:\n- **Mamografía de tamizaje cada 2 años** entre los **50 y 69 años**.\n- **Examen clínico de la mama** por un profesional, desde los 40 años, como parte de la consulta.\n- Educación sobre el conocimiento de las propias mamas (autoexploración), que **complementa pero no reemplaza** la mamografía.\n\nSi la mamografía muestra hallazgos sospechosos (BI-RADS 4 o 5), se completa el estudio y se hace **biopsia**. Las mujeres con alto riesgo (mutación BRCA, antecedente familiar fuerte, radioterapia de tórax) tienen un esquema distinto.\n\n**TRAMPA DEL EXAMEN:** Pensar que la autoexploración basta o que el tamizaje empieza a los 70 años. La mamografía es la prueba que reduce la mortalidad, y la ventana es de 50 a 69 años.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., a la mujer de 50 a 69 años sin síntomas: mamografía cada 2 años y examen clínico. La autoexploración ayuda a que la mujer conozca sus mamas, pero no reemplaza la mamografía.",
    keyPoints: [
      "Tamizaje mamografía: 50–69 años cada 2 años.",
      "Examen clínico de mamas complementario.",
      "Biopsia solo ante sospecha, no de rutina.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-84",
    university: "UCC",
    examArea: "Salud Pública / Res. 3280 / Cáncer cervicouterino",
    topic: "Salud Pública",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "res_3280", "cancer_cervix", "citologia"],
    statement:
      "Mujer de 32 años, vida sexual activa desde los 18 años, asintomática, sin antecedente de citología anormal. Consulta en APS en Colombia. Según la ruta de cáncer de cuello uterino (Res. 3280), ¿cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Colposcopia anual de rutina en toda mujer mayor de 21 años sin citología previa.",
        distractorProfile: "colposcopia_tamizaje_primario",
        incorrectFeedback:
          "La colposcopia es paso diagnóstico ante citología anormal, no tamizaje primario en mujer asintomática.",
      },
      {
        id: "B",
        label: "B",
        text: "Realizar citología cervicovaginal (Papanicolaou) de tamizaje cada 3 años si resultados previos normales, o prueba de VPH según lineamiento vigente en la edad objetivo.",
      },
      {
        id: "C",
        label: "C",
        text: "No tamizar hasta los 50 años porque el cáncer cervicouterino es raro en jóvenes.",
        distractorProfile: "tamizaje_tardio_cervix",
        incorrectFeedback:
          "El cáncer de cuello uterino aparece desde edades jóvenes. En Colombia el tamizaje empieza a los 25 años con citología, y desde los 30 se hace con prueba de VPH; esperar a los 50 deja sin detectar lesiones tratables.",
      },
      {
        id: "D",
        label: "D",
        text: "Histerectomía profiláctica a los 30 años en toda mujer con vida sexual activa.",
        distractorProfile: "histerectomia_profilactica",
        incorrectFeedback:
          "La prevención se basa en tamizaje citológico/VPH y vacunación, no cirugía profiláctica universal.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de salud pública porque evalúa el tamizaje de cáncer de cuello uterino.\n\nLa clave no es la colposcopia de rutina.\nLa clave es:\nTamizaje según edad: citología (esquema 1-1-3) en menores de 30 años y prueba de VPH desde los 30 años según la norma vigente.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 32 años.\n- Vida sexual activa.\n- Sin síntomas.\n- Citologías previas normales.\n\nEsto corresponde a:\nTamizaje de cuello uterino.\n\nRecordemos la ruta:\n• 25-29 años: citología 1-1-3.\n• 30-65 años: prueba de ADN-VPH cada 5 años si es negativa.\n• Positiva: triaje con citología.\n• Colposcopia: solo si hay alteración.\n\nPor lo tanto:\nSe tamiza según edad.\n\n¿Por qué la opción B es la respuesta correcta?\nEs la única que plantea tamizaje.\n\n¿Por qué fallan las otras opciones?\n- Opción A: excesiva.\n- Opción C: retrasa.\n- Opción D: absurdo.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Colposcopia = mejor tamizaje.\"\nPero el examen exige priorizar:\nLa prueba de tamizaje.\nEl dato decisivo es:\n32 años, asintomática.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Edad.\n2. Prueba de tamizaje.\n3. Triaje.\n4. Colposcopia si alterada.\n5. Seguimiento.\n\nPerlas de examen\n✅ VPH desde 30.\n✅ 1-1-3.\n✅ Cada 5 años.\n✅ Colposcopia solo si alterada.\n✅ Vacuna.\n\nReferencias\n• Ministerio de Salud de Colombia: Resolución 3280 de 2018.\n• OMS: Guideline for screening and treatment of cervical pre-cancer lesions (2021).\n• Berek y Novak. Ginecología.",
    correctOptionId: "B",
    explanation:
      "La **ruta de detección temprana del cáncer de cuello uterino** en Colombia (Resolución 3280 de 2018) define el tamizaje según la edad:\n- **25 a 29 años**: **citología** con esquema 1-3-3 (si la primera es normal, se repite al año, y luego cada 3 años).\n- **30 a 65 años**: **prueba de ADN-VPH** cada **5 años** si es negativa. Si es positiva, se hace citología de triaje y, según el resultado, colposcopia.\n- En zonas de difícil acceso se usa la inspección visual (VIA-VILI) con tratamiento inmediato.\n\nEsta paciente tiene **32 años**: le corresponde la **prueba de VPH**. La **colposcopia** no es tamizaje: se usa cuando una prueba de tamizaje sale alterada. La vacunación contra el VPH (niñas desde los 9 años) es prevención primaria y no reemplaza el tamizaje.\n\n**TRAMPA DEL EXAMEN:** Aplicar esquemas de otros países (empezar a los 21 años) o pensar que la colposcopia es tamizaje. En Colombia se empieza a los 25 con citología y desde los 30 con VPH.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en Colombia: de 25 a 29 citología, de 30 a 65 prueba de VPH cada 5 años. La colposcopia es para cuando algo sale alterado.",
    keyPoints: [
      "Colombia (Res. 3280): citología de 25 a 29 años; prueba de VPH de 30 a 65 años.",
      "Citología con esquema 1-3-3; VPH negativo se repite cada 5 años.",
      "Colposcopia ante alteración, no de rutina.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-85",
    university: "UCC",
    examArea: "Salud Pública / Res. 3280 / Enfermedad crónica",
    topic: "Salud Pública",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "res_3280", "hta", "diabetes", "cronicos"],
    statement:
      "Paciente de 60 años con hipertensión arterial y diabetes mellitus tipo 2 en seguimiento en APS. ¿Cuál componente es obligatorio en la Ruta Integral de Atención para Enfermedad Crónica según Res. 3280?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Referencia inmediata a especialista sin manejo en APS.",
        distractorProfile: "referencia_sin_aps",
        incorrectFeedback:
          "La Res. 3280 fortalece resolución en primer nivel con controles mínimos anuales; referencia según complejidad.",
      },
      {
        id: "B",
        label: "B",
        text: "Control médico solo cuando el paciente presente síntomas.",
        distractorProfile: "control_sintomatico_cronico",
        incorrectFeedback:
          "Las enfermedades crónicas requieren seguimiento programado mínimo anual independientemente de síntomas.",
      },
      {
        id: "C",
        label: "C",
        text: "Mínimo un control médico anual documentado con evaluación de factores de riesgo, adherencia, complicaciones y plan de manejo integral (PA, glucemia, lípidos, pie, ojos según corresponda).",
      },
      {
        id: "D",
        label: "D",
        text: "Suspender medicamentos crónicos si el paciente se siente bien en la consulta.",
        distractorProfile: "suspender_tratamiento_asintomatico",
        incorrectFeedback:
          "HTA y DM requieren continuidad terapéutica y monitoreo aunque estén asintomáticos.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de salud pública porque evalúa el seguimiento de enfermedades crónicas.\n\nLa clave no es esperar síntomas.\nLa clave es:\nHipertenso y diabético en APS = controles periódicos documentados con evaluación integral de riesgo, adherencia y complicaciones.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 60 años.\n- HTA y DM2.\n- Seguimiento en APS.\n\nEsto corresponde a:\nRuta de riesgo cardiovascular y metabólico.\n\nRecordemos el seguimiento:\n• Presión, glucemia, HbA1c, lípidos.\n• Función renal y albuminuria.\n• Pies y fondo de ojo.\n• Adherencia y estilo de vida.\n• Riesgo cardiovascular.\n\nPor lo tanto:\nSe hace control integral.\n\n¿Por qué la opción C es la respuesta correcta?\nIncluye la evaluación integral.\n\n¿Por qué fallan las otras opciones?\n- Opción A: APS debe manejar.\n- Opción B: las crónicas son silenciosas.\n- Opción D: peligroso.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Si está bien, no hay control.\"\nPero el examen exige priorizar:\nLa continuidad.\nEl dato decisivo es:\nDos enfermedades crónicas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Control.\n2. Laboratorios.\n3. Complicaciones.\n4. Adherencia.\n5. Plan.\n\nPerlas de examen\n✅ APS.\n✅ Integral.\n✅ Albuminuria.\n✅ Pies.\n✅ Adherencia.\n\nReferencias\n• Ministerio de Salud de Colombia: Resolución 3280 de 2018.\n• ADA: Standards of Care in Diabetes (2024).\n• Ministerio de Salud de Colombia: Guía de práctica clínica de hipertensión arterial primaria.",
    correctOptionId: "C",
    explanation:
      "La **ruta de atención para personas con riesgo o enfermedad cardiovascular y metabólica** (Resolución 3280) busca que la atención primaria resuelva la mayoría de las necesidades de estos pacientes. Incluye **controles programados**, aunque el paciente no tenga síntomas, con:\n- Medición de **presión arterial**, peso e índice de masa corporal.\n- **Control metabólico**: HbA1c, perfil lipídico, creatinina y relación albúmina/creatinina en orina.\n- **Tamizaje de complicaciones**: fondo de ojo, examen de los pies, función renal.\n- Evaluación de la **adherencia** a los medicamentos y al estilo de vida.\n- Estimación del **riesgo cardiovascular** y ajuste del plan de manejo.\n\nSe remite al especialista según la complejidad (mal control a pesar del tratamiento, complicaciones), no de forma automática.\n\n**TRAMPA DEL EXAMEN:** Pensar que el paciente crónico solo debe consultar cuando tenga síntomas. La hipertensión y la diabetes dañan en silencio; por eso los controles son programados.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., al hipertenso y diabético se le ve aunque esté bien: presión, glucosa, colesterol, riñón, ojos y pies. Si espera a que tenga síntomas, ya llega con la complicación.",
    keyPoints: [
      "Crónicos: mínimo 1 control médico anual en APS.",
      "Evaluar PA, glucemia, lípidos, pie, ojos.",
      "Continuidad del tratamiento, no suspender por asintomático.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-86",
    university: "UCC",
    examArea: "Salud Pública / Res. 3280 / Promoción y mantenimiento",
    topic: "Salud Pública",
    difficulty: "easy",
    tags: ["ucc", "convocatoria", "2025_06_21", "res_3280", "promocion_salud", "aps"],
    statement:
      "¿Cuál intervención corresponde al componente de Promoción y Mantenimiento de la Salud de la Res. 3280 en la Atención Primaria?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Hospitalización psiquiátrica involuntaria de rutina en consulta general.",
        distractorProfile: "hospitalizacion_psiquiatrica_rutina",
        incorrectFeedback:
          "Hospitalización psiquiátrica es intervención de complejidad, no promoción rutinaria en APS.",
      },
      {
        id: "B",
        label: "B",
        text: "Cirugía cardiovascular de urgencia en paciente con infarto agudo.",
        distractorProfile: "urgencia_segundo_nivel",
        incorrectFeedback:
          "Cirugía de urgencia es atención curativa de alto nivel, no promoción y mantenimiento en APS.",
      },
      {
        id: "C",
        label: "C",
        text: "Quimioterapia paliativa en cáncer estadio IV como única acción de APS.",
        distractorProfile: "quimio_aps_unica",
        incorrectFeedback:
          "Quimioterapia es manejo especializado; promoción es preventiva en población general y riesgo.",
      },
      {
        id: "D",
        label: "D",
        text: "Educación en estilos de vida saludables, actividad física, alimentación y detección de factores de riesgo en población sin enfermedad diagnosticada.",
      },
    ],
    correctOptionId: "D",
    explanation:
      "La **Resolución 3280 de 2018** organiza las Rutas Integrales de Atención en Salud. La **Ruta de Promoción y Mantenimiento de la Salud** está dirigida a toda la población, incluidas las personas sin enfermedad, en cada momento del curso de vida.\n\nIncluye: educación para la salud (estilos de vida saludables, actividad física, alimentación, salud mental), valoración integral por curso de vida, detección temprana de factores de riesgo (tamizajes de hipertensión, diabetes, cáncer de cuello uterino y mama, entre otros), vacunación y protección específica. Es el núcleo de la atención primaria.\n\nLas demás opciones (cirugía cardiovascular urgente, quimioterapia paliativa, hospitalización psiquiátrica) son atención de personas ya enfermas y de alta complejidad, que pertenecen a las rutas de atención de eventos específicos, no a promoción y mantenimiento.\n\n**TRAMPA DEL EXAMEN:** Confundir promoción y mantenimiento con cualquier atención que se preste en el primer nivel. La clave es que va dirigida a mantener sana a la población y detectar riesgos antes de que aparezca la enfermedad.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., la Ruta de Promoción y Mantenimiento es para la persona que entra sana al consultorio: educar, vacunar, tamizar y detectar riesgos a tiempo. Si la opción habla de tratar a alguien ya enfermo o de alta complejidad, no es esta ruta.",
    keyPoints: [
      "Promoción: estilos de vida, educación, factores de riesgo.",
      "APS resolutiva en prevención primaria.",
      "No confundir con urgencias o manejo especializado.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-87",
    university: "UCC",
    examArea: "Salud Pública / Res. 3280 / Salud mental",
    topic: "Salud Pública",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "res_3280", "salud_mental", "depresion", "phq"],
    statement:
      "Mujer de 38 años consulta en APS por astenia, insomnio y anhedonia de 4 semanas. No ideas suicidas activas al interrogatorio. Según lineamientos de salud mental en APS y Res. 3280, ¿cuál es el paso inicial MÁS apropiado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Aplicar tamizaje con PHQ-2 o PHQ-9, confirmar diagnóstico clínico y definir manejo en APS o referencia según gravedad y riesgo suicida.",
      },
      {
        id: "B",
        label: "B",
        text: "No tamizar depresión en APS; referir de inmediato a psiquiatría sin evaluación inicial.",
        distractorProfile: "referencia_inmediata_sin_tamizaje",
        incorrectFeedback:
          "La APS debe tamizar y manejar depresión leve-moderada; referencia según gravedad, no automática sin evaluación.",
      },
      {
        id: "C",
        label: "C",
        text: "Prescribir benzodiacepinas a largo plazo como monoterapia sin evaluación diagnóstica.",
        distractorProfile: "benzodiacepinas_monoterapia",
        incorrectFeedback:
          "Benzodiacepinas no son tratamiento de primera línea de depresión; se requiere tamizaje y manejo basado en guías.",
      },
      {
        id: "D",
        label: "D",
        text: "Solicitar TAC de cráneo de rutina antes de cualquier interrogatorio psiquiátrico.",
        distractorProfile: "tac_rutina_depresion",
        incorrectFeedback:
          "Depresión mayor se diagnostica clínicamente con tamizaje validado; neuroimagen no es paso inicial.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de salud mental porque evalúa la depresión en APS.\n\nLa clave no son las benzodiacepinas.\nLa clave es:\nAstenia, insomnio y anhedonia por 4 semanas = tamizar con PHQ-2/PHQ-9, confirmar el diagnóstico, evaluar riesgo suicida y definir manejo en APS o remisión.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 38 años.\n- Astenia.\n- Insomnio.\n- Anhedonia.\n- 4 semanas.\n- Sin ideas suicidas.\n\nEsto corresponde a:\nSospecha de depresión.\n\nRecordemos el abordaje:\n• PHQ-2: tamizaje rápido.\n• PHQ-9: severidad.\n• Leve: psicoterapia.\n• Moderada-grave: ISRS + psicoterapia.\n• Riesgo suicida: remitir.\n\nPor lo tanto:\nSe tamiza y se clasifica.\n\n¿Por qué la opción A es la respuesta correcta?\nEs el paso inicial.\n\n¿Por qué fallan las otras opciones?\n- Opción B: APS sí maneja.\n- Opción C: inapropiado.\n- Opción D: innecesario.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Depresión = psiquiatra.\"\nPero el examen exige priorizar:\nEl manejo en APS.\nEl dato decisivo es:\nSin ideas suicidas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. PHQ.\n2. Diagnóstico.\n3. Riesgo suicida.\n4. Manejo.\n5. Seguimiento.\n\nPerlas de examen\n✅ PHQ-9.\n✅ Anhedonia.\n✅ ISRS.\n✅ Riesgo suicida.\n✅ APS.\n\nReferencias\n• OMS: mhGAP Guía de intervención (2016).\n• Ministerio de Salud de Colombia: Guía de práctica clínica de depresión en adultos (2013).\n• Kroenke K, et al. The PHQ-9. J Gen Intern Med (2001).",
    correctOptionId: "A",
    explanation:
      "La paciente tiene síntomas sugestivos de **depresión** (astenia, insomnio y anhedonia de 4 semanas). Según los lineamientos de salud mental y la Resolución 3280, la atención primaria debe **tamizar, diagnosticar y manejar** la depresión leve a moderada, y referir según gravedad.\n\nEl paso inicial es aplicar un instrumento de tamizaje validado: **PHQ-2** (dos preguntas: ánimo deprimido y anhedonia) y, si es positivo, **PHQ-9** para estimar la gravedad. Luego se confirma el diagnóstico clínicamente, se evalúa siempre el **riesgo suicida** y se define el manejo: psicoeducación, psicoterapia y/o antidepresivo (ISRS como primera línea). Se refiere a psiquiatría si hay riesgo suicida, síntomas psicóticos, bipolaridad o falta de respuesta.\n\n**TRAMPA DEL EXAMEN:** Referir automáticamente todo caso de depresión a psiquiatría, o dar benzodiacepinas como tratamiento. Las benzodiacepinas no tratan la depresión y generan dependencia; y la neuroimagen no es un paso inicial.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., la depresión es un diagnóstico de consultorio: dos preguntas del PHQ-2 bastan para empezar. Pregunte siempre por ideas de muerte, y recuerde que la mayoría de los pacientes con depresión leve a moderada se pueden manejar en atención primaria.",
    keyPoints: [
      "Tamizaje depresión: PHQ-2 o PHQ-9 en APS.",
      "Manejo resolutivo en APS según gravedad.",
      "Referencia si riesgo suicida o complejidad.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-88",
    university: "UCC",
    examArea: "Salud Pública / Res. 3280 / Violencia",
    topic: "Salud Pública",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "res_3280", "violencia_intrafamiliar", "ley_1257"],
    statement:
      "Mujer de 29 años consulta en urgencias por contusión en brazo; refiere agresión física repetida por pareja. Está hemodinámicamente estable. ¿Cuál es la conducta MÁS apropiada según rutas de atención a víctimas de violencia (Ley 1257 de 2008 y Res. 3280)?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Enviar a la paciente a casa con analgésicos sin indagar ni documentar el contexto de violencia.",
        distractorProfile: "alta_sin_ruta_violencia",
        incorrectFeedback:
          "El médico tiene deber de detectar, documentar y activar rutas de protección; omitir indagación re-victimiza.",
      },
      {
        id: "B",
        label: "B",
        text: "Documentar hallazgos, valorar seguridad, activar ruta de violencia intrafamiliar, ofrecer orientación legal/psicosocial y referir a red de apoyo; notificar según protocolo institucional.",
      },
      {
        id: "C",
        label: "C",
        text: "Exigir mediación conyugal inmediata en urgencias como única intervención.",
        distractorProfile: "mediacion_conyugal_violencia",
        incorrectFeedback:
          "La mediación con el agresor presente está contraindicada en violencia intrafamiliar; priorizar seguridad y rutas especializadas.",
      },
      {
        id: "D",
        label: "D",
        text: "Negar atención médica hasta que la paciente presente denuncia penal.",
        distractorProfile: "atencion_condicionada_denuncia",
        incorrectFeedback:
          "La atención en salud no puede condicionarse a denuncia; la ruta incluye atención médica, protección y orientación.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "La paciente refiere **violencia física repetida por su pareja**. El médico tiene obligaciones concretas según la Ley 1257 de 2008 y los protocolos de atención en salud a víctimas de violencia:\n1. **Atender las lesiones** y **documentarlas** con detalle en la historia clínica (pueden servir como prueba).\n2. **Valorar el riesgo** para su vida (escalada de la violencia, amenazas, armas, intento de estrangulamiento) y construir un plan de seguridad.\n3. **Activar la ruta**: trabajo social, psicología, información sobre sus derechos y remisión a comisaría de familia, Fiscalía o Medicina Legal según el caso.\n4. **Notificar** al SIVIGILA (evento de violencia de género e intrafamiliar).\n\nLa atención médica **no se condiciona** a que la paciente denuncie. Y la **conciliación o mediación con el agresor no procede** en violencia intrafamiliar: pone en riesgo a la víctima.\n\n**TRAMPA DEL EXAMEN:** Tratar solo la contusión y dar de alta. Una agresión repetida tiene alto riesgo de volver a ocurrir y de escalar, y el médico es muchas veces la única puerta de entrada a la protección.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., ante una mujer agredida por su pareja: cure, documente, pregunte por su seguridad y active la ruta. Nunca la obligue a conciliar con el agresor ni le niegue atención por no denunciar.",
    keyPoints: [
      "Detectar, documentar y activar ruta de violencia.",
      "No mediación con agresor presente.",
      "Atención no condicionada a denuncia.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de salud pública porque evalúa la violencia de pareja.\n\nLa clave no es enviarla a casa.\nLa clave es:\nVíctima de violencia de pareja = documentar, valorar el riesgo, activar la ruta, orientar y notificar.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 29 años.\n- Contusión.\n- Agresiones repetidas por la pareja.\n- Estable.\n\nEsto corresponde a:\nViolencia basada en género.\n\nRecordemos la ruta:\n• Atención en salud es una urgencia.\n• Documentar lesiones.\n• Valorar riesgo de muerte.\n• Activar ruta intersectorial.\n• Notificar al SIVIGILA.\n• No exigir denuncia para atender.\n\nPor lo tanto:\nSe activa la ruta.\n\n¿Por qué la opción B es la respuesta correcta?\nEs la conducta integral.\n\n¿Por qué fallan las otras opciones?\n- Opción A: omisión.\n- Opción C: la conciliación no procede.\n- Opción D: viola derechos.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Lesión leve = alta.\"\nPero el examen exige priorizar:\nLa violencia.\nEl dato decisivo es:\nAgresión repetida.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Atender.\n2. Documentar.\n3. Riesgo.\n4. Ruta.\n5. Notificar.\n\nPerlas de examen\n✅ Ley 1257.\n✅ Documentar.\n✅ Riesgo.\n✅ Notificar.\n✅ Sin exigir denuncia.\n\nReferencias\n• Ley 1257 de 2008, Colombia.\n• Ministerio de Salud de Colombia: Resolución 459 de 2012 (protocolo de atención integral en salud para víctimas de violencia sexual) y lineamientos de violencia de género.\n• Instituto Nacional de Salud de Colombia: Protocolo de vigilancia de violencia de género.",
  },
  {
    id: "ucc-conv-2025-06-21-89",
    university: "UCC",
    examArea: "Salud Pública / Res. 3280 / Planificación familiar",
    topic: "Salud Pública",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "res_3280", "planificacion_familiar", "aps"],
    statement:
      "Mujer de 26 años, G2P2, desea método anticonceptivo de larga duración. Lactancia materna exclusiva (6 meses postparto). Sin contraindicaciones médicas. Consulta en APS. ¿Cuál opción es MÁS apropiada según planificación familiar en Res. 3280?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Negar anticoncepción en APS y remitir exclusivamente a ginecólogo privado.",
        distractorProfile: "negar_pf_aps",
        incorrectFeedback:
          "La planificación familiar es componente resolutivo de APS según Res. 3280.",
      },
      {
        id: "B",
        label: "B",
        text: "Anticonceptivos combinados con estrógeno como primera opción en lactancia exclusiva menor de 6 meses.",
        distractorProfile: "combinados_lactancia_6m",
        incorrectFeedback:
          "En lactancia exclusiva <6 meses, los combinados con estrógeno tienen contraindicación relativa (OMS categoría 3–4); preferir progestágeno solo o DIU.",
      },
      {
        id: "C",
        label: "C",
        text: "Ofrecer métodos compatibles con lactancia (DIU de cobre, implante de etonogestrel, progestágeno solo) según criterios de elegibilidad OMS y preferencia informada.",
      },
      {
        id: "D",
        label: "D",
        text: "Ligadura tubárica de urgencia sin asesoría ni periodo de reflexión.",
        distractorProfile: "esterilizacion_sin_asesoria",
        incorrectFeedback:
          "Métodos permanentes requieren asesoría, criterios de edad/paridad según norma y consentimiento informado; no de urgencia.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de salud pública porque evalúa la anticoncepción en lactancia.\n\nLa clave no son los combinados.\nLa clave es:\nMujer lactando que quiere un método duradero = DIU de cobre, implante o solo progestágeno.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 26 años.\n- G2P2.\n- Lactancia exclusiva.\n- 6 meses posparto.\n- Quiere larga duración.\n\nEsto corresponde a:\nAnticoncepción posparto.\n\nRecordemos los criterios:\n• Combinados: evitar en lactancia temprana.\n• Progestágenos: compatibles.\n• DIU de cobre: compatible.\n• LARC: más eficaces.\n• Asesoría y decisión informada.\n\nPor lo tanto:\nSe ofrecen LARC o progestágenos.\n\n¿Por qué la opción C es la respuesta correcta?\nEs compatible con la lactancia.\n\n¿Por qué fallan las otras opciones?\n- Opción A: barrera de acceso.\n- Opción B: afecta la lactancia.\n- Opción D: sin asesoría.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Píldora = primera opción.\"\nPero el examen exige priorizar:\nLa lactancia.\nEl dato decisivo es:\nLactancia exclusiva.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Asesorar.\n2. Criterios.\n3. LARC.\n4. Decisión informada.\n5. Seguimiento.\n\nPerlas de examen\n✅ LARC.\n✅ DIU.\n✅ Implante.\n✅ Sin estrógenos.\n✅ Lactancia.\n\nReferencias\n• OMS: Criterios médicos de elegibilidad para el uso de anticonceptivos (2015).\n• Ministerio de Salud de Colombia: Resolución 3280 de 2018.\n• CDC: US Medical Eligibility Criteria for Contraceptive Use (2024).",
    correctOptionId: "C",
    explanation:
      "La elección del anticonceptivo se basa en los **criterios médicos de elegibilidad de la OMS** y en la preferencia informada de la paciente. Durante la **lactancia**:\n- **Métodos con progestágeno solo** (implante de etonogestrel, píldora de solo progestágeno, inyectable trimestral) y el **DIU de levonorgestrel**: no afectan la producción de leche y son seguros.\n- **DIU de cobre**: sin hormonas, muy eficaz y de larga duración.\n- **Anticonceptivos combinados con estrógeno**: se evitan en los primeros 6 meses de lactancia exclusiva (categoría 3 de la OMS en ese periodo, 4 antes de las 6 semanas), porque pueden disminuir la producción de leche y en el posparto temprano aumentan el riesgo de trombosis.\n\nComo la paciente quiere un método de **larga duración**, las mejores opciones son el **implante** o el **DIU** (de cobre o de levonorgestrel). La planificación familiar se ofrece en la atención primaria, sin necesidad de remitir.\n\n**TRAMPA DEL EXAMEN:** Ofrecer anticonceptivos combinados por ser los más conocidos. En la lactancia se prefieren los métodos sin estrógeno.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en la mujer que lacta: progestágeno solo o DIU. Si quiere algo de larga duración, implante o DIU, que además son los métodos más eficaces.",
    keyPoints: [
      "PF es competencia de APS (Res. 3280).",
      "Lactancia <6 meses: evitar estrógenos.",
      "DIU cobre, implante o minipíldora son opciones.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-90",
    university: "UCC",
    examArea: "Salud Pública / Res. 3280 / Referencia",
    topic: "Salud Pública",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "res_3280", "referencia", "contrarreferencia"],
    statement:
      "Paciente de 55 años con cefalea súbita «la peor de su vida», vómito y rigidez de nuca. Signos vitales: PA 180/100 mmHg, FC 110 lpm, Glasgow 14. Atendido en centro de salud rural sin neurocirugía. ¿Cuál es la conducta MÁS apropiada según criterios de referencia (Res. 3280)?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Alta con cita ambulatoria de neurología en 30 días.",
        distractorProfile: "alta_ambulatoria_hsa",
        incorrectFeedback:
          "Sospecha de HSA es emergencia neuroquirúrgica/neurológica; alta ambulatoria es inaceptable.",
      },
      {
        id: "B",
        label: "B",
        text: "Observar 72 horas en el centro rural con analgésicos antes de decidir referencia.",
        distractorProfile: "observacion_hsa_rural",
        incorrectFeedback:
          "Cefalea en trueno con rigidez de nuca sugiere HSA; retrasar referencia aumenta mortalidad.",
      },
      {
        id: "C",
        label: "C",
        text: "Referir solo si el paciente trae autorización administrativa previa de la EPS.",
        distractorProfile: "autorizacion_previa_urgencia",
        incorrectFeedback:
          "En urgencias vitales la referencia no puede retrasarse por trámites administrativos.",
      },
      {
        id: "D",
        label: "D",
        text: "Estabilizar, iniciar manejo inicial y referir de urgencia a institución de mayor complejidad con contrarreferencia oportuna; no retener si hay sospecha de hemorragia subaracnoidea.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de salud pública porque evalúa la referencia en urgencias.\n\nLa clave no es la autorización administrativa.\nLa clave es:\nSospecha de hemorragia subaracnoidea en centro rural = estabilizar y referir de urgencia a mayor complejidad, sin esperar trámites.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 55 años.\n- Cefalea súbita, la peor de su vida.\n- Vómito.\n- Rigidez de nuca.\n- Presión de 180/100.\n- Centro rural.\n\nEsto corresponde a:\nUrgencia neurológica que requiere referencia.\n\nRecordemos el principio:\n• La urgencia no requiere autorización previa.\n• Estabilizar antes de trasladar.\n• Referencia y contrarreferencia.\n• Tiempo: resangrado.\n\nPor lo tanto:\nSe estabiliza y se remite.\n\n¿Por qué la opción D es la respuesta correcta?\nEs la conducta indicada.\n\n¿Por qué fallan las otras opciones?\n- Opción A: peligroso.\n- Opción B: retrasa.\n- Opción C: ilegal en urgencias.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Primero la EPS autoriza.\"\nPero el examen exige priorizar:\nLa urgencia.\nEl dato decisivo es:\nCefalea en trueno.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. ABC.\n2. Presión.\n3. Analgesia.\n4. Referir.\n5. Contrarreferencia.\n\nPerlas de examen\n✅ Sin autorización.\n✅ Estabilizar.\n✅ Referir.\n✅ Resangrado.\n✅ Cefalea en trueno.\n\nReferencias\n• Ley 1751 de 2015 (Ley Estatutaria de Salud), Colombia.\n• AHA/ASA Guideline for Aneurysmal Subarachnoid Hemorrhage (2023).\n• Ministerio de Salud de Colombia: Resolución 3280 de 2018.",
    correctOptionId: "D",
    explanation:
      "Cefalea **súbita y muy intensa** (\"la peor de mi vida\") con vómito y **rigidez de nuca**: es una **hemorragia subaracnoidea** hasta que se demuestre lo contrario, casi siempre por la ruptura de un aneurisma. El riesgo de **resangrado** es mayor en las primeras 24 horas y es muy letal.\n\nEn un centro de **baja complejidad** sin tomografía ni neurocirugía, la conducta es:\n1. **Estabilizar**: vía aérea (Glasgow 14, vigilar el deterioro), acceso venoso, analgesia, antiemético y control de la presión arterial (meta habitual sistólica menor de 160 mmHg) para reducir el riesgo de resangrado.\n2. **Referir de urgencia** a una institución con tomografía, neurocirugía y UCI. En una urgencia vital la remisión **no se condiciona a autorizaciones** administrativas.\n3. Garantizar la **contrarreferencia** para el seguimiento posterior.\n\n**TRAMPA DEL EXAMEN:** Observar al paciente o esperar trámites antes de remitirlo. En la hemorragia subaracnoidea el tiempo hasta asegurar el aneurisma define la supervivencia.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., la peor cefalea de la vida con nuca rígida es un aneurisma roto hasta que se demuestre lo contrario. Si su centro no tiene tomógrafo ni neurocirujano, estabilice y remita ya, sin esperar autorizaciones.",
    keyPoints: [
      "Referencia urgente si excede capacidad resolutiva.",
      "HSA probable: no observación prolongada en rural.",
      "Contrarreferencia asegura continuidad post-alta.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-91",
    university: "UCC",
    examArea: "Comprensión lectora / Ensayo clínico",
    topic: "Epidemiología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "lectura_critica", "ensayo_clinico", "hta"],
    statement:
      "Lea el siguiente extracto:\n\n«Ensayo aleatorizado doble ciego en 8 500 pacientes con hipertensión no controlada con monoterapia. Grupo A recibió fármaco X + diurético tiazídico; grupo B recibió placebo + tiazídico. Tras 24 meses, la presión arterial media disminuyó 12/8 mmHg en A vs 3/2 mmHg en B (p<0.001). El evento compuesto (IAM, ACV, muerte cardiovascular) fue 4.2% en A vs 6.1% en B (RR 0.69, IC95% 0.58–0.82). Los efectos adversos graves fueron similares entre grupos.»\n\nSegún el texto, ¿cuál conclusión es MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "El fármaco X añadido al diurético reduce significativamente eventos cardiovasculares mayores comparado con placebo más diurético.",
      },
      {
        id: "B",
        label: "B",
        text: "El fármaco X es inferior al placebo porque la PA no llega a valores normales.",
        distractorProfile: "pa_no_normalizada_falla",
        incorrectFeedback:
          "El desenlace primario evaluó eventos CV, no normalización absoluta de PA; A fue superior con RR 0.69 significativo.",
      },
      {
        id: "C",
        label: "C",
        text: "No hay diferencia clínica porque los efectos adversos son iguales.",
        distractorProfile: "ea_iguales_sin_eficacia",
        incorrectFeedback:
          "Seguridad similar no implica ausencia de eficacia; el desenlace compuesto fue significativamente menor en A.",
      },
      {
        id: "D",
        label: "D",
        text: "El estudio demuestra que el diurético solo es suficiente y X no aporta beneficio.",
        distractorProfile: "ignorar_brazo_activo",
        incorrectFeedback:
          "Ambos brazos recibieron tiazida; la diferencia entre A y B atribuye beneficio adicional a X.",
      },
    ],
    correctOptionId: "A",
    explanation:
      "RR 0.69 con IC que excluye 1 indica reducción significativa de eventos CV con X+tiazida vs placebo+tiazida, con similar perfil de seguridad.\n\nEl RR de 0.69 significa que X reduce el riesgo relativo de eventos en un 31% (1 - 0.69). El IC 95% (0.58-0.82) no cruza el 1, así que el efecto es significativo, y la seguridad fue similar. La reducción absoluta es 6.1% - 4.2% = 1.9%, con un NNT de unos 53 pacientes durante 24 meses.",
    keyPoints: [
      "Interpretar RR e IC del desenlace primario.",
      "Ambos brazos incluyen tiazida: comparación aislada de X.",
      "EA similares no anulan eficacia.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de lectura crítica porque evalúa la interpretación de un ensayo.\n\nLa clave no es la presión \"normal\".\nLa clave es:\nRR 0,69 con IC que no cruza 1 = el fármaco X más diurético reduce los eventos cardiovasculares frente a placebo más diurético.\n\n¿Qué está ocurriendo realmente?\nEl texto presenta:\n- Ensayo aleatorizado.\n- 8.500 pacientes.\n- Eventos 4,2 % vs 6,1 %.\n- RR 0,69 (IC 0,58-0,82).\n- Efectos adversos similares.\n\nEsto corresponde a:\nBeneficio significativo.\n\nRecordemos la lectura:\n• RR menor de 1: protector.\n• IC que no incluye 1: significativo.\n• RAR = 1,9 %; NNT ≈ 53.\n• Comparar con el control correcto.\n\nPor lo tanto:\nX aporta beneficio.\n\n¿Por qué la opción A es la respuesta correcta?\nResume el resultado.\n\n¿Por qué fallan las otras opciones?\n- Opción B: la meta de presión no es el desenlace.\n- Opción C: confunde seguridad con eficacia.\n- Opción D: contradice el texto.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"No llegó a presión normal = no sirve.\"\nPero el examen exige priorizar:\nLos eventos clínicos.\nEl dato decisivo es:\nRR 0,69.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Comparación.\n2. Desenlace.\n3. RR.\n4. IC.\n5. Conclusión.\n\nPerlas de examen\n✅ RR menor de 1.\n✅ IC sin 1.\n✅ NNT.\n✅ Desenlaces duros.\n✅ Leer el texto.\n\nReferencias\n• Guyatt G, et al. Users' Guides to the Medical Literature (JAMA).\n• CONSORT Statement (2010).\n• Gordis L. Epidemiología.",
  },
  {
    id: "ucc-conv-2025-06-21-92",
    university: "UCC",
    examArea: "Comprensión lectora / Caso clínico EPOC",
    topic: "Neumología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "lectura_critica", "epoc", "vni"],
    statement:
      "Lea el caso:\n\n«Hombre de 70 años, EPOC GOLD D, consulta por aumento de disnea y esputo purulento de 2 días. FC 105 lpm, FR 32 rpm, SpO₂ 84% con O₂ 2 L/min. Auscultación con sibilancias difusas. Gases: pH 7.28, PaCO₂ 70 mmHg, PaO₂ 55 mmHg, HCO₃⁻ 32 mEq/L. Rx sin infiltrado nuevo.»\n\nSegún la información del texto, ¿cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Alta con azitromicina oral únicamente.",
        distractorProfile: "alta_epoc_acidosis",
        incorrectFeedback:
          "Acidosis respiratoria (pH 7.28) e hipoxemia requieren hospitalización y VNI, no alta.",
      },
      {
        id: "B",
        label: "B",
        text: "Ventilación no invasiva, broncodilatadores, corticoide sistémico y antibiótico si indicado; oxígeno titulado.",
      },
      {
        id: "C",
        label: "C",
        text: "Aumentar O₂ a mascarilla reservorio al 15 L/min sin VNI.",
        distractorProfile: "o2_alto_sin_vni",
        incorrectFeedback:
          "En EPOC retenedor, oxígeno alto empeora hipercapnia; se necesita VNI y FiO₂ titulada.",
      },
      {
        id: "D",
        label: "D",
        text: "Solo nebulización con salbutamol cada 8 horas ambulatoria.",
        distractorProfile: "solo_saba_ambulatorio",
        incorrectFeedback:
          "Exacerbación grave con acidosis no se maneja ambulatoriamente solo con SABA.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "Exacerbación EPOC con acidosis respiratoria aguda (pH 7.28, PaCO₂ 70): VNI es primera línea junto con broncodilatadores, esteroides y ATB si cambio de esputo; O₂ titulado SpO₂ 88–92%.\n\nLa VNI (BiPAP) es la primera línea con pH 7.25-7.35: disminuye la intubación y la mortalidad. Se acompaña de broncodilatadores de acción corta, prednisona 40 mg por 5 días, antibiótico por el esputo purulento (criterios de Anthonisen) y oxígeno con meta de SpO2 88-92%.",
    keyPoints: [
      "pH <7.35 + PaCO₂ alta → VNI.",
      "Oxígeno titulado en EPOC.",
      "Esteroides y ATB según cuadro.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neumología porque evalúa la exacerbación de EPOC con hipercapnia.\n\nLa clave no es la mascarilla de reservorio.\nLa clave es:\nEPOC exacerbado con pH de 7,28 y PaCO2 de 70 = ventilación no invasiva, broncodilatadores, corticoide, antibiótico si aplica y oxígeno titulado.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 70 años, EPOC grave.\n- Esputo purulento.\n- Taquipnea.\n- Saturación de 84 %.\n- pH de 7,28.\n- PaCO2 de 70.\n\nEsto corresponde a:\nExacerbación con acidosis respiratoria.\n\nRecordemos el manejo:\n• VNI: pH 7,25-7,35.\n• Oxígeno: 88-92 %.\n• Corticoide 5 días.\n• Antibiótico: esputo purulento.\n• Exceso de oxígeno: más hipercapnia.\n\nPor lo tanto:\nSe inicia VNI.\n\n¿Por qué la opción B es la respuesta correcta?\nEs el manejo completo.\n\n¿Por qué fallan las otras opciones?\n- Opción A: insuficiente.\n- Opción C: empeora la hipercapnia.\n- Opción D: insuficiente.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Más oxígeno.\"\nPero el examen exige priorizar:\nLa ventilación.\nEl dato decisivo es:\npH de 7,28.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Gases.\n2. VNI.\n3. Broncodilatadores.\n4. Corticoide.\n5. Antibiótico.\n\nPerlas de examen\n✅ VNI.\n✅ 88-92 %.\n✅ pH bajo.\n✅ Esputo purulento.\n✅ Corticoide.\n\nReferencias\n• GOLD Report (2024).\n• ERS/ATS Guidelines: Noninvasive ventilation for acute respiratory failure (2017).\n• Murray y Nadel. Tratado de medicina respiratoria.",
  },
  {
    id: "ucc-conv-2025-06-21-93",
    university: "UCC",
    examArea: "Comprensión lectora / Fisiopatología IRC",
    topic: "Nefrología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "lectura_critica", "irc", "anemia"],
    statement:
      "Lea el párrafo:\n\n«En la enfermedad renal crónica avanzada, la disminución de la masa renal reduce la producción de eritropoyetina por células peritubulares. Además, la acumulación de toxinas urémicas acorta la supervivencia eritrocitaria y favorece resistencia a la eritropoyetina. El hierro funcional puede estar limitado por inflamación crónica mediada por citocinas, a pesar de reservas aparentemente normales.»\n\nSegún el texto, ¿cuál es el mecanismo PRINCIPAL de anemia en ERC?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Anemia hemolítica autoinmune primaria no relacionada con la función renal.",
        distractorProfile: "hemolisis_autoimmune_erc",
        incorrectFeedback:
          "El párrafo describe acortamiento eritrocitario por uremia, no anemia autoinmune primaria.",
      },
      {
        id: "B",
        label: "B",
        text: "Pérdida exclusiva de hierro por hematuria macroscópica como única causa.",
        distractorProfile: "solo_hematuria",
        incorrectFeedback:
          "El texto enfatiza déficit de eritropoyetina y factores uremicos/inflamatorios, no hematuria como mecanismo principal.",
      },
      {
        id: "C",
        label: "C",
        text: "Déficit de producción de eritropoyetina por daño renal, con contribución de uremia, inflamación y disfunción del hierro.",
      },
      {
        id: "D",
        label: "D",
        text: "Sobrerregeneración medular por exceso de eritropoyetina endógena.",
        distractorProfile: "exceso_epo",
        incorrectFeedback:
          "El texto indica disminución de eritropoyetina, no exceso.",
      },
    ],
    correctOptionId: "C",
    explanation:
      "La **anemia de la enfermedad renal crónica** es normocítica y normocrómica, y tiene varios mecanismos. Según el texto:\n1. **Mecanismo principal**: el riñón dañado produce **poca eritropoyetina** (se fabrica en las células peritubulares), y sin ella la médula produce menos glóbulos rojos.\n2. La **uremia** acorta la vida de los glóbulos rojos y genera **resistencia** a la eritropoyetina.\n3. La **inflamación crónica** aumenta la hepcidina, que bloquea la absorción y la liberación del hierro: el hierro está \"atrapado\" aunque los depósitos parezcan normales (déficit funcional de hierro).\n\nPor eso el tratamiento combina **reponer el hierro** (según ferritina y saturación de transferrina) y **agentes estimulantes de la eritropoyesis**, con meta de hemoglobina de 10–11,5 g/dL.\n\n**TRAMPA DEL EXAMEN:** Pensar en una sola causa (pérdidas por hematuria o hemólisis autoinmune). El texto describe un déficit de producción, al que se suman la uremia y la inflamación.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el riñón enfermo deja de fabricar eritropoyetina: esa es la causa principal de la anemia. Antes de darla, revise el hierro, porque sin hierro la eritropoyetina no funciona.",
    keyPoints: [
      "ERC → ↓ eritropoyetina renal.",
      "Uremia acorta vida eritrocitaria.",
      "Inflamación → hierro funcional limitado.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de nefrología porque evalúa la anemia de la ERC.\n\nLa clave no es la hemólisis.\nLa clave es:\nAnemia en ERC = déficit de eritropoyetina, con contribución de uremia, inflamación y alteración del hierro.\n\n¿Qué está ocurriendo realmente?\nEl texto describe:\n- Menor masa renal.\n- Menos eritropoyetina.\n- Toxinas urémicas.\n- Inflamación y hierro funcional limitado.\n\nEsto corresponde a:\nMecanismo de la anemia renal.\n\nRecordemos la enfermedad:\n• Normocítica normocrómica.\n• Corregir hierro primero.\n• Agentes estimulantes de eritropoyesis.\n• Meta de Hb: 10-11,5.\n• Hepcidina: bloquea el hierro.\n\nPor lo tanto:\nEl mecanismo principal es el déficit de eritropoyetina.\n\n¿Por qué la opción C es la respuesta correcta?\nResume el texto.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no hay hemólisis autoinmune.\n- Opción B: no es la causa.\n- Opción D: es lo contrario.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Anemia = falta de hierro.\"\nPero el examen exige priorizar:\nLa eritropoyetina.\nEl dato decisivo es:\nMenor producción renal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Hemograma.\n2. Hierro.\n3. Reponer hierro.\n4. Eritropoyetina.\n5. Meta.\n\nPerlas de examen\n✅ Eritropoyetina.\n✅ Normocítica.\n✅ Hierro primero.\n✅ Hepcidina.\n✅ Hb 10-11,5.\n\nReferencias\n• KDIGO Clinical Practice Guideline for Anemia in CKD (2012).\n• Brenner y Rector. El riñón.\n• Harrison. Principios de medicina interna.",
  },
  {
    id: "ucc-conv-2025-06-21-94",
    university: "UCC",
    examArea: "Comprensión lectora / Nota de urgencias",
    topic: "Cardiología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "lectura_critica", "dolor_toracico", "sca"],
    statement:
      "Lea la nota de urgencias:\n\n«Varón 58 años, dolor torácico opresivo de 1 hora, sudoración y náuseas. PA 90/60 mmHg, FC 110 lpm. ECG: supradesnivel ST de 3 mm en V1–V4. Troponina I pendiente. Antecedente de DM2.»\n\nSegún el texto, ¿cuál es la prioridad MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Esperar troponina para iniciar reperfusión aunque tarde 6 horas.",
        distractorProfile: "esperar_troponina_stemi",
        incorrectFeedback:
          "En IAM con supra ST, la reperfusión se activa clínica y electrocardiográficamente sin esperar troponina.",
      },
      {
        id: "B",
        label: "B",
        text: "Solicitar ecocardiograma ambulatorio en 48 horas antes de cualquier tratamiento.",
        distractorProfile: "eco_antes_reperfusion_stemi",
        incorrectFeedback:
          "Supra ST anterior con inestabilidad hemodinámica es STEMI; reperfusión no debe retrasarse por ecocardiograma.",
      },
      {
        id: "C",
        label: "C",
        text: "Alta con omeprazol por sospecha de reflujo gastroesofágico.",
        distractorProfile: "rge_stemi",
        incorrectFeedback:
          "ECG con supra ST y cuadro compatible descarta alta por RGE.",
      },
      {
        id: "D",
        label: "D",
        text: "Activar vía de IAMCEST con reperfusión urgente (trombolisis o cateterismo según disponibilidad), AAS, P2Y12 y anticoagulación según protocolo.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cardiología porque evalúa el infarto con elevación del ST.\n\nLa clave no es esperar la troponina.\nLa clave es:\nDolor torácico + ST elevado en V1-V4 = IAMCEST: reperfusión urgente (angioplastia o trombólisis), aspirina, P2Y12 y anticoagulación.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 58 años, diabético.\n- Dolor de 1 hora.\n- Sudoración.\n- Presión de 90/60.\n- ST elevado 3 mm en V1-V4.\n\nEsto corresponde a:\nInfarto anterior con elevación del ST.\n\nRecordemos el manejo:\n• El diagnóstico es el ECG.\n• No esperar troponina.\n• Angioplastia en menos de 120 minutos o fibrinólisis.\n• Aspirina + P2Y12.\n• Anticoagulación.\n\nPor lo tanto:\nSe reperfunde.\n\n¿Por qué la opción D es la respuesta correcta?\nEs la prioridad.\n\n¿Por qué fallan las otras opciones?\n- Opción A: retrasa.\n- Opción B: retrasa.\n- Opción C: peligroso.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sin troponina no hay infarto.\"\nPero el examen exige priorizar:\nEl ECG.\nEl dato decisivo es:\nST elevado.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. ECG.\n2. Aspirina.\n3. P2Y12.\n4. Reperfusión.\n5. Anticoagulación.\n\nPerlas de examen\n✅ ECG en 10 minutos.\n✅ Sin esperar troponina.\n✅ 120 minutos.\n✅ Doble antiagregación.\n✅ Anterior.\n\nReferencias\n• ESC Guidelines for the management of acute coronary syndromes (2023).\n• ACC/AHA Guideline for the Management of STEMI (2013).\n• Braunwald. Tratado de cardiología.",
    correctOptionId: "D",
    explanation:
      "Dolor torácico opresivo de 1 hora con **elevación del ST de 3 mm en V1–V4**: es un **infarto agudo de miocardio con elevación del ST (IAMCEST) de cara anterior**, probablemente por oclusión de la arteria descendente anterior. Además tiene **hipotensión y taquicardia**, lo que sugiere un infarto extenso con riesgo de choque cardiogénico.\n\nEl diagnóstico es **clínico y electrocardiográfico**: no se espera la troponina. Conducta:\n- **Reperfusión urgente**: angioplastia primaria si se puede hacer en menos de 120 minutos desde el primer contacto; si no, **fibrinólisis** en los primeros 30 minutos.\n- **Aspirina** (dosis de carga), **inhibidor P2Y12** (clopidogrel, ticagrelor o prasugrel) y **anticoagulación** (heparina).\n- Con hipotensión, evitar nitratos y morfina, y vigilar signos de choque. En choque cardiogénico se prefiere la angioplastia.\n\n**TRAMPA DEL EXAMEN:** Esperar la troponina o un ecocardiograma antes de reperfundir. En el IAMCEST, cada minuto sin reperfusión es músculo cardíaco perdido.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., dolor típico con ST elevado es infarto, y el tiempo es miocardio. Active la reperfusión con el electrocardiograma en la mano; la troponina llega después.",
    keyPoints: [
      "Supra ST = reperfusión urgente.",
      "No esperar troponina en STEMI claro.",
      "Inestabilidad hemodinámica aumenta urgencia.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-95",
    university: "UCC",
    examArea: "Comprensión lectora / Guía ATB neumonía",
    topic: "Infectología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "lectura_critica", "neumonia", "atb"],
    statement:
      "Lea el extracto de guía:\n\n«Neumonía adquirida en comunidad moderada en adulto ambulatorio sin comorbilidades graves: primera línea amoxicilina alta dosis o doxiciclina. Si comorbilidades (DM, EPOC, IRC) o uso reciente de antibióticos, considerar amoxicilina-ácido clavulánico o respiratoria fluoroquinolona. Hospitalización si CURB-65 ≥3, hipoxemia o inestabilidad hemodinámica.»\n\nAdulto de 45 años con NAC moderada, EPOC y diabetes, estable, SpO₂ 94% ambiente. ¿Cuál es la opción MÁS apropiada según el texto?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Amoxicilina-ácido clavulánico o fluoroquinolona respiratoria ambulatoria según resistencia local.",
      },
      {
        id: "B",
        label: "B",
        text: "Amoxicilina simple en dosis estándar como única opción.",
        distractorProfile: "amox_simple_comorbilidad",
        incorrectFeedback:
          "El texto indica escalar ATB ante comorbilidades (DM, EPOC); amoxicilina simple no es primera línea en ese grupo.",
      },
      {
        id: "C",
        label: "C",
        text: "Hospitalización obligatoria en todo diabético sin evaluar gravedad.",
        distractorProfile: "hospitalizar_todo_dm",
        incorrectFeedback:
          "Hospitalización según CURB-65, hipoxemia o inestabilidad; este paciente está estable con SpO₂ 94%.",
      },
      {
        id: "D",
        label: "D",
        text: "Azitromicina en monoterapia como única recomendación para todos.",
        distractorProfile: "macrolido_monoterapia_todos",
        incorrectFeedback:
          "Macrólido solo no es primera línea universal; comorbilidades requieren beta-lactámico ampliado o fluoroquinolona.",
      },
    ],
    correctOptionId: "A",
    explanation:
      "NAC moderada ambulatoria con comorbilidades (EPOC, DM): amoxicilina-clavulánico o fluoroquinolona respiratoria según guía citada; no amoxicilina simple sola.\n\nEl paciente tiene EPOC y diabetes, está estable y con SpO2 de 94%, así que no cumple criterios de hospitalización y pertenece al grupo con comorbilidades. Según el texto, le corresponde amoxicilina-clavulánico o una fluoroquinolona respiratoria según la resistencia local.",
    keyPoints: [
      "Comorbilidades → escalar ATB ambulatorio.",
      "Hospitalización por gravedad, no solo DM.",
      "Seguir criterios CURB-65 e hipoxemia.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de lectura crítica porque evalúa la aplicación de una guía.\n\nLa clave no es la amoxicilina simple.\nLa clave es:\nSegún el texto, NAC con comorbilidades (EPOC, diabetes) y estable = amoxicilina-clavulánico o fluoroquinolona respiratoria ambulatoria.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 45 años.\n- NAC moderada.\n- EPOC y diabetes.\n- Estable.\n- Saturación de 94 %.\n\nEsto corresponde a:\nNAC ambulatoria con comorbilidades.\n\nRecordemos la guía del texto:\n• Sin comorbilidades: amoxicilina o doxiciclina.\n• Con comorbilidades: amoxicilina-clavulánico o quinolona respiratoria.\n• Hospitalizar: CURB-65 de 3 o más, hipoxemia o inestabilidad.\n\nPor lo tanto:\nSe aplica el segundo escenario.\n\n¿Por qué la opción A es la respuesta correcta?\nAplica el texto.\n\n¿Por qué fallan las otras opciones?\n- Opción B: es para sin comorbilidades.\n- Opción C: el texto no lo indica.\n- Opción D: no está en el texto.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Diabético = hospitalizar.\"\nPero el examen exige priorizar:\nEl texto.\nEl dato decisivo es:\nComorbilidades y estable.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Leer.\n2. Clasificar.\n3. Comorbilidades.\n4. Gravedad.\n5. Elegir.\n\nPerlas de examen\n✅ Leer el texto.\n✅ Comorbilidades.\n✅ CURB-65.\n✅ Amoxicilina-clavulánico.\n✅ Ambulatorio.\n\nReferencias\n• ATS/IDSA Guideline: Community-acquired Pneumonia in Adults (2019).\n• Lim WS, et al. CURB-65. Thorax (2003).\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
  },
  {
    id: "ucc-conv-2025-06-21-96",
    university: "UCC",
    examArea: "Comprensión lectora / Cohorte cardiovascular",
    topic: "Epidemiología",
    difficulty: "easy",
    tags: ["ucc", "convocatoria", "2025_06_21", "lectura_critica", "cohorte", "riesgo_relativo"],
    statement:
      "Lea el abstract:\n\n«Cohorte de 12 000 adultos seguidos 10 años. Fumadores activos tuvieron riesgo de mortalidad por enfermedad cardiovascular de 8% vs 3% en no fumadores. RR ajustado 2.1 (IC95% 1.6–2.8) tras ajustar edad, sexo e HTA.»\n\n¿Cuál interpretación es CORRECTA según el texto?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Fumar reduce mortalidad cardiovascular porque 8% es menor que 50%.",
        distractorProfile: "interpretacion_absurda_porcentaje",
        incorrectFeedback:
          "8% > 3%; RR 2.1 confirma mayor riesgo en fumadores, no reducción.",
      },
      {
        id: "B",
        label: "B",
        text: "Fumar se asocia con mayor mortalidad cardiovascular; el riesgo en fumadores es aproximadamente el doble del de no fumadores tras ajuste.",
      },
      {
        id: "C",
        label: "C",
        text: "No hay asociación porque el IC es amplio.",
        distractorProfile: "ic_amplio_sin_asociacion",
        incorrectFeedback:
          "IC 1.6–2.8 excluye 1 → asociación significativa.",
      },
      {
        id: "D",
        label: "D",
        text: "El RR demuestra que el 8% de fumadores morirá necesariamente a los 10 años.",
        distractorProfile: "rr_riesgo_individual_obligatorio",
        incorrectFeedback:
          "RR es medida poblacional de asociación, no predicción individual obligatoria.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "El abstract describe una **cohorte** (se sigue a fumadores y no fumadores en el tiempo), así que la medida de asociación es el **riesgo relativo (RR)**:\n- **Riesgo crudo**: 8 % en fumadores frente a 3 % en no fumadores. RR crudo = 8 / 3 ≈ **2,7**.\n- **RR ajustado** por edad, sexo e hipertensión = **2,1**: después de controlar esos posibles confusores, los fumadores tienen **el doble del riesgo** de morir por enfermedad cardiovascular.\n- **IC 95 % de 1,6 a 2,8**: no incluye el 1, así que la asociación es **estadísticamente significativa**.\n\nQue el RR baje de 2,7 a 2,1 al ajustar indica que parte de la asociación cruda se explicaba por las otras variables. El RR describe el riesgo en grupos: no predice qué persona en particular va a morir.\n\n**TRAMPA DEL EXAMEN:** Confundir el riesgo absoluto (8 %) con una predicción individual, o pensar que un intervalo \"amplio\" quita la significancia. Lo que importa es si el intervalo incluye el 1.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en una cohorte el RR dice cuántas veces más riesgo tiene el expuesto. Un RR ajustado de 2,1 con intervalo que no toca el 1 significa que fumar duplica el riesgo de morir del corazón.",
    keyPoints: [
      "RR >1 → mayor riesgo en expuestos.",
      "IC sin 1 → significancia.",
      "RR es medida poblacional, no destino individual.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de lectura crítica porque evalúa el riesgo relativo.\n\nLa clave no es el IC amplio.\nLa clave es:\nRR ajustado de 2,1 con IC 1,6-2,8 = los fumadores tienen cerca del doble de riesgo de muerte cardiovascular.\n\n¿Qué está ocurriendo realmente?\nEl texto presenta:\n- Cohorte de 12.000.\n- 10 años.\n- Fumadores 8 % vs 3 %.\n- RR ajustado 2,1 (IC 1,6-2,8).\n\nEsto corresponde a:\nAsociación significativa.\n\nRecordemos la lectura:\n• RR mayor de 1: más riesgo.\n• IC sin 1: significativo.\n• Ajuste: controla confusores medidos.\n• RR no predice el destino individual.\n\nPor lo tanto:\nFumar duplica el riesgo.\n\n¿Por qué la opción B es la respuesta correcta?\nInterpreta bien.\n\n¿Por qué fallan las otras opciones?\n- Opción A: absurdo.\n- Opción C: el IC no incluye 1.\n- Opción D: el riesgo no es certeza.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"RR = destino individual.\"\nPero el examen exige priorizar:\nEl riesgo poblacional.\nEl dato decisivo es:\nRR 2,1.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Diseño.\n2. RR.\n3. IC.\n4. Ajuste.\n5. Conclusión.\n\nPerlas de examen\n✅ RR mayor de 1.\n✅ IC sin 1.\n✅ Ajustado.\n✅ Cohorte.\n✅ Riesgo no es certeza.\n\nReferencias\n• Gordis L. Epidemiología.\n• Rothman KJ, Greenland S, Lash TL. Modern Epidemiology.\n• Guyatt G, et al. Users' Guides to the Medical Literature (JAMA).",
  },
  {
    id: "ucc-conv-2025-06-21-97",
    university: "UCC",
    examArea: "Comprensión lectora / Caso pediátrico diarrea",
    topic: "Pediatría",
    difficulty: "easy",
    tags: ["ucc", "convocatoria", "2025_06_21", "lectura_critica", "pediatria", "deshidratacion"],
    statement:
      "Lea el caso:\n\n«Lactante de 14 meses, 10 kg, diarrea acuosa de 2 días, vómitos ocasionales. Alerta, llora con lágrimas, bebe líquidos con normalidad. Mucosas húmedas, pliegue cutáneo normal (<2 seg). Peso similar al basal.»\n\nSegún OMS/AIEPI, ¿cuál plan de hidratación es MÁS apropiado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Plan B: 75 mL/kg de SRO en 4 horas bajo supervisión.",
        distractorProfile: "plan_b_sin_signos",
        incorrectFeedback:
          "Plan B es para algún grado de deshidratación; este lactante tiene signos de no deshidratación (Plan A).",
      },
      {
        id: "B",
        label: "B",
        text: "Plan C: lactato de Ringer 20 mL/kg en bolo IV.",
        distractorProfile: "plan_c_sin_deshidratacion",
        incorrectFeedback:
          "No hay signos de deshidratación grave; Plan C es para shock o deshidratación severa.",
      },
      {
        id: "C",
        label: "C",
        text: "Plan A: aumentar líquidos en casa y continuar alimentación; sales de rehidratación oral tras cada deposición líquida.",
      },
      {
        id: "D",
        label: "D",
        text: "Ayuno total de 48 horas solo con agua azucarada.",
        distractorProfile: "ayuno_diarrea_pediatrica",
        incorrectFeedback:
          "OMS recomienda continuar alimentación y usar SRO, no ayuno prolongado.",
      },
    ],
    correctOptionId: "C",
    explanation:
      "Un lactante con diarrea y mucosas húmedas, pliegue normal (<2 segundos), llora con lágrimas y sin pérdida de peso no presenta evidencia de deshidratación. Según la estrategia AIEPI/OMS, esto es indicación estricta de Plan A: manejo ambulatorio previniendo la deshidratación mediante el aumento de líquidos (SRO después de cada deposición líquida) y la continuación ininterrumpida de la alimentación habitual.\n\n¿Por qué se descartan las otras opciones?\n• Opción B (Plan C): Está reservado exclusivamente para pacientes con deshidratación grave o shock hipovolémico (letargia, ausencia de pulsos, pliegue >2 seg).\n• Opción A (Plan B): Se indica en niños que presentan *algún grado de deshidratación* (inquieto/irritable, ojos hundidos, sediento, pliegue lento pero <2 seg). Este niño no tiene ninguno.\n• Opción D (Ayuno prolongado): Práctica proscrita. Retrasar la alimentación perpetúa el daño de las microvellosidades intestinales y favorece la desnutrición.",
    keyPoints: [
      "Sin deshidratación → Plan A.",
      "Plan B: algún grado de deshidratación.",
      "Continuar alimentación en diarrea aguda.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa el plan de hidratación.\n\nLa clave no es el plan B.\nLa clave es:\nNiño con diarrea, alerta, con lágrimas, mucosas húmedas y pliegue normal = sin deshidratación: plan A en casa.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 14 meses, 10 kg.\n- Diarrea de 2 días.\n- Alerta.\n- Llora con lágrimas.\n- Mucosas húmedas.\n- Pliegue normal.\n- Peso igual al basal.\n\nEsto corresponde a:\nDiarrea sin deshidratación.\n\nRecordemos los planes:\n• A: más líquidos, SRO tras cada deposición, seguir alimentando, zinc.\n• B: SRO 50-100 mL/kg en 4 horas.\n• C: líquidos IV.\n• Signos de alarma.\n\nPor lo tanto:\nPlan A.\n\n¿Por qué la opción C es la respuesta correcta?\nClasifica bien.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no hay deshidratación.\n- Opción B: no hay choque.\n- Opción D: perjudicial.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Diarrea = SRO supervisada.\"\nPero el examen exige priorizar:\nLos signos.\nEl dato decisivo es:\nTodos los signos normales.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Evaluar.\n2. Clasificar.\n3. Plan A.\n4. Zinc.\n5. Alarmas.\n\nPerlas de examen\n✅ Plan A.\n✅ Seguir alimentando.\n✅ Zinc.\n✅ Sin ayuno.\n✅ Alarmas.\n\nReferencias\n• OMS/UNICEF: Tratamiento de la diarrea, manual clínico (2005).\n• AIEPI. Ministerio de Salud de Colombia.\n• Nelson. Tratado de pediatría.",
  },
  {
    id: "ucc-conv-2025-06-21-98",
    university: "UCC",
    examArea: "Comprensión lectora / Farmacocinética anticoagulantes",
    topic: "Medicina Interna",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "lectura_critica", "anticoagulantes", "irc"],
    statement:
      "Lea el párrafo:\n\n«La warfarina es metabolizada por vías hepáticas y su dosis se ajusta por INR; no se elimina renalmente de forma significativa. La dabigatrán es profármaco eliminado predominantemente por riñón (80%). En filtración glomerular <30 mL/min, acumula dabigatrán con mayor riesgo hemorrágico. Los inhibidores del factor Xa directos (rivaroxabán, apixabán) tienen eliminación renal variable (25–35%) y requieren ajuste según función renal y fármaco específico.»\n\nPaciente de 78 años con FA, creatinina 2.8 mg/dL (TFG estimada 22 mL/min). ¿Cuál opción es MÁS apropiada según el texto?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Rivaroxabán siempre en dosis plena sin ajuste renal.",
        distractorProfile: "doac_sin_ajuste_renal",
        incorrectFeedback:
          "El texto indica ajuste de DOAC según función renal y fármaco.",
      },
      {
        id: "B",
        label: "B",
        text: "Dabigatrán en dosis estándar sin ajuste porque todos los anticoagulantes orales se eliminan igual.",
        distractorProfile: "dabigatran_estandar_irc",
        incorrectFeedback:
          "El texto indica eliminación renal predominante de dabigatrán y riesgo en TFG <30.",
      },
      {
        id: "C",
        label: "C",
        text: "Suspender todo anticoagulante permanentemente en todo adulto mayor.",
        distractorProfile: "no_anticoagular_fa",
        incorrectFeedback:
          "IRC no contraindica anticoagulación en FA automáticamente; requiere selección y ajuste.",
      },
      {
        id: "D",
        label: "D",
        text: "Warfarina con control de INR puede ser opción; dabigatrán está contraindicada o requiere evitarse en TFG <30; DOAC FXa requieren ajuste o cautela según fármaco y TFG.",
      },
    ],
    correctOptionId: "D",
    explanation:
      "TFG 22: evitar dabigatrán o usar con extrema cautela; warfarina viable con INR; apixabán/rivaroxabán según ajuste por TFG según guías y texto.\n\nSegún el texto, en este paciente se evita el dabigatrán, la warfarina con control del INR sigue siendo una opción (no depende del riñón) y los anti-Xa pueden usarse con ajuste de dosis y cautela. La fibrilación auricular en un adulto mayor no es motivo para suspender la anticoagulación si el beneficio supera el riesgo.",
    keyPoints: [
      "Dabigatrán: eliminación renal ~80%.",
      "TFG <30: cautela/contraindicación dabigatrán.",
      "Warfarina no depende de riñón; DOAC requieren ajuste.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de lectura crítica porque evalúa la anticoagulación en falla renal.\n\nLa clave no es el dabigatrán.\nLa clave es:\nSegún el texto, con TFG de 22: warfarina con INR es opción; dabigatrán se evita (80 % renal); inhibidores del Xa requieren ajuste o cautela.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 78 años.\n- Fibrilación auricular.\n- TFG de 22.\n\nEsto corresponde a:\nElección de anticoagulante en ERC.\n\nRecordemos el texto:\n• Warfarina: hepática, INR.\n• Dabigatrán: 80 % renal, se acumula.\n• Rivaroxabán y apixabán: renal parcial, ajustar.\n\nPor lo tanto:\nSe evita el dabigatrán.\n\n¿Por qué la opción D es la respuesta correcta?\nAplica el texto.\n\n¿Por qué fallan las otras opciones?\n- Opción A: requiere ajuste.\n- Opción B: se acumula.\n- Opción C: sin fundamento.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Todos los anticoagulantes son iguales.\"\nPero el examen exige priorizar:\nLa eliminación renal.\nEl dato decisivo es:\nTFG de 22.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. TFG.\n2. Fármaco.\n3. Eliminación.\n4. Ajustar.\n5. Vigilar.\n\nPerlas de examen\n✅ Dabigatrán: renal.\n✅ Warfarina: INR.\n✅ Ajustar Xa.\n✅ TFG.\n✅ Sangrado.\n\nReferencias\n• EHRA Practical Guide on the use of NOACs in AF (2021).\n• ESC Guidelines for the management of atrial fibrillation (2024).\n• Goodman y Gilman. Bases farmacológicas de la terapéutica.",
  },
  {
    id: "ucc-conv-2025-06-21-99",
    university: "UCC",
    examArea: "Comprensión lectora / Ginecología sangrado",
    topic: "Ginecología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "lectura_critica", "ginecologia", "sangrado_anormal"],
    statement:
      "Lea la nota:\n\n«Mujer 44 años, ciclos regulares previos, sangrado uterino abundante intermenstrual de 3 meses. Hb 9.2 g/dL. Ecografía transvaginal: endometrio heterogéneo 14 mm, miometrio sin miomas grandes, ovarios simples. No uso de anticoagulantes.»\n\n¿Cuál es el siguiente paso MÁS apropiado según el cuadro descrito?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Estabilización si necesaria, hierro oral/IV, muestra endometrial o histeroscopia con biopsia para descartar patología endometrial y definir manejo.",
      },
      {
        id: "B",
        label: "B",
        text: "Observación 12 meses sin estudio porque la ecografía no muestra miomas.",
        distractorProfile: "observacion_sua_anemia",
        incorrectFeedback:
          "Sangrado intermenstrual con anemia y endometrio grueso requiere evaluación endometrial, no observación.",
      },
      {
        id: "C",
        label: "C",
        text: "Histerectomía de urgencia sin biopsia previa.",
        distractorProfile: "histerectomia_sin_biopsia_sua",
        incorrectFeedback:
          "Primero evaluar endometrio (biopsia/histeroscopia) antes de cirugía definitiva en sangrado anormal.",
      },
      {
        id: "D",
        label: "D",
        text: "Solo anticoncepción combinada sin evaluar endometrio en mujer >40 años con sangrado intermenstrual.",
        distractorProfile: "aco_sin_descartar_endometrio",
        incorrectFeedback:
          "En >40 años con sangrado intermenstrual debe descartarse hiperplasia/cáncer endometrial antes de manejo empírico.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ginecología porque evalúa el sangrado uterino anormal.\n\nLa clave no es observar.\nLa clave es:\nMujer de más de 40 años con sangrado anormal y endometrio engrosado = biopsia de endometrio o histeroscopia, más hierro.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 44 años.\n- Sangrado intermenstrual abundante.\n- 3 meses.\n- Hb de 9,2.\n- Endometrio heterogéneo de 14 mm.\n\nEsto corresponde a:\nSangrado uterino anormal con riesgo endometrial.\n\nRecordemos el abordaje:\n• PALM-COEIN.\n• Mayor de 45 años o factores de riesgo: biopsia.\n• Endometrio engrosado: estudiar.\n• Corregir anemia.\n\nPor lo tanto:\nSe toma biopsia.\n\n¿Por qué la opción A es la respuesta correcta?\nEstudia el endometrio.\n\n¿Por qué fallan las otras opciones?\n- Opción B: retrasa.\n- Opción C: sin diagnóstico.\n- Opción D: sin estudio.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sin miomas = benigno.\"\nPero el examen exige priorizar:\nEl endometrio.\nEl dato decisivo es:\nEndometrio de 14 mm.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Estabilizar.\n2. Hierro.\n3. Biopsia.\n4. Histeroscopia.\n5. Tratar.\n\nPerlas de examen\n✅ PALM-COEIN.\n✅ Biopsia.\n✅ Endometrio.\n✅ Hierro.\n✅ Mayor de 40.\n\nReferencias\n• ACOG Practice Bulletin No. 128: Abnormal Uterine Bleeding (2012).\n• FIGO PALM-COEIN classification (2018).\n• Berek y Novak. Ginecología.",
    correctOptionId: "A",
    explanation:
      "Mujer de 44 años con **sangrado uterino anormal** (intermenstrual, abundante, de 3 meses), anemia (Hb 9,2) y **endometrio engrosado y heterogéneo** de 14 mm. A partir de los 40-45 años, o antes si hay factores de riesgo (obesidad, anovulación crónica, sangrado persistente), el sangrado uterino anormal obliga a **descartar hiperplasia o cáncer de endometrio**.\n\nEl paso correcto es:\n1. **Estabilizar** si hay compromiso hemodinámico y corregir la anemia con **hierro** (oral o intravenoso según gravedad).\n2. **Tomar muestra del endometrio**: biopsia endometrial en consultorio o, idealmente con un endometrio heterogéneo, **histeroscopia con biopsia dirigida**, que permite ver pólipos u otras lesiones focales.\n3. Definir el tratamiento según la histología.\n\n**TRAMPA DEL EXAMEN:** Iniciar anticonceptivos o progestágenos empíricos sin estudiar el endometrio en una mujer de más de 40 años, o ir directo a histerectomía. El tratamiento hormonal puede enmascarar un cáncer, y la cirugía se decide con el resultado de la biopsia.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., mujer de más de 40 que sangra fuera de su ciclo: antes de tratar, mire el endometrio. Una biopsia de consultorio puede cambiarle por completo el plan.",
    keyPoints: [
      "SUA >40 años → evaluación endometrial.",
      "Endometrio >4 mm postmenopáusico o patrón anormal premenopáusico → biopsia.",
      "Corregir anemia mientras se investiga.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-100",
    university: "UCC",
    examArea: "Comprensión lectora / Bioética consentimiento",
    topic: "Medicina Interna",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "lectura_critica", "bioetica", "consentimiento"],
    statement:
      "Lea el párrafo:\n\n«El consentimiento informado exige que el paciente comprenda diagnóstico, alternativas, riesgos y beneficios del procedimiento propuesto. Si un adulto con capacidad decisional rechaza una transfusión por creencias personales, el equipo debe respetar la autonomía, documentar el proceso y ofrecer tratamientos alternativos cuando existan. En emergencia con paciente inconsciente sin documento de voluntad anticipada, se aplican medidas para salvar la vida conforme al principio de beneficencia, salvo directriz válida conocida.»\n\nPaciente consciente, orientado, con anemia sintomática post-hemorragia, rechaza transfusión por creencias religiosas pero acepta hierro IV y eritropoyetina. ¿Cuál conducta es MÁS apropiada según el texto?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Transfundir de todas formas porque beneficencia supera autonomía en todo contexto.",
        distractorProfile: "transfundir_contra_voluntad",
        incorrectFeedback:
          "El texto indica respetar autonomía del paciente con capacidad que rechaza transfusión.",
      },
      {
        id: "B",
        label: "B",
        text: "Respetar la decisión informada, documentar consentimiento/rechazo, optimizar alternativas (hierro, eritropoyetina) y vigilar estrechamente.",
      },
      {
        id: "C",
        label: "C",
        text: "Dar de alta sin tratamiento alguno por rechazar transfusión.",
        distractorProfile: "alta_sin_alternativas",
        incorrectFeedback:
          "Debe ofrecerse alternativas viables (hierro, EPO) y vigilancia, no abandono.",
      },
      {
        id: "D",
        label: "D",
        text: "Solicitar autorización judicial rutinaria para toda transfusión rechazada en adulto consciente.",
        distractorProfile: "judicial_rutinaria_autonomia",
        incorrectFeedback:
          "Adulto con capacidad puede rechazar legalmente; documentación y alternativas son suficientes según el texto.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ética médica porque evalúa el rechazo de transfusión.\n\nLa clave no es transfundir de todas formas.\nLa clave es:\nAdulto capaz que rechaza transfusión = respetar la autonomía, documentar, ofrecer alternativas y vigilar.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Consciente y orientado.\n- Anemia sintomática.\n- Rechaza transfusión por religión.\n- Acepta hierro IV y eritropoyetina.\n\nEsto corresponde a:\nRechazo informado.\n\nRecordemos el principio:\n• Autonomía del adulto capaz.\n• Consentimiento y rechazo informados.\n• Documentar.\n• Alternativas.\n• Inconsciente sin directriz: beneficencia.\n\nPor lo tanto:\nSe respeta y se optimizan alternativas.\n\n¿Por qué la opción B es la respuesta correcta?\nAplica el texto.\n\n¿Por qué fallan las otras opciones?\n- Opción A: viola autonomía.\n- Opción C: abandono.\n- Opción D: no es necesario.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Salvar la vida es primero siempre.\"\nPero el examen exige priorizar:\nLa autonomía.\nEl dato decisivo es:\nPaciente capaz.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Capacidad.\n2. Informar.\n3. Documentar.\n4. Alternativas.\n5. Vigilar.\n\nPerlas de examen\n✅ Autonomía.\n✅ Capacidad.\n✅ Documentar.\n✅ Alternativas.\n✅ Inconsciente: beneficencia.\n\nReferencias\n• Ley 23 de 1981 (Código de Ética Médica), Colombia.\n• Corte Constitucional de Colombia: jurisprudencia sobre autonomía y rechazo de tratamientos.\n• Beauchamp TL, Childress JF. Principios de ética biomédica.",
    correctOptionId: "B",
    explanation:
      "El paciente está **consciente, orientado y con capacidad de decidir**, y rechaza la transfusión por sus creencias. El principio de **autonomía** protege su derecho a rechazar un tratamiento, incluso si eso aumenta su riesgo, siempre que la decisión sea **informada**.\n\nConducta:\n1. **Confirmar la capacidad** de decisión y que entiende las consecuencias del rechazo.\n2. **Informar** de forma clara los riesgos y las alternativas.\n3. **Documentar** en la historia clínica el proceso y el **disentimiento informado**.\n4. **Optimizar las alternativas** que acepta: hierro IV, eritropoyetina, reducir las extracciones de sangre, controlar el sangrado.\n5. **Vigilar** de cerca y respetar la decisión aunque el cuadro empeore.\n\nDistinto es el **paciente inconsciente sin directriz conocida** en una urgencia vital: ahí se aplica la beneficencia y se transfunde para salvar la vida. No se requiere orden judicial para respetar el rechazo de un adulto capaz.\n\n**TRAMPA DEL EXAMEN:** Pensar que la beneficencia está siempre por encima de la autonomía. En un adulto capaz y bien informado, su decisión prevalece.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el adulto capaz puede decir que no, aunque usted no esté de acuerdo. Su trabajo es informar, documentar, ofrecer todas las alternativas que acepte y no abandonarlo.",
    keyPoints: [
      "Autonomía del paciente con capacidad decisional.",
      "Documentar rechazo informado.",
      "Ofrecer alternativas cuando existan.",
    ],
  },
];
