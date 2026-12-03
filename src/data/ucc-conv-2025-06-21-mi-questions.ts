import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UCC — Edición 21 jun 2025 · Bloque MI (#01–#14).
 * Banco exclusivo del examen oficial quincenal; no reutilizar en entrenamiento libre.
 */
export const UCC_CONV_2025_06_21_MI_QUESTIONS: TrainingQuestion[] = [
  {
    id: "ucc-conv-2025-06-21-01",
    university: "UCC",
    examArea: "Medicina Interna / Cardiología / Urgencias",
    topic: "Cardiología",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "cardiologia", "iam", "ruptura_mitral", "choque"],
    statement:
      "Hombre de 71 años con antecedente de hipertensión arterial ingresa a urgencias por disnea progresiva de 6 horas de evolución y dolor torácico opresivo ocurrido hace 72 horas, que cedió espontáneamente y no fue valorado. Signos vitales: PA 80/50 mmHg, FC 128 lpm, FR 34 rpm, SpO2 85% al aire ambiente. Examen físico: diaforético, extremidades frías, ingurgitación yugular leve, crépitos pulmonares bilaterales hasta campos medios. Auscultación cardíaca: nuevo soplo holosistólico grado IV/VI en foco mitral con irradiación a axila. ECG: ritmo sinusal con ondas Q y elevación persistente del ST en V1–V4. Ecocardiografía en cabecera: ventrículo izquierdo con acinesia anterior extensa, fracción de eyección 40%, jet de insuficiencia mitral excéntrico dirigido a la pared posterior y movimiento anómalo del velo posterior. ¿Cuál es la conducta inmediata MÁS apropiada que modifica la mortalidad a corto plazo?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar nitroglicerina intravenosa en infusión continua para reducir la poscarga y disminuir el reflujo mitral.",
        distractorProfile: "nitroglicerina_choque",
        incorrectFeedback:
          "En hipotensión franca (PA 80/50) un vasodilatador sistémico empeora el choque y el gasto cardíaco.",
      },
      {
        id: "B",
        label: "B",
        text: "Administrar 1000 mL de solución salina al 0.9% en bolo rápido para optimizar el volumen sistólico.",
        distractorProfile: "volumen_edema_pulmonar",
        incorrectFeedback:
          "El volumen agresivo en edema pulmonar cardiogénico aumenta la congestión pulmonar y empeora la hipoxemia.",
      },
      {
        id: "C",
        label: "C",
        text: "Estabilización con oxígeno, soporte vasopresor, balón de contrapulsación intraaórtico y valoración quirúrgica cardiovascular urgente.",
      },
      {
        id: "D",
        label: "D",
        text: "Anticoagulación plena con heparina de bajo peso molecular y diferir intervención valvular hasta estabilización clínica en 48–72 horas.",
        distractorProfile: "diferir_cirugia_im_aguda",
        incorrectFeedback:
          "La insuficiencia mitral aguda por ruptura de músculo papilar en choque requiere corrección quirúrgica urgente; solo anticoagular no resuelve la falla mecánica.",
      },
    ],
    correctOptionId: "C",
    explanation:
      "IAM anterior complicado con insuficiencia mitral aguda por ruptura del músculo papilar y choque cardiogénico. La conducta que modifica mortalidad es soporte hemodinámico (vasopresores, vía aérea si precisa) más BCIA como puente y cirugía valvular de urgencia.\n\nLa mortalidad con tratamiento médico solo supera el 70-80%. Lo que cambia el pronóstico es estabilizar (oxígeno o ventilación, vasopresores/inotrópicos) y usar el balón de contrapulsación intraaórtico, que reduce la poscarga y el volumen regurgitante mientras aumenta la perfusión coronaria, como puente a la reparación o el reemplazo valvular urgente.",
    keyPoints: [
      "Nuevo soplo + edema pulmonar post-IAM → pensar complicación mecánica.",
      "IM aguda con choque: BCIA + cirugía urgente.",
      "Evitar vasodilatadores y volumen masivo en hipotensión con congestión pulmonar.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cardiología porque evalúa las complicaciones mecánicas del infarto.\n\nLa clave no son los líquidos.\nLa clave es:\nInfarto no tratado hace 3 días + choque + edema pulmonar + soplo holosistólico nuevo = complicación mecánica (insuficiencia mitral aguda o ruptura septal): estabilizar con vasopresor, balón de contrapulsación y cirugía urgente.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 71 años, hipertenso.\n- Dolor torácico hace 72 horas no valorado.\n- Disnea de 6 horas.\n- Hipotensión y extremidades frías.\n- Crépitos bilaterales.\n- Soplo holosistólico nuevo.\n\nEsto corresponde a:\nChoque cardiogénico por complicación mecánica del infarto.\n\nRecordemos la enfermedad:\n• Aparece en los días 2-7.\n• Ruptura de músculo papilar: insuficiencia mitral aguda.\n• Ruptura del tabique: comunicación interventricular.\n• Ecocardiograma confirma.\n• Balón de contrapulsación como puente.\n• Cirugía urgente.\n\nPor lo tanto:\nSe estabiliza y se lleva a cirugía.\n\n¿Por qué la opción C es la respuesta correcta?\nEs el manejo del choque por complicación mecánica.\n\n¿Por qué fallan las otras opciones?\n- Opción A (nitroglicerina): hipotensión.\n- Opción B (líquidos): empeora el edema.\n- Opción D (esperar 48-72 horas): mortal.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Insuficiencia mitral = reducir poscarga.\"\nPero el examen exige priorizar:\nEl choque.\nEl dato decisivo es:\nSoplo nuevo con hipotensión.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Oxígeno.\n2. Vasopresor e inotrópico.\n3. Ecocardiograma.\n4. Balón.\n5. Cirugía.\n\nPerlas de examen\n✅ Días 2-7.\n✅ Soplo nuevo.\n✅ Papilar.\n✅ Balón.\n✅ Cirugía.\n\nReferencias\n• ESC Guidelines for the management of acute coronary syndromes (2023).\n• AHA Scientific Statement: Mechanical Complications of Acute Myocardial Infarction (2021).\n• Braunwald. Tratado de cardiología.",
  },
  {
    id: "ucc-conv-2025-06-21-02",
    university: "UCC",
    examArea: "Medicina Interna / Cardiología / Insuficiencia cardíaca",
    topic: "Cardiología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "cardiologia", "ic_aguda", "edema_pulmonar"],
    statement:
      "Mujer de 63 años con antecedente de cardiopatía isquémica crónica y fracción de eyección del 30% consulta por disnea paroxística nocturna y ortopnea de 3 días. Refiere tos con esputo rosado y no tolera el decúbito. Signos vitales: PA 168/95 mmHg, FC 112 lpm, FR 28 rpm, SpO2 90% al aire ambiente. Examen físico: crepitantes bilaterales hasta ápices, ingurgitación yugular a 45°, edema en miembros inferiores ++/+++. Rx de tórax: redistribución vascular y congestión hiliar bilateral. BNP 1850 pg/mL. Creatinina 1.4 mg/dL (basal 1.1). ¿Cuál es el manejo inicial MÁS apropiado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar betabloqueador oral de acción prolongada en dosis plenas para controlar la taquicardia y reducir el consumo miocárdico de oxígeno.",
        distractorProfile: "bbloq_ic_aguda_descompensada",
        incorrectFeedback:
          "En IC aguda descompensada con congestión pulmonar, iniciar betabloqueador puede empeorar la falla ventilatoria y el gasto cardíaco.",
      },
      {
        id: "B",
        label: "B",
        text: "Expansión con solución salina al 0.9% 500 mL para mejorar el gasto cardíaco por el efecto Frank-Starling.",
        distractorProfile: "volumen_ic_congestiva",
        incorrectFeedback:
          "En edema pulmonar cardiogénico la sobrecarga de volumen agrava la congestión alveolar.",
      },
      {
        id: "C",
        label: "C",
        text: "Intubación orotraqueal de inmediato y ventilación mecánica invasiva sin intentar medidas de descongestión previas.",
        distractorProfile: "intubacion_sin_descongestion",
        incorrectFeedback:
          "La intubación está indicada si hipoxemia refractaria o agotamiento ventilatorio; primero se descongestiona con diuréticos y vasodilatadores si la presión arterial lo permite.",
      },
      {
        id: "D",
        label: "D",
        text: "Oxígeno suplementario, diurético de asa intravenoso y vasodilatador intravenoso (nitroglicerina) con monitorización hemodinámica según respuesta.",
      },
    ],
    correctOptionId: "D",
    explanation:
      "IC aguda descompensada hipertensiva con edema pulmonar: manejo inicial con oxígeno, furosemida IV y nitroglicerina IV (si PA lo permite) para descongestión rápida. Betabloqueadores se reinician cuando esté euvolémica y estable.\n\nEl oxígeno corrige la hipoxemia (puede añadirse ventilación no invasiva si hay trabajo respiratorio), la furosemida IV elimina volumen y tiene un efecto venodilatador temprano, y la nitroglicerina IV baja precarga y poscarga, lo que alivia el edema en minutos cuando la PA sistólica es mayor de 110 mmHg. Se monitoriza diuresis, PA y función renal.",
    keyPoints: [
      "IC aguda descompensada: descongestionar primero (diurético ± vasodilatador).",
      "Betabloqueador contraindicado al inicio de la descompensación aguda.",
      "Intubación solo si falla la terapia médica o agotamiento ventilatorio.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cardiología porque evalúa el edema pulmonar con presión alta.\n\nLa clave no es el betabloqueador.\nLa clave es:\nFalla cardíaca aguda con congestión y presión alta = oxígeno, furosemida IV y nitroglicerina IV.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- FEVI de 30 %.\n- Ortopnea y disnea nocturna.\n- Esputo rosado.\n- Presión de 168/95.\n- Crépitos hasta ápices.\n- Ingurgitación y edema.\n\nEsto corresponde a:\nFalla cardíaca aguda \"caliente y húmeda\" con presión alta.\n\nRecordemos el manejo:\n• Oxígeno o ventilación no invasiva.\n• Diurético IV.\n• Vasodilatador si PAS mayor de 110.\n• No iniciar betabloqueador en la descompensación aguda.\n• Intubar si fracasa.\n\nPor lo tanto:\nSe dan diurético y nitroglicerina.\n\n¿Por qué la opción D es la respuesta correcta?\nEs el manejo inicial.\n\n¿Por qué fallan las otras opciones?\n- Opción A (betabloqueador en dosis plenas): empeora.\n- Opción B (líquidos): empeoran.\n- Opción C (intubar sin intentar): no es la primera.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Taquicardia = betabloqueador.\"\nPero el examen exige priorizar:\nLa congestión.\nEl dato decisivo es:\nPresión alta con edema.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sentar.\n2. Oxígeno.\n3. Furosemida.\n4. Nitroglicerina.\n5. Vigilar.\n\nPerlas de examen\n✅ Caliente y húmeda.\n✅ Nitroglicerina.\n✅ Furosemida.\n✅ Sin betabloqueador agudo.\n✅ CPAP.\n\nReferencias\n• ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure (2021).\n• AHA/ACC/HFSA Guideline for the Management of Heart Failure (2022).\n• Braunwald. Tratado de cardiología.",
  },
  {
    id: "ucc-conv-2025-06-21-03",
    university: "UCC",
    examArea: "Medicina Interna / Coagulación / Neumología",
    topic: "Medicina Interna",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "tep", "submasivo", "anticoagulacion"],
    statement:
      "Mujer de 59 años, en quinto día de posoperatorio de histerectomía abdominal por mioma uterino, consulta por disnea de inicio súbito y dolor torácico pleurítico derecho. Signos vitales: PA 118/76 mmHg, FC 118 lpm, FR 26 rpm, SpO2 91% al aire ambiente. Examen físico: taquipnea leve, sin crepitantes, pantorrilla izquierda con aumento de volumen y dolor a la palpación. D-dímero 4200 ng/mL. Troponina I 0.08 ng/mL (elevada). Ecocardiograma: ventrículo derecho dilatado, movimiento anómalo del septum interventricular, TAPSE 14 mm. Angio-TAC de tórax: defectos de repleción en arterias segmentarias bilaterales sin infarto pulmonar. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Alta con observación ambulatoria y control con D-dímero seriado en 48 horas dado que mantiene estabilidad hemodinámica.",
        distractorProfile: "alta_tep_intermedio",
        incorrectFeedback:
          "TEP con disfunción del ventrículo derecho y troponina elevada es riesgo intermedio-alto; requiere hospitalización y anticoagulación inmediata, no observación ambulatoria.",
      },
      {
        id: "B",
        label: "B",
        text: "Trombolisis sistémica con alteplasa de inmediato por el riesgo de embolismo recurrente fatal.",
        distractorProfile: "trombolisis_tep_estable",
        incorrectFeedback:
          "La trombolisis está indicada en TEP de alto riesgo (inestabilidad hemodinámica). En TEP submasivo estable no es rutinaria.",
      },
      {
        id: "C",
        label: "C",
        text: "Anticoagulación plena inmediata (heparina no fraccionada o heparina de bajo peso molecular) y monitorización en unidad de cuidado intermedio o intensivo.",
      },
      {
        id: "D",
        label: "D",
        text: "Colocación de filtro de vena cava inferior como terapia principal y aplazamiento de la anticoagulación por riesgo de sangrado posquirúrgico.",
        distractorProfile: "filtro_vci_sin_anticoagulacion",
        incorrectFeedback:
          "El filtro de vena cava no sustituye la anticoagulación en TEP agudo confirmado; se reserva para contraindicación absoluta al anticoagulante.",
      },
    ],
    correctOptionId: "C",
    explanation:
      "TEP agudo submasivo (estable hemodinámicamente con disfunción de VD y troponina elevada): anticoagulación plena urgente y vigilancia en UCI/UCI intermedia. Trombolisis reservada para choque o inestabilidad hemodinámica.\n\nSegún la ESC, el TEP de riesgo intermedio-alto se trata con anticoagulación parenteral inmediata (heparina no fraccionada o HBPM) y monitorización estrecha, porque puede descompensarse en las primeras 48-72 horas. Si aparece hipotensión o choque se hace trombólisis de rescate.",
    keyPoints: [
      "TEP + VD dilatado + troponina = riesgo intermedio-alto.",
      "Anticoagulación inmediata; no trombolisis si está estable.",
      "Filtro de vena cava no reemplaza anticoagulación.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa el TEP de riesgo intermedio.\n\nLa clave no es la trombólisis.\nLa clave es:\nTEP con presión normal pero ventrículo derecho dilatado y troponina alta = riesgo intermedio-alto: anticoagulación plena y vigilancia estrecha; trombólisis solo si se descompensa.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Posoperatorio de histerectomía.\n- Disnea súbita y dolor pleurítico.\n- Pantorrilla inflamada.\n- Presión normal.\n- Troponina alta.\n- Ventrículo derecho dilatado.\n\nEsto corresponde a:\nTEP de riesgo intermedio-alto.\n\nRecordemos la clasificación:\n• Alto: hipotensión: trombólisis.\n• Intermedio-alto: VD + troponina: anticoagular y vigilar.\n• Intermedio-bajo: uno de los dos.\n• Bajo: posible manejo ambulatorio.\n• Filtro: solo si no se puede anticoagular.\n\nPor lo tanto:\nSe anticoagula y se vigila.\n\n¿Por qué la opción C es la respuesta correcta?\nEs el manejo según riesgo.\n\n¿Por qué fallan las otras opciones?\n- Opción A (alta): peligroso.\n- Opción B (trombólisis ya): riesgo de sangrado sin beneficio claro.\n- Opción D (filtro primero): no corresponde.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Ventrículo dilatado = trombolizar.\"\nPero el examen exige priorizar:\nLa presión.\nEl dato decisivo es:\nPresión normal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Estratificar.\n2. Anticoagular.\n3. Vigilar.\n4. Trombólisis de rescate.\n5. Anticoagulación oral.\n\nPerlas de examen\n✅ Intermedio-alto.\n✅ Anticoagular.\n✅ Vigilar.\n✅ Rescate.\n✅ Posoperatorio.\n\nReferencias\n• ESC Guidelines for the diagnosis and management of acute pulmonary embolism (2019).\n• Meyer G, et al. PEITHO trial. N Engl J Med (2014).\n• Murray y Nadel. Tratado de medicina respiratoria.",
  },
  {
    id: "ucc-conv-2025-06-21-04",
    university: "UCC",
    examArea: "Medicina Interna / Neumología / Urgencias",
    topic: "Neumología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "epoc", "exacerbacion", "vni"],
    statement:
      "Hombre de 68 años con antecedente de EPOC GOLD D (FEV1 28% predicho) y oxígeno domiciliario consulta por aumento de disnea, cambio en el color y volumen de esputo, y somnolencia diurna progresiva de 2 días. Signos vitales: PA 145/88 mmHg, FC 105 lpm, FR 32 rpm, SpO2 84% con O2 nasal a 2 L/min. Examen físico: uso de musculatura accesoria, disminución del murmullo vesicular con sibilancias difusas, flapping tremor leve. Gases arteriales (FiO2 ~0.28): pH 7.28, PaCO2 68 mmHg, PaO2 52 mmHg, HCO3 32 mEq/L. Rx de tórax sin consolidación nueva. ¿Cuál es la intervención MÁS apropiada en este momento?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Aumentar el flujo de oxígeno nasal a 6 L/min para corregir la hipoxemia sin otras medidas ventilatorias.",
        distractorProfile: "o2_alto_epoc_retenedor",
        incorrectFeedback:
          "En EPOC con hipercapnia aguda, el oxígeno en altas concentraciones puede empeorar la retención de CO2 y la acidosis respiratoria.",
      },
      {
        id: "B",
        label: "B",
        text: "Antibiótico empírico de amplio espectro como única medida terapéutica y reevaluación en 24 horas.",
        distractorProfile: "atb_sin_soporte_ventilatorio",
        incorrectFeedback:
          "Hay acidosis respiratoria aguda con signos de insuficiencia ventilatoria; requiere soporte ventilatorio no invasivo además de broncodilatadores y esteroides.",
      },
      {
        id: "C",
        label: "C",
        text: "Intubación orotraqueal inmediata e inicio de ventilación mecánica invasiva sin intentar ventilación no invasiva.",
        distractorProfile: "intubacion_sin_vni",
        incorrectFeedback:
          "La VNI es primera línea en exacerbación aguda de EPOC con acidosis respiratoria (pH 7.25–7.35) sin contraindicación; intubar si falla VNI o paro cardiorrespiratorio.",
      },
      {
        id: "D",
        label: "D",
        text: "Ventilación no invasiva con presión positiva (BiPAP), broncodilatadores nebulizados y corticoide sistémico, ajustando FiO2 para SpO2 objetivo 88–92%.",
      },
    ],
    correctOptionId: "D",
    explanation:
      "Exacerbación aguda de EPOC con acidosis respiratoria (pH 7.28, PaCO2 68) sin contraindicación: VNI (BiPAP) es tratamiento de primera línea junto con broncodilatadores, corticoides y oxígeno titulado (SpO2 88–92%).\n\nLa VNI con BiPAP reduce el trabajo respiratorio, lava el CO2 y disminuye la mortalidad y la necesidad de intubación en las exacerbaciones con pH entre 7.25 y 7.35. Se acompaña de broncodilatadores de acción corta, corticoide sistémico por 5 días, antibiótico si el esputo es purulento y oxígeno titulado.",
    keyPoints: [
      "EPOC + pH <7.35 + PaCO2 elevada → indicación de VNI.",
      "Oxígeno titulado; evitar hiperoxigenación en retenedores.",
      "Intubación si falla VNI o deterioro clínico.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neumología porque evalúa la exacerbación de EPOC con acidosis respiratoria.\n\nLa clave no es subir el oxígeno.\nLa clave es:\nExacerbación de EPOC con pH menor de 7,35 y PaCO2 alta = ventilación no invasiva, broncodilatadores y corticoide, con meta de saturación 88-92 %.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- EPOC grave con oxígeno en casa.\n- Más disnea y esputo.\n- Somnolencia.\n- Flapping.\n- pH de 7,28.\n- PaCO2 de 68.\n\nEsto corresponde a:\nExacerbación con acidosis respiratoria.\n\nRecordemos el manejo:\n• Broncodilatadores.\n• Corticoide 5 días.\n• Antibiótico si esputo purulento.\n• VNI: pH 7,25-7,35.\n• Intubar si fracasa o hay contraindicación.\n• Oxígeno controlado.\n\nPor lo tanto:\nSe inicia BiPAP.\n\n¿Por qué la opción D es la respuesta correcta?\nEs el manejo indicado.\n\n¿Por qué fallan las otras opciones?\n- Opción A (más oxígeno): más hipercapnia.\n- Opción B (solo antibiótico): insuficiente.\n- Opción C (intubar sin VNI): no es la primera.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hipoxemia = más oxígeno.\"\nPero el examen exige priorizar:\nLa hipercapnia.\nEl dato decisivo es:\npH de 7,28.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Gases.\n2. Broncodilatadores.\n3. Corticoide.\n4. VNI.\n5. Reevaluar en 1-2 horas.\n\nPerlas de examen\n✅ VNI.\n✅ 88-92 %.\n✅ pH menor de 7,35.\n✅ Corticoide.\n✅ Flapping.\n\nReferencias\n• GOLD Report (2024).\n• ERS/ATS Guidelines: Noninvasive ventilation for acute respiratory failure (2017).\n• Murray y Nadel. Tratado de medicina respiratoria.",
  },
  {
    id: "ucc-conv-2025-06-21-05",
    university: "UCC",
    examArea: "Medicina Interna / Neumología / Infectología",
    topic: "Neumología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "nac", "neumonia", "sepsis"],
    statement:
      "Hombre de 58 años con diabetes mellitus tipo 2 mal controlada consulta por fiebre, escalofríos, tos productiva con esputo purulento y dolor torácico derecho de 4 días. Signos vitales: PA 92/58 mmHg, FC 124 lpm, FR 30 rpm, SpO2 89% al aire ambiente, temperatura 39.2 °C. Examen físico: paciente confuso, estertores y matidez en base pulmonar derecha. Laboratorios: leucocitos 18 500/mm³, lactato 3.8 mmol/L, creatinina 2.1 mg/dL. Rx de tórax: consolidación lobar en lóbulo inferior derecho con broncograma aéreo. CURB-65: 4 puntos. ¿Cuál es el manejo inicial MÁS apropiado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Reanimación con cristaloides, oxígeno suplementario, hemocultivos, antibiótico empírico intravenoso de amplio espectro y valoración de cuidado crítico.",
      },
      {
        id: "B",
        label: "B",
        text: "Manejo ambulatorio con amoxicilina-ácido clavulánico oral y control en 72 horas dado que es joven y sin comorbilidades graves.",
        distractorProfile: "ambulatorio_nac_grave",
        incorrectFeedback:
          "CURB-65 de 4 puntos, hipotensión, lactato elevado y alteración del sensorio indican neumonía grave que requiere hospitalización y manejo en UCI.",
      },
      {
        id: "C",
        label: "C",
        text: "Azitromicina oral en monoterapia y observación en sala de urgencias por 6 horas antes de decidir ingreso.",
        distractorProfile: "macrolido_monoterapia_grave",
        incorrectFeedback:
          "La neumonía grave con shock séptico requiere antibiótico IV de amplio espectro de inmediato (beta-lactámico + macrólido o fluoroquinolona según guía).",
      },
      {
        id: "D",
        label: "D",
        text: "Solicitar TAC de tórax con contraste antes de iniciar antibióticos para confirmar diagnóstico etiológico.",
        distractorProfile: "retrasar_atb_por_imagen",
        incorrectFeedback:
          "En sepsis por neumonía no se debe retrasar antibióticos para estudios de imagen; la Rx ya confirma consolidación lobar.",
      },
    ],
    correctOptionId: "A",
    explanation:
      "Neumonía adquirida en comunidad grave con criterios de sepsis: reanimación con fluidos, oxígeno, cultivos previos y antibiótico IV empírico inmediato (ej. ceftriaxona + azitromicina o monoterapia con respiratoria fluoroquinolona según contexto local) e ingreso a UCI.\n\nEl manejo sigue el paquete de la primera hora de la Surviving Sepsis Campaign: cristaloides (30 mL/kg si hay hipotensión o lactato ≥ 4), oxígeno, hemocultivos antes del antibiótico (sin retrasarlo) y betalactámico IV (ceftriaxona o ampicilina-sulbactam) más macrólido, o quinolona respiratoria. El CURB-65 ≥ 3 y la sepsis orientan a cuidado crítico.",
    keyPoints: [
      "CURB-65 ≥3–4 o inestabilidad hemodinámica = neumonía grave.",
      "Antibiótico IV en la primera hora; no retrasar por cultivos/imagen.",
      "Reanimación séptica con cristaloides y evaluación de UCI.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neumología porque evalúa la neumonía con sepsis.\n\nLa clave no es el manejo ambulatorio.\nLa clave es:\nNeumonía con hipotensión, confusión, lactato alto y falla renal = sepsis grave: reanimación, hemocultivos, antibiótico IV y UCI.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 58 años, diabético.\n- Fiebre y tos purulenta.\n- Hipotensión.\n- Confusión.\n- Frecuencia respiratoria de 30.\n- Lactato de 3,8.\n- Creatinina de 2,1.\n- Consolidación lobar.\n\nEsto corresponde a:\nNeumonía grave con sepsis.\n\nRecordemos la gravedad:\n• CURB-65: confusión, urea, FR de 30 o más, presión baja, 65 años o más.\n• 3 o más: UCI o manejo grave.\n• Antibiótico en la primera hora.\n• Betalactámico + macrólido.\n\nPor lo tanto:\nSe reanima y se dan antibióticos IV.\n\n¿Por qué la opción A es la respuesta correcta?\nEs el manejo de la sepsis.\n\n¿Por qué fallan las otras opciones?\n- Opción B (ambulatorio): peligroso.\n- Opción C (azitromicina oral): insuficiente.\n- Opción D (TAC antes): retrasa.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que confirmar.\"\nPero el examen exige priorizar:\nLa sepsis.\nEl dato decisivo es:\nHipotensión con confusión.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Cultivos.\n2. Antibiótico.\n3. Líquidos.\n4. Oxígeno.\n5. UCI.\n\nPerlas de examen\n✅ CURB-65.\n✅ Primera hora.\n✅ Betalactámico + macrólido.\n✅ Lactato.\n✅ UCI.\n\nReferencias\n• ATS/IDSA Guideline: Diagnosis and Treatment of Adults with Community-acquired Pneumonia (2019).\n• Surviving Sepsis Campaign Guidelines (2021).\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
  },
  {
    id: "ucc-conv-2025-06-21-06",
    university: "UCC",
    examArea: "Medicina Interna / Infectología / Urgencias",
    topic: "Urgencias",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "sepsis", "shock_septico", "surviving_sepsis"],
    statement:
      "Mujer de 47 años consulta por fiebre alta, dolor en fosa ilíaca derecha y vómitos de 18 horas. Signos vitales: PA 88/52 mmHg, FC 132 lpm, FR 28 rpm, temperatura 39.8 °C, SpO2 94% al aire ambiente. Examen físico: abdomen con defensa en cuadrante inferior derecho, signo de Blumberg positivo. Lactato 4.2 mmol/L; leucocitos 22 000/mm³. Se confirma sospecha de sepsis de origen abdominal. ¿Cuál es el siguiente paso MÁS apropiado según el bundle de la primera hora?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Tomografía abdominal con contraste antes de cualquier intervención para confirmar apendicitis y planear cirugía electiva.",
        distractorProfile: "tac_antes_bundle",
        incorrectFeedback:
          "En shock séptico no se debe retrasar reanimación ni antibióticos para estudios de imagen; la TAC puede hacerse cuando estabilice si es necesaria.",
      },
      {
        id: "B",
        label: "B",
        text: "Observación con analgesia y antieméticos, diferir antibióticos hasta resultado de laboratorio de orina y hemocultivo en 24 horas.",
        distractorProfile: "diferir_atb_sepsis",
        incorrectFeedback:
          "En sepsis con hipotensión y lactato elevado, el antibiótico empírico debe administrarse en la primera hora; diferir aumenta mortalidad.",
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar vasopresores con noradrenalina como primera medida antes de administrar cualquier volumen intravenoso.",
        distractorProfile: "vasopresor_sin_volumen",
        incorrectFeedback:
          "Surviving Sepsis recomienda reanimación con cristaloides primero; vasopresores si hipotensión persiste tras volumen adecuado.",
      },
      {
        id: "D",
        label: "D",
        text: "Administrar antibiótico de amplio espectro, tomar hemocultivos, iniciar cristaloides 30 mL/kg en las primeras 3 horas y valorar vasopresores si persiste hipotensión.",
      },
    ],
    correctOptionId: "D",
    explanation:
      "La paciente tiene una **sepsis de origen abdominal con choque**: foco probable en fosa ilíaca derecha (apendicitis complicada), hipotensión (88/52), taquicardia, taquipnea y **lactato de 4,2 mmol/L**. Un lactato de 4 o más ya define hipoperfusión grave.\n\nEl **paquete de la primera hora** (Surviving Sepsis Campaign) incluye, todo en paralelo:\n1. Medir **lactato** (y repetirlo si está elevado).\n2. Tomar **hemocultivos** antes del antibiótico, sin retrasarlo.\n3. Iniciar **antibiótico de amplio espectro** en la primera hora: cada hora de retraso en el choque séptico aumenta la mortalidad.\n4. Administrar **30 mL/kg de cristaloide** si hay hipotensión o lactato ≥ 4.\n5. Iniciar **vasopresor (noradrenalina)** si la presión arterial media sigue por debajo de 65 mmHg pese a los líquidos.\n\nDespués de estabilizar se hace el **control del foco**: tomografía si hace falta y cirugía de la apendicitis complicada.\n\n**TRAMPA DEL EXAMEN:** Pedir primero la tomografía para \"confirmar\" el foco. En el choque séptico, la reanimación y el antibiótico van antes que la imagen.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en el choque séptico el reloj manda: cultivos, antibiótico, líquidos y, si no sube la presión, noradrenalina, todo en la primera hora. La tomografía y el cirujano vienen después, cuando la paciente esté estable.",
    keyPoints: [
      "Sepsis: antibiótico en la primera hora.",
      "Cristaloides 30 mL/kg antes de escalar vasopresores.",
      "No retrasar manejo por estudios de imagen en shock.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de urgencias porque evalúa el paquete de la primera hora en sepsis.\n\nLa clave no es la tomografía primero.\nLa clave es:\nSepsis abdominal con hipotensión = hemocultivos, antibiótico de amplio espectro, 30 mL/kg de cristaloides y vasopresor si persiste la hipotensión; luego control del foco.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 47 años.\n- Fiebre y dolor en fosa ilíaca derecha.\n- Hipotensión.\n- Blumberg positivo.\n- Lactato de 4,2.\n\nEsto corresponde a:\nSepsis de origen abdominal con hipoperfusión.\n\nRecordemos el paquete de 1 hora:\n• Lactato.\n• Hemocultivos.\n• Antibiótico.\n• 30 mL/kg si hipotensión o lactato de 4 o más.\n• Vasopresor si PAM menor de 65.\n\nPor lo tanto:\nSe aplica el paquete.\n\n¿Por qué la opción D es la respuesta correcta?\nIncluye todos los elementos.\n\n¿Por qué fallan las otras opciones?\n- Opción A (tomografía primero): retrasa.\n- Opción B (observar): mortal.\n- Opción C (vasopresor sin volumen): no es lo primero.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que confirmar la apendicitis.\"\nPero el examen exige priorizar:\nLa sepsis.\nEl dato decisivo es:\nLactato de 4,2.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Lactato.\n2. Cultivos.\n3. Antibiótico.\n4. Líquidos.\n5. Foco.\n\nPerlas de examen\n✅ Paquete de 1 hora.\n✅ 30 mL/kg.\n✅ PAM 65.\n✅ Lactato.\n✅ Control del foco.\n\nReferencias\n• Surviving Sepsis Campaign: Hour-1 Bundle (2018).\n• Surviving Sepsis Campaign Guidelines (2021).\n• Tintinalli. Medicina de urgencias.",
  },
  {
    id: "ucc-conv-2025-06-21-07",
    university: "UCC",
    examArea: "Medicina Interna / Nefrología",
    topic: "Nefrología",
    difficulty: "easy",
    tags: ["ucc", "convocatoria", "2025_06_21", "ira", "prerrenal", "deshidratacion"],
    statement:
      "Hombre de 78 años con antecedente de insuficiencia cardíaca e hipertensión arterial, en tratamiento con furosemida 40 mg/día y lisinopril 20 mg/día, es traído por familia por somnolencia, oliguria de 2 días y vómitos. Signos vitales: PA 98/60 mmHg, FC 102 lpm, FR 18 rpm. Examen físico: mucosas secas, turgor disminuido, ingurgitación yugular ausente, extremidades frías sin edema. Laboratorios: creatinina 2.8 mg/dL (basal 1.0), urea 98 mg/dL, sodio 148 mEq/L, potasio 4.8 mEq/L. Orina: densidad 1.030, sedimento inocuo; fracción excreción de sodio (FENa) 0.4%. ¿Cuál es la conducta inicial MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Suspender furosemida y lisinopril, e iniciar expansión cautelosa con solución salina al 0.9% con reevaluación de función renal en 24–48 horas.",
      },
      {
        id: "B",
        label: "B",
        text: "Iniciar hemodiálisis de urgencia por criterios de uremia sintomática y hiperpotasemia inminente.",
        distractorProfile: "dialisis_ira_prerrenal",
        incorrectFeedback:
          "No hay criterios de diálisis de urgencia; la FENa <1% y el contexto clínico sugieren IRA prerrenal reversible con reposición de volumen.",
      },
      {
        id: "C",
        label: "C",
        text: "Aumentar la dosis de furosemida para forzar diuresis y corregir la oliguria.",
        distractorProfile: "diuretico_ira_prerrenal",
        incorrectFeedback:
          "En IRA prerrenal por depleción de volumen, los diuréticos empeoran la perfusión renal y la función renal.",
      },
      {
        id: "D",
        label: "D",
        text: "Biopsia renal de urgencia para determinar etiología antes de cualquier manejo médico.",
        distractorProfile: "biopsia_ira_prerrenal",
        incorrectFeedback:
          "La biopsia no está indicada en sospecha clara de IRA prerrenal; el manejo es corrección de la causa (volumen, suspender nefrotóxicos).",
      },
    ],
    correctOptionId: "A",
    explanation:
      "El paciente tiene una **lesión renal aguda prerrenal** por depleción de volumen. Los datos que lo confirman: vómitos y oliguria, mucosas secas, sin ingurgitación yugular ni edemas, urea desproporcionadamente alta respecto a la creatinina, orina concentrada (densidad 1.030), sedimento inocuo y **fracción excretada de sodio menor de 1%** (0,4%): el riñón está sano y retiene sodio con avidez porque le llega poca sangre.\n\nLa conducta es **retirar lo que empeora la perfusión renal** (furosemida, lisinopril y cualquier AINE) y **reponer volumen** con solución salina al 0,9%, de forma cautelosa por la edad y el antecedente de insuficiencia cardíaca, vigilando diuresis, signos de sobrecarga y creatinina. La lesión prerrenal suele revertir en 24-72 horas.\n\n**TRAMPA DEL EXAMEN:** Ver oliguria y \"subir el diurético\", o asustarse con la creatinina de 2,8 e indicar diálisis. Con potasio de 4,8, sin acidosis grave ni sobrecarga, no hay criterios de diálisis urgente: el problema es falta de volumen.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., antes de pensar en el riñón, piense en lo que le llega al riñón. Paciente seco, con diurético e IECA, FENa menor de 1%: suspenda los fármacos, hidrate con prudencia y repita la creatinina. La mayoría de estos riñones se recuperan solos.",
    keyPoints: [
      "FENa <1% + contexto de depleción → IRA prerrenal.",
      "Suspender diuréticos e IECA/ARA II.",
      "Cristaloides antes que diálisis o biopsia.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de nefrología porque evalúa la lesión renal por diuréticos e IECA.\n\nLa clave no es más furosemida.\nLa clave es:\nAnciano con furosemida + IECA, vómito, deshidratación y creatinina en ascenso = lesión renal prerrenal: suspender ambos y reponer volumen con cuidado.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 78 años con falla cardíaca.\n- Furosemida y lisinopril.\n- Vómito.\n- Mucosas secas.\n- Sin ingurgitación ni edema.\n- Creatinina de 1,0 a 2,8.\n- Sodio de 148.\n\nEsto corresponde a:\nLesión renal aguda prerrenal.\n\nRecordemos la enfermedad:\n• Hipovolemia + IECA: pierde la autorregulación.\n• Suspender nefrotóxicos.\n• Volumen con cautela en falla cardíaca.\n• Diálisis: solo con criterios.\n\nPor lo tanto:\nSe suspenden y se hidrata con cuidado.\n\n¿Por qué la opción A es la respuesta correcta?\nTrata la causa.\n\n¿Por qué fallan las otras opciones?\n- Opción B (diálisis): sin criterios.\n- Opción C (más furosemida): empeora.\n- Opción D (biopsia): no corresponde.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Falla cardíaca = nunca líquidos.\"\nPero el examen exige priorizar:\nLa hipovolemia.\nEl dato decisivo es:\nSin ingurgitación ni edema.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Suspender.\n2. Volumen cauteloso.\n3. Electrolitos.\n4. Reevaluar.\n5. Reiniciar cuando mejore.\n\nPerlas de examen\n✅ Suspender IECA.\n✅ Suspender diurético.\n✅ Volumen.\n✅ Prerrenal.\n✅ Reevaluar.\n\nReferencias\n• KDIGO Clinical Practice Guideline for Acute Kidney Injury (2012).\n• Brenner y Rector. El riñón.\n• Harrison. Principios de medicina interna.",
  },
  {
    id: "ucc-conv-2025-06-21-08",
    university: "UCC",
    examArea: "Medicina Interna / Nefrología / Endocrinología",
    topic: "Nefrología",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "hiponatremia", "siadh", "solucion_hipertónica"],
    statement:
      "Mujer de 72 años con antecedente de carcinoma pulmonar de células pequeñas es traída por convulsión tónico-clónica generalizada en vía pública. Al recuperar conciencia refiere cefalea intensa y náuseas. Signos vitales: PA 130/80 mmHg, FC 88 lpm. Neurológico: somnolienta pero obedece órdenes, sin déficit focal. Laboratorios: sodio sérico 118 mEq/L, osmolalidad plasmática 255 mOsm/kg, sodio urinario 65 mEq/L, osmolalidad urinaria 520 mOsm/kg. Glucosa y función renal normales. ¿Cuál es el manejo inicial MÁS apropiado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Infusión de solución salina al 3% intravenosa en bolos guiados por síntomas, con meta de corrección limitada (≤6 mEq/L en las primeras 24 horas).",
      },
      {
        id: "B",
        label: "B",
        text: "Restricción hídrica estricta como única medida y reevaluación en 48 horas.",
        distractorProfile: "restriccion_hiponatremia_severa_sintomatica",
        incorrectFeedback:
          "En hiponatremia severa sintomática (convulsión) la restricción hídrica sola es insuficiente y lenta; requiere corrección activa con solución hipertónica.",
      },
      {
        id: "C",
        label: "C",
        text: "Administrar solución salina al 0.9% en infusión rápida continua sin límite de velocidad para normalizar el sodio en menos de 6 horas.",
        distractorProfile: "correccion_rapida_mielinolisis",
        incorrectFeedback:
          "Corregir >8–10 mEq/L en 24 h aumenta el riesgo de mielinolisis pontina osmótica; en hiponatremia crónica la meta es ≤6–8 mEq/L en 24 h.",
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar tolvaptán oral de inmediato como primera línea en urgencias antes de cualquier solución hipertónica.",
        distractorProfile: "vaptan_urgencia_sintomatica",
        incorrectFeedback:
          "Los antagonistas de la vasopresina (vaptanes) no son primera línea en hiponatremia aguda sintomática; se usa solución hipertónica 3% en convulsión.",
      },
    ],
    correctOptionId: "A",
    explanation:
      "Hiponatremia severa sintomática (Na 118, convulsión), probable SIADH por cáncer pulmonar: bolos de solución salina al 3% para aliviar síntomas neurológicos, limitando corrección a ≤6 mEq/L en 24 h para evitar mielinolisis.\n\nLas guías europeas y americanas recomiendan bolos de 100-150 mL de salina al 3% en 10-20 minutos (hasta 2-3 veces) ante síntomas graves. Subir el sodio 4-6 mEq/L basta para revertir el edema cerebral. Después se limita la corrección (6 a 8 mEq/L en 24 horas en pacientes de alto riesgo) para evitar la desmielinización osmótica.",
    keyPoints: [
      "Hiponatremia sintomática (convulsión) → salina al 3%.",
      "Limitar corrección: ≤6 mEq/L en 24 h (crónica).",
      "Restricción hídrica insuficiente en emergencia sintomática.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de nefrología porque evalúa la hiponatremia sintomática grave.\n\nLa clave no es solo restringir agua.\nLa clave es:\nHiponatremia con convulsión = solución salina al 3 % en bolos, con meta de corrección de no más de 8-10 mEq/L en 24 horas (idealmente 6).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Carcinoma de pulmón de células pequeñas.\n- Convulsión.\n- Sodio de 118.\n- Osmolalidad baja.\n- Orina concentrada con sodio alto.\n\nEsto corresponde a:\nSIADH con hiponatremia grave sintomática.\n\nRecordemos el manejo:\n• Síntomas graves: salina al 3 %, 100-150 mL en bolos.\n• Subir 4-6 mEq/L alivia los síntomas.\n• Corregir rápido: mielinólisis.\n• Luego: restricción hídrica.\n\nPor lo tanto:\nSe da salina hipertónica con límite.\n\n¿Por qué la opción A es la respuesta correcta?\nTrata y limita la corrección.\n\n¿Por qué fallan las otras opciones?\n- Opción B (solo restricción): lenta.\n- Opción C (salina 0,9 % sin límite): empeora el SIADH y corrección excesiva.\n- Opción D (tolvaptán primero): no en urgencias.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que normalizar el sodio.\"\nPero el examen exige priorizar:\nEl límite de corrección.\nEl dato decisivo es:\nConvulsión.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Salina al 3 %.\n2. Sodio cada 2 horas.\n3. Límite.\n4. Restricción.\n5. Causa.\n\nPerlas de examen\n✅ Salina al 3 %.\n✅ Límite de corrección.\n✅ Mielinólisis.\n✅ SIADH.\n✅ Células pequeñas.\n\nReferencias\n• European Clinical Practice Guideline on Hyponatraemia (2014).\n• Verbalis JG, et al. Expert Panel Recommendations on Hyponatremia. Am J Med (2013).\n• Brenner y Rector. El riñón.",
  },
  {
    id: "ucc-conv-2025-06-21-09",
    university: "UCC",
    examArea: "Medicina Interna / Endocrinología / Urgencias",
    topic: "Endocrinología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "cad", "dm1", "hipokalemia"],
    statement:
      "Joven de 19 años con diabetes mellitus tipo 1 conocida consulta por poliuria, polidipsia, vómitos y dolor abdominal de 36 horas. Signos vitales: PA 100/65 mmHg, FC 118 lpm, FR 32 rpm (respiración de Kussmaul). Examen físico: deshidratación moderada, aliento cetósico. Paraclínicos: glucosa 520 mg/dL; pH 7.12, HCO3 8 mEq/L, PaCO2 22 mmHg; potasio 3.0 mEq/L; sodio 130 mEq/L; brecha aniónica 22. ¿Cuál es la conducta terapéutica INMEDIATA más apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar infusión de insulina regular intravenosa a 0.1 U/kg/h de inmediato para frenar la cetogénesis.",
        distractorProfile: "insulina_k_menor_3_3",
        incorrectFeedback:
          "Con potasio <3.3 mEq/L la insulina desplaza K+ al interior celular y puede provocar arritmias graves; debe posponerse hasta K+ ≥3.3 mEq/L.",
      },
      {
        id: "B",
        label: "B",
        text: "Administrar bicarbonato de sodio IV porque el pH es <7.2 y existe riesgo de colapso cardiovascular inminente.",
        distractorProfile: "bicarbonato_cad_rutinario",
        incorrectFeedback:
          "El bicarbonato no se recomienda rutinariamente en CAD salvo pH <6.9; no corrige la cetosis y puede empeorar hipokalemia e edema cerebral.",
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar reanimación con solución salina al 0.9% y reposición de potasio, posponiendo insulina IV hasta alcanzar potasio sérico ≥3.3 mEq/L.",
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar insulina subcutánea de acción rápida y hidratación oral por vía enteral dado que mantiene presión arterial estable.",
        distractorProfile: "insulina_sc_cad_severa",
        incorrectFeedback:
          "En CAD severa con vómitos la absorción subcutánea es impredecible; el estándar es insulina IV tras corrección del potasio.",
      },
    ],
    correctOptionId: "C",
    explanation:
      "CAD con K+ 3.0 mEq/L: prioridad reanimación con cristaloides y reposición de potasio; la insulina IV se inicia cuando K+ ≥3.3 mEq/L (ADA). El potasio sérico normal en CAD enmascara depleción total corporal.\n\nLa insulina mete el potasio dentro de las células. Si se inicia con K 3.0, el potasio cae aún más y aparecen arritmias y debilidad respiratoria. Por eso la ADA indica reanimación con salina 0.9% y reposición de KCl (20-30 mEq/h) hasta K ≥ 3.3, y solo entonces la infusión de insulina.",
    keyPoints: [
      "K+ <3.3 mEq/L → posponer insulina en CAD.",
      "Orden: volumen → potasio → insulina IV.",
      "No bicarbonato rutinario si pH >6.9.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de endocrinología porque evalúa la cetoacidosis con potasio bajo.\n\nLa clave no es la insulina inmediata.\nLa clave es:\nCetoacidosis con potasio de 3,0 = líquidos y potasio primero; insulina solo cuando el potasio llegue a 3,3 o más.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 19 años, DM1.\n- Vómito y dolor abdominal.\n- Kussmaul.\n- Glucosa de 520.\n- pH de 7,12.\n- Potasio de 3,0.\n\nEsto corresponde a:\nCetoacidosis diabética con hipopotasemia.\n\nRecordemos el manejo:\n• Líquidos: solución salina.\n• Potasio menor de 3,3: reponer antes de insulina.\n• Bicarbonato: solo pH menor de 6,9.\n• Dextrosa cuando la glucosa baja a 250.\n\nPor lo tanto:\nSe reponen líquidos y potasio.\n\n¿Por qué la opción C es la respuesta correcta?\nRespeta la regla del potasio.\n\n¿Por qué fallan las otras opciones?\n- Opción A (insulina ya): arritmia.\n- Opción B (bicarbonato): no indicado.\n- Opción D (subcutánea y oral): insuficiente.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que frenar la cetogénesis.\"\nPero el examen exige priorizar:\nEl potasio.\nEl dato decisivo es:\nPotasio de 3,0.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Líquidos.\n2. Potasio.\n3. Insulina.\n4. Dextrosa.\n5. Brecha.\n\nPerlas de examen\n✅ Potasio 3,3.\n✅ Líquidos primero.\n✅ Sin bicarbonato.\n✅ Brecha aniónica.\n✅ Dextrosa a 250.\n\nReferencias\n• ADA Consensus Report: Hyperglycemic Crises in Adult Patients With Diabetes (2024).\n• Kitabchi AE, et al. Diabetes Care (2009).\n• Harrison. Principios de medicina interna.",
  },
  {
    id: "ucc-conv-2025-06-21-10",
    university: "UCC",
    examArea: "Medicina Interna / Neurología / Urgencias",
    topic: "Neurología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "acv", "trombolisis", "ventana_terapeutica"],
    statement:
      "Hombre de 67 años es traído a urgencias 2 horas y 15 minutos después de inicio súbito de debilidad en hemicuerpo izquierdo y desviación de la comisura labial. Antecedentes: hipertensión arterial controlada, sin anticoagulación. Signos vitales: PA 172/96 mmHg, FC 88 lpm. NIHSS 14. TAC de cráneo simple sin hemorragia; ASPECTS 8. Glucosa 110 mg/dL; plaquetas 210 000/mm³; INR 1.0. No hay cirugía mayor reciente ni sangrado activo. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Administrar aspirina 325 mg de carga como única terapia aguda y programar resonancia magnética ambulatoria en 48 horas.",
        distractorProfile: "aspirina_sin_trombolisis_elegible",
        incorrectFeedback:
          "En ACV isquémico agudo dentro de ventana terapéutica sin contraindicaciones, la trombolisis IV modifica el desenlace funcional; la aspirina se da después o concomitante según protocolo, no sustituye alteplasa.",
      },
      {
        id: "B",
        label: "B",
        text: "Iniciar alteplasa intravenosa según protocolo de ACV isquémico agudo tras confirmar ausencia de hemorragia en neuroimagen.",
      },
      {
        id: "C",
        label: "C",
        text: "Reducir la presión arterial a <140/90 mmHg de inmediato con labetalol IV antes de cualquier otra intervención, aun sin iniciar trombolisis.",
        distractorProfile: "hipotension_pre_tpa",
        incorrectFeedback:
          "Antes de trombolisis se permite PA hasta 185/110 mmHg; reducir agresivamente sin indicación puede comprometer perfusión del penumbra isquémica.",
      },
      {
        id: "D",
        label: "D",
        text: "Observación clínica y repetir TAC en 24 horas porque el déficit neurológico podría corresponder a un accidente isquémico transitorio.",
        distractorProfile: "ait_vs_acv_agudo",
        incorrectFeedback:
          "NIHSS 14 a las 2 h post-inicio es ACV isquémico agudo, no AIT; dentro de ventana de 4.5 h con ASPECTS favorable es candidato a trombolisis.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "ACV isquémico agudo dentro de 4.5 h, NIHSS 14, ASPECTS 8, sin hemorragia ni contraindicaciones: indicación de trombolisis IV con alteplasa. Controlar PA si >185/110 antes/durante tPA.\n\nLa trombólisis IV con alteplasa (0.9 mg/kg, máximo 90 mg) dentro de las 4.5 horas mejora el pronóstico funcional. Se puede usar si la PA está por debajo de 185/110 (aquí 172/96), glucosa > 50, plaquetas > 100.000, INR ≤ 1.7 y sin hemorragia. Si hay oclusión de gran vaso se suma trombectomía mecánica.",
    keyPoints: [
      "Ventana trombolisis IV: ≤4.5 h desde inicio.",
      "TAC simple sin sangrado es suficiente para iniciar tPA.",
      "No retrasar por RM si cumple criterios.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurología porque evalúa la trombólisis en el ACV.\n\nLa clave no es la aspirina sola.\nLa clave es:\nACV isquémico de menos de 4,5 horas, sin hemorragia ni contraindicaciones = alteplasa IV; la presión debe estar por debajo de 185/110.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 67 años.\n- Hemiparesia izquierda.\n- 2 horas y 15 minutos.\n- NIHSS de 14.\n- Sin hemorragia.\n- Presión de 172/96.\n- Laboratorios normales.\n\nEsto corresponde a:\nACV isquémico candidato a trombólisis.\n\nRecordemos el manejo:\n• Ventana: 4,5 horas.\n• Presión menor de 185/110 antes.\n• Menor de 180/105 después.\n• No aspirina en 24 horas tras trombólisis.\n• Buscar gran vaso para trombectomía.\n\nPor lo tanto:\nSe da alteplasa.\n\n¿Por qué la opción B es la respuesta correcta?\nCumple criterios.\n\n¿Por qué fallan las otras opciones?\n- Opción A (aspirina): pierde la ventana.\n- Opción C (bajar a 140/90): no necesario.\n- Opción D (observar): pierde la ventana.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Presión alta = no trombolizar.\"\nPero el examen exige priorizar:\nEl límite de 185/110.\nEl dato decisivo es:\n172/96.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Hora.\n2. Tomografía.\n3. Glucosa.\n4. Presión.\n5. Alteplasa.\n\nPerlas de examen\n✅ 4,5 horas.\n✅ 185/110.\n✅ Sin aspirina 24 horas.\n✅ NIHSS.\n✅ Angio-TAC.\n\nReferencias\n• AHA/ASA Guidelines for the Early Management of Patients With Acute Ischemic Stroke (2019).\n• ESO Guidelines on intravenous thrombolysis (2021).\n• Adams y Victor. Principios de neurología.",
  },
  {
    id: "ucc-conv-2025-06-21-11",
    university: "UCC",
    examArea: "Medicina Interna / Gastroenterología / Hepatología",
    topic: "Gastroenterología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "hda", "varices", "cirrosis"],
    statement:
      "Hombre de 52 años con cirrosis por enfermedad hepática alcohólica consulta por hematemesis en gran cantidad y melena de 6 horas. Signos vitales: PA 90/55 mmHg, FC 118 lpm. Examen físico: ictericia leve, ascitis grado II, esplenomegalia, telangiectasias. Laboratorios: hemoglobina 7.2 g/dL, plaquetas 68 000/mm³, INR 1.9, bilirrubina total 3.8 mg/dL, creatinina 1.0 mg/dL. Se estabiliza con cristaloides y transfusión de concentrado eritrocitario. ¿Cuál es el manejo farmacológico y de soporte MÁS apropiado mientras se organiza endoscopia urgente?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Octreótido intravenoso, profilaxis antibiótica (ej. ceftriaxona) y transfusión restrictiva con meta de hemoglobina 7–8 g/dL; endoscopia en menos de 12 horas.",
      },
      {
        id: "B",
        label: "B",
        text: "Inhibidor de bomba de protones en dosis dobles como monoterapia principal sin vasoconstrictor esplácnico ni antibiótico.",
        distractorProfile: "ibp_solo_varices",
        incorrectFeedback:
          "El IBP es central en úlcera péptica, no en varices; en sangrado variceal se usa octreótido/terlipresina más antibiótico profiláctico.",
      },
      {
        id: "C",
        label: "C",
        text: "Transfusión agresiva hasta hemoglobina >12 g/dL, betabloqueador no selectivo IV y endoscopia diferida a 72 horas.",
        distractorProfile: "transfusion_agresiva_endoscopia_tardia",
        incorrectFeedback:
          "Transfusión liberal y betabloqueador agudo en sangrado activo empeoran el sangrado; endoscopia debe ser urgente (<12 h) en HDA variceal.",
      },
      {
        id: "D",
        label: "D",
        text: "Administrar warfarina a dosis terapéutica para prevenir trombosis portal y diferir endoscopia hasta corrección del INR.",
        distractorProfile: "anticoagulacion_hda",
        incorrectFeedback:
          "Anticoagular en hemorragia activa es contraindicado; el INR elevado se corrige con plasma/vitamina K según necesidad para procedimiento, no con warfarina.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de gastroenterología porque evalúa la hemorragia variceal.\n\nLa clave no es solo el omeprazol.\nLa clave es:\nCirrótico con hemorragia alta = octreotide, ceftriaxona, transfusión restrictiva (Hb 7-8) y endoscopia en menos de 12 horas.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Cirrosis alcohólica.\n- Hematemesis y melena.\n- Hipotensión y taquicardia.\n- Ascitis y esplenomegalia.\n- Hb de 7,2.\n- INR de 1,9.\n\nEsto corresponde a:\nHemorragia variceal.\n\nRecordemos el manejo:\n• Vasoactivo de inmediato.\n• Antibiótico: reduce infecciones y mortalidad.\n• Transfusión restrictiva: más sangre sube la presión portal.\n• Endoscopia con ligadura.\n• No corregir el INR con plasma de rutina.\n\nPor lo tanto:\nSe aplica el paquete completo.\n\n¿Por qué la opción A es la respuesta correcta?\nIncluye todas las medidas.\n\n¿Por qué fallan las otras opciones?\n- Opción B (solo IBP): insuficiente.\n- Opción C (Hb mayor de 12): más sangrado.\n- Opción D (warfarina): absurdo.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hemorragia = transfundir mucho.\"\nPero el examen exige priorizar:\nLa transfusión restrictiva.\nEl dato decisivo es:\nCirrosis con várices.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reanimar.\n2. Octreotide.\n3. Ceftriaxona.\n4. Endoscopia.\n5. Ligadura.\n\nPerlas de examen\n✅ Hb 7-8.\n✅ Octreotide.\n✅ Ceftriaxona.\n✅ 12 horas.\n✅ Ligadura.\n\nReferencias\n• Baveno VII Consensus (2022).\n• Villanueva C, et al. Transfusion strategies for acute upper GI bleeding. N Engl J Med (2013).\n• Sleisenger y Fordtran. Enfermedades gastrointestinales y hepáticas.",
    correctOptionId: "A",
    explanation:
      "El paciente tiene una **hemorragia digestiva alta de origen variceal**: cirrosis alcohólica con hipertensión portal (ascitis, esplenomegalia, plaquetopenia) y hematemesis masiva con inestabilidad. Mientras se organiza la endoscopia, el manejo tiene tres pilares que se inician de inmediato:\n\n1. **Vasoactivo esplácnico** (octreótido, somatostatina o terlipresina): reduce el flujo y la presión portal, y con ello el sangrado.\n2. **Profilaxis antibiótica** (ceftriaxona 1 g/día): el cirrótico que sangra tiene alto riesgo de infecciones bacterianas (peritonitis bacteriana espontánea, bacteriemia); la profilaxis reduce el resangrado y la mortalidad.\n3. **Transfusión restrictiva** con meta de hemoglobina de 7–8 g/dL: transfundir de más aumenta la presión portal y el riesgo de resangrado.\n\nLuego, **endoscopia en menos de 12 horas** con ligadura con bandas.\n\n**TRAMPA DEL EXAMEN:** Tratar este sangrado como una úlcera péptica (inhibidor de bomba como pilar) o \"llenar\" de sangre al paciente hasta una hemoglobina normal. En el cirrótico, más sangre no es más seguro: sube la presión en las várices.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en el cirrótico que vomita sangre piense en tres palabras: vasoactivo, antibiótico, endoscopia. El octreótido baja la presión del sistema portal, la ceftriaxona le salva la vida aunque no tenga fiebre, y la endoscopia cierra la várice con una banda. Transfunda con calma: hemoglobina de 7 a 8 es suficiente.",
    keyPoints: [
      "Varices: octreótido + ceftriaxona + endoscopia <12 h.",
      "Transfusión restrictiva Hb 7–8 g/dL.",
      "IBP no sustituye vasoconstrictor esplácnico en varices.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-12",
    university: "UCC",
    examArea: "Medicina Interna / Infectología / Salud Pública",
    topic: "Infectología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "dengue", "signos_alarma", "colombia"],
    statement:
      "Adolescente de 16 años del área rural del Pacífico colombiano consulta al cuarto día de enfermedad febril (39.5 °C), cefalea retroorbitaria, mialgias y dolor abdominal. Signos vitales: PA 100/65 mmHg, FC 102 lpm, FR 20 rpm. Examen físico: enantema conjuntival leve, prueba del lazo positiva, dolor a la palpación en epigastrio e hipocondrio derecho, hepatomegalia dolorosa. Laboratorios: hematocrito 46% (basal 40%), plaquetas 95 000/mm³, leucocitos 3200/mm³. Prueba NS1 positiva. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Alta con ibuprofeno cada 8 horas, hidratación oral abundante en casa y control ambulatorio en 48 horas.",
        distractorProfile: "aine_dengue_signos_alarma",
        incorrectFeedback:
          "Los AINE están contraindicados en dengue por riesgo de sangrado; además hay signos de alarma (dolor abdominal, hepatomegalia, plaquetopenia, hematocrito en ascenso) que requieren hospitalización.",
      },
      {
        id: "B",
        label: "B",
        text: "Hospitalización, hidratación intravenosa guiada por signos vitales y hematocrito seriado, acetaminofén para fiebre y vigilancia estrecha de signos de choque.",
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar antibiótico empírico con ceftriaxona por sospecha de leptospirosis concomitante sin necesidad de hospitalización.",
        distractorProfile: "atb_dengue_confirmado",
        incorrectFeedback:
          "El NS1 confirma dengue; no hay indicación de antibiótico empírico rutinario. Los signos de alarma indican manejo hospitalario con líquidos IV.",
      },
      {
        id: "D",
        label: "D",
        text: "Administrar expansión agresiva con 2000 mL de cristaloides en bolo único independientemente de la presión arterial.",
        distractorProfile: "volumen_agresivo_dengue",
        incorrectFeedback:
          "En dengue la reanimación es guiada por hematocrito y signos de perfusión; la expansión agresiva ciega puede precipitar edema pulmonar y sobrecarga hídrica.",
      },
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de infectología porque evalúa el dengue con signos de alarma.\n\nLa clave no es el ibuprofeno.\nLa clave es:\nDengue con dolor abdominal, hepatomegalia dolorosa y hematocrito en ascenso = signos de alarma: hospitalizar, líquidos IV y acetaminofén.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 16 años, Pacífico.\n- Día 4 de fiebre.\n- Dolor retroorbitario.\n- Dolor abdominal.\n- Hepatomegalia dolorosa.\n- Hematocrito de 40 a 46 %.\n- Plaquetas de 95.000.\n- NS1 positivo.\n\nEsto corresponde a:\nDengue con signos de alarma.\n\nRecordemos el manejo:\n• Grupo B: hospitalizar.\n• Cristaloides según hematocrito.\n• Acetaminofén.\n• Nunca AINE.\n• Vigilar choque.\n\nPor lo tanto:\nSe hospitaliza.\n\n¿Por qué la opción B es la respuesta correcta?\nEs el manejo indicado.\n\n¿Por qué fallan las otras opciones?\n- Opción A (ibuprofeno en casa): peligroso.\n- Opción C (ceftriaxona ambulatoria): no corresponde.\n- Opción D (bolo sin indicación): sobrecarga.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Presión normal = casa.\"\nPero el examen exige priorizar:\nLos signos de alarma.\nEl dato decisivo es:\nHepatomegalia dolorosa.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Alarmas.\n2. Hospitalizar.\n3. Líquidos.\n4. Hematocrito.\n5. Acetaminofén.\n\nPerlas de examen\n✅ Sin AINE.\n✅ Hepatomegalia.\n✅ Hematocrito.\n✅ NS1.\n✅ Fase crítica.\n\nReferencias\n• OMS/OPS: Dengue, guías para la atención de enfermos en la Región de las Américas (2016).\n• Ministerio de Salud de Colombia: Guía de práctica clínica de dengue.\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
    correctOptionId: "B",
    explanation:
      "El NS1 positivo confirma **dengue**, y la paciente tiene **signos de alarma** (clasificación OMS 2009):\n- **Dolor abdominal** intenso y **hepatomegalia dolorosa**.\n- **Hematocrito en aumento** (de 40 a 46 %) junto con **plaquetas en descenso** (95.000): indica fuga de plasma.\n- Está en el **día 4**, el inicio de la **fase crítica**, cuando la fiebre cede y aparece la extravasación.\n\nEl dengue con signos de alarma se **hospitaliza**:\n- **Cristaloides IV** (lactato de Ringer o salina) a 5–7 mL/kg/h, ajustando según signos vitales, diuresis y **hematocrito seriado**.\n- **Acetaminofén** para la fiebre y el dolor. **No se usan AINE ni aspirina** por el riesgo de sangrado.\n- Vigilar los signos de **choque** (pulso débil, llenado capilar lento, presión diferencial menor de 20 mmHg) y de sobrecarga.\n\n**TRAMPA DEL EXAMEN:** Mandar a la paciente a casa porque la presión está normal. En el día 4 del dengue, con dolor abdominal y hematocrito que sube, el choque puede aparecer en horas.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en el dengue el peligro llega cuando baja la fiebre. Dolor abdominal, vómito, hígado grande o hematocrito que sube con plaquetas que bajan: hospitalice, hidrate por vena y nada de ibuprofeno.",
    keyPoints: [
      "Signos de alarma → hospitalización.",
      "No AINE en dengue; usar acetaminofén.",
      "Líquidos IV titulados; no bolos masivos ciegos.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-13",
    university: "UCC",
    examArea: "Medicina Interna / Infectología / Salud Pública",
    topic: "Infectología",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "malaria", "plasmodium_falciparum", "colombia"],
    statement:
      "Hombre de 34 años, soldado recientemente retirado del servicio en zona rural de Nariño, consulta por fiebre intermitente de 5 días, cefalea intensa, vómitos y ictericia. Signos vitales: PA 100/70 mmHg, FC 108 lpm, temperatura 39.6 °C. Examen físico: esplenomegalia dolorosa, ictericia esclerótica. Laboratorios: hemoglobina 9.8 g/dL, bilirrubina total 6.2 mg/dL, creatinina 1.8 mg/dL, plaquetas 85 000/mm³. Gota gruesa: formas trofozoítas de Plasmodium falciparum con 8% de parasitemia. ¿Cuál es el tratamiento MÁS apropiado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Cloroquina oral en monoterapia durante 3 días según esquema clásico de malaria no complicada.",
        distractorProfile: "cloroquina_falciparum",
        incorrectFeedback:
          "P. falciparum en Colombia tiene alta resistencia a cloroquina; no debe usarse cloroquina sola para falciparum.",
      },
      {
        id: "B",
        label: "B",
        text: "Artesunato intravenoso (o derivado de artemisinina) con hospitalización y seguimiento de parasitemia, función renal y hemoglobina.",
      },
      {
        id: "C",
        label: "C",
        text: "Primaquina oral en monoterapia desde el inicio del tratamiento ambulatorio.",
        distractorProfile: "primaquina_monoterapia_aguda",
        incorrectFeedback:
          "La primaquina erradica hipnozoítos (radical curative) en vivax/ovale; en falciparum agudo grave el tratamiento de elección es artemisininas, no primaquina sola.",
      },
      {
        id: "D",
        label: "D",
        text: "Manejo sintomático con antipiréticos y observación ambulatoria, repetir gota gruesa en 7 días.",
        distractorProfile: "observacion_malaria_grave",
        incorrectFeedback:
          "Parasitemia 8% con ictericia, vómitos y disfunción renal sugiere malaria grave/complicada; requiere hospitalización y tratamiento IV urgente.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "Malaria por P. falciparum con criterios de gravedad (parasitemia elevada, ictericia, insuficiencia renal): hospitalizar y tratar con artesunato IV (o artemether/lumefantrina oral si no hay disponibilidad IV en caso no grave según guía MSP). Cloroquina no es efectiva para falciparum en Colombia.\n\nEl artesunato IV elimina los parásitos más rápido que la quinina y redujo la mortalidad en los estudios SEAQUAMAT y AQUAMAT, por lo que es la primera línea de la OMS. Se da 2.4 mg/kg a las 0, 12 y 24 horas y luego una vez al día, completando con una terapia combinada oral basada en artemisinina cuando el paciente tolere la vía oral.",
    keyPoints: [
      "Falciparum en Colombia: no cloroquina sola.",
      "Parasitemia >5% o criterios de gravedad → artesunato IV.",
      "Primaquina no es tratamiento agudo de falciparum.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de infectología porque evalúa la malaria grave.\n\nLa clave no es la cloroquina.\nLa clave es:\nP. falciparum con ictericia (bilirrubina mayor de 3), falla renal e hiperparasitemia = malaria grave: artesunato IV y hospitalización.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Soldado en Nariño.\n- Fiebre intermitente.\n- Ictericia.\n- Esplenomegalia.\n- Bilirrubina de 6,2.\n- Creatinina de 1,8.\n- Parasitemia de 8 %.\n\nEsto corresponde a:\nMalaria grave por falciparum.\n\nRecordemos el manejo:\n• Criterios de gravedad: ictericia, falla renal, hiperparasitemia, entre otros.\n• Artesunato IV.\n• Luego esquema oral.\n• Vigilar glucosa, renal y hemoglobina.\n\nPor lo tanto:\nSe da artesunato IV.\n\n¿Por qué la opción B es la respuesta correcta?\nEs el tratamiento de elección.\n\n¿Por qué fallan las otras opciones?\n- Opción A (cloroquina): falciparum resistente y grave.\n- Opción C (primaquina sola): no trata.\n- Opción D (observar): mortal.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Paciente estable = no complicada.\"\nPero el examen exige priorizar:\nLos criterios de gravedad.\nEl dato decisivo es:\nIctericia con falla renal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Gota gruesa.\n2. Criterios.\n3. Artesunato.\n4. Soporte.\n5. Esquema oral.\n\nPerlas de examen\n✅ Falciparum.\n✅ Artesunato.\n✅ Bilirrubina mayor de 3.\n✅ Creatinina.\n✅ Parasitemia.\n\nReferencias\n• OMS: Guidelines for malaria (2023).\n• Ministerio de Salud de Colombia: Guía de práctica clínica de malaria.\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
  },
  {
    id: "ucc-conv-2025-06-21-14",
    university: "UCC",
    examArea: "Medicina Interna / Infectología / Salud Pública",
    topic: "Infectología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "leptospirosis", "colombia", "zoonosis"],
    statement:
      "Varón de 41 años, agricultor en zona inundada del Putumayo, consulta por fiebre de 6 días, mialgias intensas, cefalea y vómitos. Refiere exposición a agua de lluvia contaminada hace 10 días. Signos vitales: PA 105/68 mmHg, FC 104 lpm, temperatura 39.0 °C. Examen físico: conjuntivas ictéricas, dolor a la palpación muscular difuso, hepatomegalia dolorosa. Laboratorios: creatinina 2.4 mg/dL, bilirrubina total 8.5 mg/dL, AST 180 U/L, ALT 95 U/L, plaquetas 72 000/mm³. Rx de tórax normal. Prueba rápida de dengue negativa. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Alta con hidratación oral y antipiréticos; solicitar serología de leptospirosis ambulatoria y reevaluar en una semana.",
        distractorProfile: "alta_leptospirosis_grave",
        incorrectFeedback:
          "Ictericia, insuficiencia renal y plaquetopenia sugieren leptospirosis de moderada a severa (síndrome de Weil); requiere hospitalización y antibiótico IV.",
      },
      {
        id: "B",
        label: "B",
        text: "Hospitalización, doxiciclina o penicilina G intravenosa según gravedad, soporte de función renal y monitorización de complicaciones (hemorragia, ARDS).",
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar oseltamivir empírico por sospecha de influenza de alta virulencia en contexto de brote estacional.",
        distractorProfile: "oseltamivir_leptospirosis",
        incorrectFeedback:
          "El cuadro (ictericia, IRA, exposición hídrica rural, mialgias severas) orienta a leptospirosis, no influenza; el tratamiento es antibiótico específico.",
      },
      {
        id: "D",
        label: "D",
        text: "Administrar ceftriaxona solo si confirma leptospirosis por ELISA, diferir tratamiento hasta resultado de laboratorio en 5 días.",
        distractorProfile: "diferir_atb_leptospirosis",
        incorrectFeedback:
          "En leptospirosis moderada-severa el tratamiento empírico no debe retrasarse a confirmación serológica; iniciar antibiótico al alta sospecha clínico-epidemiológica.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "Leptospirosis probable (exposición hídrica, fiebre, mialgias, ictericia, IRA): hospitalizar e iniciar doxiciclina IV o penicilina G IV según gravedad sin esperar confirmación. Soporte renal y vigilancia de complicaciones.\n\nLa serología (ELISA IgM, MAT) se positiviza después de la primera semana, así que el tratamiento es empírico. En la forma grave se usa penicilina G cristalina IV o ceftriaxona (la doxiciclina es para las formas leves o la profilaxis), junto con soporte renal y vigilancia de hemorragia pulmonar y SDRA.",
    keyPoints: [
      "Exposición hídrica + fiebre + mialgias + ictericia → leptospirosis.",
      "Tratar empíricamente si sospecha alta; no esperar serología.",
      "Weil: ictericia + IRA → hospitalización + ATB IV.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de infectología porque evalúa la leptospirosis grave.\n\nLa clave no es esperar la serología.\nLa clave es:\nExposición a agua contaminada + mialgias + ictericia + falla renal = leptospirosis grave: hospitalizar y dar antibiótico IV de inmediato.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Agricultor en zona inundada.\n- Fiebre de 6 días.\n- Mialgias intensas.\n- Ictericia.\n- Creatinina de 2,4.\n- Bilirrubina de 8,5.\n- Plaquetas bajas.\n- Dengue negativo.\n\nEsto corresponde a:\nLeptospirosis grave.\n\nRecordemos la enfermedad:\n• Orina de roedores.\n• Ictericia con transaminasas poco elevadas.\n• Falla renal.\n• Hemorragia pulmonar.\n• Penicilina IV o ceftriaxona; doxiciclina en leve.\n• Tratar sin esperar confirmación.\n\nPor lo tanto:\nSe hospitaliza y se trata.\n\n¿Por qué la opción B es la respuesta correcta?\nEs el manejo indicado.\n\n¿Por qué fallan las otras opciones?\n- Opción A (alta): peligroso.\n- Opción C (oseltamivir): no corresponde.\n- Opción D (esperar ELISA): retrasa.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que confirmar.\"\nPero el examen exige priorizar:\nEl tratamiento empírico.\nEl dato decisivo es:\nAgua de inundación.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Exposición.\n2. Hospitalizar.\n3. Antibiótico.\n4. Soporte renal.\n5. Vigilar pulmón.\n\nPerlas de examen\n✅ Inundación.\n✅ Ictericia.\n✅ Falla renal.\n✅ Penicilina.\n✅ No esperar.\n\nReferencias\n• OMS: Human leptospirosis: guidance for diagnosis, surveillance and control (2003).\n• Instituto Nacional de Salud de Colombia: Protocolo de vigilancia de leptospirosis.\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
  },
];
