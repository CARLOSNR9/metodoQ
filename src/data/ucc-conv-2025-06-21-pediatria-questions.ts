import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UCC — Edición 21 jun 2025 · Bloque Pediatría (#15–#22).
 * Banco exclusivo del examen oficial quincenal.
 */
export const UCC_CONV_2025_06_21_PEDIATRICS_QUESTIONS: TrainingQuestion[] = [
  {
    id: "ucc-conv-2025-06-21-15",
    university: "UCC",
    examArea: "Pediatría / Neumología / Urgencias",
    topic: "Pediatría",
    difficulty: "easy",
    tags: ["ucc", "convocatoria", "2025_06_21", "pediatria", "bronquiolitis", "lactante"],
    statement:
      "Lactante masculino de 4 meses de edad es traído a urgencias por cuadro de 3 días de rinorrea hialina y tos leve, que en las últimas 24 horas progresa a dificultad respiratoria y rechazo a la vía oral. Al examen físico: frecuencia cardíaca 150 lpm, frecuencia respiratoria 62 rpm, temperatura 37.8 °C, SpO₂ 93% al aire ambiente. Se observan aleteo nasal y tirajes subcostales moderados; a la auscultación presenta sibilancias espiratorias difusas y estertores finos bilaterales. No tiene antecedentes perinatales de importancia y su esquema de vacunación está al día. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar nebulización con salbutamol y administrar una dosis de dexametasona intramuscular.",
        distractorProfile: "bronchodilator_steroid_routine",
        incorrectFeedback:
          "El uso rutinario de broncodilatadores y corticoides no está recomendado en bronquiolitis viral típica sin historia de atopia severa o asma previa.",
      },
      {
        id: "B",
        label: "B",
        text: "Manejo de soporte con aspiración de secreciones, oxigenoterapia si lo requiere y mantenimiento de la hidratación.",
      },
      {
        id: "C",
        label: "C",
        text: "Administrar nebulización con solución salina hipertónica al 3% e iniciar amoxicilina oral.",
        distractorProfile: "antibiotic_unproven_therapy",
        incorrectFeedback:
          "Los antibióticos no están indicados en bronquiolitis viral no complicada. La solución salina hipertónica no es de primera línea en urgencias para el manejo inicial.",
      },
      {
        id: "D",
        label: "D",
        text: "Nebulizar con adrenalina racémica y dar de alta con salbutamol inhalado condicional a la tos.",
        distractorProfile: "adrenaline_discharge_bronchiolitis",
        incorrectFeedback:
          "La adrenalina no tiene evidencia a favor para uso rutinario; además, dar de alta a un lactante con dificultad respiratoria moderada y taquipnea es inseguro.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "Lactante menor de 2 años con **primer episodio** de dificultad respiratoria, precedido por un cuadro viral (rinorrea, tos), con **sibilancias y estertores finos difusos**: es una **bronquiolitis aguda**, casi siempre por virus sincitial respiratorio.\n\nEl tratamiento es de **soporte** (guías AAP y NICE):\n- **Aspiración y lavado nasal** de secreciones, porque el lactante respira por la nariz.\n- **Oxígeno** si la saturación está por debajo de 90–92 % o hay dificultad respiratoria importante.\n- **Hidratación**: alimentación fraccionada o por sonda; líquidos IV si no tolera.\n- Vigilar apneas, agotamiento y deshidratación. Este lactante, con tirajes y rechazo de la vía oral, se hospitaliza.\n\n**No se recomiendan de rutina**: salbutamol, corticoides, adrenalina, antibióticos ni solución salina hipertónica en urgencias. No mejoran la evolución.\n\n**TRAMPA DEL EXAMEN:** Tratarlo como asma con salbutamol y corticoide. En la bronquiolitis no hay broncoespasmo reversible: la obstrucción es por moco y edema.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., lactante con mocos, tos y luego sibilancias por primera vez: bronquiolitis. Nariz limpia, oxígeno si lo necesita y buena hidratación. Lo demás no sirve.",
    keyPoints: [
      "Bronquiolitis: soporte con oxígeno, hidratación y succión nasal.",
      "β2-agonistas y corticoides no cambian el curso y no se recomiendan de rutina.",
      "Ingreso si hipoxemia, intolerancia oral o dificultad respiratoria moderada-severa.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-16",
    university: "UCC",
    examArea: "Pediatría / Neumología / Urgencias",
    topic: "Pediatría",
    difficulty: "easy",
    tags: ["ucc", "convocatoria", "2025_06_21", "pediatria", "crupe", "estridor"],
    statement:
      "Niña de 2 años es llevada a urgencias en la madrugada por despertar súbitamente con tos perruna, disfonía y dificultad respiratoria. Su madre refiere febrícula y congestión nasal los dos días previos. Al examen físico: frecuencia cardíaca 135 lpm, frecuencia respiratoria 45 rpm, temperatura 38.0 °C, SpO₂ 94% al aire ambiente. Se evidencia estridor inspiratorio en reposo, aleteo nasal y tirajes supraclaviculares e intercostales moderados. El murmullo vesicular está conservado. ¿Cuál es el manejo inicial MÁS apropiado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Administrar dexametasona intramuscular y dar de alta médica inmediata.",
        distractorProfile: "steroid_without_adrenaline_observation",
        incorrectFeedback:
          "En crupe moderado-severo con estridor en reposo se requiere adrenalina nebulizada y observación de al menos 2–4 horas, no alta inmediata.",
      },
      {
        id: "B",
        label: "B",
        text: "Iniciar terapia respiratoria con salbutamol inhalado y prednisolona oral por 5 días.",
        distractorProfile: "asthma_treatment_for_croup",
        incorrectFeedback:
          "El salbutamol es ineficaz para la obstrucción de vía aérea superior (edema subglótico) característica del crupe.",
      },
      {
        id: "C",
        label: "C",
        text: "Nebulización con adrenalina (L-epinefrina o racémica) y administración de dexametasona.",
      },
      {
        id: "D",
        label: "D",
        text: "Preparar intubación orotraqueal de secuencia rápida e iniciar hidrocortisona intravenosa.",
        distractorProfile: "premature_intubation_croup",
        incorrectFeedback:
          "La intubación es reservada para crupe inminente a falla respiratoria que no responde a terapia médica; debe intentarse manejo médico primero.",
      },
    ],
    correctOptionId: "C",
    explanation:
      "Crupe moderado-severo (estridor en reposo y tirajes): dexametasona (oral, IM o IV) más adrenalina nebulizada para reducción rápida del edema subglótico, con observación posterior.\n\nLa adrenalina nebulizada produce vasoconstricción y reduce el edema en minutos, pero su efecto dura unas 2 horas. La dexametasona (0.15-0.6 mg/kg oral o IM) tarda en actuar, pero mantiene el efecto y reduce reconsultas. Por eso se dan juntas y se observa al niño por el posible efecto rebote.",
    keyPoints: [
      "Crupe leve (sin estridor en reposo): dexametasona dosis única ambulatoria.",
      "Crupe moderado-severo: dexametasona + adrenalina nebulizada + observación 2–4 h.",
      "Salbutamol no tiene utilidad en obstrucción laríngea por crupe.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nCrup con estridor en REPOSO y tirajes = moderado a grave: adrenalina nebulizada + dexametasona, y observar al menos 2-4 horas.\n\n### ¿Qué está ocurriendo realmente?\nEl virus parainfluenza inflama la región subglótica, la parte más estrecha de la vía aérea del niño. Un milímetro de edema reduce mucho el diámetro y aparece tos perruna, disfonía y estridor inspiratorio. Si el estridor está presente en reposo, con tirajes, la obstrucción es significativa.\n\n### ¿Por qué la opción C es la respuesta correcta?\nLa adrenalina nebulizada produce vasoconstricción y reduce el edema en minutos, pero su efecto dura unas 2 horas. La dexametasona (0.15-0.6 mg/kg oral o IM) tarda en actuar, pero mantiene el efecto y reduce reconsultas. Por eso se dan juntas y se observa al niño por el posible efecto rebote.\n\n### ¿Por qué fallan las otras opciones?\n• Opción A: En crupe moderado-severo con estridor en reposo se requiere adrenalina nebulizada y observación de al menos 2–4 horas, no alta inmediata.\n• Opción B: El salbutamol es ineficaz para la obstrucción de vía aérea superior (edema subglótico) característica del crupe.\n• Opción D: La intubación es reservada para crupe inminente a falla respiratoria que no responde a terapia médica; debe intentarse manejo médico primero.\n\n### La trampa del examen\nDar de alta tras la dexametasona sola en un crup con estridor en reposo, o tratarlo como asma con salbutamol: el problema es el edema subglótico, no el broncoespasmo.\n\n### Perlas de examen\n• Signo radiológico: 'signo del campanario' (estrechamiento subglótico), aunque no se necesita radiografía.\n• Crup leve (sin estridor en reposo): solo dexametasona oral y alta.\n• Si hay fiebre alta, aspecto tóxico y babeo, pensar en epiglotitis o traqueítis bacteriana.",
  },
  {
    id: "ucc-conv-2025-06-21-17",
    university: "UCC",
    examArea: "Pediatría / Gastroenterología / Urgencias",
    topic: "Pediatría",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "pediatria", "deshidratacion", "diarrea_aguda"],
    statement:
      "Lactante masculino de 18 meses, con peso de 11 kg, es traído al centro de salud por 10 episodios de deposiciones líquidas abundantes y 4 episodios de vómito en las últimas 24 horas. Al examen físico: frecuencia cardíaca 145 lpm, frecuencia respiratoria 32 rpm, temperatura 37.5 °C, SpO₂ 98%. Se encuentra irritable, llora sin lágrimas, los ojos lucen hundidos y el signo del pliegue cutáneo se deshace lentamente (aproximadamente 2 segundos). Bebe ávidamente el suero que le ofrece la madre. Llenado capilar de 2 segundos y pulsos periféricos palpables. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Administrar un bolo de lactato de Ringer a 20 mL/kg intravenoso en 20 minutos.",
        distractorProfile: "iv_fluids_moderate_dehydration",
        incorrectFeedback:
          "Los líquidos endovenosos (Plan C) están indicados en deshidratación grave con choque, no en un paciente con perfusión conservada.",
      },
      {
        id: "B",
        label: "B",
        text: "Administrar sales de rehidratación oral a 50–100 mL/kg en 4 horas bajo supervisión en la clínica (Plan B).",
      },
      {
        id: "C",
        label: "C",
        text: "Dar de alta con indicaciones de manejo en casa, administrando SRO después de cada deposición (Plan A).",
        distractorProfile: "plan_a_for_moderate_dehydration",
        incorrectFeedback:
          "El Plan A es para niños sin signos de deshidratación. Este paciente tiene signos de algún grado de deshidratación (irritable, ojos hundidos, pliegue lento).",
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar loperamida e hidratación oral con líquidos caseros fraccionados.",
        distractorProfile: "loperamide_in_pediatric_diarrhea",
        incorrectFeedback:
          "Los antidiarreicos como la loperamida están contraindicados en pediatría por riesgo de íleo paralítico y megacolon tóxico.",
      },
    ],
    correctOptionId: "B",
    explanation: "El paciente presenta 2 o más signos de la estrategia AIEPI/OMS para 'Algún grado de deshidratación' (está irritable, bebe ávidamente, tiene los ojos hundidos y el pliegue cutáneo es lento de 2 segundos). La perfusión periférica está conservada (llenado capilar normal, pulsos palpables), lo que descarta choque. Por lo tanto, el tratamiento de elección es el Plan B: Terapia de Rehidratación Oral (TRO) con suero de baja osmolaridad a dosis de 50-100 mL/kg administrado en 4 horas bajo estricta supervisión en el centro de salud.\n\n¿Por qué se descartan las otras opciones?\n• Opción A (Lactato de Ringer IV): Es el Plan C. Solo se indica si hay deshidratación grave con signos de choque (alteración del sensorio, llenado capilar >3s, pulsos débiles) o contraindicación absoluta para la vía oral (íleo, alteración del estado de conciencia).\n• Opción C (SRO en casa post-deposición): Es el Plan A. Se indica solo para prevenir la deshidratación en pacientes con diarrea aguda que NO tienen ningún signo clínico de deshidratación.\n• Opción D (Loperamida): El uso de antidiarreicos y antieméticos está formalmente contraindicado en la diarrea aguda pediátrica, ya que prolongan la excreción del patógeno, causan sedación y pueden desencadenar íleo paralítico o megacolon tóxico.",
    keyPoints: [
      "Plan A = Sin deshidratación -> SRO post-deposición para prevención, manejo en casa.",
      "Plan B = Algún grado de deshidratación -> SRO 50-100 mL/kg en 4h bajo supervisión médica.",
      "Plan C = Deshidratación grave / Choque -> Líquidos IV (Bolo de Cristaloides 20 mL/kg).",
      "La Loperamida NUNCA se da en diarrea aguda infantil.",
    ],
    theoryContent: `EXPLICACIÓN DEL PROFE BY DR Q
Esta es una pregunta fundamental en pediatría porque evalúa tu capacidad para clasificar la deshidratación y elegir el plan correcto (A, B o C).
La clave no es asustarse por los 10 episodios de diarrea.
La clave es:
El niño tiene signos clínicos de deshidratación pero su perfusión está conservada.
¿Qué está ocurriendo realmente?
El paciente presenta:
• 10 deposiciones líquidas y 4 vómitos.
• Ojos hundidos.
• Llanto sin lágrimas.
• Pliegue cutáneo lento (2 segundos).
• Sed extrema (bebe ávidamente).
• Llenado capilar y pulsos normales.
Estos hallazgos sugieren:
Deshidratación clínica moderada sin choque.
En los algoritmos de AIEPI o la OMS, esto se clasifica como:
Algún grado de deshidratación.
¿Por qué el Plan B (Opción B) es la mejor conducta?
La presencia de signos de deshidratación sin choque indica:
• Terapia de rehidratación oral (TRO) supervisada.
• Dosis de 50 a 100 mL/kg en 4 horas.
El niño está consciente y bebe con avidez, por lo que su tracto digestivo funciona y es la vía de elección.
¿Por qué NO administrar bolo de lactato (Opción A)?
Los bolos intravenosos (Plan C) están reservados para:
• Deshidratación grave con choque.
• Alteración del estado de conciencia.
• Íleo paralítico o fracaso de la vía oral.
Este paciente tiene llenado capilar normal, pulsos presentes y está consciente.
¿Por qué NO dar de alta inmediatamente (Opción C)?
El Plan A se utiliza en pacientes:
Sin signos clínicos de deshidratación.
Dar de alta a un niño con ojos hundidos y pliegue lento es un riesgo altísimo de deterioro en casa.
¿Por qué NO usar loperamida (Opción D)?
Los antidiarreicos como la loperamida están:
Estrictamente contraindicados en pediatría.
Causan íleo paralítico, megacolon tóxico y ocultan la pérdida de líquidos en el tercer espacio intestinal.
¿Cuál es la trampa de examen?
Muchos estudiantes leen:
"Frecuencia cardíaca de 145 lpm y vómitos."
Y responden:
Líquidos intravenosos urgentes.
Sin embargo:
La taquicardia leve en un lactante irritable y deshidratado es esperable. Mientras la perfusión periférica (llenado capilar < 2 seg y pulsos palpables) esté conservada, la vía oral sigue siendo la reina.
Perlas de examen
✅ Deshidratación sin signos clínicos = Plan A (SRO en casa para prevenir).
✅ Algún grado de deshidratación = Plan B (SRO supervisado en clínica por 4 horas).
✅ Deshidratación grave con choque = Plan C (Bolos de cristaloides IV urgentes).
✅ La loperamida nunca es respuesta correcta en diarrea aguda pediátrica.
✅ El mejor indicador de hidratación exitosa en niños es la ganancia de peso y la diuresis.
Referencias
• Manual AIEPI (Atención Integrada a las Enfermedades Prevalentes de la Infancia) - OPS/OMS.
• Nelson Textbook of Pediatrics, Fluid and Electrolyte Therapy.
• UpToDate: Approach to the child with acute diarrhea in resource-rich countries.`,
  },
  {
    id: "ucc-conv-2025-06-21-18",
    university: "UCC",
    examArea: "Pediatría / Infectología / Neonatología",
    topic: "Pediatría",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "pediatria", "sindrome_febril", "lactante_menor"],
    statement:
      "Neonato masculino de 25 días de vida es traído a urgencias porque se siente caliente, rechaza el seno materno y está inusualmente somnoliento desde hace 12 horas. Al examen físico: frecuencia cardíaca 168 lpm, frecuencia respiratoria 55 rpm, temperatura 38.6 °C, SpO₂ 96%. Lactante irritable a la manipulación, con fontanela normotensa y sin foco infeccioso aparente al examen exhaustivo. ¿Cuál es el manejo inicial MÁS apropiado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Dar de alta con acetaminofén en gotas y programar control ambulatorio estricto en 24 horas.",
        distractorProfile: "discharge_febrile_neonate",
        incorrectFeedback:
          "Todo neonato (≤28 días) con fiebre tiene alto riesgo de infección bacteriana grave y no debe manejarse ambulatoriamente solo con antipiréticos.",
      },
      {
        id: "B",
        label: "B",
        text: "Solicitar parcial de orina y urocultivo, e iniciar cefixima oral empíricamente mientras se obtienen resultados.",
        distractorProfile: "incomplete_workup_oral_atb",
        incorrectFeedback:
          "El estudio debe ser completo (incluyendo sangre y LCR) y el tratamiento antibiótico debe ser parenteral, no oral.",
      },
      {
        id: "C",
        label: "C",
        text: "Hospitalizar, solicitar hemograma, hemocultivo, urocultivo, punción lumbar e iniciar esquema de antibióticos intravenosos empíricos.",
      },
      {
        id: "D",
        label: "D",
        text: "Hospitalizar y solicitar estudios completos, pero diferir el inicio de antibióticos hasta tener confirmación de infección en LCR.",
        distractorProfile: "delay_antibiotics_for_csf",
        incorrectFeedback:
          "En el neonato febril el inicio de antibióticos empíricos es urgente y no debe retrasarse a la espera de resultados de cultivos o citoquímico de LCR.",
      },
    ],
    correctOptionId: "C",
    explanation:
      "Síndrome febril sin foco en lactante ≤28 días: hospitalización, estudio completo (hemocultivo, urocultivo, punción lumbar) e inicio precoz de antibióticos IV empíricos (ampicilina + cefotaxima o aminoglucósido).\n\nSe toman hemograma, PCR o procalcitonina, hemocultivo, parcial de orina y urocultivo por sonda, y punción lumbar. Sin esperar resultados se inicia ampicilina (cubre Listeria y estreptococo del grupo B) más cefotaxima o gentamicina (gramnegativos como E. coli), y aciclovir si hay sospecha de herpes.",
    keyPoints: [
      "Fiebre en neonato (≤28 días) = ingreso + estudio completo + ATB IV.",
      "Nunca alta ambulatoria en neonato febril sin estudio.",
      "No retrasar antibióticos tras tomar cultivos.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nFiebre en un recién nacido de 28 días o menos = estudio completo (sangre, orina y LCR) + hospitalización + antibióticos IV empíricos. Sin excepciones.\n\n### ¿Qué está ocurriendo realmente?\nEl neonato no localiza la infección: la sepsis, la meningitis o la infección urinaria pueden presentarse solo con fiebre, rechazo al alimento o somnolencia. Hasta un 10-15% de los menores de 28 días con fiebre tienen una infección bacteriana grave, y el examen físico normal no la descarta.\n\n### ¿Por qué la opción C es la respuesta correcta?\nSe toman hemograma, PCR o procalcitonina, hemocultivo, parcial de orina y urocultivo por sonda, y punción lumbar. Sin esperar resultados se inicia ampicilina (cubre Listeria y estreptococo del grupo B) más cefotaxima o gentamicina (gramnegativos como E. coli), y aciclovir si hay sospecha de herpes.\n\n### ¿Por qué fallan las otras opciones?\n• Opción A: Todo neonato (≤28 días) con fiebre tiene alto riesgo de infección bacteriana grave y no debe manejarse ambulatoriamente solo con antipiréticos.\n• Opción B: El estudio debe ser completo (incluyendo sangre y LCR) y el tratamiento antibiótico debe ser parenteral, no oral.\n• Opción D: En el neonato febril el inicio de antibióticos empíricos es urgente y no debe retrasarse a la espera de resultados de cultivos o citoquímico de LCR.\n\n### La trampa del examen\nUsar escalas de bajo riesgo (Rochester, Step-by-Step) para dar de alta a un neonato de 25 días, o diferir los antibióticos hasta ver el LCR.\n\n### Perlas de examen\n• Agentes del neonato: S. agalactiae, E. coli y Listeria.\n• Evitar la ceftriaxona en el neonato (desplaza la bilirrubina y precipita con calcio).\n• Pensar en VHS si hay vesículas, convulsiones, transaminasas altas o LCR con pleocitosis sin bacterias.",
  },
  {
    id: "ucc-conv-2025-06-21-19",
    university: "UCC",
    examArea: "Pediatría / Neumología / Infectología",
    topic: "Pediatría",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "pediatria", "neumonia_adquirida_comunidad"],
    statement:
      "Niña de 4 años, previamente sana y con vacunas al día, es valorada por cuadro de 3 días de fiebre hasta 39.0 °C, tos húmeda y respiración rápida. Al examen físico: frecuencia cardíaca 125 lpm, frecuencia respiratoria 48 rpm, temperatura 38.8 °C, SpO₂ 94% al aire ambiente. Alerta, tolera la vía oral y no presenta cianosis ni tirajes marcados. A la auscultación pulmonar hay estertores crepitantes localizados en la base pulmonar derecha. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar azitromicina oral por 5 días y manejo ambulatorio.",
        distractorProfile: "macrolide_monotherapy_typical_pneumonia",
        incorrectFeedback:
          "Los macrólidos no son primera línea para NAC típica en niños de 4 años; se reservan para sospecha de patógenos atípicos más frecuentes en escolares mayores.",
      },
      {
        id: "B",
        label: "B",
        text: "Hospitalizar e iniciar ceftriaxona intravenosa a 50 mg/kg/día.",
        distractorProfile: "unnecessary_admission_uncomplicated_pneumonia",
        incorrectFeedback:
          "No cumple criterios de gravedad (SpO₂ >92%, tolera vía oral, sin distrés severo); el manejo IV no está indicado.",
      },
      {
        id: "C",
        label: "C",
        text: "Solicitar radiografía de tórax y diferir antibiótico hasta obtener panel viral respiratorio.",
        distractorProfile: "delay_treatment_viral_panel",
        incorrectFeedback:
          "Fiebre alta y crépitos focales sugieren neumonía bacteriana típica; no se debe retrasar el antibiótico empírico.",
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar amoxicilina oral a dosis altas (90 mg/kg/día) y dar manejo ambulatorio con signos de alarma.",
      },
    ],
    correctOptionId: "D",
    explanation:
      "La paciente de 4 años presenta una Neumonía Adquirida en la Comunidad (NAC) típica no complicada. Clínicamente está estable (SpO2 > 92%, tolera la vía oral, sin signos de dificultad respiratoria severa). En este grupo etario, el patógeno bacteriano más frecuente es el Streptococcus pneumoniae. Las guías de práctica clínica internacionales y nacionales indican de forma unánime que el tratamiento de primera línea ambulatorio es la Amoxicilina a dosis altas (80-90 mg/kg/día) para vencer la resistencia bacteriana mediada por alteración de las PBP (Proteínas Fijadoras de Penicilina). No requiere hospitalización ni antibióticos intravenosos.\n\n¿Por qué se descartan las otras opciones?\n• Opción A (Azitromicina): Los macrólidos son de primera línea para sospecha de NAC *atípica* (Mycoplasma pneumoniae), la cual es más común en escolares mayores (>5 años) y se presenta de forma subaguda, sin fiebre tan alta y con tos seca difusa. No es el caso aquí.\n• Opción B (Ceftriaxona IV): La paciente no tiene ningún criterio de hospitalización (Saturación normal, sin tirajes graves, tolera vía oral, no luce tóxica, > 6 meses de edad). El uso indiscriminado de cefalosporinas de tercera generación promueve resistencia antimicrobiana innecesariamente.\n• Opción C (Diferir antibiótico): La presentación clínica de fiebre de 39°C de rápida instauración con crépitos localizados focalmente es clásica de neumonía bacteriana típica. Retrasar la antibiótico terapia empírica por esperar paneles virales en NAC bacteriana franca aumenta el riesgo de complicaciones (derrame pleural paraneumónico, empiema, sepsis).",
    keyPoints: [
      "Amoxicilina alta dosis es primera línea en NAC típica ambulatoria.",
      "Hospitalizar si SpO₂ <92%, distrés severo, intolerancia oral o lactante muy pequeño.",
      "Macrólidos si sospecha de neumonía atípica (escolar mayor).",
    ],
    theoryContent: `EXPLICACIÓN DEL PROFE BY DR Q.

Esta es una pregunta pilar de la pediatría ambulatoria. Evalúa tu juicio clínico para decidir quién se hospitaliza y quién se va para la casa, así como el uso racional de antibióticos frente a las NAC.

La clave no es "asustarse" por la taquipnea ni los estertores.
La clave es:
Paciente estable + > 6 meses + Fiebre alta + Foco de consolidación = Neumonía Bacteriana Típica Ambulatoria (Amoxicilina).

¿Qué está ocurriendo realmente en la fisiopatología?
El *Streptococcus pneumoniae* (Neumococo) ha colonizado el espacio alveolar del lóbulo inferior derecho, generando un exudado inflamatorio rico en neutrófilos. Esto se ausculta como crépitos. La paciente responde con fiebre y taquipnea compensatoria para mantener la oxigenación (SpO2 94%). Al no haber hipoxemia severa (<92%) ni falla respiratoria, su sistema cardiovascular y respiratorio están compensando el cuadro.
La Amoxicilina a 90 mg/kg/día logra niveles en el líquido del revestimiento epitelial pulmonar suficientes para saturar las Proteínas Fijadoras de Penicilina (PBP) del Neumococo, incluso en cepas con resistencia intermedia, destruyendo su pared celular y erradicando la infección de forma muy segura y económica.

¿Cuál es la trampa del examen?
Dos trampas clásicas:
1. Ponerte opciones con antibióticos intravenosos o de amplio espectro (Ceftriaxona - Opción B). Recuerda: ¡En pediatría, menos es más! Si no hay criterios de severidad, mándalo a casa con Amoxicilina oral.
2. Hacerte creer que es una NAC "atípica" (Opción A). Las atípicas por *Mycoplasma* son raras en < 5 años; sus síntomas son constitucionales (cefalea, mialgias), tos seca que empeora de noche, y a la auscultación se escuchan sibilancias difusas, no un foco crepitante localizado.

Perlas de examen y práctica clínica:
✅ **Etiología por edad:**
   - < 1 mes: S. agalactiae, E. coli, L. monocytogenes.
   - 1 a 3 meses: C. trachomatis, VSR, B. pertussis, S. pneumoniae.
   - 3 meses a 5 años: **Virus (VSR, parainfluenza, adenovirus)** son la causa #1 global. Si es bacteriana: **S. pneumoniae**.
   - > 5 años: M. pneumoniae, C. pneumoniae, S. pneumoniae.
✅ **Criterios de Hospitalización en NAC pediátrica:** Saturación <92%, dificultad respiratoria grave (tirajes generalizados, aleteo, quejido), intolerancia a la vía oral / deshidratación, lactante < 3 a 6 meses de edad, aspecto tóxico, falla de tratamiento ambulatorio previo.
✅ NAC Ambulatoria típica = Amoxicilina altas dosis.
✅ NAC Atípica = Macrólido (Azitromicina o Claritromicina).
✅ NAC que requiere Hospitalización = Ampicilina IV o Penicilina G IV (Ceftriaxona si hay esquema de vacunación incompleto o alta prevalencia de resistencia).

Referencias
• Pediatric Infectious Diseases Society / IDSA Guidelines for the Management of Community-Acquired Pneumonia in Infants and Children.
• Nelson Textbook of Pediatrics.`,
  },
  {
    id: "ucc-conv-2025-06-21-20",
    university: "UCC",
    examArea: "Pediatría / Urgencias / Neumología",
    topic: "Pediatría",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "pediatria", "asma_severa", "estado_asmatico"],
    statement:
      "Niño de 7 años con diagnóstico de asma moderada persistente ingresa a urgencias por exacerbación severa de 12 horas de evolución. Durante la primera hora recibió oxígeno suplementario, tres dosis de salbutamol e ipratropio inhalado con cámara espaciadora, y una dosis de metilprednisolona intravenosa. A la reevaluación persiste somnoliento, con frecuencia cardíaca 155 lpm, frecuencia respiratoria 45 rpm y SpO₂ 88% con O₂ por cánula nasal a 2 L/min. Presenta tirajes subcostales y supraclaviculares severos, con silencio auscultatorio bilateral. ¿Cuál es la conducta MÁS apropiada en este momento?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Administrar sulfato de magnesio intravenoso y mantener soporte de oxigenoterapia y broncodilatadores.",
      },
      {
        id: "B",
        label: "B",
        text: "Continuar nebulizaciones continuas con salbutamol cada 20 minutos y observar por 2 horas adicionales.",
        distractorProfile: "delay_escalation_severe_asthma",
        incorrectFeedback:
          "Hay falla respiratoria inminente (somnolencia, silencio auscultatorio, hipoxemia refractaria); retrasar la escalada terapéutica es peligroso.",
      },
      {
        id: "C",
        label: "C",
        text: "Proceder a intubación orotraqueal inmediata y ventilación mecánica invasiva sin otras medidas.",
        distractorProfile: "premature_intubation_asthma",
        incorrectFeedback:
          "Antes de intubar en asma severa refractaria se debe escalar con sulfato de magnesio IV junto con soporte ventilatorio y broncodilatadores.",
      },
      {
        id: "D",
        label: "D",
        text: "Administrar una dosis de carga de aminofilina intravenosa como broncodilatador de rescate primario.",
        distractorProfile: "aminophylline_first_line_refractory",
        incorrectFeedback:
          "La aminofilina ha sido desplazada del escalón agudo por su perfil de toxicidad y menor eficacia frente al sulfato de magnesio IV.",
      },
    ],
    correctOptionId: "A",
    explanation:
      "Estado asmático severo refractario a SABA, anticolinérgicos y corticoide sistémico: agregar sulfato de magnesio IV como terapia adyuvante antes de ventilación mecánica invasiva.\n\nEl sulfato de magnesio IV (25-75 mg/kg, máximo 2 g, en 20 minutos) relaja el músculo liso bronquial bloqueando los canales de calcio. En la crisis grave refractaria reduce la necesidad de hospitalización en UCI e intubación. Se mantienen el oxígeno, los broncodilatadores y el corticoide, y se prepara la UCI.",
    keyPoints: [
      "Asma severa refractaria: SABA + corticoide + MgSO₄ IV.",
      "Falla inminente: silencio auscultatorio, somnolencia, hipoxemia refractaria.",
      "Aminofilina no es rescate de primera línea.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nCrisis asmática grave que no responde a salbutamol, ipratropio y corticoide sistémico = sulfato de magnesio IV antes de pensar en intubar.\n\n### ¿Qué está ocurriendo realmente?\nEl niño tiene signos de amenaza vital: somnolencia, SpO2 de 88% con oxígeno, tirajes graves y tórax silencioso (casi no entra aire). La broncoconstricción es tan intensa que los broncodilatadores inhalados no llegan bien a la vía aérea distal.\n\n### ¿Por qué la opción A es la respuesta correcta?\nEl sulfato de magnesio IV (25-75 mg/kg, máximo 2 g, en 20 minutos) relaja el músculo liso bronquial bloqueando los canales de calcio. En la crisis grave refractaria reduce la necesidad de hospitalización en UCI e intubación. Se mantienen el oxígeno, los broncodilatadores y el corticoide, y se prepara la UCI.\n\n### ¿Por qué fallan las otras opciones?\n• Opción B: Hay falla respiratoria inminente (somnolencia, silencio auscultatorio, hipoxemia refractaria); retrasar la escalada terapéutica es peligroso.\n• Opción C: Antes de intubar en asma severa refractaria se debe escalar con sulfato de magnesio IV junto con soporte ventilatorio y broncodilatadores.\n• Opción D: La aminofilina ha sido desplazada del escalón agudo por su perfil de toxicidad y menor eficacia frente al sulfato de magnesio IV.\n\n### La trampa del examen\nInterpretar el 'silencio auscultatorio' como mejoría. Indica que casi no entra aire y es un signo de paro inminente.\n\n### Perlas de examen\n• La aminofilina tiene poco beneficio adicional y mucha toxicidad; ya no es de rutina.\n• La intubación en el asma es de alto riesgo (hiperinsuflación, barotrauma); se hace si hay agotamiento, deterioro de conciencia o paro.\n• PaCO2 'normal' en una crisis grave es un signo de fatiga.",
  },
  {
    id: "ucc-conv-2025-06-21-21",
    university: "UCC",
    examArea: "Pediatría / Neonatología / Infectología",
    topic: "Pediatría",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "pediatria", "meningitis_neonatal", "sepsis"],
    statement:
      "Neonato masculino de 10 días de vida, nacido a término (38 semanas) sin complicaciones perinatales documentadas, es ingresado a la unidad de cuidados intensivos neonatales por letargia profunda, fiebre de 38.8 °C, rechazo alimentario y abombamiento de la fontanela anterior. La punción lumbar revela líquido cefalorraquídeo turbio, con 1200 leucocitos/mm³ (90% polimorfonucleares), glucosa 20 mg/dL (glucemia sérica simultánea 95 mg/dL) y proteínas 180 mg/dL. A la espera de tinción de Gram y cultivos, ¿cuál es el esquema antibiótico empírico MÁS apropiado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar ceftriaxona y vancomicina intravenosa a dosis meníngeas.",
        distractorProfile: "ceftriaxone_in_neonate_kernicterus",
        incorrectFeedback:
          "La ceftriaxona está contraindicada en neonatos por riesgo de kernicterus y no cubre Listeria.",
      },
      {
        id: "B",
        label: "B",
        text: "Iniciar meropenem y aciclovir intravenoso.",
        distractorProfile: "overly_broad_empirical_without_hx",
        incorrectFeedback:
          "Los carbapenémicos no son primera línea empírica salvo brotes de BLEE. El aciclovir se añade si hay sospecha clínica de HSV.",
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar cefotaxima y clindamicina intravenosa.",
        distractorProfile: "inadequate_listeria_coverage",
        incorrectFeedback:
          "La clindamicina no cubre Listeria monocytogenes ni coliformes entéricos, patógenos clave en sepsis neonatal.",
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar ampicilina y cefotaxima (o ampicilina y gentamicina) intravenosa.",
      },
    ],
    correctOptionId: "D",
    explanation:
      "El neonato tiene una **meningitis bacteriana neonatal**: fiebre, letargia, rechazo alimentario, fontanela abombada y un LCR purulento (pleocitosis con predominio de neutrófilos, glucosa muy baja y proteínas altas). En el primer mes de vida los gérmenes más frecuentes son **Streptococcus agalactiae (grupo B), Escherichia coli y Listeria monocytogenes**.\n\nEl esquema empírico debe cubrir los tres: **ampicilina** (la única que cubre Listeria, que es resistente a todas las cefalosporinas) **más cefotaxima** (cubre E. coli y grupo B con buena penetración al sistema nervioso central). La alternativa clásica es ampicilina más gentamicina, aunque la gentamicina penetra peor al LCR.\n\n**TRAMPA DEL EXAMEN:** Elegir ceftriaxona por reflejo de urgencias de adultos. En el neonato está contraindicada: desplaza la bilirrubina de la albúmina (riesgo de kernicterus), precipita con el calcio y, además, no cubre Listeria.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en el recién nacido con meningitis, la palabra clave es Listeria: si su esquema no tiene ampicilina, el esquema está incompleto. Y la cefalosporina del neonato es la cefotaxima, no la ceftriaxona.",
    keyPoints: [
      "Patógenos neonatales: GBS, E. coli, Listeria.",
      "Esquema: ampicilina + cefotaxima o gentamicina.",
      "Ceftriaxona contraindicada en neonatos.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-22",
    university: "UCC",
    examArea: "Pediatría / Toxicología",
    topic: "Pediatría",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "pediatria", "intoxicacion", "acetaminofen", "paracetamol"],
    statement:
      "Adolescente femenina de 14 años, con peso de 50 kg, es traída a urgencias por haber ingerido 20 tabletas de acetaminofén de 500 mg (total 10 g) en un intento de suicidio hace exactamente 6 horas. Refiere náuseas leves y un episodio emético. Hemodinámicamente estable, consciente y orientada. Los niveles séricos de acetaminofén a la hora 6 post-ingesta reportan 110 µg/mL, por encima de la línea de tratamiento del nomograma de Rumack-Matthew modificado. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar N-acetilcisteína intravenosa u oral según protocolo institucional.",
      },
      {
        id: "B",
        label: "B",
        text: "Administrar una dosis de carbón activado a 1 g/kg y reevaluar niveles en 4 horas.",
        distractorProfile: "charcoal_too_late_omit_nac",
        incorrectFeedback:
          "El carbón activado tiene máxima utilidad en la primera o segunda hora; a las 6 horas no exime del antídoto si los niveles son tóxicos.",
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar N-acetilcisteína únicamente si las pruebas de función hepática (AST/ALT) muestran elevación.",
        distractorProfile: "wait_for_liver_damage_nac",
        incorrectFeedback:
          "Esperar transaminasas elevadas permite daño hepatocelular; la NAC debe iniciarse precozmente para prevenir hepatotoxicidad.",
      },
      {
        id: "D",
        label: "D",
        text: "Solicitar valoración urgente por nefrología pediátrica para inicio de hemodiálisis temprana.",
        distractorProfile: "hemodialysis_paracetamol_ineffective",
        incorrectFeedback:
          "El tratamiento estándar es N-acetilcisteína, no hemodiálisis rutinaria.",
      },
    ],
    correctOptionId: "A",
    explanation:
      "Intoxicación tóxica (200 mg/kg) con nivel a las 6 h por encima de la línea de tratamiento: iniciar N-acetilcisteína IV u oral de inmediato. La eficacia disminuye si se retrasa más allá de 8–10 horas post-ingesta.\n\nLa N-acetilcisteína repone el glutatión y es casi 100% protectora si se inicia en las primeras 8 horas tras la ingesta. Se indica cuando el nivel medido a partir de las 4 horas cae sobre la línea de tratamiento del nomograma, sin esperar laboratorios hepáticos.",
    keyPoints: [
      "Dosis tóxica única habitual: >150 mg/kg.",
      "Nomograma Rumack-Matthew guía NAC desde 4 h post-ingesta.",
      "NAC precoz previene hepatotoxicidad; no esperar transaminasas.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nNivel de acetaminofén por encima de la línea del nomograma de Rumack-Matthew = N-acetilcisteína de inmediato, sin esperar las transaminasas.\n\n### ¿Qué está ocurriendo realmente?\nEn dosis tóxicas (> 150 mg/kg, aquí unos 200 mg/kg) se saturan las vías normales y se produce más NAPQI, un metabolito tóxico que normalmente se neutraliza con glutatión. Al agotarse el glutatión, el NAPQI necrosa los hepatocitos. Las transaminasas comienzan a subir a las 24-36 horas, cuando el daño ya está en curso.\n\n### ¿Por qué la opción A es la respuesta correcta?\nLa N-acetilcisteína repone el glutatión y es casi 100% protectora si se inicia en las primeras 8 horas tras la ingesta. Se indica cuando el nivel medido a partir de las 4 horas cae sobre la línea de tratamiento del nomograma, sin esperar laboratorios hepáticos.\n\n### ¿Por qué fallan las otras opciones?\n• Opción B: El carbón activado tiene máxima utilidad en la primera o segunda hora; a las 6 horas no exime del antídoto si los niveles son tóxicos.\n• Opción C: Esperar transaminasas elevadas permite daño hepatocelular; la NAC debe iniciarse precozmente para prevenir hepatotoxicidad.\n• Opción D: El tratamiento estándar es N-acetilcisteína, no hemodiálisis rutinaria.\n\n### La trampa del examen\nEsperar a que suban las transaminasas. Cuando suben, ya hay necrosis hepática y la ventana de máxima eficacia se perdió.\n\n### Perlas de examen\n• El nomograma solo sirve para ingestas únicas con hora conocida, a partir de las 4 horas.\n• Carbón activado solo si la ingesta fue hace menos de 1-2 horas.\n• Criterios del King's College para trasplante: pH < 7.3, o INR > 6.5 + creatinina > 3.4 + encefalopatía grado III-IV.",
  },
];
