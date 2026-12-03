import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UCC — Edición 21 jun 2025 · Bloque Ginecología y Obstetricia (#23–#30).
 * Banco exclusivo del examen oficial quincenal.
 */
export const UCC_CONV_2025_06_21_GYN_QUESTIONS: TrainingQuestion[] = [
  {
    id: "ucc-conv-2025-06-21-23",
    university: "UCC",
    examArea: "Ginecología y Obstetricia / Obstetricia / Urgencias",
    topic: "Obstetricia",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "ginecologia", "hemorragia_postparto", "atonia"],
    statement:
      "Multípara de 32 años, parto vaginal eutócico hace 45 minutos de recién nacido con peso de 4200 g. Durante el alumbramiento presenta sangrado vaginal abundante y persistente. Signos vitales: presión arterial 90/55 mmHg, frecuencia cardíaca 118 lpm, temperatura 36.8 °C. Al examen: útero palpable 3 cm por encima del ombligo, blando y no retraído; se observa coágulos en sábanas y sangrado activo al retirar compresas. Loquios rubros profusos. ¿Cuál es la conducta inmediata MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Masaje uterino bimanual vigoroso, administración de oxitocina intravenosa y revisión del canal del parto para descartar laceraciones.",
      },
      {
        id: "B",
        label: "B",
        text: "Traslado inmediato a quirófano para histerectomía de urgencia sin intentar medidas médicas iniciales.",
        distractorProfile: "histerectomia_sin_manejo_medico",
        incorrectFeedback:
          "La histerectomía es rescate en hemorragia refractaria; la primera línea en atonía uterina es masaje uterino y uterotónicos.",
      },
      {
        id: "C",
        label: "C",
        text: "Administrar ácido tranexámico oral y observar 2 horas antes de valorar uterotónicos.",
        distractorProfile: "delay_uterotonics_pph",
        incorrectFeedback:
          "En hemorragia posparto activa con hipotensión y útero blando se deben iniciar uterotónicos y masaje de inmediato; no retrasar.",
      },
      {
        id: "D",
        label: "D",
        text: "Realizar curetaje uterino de urgencia asumiendo retención de restos placentarios como única causa.",
        distractorProfile: "curetaje_sin_evaluar_atonia",
        incorrectFeedback:
          "El útero blando y alto sugiere atonía como causa principal; el curetaje no sustituye masaje y oxitocina, y no está indicado sin sospecha de restos.",
      },
    ],
    correctOptionId: "A",
    explanation:
      "Hemorragia posparto inmediata con útero blando y alto: causa más probable atonía uterina (factor de riesgo: macrosomía). Manejo inicial: masaje uterino, oxitocina IV/IM, ácido tranexámico según protocolo, revisión de canal del parto y restos placentarios.\n\nEl tono explica el 70% de las hemorragias posparto. El primer paso es el masaje uterino bimanual y la oxitocina IV o IM, con dos accesos venosos, cristaloides y ácido tranexámico IV (1 g dentro de las 3 horas). Al mismo tiempo se revisa el canal del parto (Trauma) y la placenta (Tejido).",
    keyPoints: [
      "PPH + útero blando → pensar atonía; masaje + oxitocina primero.",
      "Revisar laceraciones cervicovaginales y restos placentarios.",
      "Histerectomía solo si fallan medidas escalonadas.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa la hemorragia posparto.\n\nLa clave no es la histerectomía inmediata.\nLa clave es:\nÚtero blando tras parto de bebé grande = atonía: masaje bimanual, oxitocina IV y revisar el canal del parto.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Multípara.\n- Recién nacido de 4.200 g.\n- Sangrado abundante.\n- Hipotensión y taquicardia.\n- Útero blando sobre el ombligo.\n\nEsto corresponde a:\nHemorragia posparto por atonía.\n\nRecordemos las 4 T:\n• Tono (70 %).\n• Trauma.\n• Tejido.\n• Trombina.\n• Macrosomía y multiparidad: atonía.\n• Ácido tranexámico IV en las primeras 3 horas.\n\nPor lo tanto:\nSe masajea y se da oxitocina.\n\n¿Por qué la opción A es la respuesta correcta?\nEs el primer paso.\n\n¿Por qué fallan las otras opciones?\n- Opción B (histerectomía primero): no es el inicio.\n- Opción C (tranexámico oral y esperar): incorrecto.\n- Opción D (legrado como única causa): no corresponde.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sangrado grave = cirugía.\"\nPero el examen exige priorizar:\nEl tono.\nEl dato decisivo es:\nÚtero blando.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Código rojo.\n2. Masaje.\n3. Oxitocina.\n4. Tranexámico IV.\n5. Revisar canal.\n\nPerlas de examen\n✅ Tono.\n✅ Macrosomía.\n✅ Masaje.\n✅ Oxitocina.\n✅ Tranexámico IV.\n\nReferencias\n• OMS: Recommendations on the prevention and treatment of postpartum haemorrhage (2012, actualización 2023).\n• Ministerio de Salud de Colombia: Guía de práctica clínica de hemorragia posparto.\n• Williams. Obstetricia.",
  },
  {
    id: "ucc-conv-2025-06-21-24",
    university: "UCC",
    examArea: "Ginecología y Obstetricia / Obstetricia / Hipertensión gestacional",
    topic: "Obstetricia",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "ginecologia", "preeclampsia", "eclampsia", "magnesio"],
    statement:
      "Primigesta de 28 años con embarazo de 34 semanas consulta por cefalea pulsátil intensa, epigastralgia y visión borrosa de 6 horas de evolución. Signos vitales: presión arterial 172/112 mmHg, frecuencia cardíaca 92 lpm, frecuencia respiratoria 18 rpm. Reflejos osteotendinosos profundos exaltados con clonus patelar sostenido. Paraclínicos: proteína en orina 24 h 420 mg, plaquetas 98000/mm³, AST 186 U/L, creatinina 1.3 mg/dL. ¿Cuál es el manejo inicial MÁS apropiado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Administrar nifedipino sublingual en dosis repetidas como única medida y dar de alta con control ambulatorio en 48 horas.",
        distractorProfile: "alta_preeclampsia_severa",
        incorrectFeedback:
          "Criterios de preeclampsia con síntomas de gravedad y laboratorio alterado requieren hospitalización, sulfato de magnesio y plan de resolución; no manejo ambulatorio.",
      },
      {
        id: "B",
        label: "B",
        text: "Iniciar heparina de bajo peso molecular profiláctica y diferir antihipertensivos hasta confirmar proteinuria en muestra única.",
        distractorProfile: "heparina_preeclampsia_severa",
        incorrectFeedback:
          "La heparina no es tratamiento de preeclampsia severa; la proteinuria ya está documentada y hay criterios de gravedad que exigen magnesio y antihipertensivos.",
      },
      {
        id: "C",
        label: "C",
        text: "Inducir parto vaginal de inmediato sin profilaxis anticonvulsiva ni control de presión arterial.",
        distractorProfile: "induccion_sin_magnesio",
        incorrectFeedback:
          "Antes de la resolución del embarazo debe estabilizarse a la paciente con magnesio (prevención de eclampsia) y control de PA; la vía del parto depende de condiciones obstétricas.",
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar sulfato de magnesio intravenoso, antihipertensivo de acción rápida (labetalol o hidralazina) y planear interrupción del embarazo según edad gestacional y condiciones maternas-fetales.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa la preeclampsia grave.\n\nLa clave no es el nifedipino sublingual.\nLa clave es:\nPreeclampsia con signos de gravedad = sulfato de magnesio, antihipertensivo rápido (labetalol o hidralazina) y terminar el embarazo tras estabilizar.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 34 semanas.\n- Cefalea y visión borrosa.\n- Epigastralgia.\n- Presión de 172/112.\n- Clonus.\n- Proteinuria.\n- Plaquetas de 98.000.\n- AST alta.\n\nEsto corresponde a:\nPreeclampsia con criterios de gravedad.\n\nRecordemos el manejo:\n• Magnesio: prevenir eclampsia.\n• Presión de 160/110 o más: tratar en 30-60 minutos.\n• Labetalol, hidralazina o nifedipino oral.\n• 34 semanas o más con gravedad: terminar.\n• Nifedipino sublingual: no.\n\nPor lo tanto:\nSe estabiliza y se termina.\n\n¿Por qué la opción D es la respuesta correcta?\nIncluye todas las medidas.\n\n¿Por qué fallan las otras opciones?\n- Opción A (alta): peligroso.\n- Opción B (heparina): no corresponde.\n- Opción C (sin magnesio): riesgo de eclampsia.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Solo bajar la presión.\"\nPero el examen exige priorizar:\nEl magnesio.\nEl dato decisivo es:\nClonus.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Magnesio.\n2. Antihipertensivo.\n3. Laboratorios.\n4. Estabilizar.\n5. Terminar.\n\nPerlas de examen\n✅ Magnesio.\n✅ 160/110.\n✅ Labetalol.\n✅ 34 semanas.\n✅ Sin sublingual.\n\nReferencias\n• ACOG Practice Bulletin No. 222: Gestational Hypertension and Preeclampsia (2020).\n• Ministerio de Salud de Colombia: Guía de práctica clínica de complicaciones hipertensivas del embarazo.\n• Williams. Obstetricia.",
    correctOptionId: "D",
    explanation:
      "La paciente tiene **preeclampsia con criterios de gravedad**:\n- Presión arterial de **160/110 mmHg o más** (aquí 172/112).\n- **Síntomas neurológicos** (cefalea, visión borrosa) y **epigastralgia**.\n- **Trombocitopenia** (menos de 100.000), **transaminasas** elevadas y **creatinina** alta.\n- **Hiperreflexia con clonus**: alto riesgo de eclampsia.\n\nManejo:\n1. **Sulfato de magnesio**: carga de 4–6 g IV y mantenimiento de 1–2 g/h, para **prevenir la eclampsia**. Se vigilan los reflejos, la respiración y la diuresis.\n2. **Antihipertensivo de acción rápida** si la presión es de 160/110 o más: **labetalol IV, hidralazina IV o nifedipino oral** de liberación inmediata. La meta es bajarla a 140–150/90–100, sin bajarla de golpe.\n3. **Terminar el embarazo** una vez estabilizada la madre. A las 34 semanas con criterios de gravedad no se prolonga la gestación.\n\n**TRAMPA DEL EXAMEN:** Pensar que, como la proteinuria es solo de 420 mg, la preeclampsia es leve. La gravedad la dan la presión, los síntomas y los laboratorios, no la cantidad de proteína.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., preeclampsia con criterios de gravedad son tres cosas: magnesio para el cerebro, antihipertensivo para la presión y plan para sacar al bebé. Lo que cura la preeclampsia es el parto.",
    keyPoints: [
      "Preeclampsia severa: MgSO₄ + control PA + resolver embarazo.",
      "Clonus sostenido y síntomas neurológicos = alto riesgo de eclampsia.",
      "No alta ambulatoria ni retrasar magnesio.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-25",
    university: "UCC",
    examArea: "Ginecología y Obstetricia / Obstetricia / Embarazo pretérmino",
    topic: "Obstetricia",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "ginecologia", "rpm_pretérmino", "corticoides"],
    statement:
      "Gestante de 30 años, primigesta, embarazo de 31 semanas por ecografía temprana, consulta porque desde hace 4 horas presenta salida continua de líquido claro por vagina en cantidad moderada. Signos vitales: presión arterial 118/72 mmHg, frecuencia cardíaca 88 lpm, temperatura 36.9 °C. Al examen especular se confirma salida de líquido amniótico por orificio cervical; cuello cerrado, longitud cervical 28 mm. Frecuencia cardíaca fetal 148 lpm, sin deceleraciones. No hay signos clínicos de corioamnionitis. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Inducir parto de inmediato con oxitocina por riesgo de infección intrauterina inevitable.",
        distractorProfile: "induccion_rpm_sin_criterios",
        incorrectFeedback:
          "Sin corioamnionitis ni sufrimiento fetal, entre 24–34 semanas se favorece manejo expectante con vigilancia; la inducción no es automática.",
      },
      {
        id: "B",
        label: "B",
        text: "Dar de alta con reposo absoluto en casa y control ambulatorio semanal sin antibióticos ni corticoides.",
        distractorProfile: "alta_rpm_pretérmino",
        incorrectFeedback:
          "La RPM pretérmina requiere hospitalización inicial, maduración pulmonar fetal con corticoides y profilaxis/ tratamiento antibiótico según edad gestacional y riesgo infeccioso.",
      },
      {
        id: "C",
        label: "C",
        text: "Hospitalizar, administrar ciclo único de corticoide antenatal (betametasona), iniciar profilaxis antibiótica según protocolo (ej. ampicilina + azitromicina) y vigilancia materno-fetal.",
      },
      {
        id: "D",
        label: "D",
        text: "Realizar cerclaje cervical de urgencia para prolongar el embarazo.",
        distractorProfile: "cerclaje_rpm",
        incorrectFeedback:
          "El cerclaje está indicado en incompetencia cervical, no en ruptura prematura de membranas; aumentaría riesgo infeccioso.",
      },
    ],
    correctOptionId: "C",
    explanation:
      "Es una **ruptura prematura de membranas pretérmino** (31 semanas), sin infección ni compromiso fetal. Entre las 24 y las 34 semanas se hace **manejo expectante hospitalizado**, porque cada semana ganada reduce las complicaciones de la prematuridad:\n- **Corticoide antenatal**: betametasona 12 mg IM cada 24 horas, 2 dosis. Reduce la enfermedad de membrana hialina, la hemorragia intraventricular y la mortalidad neonatal.\n- **Antibiótico profiláctico** por 7 días (por ejemplo, ampicilina más azitromicina): prolonga la latencia hasta el parto y reduce la corioamnionitis.\n- **Sulfato de magnesio** para neuroprotección fetal si el parto se vuelve inminente antes de las 32 semanas.\n- **Vigilancia** de signos de infección (fiebre, taquicardia materna o fetal, útero doloroso, líquido fétido) y de bienestar fetal.\n\nEl embarazo se termina a las 34 semanas, o antes si aparece corioamnionitis, desprendimiento de placenta o compromiso fetal.\n\n**TRAMPA DEL EXAMEN:** Inducir el parto por miedo a la infección. Sin corioamnionitis, a las 31 semanas los riesgos de la prematuridad superan los de esperar con antibiótico y vigilancia.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., bolsa rota antes de las 34 semanas sin infección: hospitalice, ponga corticoide y antibiótico, y vigile. Si aparece fiebre o el bebé se compromete, ahí sí se saca.",
    keyPoints: [
      "RPM 24–34 sem: expectante si no hay infección ni sufrimiento fetal.",
      "Betametasona antenatal mejora outcomes pulmonares neonatales.",
      "Profilaxis ATB según protocolo; no cerclaje en RPM.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa la ruptura prematura de membranas pretérmino.\n\nLa clave no es inducir de inmediato.\nLa clave es:\nRPM a las 31 semanas sin infección = hospitalizar, betametasona, antibiótico de latencia (ampicilina + azitromicina) y vigilancia; magnesio si el parto es inminente antes de 32 semanas.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 31 semanas.\n- Salida de líquido confirmada.\n- Sin fiebre.\n- Feto bien.\n- Sin corioamnionitis.\n\nEsto corresponde a:\nRPM pretérmino.\n\nRecordemos el manejo:\n• Menos de 34 semanas: manejo expectante.\n• Corticoides.\n• Antibiótico de latencia.\n• Magnesio para neuroprotección si es menor de 32 semanas y el parto es inminente.\n• Terminar si infección o a las 34 semanas.\n\nPor lo tanto:\nSe hospitaliza con corticoide y antibiótico.\n\n¿Por qué la opción C es la respuesta correcta?\nEs el manejo expectante correcto.\n\n¿Por qué fallan las otras opciones?\n- Opción A (inducir): prematurez.\n- Opción B (casa sin tratamiento): peligroso.\n- Opción D (cerclaje): contraindicado.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Ruptura = parto ya.\"\nPero el examen exige priorizar:\nLa edad gestacional.\nEl dato decisivo es:\n31 semanas sin infección.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Confirmar.\n2. Hospitalizar.\n3. Corticoide.\n4. Antibiótico.\n5. Vigilar infección.\n\nPerlas de examen\n✅ Expectante.\n✅ Betametasona.\n✅ Ampicilina + azitromicina.\n✅ 34 semanas.\n✅ Sin cerclaje.\n\nReferencias\n• ACOG Practice Bulletin No. 217: Prelabor Rupture of Membranes (2020).\n• Mercer BM, et al. Antibiotic therapy for PPROM. JAMA (1997).\n• Williams. Obstetricia.",
  },
  {
    id: "ucc-conv-2025-06-21-26",
    university: "UCC",
    examArea: "Ginecología y Obstetricia / Obstetricia / Trabajo de parto pretérmino",
    topic: "Obstetricia",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "ginecologia", "tpp", "tocolisis", "corticoides"],
    statement:
      "Gestante de 26 años, embarazo de 30 semanas, ingresa a urgencias con contracciones uterinas regulares cada 3 minutos, dilatación cervical de 2 cm y borramiento del 50%. Frecuencia cardíaca fetal 152 lpm, movimientos fetales presentes. Signos vitales maternos estables, temperatura 37.0 °C, sin RPM ni sangrado. Test de fibronectina fetal positivo. No hay signos de corioamnionitis. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Administrar ciclo de betametasona antenatal, iniciar tocolisis (nifedipino o indometacina según edad gestacional) por 48 horas para completar maduración pulmonar y trasladar a centro con UCI neonatal.",
      },
      {
        id: "B",
        label: "B",
        text: "Inducir parto activo de inmediato por edad gestacional limítrofe sin tocolisis ni corticoides.",
        distractorProfile: "parto_inmediato_30_semanas",
        incorrectFeedback:
          "Entre 24–34 semanas, con TPP sin contraindicaciones, se administra corticoide y tocolisis a corto plazo para ganar tiempo de maduración y traslado.",
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar tocolisis prolongada por 4 semanas en domicilio sin corticoides ni vigilancia hospitalaria.",
        distractorProfile: "tocolisis_prolongada_ambulatoria",
        incorrectFeedback:
          "La tocolisis prolongada no mejora desenlaces neonatales; se usa a corto plazo (48 h) para permitir corticoides y traslado, idealmente hospitalizado.",
      },
      {
        id: "D",
        label: "D",
        text: "Administrar sulfato de magnesio como tocolítico de primera línea en lugar de nifedipino o indometacina.",
        distractorProfile: "magnesio_como_tocolitico",
        incorrectFeedback:
          "El sulfato de magnesio en obstetricia se usa para neuroprotección fetal (<32 sem) o eclampsia, no como tocolítico de elección en TPP.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa el trabajo de parto pretérmino.\n\nLa clave no es inducir el parto.\nLa clave es:\nTrabajo de parto pretérmino a las 30 semanas = betametasona, tocólisis por 48 horas (nifedipino o indometacina), sulfato de magnesio para neuroprotección y traslado a centro con UCI neonatal.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 30 semanas.\n- Contracciones cada 3 minutos.\n- Dilatación de 2 cm.\n- Fibronectina positiva.\n- Sin infección ni ruptura.\n\nEsto corresponde a:\nTrabajo de parto pretérmino.\n\nRecordemos el manejo:\n• Tocólisis: solo 48 horas, para dar tiempo a los corticoides.\n• Nifedipino: primera línea.\n• Indometacina: menos de 32 semanas.\n• Magnesio: neuroprotección, no tocolítico de elección.\n• Traslado in utero.\n\nPor lo tanto:\nSe aplica el manejo combinado.\n\n¿Por qué la opción A es la respuesta correcta?\nIncluye corticoide, tocólisis y traslado.\n\n¿Por qué fallan las otras opciones?\n- Opción B (inducir): prematurez.\n- Opción C (tocólisis 4 semanas): sin beneficio.\n- Opción D (magnesio como tocolítico): no es primera línea.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Magnesio = tocolítico.\"\nPero el examen exige priorizar:\nSu papel neuroprotector.\nEl dato decisivo es:\n30 semanas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Corticoide.\n2. Tocólisis.\n3. Magnesio.\n4. Traslado.\n5. Vigilancia.\n\nPerlas de examen\n✅ 48 horas.\n✅ Nifedipino.\n✅ Betametasona.\n✅ Neuroprotección.\n✅ UCI neonatal.\n\nReferencias\n• ACOG Practice Bulletin No. 171: Management of Preterm Labor (2016).\n• OMS: Recommendations on interventions to improve preterm birth outcomes (2022).\n• Williams. Obstetricia.",
    correctOptionId: "A",
    explanation:
      "Contracciones regulares con **cambios cervicales** (2 cm, 50 % de borramiento) a las **30 semanas** y fibronectina positiva: es un **trabajo de parto pretérmino**. Sin infección, sangrado ni compromiso fetal, el objetivo es **ganar 48 horas** para:\n- Completar el **corticoide antenatal** (betametasona, 2 dosis en 24 horas).\n- Dar **sulfato de magnesio para neuroprotección fetal** (menos de 32 semanas): reduce la parálisis cerebral.\n- **Trasladar** a la madre a un centro con UCI neonatal (el mejor \"transporte\" del prematuro es dentro del útero).\n\nPara eso se usa **tocolisis por 48 horas**: **nifedipino** (primera línea) o **indometacina** (solo antes de las 32 semanas, por el riesgo de cierre del ductus y oligoamnios). La tocolisis prolongada no mejora los resultados neonatales.\n\n**TRAMPA DEL EXAMEN:** Usar el sulfato de magnesio como tocolítico. A las 30 semanas sí se da magnesio, pero para proteger el cerebro del bebé, no para frenar las contracciones.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en el trabajo de parto pretérmino la tocolisis solo compra tiempo: 48 horas para el corticoide, el magnesio y el traslado. No es para llevar el embarazo a término.",
    keyPoints: [
      "TPP 24–34 sem: corticoides + tocolisis corta (48 h).",
      "Tocolisis no prolongada; objetivo: maduración y traslado.",
      "MgSO₄ = neuroprotección/eclampsia, no tocolítico de elección.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-27",
    university: "UCC",
    examArea: "Ginecología y Obstetricia / Obstetricia / Primer trimestre",
    topic: "Obstetricia",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "ginecologia", "hemorragia_primer_trimestre", "embarazo_ectopico"],
    statement:
      "Mujer de 24 años, ciclos irregulares, consulta por sangrado vaginal leve y dolor en fosa ilíaca derecha de 2 días. Última menstruación hace 7 semanas. Signos vitales: presión arterial 110/70 mmHg, frecuencia cardíaca 96 lpm, temperatura 36.7 °C. Examen: abdomen con dolor a la palpación en cuadrante inferior derecho sin defensa. β-hCG cuantitativa 3200 mUI/mL. Ecografía transvaginal: ausencia de saco gestacional intrauterino; masa anexial derecha de 2.5 cm con halo hiperecogénico; pequeña cantidad de líquido libre en fondo de saco. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Indicar reposo absoluto, progesterona vaginal y control de β-hCG en 48 horas asumiendo amenaza de aborto.",
        distractorProfile: "reposo_aborto_incompleto",
        incorrectFeedback:
          "Con masa anexial y β-hCG > discriminatory zone sin saco intrauterino, la sospecha principal es embarazo ectópico, no aborto amenazado.",
      },
      {
        id: "B",
        label: "B",
        text: "Administrar metotrexato intramuscular de inmediato sin confirmar estabilidad hemodinámica ni valoración de contraindicaciones.",
        distractorProfile: "mtx_sin_evaluacion_completa",
        incorrectFeedback:
          "El metotrexato requiere criterios estrictos (estable, no rotura, β-hCG acotada, masa pequeña, sin actividad cardiaca fetal); debe confirmarse elegibilidad antes de administrar.",
      },
      {
        id: "C",
        label: "C",
        text: "Hospitalizar, solicitar β-hCG seriada, valorar metotrexato si cumple criterios o cirugía laparoscópica si hay inestabilidad o contraindicación al tratamiento médico.",
      },
      {
        id: "D",
        label: "D",
        text: "Realizar legrado uterino de urgencia para evacuar productos de retención.",
        distractorProfile: "legrado_sin_saco_intrauterino",
        incorrectFeedback:
          "No hay saco intrauterino confirmado; el legrado no trata embarazo ectópico y puede retrasar el manejo correcto.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ginecología porque evalúa el ectópico estable.\n\nLa clave no es la progesterona.\nLa clave es:\nβ-hCG sobre la zona de discriminación sin saco intrauterino + masa anexial = ectópico: hospitalizar y decidir entre metotrexato o cirugía según criterios.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 24 años.\n- 7 semanas de amenorrea.\n- Sangrado leve y dolor.\n- Estable.\n- β-hCG de 3.200.\n- Útero vacío.\n- Masa anexial de 2,5 cm.\n- Poco líquido libre.\n\nEsto corresponde a:\nEmbarazo ectópico no roto.\n\nRecordemos los criterios para metotrexato:\n• Estable.\n• Sin ruptura.\n• Masa menor de 3,5-4 cm.\n• β-hCG menor de 5.000.\n• Sin latido.\n• Que pueda hacer seguimiento.\n• Sin contraindicaciones.\n\nPor lo tanto:\nSe hospitaliza y se decide.\n\n¿Por qué la opción C es la respuesta correcta?\nEs el manejo según criterios.\n\n¿Por qué fallan las otras opciones?\n- Opción A (amenaza de aborto): falso.\n- Opción B (metotrexato sin evaluar): incorrecto.\n- Opción D (legrado): no corresponde.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sangrado = amenaza de aborto.\"\nPero el examen exige priorizar:\nEl útero vacío.\nEl dato decisivo es:\nβ-hCG de 3.200 sin saco.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. β-hCG.\n2. Ecografía.\n3. Estabilidad.\n4. Criterios.\n5. Metotrexato o cirugía.\n\nPerlas de examen\n✅ Zona de discriminación.\n✅ Útero vacío.\n✅ Metotrexato.\n✅ Criterios.\n✅ Seguimiento.\n\nReferencias\n• ACOG Practice Bulletin No. 193: Tubal Ectopic Pregnancy (2018).\n• NICE Guideline NG126: Ectopic pregnancy and miscarriage (2023).\n• Williams. Obstetricia.",
    correctOptionId: "C",
    explanation:
      "Amenorrea de 7 semanas, sangrado leve, dolor en fosa ilíaca derecha, **β-hCG de 3200 mUI/mL sin saco intrauterino** y **masa anexial con halo hiperecogénico** (\"anillo tubárico\"): es un **embarazo ectópico tubárico**. Con β-hCG por encima de la **zona discriminatoria** (unas 1500–3500 mUI/mL según el centro), ya debería verse un saco en el útero.\n\nLa paciente está **estable** (presión normal, sin abdomen agudo, poco líquido libre), así que hay opciones:\n- **Metotrexato IM** si cumple criterios: estable, sin ruptura, β-hCG idealmente menor de 5000, masa menor de 3,5–4 cm, sin latido embrionario, y dispuesta a seguimiento. Antes se piden hemograma, función hepática y renal.\n- **Cirugía (laparoscopia)** si hay inestabilidad, ruptura, contraindicación al metotrexato o falla del tratamiento médico.\n\nSe hospitaliza para definir la conducta y vigilar signos de ruptura.\n\n**TRAMPA DEL EXAMEN:** Asumir una amenaza de aborto y mandar progesterona. Sin saco intrauterino con una β-hCG de 3200 y una masa anexial, es un ectópico hasta que se demuestre lo contrario.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., β-hCG por encima de la zona discriminatoria y útero vacío: busque el embarazo fuera del útero. Si la paciente está estable y cumple criterios, metotrexato; si sangra o se inestabiliza, quirófano.",
    keyPoints: [
      "β-hCG en zona discriminativa + masa anexial sin saco IU → ectópico.",
      "Metotrexato solo si criterios de elegibilidad estrictos.",
      "Cirugía urgente si inestabilidad hemodinámica o rotura.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-28",
    university: "UCC",
    examArea: "Ginecología y Obstetricia / Obstetricia / Control prenatal",
    topic: "Obstetricia",
    difficulty: "easy",
    tags: ["ucc", "convocatoria", "2025_06_21", "ginecologia", "control_prenatal", "tamizaje"],
    statement:
      "Primigesta de 22 años, embarazo de 11 semanas confirmado por ecografía (longitud céfalo-cóccix 45 mm, frecuencia cardíaca fetal 165 lpm), acude a su primera consulta prenatal. Signos vitales normales, IMC pregestacional 23 kg/m², sin comorbilidades. Niega sangrado, dolor pélvico o antecedente de infecciones de transmisión sexual. ¿Cuál es el tamizaje prenatal MÁS apropiado a solicitar en esta consulta?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Solo hemograma y glicemia en ayunas; diferir todos los tamizajes infecciosos al tercer trimestre.",
        distractorProfile: "delay_infectious_screening",
        incorrectFeedback:
          "El tamizaje de VIH, sífilis, hepatitis B y tipificación sanguinea debe iniciarse en el primer trimestre según guías de control prenatal.",
      },
      {
        id: "B",
        label: "B",
        text: "Prueba de tolerancia oral a la glucosa de 75 g en ayunas para descartar diabetes gestacional.",
        distractorProfile: "ttog_primer_trimestre_rutina",
        incorrectFeedback:
          "El tamizaje universal de diabetes gestacional con TTOG se realiza entre 24–28 semanas (o antes si factores de riesgo), no rutinariamente a las 11 semanas.",
      },
      {
        id: "C",
        label: "C",
        text: "Mamografía bilateral y colonoscopia como tamizaje de rutina en embarazo.",
        distractorProfile: "screening_inapropiado_embarazo",
        incorrectFeedback:
          "Mamografía y colonoscopia no son tamizajes de rutina en el primer trimestre del embarazo; los tamizajes obstétricos iniciales son laboratoriales e infecciosos.",
      },
      {
        id: "D",
        label: "D",
        text: "Hemograma, glicemia, tipificación sanguínea y anticuerpos irregulares, tamizaje de VIH, sífilis (VDRL/RPR), hepatitis B (HBsAg) y urocultivo.",
      },
    ],
    correctOptionId: "D",
    explanation:
      "Primera consulta prenatal (primer trimestre): hemograma, tipificación sanguínea y anticuerpos irregulares, glicemia, tamizaje obligatorio de VIH, sífilis, hepatitis B, urocultivo y evaluación según riesgo (rubéola, toxoplasma según contexto). TTOG para diabetes gestacional entre 24–28 semanas.\n\nSegún las guías del Ministerio de Salud de Colombia se solicitan hemograma, hemoclasificación con Rh y anticuerpos irregulares (Coombs indirecto), glicemia, VIH, prueba treponémica rápida o VDRL, HBsAg, urocultivo (bacteriuria asintomática), y según el caso rubéola, toxoplasma y citología.",
    keyPoints: [
      "Primer trimestre: VIH, sífilis, HBsAg, tipificación, hemograma, urocultivo.",
      "TTOG diabetes gestacional: 24–28 sem (no a las 11 sem rutinario).",
      "Tamizajes infecciosos no se difieren al tercer trimestre.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa el control prenatal.\n\nLa clave no es diferir los tamizajes.\nLa clave es:\nPrimera consulta prenatal = hemograma, glucemia, hemoclasificación y anticuerpos irregulares, VIH, sífilis, hepatitis B y urocultivo.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 22 años.\n- 11 semanas.\n- Primera consulta.\n- Sin riesgos.\n\nEsto corresponde a:\nTamizaje del primer control prenatal.\n\nRecordemos el control:\n• Infecciosos desde el inicio.\n• Urocultivo: bacteriuria asintomática.\n• Glucemia en ayunas inicial.\n• Curva de glucosa a las 24-28 semanas.\n• Toxoplasma y rubéola según norma.\n• Ecografía 11-14 semanas.\n\nPor lo tanto:\nSe piden todos los tamizajes.\n\n¿Por qué la opción D es la respuesta correcta?\nEs el paquete completo.\n\n¿Por qué fallan las otras opciones?\n- Opción A (diferir): tarde.\n- Opción B (curva ahora): es a las 24-28 semanas.\n- Opción C (mamografía): no corresponde.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sin riesgo = pocos exámenes.\"\nPero el examen exige priorizar:\nEl tamizaje universal.\nEl dato decisivo es:\nPrimera consulta.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Historia.\n2. Laboratorios.\n3. Ecografía.\n4. Educación.\n5. Seguimiento.\n\nPerlas de examen\n✅ VIH.\n✅ Sífilis.\n✅ Hepatitis B.\n✅ Urocultivo.\n✅ Curva a las 24-28.\n\nReferencias\n• Ministerio de Salud de Colombia: Resolución 3280 de 2018.\n• OMS: Recomendaciones sobre atención prenatal para una experiencia positiva del embarazo (2016).\n• Williams. Obstetricia.",
  },
  {
    id: "ucc-conv-2025-06-21-29",
    university: "UCC",
    examArea: "Ginecología y Obstetricia / Ginecología / Planificación familiar",
    topic: "Ginecología",
    difficulty: "easy",
    tags: ["ucc", "convocatoria", "2025_06_21", "ginecologia", "anticoncepcion", "migrana"],
    statement:
      "Mujer de 34 años, multípara, consulta por deseo de anticoncepción. Refiere cefalea pulsátil con aura visual (escotomas) 2–3 veces al mes, bien caracterizada por neurología como migraña con aura. No fuma. Presión arterial 118/74 mmHg. Antecedente de trombosis venosa profunda en embarazo previo hace 3 años (tratada 6 meses con anticoagulación, actualmente sin anticoagulación). ¿Cuál es el método anticonceptivo MÁS apropiado según criterios de elegibilidad médica (OMS)?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Anticonceptivos orales combinados (estrógeno + progestágeno) en dosis baja.",
        distractorProfile: "aco_combinados_migrana_aura_tvp",
        incorrectFeedback:
          "Los ACO combinados están contraindicados (categoría 4 OMS) en migraña con aura y en antecedente de TVP; aumentan riesgo trombótico.",
      },
      {
        id: "B",
        label: "B",
        text: "Dispositivo intrauterino de levonorgestrel o DIU de cobre / implante subdérmico de etonogestrel / anticoncepción solo con progestágeno.",
      },
      {
        id: "C",
        label: "C",
        text: "Anillo vaginal combinado por vía no oral, lo que reduce el riesgo trombótico respecto a la píldora.",
        distractorProfile: "anillo_combinado_migrana",
        incorrectFeedback:
          "El anillo vaginal es anticoncepción combinada; comparte contraindicaciones de estrógeno (migraña con aura, TVP previa).",
      },
      {
        id: "D",
        label: "D",
        text: "Inyectable mensual combinado (estrógeno + progestágeno) por vía intramuscular.",
        distractorProfile: "inyectable_combinado_contraindicado",
        incorrectFeedback:
          "Los combinados inyectables mensuales contienen estrógeno y están contraindicados en migraña con aura y antecedente trombótico.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "Migraña con aura y antecedente de TVP: contraindicación absoluta (OMS 4) para métodos combinados con estrógeno. Opciones seguras: DIU de cobre, DIU-LNG, implante, inyectable solo progestágeno o minipíldora.\n\nLos métodos solo con progestágeno (implante, píldora, inyectable trimestral, DIU de levonorgestrel) y el DIU de cobre no aumentan el riesgo trombótico de forma relevante y son categoría 1-2 de la OMS. Los dispositivos de larga duración son además los más eficaces.",
    keyPoints: [
      "Migraña con aura → no estrógenos (OMS categoría 4).",
      "Antecedente TVP → evitar combinados.",
      "Progestágeno solo o DIU cobre son alternativas seguras.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ginecología porque evalúa los criterios de elegibilidad de anticonceptivos.\n\nLa clave no es el anillo vaginal.\nLa clave es:\nMigraña con aura o antecedente de trombosis = estrógenos contraindicados (categoría 4): usar DIU o métodos solo de progestágeno.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 34 años.\n- Migraña con aura.\n- TVP previa.\n- No fuma.\n- Presión normal.\n\nEsto corresponde a:\nContraindicación de métodos combinados.\n\nRecordemos los criterios de la OMS:\n• Categoría 4 para combinados: migraña con aura, TVP previa, fumadora de 35 años o más, HTA grave.\n• Todos los combinados (píldora, anillo, parche, inyectable mensual) tienen el mismo riesgo.\n• DIU de cobre o levonorgestrel: seguros.\n• Implante: seguro.\n\nPor lo tanto:\nSe ofrece DIU o progestágeno.\n\n¿Por qué la opción B es la respuesta correcta?\nRespeta los criterios.\n\n¿Por qué fallan las otras opciones?\n- Opción A (combinados orales): contraindicados.\n- Opción C (anillo): también combinado.\n- Opción D (inyectable mensual): también combinado.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Vía no oral = menos riesgo.\"\nPero el examen exige priorizar:\nEl estrógeno.\nEl dato decisivo es:\nAura y TVP previa.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Riesgos.\n2. Criterios.\n3. Excluir estrógeno.\n4. Ofrecer opciones.\n5. Seguimiento.\n\nPerlas de examen\n✅ Aura: sin estrógeno.\n✅ TVP: sin estrógeno.\n✅ DIU.\n✅ Implante.\n✅ Anillo también es combinado.\n\nReferencias\n• OMS: Criterios médicos de elegibilidad para el uso de anticonceptivos (2015).\n• CDC: US Medical Eligibility Criteria for Contraceptive Use (2024).\n• Berek y Novak. Ginecología.",
  },
  {
    id: "ucc-conv-2025-06-21-30",
    university: "UCC",
    examArea: "Ginecología y Obstetricia / Ginecología / Oncología",
    topic: "Ginecología",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "ginecologia", "cancer_cervicouterino", "tamizaje", "vph"],
    statement:
      "Mujer de 38 años acude a control ginecológico. Vida sexual activa desde los 18 años, pareja única actual. Refiere haber recibido esquema completo de vacuna nonavalente contra VPH a los 15 años. Citología cervicovaginal (Papanicolaou) reporta: células escamosas atípicas de significado indeterminado, no se puede descartar lesión de alto grado (ASC-H). Colposcopia: zona de transformación tipo 1 completamente visible, acetoblanco denso en cuadrante posterior, patrones vasculares atípicos y mosaico. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Repetir citología convencional en 12 meses dado el antecedente de vacunación completa contra VPH.",
        distractorProfile: "repeat_pap_asc_h",
        incorrectFeedback:
          "ASC-H tiene alto rendimiento para lesión de alto grado (CIN2+); no se debe diferir un año. Requiere evaluación colposcópica con biopsia dirigida.",
      },
      {
        id: "B",
        label: "B",
        text: "Realizar biopsia dirigida de la lesión colposcópica y conización si confirma neoplasia intraepitelial de alto grado según histopatología.",
      },
      {
        id: "C",
        label: "C",
        text: "Indicar histerectomía total de inmediato por el riesgo de cáncer invasor.",
        distractorProfile: "histerectomia_sin_histologia",
        incorrectFeedback:
          "Sin diagnóstico histológico de lesión invasora o CIN3, la histerectomía no es primera línea; el algoritmo exige biopsia y tratamiento escisional según resultado.",
      },
      {
        id: "D",
        label: "D",
        text: "Administrar vacuna nonavalente de refuerzo y control citológico en 6 meses sin biopsia.",
        distractorProfile: "vacuna_sin_biopsia_asch",
        incorrectFeedback:
          "La vacuna no trata lesiones ya establecidas; ASC-H con colposcopia anormal requiere biopsia, no observación.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "ASC-H requiere colposcopia con biopsia dirigida. Hallazgos colposcópicos de alto grado (acetoblanco denso, mosaico, vasos atípicos): biopsiar y, si CIN2+, tratar con escisión (conización/LEEP) según histología y deseo reproductivo.\n\nEl diagnóstico de la neoplasia intraepitelial es histológico. La biopsia dirigida confirma el grado: NIC 2-3 se trata con escisión con asa (LEEP) o cono, que además es diagnóstica, y NIC 1 se sigue. La conducta se adapta si la paciente desea embarazo (en NIC 2 joven se puede vigilar).",
    keyPoints: [
      "ASC-H → colposcopia + biopsia; no repetir Papan en 12 meses.",
      "Vacuna VPH no excluye tamizaje ni biopsia en citología anormal.",
      "Tratamiento escisional según histología (CIN2+), no histerectomía de entrada.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ginecología porque evalúa la citología ASC-H.\n\nLa clave no es la vacuna.\nLa clave es:\nASC-H con lesión colposcópica de alto grado = biopsia dirigida; si confirma NIC 2-3, conización.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 38 años.\n- Vacunada contra VPH a los 15 años.\n- Citología ASC-H.\n- Zona de transformación visible.\n- Acetoblanco denso, mosaico y vasos atípicos.\n\nEsto corresponde a:\nProbable lesión de alto grado.\n\nRecordemos el manejo:\n• ASC-H: colposcopia.\n• Biopsia de lesiones.\n• NIC 2-3: escisión (LEEP o cono).\n• La vacuna no elimina el riesgo ni trata.\n• Histerectomía: no es tratamiento inicial.\n\nPor lo tanto:\nSe toma biopsia.\n\n¿Por qué la opción B es la respuesta correcta?\nEs la conducta indicada.\n\n¿Por qué fallan las otras opciones?\n- Opción A (repetir): retrasa.\n- Opción C (histerectomía): excesiva.\n- Opción D (refuerzo de vacuna): no trata.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Vacunada = sin riesgo.\"\nPero el examen exige priorizar:\nLos hallazgos.\nEl dato decisivo es:\nVasos atípicos y mosaico.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Colposcopia.\n2. Biopsia.\n3. Histología.\n4. Escisión.\n5. Seguimiento.\n\nPerlas de examen\n✅ ASC-H.\n✅ Biopsia.\n✅ Conización.\n✅ Vacuna no trata.\n✅ Mosaico.\n\nReferencias\n• ASCCP Risk-Based Management Consensus Guidelines (2019).\n• Ministerio de Salud de Colombia: Resolución 3280 de 2018.\n• Berek y Novak. Ginecología.",
  },
];
