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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nApendicitis aguda confirmada por clínica y ecografía = antibiótico profiláctico + apendicectomía (idealmente laparoscópica) de urgencia.\n\n### ¿Qué está ocurriendo realmente?\nLa obstrucción de la luz apendicular (fecalito, hiperplasia linfoide) aumenta la presión, compromete la irrigación y favorece la proliferación bacteriana. Aparece dolor periumbilical que migra a la fosa ilíaca derecha, fiebre, leucocitosis y signos peritoneales locales. La ecografía con apéndice no compresible de más de 6 mm y grasa inflamada confirma el diagnóstico.\n\n### ¿Por qué la opción A es la respuesta correcta?\nCuando el diagnóstico es claro no se necesitan más estudios: se dan antibióticos (cefalosporina + metronidazol) y se opera. La laparoscopia tiene menos infección de herida y recuperación más rápida. Retrasar la cirugía aumenta el riesgo de perforación.\n\n### ¿Por qué fallan las otras opciones?\n• Opción B: Apendicitis aguda confirmada con criterios clínicos, ecográficos y leucocitosis requiere manejo quirúrgico; no es adecuado el alta ambulatoria con antibióticos orales con peritonitis localizada.\n• Opción C: La ecografía es concluyente; retrasar la cirugía para TAC no está indicado cuando la clínica y la ecografía son suficientes y hay signos de peritonitis local.\n• Opción D: El manejo exclusivo con antibióticos se reserva para casos seleccionados; aquí hay compromiso peritoneal y el tratamiento quirúrgico es la conducta estándar.\n\n### La trampa del examen\nPedir una TAC 'para estar seguros' cuando la clínica y la ecografía ya confirman la apendicitis. Retrasa la cirugía y suma radiación.\n\n### Perlas de examen\n• Escala de Alvarado ≥ 7: alta probabilidad de apendicitis.\n• TAC útil en casos dudosos, ancianos u obesos; en embarazadas y niños se prefiere ecografía o RM.\n• El manejo solo con antibióticos es una opción en casos no complicados seleccionados, no la regla.",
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
        text: "Iniciar antibioticoterapia intravenosa, analgesia y colecistectomía laparoscópica temprana (dentro de las 72 horas).",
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
        text: "Solicitar colangiopancreatografía retrógrada endoscópica (CPRE) y luego colecistectomía.",
        distractorProfile: "cpre_rutinaria",
        incorrectFeedback:
          "La CPRE está indicada con coledocolitiasis o colangitis; aquí no hay dilatación de vía biliar ni hiperbilirrubinemia.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "Colecistitis aguda (Murphy positivo, fiebre, leucocitosis, pared vesicular engrosada, líquido perivesicular): ATB IV, analgesia, ayuno y colecistectomía laparoscópica temprana dentro de las primeras 72 horas.\n\nLas Guías de Tokio y varios ensayos clínicos muestran que la colecistectomía temprana (idealmente en las primeras 72 horas, aceptable hasta 7 días) tiene menos complicaciones totales, menos días de hospitalización y evita reingresos por nuevos episodios, frente a esperar 6-8 semanas.",
    keyPoints: [
      "Colecistitis aguda: clínica + ecografía (Murphy, pared >4 mm, líquido perivesicular).",
      "ATB IV + colecistectomía temprana (<72 h).",
      "CPRE solo si coledocolitiasis o colangitis.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nColecistitis aguda (Murphy positivo, fiebre, leucocitosis, pared engrosada y líquido perivesicular) = antibiótico IV + colecistectomía laparoscópica temprana, dentro de las 72 horas.\n\n### ¿Qué está ocurriendo realmente?\nUn cálculo obstruye el conducto cístico; la vesícula se distiende, se inflama y puede infectarse. La bilirrubina y la amilasa normales y la vía biliar no dilatada indican que el problema está en la vesícula, no en el colédoco (no es coledocolitiasis ni colangitis).\n\n### ¿Por qué la opción B es la respuesta correcta?\nLas Guías de Tokio y varios ensayos clínicos muestran que la colecistectomía temprana (idealmente en las primeras 72 horas, aceptable hasta 7 días) tiene menos complicaciones totales, menos días de hospitalización y evita reingresos por nuevos episodios, frente a esperar 6-8 semanas.\n\n### ¿Por qué fallan las otras opciones?\n• Opción A: En colecistitis aguda, la colecistectomía temprana (<72 h) está asociada a menor morbilidad que la diferida en pacientes candidatos a cirugía.\n• Opción C: La colecistitis aguda es un proceso infeccioso-inflamatorio; el manejo sin antibióticos aumenta riesgo de perforación o absceso.\n• Opción D: La CPRE está indicada con coledocolitiasis o colangitis; aquí no hay dilatación de vía biliar ni hiperbilirrubinemia.\n\n### La trampa del examen\nPensar que hay que 'enfriar' la vesícula y operar semanas después. La cirugía diferida queda para pacientes de alto riesgo quirúrgico o con más de una semana de evolución.\n\n### Perlas de examen\n• Signo de Murphy: detención de la inspiración al palpar el hipocondrio derecho.\n• CPRE solo si hay coledocolitiasis o colangitis (bilirrubina alta, vía biliar dilatada).\n• En pacientes muy graves o de alto riesgo: colecistostomía percutánea como puente.",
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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nSangrado digestivo con choque = primero el ABC: dos vías gruesas, cristaloides y sangre. Luego se localiza y se trata la fuente.\n\n### ¿Qué está ocurriendo realmente?\nEl paciente perdió volumen suficiente para tener taquicardia de 120 y PA de 90/60 (choque hemorrágico clase III). La causa más probable en un anciano con divertículos es una hemorragia diverticular. Ninguna prueba diagnóstica es segura si antes no se restaura la perfusión.\n\n### ¿Por qué la opción D es la respuesta correcta?\nSe canalizan dos vías periféricas gruesas, se dan cristaloides con prudencia y se transfunden glóbulos rojos (meta habitual de Hb ≥ 7 g/dL, o más alta si hay cardiopatía). Estabilizado, se hace colonoscopia urgente tras preparación rápida o, si sigue sangrando activamente e inestable, angiotomografía y embolización.\n\n### ¿Por qué fallan las otras opciones?\n• Opción A: La colonoscopia urgente está contraindicada en inestabilidad hemodinámica; primero estabilizar con accesos IV, líquidos y transfusión.\n• Opción B: La rectorragia masiva sugiere origen colónico; tras estabilización, colonoscopia o angioembolización según disponibilidad.\n• Opción C: La TAC no debe retrasar la reanimación en sangrado activo con hipotensión.\n\n### La trampa del examen\nLanzarse a un estudio (colonoscopia o TAC) con el paciente en choque. Primero se reanima.\n\n### Perlas de examen\n• Un sangrado 'bajo' masivo con inestabilidad puede venir del tubo digestivo alto (hasta 10-15%): si hay duda, endoscopia alta.\n• La angio-TC detecta sangrados de ≥ 0.3-0.5 mL/min y guía la embolización.\n• Causas de sangrado bajo en ancianos: divertículos, angiodisplasias, colitis isquémica y cáncer.",
  },
  {
    id: "ucc-conv-2025-06-21-35",
    university: "UCC",
    examArea: "Cirugía General / Trauma / Abdomen Cerrado",
    topic: "Cirugía General",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "cirugia", "trauma_abdominal_cerrado"],
    statement:
      "Hombre de 34 años, sin antecedentes, involucrado en accidente de tránsito (impacto frontal contra volante) hace 2 horas. Refiere dolor abdominal difuso, sin pérdida de conciencia. Al examen: PA 140/85 mmHg, FC 95 lpm, FR 20 rpm, SpO₂ 98%. Abdomen: dolor en hipocondrios, defensa leve, ruidos hidroaéreos disminuidos. FAST: positivo con líquido libre en espacio de Morrison (3 mm) y en Douglas, sin derrame perihepático significativo. Hemoglobina 13.5 g/dL, hematocrito 40%. Permanece hemodinámicamente estable durante 2 horas de observación con reanimación con cristaloides. ¿Cuál es la conducta MÁS apropiada?",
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
    theoryContent: `EXPLICACIÓN DEL PROFE BY DR Q
Esta es una pregunta clásica de trauma que evalúa la conducta ante un paciente con trauma de abdomen cerrado y un FAST positivo, pero que se mantiene HEMODINÁMICAMENTE ESTABLE.
La clave no es que el FAST esté positivo.
La clave es:
FAST positivo + Estabilidad hemodinámica = TAC abdominal / Observación estricta (no laparotomía inmediata).
¿Qué está ocurriendo realmente?
El paciente presenta:
• Trauma cerrado de alta energía (impacto con volante).
• Líquido libre en cavidad documentado por ecografía FAST.
• ¡OJO! Signos vitales normales (PA 140/85, FC 95 lpm) y hemoglobina estable (13.5 g/dL).
Estos hallazgos sugieren:
Un sangrado intraabdominal contenido o autolimitado (probablemente lesión de órgano sólido de bajo grado). El líquido libre en el FAST (Morrison y Douglas) nos confirma que hay lesión, pero la estabilidad nos da tiempo.
¿Por qué la opción A es la respuesta correcta?
El paradigma del manejo del trauma abdominal cambió hace años. Actualmente, en un paciente hemodinámicamente estable, la presencia de líquido libre en el FAST NO es indicación de laparotomía inmediata. La conducta ideal es realizar una TAC de abdomen con contraste (para clasificar exactamente la lesión del órgano sólido) u observación estrecha en monitorización. Muchos de estos pacientes se manejan de forma no operatoria.
¿Por qué NO la laparotomía inmediata (Opciones B y C)?
Llevar a un paciente estable a cirugía genera morbilidad innecesaria (laparotomías en blanco o no terapéuticas). La laparotomía se reserva estrictamente para:
1. FAST positivo + Inestabilidad hemodinámica (choque).
2. Signos francos de peritonitis.
3. Neumoperitoneo (lesión de víscera hueca).
¿Por qué NO dar de alta (Opción D)?
Una hemoglobina normal al ingreso no descarta un sangrado activo: tarda horas en bajar. Con FAST positivo tras un trauma de alta energía, el paciente se hospitaliza, se monitoriza y se estudia con TAC.
¿Cuál es la trampa del examen?
Muchos estudiantes asocian automáticamente:
"Líquido libre en FAST = Quirófano de urgencia."
Sin embargo:
Esta es una falacia de la vieja escuela. Recuerda siempre el binomio del ATLS: FAST positivo SÓLO significa laparotomía si hay INESTABILIDAD HEMODINÁMICA refractaria a cristaloides.
Perlas de examen
✅ Trauma abdominal + FAST positivo + INESTABLE = Laparotomía exploratoria.
✅ Trauma abdominal + FAST positivo + ESTABLE = TAC abdominal c/contraste (manejo conservador inicial).
✅ Paciente INESTABLE con FAST negativo = Buscar otras fuentes de sangrado (tórax, pelvis, retroperitoneo, fractura de huesos largos).
Referencias
• ATLS (Advanced Trauma Life Support) Guidelines.
• Sabiston Textbook of Surgery.
• Schwartz's Principles of Surgery.`,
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
    theoryContent: `EXPLICACIÓN DEL PROFE BY DR Q
Esta es una pregunta fundamental de cirugía general porque exige diferenciar un cólico biliar simple de una colecistitis aguda, lo cual cambia radicalmente la conducta médica.
La clave no es que tenga cálculos (litiasis).
La clave es:
Dolor transitorio + Ausencia de fiebre + Murphy negativo + Pared vesicular fina (<3 mm) = Cólico Biliar.
¿Qué está ocurriendo realmente?
La paciente presenta:
• Dolor biliar autolimitado y que cede parcialmente.
• Signos vitales normales (no fiebre, no taquicardia).
• Examen físico sin irritación peritoneal (Murphy negativo).
• Ecografía "limpia" (pared de 2 mm, litos móviles, sin líquido perivesicular).
Estos hallazgos sugieren:
Un cálculo obstruyó transitoriamente el bacinete vesicular o el cístico, causó el cólico, y luego se movió o cayó nuevamente a la vesícula, aliviando la obstrucción antes de generar inflamación. Es decir, es un Cólico Biliar, NO una Colecistitis Aguda.
¿Por qué la opción B es la respuesta correcta?
El manejo del cólico biliar simple (sin inflamación aguda) es puramente médico en urgencias (analgesia, antiespasmódicos) seguido del alta domiciliaria. La curación definitiva es la colecistectomía laparoscópica electiva (idealmente en las siguientes 4 a 6 semanas) por consulta externa.
¿Por qué NO dar antibióticos (Opciones A y D)?
¡Los antibióticos están totalmente contraindicados en un cólico biliar! No hay infección ni inflamación tisular, solo un problema mecánico transitorio. Dar antibióticos aquí es una mala práctica clínica. Adicionalmente, operar de urgencia a una paciente con cólico biliar no está justificado, se opera de forma electiva.
¿Por qué NO solicitar CPRE (Opción C)?
La CPRE (Colangiopancreatografía Retrógrada Endoscópica) se indica exclusivamente si hay sospecha de coledocolitiasis (cálculo en la vía biliar principal con bilirrubina alta o vía biliar dilatada en ecografía) o colangitis aguda. Esta paciente tiene laboratorios normales.
¿Cuál es la trampa del examen?
Muchos estudiantes leen:
"Dolor en hipocondrio derecho y piedras en vesícula."
Y responden:
"Antibióticos y colecistectomía de urgencia."
Sin embargo:
Si no hay engrosamiento de la pared vesicular (>4 mm), líquido perivesicular, fiebre, ni Murphy positivo, NO ES una colecistitis. No trates un cólico como si fuera una infección.
Perlas de examen
✅ Cólico biliar: Dolor autolimitado (< 6h), sin signos inflamatorios. Tratamiento: Analgesia + Cirugía electiva.
✅ Colecistitis aguda: Dolor prolongado (> 6h), Murphy positivo, fiebre, pared vesicular > 4 mm. Tratamiento: Antibióticos + Colecistectomía temprana (primeras 72h).
✅ Coledocolitiasis: Ictericia, bilirrubina directa alta, FA/GGT altas, vía biliar dilatada. Tratamiento: CPRE + luego colecistectomía.
✅ Colangitis aguda: Tríada de Charcot (fiebre, dolor, ictericia) o Péntada de Reynolds (shock, alteración mental). Tratamiento: ATB + Descompresión urgente de vía biliar (CPRE).
Referencias
• Tokyo Guidelines 2018 (TG18) para infecciones biliares.
• Schwartz's Principles of Surgery.
• Sabiston Textbook of Surgery.`,
  },
];
