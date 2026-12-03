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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la bronquiolitis.\n\nLa clave no es el salbutamol con dexametasona.\nLa clave es:\nLactante con primer episodio de sibilancias tras cuadro viral = bronquiolitis: aspiración, oxígeno si lo necesita e hidratación.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 4 meses.\n- Rinorrea y tos.\n- Dificultad respiratoria.\n- Rechazo de la vía oral.\n- Saturación de 93 %.\n- Sibilancias y estertores.\n\nEsto corresponde a:\nBronquiolitis moderada.\n\nRecordemos el manejo:\n• Soporte.\n• Oxígeno si saturación menor de 90-92 %.\n• Hidratación (sonda o IV si no come).\n• Sin broncodilatadores, corticoides ni antibióticos de rutina.\n\nPor lo tanto:\nSe da soporte.\n\n¿Por qué la opción B es la respuesta correcta?\nEs el manejo según guías.\n\n¿Por qué fallan las otras opciones?\n- Opción A (salbutamol y dexametasona): sin beneficio.\n- Opción C (amoxicilina): sin indicación.\n- Opción D (adrenalina y alta): no corresponde.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sibilancias = broncodilatador.\"\nPero el examen exige priorizar:\nEl soporte.\nEl dato decisivo es:\nPrimer episodio a los 4 meses.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Aspirar.\n2. Oxígeno.\n3. Hidratar.\n4. Vigilar.\n5. Alarmas.\n\nPerlas de examen\n✅ VSR.\n✅ Soporte.\n✅ Sin salbutamol.\n✅ Hidratación.\n✅ Apnea.\n\nReferencias\n• AAP Clinical Practice Guideline: Bronchiolitis (2014).\n• NICE Guideline NG9: Bronchiolitis in children (2021).\n• Nelson. Tratado de pediatría.",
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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa el crup.\n\nLa clave no es el salbutamol.\nLa clave es:\nTos perruna + estridor en reposo + tirajes = crup moderado: adrenalina nebulizada + dexametasona.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 2 años.\n- Inicio nocturno.\n- Tos perruna.\n- Disfonía.\n- Estridor en reposo.\n- Tirajes.\n\nEsto corresponde a:\nLaringotraqueítis (crup) moderada.\n\nRecordemos el manejo:\n• Leve: dexametasona.\n• Moderado o grave: adrenalina + dexametasona.\n• Observar 2-4 horas tras la adrenalina.\n• Salbutamol: no sirve.\n\nPor lo tanto:\nSe da adrenalina y dexametasona.\n\n¿Por qué la opción C es la respuesta correcta?\nEs el manejo del crup moderado.\n\n¿Por qué fallan las otras opciones?\n- Opción A (alta inmediata): estridor en reposo.\n- Opción B (salbutamol): no sirve.\n- Opción D (intubar): no es el primer paso.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Dificultad respiratoria = salbutamol.\"\nPero el examen exige priorizar:\nLa vía aérea alta.\nEl dato decisivo es:\nEstridor en reposo.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Clasificar.\n2. Adrenalina.\n3. Dexametasona.\n4. Observar.\n5. Alta si mejora.\n\nPerlas de examen\n✅ Tos perruna.\n✅ Parainfluenza.\n✅ Dexametasona.\n✅ Adrenalina.\n✅ Observar.\n\nReferencias\n• Bjornson CL, Johnson DW. Croup in children. CMAJ (2013).\n• Westley Croup Score.\n• Nelson. Tratado de pediatría.",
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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la deshidratación moderada.\n\nLa clave no es el bolo IV.\nLa clave es:\nIrritable, sin lágrimas, ojos hundidos, pliegue lento y bebe con avidez = algún grado de deshidratación: plan B con SRO 50-100 mL/kg en 4 horas.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 18 meses, 11 kg.\n- Diarrea y vómito.\n- Irritable.\n- Sin lágrimas.\n- Ojos hundidos.\n- Bebe con avidez.\n- Llenado capilar normal.\n\nEsto corresponde a:\nDeshidratación moderada (plan B).\n\nRecordemos los planes:\n• A: sin deshidratación.\n• B: algún grado; SRO supervisada.\n• C: grave; líquidos IV.\n• Zinc.\n• Nunca antidiarreicos en niños.\n\nPor lo tanto:\nSe aplica plan B.\n\n¿Por qué la opción B es la respuesta correcta?\nClasifica y trata bien.\n\n¿Por qué fallan las otras opciones?\n- Opción A (bolo IV): plan C.\n- Opción C (plan A): subestima.\n- Opción D (loperamida): contraindicada.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Deshidratado = suero IV.\"\nPero el examen exige priorizar:\nLa vía oral.\nEl dato decisivo es:\nBebe con avidez.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Clasificar.\n2. SRO.\n3. Reevaluar.\n4. Zinc.\n5. Alimentación.\n\nPerlas de examen\n✅ Plan B.\n✅ 50-100 mL/kg.\n✅ 4 horas.\n✅ Sin loperamida.\n✅ Zinc.\n\nReferencias\n• OMS/UNICEF: Tratamiento de la diarrea, manual clínico (2005).\n• AIEPI. Ministerio de Salud de Colombia.\n• ESPGHAN/ESPID Guidelines for acute gastroenteritis in children (2014).",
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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la fiebre en el neonato.\n\nLa clave no es el acetaminofén y casa.\nLa clave es:\nRecién nacido menor de 28 días con fiebre = hospitalizar, estudio completo de sepsis (incluida punción lumbar) y antibióticos IV empíricos.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 25 días.\n- Fiebre de 38,6 °C.\n- Rechazo del seno.\n- Somnolencia.\n- Irritabilidad.\n- Sin foco.\n\nEsto corresponde a:\nFiebre sin foco en neonato.\n\nRecordemos el manejo:\n• Menores de 28 días: alto riesgo.\n• Hemograma, hemocultivo, urocultivo, punción.\n• Ampicilina + gentamicina o cefotaxima.\n• Aciclovir si sospecha de herpes.\n• No esperar resultados.\n\nPor lo tanto:\nSe hospitaliza con estudio y antibióticos.\n\n¿Por qué la opción C es la respuesta correcta?\nEs el manejo estándar.\n\n¿Por qué fallan las otras opciones?\n- Opción A (alta): peligroso.\n- Opción B (cefixima oral): insuficiente.\n- Opción D (esperar LCR): retrasa.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sin foco = viral.\"\nPero el examen exige priorizar:\nLa edad.\nEl dato decisivo es:\n25 días.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Hospitalizar.\n2. Cultivos.\n3. Punción.\n4. Antibióticos.\n5. Reevaluar.\n\nPerlas de examen\n✅ Menor de 28 días.\n✅ Punción lumbar.\n✅ Antibiótico IV.\n✅ No esperar.\n✅ Aciclovir.\n\nReferencias\n• AAP Clinical Practice Guideline: Evaluation and Management of Well-Appearing Febrile Infants 8 to 60 Days Old (2021).\n• Nelson. Tratado de pediatría.\n• Cloherty. Manual de neonatología.",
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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la neumonía adquirida en la comunidad.\n\nLa clave no es la azitromicina.\nLa clave es:\nNiña de 4 años con neumonía, estable, que tolera la vía oral = amoxicilina oral en dosis altas (90 mg/kg/día) en casa con signos de alarma.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 4 años, vacunada.\n- Fiebre y tos húmeda.\n- Taquipnea.\n- Saturación de 94 %.\n- Tolera vía oral.\n- Sin tirajes marcados.\n- Crépitos en una base.\n\nEsto corresponde a:\nNeumonía sin criterios de hospitalización.\n\nRecordemos el manejo:\n• Neumococo: el más frecuente.\n• Amoxicilina en dosis altas.\n• Hospitalizar: saturación menor de 90-92 %, tirajes, rechazo oral, menor de 6 meses.\n• Macrólido: atípicos en mayores de 5 años.\n\nPor lo tanto:\nSe da amoxicilina ambulatoria.\n\n¿Por qué la opción D es la respuesta correcta?\nEs la primera línea.\n\n¿Por qué fallan las otras opciones?\n- Opción A (azitromicina): no es primera línea.\n- Opción B (hospitalizar): no necesario.\n- Opción C (esperar panel viral): retrasa.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Neumonía = hospitalizar.\"\nPero el examen exige priorizar:\nLa gravedad.\nEl dato decisivo es:\nTolera vía oral y satura 94 %.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Clasificar.\n2. Amoxicilina.\n3. Alarmas.\n4. Control en 48 horas.\n5. Hospitalizar si empeora.\n\nPerlas de examen\n✅ Amoxicilina.\n✅ 90 mg/kg/día.\n✅ Neumococo.\n✅ Ambulatorio.\n✅ Alarmas.\n\nReferencias\n• IDSA/PIDS Guideline: Management of Community-Acquired Pneumonia in Infants and Children (2011).\n• AIEPI. Ministerio de Salud de Colombia.\n• Nelson. Tratado de pediatría.",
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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la crisis asmática grave.\n\nLa clave no es solo seguir con salbutamol.\nLa clave es:\nCrisis asmática que no responde a broncodilatadores y corticoide en la primera hora = sulfato de magnesio IV, manteniendo oxígeno y broncodilatadores; prepararse para soporte ventilatorio si empeora.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 7 años, asma persistente.\n- Tres dosis de salbutamol e ipratropio.\n- Corticoide IV.\n- Somnoliento.\n- Saturación de 88 %.\n- Tirajes graves.\n- Tórax silencioso.\n\nEsto corresponde a:\nCrisis asmática grave refractaria.\n\nRecordemos el manejo:\n• Oxígeno.\n• Salbutamol e ipratropio.\n• Corticoide sistémico.\n• Sulfato de magnesio IV.\n• UCI y preparar intubación.\n• Aminofilina: no es primera opción.\n\nPor lo tanto:\nSe da magnesio IV.\n\n¿Por qué la opción A es la respuesta correcta?\nEs el siguiente escalón.\n\n¿Por qué fallan las otras opciones?\n- Opción B (solo observar): retrasa.\n- Opción C (intubar sin otras medidas): no es lo primero.\n- Opción D (aminofilina primaria): no recomendada.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Más salbutamol.\"\nPero el examen exige priorizar:\nEl escalón.\nEl dato decisivo es:\nTórax silencioso tras la primera hora.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Oxígeno.\n2. Salbutamol + ipratropio.\n3. Corticoide.\n4. Magnesio.\n5. UCI.\n\nPerlas de examen\n✅ Tórax silencioso.\n✅ Magnesio.\n✅ Somnolencia.\n✅ UCI.\n✅ Sin aminofilina.\n\nReferencias\n• GINA Report (2024).\n• BTS/SIGN British Guideline on the Management of Asthma (2019).\n• Nelson. Tratado de pediatría.",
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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neonatología porque evalúa la meningitis neonatal.\n\nLa clave no es la ceftriaxona con vancomicina.\nLa clave es:\nMeningitis bacteriana en neonato = ampicilina (Listeria, EGB) + cefotaxima (o gentamicina).\n\n¿Qué está ocurriendo realmente?\nEl recién nacido presenta:\n- 10 días, a término.\n- Fiebre y letargia.\n- Rechazo alimentario.\n- Fontanela abombada.\n- LCR turbio con neutrófilos.\n- Glucosa baja y proteínas altas.\n\nEsto corresponde a:\nMeningitis bacteriana neonatal.\n\nRecordemos la enfermedad:\n• Gérmenes: EGB, E. coli, Listeria.\n• Ampicilina cubre Listeria.\n• Cefotaxima: buena penetración.\n• Ceftriaxona: evitar en neonatos (bilirrubina, calcio).\n• Duración según germen.\n\nPor lo tanto:\nSe dan ampicilina y cefotaxima.\n\n¿Por qué la opción D es la respuesta correcta?\nCubre los gérmenes neonatales.\n\n¿Por qué fallan las otras opciones?\n- Opción A (ceftriaxona + vancomicina): no cubre Listeria.\n- Opción B (meropenem + aciclovir): no es el estándar.\n- Opción C (clindamicina): no penetra.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Meningitis = ceftriaxona + vancomicina.\"\nPero el examen exige priorizar:\nLa edad.\nEl dato decisivo es:\n10 días de vida.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Cultivos.\n2. Ampicilina.\n3. Cefotaxima.\n4. Soporte.\n5. Ajustar.\n\nPerlas de examen\n✅ Listeria.\n✅ Ampicilina.\n✅ Cefotaxima.\n✅ Sin ceftriaxona.\n✅ EGB.\n\nReferencias\n• Red Book. AAP (2024).\n• Cloherty. Manual de neonatología.\n• Nelson. Tratado de pediatría.",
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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa el acetaminofén.\n\nLa clave no es esperar las transaminasas.\nLa clave es:\nNivel de acetaminofén sobre la línea del nomograma = N-acetilcisteína de inmediato.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 14 años, 50 kg.\n- 10 g (200 mg/kg).\n- 6 horas.\n- Náuseas leves.\n- Nivel de 110 sobre la línea.\n\nEsto corresponde a:\nIntoxicación por acetaminofén con indicación de antídoto.\n\nRecordemos la enfermedad:\n• Más de 150 mg/kg: tóxico.\n• Nomograma desde las 4 horas.\n• NAC: mejor antes de 8 horas.\n• Transaminasas suben tarde.\n• Psiquiatría.\n\nPor lo tanto:\nSe inicia NAC.\n\n¿Por qué la opción A es la respuesta correcta?\nEs el tratamiento.\n\n¿Por qué fallan las otras opciones?\n- Opción B (carbón y esperar): retrasa.\n- Opción C (esperar transaminasas): tarde.\n- Opción D (diálisis): no corresponde.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sin daño hepático no hay que tratar.\"\nPero el examen exige priorizar:\nEl nomograma.\nEl dato decisivo es:\nNivel sobre la línea.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Hora.\n2. Nivel.\n3. NAC.\n4. Función hepática.\n5. Psiquiatría.\n\nPerlas de examen\n✅ 150 mg/kg.\n✅ Nomograma.\n✅ NAC antes de 8 horas.\n✅ Daño tardío.\n✅ Psiquiatría.\n\nReferencias\n• Dart RC, et al. Management of Acetaminophen Poisoning: A Consensus Statement. JAMA Netw Open (2023).\n• Ministerio de Salud de Colombia: Guías para el manejo de urgencias toxicológicas.\n• Goldfrank. Toxicologic Emergencies.",
  },
];
