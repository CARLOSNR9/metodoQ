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
        text: "Al menos 5 controles prenatales distribuidos en el embarazo, con esquema definido por trimestre y registro en historia clínica.",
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
        text: "Controles prenatales solo en el momento del parto en institución de segundo nivel.",
        distractorProfile: "control_solo_parto",
        incorrectFeedback:
          "La atención prenatal debe iniciarse en primer trimestre con controles programados, no limitarse al parto.",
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
    correctOptionId: "A",
    explanation:
      "Res. 3280/RIAS materno-perinatal: mínimo 5 controles prenatales en el embarazo, con componentes de promoción, prevención, tamizajes y educación según trimestre.\n\nLa resolución fija un mínimo de controles para la gestante de bajo riesgo, distribuidos por trimestre, que se intensifican al final del embarazo (en el tercer trimestre son más frecuentes). Las gestantes de alto riesgo reciben más controles y atención por especialista.",
    keyPoints: [
      "Ruta materna: mínimo 5 controles prenatales.",
      "Inicio en primer trimestre.",
      "Registro y continuidad en APS/red de servicios.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de salud pública porque evalúa el control prenatal en Colombia.\n\nLa clave no es un solo control.\nLa clave es:\nEl control prenatal se hace durante todo el embarazo, con esquema por trimestre y registro; la gestante sin riesgo debe tener varios controles (en la opción correcta, al menos 5).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 24 años.\n- 14 semanas.\n- Sin comorbilidades.\n- Primer nivel.\n\nEsto corresponde a:\nRuta materno-perinatal.\n\nRecordemos el control:\n• Inicio ideal antes de la semana 10.\n• Controles periódicos en los tres trimestres.\n• La guía colombiana de control prenatal (2013) recomienda 10 citas en nulíparas y 7 en multíparas sin complicaciones.\n• La OMS recomienda al menos 8 contactos.\n• Registro en historia clínica.\n\nPor lo tanto:\nSe programan controles periódicos.\n\n¿Por qué la opción A es la respuesta correcta?\nEs la única que plantea varios controles distribuidos en el embarazo.\n\n¿Por qué fallan las otras opciones?\n- Opción B: insuficiente.\n- Opción C: absurdo.\n- Opción D: rígido y sin base.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sin riesgo = pocos controles.\"\nPero el examen exige priorizar:\nLa continuidad.\nEl dato decisivo es:\nEsquema por trimestre.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Captación temprana.\n2. Controles periódicos.\n3. Laboratorios.\n4. Educación.\n5. Plan de parto.\n\nPerlas de examen\n✅ Captación antes de 10 semanas.\n✅ Varios controles.\n✅ OMS: 8 contactos.\n✅ Res 3280.\n✅ Registro.\n\nReferencias\n• Ministerio de Salud de Colombia: Resolución 3280 de 2018.\n• Ministerio de Salud de Colombia: Guía de práctica clínica para la prevención, detección temprana y tratamiento de las complicaciones del embarazo (2013).\n• OMS: Recomendaciones sobre atención prenatal para una experiencia positiva del embarazo (2016).",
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
        text: "Tamizaje metabólico neonatal (TSH, fenilcetonuria y enfermedades incluidas en el panel nacional) en las primeras 48–72 horas de vida, con toma de muestra de sangre en papel filtro.",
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
        text: "Ecocardiograma en todos los recién nacidos asintomáticos como único tamizaje obligatorio.",
        distractorProfile: "eco_unico_tamizaje",
        incorrectFeedback:
          "Ecocardiograma se indica según sospecha clínica o programas específicos; no sustituye tamizaje metabólico obligatorio.",
      },
    ],
    correctOptionId: "A",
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
        text: "Realizar citología cervicovaginal (Papanicolaou) de tamizaje cada 3 años si resultados previos normales, o prueba de VPH según lineamiento vigente en la edad objetivo.",
      },
      {
        id: "B",
        label: "B",
        text: "Colposcopia anual de rutina en toda mujer mayor de 21 años sin citología previa.",
        distractorProfile: "colposcopia_tamizaje_primario",
        incorrectFeedback:
          "La colposcopia es paso diagnóstico ante citología anormal, no tamizaje primario en mujer asintomática.",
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
    correctOptionId: "A",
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
        text: "Mínimo un control médico anual documentado con evaluación de factores de riesgo, adherencia, complicaciones y plan de manejo integral (PA, glucemia, lípidos, pie, ojos según corresponda).",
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
        text: "Referencia inmediata a especialista sin manejo en APS.",
        distractorProfile: "referencia_sin_aps",
        incorrectFeedback:
          "La Res. 3280 fortalece resolución en primer nivel con controles mínimos anuales; referencia según complejidad.",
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
    correctOptionId: "A",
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
        text: "Educación en estilos de vida saludables, actividad física, alimentación y detección de factores de riesgo en población sin enfermedad diagnosticada.",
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
        text: "Hospitalización psiquiátrica involuntaria de rutina en consulta general.",
        distractorProfile: "hospitalizacion_psiquiatrica_rutina",
        incorrectFeedback:
          "Hospitalización psiquiátrica es intervención de complejidad, no promoción rutinaria en APS.",
      },
    ],
    correctOptionId: "A",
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
        text: "Documentar hallazgos, valorar seguridad, activar ruta de violencia intrafamiliar, ofrecer orientación legal/psicosocial y referir a red de apoyo; notificar según protocolo institucional.",
      },
      {
        id: "B",
        label: "B",
        text: "Enviar a la paciente a casa con analgésicos sin indagar ni documentar el contexto de violencia.",
        distractorProfile: "alta_sin_ruta_violencia",
        incorrectFeedback:
          "El médico tiene deber de detectar, documentar y activar rutas de protección; omitir indagación re-victimiza.",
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
    correctOptionId: "A",
    explanation:
      "La paciente refiere **violencia física repetida por su pareja**. El médico tiene obligaciones concretas según la Ley 1257 de 2008 y los protocolos de atención en salud a víctimas de violencia:\n1. **Atender las lesiones** y **documentarlas** con detalle en la historia clínica (pueden servir como prueba).\n2. **Valorar el riesgo** para su vida (escalada de la violencia, amenazas, armas, intento de estrangulamiento) y construir un plan de seguridad.\n3. **Activar la ruta**: trabajo social, psicología, información sobre sus derechos y remisión a comisaría de familia, Fiscalía o Medicina Legal según el caso.\n4. **Notificar** al SIVIGILA (evento de violencia de género e intrafamiliar).\n\nLa atención médica **no se condiciona** a que la paciente denuncie. Y la **conciliación o mediación con el agresor no procede** en violencia intrafamiliar: pone en riesgo a la víctima.\n\n**TRAMPA DEL EXAMEN:** Tratar solo la contusión y dar de alta. Una agresión repetida tiene alto riesgo de volver a ocurrir y de escalar, y el médico es muchas veces la única puerta de entrada a la protección.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., ante una mujer agredida por su pareja: cure, documente, pregunte por su seguridad y active la ruta. Nunca la obligue a conciliar con el agresor ni le niegue atención por no denunciar.",
    keyPoints: [
      "Detectar, documentar y activar ruta de violencia.",
      "No mediación con agresor presente.",
      "Atención no condicionada a denuncia.",
    ],
    theoryContent: `EXPLICACIÓN DEL PROFE BY DR Q
Esta es una pregunta transversal de salud pública y ética que aborda la obligatoriedad del médico frente a la ruta de atención a víctimas de violencia.
La clave no es solo tratar la lesión física.
La clave es:
Atención médica integral + Documentación + Activación de la ruta institucional de protección, SIN condicionar al paciente a denunciar primero.
¿Qué está ocurriendo realmente?
La paciente presenta:
• Lesión física evidente (contusión) causada por su pareja.
• Reconocimiento explícito de violencia intrafamiliar repetida.
Estos hallazgos obligan a:
Una intervención integral regida por la Ley 1257 de 2008 y la Resolución 3280, orientada a evitar la re-victimización y garantizar la seguridad inmediata.
¿Por qué la opción A es la respuesta correcta?
El protocolo exige que todo prestador de salud documente clínicamente los hallazgos (con fines médicos y potencialmente forenses), evalúe el riesgo para la vida de la paciente, active el código fucsia o ruta de violencia intrafamiliar (involucrando trabajo social y psicología) y notifique al sistema de vigilancia (SIVIGILA) y autoridades competentes sin que esto dependa de que la víctima interponga la denuncia.
¿Por qué NO dar de alta sin indagar (Opción B)?
Ignorar el contexto de la agresión es una falla grave (omisión de socorro). El médico tiene la obligación legal y ética de explorar y reportar el caso para evitar un potencial feminicidio.
¿Por qué NO exigir mediación conyugal (Opción C)?
La mediación familiar está absolutamente PROHIBIDA en casos de violencia intrafamiliar, ya que pone a la víctima en riesgo inminente y legitima la asimetría de poder del agresor.
¿Por qué NO negar atención sin denuncia penal (Opción D)?
El derecho a la atención médica de urgencias es fundamental. Condicionarlo a un trámite legal es ilegal e inmoral. El sector salud atiende y reporta; el sector justicia penaliza.
¿Cuál es la trampa del examen?
Muchos estudiantes piensan que si la paciente "no quiere denunciar", el médico no puede hacer nada.
Sin embargo:
Tú estás obligado a reportar a la red de apoyo y SIVIGILA los casos de violencia. Tu labor no es ser fiscal, sino garantizar la protección y la derivación psicosocial segura de tu paciente.
Perlas de examen
✅ Notificación obligatoria: Violencia física, sexual o psicológica comprobada o sospechada debe reportarse (SIVIGILA).
✅ Ley 1257 de 2008: Garantiza el derecho de las mujeres a una vida libre de violencias.
✅ Nunca mediar: En casos de violencia de género, no se hace terapia de pareja ni mediación.
Referencias
• Ministerio de Salud (Colombia) - Resolución 3280 de 2018.
• Ley 1257 de 2008 sobre el derecho de las mujeres a una vida libre de violencias.`,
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
        text: "Ofrecer métodos compatibles con lactancia (DIU de cobre, implante de etonogestrel, progestágeno solo) según criterios de elegibilidad OMS y preferencia informada.",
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
        text: "Negar anticoncepción en APS y remitir exclusivamente a ginecólogo privado.",
        distractorProfile: "negar_pf_aps",
        incorrectFeedback:
          "La planificación familiar es componente resolutivo de APS según Res. 3280.",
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
    correctOptionId: "A",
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
        text: "Estabilizar, iniciar manejo inicial y referir de urgencia a institución de mayor complejidad con contrarreferencia oportuna; no retener si hay sospecha de hemorragia subaracnoidea.",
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
        text: "Alta con cita ambulatoria de neurología en 30 días.",
        distractorProfile: "alta_ambulatoria_hsa",
        incorrectFeedback:
          "Sospecha de HSA es emergencia neuroquirúrgica/neurológica; alta ambulatoria es inaceptable.",
      },
    ],
    correctOptionId: "A",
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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nRR < 1 con un IC 95% que NO incluye el 1 = reducción estadísticamente significativa del riesgo en el grupo intervenido.\n\n### ¿Qué está ocurriendo realmente?\nEs un ensayo clínico controlado: ambos grupos reciben tiazida, y la única diferencia es el fármaco X frente a placebo. El desenlace que importa es el compuesto de eventos cardiovasculares duros (IAM, ACV, muerte cardiovascular), no solo la cifra de presión.\n\n### ¿Por qué la opción A es la respuesta correcta?\nEl RR de 0.69 significa que X reduce el riesgo relativo de eventos en un 31% (1 - 0.69). El IC 95% (0.58-0.82) no cruza el 1, así que el efecto es significativo, y la seguridad fue similar. La reducción absoluta es 6.1% - 4.2% = 1.9%, con un NNT de unos 53 pacientes durante 24 meses.\n\n### ¿Por qué fallan las otras opciones?\n• Opción B: El desenlace primario evaluó eventos CV, no normalización absoluta de PA; A fue superior con RR 0.69 significativo.\n• Opción C: Seguridad similar no implica ausencia de eficacia; el desenlace compuesto fue significativamente menor en A.\n• Opción D: Ambos brazos recibieron tiazida; la diferencia entre A y B atribuye beneficio adicional a X.\n\n### La trampa del examen\nJuzgar el fármaco por si la PA llegó a valores 'normales'. La pregunta se responde con el desenlace clínico medido (eventos), no con una variable intermedia.\n\n### Perlas de examen\n• RRR = 1 - RR; RAR = riesgo control - riesgo intervención; NNT = 1/RAR.\n• Para un RR o un OR, el IC significativo es el que no incluye el 1; para una diferencia de medias, el que no incluye el 0.\n• Responder siempre con lo que dice el texto, sin agregar conclusiones externas.",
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
        text: "Ventilación no invasiva, broncodilatadores, corticoide sistémico y antibiótico si indicado; oxígeno titulado.",
      },
      {
        id: "B",
        label: "B",
        text: "Alta con azitromicina oral únicamente.",
        distractorProfile: "alta_epoc_acidosis",
        incorrectFeedback:
          "Acidosis respiratoria (pH 7.28) e hipoxemia requieren hospitalización y VNI, no alta.",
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
    correctOptionId: "A",
    explanation:
      "Exacerbación EPOC con acidosis respiratoria aguda (pH 7.28, PaCO₂ 70): VNI es primera línea junto con broncodilatadores, esteroides y ATB si cambio de esputo; O₂ titulado SpO₂ 88–92%.\n\nLa VNI (BiPAP) es la primera línea con pH 7.25-7.35: disminuye la intubación y la mortalidad. Se acompaña de broncodilatadores de acción corta, prednisona 40 mg por 5 días, antibiótico por el esputo purulento (criterios de Anthonisen) y oxígeno con meta de SpO2 88-92%.",
    keyPoints: [
      "pH <7.35 + PaCO₂ alta → VNI.",
      "Oxígeno titulado en EPOC.",
      "Esteroides y ATB según cuadro.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nEPOC exacerbado con acidosis respiratoria (pH 7.28, PaCO2 70) = ventilación no invasiva + broncodilatadores + corticoide + antibiótico si el esputo es purulento + oxígeno titulado.\n\n### ¿Qué está ocurriendo realmente?\nEl aumento de la disnea y el esputo purulento indican una exacerbación probablemente bacteriana. El HCO3 de 32 muestra retención crónica de CO2 y el pH bajo indica que ahora la PaCO2 subió de forma aguda: falla respiratoria hipercápnica aguda sobre crónica.\n\n### ¿Por qué la opción A es la respuesta correcta?\nLa VNI (BiPAP) es la primera línea con pH 7.25-7.35: disminuye la intubación y la mortalidad. Se acompaña de broncodilatadores de acción corta, prednisona 40 mg por 5 días, antibiótico por el esputo purulento (criterios de Anthonisen) y oxígeno con meta de SpO2 88-92%.\n\n### ¿Por qué fallan las otras opciones?\n• Opción B: Acidosis respiratoria (pH 7.28) e hipoxemia requieren hospitalización y VNI, no alta.\n• Opción C: En EPOC retenedor, oxígeno alto empeora hipercapnia; se necesita VNI y FiO₂ titulada.\n• Opción D: Exacerbación grave con acidosis no se maneja ambulatoriamente solo con SABA.\n\n### La trampa del examen\nSubir el oxígeno con mascarilla de reservorio a 15 L/min. En el retenedor crónico, la hiperoxia aumenta la PaCO2 y puede llevar a narcosis y paro.\n\n### Perlas de examen\n• Antibiótico en la exacerbación si hay esputo purulento más aumento de la disnea o del volumen del esputo, o si necesita ventilación.\n• Evaluar gases 1-2 horas después de iniciar la VNI.\n• Contraindicaciones de la VNI: paro, inestabilidad, vómito, incapacidad de proteger la vía aérea o trauma facial.",
  },
  {
    id: "ucc-conv-2025-06-21-93",
    university: "UCC",
    examArea: "Comprensión lectora / Fisiopatología IRC",
    topic: "Nefrología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "lectura_critica", "irc", "anemia"],
    statement:
      "Lea el párrafo:\n\n«En la enfermedad renal crónica avanzada, la disminución de la masa renal reduce la producción de eritropoyetina por células peritubulares. Además, la acumulación de toxinas uremicas acorta la supervivencia eritrocitaria y favorece resistencia a la eritropoyetina. El hierro funcional puede estar limitado por inflamación crónica mediada por citocinas, a pesar de reservas aparentemente normales.»\n\nSegún el texto, ¿cuál es el mecanismo PRINCIPAL de anemia en ERC?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Déficit de producción de eritropoyetina por daño renal, con contribución de uremia, inflamación y disfunción del hierro.",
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
        text: "Anemia hemolítica autoinmune primaria no relacionada con la función renal.",
        distractorProfile: "hemolisis_autoimmune_erc",
        incorrectFeedback:
          "El párrafo describe acortamiento eritrocitario por uremia, no anemia autoinmune primaria.",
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
    correctOptionId: "A",
    explanation:
      "La **anemia de la enfermedad renal crónica** es normocítica y normocrómica, y tiene varios mecanismos. Según el texto:\n1. **Mecanismo principal**: el riñón dañado produce **poca eritropoyetina** (se fabrica en las células peritubulares), y sin ella la médula produce menos glóbulos rojos.\n2. La **uremia** acorta la vida de los glóbulos rojos y genera **resistencia** a la eritropoyetina.\n3. La **inflamación crónica** aumenta la hepcidina, que bloquea la absorción y la liberación del hierro: el hierro está \"atrapado\" aunque los depósitos parezcan normales (déficit funcional de hierro).\n\nPor eso el tratamiento combina **reponer el hierro** (según ferritina y saturación de transferrina) y **agentes estimulantes de la eritropoyesis**, con meta de hemoglobina de 10–11,5 g/dL.\n\n**TRAMPA DEL EXAMEN:** Pensar en una sola causa (pérdidas por hematuria o hemólisis autoinmune). El texto describe un déficit de producción, al que se suman la uremia y la inflamación.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el riñón enfermo deja de fabricar eritropoyetina: esa es la causa principal de la anemia. Antes de darla, revise el hierro, porque sin hierro la eritropoyetina no funciona.",
    keyPoints: [
      "ERC → ↓ eritropoyetina renal.",
      "Uremia acorta vida eritrocitaria.",
      "Inflamación → hierro funcional limitado.",
    ],
    theoryContent: `EXPLICACIÓN DEL PROFE BY DR Q
Esta es una pregunta de comprensión lectora aplicada a la nefrología que evalúa la capacidad de integrar la fisiopatología de la anemia en la enfermedad renal crónica (ERC) según un texto dado.
La clave no es buscar respuestas fuera del texto.
La clave es:
El texto menciona tres factores, pero destaca la disminución de masa renal y producción de eritropoyetina como el primer eslabón.
¿Qué está ocurriendo realmente?
El texto describe múltiples mecanismos:
• Disminución de eritropoyetina (por pérdida de células peritubulares).
• Acortamiento de supervivencia eritrocitaria (por toxinas urémicas).
• Resistencia a la eritropoyetina.
• Limitación del hierro funcional (por inflamación).
Todos estos factores convergen para causar la anemia en el paciente con ERC avanzada.
¿Por qué la opción A es la respuesta correcta?
La opción A sintetiza perfectamente todos los mecanismos expuestos en el párrafo: el déficit principal de producción de eritropoyetina, sumado a la contribución secundaria de la uremia, la inflamación y la disfunción del hierro. Es la única opción que captura la imagen completa descrita en el texto.
¿Por qué NO es pérdida exclusiva de hierro (Opción B)?
El texto no menciona la hematuria macroscópica en absoluto. Atribuir la anemia a una "pérdida exclusiva" contradice directamente el párrafo.
¿Por qué NO es anemia hemolítica autoinmune (Opción C)?
Aunque el texto habla de "acortamiento de la supervivencia eritrocitaria", esto es mediado por toxinas urémicas (ambiente hostil), no por un proceso autoinmune primario.
¿Por qué NO es sobrerregeneración medular (Opción D)?
El texto indica explícitamente una "disminución de la producción de eritropoyetina", lo que lleva a hiporregeneración medular, no a un exceso de hormona endógena.
¿Cuál es la trampa del examen?
Muchos estudiantes:
Se dejan llevar por conocimientos externos o asumen una sola causa.
Sin embargo:
En preguntas de comprensión lectora médica, debes ceñirte estrictamente a lo que el párrafo expone y cómo integra los diferentes mecanismos patogénicos.
Perlas de examen
✅ Principal causa de anemia en ERC: Déficit en la producción de eritropoyetina (células peritubulares).
✅ Rol de la uremia: Disminuye la vida media del eritrocito y genera resistencia a la EPO.
✅ Rol de la inflamación crónica: Bloquea la utilización del hierro (hierro funcional limitado pese a depósitos normales), mediado por la hepcidina.
Referencias
• Harrison's Principles of Internal Medicine.
• Brenner and Rector's The Kidney.`,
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
        text: "Activar vía de IAMCEST con reperfusión urgente (trombolisis o cateterismo según disponibilidad), AAS, P2Y12 y anticoagulación según protocolo.",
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
        text: "Esperar troponina para iniciar reperfusión aunque tarde 6 horas.",
        distractorProfile: "esperar_troponina_stemi",
        incorrectFeedback:
          "En IAM con supra ST, la reperfusión se activa clínica y electrocardiográficamente sin esperar troponina.",
      },
    ],
    correctOptionId: "A",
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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nPregunta de lectura: la respuesta sale del texto. Neumonía comunitaria ambulatoria CON comorbilidades (EPOC, diabetes) = amoxicilina-clavulánico o quinolona respiratoria.\n\n### ¿Qué está ocurriendo realmente?\nEl texto define dos escenarios de tratamiento ambulatorio: sin comorbilidades (amoxicilina en dosis altas o doxiciclina) y con comorbilidades o uso reciente de antibióticos (amoxicilina-clavulánico o quinolona respiratoria). También fija los criterios de hospitalización (CURB-65 ≥ 3, hipoxemia o inestabilidad).\n\n### ¿Por qué la opción A es la respuesta correcta?\nEl paciente tiene EPOC y diabetes, está estable y con SpO2 de 94%, así que no cumple criterios de hospitalización y pertenece al grupo con comorbilidades. Según el texto, le corresponde amoxicilina-clavulánico o una fluoroquinolona respiratoria según la resistencia local.\n\n### ¿Por qué fallan las otras opciones?\n• Opción B: El texto indica escalar ATB ante comorbilidades (DM, EPOC); amoxicilina simple no es primera línea en ese grupo.\n• Opción C: Hospitalización según CURB-65, hipoxemia o inestabilidad; este paciente está estable con SpO₂ 94%.\n• Opción D: Macrólido solo no es primera línea universal; comorbilidades requieren beta-lactámico ampliado o fluoroquinolona.\n\n### La trampa del examen\nResponder con lo que uno sabe de memoria en lugar de con lo que dice el texto. En las preguntas de lectura crítica, la información del texto manda.\n\n### Perlas de examen\n• Subrayar en el texto los criterios que diferencian cada grupo y ubicar al paciente.\n• Las comorbilidades aumentan el riesgo de gérmenes resistentes y de gramnegativos.\n• Desconfiar de las opciones absolutas ('obligatoria en todo', 'única recomendación para todos').",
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
        text: "Fumar se asocia con mayor mortalidad cardiovascular; el riesgo en fumadores es aproximadamente el doble del de no fumadores tras ajuste.",
      },
      {
        id: "B",
        label: "B",
        text: "Fumar reduce mortalidad cardiovascular porque 8% es menor que 50%.",
        distractorProfile: "interpretacion_absurda_porcentaje",
        incorrectFeedback:
          "8% > 3%; RR 2.1 confirma mayor riesgo en fumadores, no reducción.",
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
    correctOptionId: "A",
    explanation:
      "El abstract describe una **cohorte** (se sigue a fumadores y no fumadores en el tiempo), así que la medida de asociación es el **riesgo relativo (RR)**:\n- **Riesgo crudo**: 8 % en fumadores frente a 3 % en no fumadores. RR crudo = 8 / 3 ≈ **2,7**.\n- **RR ajustado** por edad, sexo e hipertensión = **2,1**: después de controlar esos posibles confusores, los fumadores tienen **el doble del riesgo** de morir por enfermedad cardiovascular.\n- **IC 95 % de 1,6 a 2,8**: no incluye el 1, así que la asociación es **estadísticamente significativa**.\n\nQue el RR baje de 2,7 a 2,1 al ajustar indica que parte de la asociación cruda se explicaba por las otras variables. El RR describe el riesgo en grupos: no predice qué persona en particular va a morir.\n\n**TRAMPA DEL EXAMEN:** Confundir el riesgo absoluto (8 %) con una predicción individual, o pensar que un intervalo \"amplio\" quita la significancia. Lo que importa es si el intervalo incluye el 1.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en una cohorte el RR dice cuántas veces más riesgo tiene el expuesto. Un RR ajustado de 2,1 con intervalo que no toca el 1 significa que fumar duplica el riesgo de morir del corazón.",
    keyPoints: [
      "RR >1 → mayor riesgo en expuestos.",
      "IC sin 1 → significancia.",
      "RR es medida poblacional, no destino individual.",
    ],
    theoryContent: `EXPLICACIÓN DEL PROFE BY DR Q
Esta es una pregunta clásica de epidemiología y medicina basada en la evidencia porque evalúa tu capacidad para interpretar correctamente una medida de asociación (el Riesgo Relativo o RR) y su significancia estadística (Intervalo de Confianza).
La clave no es enredarse con los porcentajes absolutos.
La clave es:
RR de 2.1 con un IC95% que NO incluye el 1 (1.6 a 2.8) = Asociación estadísticamente significativa de mayor riesgo en el grupo expuesto.
¿Qué está ocurriendo realmente?
El resumen (abstract) indica:
• La exposición estudiada es ser "Fumador activo".
• El desenlace es "Mortalidad por enfermedad cardiovascular".
• El Riesgo Relativo (RR) es de 2.1 tras ajustar por variables confusoras (edad, sexo, HTA).
Esto significa que:
Los fumadores tienen 2.1 veces (aproximadamente el doble) más riesgo de morir por enfermedad cardiovascular en comparación con los no fumadores, y este resultado no se debe al azar porque el IC del 95% va de 1.6 a 2.8 (ambos valores por encima de 1).
¿Por qué la opción A es la respuesta correcta?
Esta opción resume fielmente el significado epidemiológico del RR ajustado: existe una asociación donde fumar incrementa el riesgo de mortalidad, y la magnitud de este riesgo es aproximadamente el doble (2.1 veces) que el de los no expuestos, incluso después de controlar por posibles factores de confusión.
¿Por qué NO interpretar de otra forma (Opciones B, C y D)?
• Opción B: Absurdo estadístico. Un RR > 1 siempre implica un AUMENTO del riesgo, no una reducción.
• Opción C: Un IC es "amplio" o "estrecho", pero lo importante para la significancia en un RR es si INCLUYE EL 1 (el valor nulo). Como 1.6 a 2.8 no incluye el 1, SÍ hay asociación significativa.
• Opción D: El RR es un promedio de probabilidad a nivel POBLACIONAL. No significa que a nivel individual el destino de un fumador sea "necesariamente" morir en 10 años, sino que tiene estadísticamente más probabilidades que un no fumador.
¿Cuál es la trampa del examen?
Muchos estudiantes se asustan con los números (8% vs 3%) y tratan de hacer cálculos matemáticos innecesarios, o se confunden al ver la palabra "ajustado".
Sin embargo:
"Ajustado" solo significa que los investigadores utilizaron modelos estadísticos para eliminar el sesgo de otras enfermedades (como la HTA). Solo concéntrate en el valor del RR y en el IC. Si RR > 1 e IC no cruza el 1, la asociación es positiva y significativa.
Perlas de examen
✅ Riesgo Relativo (RR) > 1: La exposición es un factor de riesgo (aumenta la probabilidad del desenlace).
✅ Riesgo Relativo (RR) < 1: La exposición es un factor protector (disminuye la probabilidad del desenlace).
✅ Intervalo de Confianza (IC 95%) para RR/OR: Si el intervalo INCLUYE el número 1 (ej. 0.8 a 1.5), el resultado NO es estadísticamente significativo.
✅ Si el IC 95% NO incluye el 1 (ej. 1.2 a 2.0, o 0.4 a 0.8), el resultado SÍ es estadísticamente significativo.
Referencias
• Fletcher RH, Fletcher SW. Clinical Epidemiology: The Essentials.
• Gordis L. Epidemiology.`,
  },
  {
    id: "ucc-conv-2025-06-21-97",
    university: "UCC",
    examArea: "Comprensión lectora / Caso pediátrico diarrea",
    topic: "Pediatría",
    difficulty: "easy",
    tags: ["ucc", "convocatoria", "2025_06_21", "lectura_critica", "pediatria", "deshidratacion"],
    statement:
      "Lea el caso:\n\n«Lactante de 14 meses, 10 kg, diarrea acuosa de 2 días, vómitos ocasionales. Alerta, llora con lágrimas, bebe líquidos con avidez. Mucosas húmedas, pliegue cutáneo normal (<2 seg). Peso similar al basal.»\n\nSegún OMS/AIEPI, ¿cuál plan de hidratación es MÁS apropiado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Plan A: aumentar líquidos en casa y continuar alimentación; sales de rehidratación oral tras cada deposición líquida.",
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
        text: "Plan B: 75 mL/kg de SRO en 4 horas bajo supervisión.",
        distractorProfile: "plan_b_sin_signos",
        incorrectFeedback:
          "Plan B es para algún grado de deshidratación; este lactante tiene signos de no deshidratación (Plan A).",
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
    correctOptionId: "A",
    explanation:
      "Un lactante con diarrea y mucosas húmedas, pliegue normal (<2 segundos), llora con lágrimas y sin pérdida de peso no presenta evidencia de deshidratación. Según la estrategia AIEPI/OMS, esto es indicación estricta de Plan A: manejo ambulatorio previniendo la deshidratación mediante el aumento de líquidos (SRO después de cada deposición líquida) y la continuación ininterrumpida de la alimentación habitual.\n\n¿Por qué se descartan las otras opciones?\n• Opción B (Plan C): Está reservado exclusivamente para pacientes con deshidratación grave o shock hipovolémico (letargia, ausencia de pulsos, pliegue >2 seg).\n• Opción C (Plan B): Se indica en niños que presentan *algún grado de deshidratación* (inquieto/irritable, ojos hundidos, sediento, pliegue lento pero <2 seg). Este niño no tiene ninguno.\n• Opción D (Ayuno prolongado): Práctica proscrita. Retrasar la alimentación perpetúa el daño de las microvellosidades intestinales y favorece la desnutrición.",
    keyPoints: [
      "Sin deshidratación → Plan A.",
      "Plan B: algún grado de deshidratación.",
      "Continuar alimentación en diarrea aguda.",
    ],
    theoryContent: `EXPLICACIÓN DEL PROFE BY DR Q.

Esta es una pregunta de pediatría de alta relevancia en atención primaria (guías AIEPI), diseñada para evaluar si sabes estadificar correctamente el estado de hidratación de un niño con enfermedad diarreica aguda.

La clave no es preocuparse por el volumen de la diarrea.
La clave es:
Evaluar sistemáticamente los signos de deshidratación (estado de conciencia, ojos, lágrimas, sed y pliegue cutáneo).

¿Qué está ocurriendo realmente?
El niño está perdiendo líquidos por vía gastrointestinal, pero sus mecanismos de compensación y la ingesta oral actual son suficientes para mantener el equilibrio hídrico. El hecho de que esté alerta, tenga lágrimas, mucosas húmedas, y el pliegue retorne rápidamente significa que su déficit de volumen extracelular es mínimo (menor al 5% del peso corporal). 
Como no está deshidratado, el objetivo no es rehidratar urgentemente, sino *prevenir* la deshidratación y la desnutrición. Eso es exactamente lo que busca el Plan A de la OMS.

¿Cuál es la trampa del examen?
Muchos se confunden con la indicación de "Sales de Rehidratación Oral (SRO)". Piensan que el SRO solo se usa en el Plan B. Sin embargo, en el Plan A, el SRO se utiliza para reponer las pérdidas *gota a gota*, administrándolo de forma profiláctica *después de cada deposición diarreica* (aprox. 50-100 mL en menores de 2 años).
Otra trampa histórica (Opción D) es "dejar descansar el intestino" limitando la dieta. Las guías modernas ordenan mantener la dieta habitual para regenerar los enterocitos.

Perlas de examen
✅ Sin signos de deshidratación = Plan A (Aumentar líquidos, Continuar alimentación, Educar signos de alarma).
✅ Algún grado de deshidratación (Inquieto, sediento, ojos hundidos, pliegue lento <2s) = Plan B (SRO 75 mL/kg en 4 horas en la sala de observación).
✅ Deshidratación Grave (Letárgico, no puede beber, pliegue muy lento >2s, shock) = Plan C (Cristaloides IV urgentes: Lactato de Ringer o Solución Salina).
✅ La lactancia materna NUNCA debe suspenderse durante los cuadros de diarrea.

Referencias
• Manual AIEPI - Organización Panamericana de la Salud (OPS).
• Tratamiento de la Diarrea Clínica - OMS.
• Nelson Textbook of Pediatrics.`,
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
        text: "Warfarina con control de INR puede ser opción; dabigatrán está contraindicada o requiere evitarse en TFG <30; DOAC FXa requieren ajuste o cautela según fármaco y TFG.",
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
        text: "Rivaroxabán siempre en dosis plena sin ajuste renal.",
        distractorProfile: "doac_sin_ajuste_renal",
        incorrectFeedback:
          "El texto indica ajuste de DOAC según función renal y fármaco.",
      },
    ],
    correctOptionId: "A",
    explanation:
      "TFG 22: evitar dabigatrán o usar con extrema cautela; warfarina viable con INR; apixabán/rivaroxabán según ajuste por TFG según guías y texto.\n\nSegún el texto, en este paciente se evita el dabigatrán, la warfarina con control del INR sigue siendo una opción (no depende del riñón) y los anti-Xa pueden usarse con ajuste de dosis y cautela. La fibrilación auricular en un adulto mayor no es motivo para suspender la anticoagulación si el beneficio supera el riesgo.",
    keyPoints: [
      "Dabigatrán: eliminación renal ~80%.",
      "TFG <30: cautela/contraindicación dabigatrán.",
      "Warfarina no depende de riñón; DOAC requieren ajuste.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nPregunta de lectura: dabigatrán se elimina 80% por riñón; con TFG < 30 se acumula y se evita. La warfarina con INR es una opción, y los anti-Xa necesitan ajuste según el fármaco.\n\n### ¿Qué está ocurriendo realmente?\nLos anticoagulantes orales directos tienen distinta dependencia renal: dabigatrán (inhibidor de la trombina) depende mucho del riñón; rivaroxabán y apixabán (anti-Xa) dependen menos. Con una TFG de 22 mL/min, el riesgo de acumulación y sangrado de dabigatrán es alto.\n\n### ¿Por qué la opción A es la respuesta correcta?\nSegún el texto, en este paciente se evita el dabigatrán, la warfarina con control del INR sigue siendo una opción (no depende del riñón) y los anti-Xa pueden usarse con ajuste de dosis y cautela. La fibrilación auricular en un adulto mayor no es motivo para suspender la anticoagulación si el beneficio supera el riesgo.\n\n### ¿Por qué fallan las otras opciones?\n• Opción B: El texto indica eliminación renal predominante de dabigatrán y riesgo en TFG <30.\n• Opción C: IRC no contraindica anticoagulación en FA automáticamente; requiere selección y ajuste.\n• Opción D: El texto indica ajuste de DOAC según función renal y fármaco.\n\n### La trampa del examen\nTratar a todos los anticoagulantes como si se eliminaran igual, o suspender la anticoagulación solo por la edad.\n\n### Perlas de examen\n• CHA2DS2-VASc define la indicación de anticoagular en la FA; HAS-BLED estima el riesgo de sangrado (no contraindica por sí solo).\n• Apixabán es el DOAC con menor eliminación renal (~27%).\n• Válvula mecánica o estenosis mitral moderada-grave: solo warfarina.",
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
        text: "Respetar la decisión informada, documentar consentimiento/rechazo, optimizar alternativas (hierro, eritropoyetina) y vigilar estrechamente.",
      },
      {
        id: "B",
        label: "B",
        text: "Transfundir de todas formas porque beneficencia supera autonomía en todo contexto.",
        distractorProfile: "transfundir_contra_voluntad",
        incorrectFeedback:
          "El texto indica respetar autonomía del paciente con capacidad que rechaza transfusión.",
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
    correctOptionId: "A",
    explanation:
      "El paciente está **consciente, orientado y con capacidad de decidir**, y rechaza la transfusión por sus creencias. El principio de **autonomía** protege su derecho a rechazar un tratamiento, incluso si eso aumenta su riesgo, siempre que la decisión sea **informada**.\n\nConducta:\n1. **Confirmar la capacidad** de decisión y que entiende las consecuencias del rechazo.\n2. **Informar** de forma clara los riesgos y las alternativas.\n3. **Documentar** en la historia clínica el proceso y el **disentimiento informado**.\n4. **Optimizar las alternativas** que acepta: hierro IV, eritropoyetina, reducir las extracciones de sangre, controlar el sangrado.\n5. **Vigilar** de cerca y respetar la decisión aunque el cuadro empeore.\n\nDistinto es el **paciente inconsciente sin directriz conocida** en una urgencia vital: ahí se aplica la beneficencia y se transfunde para salvar la vida. No se requiere orden judicial para respetar el rechazo de un adulto capaz.\n\n**TRAMPA DEL EXAMEN:** Pensar que la beneficencia está siempre por encima de la autonomía. En un adulto capaz y bien informado, su decisión prevalece.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el adulto capaz puede decir que no, aunque usted no esté de acuerdo. Su trabajo es informar, documentar, ofrecer todas las alternativas que acepte y no abandonarlo.",
    keyPoints: [
      "Autonomía del paciente con capacidad decisional.",
      "Documentar rechazo informado.",
      "Ofrecer alternativas cuando existan.",
    ],
  },
];
