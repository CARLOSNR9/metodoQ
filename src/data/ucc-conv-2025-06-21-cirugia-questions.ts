import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UCC — Edición 21 jun 2025 · Bloque Cirugía General (#31–#38).
 * Banco exclusivo del examen oficial quincenal.
 */
export const UCC_CONV_2025_06_21_SURGERY_QUESTIONS: TrainingQuestion[] = [
  {
    id: "ucc-conv-2025-06-21-31",
    university: "UCC",
    examArea: "Cirugía General / Abdomen Agudo / Apendicitis",
    topic: "Cirugía General",
    difficulty: "easy",
    tags: ["ucc", "convocatoria", "2025_06_21", "cirugia", "apendicitis_aguda"],
    statement:
      "Paciente masculino de 28 años, previamente sano, consulta por dolor abdominal de 36 horas de evolución que inició en región periumbilical y migró a fosa ilíaca derecha. Refiere anorexia, náuseas y dos episodios eméticos de contenido bilioso. Al examen: regular estado general, PA 110/70 mmHg, FC 98 lpm, FR 18 rpm, temperatura 37.8 °C. Abdomen: ruidos hidroaéreos disminuidos, dolor a la palpación profunda en FID con defensa voluntaria y signo de Blumberg positivo. Murphy negativo. Leucocitos 14500/mm³ (neutrofilia 88%). Ecografía abdominal: apéndice cecal no compresible de 9 mm de diámetro, con hiperecogenicidad de la grasa periapendicular y leve líquido libre en fondo de saco de Douglas. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar antibioticoterapia intravenosa y apendicectomía laparoscópica de urgencia.",
      },
      {
        id: "B",
        label: "B",
        text: "Manejo ambulatorio con antibióticos orales y control en 48 horas.",
        distractorProfile: "manejo_ambulatorio_apendicitis",
        incorrectFeedback:
          "Apendicitis aguda confirmada con criterios clínicos, ecográficos y leucocitosis requiere manejo quirúrgico; no es adecuado el alta ambulatoria con antibióticos orales con peritonitis localizada.",
      },
      {
        id: "C",
        label: "C",
        text: "Solicitar tomografía computarizada de abdomen con contraste antes de decidir cirugía.",
        distractorProfile: "tac_innecesaria",
        incorrectFeedback:
          "La ecografía es concluyente; retrasar la cirugía para TAC no está indicado cuando la clínica y la ecografía son suficientes y hay signos de peritonitis local.",
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar antibioticoterapia intravenosa y observar evolución por 24 horas.",
        distractorProfile: "antibiotico_solo",
        incorrectFeedback:
          "El manejo exclusivo con antibióticos se reserva para casos seleccionados; aquí hay compromiso peritoneal y el tratamiento quirúrgico es la conducta estándar.",
      },
    ],
    correctOptionId: "A",
    explanation:
      "Apendicitis aguda típica (dolor migratorio, anorexia, leucocitosis, ecografía con apéndice >6 mm, grasa hiperecogénica y líquido libre): apendicectomía de urgencia, preferiblemente laparoscópica, con antibioticoterapia parenteral según protocolo.\n\nCuando el diagnóstico es claro no se necesitan más estudios: se dan antibióticos (cefalosporina + metronidazol) y se opera. La laparoscopia tiene menos infección de herida y recuperación más rápida. Retrasar la cirugía aumenta el riesgo de perforación.",
    keyPoints: [
      "Dolor migratorio a FID + anorexia + leucocitosis → apendicitis.",
      "Ecografía con apéndice no compresible >6 mm confirma diagnóstico.",
      "No retrasar cirugía para TAC si ecografía es concluyente.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía porque evalúa la apendicitis aguda.\n\nLa clave no es pedir más imágenes.\nLa clave es:\nDolor migratorio a fosa ilíaca derecha + Blumberg + leucocitosis + apéndice no compresible de 9 mm = apendicitis: antibiótico IV y apendicectomía laparoscópica.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 28 años.\n- Dolor periumbilical que migró a FID.\n- Anorexia y vómito.\n- Febrícula.\n- Blumberg positivo.\n- Leucocitos de 14.500.\n- Apéndice de 9 mm no compresible.\n\nEsto corresponde a:\nApendicitis aguda confirmada.\n\nRecordemos la enfermedad:\n• Escala de Alvarado.\n• Ecografía: más de 6 mm, no compresible.\n• TAC: si hay duda diagnóstica.\n• Antibiótico preoperatorio.\n• Laparoscopia: elección.\n\nPor lo tanto:\nSe opera.\n\n¿Por qué la opción A es la respuesta correcta?\nEs el tratamiento indicado.\n\n¿Por qué fallan las otras opciones?\n- Opción B (ambulatorio): peligroso.\n- Opción C (TAC): el diagnóstico ya está claro.\n- Opción D (observar): riesgo de perforación.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Siempre hay que hacer TAC.\"\nPero el examen exige priorizar:\nEl diagnóstico confirmado.\nEl dato decisivo es:\nApéndice no compresible.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Clínica.\n2. Ecografía.\n3. Antibiótico.\n4. Cirugía.\n5. Recuperación.\n\nPerlas de examen\n✅ Migración.\n✅ Blumberg.\n✅ Más de 6 mm.\n✅ Laparoscopia.\n✅ Alvarado.\n\nReferencias\n• WSES Jerusalem Guidelines for diagnosis and treatment of acute appendicitis (2020).\n• Sabiston. Tratado de cirugía.\n• Schwartz. Principios de cirugía.",
  },
  {
    id: "ucc-conv-2025-06-21-32",
    university: "UCC",
    examArea: "Cirugía General / Vías Biliares / Colecistitis",
    topic: "Cirugía General",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "cirugia", "colecistitis_aguda"],
    statement:
      "Mujer de 52 años, con antecedente de litiasis vesicular asintomática diagnosticada hace 3 años, consulta por dolor en hipocondrio derecho de 48 horas de evolución, irradiado a la espalda, asociado a náuseas y vómitos. Al examen: PA 130/80 mmHg, FC 110 lpm, FR 22 rpm, temperatura 38.5 °C. Abdomen: Murphy positivo, defensa a la palpación profunda en hipocondrio derecho, ruidos hidroaéreos disminuidos. Leucocitos 16800/mm³, bilirrubina total 1.2 mg/dL, amilasa normal. Ecografía: vesícula distendida, pared engrosada (5 mm), barro biliar y líquido perivesicular, sin dilatación de vía biliar. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar analgesia y antibióticos intravenosos y programar colecistectomía laparoscópica diferida a 6–8 semanas.",
        distractorProfile: "colecistectomia_diferida",
        incorrectFeedback:
          "En colecistitis aguda, la colecistectomía temprana (<72 h) está asociada a menor morbilidad que la diferida en pacientes candidatos a cirugía.",
      },
      {
        id: "B",
        label: "B",
        text: "Solicitar colangiopancreatografía retrógrada endoscópica (CPRE) y luego colecistectomía.",
        distractorProfile: "cpre_rutinaria",
        incorrectFeedback:
          "La CPRE está indicada con coledocolitiasis o colangitis; aquí no hay dilatación de vía biliar ni hiperbilirrubinemia.",
      },
      {
        id: "C",
        label: "C",
        text: "Manejo con analgesia y antieméticos, sin antibióticos, y alta programada con colecistectomía electiva en 4 semanas.",
        distractorProfile: "analgesia_sin_antibioticos",
        incorrectFeedback:
          "La colecistitis aguda es un proceso infeccioso-inflamatorio; el manejo sin antibióticos aumenta riesgo de perforación o absceso.",
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar antibioticoterapia intravenosa, analgesia y colecistectomía laparoscópica temprana (dentro de las 72 horas).",
      },
    ],
    correctOptionId: "D",
    explanation:
      "Colecistitis aguda (Murphy positivo, fiebre, leucocitosis, pared vesicular engrosada, líquido perivesicular): ATB IV, analgesia, ayuno y colecistectomía laparoscópica temprana dentro de las primeras 72 horas.\n\nLas Guías de Tokio y varios ensayos clínicos muestran que la colecistectomía temprana (idealmente en las primeras 72 horas, aceptable hasta 7 días) tiene menos complicaciones totales, menos días de hospitalización y evita reingresos por nuevos episodios, frente a esperar 6-8 semanas.",
    keyPoints: [
      "Colecistitis aguda: clínica + ecografía (Murphy, pared >4 mm, líquido perivesicular).",
      "ATB IV + colecistectomía temprana (<72 h).",
      "CPRE solo si coledocolitiasis o colangitis.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía porque evalúa la colecistitis aguda.\n\nLa clave no es esperar 6-8 semanas.\nLa clave es:\nColecistitis aguda = antibiótico, analgesia y colecistectomía laparoscópica temprana (en las primeras 72 horas, hasta 7 días).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 52 años con litiasis.\n- Dolor en hipocondrio derecho de 48 horas.\n- Fiebre.\n- Murphy positivo.\n- Leucocitosis.\n- Pared engrosada y líquido perivesicular.\n- Vía biliar normal.\n\nEsto corresponde a:\nColecistitis aguda litiásica.\n\nRecordemos el manejo:\n• Tokio: diagnóstico y gravedad.\n• Cirugía temprana: menos estancia y complicaciones.\n• CPRE: solo si hay coledocolitiasis o colangitis.\n• Colecistostomía: pacientes muy graves.\n\nPor lo tanto:\nSe opera temprano.\n\n¿Por qué la opción D es la respuesta correcta?\nEs el manejo recomendado.\n\n¿Por qué fallan las otras opciones?\n- Opción A (diferida): más recurrencias.\n- Opción B (CPRE): sin indicación.\n- Opción C (sin antibióticos y alta): incorrecto.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que enfriar la vesícula.\"\nPero el examen exige priorizar:\nLa cirugía temprana.\nEl dato decisivo es:\n48 horas de evolución.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Ecografía.\n2. Antibiótico.\n3. Analgesia.\n4. Colecistectomía temprana.\n5. Alta.\n\nPerlas de examen\n✅ Murphy.\n✅ Pared de más de 4 mm.\n✅ 72 horas.\n✅ Laparoscopia.\n✅ Tokio.\n\nReferencias\n• Tokyo Guidelines 2018: management of acute cholecystitis.\n• WSES Guidelines on acute calculous cholecystitis (2020).\n• Sabiston. Tratado de cirugía.",
  },
  {
    id: "ucc-conv-2025-06-21-33",
    university: "UCC",
    examArea: "Cirugía General / Abdomen Agudo / Obstrucción Intestinal",
    topic: "Cirugía General",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "cirugia", "obstruccion_intestinal"],
    statement:
      "Paciente femenina de 68 años, con antecedente de histerectomía por miomatosis hace 10 años, consulta por dolor abdominal tipo cólico de 3 días, distensión abdominal y ausencia de deposiciones y flatos en 48 horas. Refiere náuseas y vómitos de contenido fecaloideo. Al examen: PA 100/60 mmHg, FC 115 lpm, FR 24 rpm, temperatura 38.1 °C. Abdomen distendido, timpánico, ruidos hidroaéreos aumentados con tonos metálicos, dolor difuso, defensa involuntaria en cuadrantes inferiores. Leucocitos 18000/mm³. Radiografía de abdomen: niveles hidroaéreos en asas delgadas, ausencia de gas en colon. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar manejo conservador con sonda nasogástrica, líquidos intravenosos y enemas de solución salina.",
        distractorProfile: "enemas_en_obstruccion_mecanica",
        incorrectFeedback:
          "Los enemas están contraindicados en obstrucción mecánica completa con peritonismo; pueden precipitar perforación.",
      },
      {
        id: "B",
        label: "B",
        text: "Realizar laparotomía exploratoria de urgencia sin medidas de descompresión previas.",
        distractorProfile: "laparotomia_sin_manejo_previo",
        incorrectFeedback:
          "Antes de cirugía debe colocarse SNG y reanimar con líquidos, salvo perforación o isquemia con inestabilidad extrema.",
      },
      {
        id: "C",
        label: "C",
        text: "Colocar sonda nasogástrica, iniciar líquidos intravenosos, antibioticoterapia y valorar cirugía ante obstrucción mecánica completa con signos de alarma.",
      },
      {
        id: "D",
        label: "D",
        text: "Administrar laxantes orales y observar evolución por 24 horas.",
        distractorProfile: "laxantes_en_obstruccion",
        incorrectFeedback:
          "Los laxantes están contraindicados en obstrucción mecánica; hay peritonismo y leucocitosis que sugieren complicación.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía porque evalúa la obstrucción intestinal complicada.\n\nLa clave no es el manejo conservador puro.\nLa clave es:\nObstrucción de intestino delgado por bridas con fiebre, taquicardia, leucocitosis y defensa involuntaria = signos de estrangulación: sonda, líquidos, antibiótico y cirugía.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Cirugía abdominal previa.\n- Dolor cólico y distensión.\n- Sin flatos.\n- Vómito fecaloide.\n- Fiebre y taquicardia.\n- Defensa involuntaria.\n- Leucocitos de 18.000.\n\nEsto corresponde a:\nObstrucción intestinal con signos de compromiso.\n\nRecordemos la enfermedad:\n• Bridas: causa más frecuente.\n• Sin complicación: manejo conservador.\n• Signos de alarma: fiebre, taquicardia, peritonismo, leucocitosis, lactato.\n• Con alarma: cirugía.\n\nPor lo tanto:\nSe estabiliza y se opera.\n\n¿Por qué la opción C es la respuesta correcta?\nEstabiliza y reconoce la indicación quirúrgica.\n\n¿Por qué fallan las otras opciones?\n- Opción A (solo conservador): ignora las alarmas.\n- Opción B (cirugía sin descompresión): riesgo de aspiración.\n- Opción D (laxantes): contraindicados.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Bridas = conservador.\"\nPero el examen exige priorizar:\nLos signos de estrangulación.\nEl dato decisivo es:\nDefensa involuntaria con fiebre.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sonda.\n2. Líquidos.\n3. Antibiótico.\n4. Cirugía.\n5. Viabilidad.\n\nPerlas de examen\n✅ Bridas.\n✅ Vómito fecaloide.\n✅ Estrangulación.\n✅ Sonda.\n✅ Sin laxantes.\n\nReferencias\n• Bologna Guidelines for Adhesive Small Bowel Obstruction (2017).\n• Sabiston. Tratado de cirugía.\n• Schwartz. Principios de cirugía.",
    correctOptionId: "C",
    explanation:
      "La paciente tiene una **obstrucción intestinal mecánica** (dolor cólico, distensión, ausencia de deposiciones y flatos, **vómito fecaloide**, niveles hidroaéreos en intestino delgado sin gas en colon). La causa más probable son **bridas** por la histerectomía previa.\n\nAdemás tiene **signos de alarma de estrangulación**: fiebre, taquicardia, **defensa involuntaria** y leucocitosis de 18.000. Eso sugiere isquemia intestinal, que obliga a cirugía.\n\nManejo:\n1. **Sonda nasogástrica** para descomprimir y evitar la aspiración.\n2. **Líquidos IV** y corrección de electrolitos.\n3. **Antibiótico** por la posible translocación bacteriana o perforación.\n4. **Valoración quirúrgica urgente**: con signos de estrangulación no se intenta manejo conservador prolongado.\n\n**TRAMPA DEL EXAMEN:** Usar enemas o laxantes. En la obstrucción mecánica completa aumentan la presión sobre un intestino que puede estar isquémico y favorecen la perforación.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., obstrucción con fiebre, taquicardia y defensa es una obstrucción que se está estrangulando. Sonda, líquidos, antibiótico y cirujano ya; no espere a que el intestino se perfore.",
    keyPoints: [
      "Obstrucción mecánica + peritonismo + leucocitosis → sospecha de estrangulación.",
      "SNG + líquidos IV + ATB; cirugía si alarma o no resolución.",
      "No enemas ni laxantes en obstrucción completa.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-34",
    university: "UCC",
    examArea: "Cirugía General / Hemorragia Digestiva / Hemorragia Digestiva Baja",
    topic: "Cirugía General",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "cirugia", "hemorragia_digestiva_baja"],
    statement:
      "Paciente masculino de 72 años, con antecedente de hipertensión y enfermedad diverticular, consulta por rectorragia de 4 horas con dos episodios de sangrado abundante (~300 mL), mareo y sudoración. Al examen: PA 90/60 mmHg, FC 120 lpm, FR 22 rpm, SpO₂ 95%. Abdomen blando, no doloroso, ruidos presentes. Tacto rectal: sangre roja sin masas. Hemoglobina 8.5 g/dL, hematocrito 25%, plaquetas 250000/mm³, INR 1.1. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Realizar colonoscopia de urgencia sin estabilización previa para identificar el punto de sangrado.",
        distractorProfile: "colonoscopia_sin_estabilizacion",
        incorrectFeedback:
          "La colonoscopia urgente está contraindicada en inestabilidad hemodinámica; primero estabilizar con accesos IV, líquidos y transfusión.",
      },
      {
        id: "B",
        label: "B",
        text: "Iniciar endoscopia digestiva alta como primera línea diagnóstica.",
        distractorProfile: "endoscopia_alta_primera",
        incorrectFeedback:
          "La rectorragia masiva sugiere origen colónico; tras estabilización, colonoscopia o angioembolización según disponibilidad.",
      },
      {
        id: "C",
        label: "C",
        text: "Solicitar tomografía computarizada de abdomen y pelvis con contraste antes de cualquier intervención.",
        distractorProfile: "tac_antes_estabilizacion",
        incorrectFeedback:
          "La TAC no debe retrasar la reanimación en sangrado activo con hipotensión.",
      },
      {
        id: "D",
        label: "D",
        text: "Establecer dos accesos venosos, iniciar reanimación con líquidos y transfusión según necesidad, y preparar colonoscopia urgente o angioembolización.",
      },
    ],
    correctOptionId: "D",
    explanation:
      "Hemorragia digestiva baja masiva con inestabilidad hemodinámica: resucitación con dos accesos IV, cristaloides y transfusión, corrección de coagulopatía si existe, luego colonoscopia urgente o angioembolización según estabilidad y disponibilidad.\n\nSe canalizan dos vías periféricas gruesas, se dan cristaloides con prudencia y se transfunden glóbulos rojos (meta habitual de Hb ≥ 7 g/dL, o más alta si hay cardiopatía). Estabilizado, se hace colonoscopia urgente tras preparación rápida o, si sigue sangrando activamente e inestable, angiotomografía y embolización.",
    keyPoints: [
      "HDB masiva: estabilización hemodinámica primero.",
      "Colonoscopia urgente o angioembolización tras resucitación.",
      "No retrasar reanimación por TAC o endoscopia alta de rutina.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía porque evalúa la hemorragia digestiva baja.\n\nLa clave no es la colonoscopia sin estabilizar.\nLa clave es:\nHemorragia baja con inestabilidad = reanimación con dos accesos y transfusión; luego colonoscopia urgente o angioembolización.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 72 años.\n- Enfermedad diverticular.\n- Rectorragia abundante.\n- Hipotensión y taquicardia.\n- Hb de 8,5.\n\nEsto corresponde a:\nHemorragia diverticular.\n\nRecordemos el manejo:\n• Primero reanimar.\n• Hemorragia baja masiva: descartar origen alto.\n• Colonoscopia tras preparación.\n• Angio-TAC si persiste.\n• Embolización o cirugía.\n\nPor lo tanto:\nSe reanima y se prepara estudio.\n\n¿Por qué la opción D es la respuesta correcta?\nPrioriza la reanimación.\n\n¿Por qué fallan las otras opciones?\n- Opción A (sin estabilizar): peligroso.\n- Opción B (endoscopia alta primera): no es primera línea aquí.\n- Opción C (TAC antes de reanimar): retrasa.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Primero hay que ver dónde sangra.\"\nPero el examen exige priorizar:\nLa reanimación.\nEl dato decisivo es:\nHipotensión.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Accesos.\n2. Líquidos.\n3. Sangre.\n4. Colonoscopia.\n5. Angiografía.\n\nPerlas de examen\n✅ Divertículos.\n✅ Reanimar.\n✅ Colonoscopia.\n✅ Angioembolización.\n✅ Ancianos.\n\nReferencias\n• ACG Clinical Guideline: Management of Patients With Acute Lower Gastrointestinal Bleeding (2023).\n• Sabiston. Tratado de cirugía.\n• Sleisenger y Fordtran. Enfermedades gastrointestinales y hepáticas.",
  },
  {
    id: "ucc-conv-2025-06-21-35",
    university: "UCC",
    examArea: "Cirugía General / Trauma / Abdomen Cerrado",
    topic: "Cirugía General",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "cirugia", "trauma_abdominal_cerrado"],
    statement:
      "Hombre de 34 años, sin antecedentes, involucrado en accidente de tránsito (impacto frontal contra volante) hace 2 horas. Refiere dolor abdominal difuso, sin pérdida de conciencia. Al examen: PA 140/85 mmHg, FC 95 lpm, FR 20 rpm, SpO₂ 98%. Abdomen: dolor en hipocondrios, defensa leve, ruidos hidroaéreos disminuidos. FAST: positivo con líquido libre en espacio de Morrison (3 mm) y en Douglas, sin derrame pericárdico. Hemoglobina 13.5 g/dL, hematocrito 40%. Permanece hemodinámicamente estable durante 2 horas de observación con reanimación con cristaloides. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Mantener monitoreo hemodinámico estricto y realizar TAC de abdomen y pelvis con contraste para caracterizar la lesión, con manejo no operatorio si no hay sangrado activo.",
      },
      {
        id: "B",
        label: "B",
        text: "Realizar laparotomía exploratoria inmediata por FAST positivo.",
        distractorProfile: "laparotomia_todos_fast_positivo",
        incorrectFeedback:
          "Un FAST positivo en un paciente hemodinámicamente estable no obliga a la laparotomía: se caracteriza la lesión con tomografía, y muchas lesiones de órganos sólidos se manejan sin cirugía.",
      },
      {
        id: "C",
        label: "C",
        text: "Repetir FAST inmediatamente y si persiste positivo, realizar laparotomía.",
        distractorProfile: "repetir_fast_sin_reevaluar",
        incorrectFeedback:
          "Repetir el FAST no define qué órgano está lesionado ni su gravedad. En el paciente estable el estudio indicado es la tomografía; la laparotomía se reserva para la inestabilidad o la peritonitis.",
      },
      {
        id: "D",
        label: "D",
        text: "Dar de alta con analgesia y control ambulatorio en 24 horas, dado que la hemoglobina es normal.",
        distractorProfile: "tac_obligatoria_estable",
        incorrectFeedback:
          "Un FAST positivo tras un trauma de alta energía indica sangrado intraabdominal de causa aún no definida, que puede progresar. La hemoglobina inicial puede ser normal aunque haya sangrado; el paciente se hospitaliza y se estudia con tomografía.",
      },
    ],
    correctOptionId: "A",
    explanation:
      "Trauma abdominal cerrado de alta energía con **FAST positivo** (líquido en el espacio de Morrison y en el Douglas), pero el paciente está **hemodinámicamente normal** y se mantiene estable tras 2 horas de observación con reanimación.\n\nSegún ATLS, la conducta depende de la estabilidad:\n- **Inestable con FAST positivo**: laparotomía inmediata.\n- **Estable con FAST positivo**: **tomografía de abdomen y pelvis con contraste** para identificar la lesión (hígado, bazo, víscera hueca) y su grado, con **monitoreo hemodinámico estricto**. La mayoría de las lesiones de órganos sólidos en pacientes estables se manejan sin cirugía (observación, angioembolización si hay sangrado activo).\n\nSe opera si aparecen inestabilidad, peritonitis, aire libre o sangrado activo que no se controla.\n\n**TRAMPA DEL EXAMEN:** Pensar que un FAST positivo obliga a operar. En el paciente estable, el FAST positivo indica tomografía, no laparotomía.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en el trauma abdominal la estabilidad decide: inestable con FAST positivo va al quirófano; estable con FAST positivo va al tomógrafo, con monitoreo estricto.",
    keyPoints: [
      "FAST positivo + estable ≠ laparotomía automática.",
      "Estable con FAST positivo: TAC de abdomen y pelvis con contraste y monitoreo estricto.",
      "Cirugía si inestabilidad hemodinámica o peritonitis.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de trauma porque evalúa el FAST positivo en paciente estable.\n\nLa clave no es la laparotomía inmediata.\nLa clave es:\nFAST positivo en paciente estable = TAC con contraste para definir la lesión y manejo no operatorio si no hay sangrado activo.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Trauma abdominal cerrado.\n- Dolor en hipocondrios.\n- Presión normal.\n- FAST con poco líquido.\n- Hb normal.\n- Estable por 2 horas.\n\nEsto corresponde a:\nTrauma abdominal cerrado estable.\n\nRecordemos el manejo:\n• Inestable + FAST positivo: laparotomía.\n• Estable + FAST positivo: TAC.\n• Hígado y bazo: manejo no operatorio en estables.\n• Angioembolización si hay extravasación.\n• Vigilancia estrecha.\n\nPor lo tanto:\nSe hace TAC.\n\n¿Por qué la opción A es la respuesta correcta?\nEs el manejo del estable.\n\n¿Por qué fallan las otras opciones?\n- Opción B (laparotomía): no indicada en estable.\n- Opción C (repetir FAST y operar): incorrecto.\n- Opción D (alta): peligroso.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"FAST positivo = cirugía.\"\nPero el examen exige priorizar:\nLa estabilidad.\nEl dato decisivo es:\nEstable 2 horas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. ABC.\n2. FAST.\n3. Estabilidad.\n4. TAC.\n5. No operatorio.\n\nPerlas de examen\n✅ Estable: TAC.\n✅ Inestable: cirugía.\n✅ Morrison.\n✅ No operatorio.\n✅ Embolización.\n\nReferencias\n• ATLS. American College of Surgeons (10.ª ed.).\n• WSES Guidelines: Splenic trauma (2017) y Liver trauma (2020).\n• Mattox KL, Moore EE, Feliciano DV. Trauma.",
  },
  {
    id: "ucc-conv-2025-06-21-36",
    university: "UCC",
    examArea: "Cirugía General / Pared Abdominal / Hernias",
    topic: "Cirugía General",
    difficulty: "easy",
    tags: ["ucc", "convocatoria", "2025_06_21", "cirugia", "hernia_estrangulada"],
    statement:
      "Paciente masculino de 60 años, con hernia inguinal derecha reductible de larga evolución, consulta por dolor intenso en región inguinal derecha de 6 horas, náuseas, vómitos y distensión abdominal. La hernia no se reduce. Al examen: PA 110/70 mmHg, FC 110 lpm, FR 22 rpm, temperatura 38.0 °C. Masa inguinal derecha de 5 cm, tensa, dolorosa, no reductible, con cambios de coloración en piel suprayacente. Abdomen distendido, ruidos disminuidos, defensa en hemiabdomen derecho. Leucocitos 16000/mm³. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Intentar reducción manual de la hernia bajo sedación y observación clínica.",
        distractorProfile: "reduccion_ciega_estrangulada",
        incorrectFeedback:
          "La reducción ciega con signos de estrangulación puede ocasionar reducción en masa o perforación; está contraindicada.",
      },
      {
        id: "B",
        label: "B",
        text: "Realizar herniorrafia de urgencia, evaluar viabilidad del intestino y resecar si hay necrosis.",
      },
      {
        id: "C",
        label: "C",
        text: "Manejo expectante con analgesia y antibióticos, programar herniorrafia electiva en 8 semanas.",
        distractorProfile: "manejo_expectante_hernia",
        incorrectFeedback:
          "Hernia con estrangulación y peritonitis es urgencia quirúrgica; el manejo expectante aumenta riesgo de perforación y sepsis.",
      },
      {
        id: "D",
        label: "D",
        text: "Realizar herniorrafia sin exploración de la viabilidad intestinal si el paciente está estable.",
        distractorProfile: "herniorrafia_sin_explorar_viabilidad",
        incorrectFeedback:
          "En hernia estrangulada es obligatorio explorar viabilidad intestinal; dejar tejido necrótico conlleva perforación postoperatoria.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía porque evalúa la hernia estrangulada.\n\nLa clave no es reducir la hernia.\nLa clave es:\nHernia irreductible con dolor, fiebre, cambios en la piel y obstrucción = estrangulación: cirugía urgente con evaluación de la viabilidad intestinal.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Hernia inguinal conocida.\n- Dolor de 6 horas.\n- No se reduce.\n- Piel con cambios de color.\n- Fiebre y taquicardia.\n- Distensión y vómito.\n\nEsto corresponde a:\nHernia inguinal estrangulada.\n\nRecordemos la enfermedad:\n• Incarcerada: no se reduce.\n• Estrangulada: compromiso vascular.\n• Signos: fiebre, eritema, leucocitosis, peritonitis.\n• No reducir si hay estrangulación.\n• Resecar si hay necrosis.\n\nPor lo tanto:\nSe opera de urgencia.\n\n¿Por qué la opción B es la respuesta correcta?\nIncluye la evaluación del intestino.\n\n¿Por qué fallan las otras opciones?\n- Opción A (reducir): puede reducir intestino muerto.\n- Opción C (esperar): mortal.\n- Opción D (sin revisar intestino): peligroso.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que intentar reducir.\"\nPero el examen exige priorizar:\nLos signos de estrangulación.\nEl dato decisivo es:\nCambios en la piel.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer.\n2. Líquidos.\n3. Antibiótico.\n4. Cirugía.\n5. Resecar si hay necrosis.\n\nPerlas de examen\n✅ Estrangulada.\n✅ No reducir.\n✅ Viabilidad.\n✅ Resección.\n✅ Urgencia.\n\nReferencias\n• HerniaSurge Group: International guidelines for groin hernia management (2018).\n• WSES Guidelines: emergency repair of complicated abdominal wall hernias (2017).\n• Sabiston. Tratado de cirugía.",
    correctOptionId: "B",
    explanation:
      "Hernia inguinal que **ya no se reduce**, con dolor intenso, **cambios de coloración en la piel**, signos de obstrucción (náuseas, vómito, distensión), fiebre, taquicardia, **defensa** y leucocitosis: es una **hernia estrangulada**, es decir, el contenido herniado tiene compromiso de su irrigación.\n\nEs una **urgencia quirúrgica**:\n- Reanimación con líquidos, sonda nasogástrica y antibiótico.\n- **Herniorrafia urgente** con **exploración del contenido**: se evalúa la viabilidad del intestino (color, peristalsis, pulso del mesenterio) y se **reseca** si hay necrosis.\n\nDiferencias clave:\n- **Hernia encarcelada**: no se reduce, pero sin signos de isquemia; puede intentarse reducción suave en algunos casos.\n- **Hernia estrangulada**: con signos de isquemia o toxicidad; **la reducción manual está contraindicada**, porque se podría devolver al abdomen un intestino necrótico.\n\n**TRAMPA DEL EXAMEN:** Intentar reducir la hernia bajo sedación. Con signos de estrangulación, reducirla puede meter al abdomen un asa necrótica que luego se perfora.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., hernia que no entra, con piel roja, fiebre y abdomen tenso: está estrangulada. No la empuje; llévela al quirófano y mire el intestino.",
    keyPoints: [
      "Hernia estrangulada: no reductible + dolor + cambios cutáneos + peritonismo.",
      "Cirugía urgente + explorar viabilidad intestinal.",
      "Reducción manual contraindicada.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-37",
    university: "UCC",
    examArea: "Cirugía General / Páncreas / Pancreatitis Aguda",
    topic: "Cirugía General",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "cirugia", "pancreatitis_aguda"],
    statement:
      "Paciente femenina de 45 años, con antecedente de litiasis vesicular, consulta por dolor epigástrico e hipocondrio izquierdo de inicio súbito hace 24 horas, irradiado a la espalda, con náuseas y vómitos tras ingesta grasosa. Al examen: PA 140/90 mmHg, FC 115 lpm, FR 24 rpm, temperatura 38.2 °C. Abdomen: dolor en epigastrio y flanco izquierdo, defensa leve, Murphy negativo. Leucocitos 17000/mm³, amilasa 950 U/L, lipasa 1200 U/L, glucosa 140 mg/dL, BUN 25 mg/dL. TAC: páncreas aumentado de tamaño con necrosis en cola (30%), líquido peripancreático, sin gas en retroperitoneo. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar antibioticoterapia de amplio espectro profiláctica y CPRE urgente.",
        distractorProfile: "antibiotico_profilactico_y_ercp",
        incorrectFeedback:
          "Los antibióticos profilácticos no están indicados de rutina; la CPRE urgente solo si hay colangitis o coledocolitiasis obstructiva.",
      },
      {
        id: "B",
        label: "B",
        text: "Iniciar restricción hídrica agresiva y analgesia, y programar colecistectomía en el mismo ingreso.",
        distractorProfile: "restriccion_hidrica_y_cirugia_precoz",
        incorrectFeedback:
          "La restricción hídrica está contraindicada: la pancreatitis secuestra líquido y la hipovolemia empeora la necrosis. Se reponen cristaloides guiados por metas. La colecistectomía se difiere hasta que se resuelvan las colecciones.",
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar reanimación hídrica con cristaloides guiada por metas, analgesia, ayuno con nutrición enteral temprana según tolerancia, monitorización en cuidados intermedios y reevaluar antibióticos según evolución.",
      },
      {
        id: "D",
        label: "D",
        text: "Realizar laparotomía exploratoria para drenaje de necrosis y colecistectomía inmediata.",
        distractorProfile: "laparotomia_necrosis_no_infectada",
        incorrectFeedback:
          "La cirugía temprana en necrosis estéril no está indicada; el manejo es médico con líquidos, analgesia y soporte.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía porque evalúa la pancreatitis necrotizante.\n\nLa clave no son los antibióticos profilácticos.\nLa clave es:\nPancreatitis biliar con necrosis estéril = líquidos guiados, analgesia, nutrición enteral temprana y vigilancia; sin antibióticos profilácticos ni cirugía temprana.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Litiasis.\n- Dolor epigástrico a la espalda.\n- Lipasa de 1.200.\n- Necrosis del 30 % en cola.\n- Sin gas retroperitoneal.\n\nEsto corresponde a:\nPancreatitis aguda biliar necrotizante.\n\nRecordemos el manejo:\n• Lactato de Ringer, moderado.\n• Nutrición enteral temprana.\n• Antibióticos: solo si hay necrosis infectada.\n• CPRE: si colangitis u obstrucción.\n• Intervención en necrosis: tardía (más de 4 semanas) y escalonada.\n\nPor lo tanto:\nSe da soporte.\n\n¿Por qué la opción C es la respuesta correcta?\nEs el manejo actual.\n\n¿Por qué fallan las otras opciones?\n- Opción A (antibiótico profiláctico y CPRE): sin indicación.\n- Opción B (restricción hídrica): falso.\n- Opción D (laparotomía temprana): aumenta mortalidad.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Necrosis = antibióticos.\"\nPero el examen exige priorizar:\nLa necrosis estéril.\nEl dato decisivo es:\nSin gas retroperitoneal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Líquidos.\n2. Analgesia.\n3. Nutrición enteral.\n4. Vigilancia.\n5. Colecistectomía diferida.\n\nPerlas de examen\n✅ Sin antibiótico profiláctico.\n✅ Enteral.\n✅ Gas: infección.\n✅ Intervención tardía.\n✅ Ringer.\n\nReferencias\n• ACG Guideline: Management of Acute Pancreatitis (2024).\n• IAP/APA Evidence-based guidelines for the management of acute pancreatitis (2013).\n• Sabiston. Tratado de cirugía.",
    correctOptionId: "C",
    explanation:
      "Dolor epigástrico irradiado a la espalda, con **lipasa más de 3 veces el valor normal** y antecedente de cálculos biliares: **pancreatitis aguda biliar**. La tomografía muestra **necrosis del 30 %**, una complicación local que la clasifica al menos como **moderadamente grave** (será grave si aparece falla orgánica persistente más de 48 horas).\n\nManejo inicial:\n- **Reanimación con cristaloides** (preferiblemente lactato de Ringer) **guiada por metas** (frecuencia cardíaca, diuresis, BUN). Desde el estudio WATERFALL (2022) se prefiere una reanimación moderada sobre la \"agresiva\", que aumentó la sobrecarga sin mejorar el pronóstico.\n- **Analgesia** adecuada y **nutrición enteral temprana** en cuanto se tolere.\n- **Monitoreo** en cuidados intermedios o UCI.\n- **Antibióticos solo si se sospecha necrosis infectada** (gas en la tomografía, deterioro clínico). No se dan como profilaxis.\n- **CPRE solo si hay colangitis** u obstrucción biliar persistente.\n- La **colecistectomía** se difiere hasta que se resuelvan las colecciones.\n\n**TRAMPA DEL EXAMEN:** Dar antibiótico profiláctico por la necrosis. En la necrosis estéril no previene infecciones y favorece la resistencia.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en la pancreatitis con necrosis: líquidos bien dosificados, analgesia, comida por la boca o sonda pronto y vigilancia estrecha. Antibiótico solo si la necrosis se infecta, y CPRE solo si hay colangitis.",
    keyPoints: [
      "Pancreatitis con necrosis: cristaloides guiados por metas + analgesia + nutrición enteral temprana.",
      "ATB solo si necrosis infectada; CPRE si colangitis.",
      "No cirugía precoz en necrosis estéril.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-38",
    university: "UCC",
    examArea: "Cirugía General / Vías Biliares / Cólico Biliar vs Colecistitis",
    topic: "Cirugía General",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "cirugia", "colico_biliar_colecistitis"],
    statement:
      "Paciente femenina de 35 años, con litiasis vesicular conocida, consulta por dolor en hipocondrio derecho de 4 horas, tipo cólico, irradiado a la espalda, sin fiebre ni vómitos. El dolor cede parcialmente con analgesia. Al examen: PA 120/80 mmHg, FC 80 lpm, FR 18 rpm, temperatura 36.8 °C. Abdomen: dolor superficial en hipocondrio derecho, sin defensa, Murphy negativo. Leucocitos 8500/mm³, bilirrubina y amilasa normales. Ecografía: litos móviles, pared fina (2 mm), sin líquido perivesicular. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar antibioticoterapia intravenosa y programar colecistectomía en el mismo ingreso.",
        distractorProfile: "antibioticos_en_colico",
        incorrectFeedback:
          "En cólico biliar simple no hay inflamación ni infección; no se requieren antibióticos ni colecistectomía de urgencia.",
      },
      {
        id: "B",
        label: "B",
        text: "Manejo con analgesia y alta con indicación de colecistectomía laparoscópica electiva en 4–6 semanas.",
      },
      {
        id: "C",
        label: "C",
        text: "Solicitar CPRE y luego decidir conducta.",
        distractorProfile: "cpre_colico",
        incorrectFeedback:
          "La CPRE solo está indicada con coledocolitiasis o colangitis; aquí no hay dilatación de vía biliar ni hiperbilirrubinemia.",
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar antibióticos, analgesia y colecistectomía diferida a 8 semanas.",
        distractorProfile: "antibioticos_y_diferida",
        incorrectFeedback:
          "En cólico simple no hay indicación de antibióticos; la colecistectomía es electiva temprana (4–6 semanas), no diferida por inflamación aguda inexistente.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "Paciente con cálculos conocidos, dolor tipo cólico en hipocondrio derecho de pocas horas que **cede con analgesia**, **sin fiebre**, **Murphy negativo**, **leucocitos normales** y ecografía con **pared vesicular fina sin líquido perivesicular**: es un **cólico biliar simple**. El cálculo obstruye de forma transitoria el conducto cístico, sin inflamación ni infección.\n\nManejo:\n- **Analgesia** (AINE, como diclofenaco o ketorolaco).\n- **Alta** con indicaciones de alarma: fiebre, dolor que no cede más de 6 horas, ictericia, orina oscura.\n- **Colecistectomía laparoscópica electiva**, porque los cólicos recurren y pueden complicarse (colecistitis, coledocolitiasis, pancreatitis).\n\nNo requiere antibiótico ni CPRE: no hay infección, la bilirrubina es normal y la vía biliar no está dilatada.\n\n**TRAMPA DEL EXAMEN:** Confundirlo con colecistitis. La colecistitis da dolor de más de 6 horas, fiebre, Murphy positivo, leucocitosis y pared engrosada con líquido perivesicular.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., cólico biliar es dolor que se va; colecistitis es dolor que se queda, con fiebre y Murphy. El cólico se va para la casa con analgesia y cita para cirugía.",
    keyPoints: [
      "Cólico biliar: sin fiebre, Murphy negativo, pared fina, leucocitos normales.",
      "Analgesia + colecistectomía electiva (4–6 semanas).",
      "No ATB ni CPRE en cólico simple.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía porque evalúa el cólico biliar.\n\nLa clave no son los antibióticos.\nLa clave es:\nDolor biliar que cede, sin fiebre, sin Murphy, sin leucocitosis y pared fina = cólico biliar: analgesia y colecistectomía electiva.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 35 años con litiasis.\n- Dolor cólico de 4 horas.\n- Cede con analgesia.\n- Sin fiebre.\n- Murphy negativo.\n- Leucocitos normales.\n- Pared fina.\n\nEsto corresponde a:\nCólico biliar no complicado.\n\nRecordemos la diferencia:\n• Cólico: menos de 6 horas, sin inflamación.\n• Colecistitis: más de 6 horas, fiebre, Murphy, pared gruesa.\n• Coledocolitiasis: ictericia.\n• Cólico: colecistectomía electiva.\n\nPor lo tanto:\nSe da analgesia y se programa cirugía.\n\n¿Por qué la opción B es la respuesta correcta?\nEs la conducta indicada.\n\n¿Por qué fallan las otras opciones?\n- Opción A (antibiótico y cirugía en ingreso): no hay inflamación.\n- Opción C (CPRE): sin indicación.\n- Opción D (antibióticos): sin infección.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Dolor biliar = colecistitis.\"\nPero el examen exige priorizar:\nLa ausencia de inflamación.\nEl dato decisivo es:\nPared fina sin Murphy.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Analgesia.\n2. Ecografía.\n3. Descartar complicaciones.\n4. Alta.\n5. Cirugía electiva.\n\nPerlas de examen\n✅ Cólico.\n✅ Menos de 6 horas.\n✅ Pared fina.\n✅ Electiva.\n✅ Sin antibiótico.\n\nReferencias\n• SAGES Guidelines for the Clinical Application of Laparoscopic Biliary Tract Surgery (2010).\n• Sabiston. Tratado de cirugía.\n• Schwartz. Principios de cirugía.",
  },
];
