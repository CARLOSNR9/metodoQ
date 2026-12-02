import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UMNG — Edición #1 (26 jul 2026) · Preguntas #71–#80.
 */
export const UMNG_CONV_2026_07_26_71_80_QUESTIONS: TrainingQuestion[] = [
  {
    id: "umng-conv-2026-07-26-71",
    university: "UMNG",
    examArea: "GINECOLOGÍA Y OBSTETRICIA / URGENCIAS",
    topic: "GINECOLOGÍA Y OBSTETRICIA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Multípara de 34 años, con embarazo de 37 semanas, se encuentra hospitalizada con diagnóstico de Preeclampsia Severa en manejo con Sulfato de Magnesio y Labetalol. Súbitamente, la paciente se queja de un dolor insoportable, desgarrador, en el epigastrio y el hipocondrio derecho, que se irradia hacia la escápula y el hombro derecho. Inmediatamente después, presenta palidez extrema, diaforesis, y su presión arterial cae drásticamente de 160/110 mmHg a 70/40 mmHg, con una frecuencia cardíaca de 135 lpm. El abdomen se torna distendido y doloroso difusamente. Los laboratorios de hace 4 horas mostraban Plaquetas en 45.000, AST 850 U/L y ALT 920 U/L. ¿Cuál es el diagnóstico más probable de esta catástrofe y la conducta inmediata a seguir?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Ruptura de un aneurisma aórtico abdominal / Traslado para Angio-TC inmediato.",
        distractorProfile: "wrong_etiology_for_context",
        incorrectFeedback: "El contexto de preeclampsia, transaminasas elevadas y el dolor focalizado en hipocondrio derecho gritan etiología hepática, no aórtica."
      },
      {
        id: "B",
        label: "B",
        text: "Ruptura uterina espontánea / Cesárea de emergencia y reparación uterina.",
        distractorProfile: "classic_obstetric_mimic",
        incorrectFeedback: "La ruptura uterina causa dolor pélvico inferior y pérdida de estación fetal, no irradiación a la escápula ni elevación extrema de transaminasas previa."
      },
      {
        id: "C",
        label: "C",
        text: "Embolismo de líquido amniótico / Intubación orotraqueal y reanimación cardiopulmonar.",
        distractorProfile: "cardiogenic_shock_mimic",
        incorrectFeedback: "El embolismo causa colapso cardiovascular y paro respiratorio, pero no explica el dolor en hipocondrio irradiado al hombro."
      },
      {
        id: "D",
        label: "D",
        text: "Ruptura de hematoma subcapsular hepático / Activación de transfusión masiva y Laparotomía de urgencia."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa una complicación catastrófica del síndrome HELLP.\n\nLa clave no es pensar en una causa ginecológica del dolor.\nLa clave es:\nHELLP + dolor súbito en hipocondrio derecho irradiado al hombro + choque = ruptura de hematoma subcapsular hepático: transfusión masiva y laparotomía.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Preeclampsia grave en tratamiento.\n- Plaquetas de 45.000 y transaminasas cercanas a 900 (síndrome HELLP).\n- Dolor súbito e intenso en epigastrio e hipocondrio derecho, irradiado al hombro derecho.\n- Palidez, diaforesis y caída de la presión de 160/110 a 70/40.\n- Abdomen distendido y doloroso.\n\nEsto corresponde a:\nRuptura de un hematoma subcapsular hepático con hemoperitoneo y choque hemorrágico.\n\nRecordemos la fisiopatología:\n• En el HELLP hay daño del endotelio y microtrombos en el hígado.\n• La necrosis y el sangrado se acumulan bajo la cápsula del hígado (hematoma subcapsular).\n• Si la cápsula se rompe, la sangre pasa a la cavidad abdominal.\n• La sangre irrita el diafragma y produce dolor referido al hombro (signo de Kehr).\n\nPor lo tanto:\nSe activa el código rojo y la transfusión masiva (glóbulos rojos, plasma, plaquetas), se lleva a laparotomía de urgencia con cirugía general para control del sangrado hepático (empaquetamiento) y se extrae el feto. La angioembolización es una opción en centros con disponibilidad.\n\n¿Por qué la opción D es la respuesta correcta?\nEl cuadro es característico de la ruptura del hematoma hepático en el HELLP, y su manejo es la reanimación con transfusión masiva y la cirugía inmediata.\n\n¿Por qué fallan las otras opciones?\n- Opción A (aneurisma aórtico): no corresponde a una gestante joven con HELLP y dolor en hipocondrio derecho.\n- Opción B (ruptura uterina): produce dolor abdominal bajo, pérdida de la presentación fetal y alteración del monitoreo, no dolor en hipocondrio irradiado al hombro ni transaminasas tan altas.\n- Opción C (embolia de líquido amniótico): produce colapso cardiorrespiratorio y coagulopatía, típicamente en el parto, sin dolor localizado en el hipocondrio.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Embarazada en choque = causa uterina u obstétrica.\"\nPero el examen exige priorizar:\nEl contexto de HELLP y la localización del dolor.\nEl dato decisivo es:\nDolor en hipocondrio derecho irradiado al hombro con choque en una paciente con HELLP.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar hematoma hepático en toda paciente con HELLP y dolor en hipocondrio derecho.\n2. Si está estable: ecografía o tomografía para buscar el hematoma.\n3. Si hay ruptura con choque: código rojo y transfusión masiva.\n4. Laparotomía de urgencia con control del sangrado hepático.\n5. Terminar el embarazo.\n\nPerlas de examen\n✅ HELLP: hemólisis, enzimas hepáticas elevadas y plaquetas bajas.\n✅ El dolor en epigastrio o hipocondrio derecho es un signo de alarma en la preeclampsia.\n✅ El hematoma subcapsular hepático intacto puede manejarse de forma conservadora con vigilancia.\n✅ La ruptura tiene una mortalidad materna muy alta.\n✅ El signo de Kehr es dolor en el hombro por sangre que irrita el diafragma.\n\nReferencias\n• ACOG Practice Bulletin 222: Gestational Hypertension and Preeclampsia.\n• Williams Obstetrics.\n• Ministerio de Salud de Colombia: Guía de práctica clínica de complicaciones hipertensivas del embarazo.",
    correctOptionId: "D",
    explanation: "La paciente cursa con Síndrome de HELLP (plaquetas bajas y transaminasas casi en 1.000) complicado con Ruptura de Hematoma Subcapsular Hepático. El dolor súbito en hipocondrio derecho irradiado al hombro (Signo de Kehr, por sangre en diafragma) asociado a choque hipovolémico fulminante es la presentación clásica. El hígado congestivo sangra bajo su cápsula y estalla vaciando sangre al peritoneo. Requiere transfusión masiva y Laparotomía inmediata para empaquetamiento hepático (Packing).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., cuando una embarazada con preeclampsia se queja de que le arde 'la boca del estómago' (epigastralgia), no le des milanta. Es su hígado hinchándose. Si esa paciente de repente grita, se pone blanca y la presión se va al suelo, su hígado acaba de estallar. Tienes 5 minutos para cruzar sangre y abrir ese abdomen. Compresas tibias, compresión (Packing) y saca al bebé rápido para que el útero no robe más sangre.",
    keyPoints: [
      "Cuando veas: Preeclampsia/HELLP + Dolor agudo en Hipocondrio Derecho irradiado a escápula + Choque (Hipotensión).",
      "Debes pensar en: Ruptura Hepática Subcapsular. Manejo: Transfusión masiva + Laparotomía inmediata.",
      "Tema: Obstetricia / Complicaciones Preeclampsia."
    ]
  },
  {
    id: "umng-conv-2026-07-26-72",
    university: "UMNG",
    examArea: "TOXICOLOGÍA / URGENCIAS",
    topic: "TOXICOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un soldado de 40 años es traído el lunes en la mañana a sanidad militar por sus compañeros, quienes refieren que el paciente estuvo bebiendo \"licor artesanal\" (chirrinchi) durante el fin de semana. El paciente luce severamente embriagado, confuso, con respiración profunda y rápida (Kussmaul) y se queja de dolor abdominal. El síntoma que más le angustia es que \"ve como si estuviera nevando\" (visión borrosa con escotomas centelleantes). Los gases arteriales revelan: pH 6.90, HCO3 5 mEq/L, PCO2 20 mmHg. El anión gap es de 32 (marcadamente elevado). ¿Cuál es el tratamiento antidótico ESPECÍFICO e INMEDIATO indicado para evitar la ceguera permanente y la muerte?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Fomepizol o Etanol intravenoso seguido de Hemodiálisis urgente."
      },
      {
        id: "B",
        label: "B",
        text: "Infusión de Bicarbonato de Sodio y administración de Flumazenil.",
        distractorProfile: "supportive_wrong_antidote",
        incorrectFeedback: "El bicarbonato no bloquea el metabolismo del metanol. El flumazenil es para benzodiacepinas."
      },
      {
        id: "C",
        label: "C",
        text: "Naloxona y Tiamina (Vitamina B1) a dosis altas.",
        distractorProfile: "alcoholic_encephalopathy_treatment",
        incorrectFeedback: "La Tiamina previene Wernicke, pero no es antídoto para la intoxicación por metanol."
      },
      {
        id: "D",
        label: "D",
        text: "Azul de Metileno intravenoso.",
        distractorProfile: "methemoglobinemia_antidote",
        incorrectFeedback: "El Azul de Metileno es el antídoto para la metahemoglobinemia, no para los alcoholes tóxicos."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa la intoxicación por metanol.\n\nLa clave no es el azul de metileno.\nLa clave es:\nLicor artesanal + visión de \"nieve\" + acidosis metabólica grave con anión gap alto = metanol: fomepizol o etanol y hemodiálisis.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 40 años.\n- Licor artesanal.\n- Confusión y dolor abdominal.\n- Respiración de Kussmaul.\n- Visión borrosa con escotomas.\n- pH de 6,90 y anión gap de 32.\n\nEsto corresponde a:\nIntoxicación por metanol.\n\nRecordemos la enfermedad:\n• El metanol se convierte en ácido fórmico.\n• El ácido fórmico daña el nervio óptico.\n• Fomepizol o etanol bloquean la conversión.\n• Hemodiálisis retira el tóxico.\n• Ácido fólico ayuda a eliminar el fórmico.\n• Brecha osmolar alta al inicio.\n\nPor lo tanto:\nSe da fomepizol o etanol, bicarbonato, ácido fólico y hemodiálisis.\n\n¿Por qué la opción A es la respuesta correcta?\nEs el tratamiento específico.\n\n¿Por qué fallan las otras opciones?\n- Opción B (flumazenil): no corresponde.\n- Opción C (naloxona y tiamina): no corresponde.\n- Opción D (azul de metileno): es para metahemoglobinemia.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Borracho = alcohol común.\"\nPero el examen exige priorizar:\nLa visión.\nEl dato decisivo es:\nVisión de nieve con acidosis grave.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Gases.\n2. Brecha osmolar.\n3. Fomepizol o etanol.\n4. Hemodiálisis.\n5. Ácido fólico.\n\nPerlas de examen\n✅ Licor artesanal.\n✅ Visión de nieve.\n✅ Anión gap alto.\n✅ Fomepizol.\n✅ Hemodiálisis.\n\nReferencias\n• EXTRIP: Methanol poisoning (2015).\n• Goldfrank's Toxicologic Emergencies.\n• Ministerio de Salud de Colombia: Guías para el manejo de urgencias toxicológicas.",
    correctOptionId: "A",
    explanation: "El consumo de licor artesanal sumado a acidosis metabólica severa con anión gap alto y sintomatología visual ('tormenta de nieve') es el cuadro patognomónico de Intoxicación por Metanol. El asesino es su metabolito, el Ácido Fórmico, producido por la Alcohol Deshidrogenasa. Se debe bloquear esta enzima con Fomepizol o Etanol (que compite por la enzima). Dada la acidosis severa (pH 6.90), requiere además hemodiálisis inmediata.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., curar a un paciente emborrachándolo más es una ironía bella. Si te llega al monte y no tienes Fomepizol, dale Aguardiente o Vodka por sonda. El hígado estará tan ocupado emborrachándose con el alcohol bueno (Etanol) que no metabolizará el Metanol en ácido fórmico. Lo mantienes 'prendido' hasta que llegue a diálisis.",
    keyPoints: [
      "Cuando veas: Consumo de licor artesanal + Acidosis metabólica profunda (Anión Gap alto) + Alteración Visual (escotomas).",
      "Debes pensar en: Intoxicación por Metanol. Antídoto: Fomepizol o Etanol. Requiere Hemodiálisis si pH <7.20.",
      "Tema: Toxicología / Alcoholes Tóxicos."
    ]
  },
  {
    id: "umng-conv-2026-07-26-73",
    university: "UMNG",
    examArea: "PEDIATRÍA / INFECTOLOGÍA",
    topic: "PEDIATRÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un niño de 3 años es llevado a urgencias por presentar fiebre de 39.5°C, irritabilidad, fotofobia y rigidez de nuca de 24 horas de evolución. Al examen físico se evidencian signos de Brudzinski y Kernig positivos. No hay lesiones en la piel. Se realiza una punción lumbar cuyo LCR es turbio, con 2.500 leucocitos (95% neutrófilos), glucosa de 15 mg/dL (sérica en 90) y proteínas de 180 mg/dL. El Gram del LCR reporta diplococos Gram positivos (Streptococcus pneumoniae). Usted decide iniciar el manejo médico. Según la evidencia actual para prevenir secuelas neurológicas severas, ¿cuál es el momento EXACTO en el que debe administrarse la Dexametasona intravenosa?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Inmediatamente DESPUÉS de haber infundido la primera dosis del esquema antibiótico.",
        distractorProfile: "late_administration_failure",
        incorrectFeedback: "Si das el antibiótico primero, estallas a las bacterias y causas inflamación masiva. El corticoide después ya no sirve para prevenir daño."
      },
      {
        id: "B",
        label: "B",
        text: "Solamente si el paciente presenta convulsiones en las primeras 48 horas de tratamiento.",
        distractorProfile: "wrong_indication_seizures",
        incorrectFeedback: "Los esteroides se usan de forma profiláctica para evitar sordera, no son anticonvulsivantes."
      },
      {
        id: "C",
        label: "C",
        text: "Entre 15 y 20 minutos ANTES, o simultáneamente con la primera dosis de antibiótico."
      },
      {
        id: "D",
        label: "D",
        text: "La Dexametasona está contraindicada en meningitis por neumococo debido a que reduce la penetración de la vancomicina al SNC.",
        distractorProfile: "theoretical_risk_over_benefit",
        incorrectFeedback: "Existe el riesgo teórico, pero el beneficio clínico sobre la prevención de secuelas supera este riesgo; se recomienda continuar."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa el momento correcto de la dexametasona en la meningitis bacteriana.\n\nLa clave no es si dar o no dar la dexametasona.\nLa clave es:\nLa dexametasona se da 15-20 minutos antes o al mismo tiempo que la primera dosis de antibiótico.\n\n¿Qué está ocurriendo realmente?\nEl niño presenta:\n- 3 años de edad.\n- Fiebre, irritabilidad, fotofobia y rigidez de nuca.\n- Signos de Kernig y Brudzinski positivos.\n- LCR turbio con 2.500 leucocitos de predominio neutrofílico, glucosa baja y proteínas altas.\n- Gram con diplococos grampositivos.\n\nEsto corresponde a:\nMeningitis bacteriana por Streptococcus pneumoniae.\n\nRecordemos por qué se usa la dexametasona:\n• Al morir, las bacterias liberan componentes de su pared que desencadenan una gran respuesta inflamatoria.\n• Esa inflamación es la que daña el oído interno y el cerebro.\n• La dexametasona reduce esa inflamación si ya está actuando cuando el antibiótico destruye las bacterias.\n• Reduce la sordera en la meningitis por Haemophilus influenzae tipo b y las secuelas en la neumocócica.\n\nPor lo tanto:\nSe administra dexametasona 0,15 mg/kg IV cada 6 horas por 2-4 días, iniciando 15-20 minutos antes o junto con la primera dosis de antibiótico (ceftriaxona o cefotaxima más vancomicina mientras se conoce la sensibilidad del neumococo).\n\n¿Por qué la opción C es la respuesta correcta?\nLa dexametasona solo es útil si se da antes o junto con el antibiótico, para frenar la inflamación que se desencadena cuando mueren las bacterias.\n\n¿Por qué fallan las otras opciones?\n- Opción A (después del antibiótico): si se da tarde, la cascada inflamatoria ya empezó y pierde su beneficio. Si el antibiótico ya se dio, algunas guías permiten darla hasta 1 hora después, pero lo ideal es antes o al mismo tiempo.\n- Opción B (solo si convulsiona): la dexametasona no es un anticonvulsivante; se usa para prevenir secuelas.\n- Opción D (contraindicada por la vancomicina): existe la preocupación teórica de que reduzca su paso al sistema nervioso, pero el beneficio supera el riesgo y se recomienda.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Primero el antibiótico, que es lo que mata la bacteria.\"\nPero el examen exige priorizar:\nEl momento de la dexametasona.\nEl dato decisivo es:\nMeningitis bacteriana en la que todavía no se ha dado el antibiótico.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar meningitis bacteriana.\n2. Hemocultivos y punción lumbar (sin retrasar el antibiótico).\n3. Dexametasona 15-20 minutos antes o con la primera dosis de antibiótico.\n4. Ceftriaxona o cefotaxima más vancomicina.\n5. Audiometría en el seguimiento.\n\nPerlas de examen\n✅ Dexametasona: antes o con el antibiótico, nunca mucho después.\n✅ Su mayor beneficio es prevenir la sordera.\n✅ Neumococo: cefalosporina de tercera generación + vancomicina mientras llega la sensibilidad.\n✅ LCR bacteriano: neutrófilos, glucosa baja y proteínas altas.\n✅ No se recomienda en la meningitis neonatal.\n\nReferencias\n• IDSA: Practice Guidelines for the Management of Bacterial Meningitis.\n• American Academy of Pediatrics: Red Book, Report of the Committee on Infectious Diseases.\n• Brouwer MC, et al. Corticosteroids for acute bacterial meningitis. Cochrane Database (2015).",
    correctOptionId: "C",
    explanation: "En la meningitis bacteriana pediátrica (especialmente por H. influenzae y S. pneumoniae), el uso de Dexametasona previene la sordera neurosensorial. Para ser efectiva, debe administrarse 15-20 minutos ANTES o CON la primera dosis de antibiótico. Esto garantiza que el antiinflamatorio esté actuando cuando el antibiótico destruya a las bacterias y libere citoquinas.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., imagínate que el cerebro del niño es una habitación llena de globos de agua sucia (bacterias). El antibiótico es un alfiler. Si pinchas los globos, el agua ensucia todo (inflamación letal). La Dexametasona es cubrir las paredes con plástico protector. Tienes que poner el plástico ANTES de explotar los globos. Si lo haces al revés, curas la meningitis pero dejas al niño sordo.",
    keyPoints: [
      "Cuando veas: Meningitis Bacteriana Pediátrica y prescripción de Dexametasona.",
      "Debes pensar en: Aplicar 15-20 min ANTES o CON la primera dosis del antibiótico. Objetivo: Prevenir sordera neurosensorial.",
      "Tema: Pediatría / Infectología - Meningitis."
    ]
  },
  {
    id: "umng-conv-2026-07-26-74",
    university: "UMNG",
    examArea: "TRAUMA / ORTOPEDIA",
    topic: "ORTOPEDIA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un conductor de 35 años sufre un accidente de tránsito frontal al chocar su vehículo contra un árbol. Él no llevaba puesto el cinturón de seguridad y sus rodillas impactaron violentamente contra el tablero del auto (mecanismo de \"dashboard injury\"). A su ingreso a urgencias, se queja de dolor severo en la cadera derecha. Al examen físico, la extremidad inferior derecha se encuentra acortada, en rotación INTERNA y en aducción (flexionada y cruzada sobre la línea media). Los pulsos distales están presentes. ¿Cuál es el diagnóstico clínico más probable y la complicación más temida si no se resuelve antes de 6 horas?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Fractura del cuello femoral / Trombosis venosa profunda.",
        distractorProfile: "opposite_rotation_fracture",
        incorrectFeedback: "La fractura de cadera cursa con acortamiento, pero la pierna se presenta en rotación EXTERNA, no interna."
      },
      {
        id: "B",
        label: "B",
        text: "Luxación POSTERIOR de cadera / Necrosis avascular de la cabeza femoral."
      },
      {
        id: "C",
        label: "C",
        text: "Luxación ANTERIOR de cadera / Lesión de la arteria femoral.",
        distractorProfile: "anterior_luxation_wrong_stance",
        incorrectFeedback: "La luxación anterior es rara (piernas abiertas) y presenta la pierna en rotación EXTERNA."
      },
      {
        id: "D",
        label: "D",
        text: "Fractura de la diáfisis femoral / Síndrome de embolia grasa.",
        distractorProfile: "diaphyseal_fracture_mimic",
        incorrectFeedback: "Una fractura diafisiaria presentaría deformidad inestable del muslo, no esta postura articular clásica."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ortopedia porque evalúa la luxación posterior de cadera.\n\nLa clave no es pensar en fractura del cuello femoral.\nLa clave es:\nRodilla contra el tablero + pierna acortada, en rotación interna y aducción = luxación posterior de cadera: reducir en menos de 6 horas para evitar la necrosis de la cabeza femoral.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 35 años.\n- Choque frontal sin cinturón.\n- Rodillas contra el tablero.\n- Pierna acortada, en rotación interna y aducción.\n- Pulsos presentes.\n\nEsto corresponde a:\nLuxación posterior de cadera.\n\nRecordemos la diferencia:\n• Posterior: rotación interna y aducción; la más frecuente.\n• Anterior: rotación externa y abducción.\n• Fractura del cuello: rotación externa.\n• Riesgos: necrosis de la cabeza femoral y lesión del nervio ciático.\n\nPor lo tanto:\nSe reduce de urgencia bajo sedación y se evalúa el nervio ciático.\n\n¿Por qué la opción B es la respuesta correcta?\nNombra la lesión y su complicación.\n\n¿Por qué fallan las otras opciones?\n- Opción A (cuello femoral): rotación externa.\n- Opción C (anterior): rotación externa.\n- Opción D (diáfisis): no produce esta postura.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Pierna acortada = fractura.\"\nPero el examen exige priorizar:\nLa rotación.\nEl dato decisivo es:\nRotación interna y aducción.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Radiografía.\n2. Nervio ciático.\n3. Reducción.\n4. TC.\n5. Seguimiento.\n\nPerlas de examen\n✅ Posterior: rotación interna.\n✅ Tablero.\n✅ Menos de 6 horas.\n✅ Necrosis.\n✅ Ciático.\n\nReferencias\n• Rockwood y Green. Fracturas en el adulto.\n• Campbell. Cirugía ortopédica.\n• ATLS: Advanced Trauma Life Support, 10.ª edición.",
    correctOptionId: "B",
    explanation: "El trauma por impacto de rodilla contra el tablero empuja la cabeza femoral hacia atrás (Luxación Posterior de cadera). La postura clásica es la del 'bañista púdico' (pierna acortada, aducción y rotación INTERNA). Es una urgencia ortopédica absoluta: si no se reduce en menos de 6 horas, la isquemia vascular causará Necrosis Avascular de la cabeza femoral.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., si la cadera se salió hacia atrás, se está estrangulando su propia arteria. Tienes un cronómetro de 6 horas. Nada de pedir resonancias magnéticas. Sedación profunda en urgencias, tracciona el fémur hacia el techo con todas tus fuerzas hasta que escuches el 'clack' de la cabeza volviendo al acetábulo. Acabas de salvarle su articulación.",
    keyPoints: [
      "Cuando veas: Impacto rodilla contra tablero + Pierna acortada + Rotación INTERNA.",
      "Debes pensar en: Luxación Posterior de Cadera. Complicación temida: Necrosis Avascular. (Nervio en riesgo: Ciático).",
      "Tema: Ortopedia / Urgencias de Cadera."
    ]
  },
  {
    id: "umng-conv-2026-07-26-75",
    university: "UMNG",
    examArea: "MEDICINA INTERNA / NEUROLOGÍA - UCI",
    topic: "NEUROLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Mujer de 30 años, con diagnóstico de Miastenia Gravis en tratamiento crónico con Piridostigmina oral. Acude a urgencias por una infección urinaria para la cual el médico de triaje, por error, le prescribió Ciprofloxacina. A las 12 horas de haber tomado el antibiótico, la paciente ingresa cargada por sus familiares: presenta ptosis palpebral bilateral severa, incapacidad para deglutir (voz nasal y babeo constante por retención de secreciones) y franca dificultad respiratoria. Su patrón respiratorio es paradójico (el abdomen se hunde al inspirar) y su capacidad vital forzada (FVC) medida junto a la cama ha caído a 10 ml/kg. ¿Cuál es la conducta INMEDIATA de elección para salvar la vida de la paciente?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Administrar una dosis alta adicional de Piridostigmina IV o Neostigmina para revertir la debilidad diafragmática muscular.",
        distractorProfile: "fatal_cholinergic_crisis",
        incorrectFeedback: "Aumentar la Piridostigmina en crisis severa puede precipitar una 'Crisis Colinérgica' masiva, ahogando a la paciente en sus propias secreciones."
      },
      {
        id: "B",
        label: "B",
        text: "Proceder a la Intubación Orotraqueal y ventilación mecánica invasiva inmediata."
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar terapia con Inmunoglobulina Intravenosa (IGIV) y esperar respuesta en las siguientes 2 horas.",
        distractorProfile: "disease_modifying_over_airway",
        incorrectFeedback: "La IGIV es el tratamiento definitivo, pero tarda 24-72 horas. La paciente hará paro respiratorio en minutos."
      },
      {
        id: "D",
        label: "D",
        text: "Administrar Atropina a altas dosis para secar las secreciones y evitar la broncoaspiración.",
        distractorProfile: "symptomatic_instead_of_definitive",
        incorrectFeedback: "Secar secreciones no arregla el diafragma paralizado y dificulta el destete del ventilador después."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurología porque evalúa la prioridad en la crisis miasténica con falla respiratoria.\n\nLa clave no es el tratamiento de la miastenia en sí.\nLa clave es:\nEn la crisis miasténica con falla respiratoria inminente, lo primero es asegurar la vía aérea con intubación.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Miastenia gravis en tratamiento con piridostigmina.\n- Infección urinaria tratada con ciprofloxacina (fármaco que empeora la miastenia).\n- Ptosis bilateral, disfagia, voz nasal y babeo.\n- Respiración paradójica (el abdomen se hunde al inspirar).\n- Capacidad vital de 10 mL/kg.\n\nEsto corresponde a:\nCrisis miasténica con falla respiratoria inminente.\n\nRecordemos los desencadenantes y los criterios de intubación:\n• Desencadenantes: infecciones, cirugía, embarazo, suspensión del tratamiento y fármacos (fluoroquinolonas, aminoglucósidos, magnesio, betabloqueadores).\n• Criterios de intubación: capacidad vital menor de 15-20 mL/kg, fuerza inspiratoria negativa más débil que -20 a -30 cmH2O, respiración paradójica, incapacidad para manejar las secreciones.\n• La saturación y los gases se alteran tarde: no hay que esperarlos.\n\nPor lo tanto:\nSe intuba de forma electiva y controlada, se suspende el fármaco desencadenante (ciprofloxacina), se suspende temporalmente la piridostigmina mientras está intubada, y se inicia inmunoglobulina IV o plasmaféresis, además del manejo de la infección con un antibiótico seguro.\n\n¿Por qué la opción B es la respuesta correcta?\nCon capacidad vital de 10 mL/kg, respiración paradójica y disfagia con babeo, la paciente puede hacer un paro respiratorio; la intubación es lo que le salva la vida.\n\n¿Por qué fallan las otras opciones?\n- Opción A (más piridostigmina o neostigmina): puede precipitar una crisis colinérgica y aumentar las secreciones; no resuelve la falla respiratoria inmediata.\n- Opción C (inmunoglobulina y esperar): es el tratamiento de la crisis, pero tarda días en actuar; se da después de asegurar la vía aérea.\n- Opción D (atropina): seca las secreciones, pero no mejora la debilidad del diafragma.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que tratar la miastenia con su tratamiento específico.\"\nPero el examen exige priorizar:\nLa vía aérea y la ventilación.\nEl dato decisivo es:\nCapacidad vital de 10 mL/kg con respiración paradójica.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Medir la capacidad vital y la fuerza inspiratoria de forma seriada.\n2. Intubar si cumple criterios, sin esperar la hipoxemia.\n3. Suspender los fármacos desencadenantes.\n4. Inmunoglobulina IV o plasmaféresis.\n5. Tratar el desencadenante y luego reiniciar la terapia inmunosupresora.\n\nPerlas de examen\n✅ Capacidad vital menor de 15-20 mL/kg: intubar.\n✅ Fluoroquinolonas y aminoglucósidos empeoran la miastenia.\n✅ La plasmaféresis y la inmunoglobulina son el tratamiento de la crisis.\n✅ La prueba de edrofonio ya no se usa en la crisis.\n✅ La crisis colinérgica da secreciones abundantes, miosis y fasciculaciones.\n\nReferencias\n• International consensus guidance for management of myasthenia gravis (Neurology, 2021).\n• Adams y Victor. Principios de neurología.\n• Harrison. Principios de medicina interna.",
    correctOptionId: "B",
    explanation: "La paciente cursa con una Crisis Miasténica (precipitada por infección y fluoroquinolonas) y falla ventilatoria inminente por fatiga diafragmática. La respiración paradójica y la FVC < 15 ml/kg son indicaciones absolutas de INTUBACIÓN. Asegurar la vía aérea es el único paso que evita el paro. Las terapias modificadoras (IGIV o Plasmaféresis) se inician después de asegurar la ventilación.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., la miastenia te apaga los músculos de arriba hacia abajo. Si la paciente ya no pasa saliva y la barriga se le hunde al respirar, se asfixia frente a ti. No llames a pedir inmunoglobulina aún; ponle un tubo endotraqueal. Ojo: avísale al anestesiólogo el diagnóstico (son muy sensibles al Rocuronio).",
    keyPoints: [
      "Cuando veas: Crisis Miasténica + Incapacidad deglución + FVC < 15 ml/kg o respiración paradójica.",
      "Debes pensar en: Intubación Inmediata. El manejo del ABC precede al tratamiento inmunológico (Plasmaféresis/IGIV).",
      "Tema: Neurología Crítica / Crisis Miasténica."
    ]
  },
  {
    id: "umng-conv-2026-07-26-76",
    university: "UMNG",
    examArea: "GINECOLOGÍA Y OBSTETRICIA / URGENCIAS",
    topic: "GINECOLOGÍA Y OBSTETRICIA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Multípara de 38 semanas de gestación ingresa a urgencias en trabajo de parto en fase activa (dilatación de 6 cm). Las membranas están íntegras, y por indicación obstétrica, el médico de turno procede a realizar una amniotomía (ruptura artificial de las membranas). Inmediatamente después de rasgar las bolsas, se produce una salida de líquido claro mezclado con un sangrado vaginal rojo rutilante y franco. En el mismo instante de la ruptura, el monitor fetal, que venía marcando 140 lpm con buena variabilidad, cae bruscamente a una bradicardia fetal profunda de 60 latidos por minuto y se mantiene así. La madre no refiere dolor y sus signos vitales están perfectos. ¿Cuál es el diagnóstico clínico definitivo y la acción salvavidas a realizar?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Desprendimiento prematuro de placenta (Abruptio) / Reanimación intrauterina y observación.",
        distractorProfile: "wrong_bleeding_source_abruptio",
        incorrectFeedback: "El abruptio cursa con hipertonía uterina, dolor continuo y sangrado oscuro. La paciente no tiene dolor."
      },
      {
        id: "B",
        label: "B",
        text: "Placenta Previa / Traslado inmediato a Cesárea.",
        distractorProfile: "wrong_bleeding_source_previa",
        incorrectFeedback: "En placenta previa el sangrado es indoloro, pero rara vez produce bradicardia fetal instantánea tras romper membranas."
      },
      {
        id: "C",
        label: "C",
        text: "Vasa Previa (Ruptura de vasos fetales previos) / Cesárea de emergencia INMEDIATA (Categoría I)."
      },
      {
        id: "D",
        label: "D",
        text: "Ruptura de seno marginal placentario / Terapia expectante y vigilancia estricta del monitor.",
        distractorProfile: "expectant_management_fatal",
        incorrectFeedback: "Con bradicardia de 60, si haces terapia expectante, el bebé morirá exanguinado en 5 minutos."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa la vasa previa, una urgencia en la que el que sangra es el feto.\n\nLa clave no es el estado de la madre.\nLa clave es:\nSangrado al romper las membranas con bradicardia fetal inmediata y madre estable sin dolor = vasa previa rota: cesárea de emergencia.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Gestación a término en trabajo de parto activo.\n- Amniotomía.\n- Inmediatamente: sangrado rojo rutilante.\n- Caída brusca de la frecuencia fetal de 140 a 60 lpm.\n- Madre sin dolor y con signos vitales normales.\n\nEsto corresponde a:\nVasa previa rota: sangrado de los vasos fetales.\n\nRecordemos qué es la vasa previa:\n• Son vasos fetales que corren por las membranas, sin protección de la placenta ni del cordón, y pasan por encima del orificio cervical.\n• Al romperse las membranas, esos vasos se rompen.\n• La sangre que se pierde es del feto, cuyo volumen total es muy pequeño.\n• Por eso el feto entra en choque en minutos mientras la madre se mantiene estable.\n\nPor lo tanto:\nSe hace una cesárea de emergencia inmediata (categoría 1) y se avisa a neonatología para reanimar y transfundir al recién nacido.\n\n¿Por qué la opción C es la respuesta correcta?\nSolo la extracción inmediata del feto puede salvarlo de la hemorragia; cada minuto cuenta.\n\n¿Por qué fallan las otras opciones?\n- Opción A (desprendimiento de placenta): cursa con dolor, hipertonía uterina y sangrado oscuro; aquí la madre no tiene dolor.\n- Opción B (placenta previa): da sangrado indoloro, pero suele manifestarse antes del trabajo de parto y no produce bradicardia fetal inmediata al romper las membranas; además, no se rompen membranas si se sabe que hay placenta previa.\n- Opción D (seno marginal con conducta expectante): con bradicardia fetal de 60, esperar llevaría a la muerte fetal.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"La madre está estable, entonces no es tan grave.\"\nPero el examen exige priorizar:\nEl estado del feto: la sangre que se pierde es fetal.\nEl dato decisivo es:\nSangrado y bradicardia fetal inmediatamente después de la amniotomía.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer el sangrado con bradicardia fetal tras la ruptura de membranas.\n2. Sospechar vasa previa.\n3. Cesárea de emergencia inmediata.\n4. Neonatología lista para reanimación y transfusión.\n5. Prevención: diagnóstico prenatal con ecografía Doppler transvaginal.\n\nPerlas de examen\n✅ Vasa previa: sangra el feto, no la madre.\n✅ Tríada: ruptura de membranas + sangrado + bradicardia fetal.\n✅ Factores de riesgo: inserción velamentosa del cordón, placenta baja, placenta bilobulada y fertilización in vitro.\n✅ Con diagnóstico prenatal, se programa la cesárea hacia las 34-37 semanas.\n✅ Diferenciar de la placenta previa, en la que la que sangra es la madre.\n\nReferencias\n• Society for Maternal-Fetal Medicine: Diagnosis and management of vasa previa (2015).\n• Royal College of Obstetricians and Gynaecologists: Green-top Guideline 27b, vasa praevia.\n• Williams Obstetrics.",
    correctOptionId: "C",
    explanation: "El cuadro es patognomónico de Vasa Previa Rota. Al hacer la amniotomía, el médico rasgó vasos fetales que cruzaban el cérvix. El sangrado es fetal, no materno. Como el feto tiene muy poca volemia (300 ml), perder una mínima cantidad produce choque hipovolémico fulminante y bradicardia instantánea. La madre se mantiene estable y sin dolor. La intervención es CESÁREA DE EMERGENCIA STAT.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., metes el amniótomo, rasgas las bolsas para acelerar el parto, y ¡pum!, sale un charco de sangre y el monitor hace línea plana. Acabas de cortarle la yugular al bebé. La mamá está fresca como lechuga, pero su hijo se desangra hacia la camilla. Grita pidiendo el quirófano en Código Rojo fetal; tienes 5 minutos o sacarás un óbito.",
    keyPoints: [
      "Cuando veas: Amniotomía -> Sangrado rojo indoloro -> Bradicardia Fetal Súbita.",
      "Debes pensar en: Vasa Previa Rota. El feto se está desangrando. Tratamiento: Cesárea Stat.",
      "Tema: Obstetricia / Hemorragias del Tercer Trimestre."
    ]
  },
  {
    id: "umng-conv-2026-07-26-77",
    university: "UMNG",
    examArea: "CIRUGÍA GENERAL / ATLS",
    topic: "CIRUGÍA GENERAL",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un joven de 20 años ingresa tras un accidente frontal a 80 km/h usando cinturón abdominal de \"dos puntos\". A la inspección, presenta una equimosis horizontal marcada en el abdomen inferior (Signo del Cinturón de Seguridad). El abdomen presenta defensa voluntaria y dolor a la descompresión. Se realiza FAST que es negativo. Un TAC de abdomen con contraste no evidencia lesiones en hígado ni bazo, pero reporta presencia de líquido libre en pelvis (sin sangre) y pequeñas burbujas de gas libre (neumoperitoneo extraluminal). ¿Cuál es el diagnóstico más certero y la conducta a seguir?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Laceración de vena cava inferior / Angiografía y embolización pélvica.",
        distractorProfile: "retroperitoneal_vascular_mimic",
        incorrectFeedback: "Una laceración cava produciría hemorragia masiva e inestabilidad, no líquido simple con gas."
      },
      {
        id: "B",
        label: "B",
        text: "Lesión de víscera hueca (estallido de intestino delgado) / Laparotomía exploratoria urgente."
      },
      {
        id: "C",
        label: "C",
        text: "Contusión muscular de la pared abdominal (desgarro de rectos) / Manejo médico con AINEs y faja.",
        distractorProfile: "wall_injury_only",
        incorrectFeedback: "El neumoperitoneo descarta lesión exclusiva de pared; un órgano hueco se perforó."
      },
      {
        id: "D",
        label: "D",
        text: "Lesión vascular de la arteria mesentérica superior / Observación en UCI con TAC de control en 12 horas.",
        distractorProfile: "observation_of_perforation",
        incorrectFeedback: "Observar un intestino perforado (gas en TAC) es condenar al paciente a peritonitis letal."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de trauma porque evalúa la lesión de víscera hueca asociada al signo del cinturón de seguridad.\n\nLa clave no es el FAST negativo.\nLa clave es:\nSigno del cinturón + peritonismo + aire libre en la tomografía = perforación de víscera hueca: laparotomía urgente.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Choque frontal a 80 km/h con cinturón abdominal de dos puntos.\n- Equimosis horizontal en el abdomen inferior (signo del cinturón).\n- Defensa y dolor a la descompresión.\n- FAST negativo.\n- Tomografía: líquido libre sin lesión de hígado ni bazo, y burbujas de aire libre.\n\nEsto corresponde a:\nLesión de víscera hueca (perforación de intestino delgado).\n\nRecordemos el mecanismo:\n• El cinturón de dos puntos comprime el intestino contra la columna en la desaceleración.\n• El intestino lleno de aire y líquido estalla, o se desgarra su mesenterio.\n• Puede asociarse a fractura de Chance (fractura por flexión-distracción de la columna lumbar).\n• El FAST detecta sangre, no perforaciones; con poco líquido puede ser negativo.\n\nPor lo tanto:\nSe lleva al paciente a laparotomía exploratoria urgente para reparar o resecar el segmento lesionado, con antibióticos IV. Se evalúa la columna lumbar.\n\n¿Por qué la opción B es la respuesta correcta?\nEl aire libre extraluminal en la tomografía confirma la perforación de una víscera hueca, y con peritonismo la indicación es la laparotomía.\n\n¿Por qué fallan las otras opciones?\n- Opción A (vena cava y embolización): una lesión de la cava produce sangrado masivo e inestabilidad, no aire libre; la embolización no trata lesiones venosas mayores.\n- Opción C (contusión de la pared): el aire libre descarta que la lesión sea solo de la pared abdominal.\n- Opción D (observación con tomografía de control): observar una perforación lleva a peritonitis y sepsis.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"FAST negativo y sin lesión de hígado ni bazo = se observa.\"\nPero el examen exige priorizar:\nLos signos de lesión de víscera hueca.\nEl dato decisivo es:\nNeumoperitoneo con signo del cinturón y peritonismo.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer el signo del cinturón como marcador de lesión intestinal.\n2. No confiar en un FAST negativo para descartar lesión de víscera hueca.\n3. Tomografía en el paciente estable.\n4. Aire libre o peritonitis: laparotomía.\n5. Descartar la fractura de Chance de la columna lumbar.\n\nPerlas de examen\n✅ Signo del cinturón: buscar lesión de intestino y de columna lumbar.\n✅ El FAST no detecta perforaciones intestinales.\n✅ Aire libre en la tomografía tras un trauma = cirugía.\n✅ La fractura de Chance se asocia al cinturón de dos puntos.\n✅ El líquido libre sin lesión de órgano sólido sugiere lesión de víscera hueca o mesenterio.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición (American College of Surgeons).\n• Eastern Association for the Surgery of Trauma: Diagnosis and management of blunt hollow viscus injury.\n• Mattox. Trauma.",
    correctOptionId: "B",
    explanation: "El cinturón de 2 puntos en choque frontal comprime el intestino (yeyuno/íleon) contra la columna lumbar, haciéndolo estallar (Blowout injury). El FAST puede ser falsamente negativo al inicio por escaso líquido. El TAC muestra neumoperitoneo extraluminal, lo que confirma Perforación de Víscera Hueca. El manejo es Cirugía abierta inmediata (Laparotomía Exploratoria).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., si le levantas la camisa al accidentado y le ves 'tatuada' la marca roja del cinturón, asume intestino roto. Esa fuerza aplastó un globo lleno de aire y comida. Quizás el paciente llega tranquilo, con pulso de 80, porque botar jugo intestinal inicialmente no choca por hipovolemia, pero en 6 horas ese abdomen arderá en peritonitis bacteriana. ¡Ábrelo antes de que haga sepsis!",
    keyPoints: [
      "Cuando veas: Accidente frontal + Signo del Cinturón de Seguridad + Neumoperitoneo en TAC.",
      "Debes pensar en: Perforación de Víscera Hueca (Intestino Delgado). Tratamiento: Laparotomía Exploratoria.",
      "Tema: Cirugía General / Trauma Abdominal Cerrado."
    ]
  },
  {
    id: "umng-conv-2026-07-26-78",
    university: "UMNG",
    examArea: "PSIQUIATRÍA / MEDICINA INTERNA",
    topic: "PSIQUIATRÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un hombre de 45 años, operado hace 3 días por fractura de fémur, desarrolla de forma brusca agitación extrema, sudoración profusa y desorientación. Al examen: PA 175/100 mmHg, FC 125 lpm, fiebre de 38.5°C y temblor grueso. El paciente está aterrorizado y afirma que hay \"arañas y gusanos arrastrándose por las paredes\" (alucinaciones). La familia confiesa que consume \"una botella de aguardiente diaria\" hace 10 años, pero no ha tomado desde el accidente. ¿Cuál es el tratamiento farmacológico DE PRIMERA LÍNEA para salvar la vida de este paciente en la crisis actual?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar infusión de Haloperidol intravenoso a altas dosis para controlar el delirio y las alucinaciones.",
        distractorProfile: "fatal_seizure_induction_haloperidol",
        incorrectFeedback: "El haloperidol disminuye el umbral convulsivo. En abstinencia alcohólica, causará convulsiones letales."
      },
      {
        id: "B",
        label: "B",
        text: "Administrar Fenitoína intravenosa profiláctica para prevenir el estatus epiléptico.",
        distractorProfile: "ineffective_antiepileptic",
        incorrectFeedback: "La fenitoína no previene las convulsiones por abstinencia alcohólica."
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar Diazepam o Lorazepam intravenoso a dosis tituladas altas (protocolo CIWA-Ar) guiadas por síntomas."
      },
      {
        id: "D",
        label: "D",
        text: "Administrar Propranolol para el control de los temblores y la hiperactividad simpática, asociado a suero glucosado.",
        distractorProfile: "wernicke_induction_glucose",
        incorrectFeedback: "Dar glucosa sin tiamina previa en un alcohólico causa Encefalopatía de Wernicke irreversible."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de psiquiatría porque evalúa el delirium tremens.\n\nLa clave no es el haloperidol.\nLa clave es:\nAlcohólico sin beber + agitación, fiebre, taquicardia, temblor y alucinaciones = delirium tremens: benzodiacepinas IV tituladas.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 45 años.\n- Alcohol diario por 10 años.\n- 3 días sin beber.\n- Agitación, sudoración y fiebre.\n- Taquicardia e hipertensión.\n- Alucinaciones con insectos.\n\nEsto corresponde a:\nDelirium tremens.\n\nRecordemos la abstinencia:\n• 6-24 horas: temblor.\n• 12-48 horas: convulsiones.\n• 48-96 horas: delirium tremens.\n• Benzodiacepinas: primera línea.\n• Tiamina antes de la glucosa.\n\nPor lo tanto:\nSe dan benzodiacepinas, tiamina y soporte.\n\n¿Por qué la opción C es la respuesta correcta?\nEs la primera línea.\n\n¿Por qué fallan las otras opciones?\n- Opción A (haloperidol): baja el umbral convulsivo.\n- Opción B (fenitoína): no previene estas convulsiones.\n- Opción D (propranolol): enmascara los signos.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Alucinaciones = antipsicótico.\"\nPero el examen exige priorizar:\nLa abstinencia.\nEl dato decisivo es:\nAlcohólico sin beber.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Benzodiacepinas.\n2. Tiamina.\n3. Líquidos.\n4. Electrolitos.\n5. UCI si es grave.\n\nPerlas de examen\n✅ 48-96 horas.\n✅ Benzodiacepinas.\n✅ Tiamina.\n✅ CIWA-Ar.\n✅ Evitar haloperidol solo.\n\nReferencias\n• ASAM Clinical Practice Guideline on Alcohol Withdrawal Management (2020).\n• Schuckit MA. Recognition and management of withdrawal delirium. N Engl J Med (2014).\n• Kaplan y Sadock. Sinopsis de psiquiatría.",
    correctOptionId: "C",
    explanation: "El paciente presenta Delirium Tremens (abstinencia alcohólica grave a las 72h). Hay un déficit de GABA y exceso de glutamato. El tratamiento innegociable son las Benzodiacepinas (Diazepam/Lorazepam) IV, que actúan en los receptores del alcohol, previniendo convulsiones y sedando al sistema autonómico (protocolo CIWA-Ar). El Haloperidol está contraindicado como monoterapia primaria por el alto riesgo de convulsiones.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el piso de ortopedia está lleno de alcohólicos ocultos que se rompen un hueso y a los 3 días 'se enloquecen'. No es locura, es abstinencia. Su cerebro se está friendo en adrenalina. Si le pones Haloperidol, le apagas las 'voces', pero el cerebro hará una convulsión mortal. Métele Díazepam sin miedo para lograr dormir a ese cerebro hiperestimulado.",
    keyPoints: [
      "Cuando veas: Paciente hospitalizado (3 días) + Alucinaciones visuales + Agitación/Fiebre + Alcoholismo previo.",
      "Debes pensar en: Delirium Tremens. Tratamiento 1a Línea: Benzodiacepinas IV (Diazepam/Lorazepam).",
      "Tema: Psiquiatría / Abstinencia Alcohólica."
    ]
  },
  {
    id: "umng-conv-2026-07-26-79",
    university: "UMNG",
    examArea: "INFECTOLOGÍA / NEUROLOGÍA",
    topic: "INFECTOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un agricultor de 35 años, de zona rural aislada sin vacunas, acude a urgencias por dificultad para tragar y \"rigidez en la mandíbula\" que inició hace 48 horas. Sufrió una herida punzante en el pie con herramientas oxidadas hace 15 días. Al examen físico: paciente plenamente consciente, presenta una sonrisa forzada y rígida (risus sardonicus) y espasmos musculares masivos y dolorosos en la espalda (opistótonos). Estos espasmos se desencadenan por ruidos fuertes o luces. ¿Cuál es el mecanismo fisiopatológico del tóxico involucrado y la terapia de neutralización ESPECÍFICA de urgencia?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Inhibición de la liberación de acetilcolina en la placa neuromuscular / Antitoxina botulínica equina y Penicilina.",
        distractorProfile: "botulism_pathophysiology_mimic",
        incorrectFeedback: "El botulismo bloquea la acetilcolina causando parálisis FLÁCIDA. El paciente tiene parálisis ESPÁSTICA."
      },
      {
        id: "B",
        label: "B",
        text: "Destrucción viral del asta anterior de la médula espinal / Manejo de soporte (no hay antídoto).",
        distractorProfile: "polio_mimic",
        incorrectFeedback: "La polio destruye el asta anterior causando parálisis flácida y asimétrica."
      },
      {
        id: "C",
        label: "C",
        text: "Inhibición de la liberación de neurotransmisores inhibitorios (GABA y Glicina) en el SNC / Inmunoglobulina Antitetánica Humana (IGT)."
      },
      {
        id: "D",
        label: "D",
        text: "Antagonismo competitivo de los receptores de Glicina en la médula por veneno de serpiente / Suero Antiofídico polivalente.",
        distractorProfile: "strychnine_snake_mimic",
        incorrectFeedback: "Es la fisiopatología de la Estricnina (veneno ratas). Ninguna serpiente da este cuadro espástico clásico."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de infectología porque evalúa el mecanismo de la toxina tetánica y su tratamiento específico.\n\nLa clave no es confundir los cuadros por toxinas.\nLa clave es:\nEl tétanos produce rigidez y espasmos porque la toxina bloquea la liberación de los neurotransmisores inhibitorios (GABA y glicina); se neutraliza con inmunoglobulina antitetánica humana.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Agricultor sin vacunas.\n- Herida punzante en el pie con herramienta oxidada hace 15 días.\n- Trismo y dificultad para tragar.\n- Risa sardónica y opistótonos.\n- Espasmos dolorosos desencadenados por ruido o luz.\n- Conciencia conservada.\n\nEsto corresponde a:\nTétanos generalizado.\n\nRecordemos la fisiopatología:\n• Clostridium tetani entra por heridas contaminadas y en condiciones sin oxígeno produce la tetanospasmina.\n• La toxina viaja por los nervios hasta la médula y el tronco cerebral.\n• Allí bloquea la liberación de GABA y glicina, que son los \"frenos\" de las motoneuronas.\n• Sin esos frenos aparecen la rigidez y los espasmos, con el paciente plenamente consciente.\n• También produce inestabilidad autonómica (taquicardia, hipertensión lábil, fiebre).\n\nPor lo tanto:\nSe administra inmunoglobulina antitetánica humana IM (neutraliza la toxina que todavía no se ha fijado), metronidazol para la bacteria, desbridamiento de la herida, control de los espasmos con benzodiacepinas (y sulfato de magnesio), manejo de la vía aérea en ambiente tranquilo y oscuro, y se inicia la vacunación (la enfermedad no deja inmunidad).\n\n¿Por qué la opción C es la respuesta correcta?\nDescribe correctamente el mecanismo de la toxina tetánica y su tratamiento específico, la inmunoglobulina antitetánica humana.\n\n¿Por qué fallan las otras opciones?\n- Opción A (toxina botulínica): bloquea la liberación de acetilcolina y produce parálisis flácida, no espasmos.\n- Opción B (polio): destruye las motoneuronas del asta anterior y produce parálisis flácida asimétrica.\n- Opción D (antagonismo de glicina por veneno): es el mecanismo de la estricnina; ninguna serpiente produce este cuadro, y el suero antiofídico no tiene ningún papel.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Todas las toxinas neurológicas paralizan.\"\nPero el examen exige priorizar:\nEl tipo de parálisis: espástica en el tétanos, flácida en el botulismo.\nEl dato decisivo es:\nTrismo, opistótonos y espasmos con conciencia conservada tras una herida contaminada.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer el tétanos por la clínica (no hay prueba de laboratorio).\n2. Asegurar la vía aérea y controlar los espasmos.\n3. Inmunoglobulina antitetánica humana.\n4. Metronidazol y desbridamiento de la herida.\n5. Iniciar la vacunación antitetánica.\n\nPerlas de examen\n✅ El primer signo suele ser el trismo.\n✅ Tétanos: espasmos con conciencia conservada.\n✅ Botulismo: parálisis flácida descendente.\n✅ El antibiótico de elección es el metronidazol.\n✅ La enfermedad no deja inmunidad: hay que vacunar.\n\nReferencias\n• Organización Mundial de la Salud: Current recommendations for treatment of tetanus during humanitarian emergencies.\n• Ministerio de Salud de Colombia / Instituto Nacional de Salud: Protocolo de vigilancia de tétanos.\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
    correctOptionId: "C",
    explanation: "El diagnóstico es Tétanos Generalizado. La Tetanoespasmina (toxina de C. tetani) llega al SNC por vía retrógrada y bloquea la liberación de GABA y Glicina (inhibidores). Sin el 'freno', las neuronas causan espasmos musculares brutales (trismus, opistótonos). La terapia específica de urgencia es la Inmunoglobulina Antitetánica Humana (IGT) IM, que neutraliza la toxina circulante antes de que se fije a más nervios.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el paciente con tétanos tiene el cerebro totalmente lúcido y siente un dolor indescriptible mientras sus músculos casi le rompen la columna. Si se te cae una bandeja (ruido), el espasmo trabará sus músculos respiratorios y se ahogará. Aísla, seda/relaja e intuba, y ponle la Inmunoglobulina para atrapar la toxina circulante ANTES de que cruce la barrera hematoencefálica.",
    keyPoints: [
      "Cuando veas: Trismus (mandíbula trabada) + Opistótonos + Herida sucia previa.",
      "Debes pensar en: Tétanos. Fisiopatología: Bloqueo de GABA/Glicina. Tratamiento: IGT (Inmunoglobulina antitetánica).",
      "Tema: Infectología / Enfermedades mediadas por toxinas."
    ]
  },
  {
    id: "umng-conv-2026-07-26-80",
    university: "UMNG",
    examArea: "PEDIATRÍA / CIRUGÍA PEDIÁTRICA Y NEONATOLOGÍA",
    topic: "NEONATOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un neonato prematuro extremo de 30 semanas se encuentra en su décimo día de vida en UCIN. Ha estado recibiendo nutrición enteral progresiva. La enfermera reporta letargia y mala perfusión periférica. Al examen: abdomen severamente distendido, brillante y con eritema en la pared. Se extrajo un residuo gástrico marcadamente bilioso y el pañal tiene deposiciones con sangrado rutilante evidente. La radiografía simple de abdomen revela dilatación de asas, engrosamiento de pared y pequeñas burbujas de aire dispuestas en forma de anillos a lo largo de las paredes intestinales (Neumatosis intestinal). ¿Cuál es el diagnóstico más probable y la medida MÁS URGENTE a tomar en la primera línea de manejo?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Malrotación intestinal con vólvulo de intestino medio / Tránsito intestinal con bario inmediato.",
        distractorProfile: "volvulus_wrong_population",
        incorrectFeedback: "El vólvulo ocurre en neonatos a término en los primeros días. Realizar un estudio con contraste en este estado es mortal."
      },
      {
        id: "B",
        label: "B",
        text: "Enterocolitis Necrotizante (ECN) / Suspender alimentación enteral (ayuno estricto), descomprimir con sonda orogástrica y antibióticos IV de amplio espectro."
      },
      {
        id: "C",
        label: "C",
        text: "Íleo meconial por Fibrosis Quística / Administración de enema hiperosmolar con Gastrografin para diluir el tapón meconial.",
        distractorProfile: "meconium_ileus_wrong_timing",
        incorrectFeedback: "El íleo meconial ocurre en el día 1-2, no presenta sangre fresca ni neumatosis radiológica."
      },
      {
        id: "D",
        label: "D",
        text: "Invaginación intestinal aguda / Enema neumático o hidrostático urgente bajo fluoroscopia.",
        distractorProfile: "intussusception_wrong_age",
        incorrectFeedback: "Ocurre clásicamente en lactantes mayores de 4-10 meses, es rarísima en la UCIN y no da neumatosis extensa."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neonatología porque evalúa la enterocolitis necrotizante, la urgencia digestiva más frecuente del prematuro.\n\nLa clave no es buscar una obstrucción anatómica.\nLa clave es:\nPrematuro con alimentación enteral + distensión + residuo bilioso + sangre en heces + neumatosis = enterocolitis necrotizante: ayuno, sonda y antibióticos.\n\n¿Qué está ocurriendo realmente?\nEl recién nacido presenta:\n- Prematuro de 30 semanas en su décimo día de vida.\n- Alimentación enteral en aumento.\n- Letargia y mala perfusión.\n- Abdomen distendido, brillante y con eritema.\n- Residuo gástrico bilioso y sangre en las heces.\n- Radiografía con neumatosis intestinal.\n\nEsto corresponde a:\nEnterocolitis necrotizante (estadio de Bell II o mayor).\n\nRecordemos la fisiopatología:\n• El intestino del prematuro es inmaduro, con poca irrigación y defensas.\n• La alimentación (sobre todo con fórmula) y la colonización bacteriana dañan la mucosa.\n• Las bacterias producen gas que entra en la pared intestinal (neumatosis).\n• Puede progresar a necrosis, perforación y sepsis.\n• La leche materna es el principal factor protector.\n\nPor lo tanto:\nSe suspende la alimentación (ayuno), se coloca una sonda orogástrica para descomprimir, se inician líquidos IV y nutrición parenteral, se toman hemocultivos y se dan antibióticos de amplio espectro (ampicilina, gentamicina y metronidazol, según el protocolo). Radiografías seriadas. Cirugía si hay neumoperitoneo o deterioro.\n\n¿Por qué la opción B es la respuesta correcta?\nEl ayuno, la descompresión gástrica y los antibióticos IV son el tratamiento inicial de la enterocolitis necrotizante sin perforación.\n\n¿Por qué fallan las otras opciones?\n- Opción A (vólvulo con tránsito con bario): el vólvulo es más típico en el recién nacido a término con vómito bilioso; el bario está contraindicado si se sospecha perforación.\n- Opción C (íleo meconial): aparece en los primeros días, sin sangre ni neumatosis.\n- Opción D (invaginación): es típica de lactantes de 6 meses a 3 años, no del prematuro en la UCI neonatal.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Distensión con vómito bilioso = obstrucción quirúrgica.\"\nPero el examen exige priorizar:\nEl contexto del prematuro alimentado y la neumatosis.\nEl dato decisivo es:\nNeumatosis intestinal en un prematuro con alimentación enteral.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar enterocolitis en el prematuro con intolerancia, distensión o sangre en heces.\n2. Radiografía de abdomen: neumatosis, gas portal o neumoperitoneo.\n3. Ayuno y sonda orogástrica.\n4. Antibióticos IV y nutrición parenteral.\n5. Cirugía si hay perforación o deterioro clínico.\n\nPerlas de examen\n✅ La neumatosis intestinal es el signo radiológico característico.\n✅ El neumoperitoneo indica perforación: cirugía.\n✅ La leche materna protege contra la enterocolitis.\n✅ El principal factor de riesgo es la prematuridad.\n✅ Clasificación de Bell: I sospecha, II confirmada, III avanzada.\n\nReferencias\n• Neu J, Walker WA. Necrotizing enterocolitis. N Engl J Med (2011).\n• American Academy of Pediatrics: Neonatal guidelines.\n• Avery. Enfermedades del recién nacido.",
    correctOptionId: "B",
    explanation: "El cuadro es clásico de Enterocolitis Necrotizante (ECN): Prematuridad + Alimentación enteral + Distensión/Sangrado/Residuo Bilioso. La Neumatosis Intestinal (aire en la pared) es el signo patognomónico radiológico. El manejo salvavidas inicial es médico: Ayuno estricto (NPO), reposo gástrico con sonda abierta y antibióticos IV de amplio espectro. Solo se opera si hay perforación comprobada.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el intestino del prematuro extremo no está listo para digerir 'vacas'. Cuando le pones fórmula láctea, las bacterias fermentan el gas y destruyen la mucosa isquémica. El gas penetra la pared (neumatosis). Si a este bebé no le cortas la vía oral INMEDIATAMENTE y lo inundas de antibióticos, la pared del intestino va a estallar matándolo de choque séptico intra-abdominal.",
    keyPoints: [
      "Cuando veas: Prematuro + Dieta enteral + Distensión/Sangre + Neumatosis en radiografía.",
      "Debes pensar en: Enterocolitis Necrotizante. Tratamiento base: Ayuno estricto, Sonda a derivación y Antibióticos IV.",
      "Tema: Neonatología / ECN."
    ]
  }
];
