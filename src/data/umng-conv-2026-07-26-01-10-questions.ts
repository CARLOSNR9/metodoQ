import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UMNG — Edición #1 (26 jul 2026) · Preguntas #01–#10.
 */
export const UMNG_CONV_2026_07_26_01_10_QUESTIONS: TrainingQuestion[] = [
  {
    id: "umng-conv-2026-07-26-01",
    university: "UMNG",
    examArea: "TRAUMA / CIRUGÍA GENERAL",
    topic: "CIRUGÍA GENERAL",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un soldado profesional de 25 años es traído al servicio de urgencias tras sufrir una herida por proyectil de arma de fuego en el abdomen (flanco izquierdo). A su ingreso, está pálido, diaforético, con FC 135 lpm, PA 70/40 mmHg y FR 28 rpm. Responde al llamado pero está confuso. Ruidos respiratorios conservados. Abdomen distendido y doloroso. Se inician maniobras de reanimación. Siguiendo los lineamientos del ATLS (10a edición) en reanimación de control de daños, ¿cuál es el enfoque inicial de fluidoterapia más adecuado antes del control quirúrgico de la hemorragia?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Infusión rápida de 2 litros de cristaloides isotónicos calentados.",
        distractorProfile: "obsolete_guideline_trap",
        incorrectFeedback: "Corresponde a las recomendaciones antiguas del ATLS (8a edición y anteriores). Hoy se sabe que la reanimación masiva con cristaloides antes del control del sangrado aumenta significativamente la mortalidad por coagulopatía dilucional."
      },
      {
        id: "B",
        label: "B",
        text: "Transfusión masiva inmediata guiada por tromboelastografía y cristaloides a necesidad para mantener PAS > 100 mmHg.",
        distractorProfile: "wrong_hemodynamic_target",
        incorrectFeedback: "Aunque la transfusión masiva y la tromboelastografía son ideales en control de daños, el objetivo de PAS > 100 mmHg es erróneo y peligroso. Romperá los coágulos precarios formados en el sitio de la lesión vascular."
      },
      {
        id: "C",
        label: "C",
        text: "Reanimación hipotensiva con bolos pequeños de cristaloides (250-500 cc) o hemoderivados buscando mantener una PAS de 80-90 mmHg."
      },
      {
        id: "D",
        label: "D",
        text: "Administración de vasopresores (noradrenalina) tempranamente para mantener una perfusión cerebral adecuada (PAM > 65 mmHg) mientras se transfunden glóbulos rojos.",
        distractorProfile: "lethal_pharmacological_intervention",
        incorrectFeedback: "Los vasopresores están CONTRAINDICADOS de forma absoluta en el choque hemorrágico traumático inicial. Exprimir un sistema vascular vacío agrava severamente la isquemia tisular, empeora el lactato y puede causar necrosis intestinal o renal."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de trauma porque evalúa cómo se reanima a un paciente que se está desangrando antes de que el cirujano controle el sangrado.\n\nLa clave no es subir la presión arterial a valores normales.\nLa clave es:\nMantener una presión mínima que perfunda el cerebro sin romper los coágulos (hipotensión permisiva) hasta llegar al quirófano.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Herida por arma de fuego en el abdomen (trauma penetrante de torso).\n- Taquicardia de 135 lpm y presión de 70/40 mmHg.\n- Palidez, diaforesis y confusión.\n- Abdomen distendido y doloroso.\n\nEsto corresponde a:\nChoque hemorrágico clase III-IV por sangrado intraabdominal activo, que solo se detiene en el quirófano.\n\nRecordemos qué pasa si se reanima con mucho volumen:\n• La presión sube y \"despega\" los coágulos que el cuerpo está formando.\n• Los cristaloides diluyen los factores de coagulación (coagulopatía dilucional).\n• Los líquidos fríos producen hipotermia.\n• Se cae en la tríada letal: hipotermia, acidosis y coagulopatía.\n\nPor lo tanto:\nEl objetivo es una presión arterial sistólica de 80-90 mmHg (o el pulso radial palpable y el paciente que responde), con bolos pequeños, idealmente de sangre y hemoderivados en proporción 1:1:1, y ácido tranexámico en las primeras 3 horas, mientras se lleva al paciente al quirófano.\n\n¿Por qué la opción C es la respuesta correcta?\nLa reanimación hipotensiva con bolos pequeños o hemoderivados, buscando una sistólica de 80-90 mmHg, es lo que recomienda el ATLS en su 10.ª edición para el trauma penetrante de torso antes del control quirúrgico. Disminuye el sangrado y la mortalidad.\n\n¿Por qué fallan las otras opciones?\n- Opción A (2 litros de cristaloides): era la recomendación de ediciones antiguas del ATLS. Los grandes volúmenes de cristaloide empeoran la coagulopatía y la mortalidad.\n- Opción B (PAS mayor de 100 mmHg): la transfusión masiva sí es correcta, pero la meta de presión es demasiado alta y favorece que el sangrado continúe.\n- Opción D (noradrenalina temprana): en el choque hemorrágico el problema es la falta de volumen. Los vasopresores sin reponer sangre empeoran la perfusión de los tejidos.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Paciente hipotenso, hay que normalizar la presión.\"\nPero el examen exige priorizar:\nEl control del sangrado sobre las cifras de presión.\nEl dato decisivo es:\nTrauma penetrante con sangrado activo que todavía no se ha controlado.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer el choque hemorrágico.\n2. Dos accesos venosos gruesos y activar el protocolo de transfusión masiva.\n3. Hipotensión permisiva: sistólica de 80-90 mmHg.\n4. Ácido tranexámico en las primeras 3 horas.\n5. Control quirúrgico del sangrado lo antes posible.\n\nPerlas de examen\n✅ En el trauma penetrante, el tratamiento definitivo del choque es el quirófano.\n✅ Hipotensión permisiva: sistólica de 80-90 mmHg hasta controlar el sangrado.\n✅ Se prefiere sangre y hemoderivados (1:1:1) sobre los cristaloides.\n✅ Los vasopresores no son la primera línea en el choque hemorrágico.\n✅ La hipotensión permisiva no se aplica en el trauma craneoencefálico, donde se necesita buena presión de perfusión cerebral.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición (American College of Surgeons).\n• Guía europea de manejo del sangrado mayor y la coagulopatía en trauma (2023).\n• Estudio CRASH-2: ácido tranexámico en trauma.\n• Sabiston. Tratado de cirugía.",
    correctOptionId: "C",
    explanation: "El paciente presenta un choque hemorrágico severo (Clase III/IV) secundario a un trauma penetrante de abdomen. El concepto fundamental del ATLS en su 10a edición para el trauma penetrante de torso es la Reanimación Hipotensiva (o hipotensión permisiva). El objetivo NO es normalizar la presión arterial, sino mantener una perfusión cerebral mínima (presión arterial sistólica alrededor de 80-90 mmHg o una PAM de 65 mmHg) hasta que se logre el control mecánico (quirúrgico) del sangrado. Aumentar la presión arterial por encima de este nivel con volúmenes masivos \"destapona\" mecánicamente los coágulos inestables que el cuerpo está intentando formar, diluye los factores de coagulación (coagulopatía dilucional) y enfría al paciente (hipotermia), empeorando la Tríada de la Muerte.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nColega, si le metes 2 litros de agua salada a este soldado (como decían los manuales de los años 90), lo vas a desangrar por hipertensión hidrostática. La presión sube, el coágulo blando que tapaba la arteria esplénica sale volando, y la sangre es reemplazada por suero. El paciente llega al quirófano rosado, pero con la sangre convertida en jugo de mora, hipotérmico y sin plaquetas. En trauma penetrante sin trauma craneoencefálico, mantén la presión apenas suficiente para que el paciente hable (cerebro perfundido) y córrele al quirófano.",
    keyPoints: [
      "Cuando veas: Trauma penetrante de torso (tórax/abdomen) con choque hemorrágico + Necesidad de reanimación hídrica pre-quirúrgica.",
      "Debes pensar en: Hipotensión permisiva. El objetivo es una PAS de 80-90 mmHg administrando pequeños bolos (250-500 ml) de cristaloides o sangre. Nunca reanimación masiva agresiva temprana.",
      "Tema: ATLS / Choque Hemorrágico."
    ]
  },
  {
    id: "umng-conv-2026-07-26-02",
    university: "UMNG",
    examArea: "MEDICINA TROPICAL / INFECTOLOGÍA",
    topic: "INFECTOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un paciente masculino de 32 años, militar activo, consulta por cuadro de 5 días de evolución consistente en fiebre de 39.5°C de predominio nocturno, escalofríos intensos, cefalea y mialgias. Refiere haber regresado hace 2 semanas de un operativo en zona rural del Guaviare. Al examen físico: escleras subictéricas, palidez mucocutánea y esplenomegalia palpable a 2 cm debajo del reborde costal. Laboratorios: Hb 8.5 g/dL, Plaquetas 95.000, Bilirrubina total 2.1 mg/dL (Directa 0.5 mg/dL); sin alteración de la conciencia, sin dificultad respiratoria ni sangrado, creatinina normal y tolera la vía oral. Gota gruesa positiva para Plasmodium falciparum. Según la guía colombiana vigente, ¿cuál es el tratamiento de primera línea indicado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Cloroquina + Primaquina.",
        distractorProfile: "wrong_species_treatment",
        incorrectFeedback: "Este es el esquema de primera línea en Colombia, pero EXCLUSIVAMENTE para Plasmodium vivax. Darlo en Falciparum es un error grave por las altísimas tasas de resistencia plasmódica a la cloroquina."
      },
      {
        id: "B",
        label: "B",
        text: "Arteméter/Lumefantrina."
      },
      {
        id: "C",
        label: "C",
        text: "Sulfato de Quinina + Clindamicina.",
        distractorProfile: "alternate_pregnancy_regimen",
        incorrectFeedback: "Este esquema se reserva principalmente para mujeres gestantes en el primer trimestre con malaria por falciparum, o como segunda línea si hay falla terapéutica comprobada a los derivados de la artemisinina."
      },
      {
        id: "D",
        label: "D",
        text: "Artesunato intravenoso.",
        distractorProfile: "severe_disease_overestimation",
        incorrectFeedback: "El artesunato IV es el tratamiento salvavidas de elección para la Malaria Severa o Complicada (malaria cerebral, falla renal, distrés respiratorio, parasitemia >5%). El paciente tiene hemólisis, pero no cumple criterios plenos de gravedad inminente que justifiquen saltarse la vía oral de entrada."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina tropical porque evalúa el tratamiento de la malaria por P. falciparum no complicada en Colombia.\n\nLa clave no es la cloroquina.\nLa clave es:\nMalaria por P. falciparum sin criterios de gravedad = arteméter/lumefantrina oral; artesunato IV solo si es complicada.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 32 años, regresó del Guaviare.\n- Fiebre, escalofríos, cefalea y mialgias.\n- Escleras subictéricas, palidez y esplenomegalia.\n- Hemoglobina de 8,5 y plaquetas de 95.000.\n- Bilirrubina de 2,1, sin alteración de conciencia, sin falla renal ni sangrado.\n- Gota gruesa positiva para P. falciparum.\n\nEsto corresponde a:\nMalaria por P. falciparum no complicada.\n\nRecordemos el tratamiento en Colombia:\n• P. falciparum no complicada: arteméter/lumefantrina por 3 días (más primaquina en dosis única según la guía).\n• P. vivax: cloroquina + primaquina.\n• Complicada: artesunato IV.\n• Criterios de gravedad: alteración de conciencia, convulsiones, falla renal, dificultad respiratoria, choque, sangrado, anemia grave, hipoglucemia, hiperparasitemia e ictericia con bilirrubina mayor de 3 mg/dL.\n• P. falciparum es resistente a la cloroquina.\n\nPor lo tanto:\nSe inicia arteméter/lumefantrina, se vigilan los signos de gravedad y se notifica.\n\n¿Por qué la opción B es la respuesta correcta?\nEs la primera línea para P. falciparum no complicada.\n\n¿Por qué fallan las otras opciones?\n- Opción A (cloroquina + primaquina): es para P. vivax.\n- Opción C (quinina + clindamicina): es alternativa en casos especiales.\n- Opción D (artesunato IV): es para malaria complicada.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Malaria con anemia = grave.\"\nPero el examen exige priorizar:\nLos criterios de gravedad.\nEl dato decisivo es:\nNingún criterio de malaria complicada.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Gota gruesa y especie.\n2. Buscar criterios de gravedad.\n3. Arteméter/lumefantrina.\n4. Seguimiento parasitológico.\n5. Notificar.\n\nPerlas de examen\n✅ P. falciparum: arteméter/lumefantrina.\n✅ P. vivax: cloroquina + primaquina.\n✅ Complicada: artesunato IV.\n✅ Resistencia a cloroquina.\n✅ Bilirrubina mayor de 3: criterio de gravedad.\n\nReferencias\n• Ministerio de Salud de Colombia: Guía de práctica clínica para el diagnóstico y tratamiento de la malaria.\n• OMS: Guidelines for malaria (2023).\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
    correctOptionId: "B",
    explanation: "El paciente presenta un cuadro clínico y epidemiológico clásico de Malaria no complicada por Plasmodium falciparum. En Colombia, el P. falciparum es resistente a la cloroquina en todo el territorio nacional (especialmente en la región Pacífica y Amazonía/Orinoquía como el Guaviare). La guía del Ministerio de Salud estipula que el tratamiento de primera línea para la infección no complicada por P. falciparum son las Terapias Combinadas basadas en Artemisinina (ACT, por sus siglas en inglés), específicamente la combinación de Arteméter + Lumefantrina (Coartem).\nOjo al dato: Aunque el paciente tiene ictericia (Bilirrubina total > 3.0), esto es a expensas de la indirecta (hemólisis) y, según los criterios estrictos de la OMS, para catalogarla como \"Malaria Severa\", la ictericia debe estar asociada a disfunción de otros órganos (ej. falla renal) o parasitemia > 100.000/µL, dato no provisto. Se maneja de entrada como no complicada.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nEn Colombia no le das cloroquina al Falciparum, punto. Esa es regla de oro. La cloroquina quedó relegada para el Plasmodium vivax (junto con la primaquina para matar los hipnozoítos en el hígado). Si en el examen te ponen Falciparum, buscas automáticamente la opción que diga Arteméter/Lumefantrina. Si te hubiesen dicho que el paciente llegó convulsionando, en coma (Malaria cerebral) o con creatinina en 4.0, ahí sí saltas a la vía intravenosa con Artesunato.",
    keyPoints: [
      "Cuando veas: Paciente de zona endémica (Chocó, Guaviare, Amazonas) con fiebre, escalofríos y gota gruesa positiva para P. falciparum + Ausencia de coma, falla renal aguda, edema pulmonar o shock (criterios de gravedad).",
      "Debes pensar en: Malaria por P. falciparum no complicada. Tratamiento: Arteméter + Lumefantrina.",
      "Tema: Infectología Tropical / Malaria."
    ]
  },
  {
    id: "umng-conv-2026-07-26-03",
    university: "UMNG",
    examArea: "GINECOLOGÍA Y OBSTETRICIA",
    topic: "GINECOLOGÍA Y OBSTETRICIA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Primigestante de 17 años con embarazo de 36 semanas, sin controles prenatales regulares, ingresa a urgencias por cefalea global intensa, fosfenos y epigastralgia. Signos vitales: PA 165/115 mmHg, FC 90 lpm, FR 18 rpm, SatO2 96%. Monitoría fetal reactiva. Examen físico: hiperreflexia patelar (3+/4). Laboratorios: creatinina 1.1 mg/dL, AST 120 U/L, ALT 115 U/L, plaquetas 85,000. Se inicia sulfato de magnesio. ¿Cuál es el siguiente paso farmacológico inmediato más apropiado según las guías (ACOG/Fecolsog)?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Administrar Nifedipino oral (acción corta) o Labetalol IV."
      },
      {
        id: "B",
        label: "B",
        text: "Administrar Nitroprusiato de sodio IV.",
        distractorProfile: "toxic_anti-hypertensive",
        incorrectFeedback: "El nitroprusiato cruza la placenta y tiene riesgo de producir toxicidad fetal por cianuro. Solo se usa en el embarazo como última medida desesperada en encefalopatía hipertensiva refractaria a todas las demás drogas."
      },
      {
        id: "C",
        label: "C",
        text: "Terminar el embarazo inmediatamente por cesárea sin control antihipertensivo previo.",
        distractorProfile: "fatal_sequence_trap",
        incorrectFeedback: "La finalización del embarazo es la cura definitiva, pero realizar una intervención quirúrgica mayor (o inducción) en medio de una crisis hipertensiva no controlada expone a la madre a un ACV hemorrágico y desprendimiento de placenta. Estabilización materno-fetal siempre va primero."
      },
      {
        id: "D",
        label: "D",
        text: "Administrar Dexametasona 6 mg IM cada 12 horas para maduración pulmonar y conducta expectante.",
        distractorProfile: "wrong_gestational_age",
        incorrectFeedback: "La maduración pulmonar con corticoides está indicada en embarazos menores de 34 semanas. A las 36 semanas los pulmones ya están maduros y el manejo expectante en una paciente con preeclampsia severa/HELLP está absolutamente contraindicado."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa el manejo inmediato de la crisis hipertensiva en una paciente con preeclampsia grave.\n\nLa clave no es terminar el embarazo de inmediato.\nLa clave es:\nControlar la presión arterial grave en los primeros 30-60 minutos, junto con el sulfato de magnesio, antes de cualquier procedimiento.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Primigestante adolescente de 36 semanas sin controles prenatales.\n- Presión arterial de 165/115 mmHg.\n- Cefalea, fosfenos y epigastralgia (síntomas de inminencia de eclampsia).\n- Hiperreflexia.\n- Plaquetas de 85.000 y transaminasas elevadas.\n\nEsto corresponde a:\nPreeclampsia con criterios de gravedad, con datos de síndrome HELLP incipiente.\n\nRecordemos por qué la presión de 160/110 o más es una emergencia:\n• Con esas cifras se pierde la autorregulación del flujo cerebral.\n• La principal causa de muerte materna en la preeclampsia es el ACV hemorrágico.\n• La presión grave también favorece el desprendimiento de placenta.\n\nPor lo tanto:\nAdemás del sulfato de magnesio (ya iniciado), se debe bajar la presión con un antihipertensivo de acción rápida: nifedipino oral de liberación inmediata, labetalol IV o hidralazina IV. La meta es 140-150/90-100 mmHg, sin bajarla de forma brusca.\n\n¿Por qué la opción A es la respuesta correcta?\nEl nifedipino oral y el labetalol IV son fármacos de primera línea recomendados por ACOG y FECOLSOG para la hipertensión grave del embarazo. Actúan rápido y son seguros para el feto.\n\n¿Por qué fallan las otras opciones?\n- Opción B (nitroprusiato): puede producir toxicidad fetal por cianuro. Solo se usa como último recurso en hipertensión refractaria.\n- Opción C (cesárea sin control de la presión): el parto es la cura, pero operar con la presión descontrolada expone a la madre a ACV y desprendimiento. Primero se estabiliza.\n- Opción D (dexametasona y conducta expectante): los corticoides se indican antes de las 34 semanas, y la conducta expectante está contraindicada en la preeclampsia grave con HELLP.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"La cura es el parto, entonces lo primero es la cesárea.\"\nPero el examen exige priorizar:\nLa estabilización materna: magnesio y control de la presión.\nEl dato decisivo es:\nPresión de 165/115 mmHg con síntomas neurológicos.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer la preeclampsia con criterios de gravedad.\n2. Sulfato de magnesio para prevenir la eclampsia.\n3. Antihipertensivo rápido si la presión es de 160/110 o más.\n4. Evaluar el bienestar fetal y la edad gestacional.\n5. Terminar el embarazo una vez estabilizada la madre.\n\nPerlas de examen\n✅ Presión de 160/110 o más en el embarazo: tratar en menos de 30-60 minutos.\n✅ Antihipertensivos de primera línea: nifedipino oral, labetalol IV, hidralazina IV.\n✅ Los IECA y ARA II están contraindicados en el embarazo.\n✅ El sulfato de magnesio previene la eclampsia; no es un antihipertensivo.\n✅ Plaquetas menores de 100.000 con transaminasas elevadas sugieren HELLP.\n✅ La meta no es normalizar la presión, sino bajarla a 140-150/90-100 mmHg.\n\nReferencias\n• ACOG Practice Bulletin 222: Gestational Hypertension and Preeclampsia.\n• ACOG Committee Opinion 767: Emergent Therapy for Acute-Onset, Severe Hypertension.\n• Guía de práctica clínica del Ministerio de Salud de Colombia: complicaciones hipertensivas del embarazo.\n• Williams Obstetrics.",
    correctOptionId: "A",
    explanation: "La paciente tiene una Preeclampsia con Criterios de Severidad (crisis hipertensiva >160/110, síntomas premonitorios de eclampsia como cefalea y fosfenos, y alteración de paraclínicos: trombocitopenia y transaminasas elevadas compatibles con un síndrome de HELLP incipiente). El manejo simultáneo e innegociable en urgencias tiene dos pilares: 1) Profilaxis anticonvulsivante (Sulfato de Magnesio, que ya se inició) y 2) Control agudo de la presión arterial severa. Las guías de ACOG y FECOLSOG establecen que una PA ≥ 160/110 mmHg es una emergencia hipertensiva del embarazo (riesgo de ACV hemorrágico materno) y debe tratarse en los primeros 15-30 minutos con Nifedipino oral (cápsulas de liberación rápida), Labetalol IV o Hidralazina IV.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nColega, si metes a esta niña al quirófano para sacarle el bebé con la presión en 165/115 (Opción C), se te va a morir de un derrame cerebral en la mesa quirúrgica o el anestesiólogo te va a echar de la sala. El embarazo se termina, sí, porque tiene 36 semanas y criterios de severidad, pero NUNCA antes de estabilizar la presión y poner el sulfato de magnesio. Estabilizas primero, operas después.",
    keyPoints: [
      "Cuando veas: Gestante > 20 semanas con PA ≥ 160/110 mmHg + Presencia de cefalea, escotomas, fosfenos o dolor en epigastrio (Signos de inminencia de eclampsia).",
      "Debes pensar en: Preeclampsia Severa. Pilares inmediatos: Sulfato de Magnesio + Antihipertensivo agudo (Labetalol IV o Nifedipino oral). La meta es bajar la PA a <160/110, no normalizarla abruptamente.",
      "Tema: Trastornos Hipertensivos del Embarazo."
    ]
  },
  {
    id: "umng-conv-2026-07-26-04",
    university: "UMNG",
    examArea: "PEDIATRÍA",
    topic: "PEDIATRÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Lactante masculino de 6 meses es traído por su madre por presentar desde hace 3 días rinorrea hialina, tos seca y fiebre de 38°C. Desde hace 12 horas nota dificultad para respirar y rechazo a la vía oral. Examen físico: FC 150 lpm, FR 60 rpm, SatO2 88% al ambiente. Tirajes subcostales e intercostales marcados. A la auscultación, sibilancias espiratorias difusas y estertores finos bilaterales. No tiene antecedentes de atopias ni hospitalizaciones previas. ¿Cuál de las siguientes intervenciones tiene mayor evidencia para mejorar el curso clínico de esta enfermedad y está indicada en este momento?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Nebulizaciones con salbutamol cada 20 minutos por una hora.",
        distractorProfile: "asthma_algorithm_applied_to_bronchiolitis",
        incorrectFeedback: "El salbutamol es el pilar de la crisis asmática, pero en bronquiolitis la evidencia actual demuestra que no acorta la estancia hospitalaria, no mejora la saturación a largo plazo y sus efectos adversos superan cualquier leve beneficio transitorio."
      },
      {
        id: "B",
        label: "B",
        text: "Administración de dexametasona oral por 3 a 5 días.",
        distractorProfile: "croup_or_asthma_steroid_trap",
        incorrectFeedback: "Los corticoides sistémicos son la piedra angular del asma y del crupe (laringotraqueítis), pero en la bronquiolitis aguda han demostrado ser ineficaces para modificar el curso de la enfermedad."
      },
      {
        id: "C",
        label: "C",
        text: "Nebulizaciones con solución salina hipertónica al 3%.",
        distractorProfile: "overused_controversial_therapy",
        incorrectFeedback: "Aunque se usó mucho en la década pasada para \"deshidratar\" el moco, las guías recientes (AAP) ya no recomiendan su uso rutinario en urgencias, limitándolo a casos muy selectos en pacientes hospitalizados, pero nunca superior al oxígeno y líquidos básicos."
      },
      {
        id: "D",
        label: "D",
        text: "Oxigenoterapia para mantener SatO2 >90-92% y soporte hídrico adecuado."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa si el estudiante sabe que la bronquiolitis se trata con soporte y no con los medicamentos del asma.\n\nLa clave no es el broncodilatador.\nLa clave es:\nOxígeno si hay hipoxemia e hidratación adecuada: es lo único que cambia el curso de la enfermedad.\n\n¿Qué está ocurriendo realmente?\nEl lactante presenta:\n- 6 meses de edad.\n- Cuadro viral previo (rinorrea, tos, fiebre).\n- Primer episodio de sibilancias.\n- Taquipnea de 60 rpm, tirajes y saturación de 88 %.\n- Rechazo de la vía oral.\n\nEsto corresponde a:\nBronquiolitis aguda, casi siempre por virus sincitial respiratorio.\n\nRecordemos la fisiopatología:\n• El virus inflama y necrosa el epitelio de los bronquiolos.\n• Se acumulan moco, células muertas y edema dentro de una vía aérea muy pequeña.\n• La obstrucción no es por broncoespasmo, por eso los broncodilatadores no funcionan.\n• El lactante respira por la nariz: la congestión nasal empeora la dificultad respiratoria.\n\nPor lo tanto:\nEl manejo es de soporte: oxígeno para mantener la saturación por encima de 90-92 %, hidratación (fraccionada, por sonda o IV si no tolera), aspiración y lavado nasal, y vigilancia de signos de alarma. Este lactante, con saturación de 88 % y rechazo de la vía oral, se hospitaliza.\n\n¿Por qué la opción D es la respuesta correcta?\nLa oxigenoterapia y el soporte hídrico son las únicas intervenciones que han demostrado modificar la morbilidad de la bronquiolitis, según la guía de la Academia Americana de Pediatría.\n\n¿Por qué fallan las otras opciones?\n- Opción A (salbutamol): no mejora la saturación, la estancia ni la necesidad de hospitalización en la bronquiolitis.\n- Opción B (dexametasona): los corticoides no modifican el curso de la bronquiolitis; son útiles en el asma y el crup.\n- Opción C (solución salina hipertónica): no se recomienda de rutina en urgencias; su beneficio es dudoso y limitado a algunos hospitalizados.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sibilancias = salbutamol.\"\nPero el examen exige priorizar:\nLa edad y el primer episodio, que definen la bronquiolitis.\nEl dato decisivo es:\nLactante menor de 2 años, primer episodio de sibilancias tras un cuadro viral.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer la bronquiolitis (menor de 2 años, primer episodio, pródromo viral).\n2. Evaluar la gravedad (saturación, tirajes, apneas, alimentación).\n3. Oxígeno si la saturación es menor de 90-92 %.\n4. Asegurar la hidratación y despejar la nariz.\n5. Hospitalizar si hay hipoxemia, dificultad marcada o mala ingesta.\n\nPerlas de examen\n✅ La causa más frecuente de bronquiolitis es el virus sincitial respiratorio.\n✅ El diagnóstico es clínico: no se necesitan radiografía ni pruebas virales de rutina.\n✅ No se recomiendan de rutina broncodilatadores, corticoides ni antibióticos.\n✅ Factores de riesgo de gravedad: menor de 3 meses, prematuridad, cardiopatía y enfermedad pulmonar crónica.\n✅ El signo de alarma más temido en el lactante pequeño es la apnea.\n\nReferencias\n• American Academy of Pediatrics. Clinical Practice Guideline: Bronchiolitis (2014).\n• NICE NG9: Bronchiolitis in children.\n• Guía de práctica clínica del Ministerio de Salud de Colombia: infección respiratoria aguda en menores de 5 años.\n• Nelson. Tratado de pediatría.",
    correctOptionId: "D",
    explanation: "Este lactante cursa con un primer episodio de sibilancias precedido de un cuadro gripal, lo cual define clínicamente a la Bronquiolitis Aguda (el patógeno más común es el Virus Sincitial Respiratorio - VSR). El pilar del tratamiento de la bronquiolitis ha sufrido cambios drásticos. Las guías internacionales actuales (incluyendo la Academia Americana de Pediatría - AAP) son tajantes: la bronquiolitis viral NO se trata con broncodilatadores (los receptores beta-2 del lactante están inmaduros y el problema es moco/edema, no broncoespasmo puro), NO se trata con corticoides sistémicos, y NO requiere terapias respiratorias agresivas de rutina. La única intervención que ha demostrado alterar la morbilidad de manera significativa es el manejo de soporte: oxigenoterapia suplementaria (dado que está desaturado al 88%) y asegurar la hidratación (ya que está rechazando la vía oral).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nEsta es la típica pregunta donde tu corazón de interno quiere formular medicamentos para sentir que estás haciendo algo. Si marcas salbutamol (Opción A), el profesor te va a devolver al pregrado. El bronquio del bebé de 6 meses no está contraído por el músculo liso (asma), está tapado por detritos celulares virales y moco. El salbutamol lo único que le dará será taquicardia severa. Límpiale la nariz con solución salina, ponle oxígeno, hidrátalo y dale tiempo.",
    keyPoints: [
      "Cuando veas: Niño < 2 años (típicamente < 6 meses) con primer episodio de sibilancias, pródromo viral y taquipnea + Pregunta sobre farmacología o manejo de primera línea.",
      "Debes pensar en: Bronquiolitis. El manejo es PURAMENTE DE SOPORTE (Líquidos, oxígeno, lavados nasales, antipiréticos). No salbutamol, no corticoides, no antibióticos.",
      "Tema: Infecciones Respiratorias Pediátricas / Bronquiolitis."
    ]
  },
  {
    id: "umng-conv-2026-07-26-05",
    university: "UMNG",
    examArea: "MEDICINA INTERNA - CARDIOLOGÍA",
    topic: "MEDICINA INTERNA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Hombre de 65 años, hipertenso y diabético, acude a urgencias por dolor torácico opresivo retroesternal de 2 horas de evolución, irradiado a mandíbula, asociado a diaforesis. El ECG de los 10 minutos de ingreso muestra supradesnivel del segmento ST de 3 mm en derivadas II, III y aVF, y un infradesnivel en V1-V3. Signos vitales: PA 90/60 mmHg, FC 55 lpm, SatO2 95%. Al examen físico hay ingurgitación yugular, pero los pulmones están limpios (Killip I). ¿Qué intervención farmacológica inicial está CONTRAINDICADA en este escenario específico?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Ácido acetilsalicílico 300 mg masticados.",
        distractorProfile: "mandatory_ACS_medication",
        incorrectFeedback: "La aspirina es el pilar antiagregante universal de todo Síndrome Coronario Agudo y nunca debe omitirse ni está contraindicada por el compromiso del ventrículo derecho."
      },
      {
        id: "B",
        label: "B",
        text: "Nitroglicerina sublingual."
      },
      {
        id: "C",
        label: "C",
        text: "Clopidogrel 300 mg vía oral.",
        distractorProfile: "mandatory_dual_antiplatelet",
        incorrectFeedback: "El segundo antiagregante (inhibidor P2Y12) es mandatorio en el infarto con elevación del ST, especialmente previo a angioplastia o trombólisis."
      },
      {
        id: "D",
        label: "D",
        text: "Atorvastatina 80 mg vía oral.",
        distractorProfile: "standard_pleiotropic_therapy",
        incorrectFeedback: "Las estatinas de alta intensidad tienen efecto pleiotrópico estabilizador de placa endotelial y deben administrarse precozmente en todo infarto."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cardiología porque evalúa el infarto inferior con compromiso del ventrículo derecho.\n\nLa clave no es la aspirina.\nLa clave es:\nInfarto inferior + hipotensión + ingurgitación yugular + pulmones limpios = probable infarto del ventrículo derecho: nitroglicerina contraindicada.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 65 años, hipertenso y diabético.\n- Dolor de 2 horas.\n- ST elevado en II, III y aVF.\n- Presión de 90/60 y frecuencia de 55.\n- Ingurgitación yugular con pulmones limpios.\n\nEsto corresponde a:\nInfarto inferior con compromiso del ventrículo derecho.\n\nRecordemos la enfermedad:\n• Oclusión de la coronaria derecha.\n• El ventrículo derecho depende del llenado.\n• Nitratos, diuréticos y morfina bajan el llenado.\n• Tratamiento: líquidos y reperfusión.\n• Pedir V4R.\n\nPor lo tanto:\nSe dan aspirina, clopidogrel y estatina, líquidos y reperfusión, evitando la nitroglicerina.\n\n¿Por qué la opción B es la respuesta correcta?\nLa nitroglicerina puede causar hipotensión grave.\n\n¿Por qué fallan las otras opciones?\n- Opción A (aspirina): está indicada.\n- Opción C (clopidogrel): está indicado.\n- Opción D (atorvastatina): está indicada.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Dolor torácico = nitroglicerina.\"\nPero el examen exige priorizar:\nLa cara inferior con hipotensión.\nEl dato decisivo es:\nIngurgitación con pulmones limpios.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. ECG con V4R.\n2. Antiagregación.\n3. Líquidos.\n4. Evitar nitratos.\n5. Reperfusión.\n\nPerlas de examen\n✅ Inferior + hipotensión: ventrículo derecho.\n✅ V4R.\n✅ Sin nitratos.\n✅ Líquidos.\n✅ Coronaria derecha.\n\nReferencias\n• ESC Guidelines for the management of acute coronary syndromes (2023).\n• ACC/AHA Guideline for the Management of STEMI (2013).\n• Braunwald. Tratado de cardiología.",
    correctOptionId: "B",
    explanation: "Estamos ante un paciente con un Infarto Agudo de Miocardio con elevación del ST (IAMCEST) de cara INFERIOR (derivadas II, III y aVF). El dato clínico clave es la hipotensión (90/60), la bradicardia, la ingurgitación yugular y los campos pulmonares limpios. Esta tétrada sugiere fuertemente una extensión del infarto hacia el Ventrículo Derecho (VD), lo cual se sospecha fuertemente por el infarto inferior más los cambios recíprocos/espejo en V1-V3 (o infarto posterior). El ventrículo derecho infartado se vuelve rígido y pierde su fuerza contráctil, por lo que depende ABSOLUTAMENTE de la precarga (retorno venoso) para empujar la sangre hacia el pulmón y luego al ventrículo izquierdo. Los nitratos (nitroglicerina sublingual) son venodilatadores potentes; al administrarlos, la sangre se estanca en las venas, la precarga cae a cero y el paciente entra inmediatamente en choque cardiogénico profundo e irreversible.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nSi a este paciente le das la clásica \"pastillita debajo de la lengua\" (Nitroglicerina) para quitarle el dolor del pecho, lo vas a matar en la camilla de urgencias. Su ventrículo derecho está infartado y atontado; solo bombea si le llega un torrente de sangre a presión desde las cavas. La nitroglicerina dilata las venas de las piernas, la sangre se queda allá abajo, el corazón derecho se seca, el izquierdo se queda sin llenado y el paciente hace un paro. Primero líquidos, después revascularizar. La aspirina, el clopidogrel y la estatina (Opciones A, C y D) se dan SIEMPRE, independientemente de la cara infartada.",
    keyPoints: [
      "Cuando veas: IAM de cara INFERIOR (II, III, aVF) + Hipotensión + Ingurgitación yugular + Pulmones limpios + Pregunta sobre qué NO HACER.",
      "Debes pensar en: Infarto de Ventrículo Derecho. Están contraindicados los nitratos (Nitroglicerina), diuréticos, morfina y betabloqueadores. El manejo inicial de rescate es expansores de volumen (Líquidos IV) para forzar la precarga.",
      "Tema: Síndromes Coronarios Agudos / Infarto de VD."
    ]
  },
  {
    id: "umng-conv-2026-07-26-06",
    university: "UMNG",
    examArea: "TOXICOLOGÍA",
    topic: "TOXICOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Campesino de 45 años es llevado a urgencias por su hijo 30 minutos después de haber sido mordido por una serpiente en su pie derecho mientras trabajaba en el campo (zona cafetera). Traen la serpiente muerta y usted identifica que es una Bothrops asper (Talla X). El paciente refiere dolor intenso. Al examen: edema que compromete todo el pie y tercio distal de la pierna, flictenas hemorrágicas alrededor de la mordedura y sangrado activo por el sitio de la herida. Gingivorragia leve. ¿Cuál es la piedra angular del tratamiento inicial?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Aplicación de torniquete proximal y succión del veneno.",
        distractorProfile: "mythical_first_aid_trap",
        incorrectFeedback: "Prácticas absolutamente proscritas. El torniquete isquemiza la extremidad y concentra la acción necrosante del veneno (asegurando la amputación), y la succión no extrae veneno, pero sí inocula bacterias de la boca humana causando infección severa."
      },
      {
        id: "B",
        label: "B",
        text: "Administración de suero antiofídico polivalente sin esperar laboratorios."
      },
      {
        id: "C",
        label: "C",
        text: "Fasciotomía profiláctica inmediata por alto riesgo de síndrome compartimental.",
        distractorProfile: "premature_surgical_intervention",
        incorrectFeedback: "El veneno bothrópico causa un edema masivo que simula un síndrome compartimental clínico, pero es un edema subcutáneo y muscular inflamatorio. La fasciotomía temprana en un paciente coagulopático causará una hemorragia incontrolable. El suero revierte el edema en la mayoría de casos."
      },
      {
        id: "D",
        label: "D",
        text: "Administración de plasma fresco congelado y vitamina K para corregir la coagulopatía antes del suero.",
        distractorProfile: "futile_coagulation_correction",
        incorrectFeedback: "El veneno circulante destruirá instantáneamente cualquier factor de coagulación infundido. Los hemoderivados solo se administran SI persiste sangrado masivo o riesgo vital DESPUÉS de haber neutralizado completamente el veneno con las ampollas de suero antiofídico."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología en Colombia porque evalúa la única intervención que salva la vida y la extremidad en el accidente ofídico.\n\nLa clave no es corregir la coagulopatía con plasma ni operar.\nLa clave es:\nNeutralizar el veneno con suero antiofídico lo antes posible, sin esperar laboratorios.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Mordedura por Bothrops asper (talla X) hace 30 minutos.\n- Dolor intenso y edema que pasa del pie a la pierna.\n- Flictenas hemorrágicas y sangrado por la herida.\n- Gingivorragia (sangrado a distancia).\n\nEsto corresponde a:\nAccidente ofídico bothrópico moderado a grave, con compromiso local y coagulopatía.\n\nRecordemos cómo actúa el veneno bothrópico:\n• Acción proteolítica: edema, flictenas, necrosis de tejidos.\n• Acción coagulante: consume el fibrinógeno y produce sangre que no coagula.\n• Acción hemorrágica: daña los vasos y produce sangrado local y a distancia.\n• Puede causar falla renal aguda y síndrome compartimental.\n\nPor lo tanto:\nEl tratamiento es el suero antiofídico polivalente IV, en dosis según la gravedad (no según el peso), administrado en un servicio preparado para manejar reacciones alérgicas. Además: inmovilizar, retirar anillos, analgesia, hidratación, profilaxis antitetánica y vigilancia de la función renal y del compartimento.\n\n¿Por qué la opción B es la respuesta correcta?\nCon signos de envenenamiento sistémico (gingivorragia) y local grave, el antiveneno se aplica de inmediato. Esperar los tiempos de coagulación retrasa la única terapia eficaz.\n\n¿Por qué fallan las otras opciones?\n- Opción A (torniquete y succión): están proscritos. El torniquete concentra el veneno y aumenta la necrosis; la succión no extrae veneno y produce infección.\n- Opción C (fasciotomía profiláctica): el edema bothrópico simula un síndrome compartimental. Operar a un paciente con coagulopatía produce sangrado grave; el suero revierte la mayoría de los casos.\n- Opción D (plasma y vitamina K antes del suero): el veneno circulante destruye los factores transfundidos. Los hemoderivados solo se usan después de neutralizar el veneno, si persiste un sangrado grave.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay sangrado, primero corrijo la coagulación.\"\nPero el examen exige priorizar:\nLa neutralización del veneno.\nEl dato decisivo es:\nSangrado a distancia (gingivorragia) tras una mordedura de talla X.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Identificar el accidente bothrópico (edema, dolor, sangrado).\n2. Clasificar la gravedad (leve, moderado, grave).\n3. Aplicar el suero antiofídico polivalente IV sin demora.\n4. Medidas generales: inmovilizar, analgesia, líquidos, antitetánica.\n5. Vigilar coagulación, función renal y compartimento; repetir suero si persiste la coagulopatía.\n\nPerlas de examen\n✅ Bothrops (talla X, mapaná) causa la mayoría de los accidentes ofídicos en Colombia.\n✅ La dosis del suero depende de la gravedad, no del peso del paciente.\n✅ Nunca torniquete, incisión, succión ni hielo.\n✅ El tiempo de coagulación en tubo es útil para clasificar y para seguir la respuesta al suero.\n✅ El accidente ofídico es un evento de notificación obligatoria en el SIVIGILA.\n\nReferencias\n• Instituto Nacional de Salud de Colombia: Guía para el manejo de emergencias toxicológicas y protocolo de vigilancia de accidente ofídico.\n• Ministerio de Salud de Colombia: Guía de atención del accidente ofídico.\n• Organización Mundial de la Salud: Guidelines for the Management of Snakebites.\n• Goldfrank's Toxicologic Emergencies.",
    correctOptionId: "B",
    explanation: "Estamos frente a un Accidente Ofídico Bothrópico (el 90-95% de los accidentes en Colombia). El veneno de la Bothrops tiene propiedades proteolíticas (causa edema severo, ampollas, mionecrosis) y coagulantes/hemorrágicas (consume fibrinógeno, causando sangrado local y sistémico como la gingivorragia). La presencia de flictenas hemorrágicas, progresión rápida del edema y sangrado a distancia (gingivorragia) clasifica el accidente como Moderado a Severo. La regla fundamental de la toxicología clínica en ofidismo es que la única intervención que salva la extremidad y la vida es la neutralización temprana del veneno con Suero Antiofídico (Antiveneno). Retrasar el suero esperando los tiempos de coagulación es una negligencia absoluta cuando la clínica de envenenamiento sistémico es tan florida.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nEn ofidismo hay dos tipos de médicos: los que piden laboratorios y miran cómo el paciente sangra, y los que canalizan dos venas y pasan el suero antiofídico. Si el paciente ya está sangrando por las encías, sus factores de coagulación están en cero. Ponerle un torniquete (Opción A) es garantizarle una amputación: concentras todo el veneno destructor de músculo en el pie. Y ojo con las transfusiones (Opción D): si le pasas plasma fresco sin haber neutralizado primero el veneno con el suero, las toxinas activas de la serpiente simplemente se \"comerán\" los factores de coagulación nuevos que le acabas de transfundir.",
    keyPoints: [
      "Cuando veas: Mordedura por víbora (Bothrops, Mapana, Talla X, Cuatro Narices) + Edema que progresa rápido, dolor urente, flictenas y/o sangrado.",
      "Debes pensar en: Aplicación inmediata de Suero Antiofídico Polivalente. Ninguna otra maniobra médica reemplaza al antiveneno.",
      "Tema: Toxicología / Accidente Ofídico."
    ]
  },
  {
    id: "umng-conv-2026-07-26-07",
    university: "UMNG",
    examArea: "CIRUGÍA GENERAL / GASTROENTEROLOGÍA",
    topic: "CIRUGÍA GENERAL",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Mujer de 72 años consulta por dolor abdominal de 48 horas de evolución, localizado inicialmente en epigastrio y ahora focalizado en fosa ilíaca izquierda, asociado a fiebre de 38.5°C y constipación. Signos vitales estables. Al examen físico hay dolor a la palpación profunda en cuadrante inferior izquierdo con defensa muscular localizada. Se solicita un TAC de abdomen contrastado que reporta engrosamiento de la pared del colon sigmoides, alteración de la grasa perocólica y un absceso pélvico de 5 cm (Hinchey II). ¿Cuál es la conducta terapéutica de elección inicial?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Resección de sigmoides con anastomosis primaria y colostomía de protección (Procedimiento de Hartmann).",
        distractorProfile: "overzealous_surgical_intervention",
        incorrectFeedback: "El procedimiento de Hartmann (resección con estoma) es el estándar de oro para los estadios Hinchey III y IV (peritonitis libre), o en pacientes con Hinchey II que cursan con inestabilidad hemodinámica (sepsis) severa o fallan al drenaje. No es la primera línea en un absceso aislado estable."
      },
      {
        id: "B",
        label: "B",
        text: "Lavado peritoneal laparoscópico y drenaje.",
        distractorProfile: "wrong_surgical_indication",
        incorrectFeedback: "Esta técnica controversial se ha propuesto para el estadio Hinchey III (peritonitis purulenta) con el objetivo de evitar el estoma, pero no tiene cabida en un absceso confinado (Hinchey II) que puede resolverse sin entrar al quirófano mediante radiología intervencionista."
      },
      {
        id: "C",
        label: "C",
        text: "Drenaje percutáneo guiado por ecografía o TAC y antibioticoterapia intravenosa."
      },
      {
        id: "D",
        label: "D",
        text: "Manejo médico exclusivo con antibióticos intravenosos de amplio espectro, sin drenaje.",
        distractorProfile: "insufficient_therapy_trap",
        incorrectFeedback: "Los antibióticos solos penetran muy pobremente dentro de una cavidad purulenta encapsulada de gran tamaño (> 4 cm). Tratar un Hinchey II solo con medicamentos tiene un alto riesgo de falla terapéutica y ruptura inminente del absceso a peritonitis."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía porque evalúa el manejo de la diverticulitis complicada según la clasificación de Hinchey.\n\nLa clave no es operar de entrada.\nLa clave es:\nUn absceso mayor de 4 cm en una paciente estable se drena por vía percutánea y se trata con antibióticos.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Mujer de 72 años.\n- Dolor en fosa ilíaca izquierda, fiebre y estreñimiento.\n- Defensa localizada, sin peritonitis generalizada.\n- Signos vitales estables.\n- Tomografía: diverticulitis del sigmoides con absceso pélvico de 5 cm.\n\nEsto corresponde a:\nDiverticulitis aguda complicada, Hinchey II.\n\nRecordemos la clasificación de Hinchey:\n• Hinchey I: flemón o absceso pericólico pequeño (menor de 4 cm). Antibióticos.\n• Hinchey II: absceso pélvico, a distancia o mayor de 4 cm. Drenaje percutáneo más antibióticos.\n• Hinchey III: peritonitis purulenta generalizada. Cirugía.\n• Hinchey IV: peritonitis fecal. Cirugía de urgencia (procedimiento de Hartmann).\n\nPor lo tanto:\nCon un absceso de 5 cm y una paciente estable, se hace drenaje percutáneo guiado por tomografía o ecografía, con antibióticos IV que cubran gramnegativos y anaerobios. Se reserva la cirugía si falla el drenaje, empeora o aparece peritonitis. Luego se valora una resección electiva y una colonoscopia para descartar cáncer.\n\n¿Por qué la opción C es la respuesta correcta?\nEl drenaje percutáneo con antibióticos es el tratamiento de elección del Hinchey II estable: controla la infección, evita una cirugía de urgencia y permite operar después de forma programada, sin estoma, si se necesita.\n\n¿Por qué fallan las otras opciones?\n- Opción A (procedimiento de Hartmann): es el tratamiento del Hinchey III-IV o de la paciente inestable. Además, la opción lo describe mal: el Hartmann es resección con colostomía terminal, sin anastomosis.\n- Opción B (lavado laparoscópico): se propuso para la peritonitis purulenta (Hinchey III), no para un absceso localizado que se puede drenar sin cirugía.\n- Opción D (solo antibióticos): los antibióticos penetran mal en un absceso mayor de 4 cm; el riesgo de falla y de ruptura es alto.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Absceso = quirófano.\"\nPero el examen exige priorizar:\nEl tamaño del absceso y la estabilidad de la paciente.\nEl dato decisivo es:\nAbsceso de 5 cm, Hinchey II, sin peritonitis generalizada.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Confirmar la diverticulitis con tomografía.\n2. Clasificar con Hinchey.\n3. Hinchey I: antibióticos.\n4. Hinchey II: drenaje percutáneo más antibióticos.\n5. Hinchey III-IV o inestabilidad: cirugía.\n\nPerlas de examen\n✅ La diverticulitis se localiza casi siempre en el sigmoides (fosa ilíaca izquierda).\n✅ La tomografía con contraste es el estudio de elección.\n✅ Absceso mayor de 4 cm: drenaje percutáneo.\n✅ El Hartmann es resección del sigmoides con colostomía terminal.\n✅ Tras el episodio se hace colonoscopia para descartar cáncer de colon.\n\nReferencias\n• American Society of Colon and Rectal Surgeons: Clinical Practice Guidelines for the Management of Left-Sided Colonic Diverticulitis (2020).\n• World Society of Emergency Surgery: guidelines for acute left-sided colonic diverticulitis (2020).\n• Sabiston. Tratado de cirugía.\n• Schwartz. Principios de cirugía.",
    correctOptionId: "C",
    explanation: "El cuadro corresponde a una Enfermedad Diverticular Complicada (Diverticulitis Aguda) clasificada imagenológicamente como Hinchey II (absceso pélvico, retroperitoneal o distante). El algoritmo de manejo quirúrgico mundial para la diverticulitis se basa en la clasificación de Hinchey.\n\nHinchey I (flemón o absceso pericólico pequeño < 4 cm): Manejo médico con antibióticos IV.\n\nHinchey II (absceso pélvico > 4-5 cm): Drenaje percutáneo radiológico + Antibióticos.\n\nHinchey III (peritonitis purulenta generalizada): Cirugía (Hartmann o lavado laparoscópico).\n\nHinchey IV (peritonitis fecaloidea generalizada): Cirugía de urgencia (Procedimiento de Hartmann).\nComo la paciente tiene un absceso de 5 cm pero está hemodinámicamente estable y no tiene signos de peritonitis generalizada (solo defensa localizada), la cirugía mayor abierta de resección (Hartmann) es excesiva como primera línea. El drenaje percutáneo salva a la paciente de la colostomía aguda en el 80% de los casos.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nSi a esta abuelita estable le haces un Hartmann de entrada (Opción A), la condenas a llevar una bolsa de materia fecal en la barriga (colostomía) que, siendo estadísticamente realistas, a sus 72 años tiene altísimas chances de ser permanente. El cirujano moderno drena ese saco de pus con una aguja guiada por TAC, le da antibióticos por vena y la manda a casa. En dos meses, cuando el colon está desinflamado y sano, entra y le quita el pedazo enfermo conectando todo en un solo tiempo quirúrgico.",
    keyPoints: [
      "Cuando veas: Paciente con dolor en fosa ilíaca izquierda, fiebre y TAC que muestra absceso > 4 cm (Hinchey II) + Paciente ESTABLE sin peritonitis generalizada.",
      "Debes pensar en: Drenaje percutáneo radiológico guiado + Antibióticos. Es la terapia puente estándar para enfriar el proceso y operar de forma electiva semanas después sin necesidad de colostomía.",
      "Tema: Cirugía General / Diverticulitis Aguda."
    ]
  },
  {
    id: "umng-conv-2026-07-26-08",
    university: "UMNG",
    examArea: "MEDICINA INTERNA - NEFROLOGÍA",
    topic: "MEDICINA INTERNA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Hombre de 55 años, con antecedente de enfermedad renal crónica estadio 3b por nefropatía diabética, asiste a urgencias por debilidad generalizada, parestesias y palpitaciones. Se toma un electrocardiograma (ECG) que evidencia ondas T picudas y simétricas, y complejo QRS ancho. Los paraclínicos reportan un Potasio sérico de 7.5 mEq/L. ¿Cuál es el tratamiento de primerísima línea que debe administrarse inmediatamente para proteger al paciente?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Gluconato de calcio intravenoso."
      },
      {
        id: "B",
        label: "B",
        text: "Insulina cristalina + Dextrosa al 50%.",
        distractorProfile: "secondary_step_confused_as_primary",
        incorrectFeedback: "La combinación (solución polarizante) es el tratamiento más rápido para desplazar el potasio desde el plasma hacia el interior de la célula, reduciendo los niveles séricos. Sin embargo, no actúa tan rápido como el calcio y se usa como el segundo paso en el algoritmo, justo después de estabilizar el corazón."
      },
      {
        id: "C",
        label: "C",
        text: "Resinas de intercambio iónico (Patiromer o Kayexalate) por vía oral.",
        distractorProfile: "slow_chronic_therapy",
        incorrectFeedback: "Las resinas quelantes de potasio eliminan el electrolito por vía fecal, pero tardan de horas a días en iniciar su acción, haciéndolas inútiles frente a una emergencia eléctrica aguda."
      },
      {
        id: "D",
        label: "D",
        text: "Furosemida intravenosa a dosis altas.",
        distractorProfile: "ineffective_in_advanced_ckd",
        incorrectFeedback: "Aunque los diuréticos de asa botan potasio por la orina, el paciente tiene Enfermedad Renal Crónica basal, por lo que su tasa de filtración glomerular está reducida, limitando gravemente el efecto kaliurético del fármaco en el escenario agudo."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de urgencias porque evalúa la prioridad en la hiperkalemia con cambios en el electrocardiograma.\n\nLa clave no es bajar el potasio primero.\nLa clave es:\nProteger el corazón con calcio IV en los primeros minutos, porque el riesgo inmediato es la arritmia letal.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Enfermedad renal crónica por diabetes.\n- Debilidad, parestesias y palpitaciones.\n- Electrocardiograma con T picudas y QRS ancho.\n- Potasio de 7,5 mEq/L.\n\nEsto corresponde a:\nHiperkalemia grave con toxicidad cardíaca: riesgo inminente de fibrilación ventricular o asistolia.\n\nRecordemos cómo progresa el electrocardiograma:\n• Ondas T picudas y simétricas.\n• Alargamiento del PR y aplanamiento de la onda P.\n• Ensanchamiento del QRS.\n• Patrón sinusoidal y, al final, fibrilación ventricular o asistolia.\n\nPor lo tanto:\nEl tratamiento tiene tres pasos, en este orden:\n• Estabilizar la membrana: gluconato de calcio IV (se puede repetir si el ECG no mejora).\n• Meter el potasio a la célula: insulina regular con dextrosa y salbutamol nebulizado.\n• Sacar el potasio del cuerpo: diuréticos si hay función renal, resinas y, en la ERC avanzada o refractaria, hemodiálisis.\n\n¿Por qué la opción A es la respuesta correcta?\nEl gluconato de calcio estabiliza la membrana del miocardio en 1-3 minutos y protege contra la arritmia mientras actúan las otras medidas. No baja el potasio, pero es el primer paso cuando hay cambios en el ECG.\n\n¿Por qué fallan las otras opciones?\n- Opción B (insulina con dextrosa): baja el potasio en 15-30 minutos, pero no protege el corazón de inmediato. Es el segundo paso.\n- Opción C (resinas): tardan horas en actuar; no sirven en la emergencia.\n- Opción D (furosemida): en la ERC su efecto es limitado y lento; no protege el corazón.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"El problema es el potasio alto, hay que bajarlo.\"\nPero el examen exige priorizar:\nLa protección del corazón.\nEl dato decisivo es:\nCambios en el ECG (T picudas, QRS ancho).\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Tomar un ECG a todo paciente con hiperkalemia.\n2. Si hay cambios: gluconato de calcio IV de inmediato.\n3. Insulina con dextrosa y salbutamol para redistribuir el potasio.\n4. Eliminar el potasio: diuréticos, resinas o diálisis.\n5. Buscar y suspender las causas (IECA, ARA II, espironolactona, AINE).\n\nPerlas de examen\n✅ El calcio protege el corazón, pero no baja el potasio.\n✅ La insulina con dextrosa es la medida más rápida para bajar el potasio sérico.\n✅ En la ERC avanzada, la diálisis es el tratamiento definitivo.\n✅ Descartar la pseudohiperkalemia (muestra hemolizada) si no hay cambios en el ECG.\n✅ El calcio es la primera medida ante cualquier cambio en el ECG, sin importar la cifra de potasio.\n\nReferencias\n• KDIGO: Potassium management in chronic kidney disease (2020).\n• UK Kidney Association: Clinical Practice Guidelines, Treatment of Acute Hyperkalaemia in Adults (2023).\n• AHA: Guidelines for Cardiopulmonary Resuscitation, paro por alteraciones electrolíticas.\n• Harrison. Principios de medicina interna.",
    correctOptionId: "A",
    explanation: "Este paciente enfrenta una Hiperpotasemia Severa (K > 6.5 mEq/L) con repercusión electrocardiográfica inminente de paro cardíaco (ondas T picudas y QRS ancho). La elevación aguda del potasio altera gravemente el potencial de reposo de la membrana celular de los cardiomiocitos, predisponiéndolos a arritmias letales (Fibrilación Ventricular o Asistolia). El paso vital, absoluto y primordial en urgencias NO es bajar el potasio primero; es estabilizar la membrana cardíaca. El Gluconato de Calcio (o Cloruro de Calcio) IV restablece el gradiente eléctrico y actúa en minutos para prevenir el paro cardíaco. Su efecto dura apenas 30-60 minutos, tiempo que compras para ahora sí administrar medicamentos que \"escondan\" o eliminen el potasio.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nNunca te confundas en esto. El Calcio NO baja ni una décima el nivel de potasio en la sangre. Es un simple escudo protector temporal para el corazón. Si marcas insulina con dextrosa (Opción B) de primero, mientras preparan la infusión y hace efecto (se demora 15-30 minutos en actuar), el paciente entra en fibrilación ventricular en tu cara. Primero pones la coraza (Calcio) y después le sacas el potasio de la sangre con la insulina, las resinas o la diálisis.",
    keyPoints: [
      "Cuando veas: Potasio > 6.5 mEq/L O CUALQUIER nivel elevado de potasio con cambios en el ECG (T picudas, QRS ancho, pérdida de onda P) + Pregunta por \"primera medida\", \"fármaco más urgente\" o \"para proteger\".",
      "Debes pensar en: Gluconato de Calcio. Estabiliza el miocardio. (Nota: Si el caso aclara que el paciente toma digital/Digoxina, preferir cloruro de magnesio o usar calcio con extrema cautela).",
      "Tema: Urgencias Metabólicas / Hiperkalemia."
    ]
  },
  {
    id: "umng-conv-2026-07-26-09",
    university: "UMNG",
    examArea: "URGENCIAS / NEUROLOGÍA",
    topic: "NEUROLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Mujer de 28 años ingresa al servicio de urgencias en estado de crisis epiléptica tónico-clónica generalizada. El familiar refiere que lleva convulsionando ininterrumpidamente durante unos 10 minutos desde que salieron de casa. No tiene antecedentes médicos conocidos. Signos vitales: PA 130/80 mmHg, FC 120 lpm, SatO2 90%. Se canaliza acceso venoso periférico de inmediato. ¿Cuál es el medicamento de elección inicial (primera línea) para abortar la crisis en este estatus epiléptico según los algoritmos actuales?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Fenitoína intravenosa a 20 mg/kg.",
        distractorProfile: "second_line_confused_as_first_line",
        incorrectFeedback: "Constituye la segunda línea de tratamiento (Fase de control temprano, 10-30 min). Se administra INMEDIATAMENTE DESPUÉS de las benzodiacepinas para prevenir la recurrencia, pero su lenta velocidad de infusión la hace inútil para abortar la crisis en el instante."
      },
      {
        id: "B",
        label: "B",
        text: "Levetiracetam intravenoso.",
        distractorProfile: "modern_second_line_trap",
        incorrectFeedback: "Al igual que la Fenitoína, es una excelente droga antiepiléptica de segunda fase (con menos efectos secundarios que la fenitoína), pero no es un abortivo agudo de primera línea según los protocolos de soporte vital neurológico."
      },
      {
        id: "C",
        label: "C",
        text: "Ácido valproico intravenoso.",
        distractorProfile: "alternative_second_line",
        incorrectFeedback: "Otra droga de segunda línea avalada para el estatus epiléptico, ideal si el paciente tiene alergia a la fenitoína, pero subordinada siempre a las benzodiacepinas como primer paso."
      },
      {
        id: "D",
        label: "D",
        text: "Lorazepam (o Diazepam/Midazolam) intravenoso."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurología porque evalúa el estado epiléptico.\n\nLa clave no es empezar con fenitoína.\nLa clave es:\nConvulsión de más de 5 minutos = estado epiléptico: primero una benzodiacepina (lorazepam IV, diazepam IV o midazolam).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 28 años.\n- Convulsión tónico-clónica de 10 minutos.\n- Saturación de 90 %.\n- Acceso venoso disponible.\n\nEsto corresponde a:\nEstado epiléptico.\n\nRecordemos el algoritmo:\n• 0-5 minutos: estabilizar, glucosa, oxígeno.\n• 5-20 minutos: benzodiacepina.\n• 20-40 minutos: levetiracetam, fosfenitoína o valproato.\n• Más de 40 minutos: anestesia en UCI.\n• Sin acceso IV: midazolam IM.\n\nPor lo tanto:\nSe da benzodiacepina IV y luego un segundo fármaco si no cede.\n\n¿Por qué la opción D es la respuesta correcta?\nEs la primera línea.\n\n¿Por qué fallan las otras opciones?\n- Opción A (fenitoína): es segunda línea.\n- Opción B (levetiracetam): es segunda línea.\n- Opción C (valproato): es segunda línea.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que dar un anticonvulsivante de base.\"\nPero el examen exige priorizar:\nDetener la crisis.\nEl dato decisivo es:\n10 minutos convulsionando.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. ABC y glucosa.\n2. Benzodiacepina.\n3. Segundo fármaco.\n4. UCI.\n5. Buscar causa.\n\nPerlas de examen\n✅ Más de 5 minutos.\n✅ Benzodiacepina primero.\n✅ Midazolam IM sin vía.\n✅ Segunda línea a los 20 minutos.\n✅ Glucosa.\n\nReferencias\n• American Epilepsy Society: Guideline on the Treatment of Convulsive Status Epilepticus (2016).\n• Kapur J, et al. Randomized Trial of Three Anticonvulsant Medications for Status Epilepticus (ESETT). N Engl J Med (2019).\n• Adams y Victor. Principios de neurología.",
    correctOptionId: "D",
    explanation: "La paciente está cursando con un Estatus Epiléptico Convulsivo (definido clínicamente como crisis continua > 5 minutos, o dos o más crisis sin recuperación de la conciencia entre ellas). El algoritmo de la Sociedad Americana de Epilepsia divide el manejo en fases. La Fase de Intervención Inicial (0 a 10 minutos) está monopolizada por una única familia de medicamentos: Las Benzodiacepinas. Al unirse al receptor GABA-A y potenciar la inhibición neuronal, son los fármacos más rápidos y potentes para cortar el circuito eléctrico convulsivo agudo. El Lorazepam IV es la opción número uno en el mundo por su vida media cerebral prolongada. Si no hay Lorazepam (muy común en Colombia), el Diazepam IV o el Midazolam IM/IV son la alternativa directa.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nEn neurología de urgencias, si el cerebro echa chispas, le echas agua con GABA. Ese \"agua\" son las benzodiacepinas. Muchos estudiantes fallan aquí marcando Fenitoína (Opción A). La Fenitoína tarda hasta 20 o 30 minutos en infundirse de forma segura (porque si la pasas rápido causas arritmias mortales y necrosis del tejido venoso). Mientras esos 30 minutos pasan, el cerebro de la paciente se \"sancocha\" por la toxicidad excitatoria del estatus epiléptico. Primero le apagas el fuego con Diazepam/Lorazepam y, ya controlada, le dejas la Fenitoína (o Levetiracetam) para evitar que la crisis vuelva.",
    keyPoints: [
      "Cuando veas: Paciente convulsionando en urgencias de forma continua (>5 minutos) + Acceso venoso disponible.",
      "Debes pensar en: Primera línea universal para abortar la crisis: Benzodiacepinas (Lorazepam, Diazepam, Midazolam). Las drogas antiepilépticas formales vienen DESPUÉS.",
      "Tema: Urgencias Neurológicas / Estatus Epiléptico."
    ]
  },
  {
    id: "umng-conv-2026-07-26-10",
    university: "UMNG",
    examArea: "SALUD PÚBLICA / INMUNIZACIÓN COLOMBIA",
    topic: "SALUD PÚBLICA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Usted se encuentra realizando su año rural y recibe en consulta de niño sano a un lactante de 6 meses de edad cumplidos. Revisando su carné de vacunación, el niño tiene completo su esquema al nacer, a los 2 meses y a los 4 meses según el PAI (Programa Ampliado de Inmunizaciones) de Colombia. ¿Qué vacunas le corresponden aplicar obligatoriamente hoy en esta visita de los 6 meses?",
    options: [
      {
        id: "A",
        label: "A",
        text: "BCG, Hepatitis B y Polio.",
        distractorProfile: "newborn_schedule_confusion",
        incorrectFeedback: "La BCG es la vacuna del recién nacido. La Hepatitis B como dosis única independiente también se da al nacer (a los 6 meses se da, pero incluida dentro de la jeringa de la Pentavalente)."
      },
      {
        id: "B",
        label: "B",
        text: "Pentavalente, Polio y Neumococo.",
        distractorProfile: "logical_but_false_continuation",
        incorrectFeedback: "El distractor más frecuente. En algunos países el neumococo sí tiene 3 dosis primarias (2, 4, 6), pero el Ministerio de Salud de Colombia adoptó el esquema 2+1, por lo que el refuerzo de neumococo se aplica hasta los 12 meses, no a los 6."
      },
      {
        id: "C",
        label: "C",
        text: "Pentavalente, Polio, Influenza estacional y primera dosis de Sarampión-Rubeola-Paperas (SRP).",
        distractorProfile: "wrong_age_for_live_vaccine",
        incorrectFeedback: "La vacuna Triple Viral (SRP) contiene virus vivos atenuados y su aplicación está programada a los 12 meses (1 año) de edad (con refuerzo a los 18 meses). Aplicarla a los 6 meses resultaría en ineficacia por neutralización con los anticuerpos maternos circulantes."
      },
      {
        id: "D",
        label: "D",
        text: "Pentavalente, Polio e Influenza estacional."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de salud pública porque evalúa el esquema del Programa Ampliado de Inmunizaciones (PAI) de Colombia a los 6 meses.\n\nLa clave no es repetir todas las vacunas de los 2 y 4 meses.\nLa clave es:\nA los 6 meses se completa la serie primaria de pentavalente y polio, y se inicia la influenza.\n\n¿Qué está ocurriendo realmente?\nEl lactante presenta:\n- 6 meses cumplidos.\n- Esquema completo del recién nacido, de los 2 y de los 4 meses.\n\nEsto corresponde a:\nLa consulta de los 6 meses del esquema regular del PAI.\n\nRecordemos el esquema del PAI en el primer año:\n• Recién nacido: BCG y hepatitis B.\n• 2 meses: pentavalente, polio, rotavirus y neumococo.\n• 4 meses: pentavalente, polio, rotavirus y neumococo.\n• 6 meses: pentavalente, polio e influenza (primera dosis; segunda dosis al mes).\n• 12 meses: triple viral (SRP), neumococo (refuerzo), varicela y hepatitis A.\n\nPor lo tanto:\nHoy le corresponden la tercera dosis de pentavalente (difteria, tétanos, tos ferina, Haemophilus influenzae tipo b y hepatitis B), la tercera dosis de polio y la primera dosis de influenza estacional.\n\n¿Por qué la opción D es la respuesta correcta?\nPentavalente, polio e influenza estacional son exactamente las vacunas que el PAI de Colombia programa para los 6 meses.\n\n¿Por qué fallan las otras opciones?\n- Opción A (BCG, hepatitis B y polio): la BCG y la dosis aislada de hepatitis B son del recién nacido. A los 6 meses la hepatitis B va dentro de la pentavalente.\n- Opción B (pentavalente, polio y neumococo): Colombia usa el esquema de neumococo 2 + 1 (2, 4 y 12 meses); a los 6 meses no se aplica.\n- Opción C (incluye SRP): la triple viral se aplica a los 12 meses; antes, los anticuerpos maternos la neutralizan.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"A los 6 meses se repite todo lo de los 2 y 4 meses.\"\nPero el examen exige priorizar:\nEl esquema colombiano exacto.\nEl dato decisivo es:\nEl neumococo y el rotavirus no se aplican a los 6 meses en Colombia.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Revisar el carné y confirmar las dosis previas.\n2. Aplicar pentavalente (tercera dosis).\n3. Aplicar polio (tercera dosis).\n4. Aplicar influenza (primera dosis) y citar para la segunda al mes.\n5. Programar las vacunas de los 12 meses.\n\nPerlas de examen\n✅ La rotavirus tiene solo dos dosis (2 y 4 meses).\n✅ El neumococo en Colombia es 2 + 1: 2, 4 y 12 meses.\n✅ La influenza en menores de 2 años que se vacunan por primera vez requiere dos dosis.\n✅ Las vacunas de virus vivos (SRP, varicela, fiebre amarilla) no se aplican antes de los 12 meses en el esquema regular.\n✅ Las fuentes de verdad son el esquema vigente del PAI y los lineamientos del Ministerio de Salud.\n\nReferencias\n• Ministerio de Salud y Protección Social de Colombia: Esquema Nacional de Vacunación del PAI.\n• Lineamientos técnicos y operativos del Programa Ampliado de Inmunizaciones (PAI), Colombia.\n• Organización Panamericana de la Salud: Programa Regional de Inmunización.",
    correctOptionId: "D",
    explanation: "La pregunta exige memoria estricta del esquema PAI de Colombia. A los 6 meses de edad, a todo lactante se le debe administrar la TERCERA dosis de las vacunas que se iniciaron a los 2 meses (con excepción del Rotavirus y Neumococo que tienen esquemas diferentes).\nLas vacunas que tocan son:\n\nPolio (Tercera dosis, habitualmente oral - VOP, excepto si es población de riesgo).\n\nPentavalente (Tercera dosis que incluye DPT, Haemophilus influenzae tipo b y Hepatitis B).\n\nInfluenza Estacional (Primera dosis pediátrica).\nEl Neumococo (que se puso a los 2 y 4 meses) hace un salto y su refuerzo NO se pone a los 6 meses, sino al año de edad (12 meses).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nLas preguntas del PAI en Colombia son regaladas si tienes la tabla en la mente. El truco clásico de los comités de exámenes es querer hacerte poner el Neumococo y el Rotavirus a los 6 meses (Opción B) solo porque suenan \"lógicos\" luego de darlos a los 2 y a los 4. ¡Falso! En Colombia, el Neumococo es 2, 4 y 12 meses (esquema 2+1). El Rotavirus se acabó a los 4 meses. A los 6 meses se remata con el clásico \"Polio-Penta\" y se suma la Influenza. Memoriza las excepciones, porque de ahí salen las preguntas.",
    keyPoints: [
      "Cuando veas: Lactante sano de 6 meses de edad + Esquema de vacunación del PAI colombiano.",
      "Debes pensar en: Tercera dosis de Polio, Tercera dosis de Pentavalente + Primera de Influenza. (Nunca neumococo a los 6 meses, ni fiebre amarilla, ni Triple viral).",
      "Tema: Salud Pública / PAI Colombia."
    ]
  }
];
