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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nHemorragia posparto con útero blando y por encima del ombligo = atonía uterina. Se tratan juntas las 4 T empezando por el 'Tono': masaje + oxitocina + revisar el canal.\n\n### ¿Qué está ocurriendo realmente?\nTras el alumbramiento, el útero debe contraerse para cerrar los vasos del lecho placentario (las 'ligaduras vivas'). La sobredistensión por un bebé macrosómico es un factor de riesgo de atonía: el útero queda blando y sangra a chorro. La taquicardia y la PA baja indican choque hemorrágico.\n\n### ¿Por qué la opción A es la respuesta correcta?\nEl tono explica el 70% de las hemorragias posparto. El primer paso es el masaje uterino bimanual y la oxitocina IV o IM, con dos accesos venosos, cristaloides y ácido tranexámico IV (1 g dentro de las 3 horas). Al mismo tiempo se revisa el canal del parto (Trauma) y la placenta (Tejido).\n\n### ¿Por qué fallan las otras opciones?\n• Opción B: La histerectomía es rescate en hemorragia refractaria; la primera línea en atonía uterina es masaje uterino y uterotónicos.\n• Opción C: En hemorragia posparto activa con hipotensión y útero blando se deben iniciar uterotónicos y masaje de inmediato; no retrasar.\n• Opción D: El útero blando y alto sugiere atonía como causa principal; el curetaje no sustituye masaje y oxitocina, y no está indicado sin sospecha de restos.\n\n### La trampa del examen\nSaltar directamente a la histerectomía o al curetaje. La cirugía se reserva para cuando fallan los uterotónicos y las medidas conservadoras (balón de Bakri, suturas compresivas).\n\n### Perlas de examen\n• Las 4 T: Tono, Trauma, Tejido y Trombina.\n• Segunda línea de uterotónicos: metilergonovina (contraindicada en hipertensión), misoprostol y carboprost (contraindicado en asma).\n• El ácido tranexámico pierde beneficio después de 3 horas.",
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
        text: "Iniciar sulfato de magnesio intravenoso, antihipertensivo de acción rápida (labetalol o hidralazina) y planear interrupción del embarazo según edad gestacional y condiciones maternas-fetales.",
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
        text: "Iniciar heparina de bajo peso molecular profiláctica y diferir antihipertensivos hasta confirmar proteinuria en muestra única.",
        distractorProfile: "heparina_preeclampsia_severa",
        incorrectFeedback:
          "La heparina no es tratamiento de preeclampsia severa; la proteinuria ya está documentada y hay criterios de gravedad que exigen magnesio y antihipertensivos.",
      },
    ],
    correctOptionId: "B",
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
        text: "Hospitalizar, administrar ciclo único de corticoide antenatal (betametasona), iniciar profilaxis antibiótica según protocolo (ej. ampicilina + azitromicina) y vigilancia materno-fetal.",
      },
      {
        id: "C",
        label: "C",
        text: "Dar de alta con reposo absoluto en casa y control ambulatorio semanal sin antibióticos ni corticoides.",
        distractorProfile: "alta_rpm_pretérmino",
        incorrectFeedback:
          "La RPM pretérmina requiere hospitalización inicial, maduración pulmonar fetal con corticoides y profilaxis/ tratamiento antibiótico según edad gestacional y riesgo infeccioso.",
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
    correctOptionId: "B",
    explanation:
      "Es una **ruptura prematura de membranas pretérmino** (31 semanas), sin infección ni compromiso fetal. Entre las 24 y las 34 semanas se hace **manejo expectante hospitalizado**, porque cada semana ganada reduce las complicaciones de la prematuridad:\n- **Corticoide antenatal**: betametasona 12 mg IM cada 24 horas, 2 dosis. Reduce la enfermedad de membrana hialina, la hemorragia intraventricular y la mortalidad neonatal.\n- **Antibiótico profiláctico** por 7 días (por ejemplo, ampicilina más azitromicina): prolonga la latencia hasta el parto y reduce la corioamnionitis.\n- **Sulfato de magnesio** para neuroprotección fetal si el parto se vuelve inminente antes de las 32 semanas.\n- **Vigilancia** de signos de infección (fiebre, taquicardia materna o fetal, útero doloroso, líquido fétido) y de bienestar fetal.\n\nEl embarazo se termina a las 34 semanas, o antes si aparece corioamnionitis, desprendimiento de placenta o compromiso fetal.\n\n**TRAMPA DEL EXAMEN:** Inducir el parto por miedo a la infección. Sin corioamnionitis, a las 31 semanas los riesgos de la prematuridad superan los de esperar con antibiótico y vigilancia.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., bolsa rota antes de las 34 semanas sin infección: hospitalice, ponga corticoide y antibiótico, y vigile. Si aparece fiebre o el bebé se compromete, ahí sí se saca.",
    keyPoints: [
      "RPM 24–34 sem: expectante si no hay infección ni sufrimiento fetal.",
      "Betametasona antenatal mejora outcomes pulmonares neonatales.",
      "Profilaxis ATB según protocolo; no cerclaje en RPM.",
    ],
    theoryContent: `EXPLICACIÓN DEL PROFE BY DR Q
Esta es una pregunta vital en obstetricia porque evalúa el manejo conservador de la RPM lejos del término.
La clave no es inducir el parto solo porque se rompió la fuente.
La clave es:
Prolongar el embarazo y madurar los pulmones del bebé en un ambiente sin infección activa.
¿Qué está ocurriendo realmente?
La paciente presenta:
• Embarazo de 31 semanas.
• Ruptura Prematura de Membranas (RPM) documentada.
• Ausencia de contracciones (cuello cerrado).
• Ausencia de corioamnionitis (afebril, frecuencia cardíaca normal en madre y feto).
Estos hallazgos sugieren:
RPM pretérmino (entre semana 24 y 33.6) sin signos de infección ni trabajo de parto.
¿Por qué hospitalizar y dar maduración (Opción B) es la mejor conducta?
En embarazos pretérminos sin infección intraamniótica:
El mayor riesgo para el feto es la inmadurez pulmonar.
Por lo tanto se requiere:
• Hospitalización estricta.
• Corticoides (Betametasona) para madurar pulmones y reducir hemorragia intraventricular.
• Profilaxis antibiótica de latencia (ampicilina + macrólido) para prevenir infección ascendente y prolongar el embarazo.
¿Por qué NO inducir el parto (Opción A)?
La inducción inmediata está indicada si el embarazo es ≥34 semanas o si existe:
• Corioamnionitis clínica.
• Desprendimiento de placenta.
• Estado fetal no tranquilizador.
Ninguna de estas complicaciones está presente aquí. Inducir a las 31 semanas condenaría al neonato a la Unidad de Cuidados Intensivos.
¿Por qué NO dar de alta (Opción C)?
El manejo ambulatorio de la RPM pretérmino es inseguro por el alto riesgo de:
• Prolapso de cordón.
• Trabajo de parto rápido.
• Corioamnionitis fulminante.
Deben estar bajo monitorización materno-fetal en el hospital.
¿Por qué NO realizar cerclaje cervical (Opción D)?
El cerclaje cervical (suturar el cuello del útero):
Se usa profilácticamente en Incompetencia Cervical (cuello corto < 25 mm sin contracciones) alrededor de las semanas 12-14.
Colocar un cerclaje en el contexto de bolsas rotas es una contraindicación absoluta. Aumentaría drásticamente el riesgo de infección grave (sepsis).
¿Cuál es la trampa de examen?
Muchos estudiantes leen:
"Salida de líquido amniótico confirmada."
Y responden:
Interrupción del embarazo.
Sin embargo:
La regla de oro de la obstetricia es intentar llegar al menos a la semana 34, siempre y cuando no haya signos de infección clínica o alteración fetal.
Perlas de examen
✅ RPM pretérmino (24 a 34 semanas): Corticoides + Antibióticos + Vigilancia (Manejo expectante).
✅ Corticoides de elección: Betametasona 12 mg IM cada 24 horas (2 dosis) o Dexametasona.
✅ RPM a término (≥37 sem) o casi a término (≥34 sem): Inducción del parto.
✅ Fiebre + Taquicardia fetal en contexto de bolsas rotas = Corioamnionitis clínica (Inducir sin importar la semana).
Referencias
• ACOG Practice Bulletin No. 217: Prelabor Rupture of Membranes.
• Williams Obstetrics, 26th Edition.
• UpToDate: Preterm prelabor rupture of membranes: Clinical manifestations and diagnosis.`,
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
        text: "Hemograma, glicemia, tipificación sanguínea y anticuerpos irregulares, tamizaje de VIH, sífilis (VDRL/RPR), hepatitis B (HBsAg) y urocultivo.",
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
        text: "Prueba de tolerancia oral a la glucosa de 75 g en ayunas para descartar diabetes gestacional.",
        distractorProfile: "ttog_primer_trimestre_rutina",
        incorrectFeedback:
          "El tamizaje universal de diabetes gestacional con TTOG se realiza entre 24–28 semanas (o antes si factores de riesgo), no rutinariamente a las 11 semanas.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "Primera consulta prenatal (primer trimestre): hemograma, tipificación sanguínea y anticuerpos irregulares, glicemia, tamizaje obligatorio de VIH, sífilis, hepatitis B, urocultivo y evaluación según riesgo (rubéola, toxoplasma según contexto). TTOG para diabetes gestacional entre 24–28 semanas.\n\nSegún las guías del Ministerio de Salud de Colombia se solicitan hemograma, hemoclasificación con Rh y anticuerpos irregulares (Coombs indirecto), glicemia, VIH, prueba treponémica rápida o VDRL, HBsAg, urocultivo (bacteriuria asintomática), y según el caso rubéola, toxoplasma y citología.",
    keyPoints: [
      "Primer trimestre: VIH, sífilis, HBsAg, tipificación, hemograma, urocultivo.",
      "TTOG diabetes gestacional: 24–28 sem (no a las 11 sem rutinario).",
      "Tamizajes infecciosos no se difieren al tercer trimestre.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nPrimera consulta prenatal = laboratorios de rutina más tamizaje de infecciones transmisibles al bebé (VIH, sífilis, hepatitis B) y urocultivo.\n\n### ¿Qué está ocurriendo realmente?\nEl control prenatal busca detectar desde el inicio condiciones tratables que afectan a la madre o al feto: anemia, diabetes previa, incompatibilidad Rh e infecciones que se transmiten verticalmente. Detectarlas en el primer trimestre permite tratarlas a tiempo.\n\n### ¿Por qué la opción B es la respuesta correcta?\nSegún las guías del Ministerio de Salud de Colombia se solicitan hemograma, hemoclasificación con Rh y anticuerpos irregulares (Coombs indirecto), glicemia, VIH, prueba treponémica rápida o VDRL, HBsAg, urocultivo (bacteriuria asintomática), y según el caso rubéola, toxoplasma y citología.\n\n### ¿Por qué fallan las otras opciones?\n• Opción A: El tamizaje de VIH, sífilis, hepatitis B y tipificación sanguinea debe iniciarse en el primer trimestre según guías de control prenatal.\n• Opción C: Mamografía y colonoscopia no son tamizajes de rutina en el primer trimestre del embarazo; los tamizajes obstétricos iniciales son laboratoriales e infecciosos.\n• Opción D: El tamizaje universal de diabetes gestacional con TTOG se realiza entre 24–28 semanas (o antes si factores de riesgo), no rutinariamente a las 11 semanas.\n\n### La trampa del examen\nPedir la curva de tolerancia a la glucosa en la primera consulta. La prueba de 75 g se hace entre las semanas 24 y 28; al inicio solo se busca diabetes previa con la glicemia en ayunas.\n\n### Perlas de examen\n• La bacteriuria asintomática en el embarazo siempre se trata (riesgo de pielonefritis y parto pretérmino).\n• La sífilis y el VIH se repiten en el tercer trimestre y en el parto según la guía.\n• Madre Rh negativo con Coombs indirecto negativo: inmunoglobulina anti-D a las 28 semanas y tras el parto si el bebé es Rh positivo.",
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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nMigraña con aura o antecedente de TVP = NO estrógenos (categoría 4 de la OMS). Se usan métodos sin estrógeno: DIU, implante o progestágeno solo.\n\n### ¿Qué está ocurriendo realmente?\nLos estrógenos aumentan la síntesis hepática de factores de coagulación y el riesgo de trombosis venosa. En la migraña con aura además aumentan el riesgo de ACV isquémico. Esta paciente tiene las dos condiciones, así que cualquier método combinado (píldora, anillo, parche o inyectable mensual) está contraindicado sin importar la vía.\n\n### ¿Por qué la opción B es la respuesta correcta?\nLos métodos solo con progestágeno (implante, píldora, inyectable trimestral, DIU de levonorgestrel) y el DIU de cobre no aumentan el riesgo trombótico de forma relevante y son categoría 1-2 de la OMS. Los dispositivos de larga duración son además los más eficaces.\n\n### ¿Por qué fallan las otras opciones?\n• Opción A: Los ACO combinados están contraindicados (categoría 4 OMS) en migraña con aura y en antecedente de TVP; aumentan riesgo trombótico.\n• Opción C: El anillo vaginal es anticoncepción combinada; comparte contraindicaciones de estrógeno (migraña con aura, TVP previa).\n• Opción D: Los combinados inyectables mensuales contienen estrógeno y están contraindicados en migraña con aura y antecedente trombótico.\n\n### La trampa del examen\nCreer que la vía no oral (anillo, parche, inyectable mensual) evita el riesgo trombótico. El riesgo viene del estrógeno, no de la vía.\n\n### Perlas de examen\n• Categoría 4 de la OMS para estrógenos: migraña con aura, antecedente de TVP/TEP, trombofilia, fumadora ≥ 35 años con ≥ 15 cigarrillos/día, HTA ≥ 160/100, posparto < 21 días.\n• El DIU de cobre también sirve como anticoncepción de emergencia (hasta 5 días).\n• La migraña SIN aura en menores de 35 años permite estrógenos (categoría 2).",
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
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nCitología ASC-H + colposcopia con cambios mayores = biopsia dirigida. Si la histología confirma lesión de alto grado (NIC 2-3), se trata con escisión (cono o LEEP).\n\n### ¿Qué está ocurriendo realmente?\nASC-H significa que hay células atípicas en las que no se puede descartar una lesión de alto grado. La colposcopia muestra signos mayores (acetoblanco denso, mosaico y vasos atípicos) en una zona de transformación visible. La vacuna previene la mayoría de las lesiones, pero no protege contra todos los tipos de VPH ni contra infecciones adquiridas antes.\n\n### ¿Por qué la opción B es la respuesta correcta?\nEl diagnóstico de la neoplasia intraepitelial es histológico. La biopsia dirigida confirma el grado: NIC 2-3 se trata con escisión con asa (LEEP) o cono, que además es diagnóstica, y NIC 1 se sigue. La conducta se adapta si la paciente desea embarazo (en NIC 2 joven se puede vigilar).\n\n### ¿Por qué fallan las otras opciones?\n• Opción A: ASC-H tiene alto rendimiento para lesión de alto grado (CIN2+); no se debe diferir un año. Requiere evaluación colposcópica con biopsia dirigida.\n• Opción C: Sin diagnóstico histológico de lesión invasora o CIN3, la histerectomía no es primera línea; el algoritmo exige biopsia y tratamiento escisional según resultado.\n• Opción D: La vacuna no trata lesiones ya establecidas; ASC-H con colposcopia anormal requiere biopsia, no observación.\n\n### La trampa del examen\nPensar que la vacunación completa permite solo observar una citología de alto grado. La vacuna no trata lesiones existentes y no cubre el 100% de los tipos oncogénicos.\n\n### Perlas de examen\n• ASC-H y HSIL siempre van a colposcopia (nunca solo repetir citología).\n• La histerectomía no es tratamiento de una NIC.\n• Tamizaje en Colombia: prueba de VPH desde los 30 años; citología de 25 a 29 años.",
  },
];
