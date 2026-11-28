import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UCC — Edición 21 jun 2025 · Urología (#39–#42), Reumatología (#43–#46), Bioquímica (#47–#50).
 */
export const UCC_CONV_2025_06_21_URO_REUMA_BIO_QUESTIONS: TrainingQuestion[] = [
  {
    id: "ucc-conv-2025-06-21-39",
    university: "UCC",
    examArea: "Urología / Litiasis / Urgencias",
    topic: "Urología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "urologia", "colico_renal", "litiasis"],
    statement:
      "Hombre de 38 años, previamente sano, consulta a urgencias por dolor lumbar derecho de inicio súbito hace 6 horas, tipo cólico, irradiado a fosa ilíaca derecha y región inguinal, acompañado de náuseas y un episodio emético. Niega fiebre, disuria o hematuria macroscópica. Signos vitales: PA 130/85 mmHg, FC 102 lpm, FR 18 rpm, temperatura 36.9 °C. Abdomen: dolor a la puñopercusión en ángulo costovertebral derecho, sin defensa peritoneal. Parcial de orina: 2–3 eritrocitos/campo, nitritos negativos, leucocitos 0–2/campo. Creatinina 0.9 mg/dL. TAC de abdomen sin contraste: cálculo de 6 mm en unión ureteropélvica derecha con leve hidroureteronefrosis proximal, sin signos de infección. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar antibiótico empírico de amplio espectro y hospitalizar por sospecha de pielonefritis obstructiva.",
        distractorProfile: "atb_sin_infeccion_litiasis",
        incorrectFeedback:
          "No hay fiebre, piuria ni nitritos; el cuadro es cólico renal obstructivo no complicado, no pielonefritis.",
      },
      {
        id: "B",
        label: "B",
        text: "Analgesia (AINE o ketorolaco según función renal), hidratación oral si tolera, antiemético y manejo ambulatorio con control urológico en 48–72 horas.",
      },
      {
        id: "C",
        label: "C",
        text: "Litotricia extracorpórea de urgencia en las primeras 6 horas para todo cálculo ureteral.",
        distractorProfile: "leot_inmediata_todo_calculo",
        incorrectFeedback:
          "La litotricia no es de urgencia en cólico bien controlado con analgesia; se reserva si falla manejo médico o hay indicación específica según tamaño y localización.",
      },
      {
        id: "D",
        label: "D",
        text: "Colocación de catéter doble J de urgencia en todos los pacientes con hidroureteronefrosis leve.",
        distractorProfile: "doble_j_rutinario",
        incorrectFeedback:
          "El doble J urgente se indica en obstrucción infectada, anuria, embarazo complicado o dolor refractario; no en cólico simple con hidroureteronefrosis leve.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "Cólico renal por litiasis ureteral no complicada (6 mm, sin fiebre ni piuria): manejo médico con analgesia (AINE/ketorolaco), antieméticos e hidratación; seguimiento ambulatorio urológico. Intervención urgente si infección, anuria o dolor intratable.\n\nLos AINE (ketorolaco, diclofenaco) son los analgésicos de elección porque además reducen la presión en la vía urinaria. Los cálculos ≤ 5-6 mm se expulsan solos en la mayoría de los casos; la tamsulosina puede facilitar la expulsión de los cálculos distales de 5-10 mm.",
    keyPoints: [
      "Cólico renal no complicado: analgesia + manejo ambulatorio.",
      "ATB solo si pielonefritis obstructiva (fiebre + piuria).",
      "Doble J urgente: obstrucción infectada o complicaciones.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nCólico renal por cálculo de 6 mm sin fiebre, sin infección y con función renal normal = analgesia (AINE) y manejo ambulatorio con control urológico.\n\n### ¿Qué está ocurriendo realmente?\nEl cálculo obstruye parcialmente el uréter, distiende la vía urinaria y produce el dolor cólico intenso con náuseas. La hidronefrosis leve es esperable. No hay datos de complicación: no hay fiebre, el parcial no muestra infección, la creatinina es normal y el riñón contralateral funciona.\n\n### ¿Por qué la opción B es la respuesta correcta?\nLos AINE (ketorolaco, diclofenaco) son los analgésicos de elección porque además reducen la presión en la vía urinaria. Los cálculos ≤ 5-6 mm se expulsan solos en la mayoría de los casos; la tamsulosina puede facilitar la expulsión de los cálculos distales de 5-10 mm.\n\n### ¿Por qué fallan las otras opciones?\n• Opción A: No hay fiebre, piuria ni nitritos; el cuadro es cólico renal obstructivo no complicado, no pielonefritis.\n• Opción C: La litotricia no es de urgencia en cólico bien controlado con analgesia; se reserva si falla manejo médico o hay indicación específica según tamaño y localización.\n• Opción D: El doble J urgente se indica en obstrucción infectada, anuria, embarazo complicado o dolor refractario; no en cólico simple con hidroureteronefrosis leve.\n\n### La trampa del examen\nHospitalizar y dar antibióticos sin signos de infección, o intervenir cualquier hidronefrosis leve.\n\n### Perlas de examen\n• Indicaciones de descompresión urgente (doble J o nefrostomía): obstrucción con infección/fiebre, riñón único, anuria, lesión renal o dolor intratable.\n• Un riñón obstruido e infectado es una emergencia urológica.\n• La TAC sin contraste es el estudio de elección para la urolitiasis.",
  },
  {
    id: "ucc-conv-2025-06-21-40",
    university: "UCC",
    examArea: "Urología / Próstata / Urgencias",
    topic: "Urología",
    difficulty: "easy",
    tags: ["ucc", "convocatoria", "2025_06_21", "urologia", "retencion_urinaria", "hpb"],
    statement:
      "Hombre de 72 años con antecedente de hiperplasia prostática benigna en tratamiento irregular con tamsulosina consulta por imposibilidad para orinar desde hace 8 horas, con dolor suprapúbico progresivo. Signos vitales: PA 150/90 mmHg, FC 88 lpm, temperatura 36.7 °C. Abdomen: globo vesical palpable a 4 cm sobre sínfisis del pubis, doloroso, sin defensa generalizada. Creatinina 1.4 mg/dL (basal 1.0). Ecografía a pie de cama: vejiga con 650 mL de orina, próstata aumentada de tamaño, riñones sin hidronefrosis. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Sondaje vesical transuretral de inmediato y programar valoración urológica para manejo definitivo de la HPB.",
      },
      {
        id: "B",
        label: "B",
        text: "Administrar furosemida intravenosa para estimular diuresis espontánea.",
        distractorProfile: "diuretico_retencion_aguda",
        incorrectFeedback:
          "En retención urinaria aguda con globo vesical la vejiga está llena; los diuréticos no resuelven la obstrucción salida.",
      },
      {
        id: "C",
        label: "C",
        text: "Observación con analgesia y reevaluación en 12 horas antes de cualquier sondaje.",
        distractorProfile: "observacion_retencion_dolorosa",
        incorrectFeedback:
          "La retención urinaria aguda dolorosa requiere descompresión vesical inmediata con sondaje para prevenir daño vesical y renal.",
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar antibióticos de amplio espectro empíricamente sin sondaje por sospecha de prostatitis aguda.",
        distractorProfile: "atb_sin_sondaje_retencion",
        incorrectFeedback:
          "Aunque exista HPB, la prioridad es aliviar la retención con sondaje; no hay fiebre ni datos de prostatitis aguda bacteriana.",
      },
    ],
    correctOptionId: "A",
    explanation:
      "Retención urinaria aguda por HPB con globo vesical palpable: sondaje vesical transuretral inmediato para descompresión, luego valoración urológica (ajuste medicación, posible resección transuretral).\n\nEl sondaje transuretral alivia el dolor y la obstrucción de inmediato y permite que la función renal se recupere. Si no se puede pasar la sonda, se hace cistostomía suprapúbica. Luego se inicia un alfabloqueador (tamsulosina) y se intenta retirar la sonda en unos días; la valoración urológica define el tratamiento definitivo.",
    keyPoints: [
      "Retención aguda + globo vesical → sondaje inmediato.",
      "Diuréticos no tratan obstrucción de salida.",
      "Manejo definitivo de HPB tras descompresión.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nRetención urinaria aguda con globo vesical = sonda vesical inmediata. Después se estudia y trata la causa (hiperplasia prostática).\n\n### ¿Qué está ocurriendo realmente?\nLa próstata agrandada obstruye la salida de la vejiga. Cuando la vejiga se llena por encima de su capacidad (650 mL), aparece dolor suprapúbico intenso y la presión retrógrada empieza a afectar la función renal (creatinina 1.4 desde 1.0): es una lesión renal postrenal.\n\n### ¿Por qué la opción A es la respuesta correcta?\nEl sondaje transuretral alivia el dolor y la obstrucción de inmediato y permite que la función renal se recupere. Si no se puede pasar la sonda, se hace cistostomía suprapúbica. Luego se inicia un alfabloqueador (tamsulosina) y se intenta retirar la sonda en unos días; la valoración urológica define el tratamiento definitivo.\n\n### ¿Por qué fallan las otras opciones?\n• Opción B: En retención urinaria aguda con globo vesical la vejiga está llena; los diuréticos no resuelven la obstrucción salida.\n• Opción C: La retención urinaria aguda dolorosa requiere descompresión vesical inmediata con sondaje para prevenir daño vesical y renal.\n• Opción D: Aunque exista HPB, la prioridad es aliviar la retención con sondaje; no hay fiebre ni datos de prostatitis aguda bacteriana.\n\n### La trampa del examen\nDar furosemida a un paciente que no puede vaciar la vejiga: produce más orina que no tiene por dónde salir.\n\n### Perlas de examen\n• Vigilar la diuresis posobstructiva tras descomprimir (riesgo de deshidratación y alteraciones electrolíticas).\n• Desencadenantes de retención en HPB: anticolinérgicos, antihistamínicos, opioides, descongestionantes y alcohol.\n• La prostatitis aguda se presenta con fiebre y próstata muy dolorosa; en ella se evita el sondaje uretral si es posible.",
  },
  {
    id: "ucc-conv-2025-06-21-41",
    university: "UCC",
    examArea: "Urología / Infectología / Pielonefritis",
    topic: "Urología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "urologia", "pielonefritis", "itu_complicada"],
    statement:
      "Mujer de 48 años, con antecedente de diabetes mellitus tipo 2, consulta por fiebre, escalofríos, dolor lumbar izquierdo y disuria de 3 días. Signos vitales: PA 100/65 mmHg, FC 115 lpm, FR 22 rpm, temperatura 39.2 °C. Puñopercusión lumbar izquierda positiva. Parcial de orina: nitritos positivos, leucocitos 50–100/campo, bacterias ++. Leucocitos 16500/mm³, creatinina 1.1 mg/dL. Ecografía renal: leve dilatación pielocalicial izquierda sin absceso. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Nitrofurantoína oral por 5 días y control ambulatorio.",
        distractorProfile: "nitrofurantoina_pielonefritis",
        incorrectFeedback:
          "La nitrofurantoína no alcanza concentraciones terapéuticas en parénquima renal; no es adecuada para pielonefritis.",
      },
      {
        id: "B",
        label: "B",
        text: "Iniciar ceftriaxona intravenosa (o fluoroquinolona parenteral según resistencia local), hidratación, analgesia y hospitalización con urocultivo previo.",
      },
      {
        id: "C",
        label: "C",
        text: "Solicitar TAC abdominal con contraste antes de iniciar antibióticos para confirmar diagnóstico.",
        distractorProfile: "retrasar_atb_pielonefritis",
        incorrectFeedback:
          "En pielonefritis complicada con fiebre alta y comorbilidad no se debe retrasar antibiótico empírico para estudios de imagen.",
      },
      {
        id: "D",
        label: "D",
        text: "Manejo ambulatorio con ciprofloxacino oral únicamente sin evaluar ingreso.",
        distractorProfile: "ambulatorio_pielonefritis_complicada",
        incorrectFeedback:
          "Diabetes, fiebre alta y posible obstrucción leve ameritan hospitalización y ATB parenteral inicial en pielonefritis complicada.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "La paciente presenta un cuadro florido de Pielonefritis Aguda. Al tener diabetes mellitus y una ecografía que ya muestra una dilatación de la vía urinaria, se clasifica como una Pielonefritis Complicada. El manejo estándar y seguro exige hospitalización, hemocultivos/urocultivos y el inicio inmediato de antibioterapia empírica intravenosa (Ceftriaxona o Ciprofloxacino según epidemiología local) junto con soporte hídrico.\n\n¿Por qué se descartan las otras opciones?\n• Opción A (Nitrofurantoína): Es un antiséptico urinario excelente para cistitis no complicadas porque se concentra en la orina de la vejiga, pero JAMÁS alcanza niveles tisulares terapéuticos en el parénquima renal ni en la sangre. Tratar una pielonefritis con nitrofurantoína es equivalente a darle un placebo y condenar a la paciente a la urosepsis.\n• Opción C (Retrasar ATB para TAC): Ante un cuadro clínico y paraclínico tan claro de infección renal severa, diferir el inicio de los antibióticos para priorizar una tomografía aumenta exponencialmente el riesgo de choque séptico. La TAC se reserva si el paciente no mejora tras 48-72 horas de tratamiento (para descartar absceso renal o pionefrosis).\n• Opción D (Ciprofloxacino oral ambulatorio): Aunque el ciprofloxacino oral tiene excelente biodisponibilidad y penetra el parénquima renal, mandarla a casa con taquicardia (115 lpm), fiebre de 39.2°C, leucocitosis severa y diabetes descompensada es un riesgo inaceptable de mortalidad ambulatoria.",
    keyPoints: [
      "Pielonefritis: no nitrofurantoína (no llega al parénquima).",
      "Complicada (diabetes, obstrucción): ATB IV + hospitalización.",
      "No retrasar ATB para TAC en cuadro febril claro.",
    ],
    theoryContent: `EXPLICACIÓN DEL PROFE BY DR Q.

Esta pregunta evalúa dos conceptos críticos y muy evaluados en urgencias: la selección correcta del antibiótico en infecciones de vías urinarias (IVU) altas y el reconocimiento de los criterios de severidad.

La clave no es que tenga bacterias en la orina.
La clave es:
Fiebre + Puñopercusión (+) + Taquicardia + Comorbilidad = Pielonefritis Complicada (Hospitalizar + ATB IV).

¿Qué está ocurriendo realmente en la fisiopatología?
Las bacterias (usualmente E. coli uropatógena) han ascendido desde la vejiga por los uréteres y han invadido el parénquima renal. La diabetes produce una alteración en la quimiotaxis de los neutrófilos, lo que facilita la invasión. La dilatación pielocalicial leve sugiere que podría haber una resistencia al flujo (microcálculo, necrosis papilar incipiente por la diabetes).
En este escenario, el riñón está inflamado (pielonefritis). Si tratas esto con medicamentos que solo flotan en la orina de la vejiga (como la nitrofurantoína o la fosfomicina), la bacteria que está destruyendo el tejido renal no será tocada, pasará al torrente sanguíneo y causará una urosepsis letal. Necesitamos antibióticos que tengan altísima penetración tisular renal (Cefalosporinas de 3ra generación, Fluoroquinolonas, Aminoglucósidos).

¿Cuál es la trampa del examen?
La trampa asesina (Opción A) es el uso de Nitrofurantoína. A los examinadores les encanta ponerla porque los estudiantes la asocian instintivamente con "infección urinaria". Grábate esto: La nitrofurantoína solo sirve de la vejiga para abajo (Cistitis). De los uréteres para arriba (Pielonefritis), está formalmente contraindicada.

Perlas de examen y práctica clínica:
✅ **Nitrofurantoína y Fosfomicina:** Excelentes para cistitis. Contraindicadas en pielonefritis.
✅ **Criterios de hospitalización en Pielonefritis:** Embarazo, intolerancia a la vía oral (vómitos severos), inestabilidad hemodinámica, falla terapéutica ambulatoria, comorbilidades graves (inmunosupresión, diabetes descompensada), obstrucción de la vía urinaria.
✅ **Bacteriuria Asintomática:** Solo se trata en 3 escenarios: Embarazadas, previo a procedimientos urológicos invasivos, y en receptores de trasplante renal reciente. En ancianos o pacientes sondados crónicos NO se trata.

Referencias
• IDSA / ESCMID Guidelines for the Treatment of Acute Uncomplicated Cystitis and Pyelonephritis in Women.
• EAU Guidelines on Urological Infections.
• Harrison's Principles of Internal Medicine.`,
  },
  {
    id: "ucc-conv-2025-06-21-42",
    university: "UCC",
    examArea: "Urología / Oncología / Próstata",
    topic: "Urología",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "urologia", "cancer_prostata", "tamizaje", "psa"],
    statement:
      "Hombre afrodescendiente de 62 años, asintomático, acude a control de salud. Antecedente familiar de cáncer de próstata en padre diagnosticado a los 65 años. Examen digital rectal: próstata simétrica, lisa, de consistencia firme, sin nódulos, tamaño II/IV. PSA total 6.8 ng/mL (referencia <4 ng/mL). Relación PSA libre/total 12%. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Repetir PSA en 5 años dado examen digital rectal normal.",
        distractorProfile: "seguimiento_lejano_psa_elevado",
        incorrectFeedback:
          "PSA elevado con factores de riesgo (afrodescendiente, familiar de primer grado) requiere evaluación urológica activa, no seguimiento a 5 años.",
      },
      {
        id: "B",
        label: "B",
        text: "Iniciar quimioterapia sistémica empírica por sospecha de enfermedad metastásica.",
        distractorProfile: "quimioterapia_sin_biopsia",
        incorrectFeedback:
          "No hay diagnóstico histológico ni evidencia de enfermedad metastásica; el siguiente paso es estudio diagnóstico, no quimioterapia.",
      },
      {
        id: "C",
        label: "C",
        text: "Referir a urología para confirmación/repetición de PSA, posible RM multiparamétrica de próstata y biopsia prostática según estratificación de riesgo.",
      },
      {
        id: "D",
        label: "D",
        text: "Realizar prostatectomía radical de inmediato sin biopsia previa.",
        distractorProfile: "cirugia_sin_histologia",
        incorrectFeedback:
          "La prostatectomía radical requiere diagnóstico histológico y estadificación; no se realiza solo por PSA elevado.",
      },
    ],
    correctOptionId: "C",
    explanation:
      "PSA elevado (6.8) en hombre de 62 años, afrodescendiente, con antecedente familiar: valoración urológica con repetición de PSA, RM multiparamétrica según protocolo y biopsia dirigida si indicada. No tratamiento sin histología.\n\nLa conducta actual es confirmar el PSA, hacer una RM multiparamétrica (PI-RADS) que guía la biopsia dirigida y evita biopsias innecesarias, y biopsiar si hay lesión sospechosa o el riesgo es alto. El diagnóstico y la estadificación (Gleason/ISUP) definen el tratamiento.",
    keyPoints: [
      "PSA elevado + factores de riesgo → estudio urológico activo.",
      "Biopsia/RM antes de decisiones terapéuticas.",
      "No prostatectomía ni quimioterapia sin diagnóstico histológico.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nPSA elevado en un hombre de alto riesgo (afrodescendiente y con padre con cáncer de próstata) = urología: repetir PSA, RM multiparamétrica y biopsia si está indicada. Nunca se trata sin histología.\n\n### ¿Qué está ocurriendo realmente?\nEl PSA es un marcador de la próstata, no del cáncer: también sube con hiperplasia, prostatitis o manipulación. Pero un PSA de 6.8 con una relación PSA libre/total baja (12%) aumenta la probabilidad de cáncer, y este paciente tiene dos factores de riesgo mayores. El tacto rectal normal no lo descarta, porque muchos tumores no son palpables.\n\n### ¿Por qué la opción C es la respuesta correcta?\nLa conducta actual es confirmar el PSA, hacer una RM multiparamétrica (PI-RADS) que guía la biopsia dirigida y evita biopsias innecesarias, y biopsiar si hay lesión sospechosa o el riesgo es alto. El diagnóstico y la estadificación (Gleason/ISUP) definen el tratamiento.\n\n### ¿Por qué fallan las otras opciones?\n• Opción A: PSA elevado con factores de riesgo (afrodescendiente, familiar de primer grado) requiere evaluación urológica activa, no seguimiento a 5 años.\n• Opción B: No hay diagnóstico histológico ni evidencia de enfermedad metastásica; el siguiente paso es estudio diagnóstico, no quimioterapia.\n• Opción D: La prostatectomía radical requiere diagnóstico histológico y estadificación; no se realiza solo por PSA elevado.\n\n### La trampa del examen\nTranquilizarse por el tacto rectal normal y espaciar los controles. Una relación libre/total < 25% orienta a cáncer.\n\n### Perlas de examen\n• Factores de riesgo: edad, raza negra, familiar de primer grado, mutaciones BRCA.\n• Relación PSA libre/total baja (< 10-25%) = mayor probabilidad de cáncer.\n• La prostatectomía o la radioterapia se deciden según la biopsia y el riesgo, nunca de entrada.",
  },
  {
    id: "ucc-conv-2025-06-21-43",
    university: "UCC",
    examArea: "Reumatología / Artritis Reumatoide",
    topic: "Reumatología",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "reumatologia", "artritis_reumatoide", "dmard"],
    statement:
      "Mujer de 42 años consulta por rigidez matutina de 2 horas y poliartritis simétrica de muñecas, metacarpofalángicas y articulaciones interfalángicas proximales de 4 meses de evolución. Signos vitales normales. Examen articular: edema, calor y dolor en ambas muñecas y MCF II–V bilaterales. Laboratorios: VSG 58 mm/h, PCR 2.8 mg/dL, factor reumatoide positivo, anti-CCP positivo. Radiografía de manos: osteopenia periarticular y erosiones marginales incipientes en MCF. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar metotrexato en dosis semanal con ácido fólico y valorar adición de corticoide en dosis bajas transitorias si hay actividad persistente.",
      },
      {
        id: "B",
        label: "B",
        text: "Manejo exclusivo con ibuprofeno a demanda y control en 12 meses.",
        distractorProfile: "aine_solo_ar_erosiva",
        incorrectFeedback:
          "La artritis reumatoide con erosiones y anti-CCP positivo requiere DMARD de inicio precoz; los AINE solos no modifican la enfermedad.",
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar prednisolona 60 mg/día como monoterapia a largo plazo sin metotrexato.",
        distractorProfile: "esteroides_monoterapia_ar",
        incorrectFeedback:
          "Los corticoides son puente o adyuvantes; la monoterapia prolongada no previene erosiones y tiene efectos adversos importantes.",
      },
      {
        id: "D",
        label: "D",
        text: "Solicitar artrocentesis y diferir tratamiento hasta resultado de cultivo en 72 horas.",
        distractorProfile: "diferir_dmard_ar_clasica",
        incorrectFeedback:
          "El cuadro clínico y serológico es típico de AR; no hay monoartritis aguda febril que obligue a diferir DMARD por sospecha de artritis séptica.",
      },
    ],
    correctOptionId: "A",
    explanation:
      "Artritis reumatoide seropositiva con erosiones incipientes: iniciar metotrexato precoz (DMARD ancla) con ácido fólico; corticoide en dosis bajas puente si actividad. Objetivo: remisión y prevención de daño estructural.\n\nEl metotrexato es el FAME de anclaje: controla la inflamación y frena el daño estructural. Se da una vez por semana (nunca diario) con ácido fólico para reducir efectos adversos. Se busca la remisión o baja actividad en 3-6 meses (estrategia treat-to-target); si no se logra, se combina con otros FAME o biológicos.",
    keyPoints: [
      "AR seropositiva con erosiones → metotrexato precoz.",
      "AINE no modifican enfermedad; no monoterapia prolongada con esteroides.",
      "Tratar para alcanzar remisión y evitar destrucción articular.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nArtritis reumatoide seropositiva con erosiones = iniciar YA un FAME: metotrexato semanal con ácido fólico, con corticoide en dosis bajas como puente si se necesita.\n\n### ¿Qué está ocurriendo realmente?\nEs una poliartritis simétrica de pequeñas articulaciones de más de 6 semanas, con FR y anti-CCP positivos y reactantes elevados. Las erosiones marginales indican que la sinovitis ya está destruyendo el hueso. El daño articular es más rápido en los primeros 2 años: es la 'ventana de oportunidad'.\n\n### ¿Por qué la opción A es la respuesta correcta?\nEl metotrexato es el FAME de anclaje: controla la inflamación y frena el daño estructural. Se da una vez por semana (nunca diario) con ácido fólico para reducir efectos adversos. Se busca la remisión o baja actividad en 3-6 meses (estrategia treat-to-target); si no se logra, se combina con otros FAME o biológicos.\n\n### ¿Por qué fallan las otras opciones?\n• Opción B: La artritis reumatoide con erosiones y anti-CCP positivo requiere DMARD de inicio precoz; los AINE solos no modifican la enfermedad.\n• Opción C: Los corticoides son puente o adyuvantes; la monoterapia prolongada no previene erosiones y tiene efectos adversos importantes.\n• Opción D: El cuadro clínico y serológico es típico de AR; no hay monoartritis aguda febril que obligue a diferir DMARD por sospecha de artritis séptica.\n\n### La trampa del examen\nUsar solo AINE o corticoides. Alivian los síntomas, pero no detienen la destrucción articular; los corticoides a largo plazo tienen mucha toxicidad.\n\n### Perlas de examen\n• Anti-CCP: el marcador más específico y predictor de enfermedad erosiva.\n• Antes del metotrexato: hemograma, función hepática y renal, serologías de hepatitis B y C; es teratogénico.\n• La artrocentesis se indica en monoartritis o sospecha de infección, no en una poliartritis simétrica crónica.",
  },
  {
    id: "ucc-conv-2025-06-21-44",
    university: "UCC",
    examArea: "Reumatología / Lupus / Nefrología",
    topic: "Reumatología",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "reumatologia", "lupus", "nefritis"],
    statement:
      "Mujer de 29 años consulta por edema facial y en miembros inferiores de 3 semanas, artralgias y rash malar fotosensible. Signos vitales: PA 155/95 mmHg, FC 88 lpm. Examen: edema ++/+++, rash eritematoso en puente nasal y mejillas que respeta surco nasogeniano. Laboratorios: ANA 1:640 homogéneo, anti-dsDNA positivo, complemento C3 y C4 bajos, proteinuria 24 h 3.2 g, creatinina 1.6 mg/dL, sedimento urinario con cilindros granulosos y eritrocitos dismórficos. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar ibuprofeno y control ambulatorio en 6 meses.",
        distractorProfile: "aine_lupus_nefritis",
        incorrectFeedback:
          "Proteinuria nefrótica, hipertensión, cilindros y creatinina elevada sugieren nefritis lúpica activa; requiere evaluación urgente y inmunosupresión, no AINE ambulatorio.",
      },
      {
        id: "B",
        label: "B",
        text: "Referir a nefrología/reumatología para biopsia renal y tratamiento con corticoides sistémicos ± micofenolato o ciclofosfamida según clase histológica.",
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar antibióticos empíricos por sospecha de glomerulonefritis postinfecciosa.",
        distractorProfile: "atb_lupus_nefritis",
        incorrectFeedback:
          "El perfil inmunológico (anti-dsDNA, complemento bajo) y clínica sistémica orientan a nefritis lúpica, no a GN postinfecciosa bacteriana.",
      },
      {
        id: "D",
        label: "D",
        text: "Restricción hídrica y diurético como única medida hasta remisión espontánea.",
        distractorProfile: "solo_sintomatico_nefritis_lupica",
        incorrectFeedback:
          "La nefritis lúpica activa sin inmunosupresión progresa a insuficiencia renal terminal; el diurético solo no trata la inflamación glomerular.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "La paciente presenta un brote severo de Lupus Eritematoso Sistémico (LES) con compromiso renal agudo (Nefritis Lúpica). La presencia de hipertensión de novo, edema, proteinuria en rango nefrótico (>3g/24h), falla renal aguda (creatinina 1.6 mg/dL) y un sedimento urinario \"telescopado\" (cilindros granulosos y eritrocitos dismórficos) indican inflamación glomerular activa grave. Todo paciente con sospecha de nefritis lúpica requiere una Biopsia Renal Urgente para clasificar histológicamente la lesión (Clases I a VI de la ISN/RPS) y guiar la terapia inmunosupresora de inducción agresiva (usualmente Megadosis de Metilprednisolona seguidas de Ciclofosfamida o Micofenolato Mofetilo).\n\n¿Por qué se descartan las otras opciones?\n• Opción A (AINEs ambulatorios): El ibuprofeno está contraindicado en un paciente con falla renal aguda (empeoraría la tasa de filtración glomerular por vasoconstricción de la arteriola aferente). Dar manejo ambulatorio a un brote lúpico severo es negligencia.\n• Opción C (Glomerulonefritis postinfecciosa): Aunque la GN postinfecciosa causa síndrome nefrítico y baja el complemento (C3), no explica los ANAs positivos a títulos altos, los anti-dsDNA positivos, ni la afectación sistémica (rash malar, artralgias).\n• Opción D (Restricción hídrica y diurético): Los diuréticos mejorarán temporalmente el edema, pero no detendrán la destrucción inmunomediada del glomérulo. Sin inmunosupresión pesada e inmediata, esta paciente terminará en diálisis permanente en pocas semanas.",
    keyPoints: [
      "Nefritis lúpica: proteinuria + sedimento activo + anti-dsDNA + complemento bajo.",
      "Biopsia renal guía tratamiento.",
      "Inmunosupresión precoz previene ERC terminal.",
    ],
    theoryContent: `EXPLICACIÓN DEL PROFE BY DR Q.

Esta pregunta es el estándar de oro en reumatología/nefrología para evaluar si sabes reconocer y abordar la complicación más temida y letal del Lupus: La Nefritis Lúpica.

La clave no es enfocarse solo en el edema o la falla renal.
La clave es:
Mujer joven + Rash malar + Proteinuria/Eritrocitos dismórficos + Anti-dsDNA (+) + Complemento Bajo = Nefritis Lúpica Activa.

¿Qué está ocurriendo realmente en la fisiopatología?
En el LES, la pérdida de la tolerancia inmunológica genera autoanticuerpos (ANAs, Anti-dsDNA). Estos anticuerpos se unen a antígenos circulantes formando Inmunocomplejos. Estos inmunocomplejos viajan por la sangre y quedan atrapados (depositados) en los glomérulos renales (mesangio, subendotelio o subepitelio).
Al depositarse, activan la cascada del **Complemento** por la vía clásica, lo que causa un consumo masivo de C3 y C4 (por eso sus niveles en sangre caen). Esta activación atrae leucocitos y causa un daño destructivo severo en la membrana basal glomerular, permitiendo la fuga masiva de proteínas (proteinuria nefrótica) y sangre (eritrocitos dismórficos).

¿Cuál es la trampa del examen?
La principal trampa es intentar tratar esto solo sintomáticamente (diuréticos o antihipertensivos) u ofrecer inmunosupresión sin biopsia. En la Nefritis Lúpica, la biopsia renal NO ES OPCIONAL. Dicta el pronóstico y el tratamiento. No se trata igual una Nefritis Lúpica Clase II (Mesangial proliferativa, buen pronóstico) que una Clase IV (Glomerulonefritis Proliferativa Difusa, la más severa, agresiva y frecuente).

Perlas de examen y práctica clínica:
✅ **Marcador de Actividad Lúpica:** Los niveles de Anti-dsDNA correlacionan directamente con la actividad de la Nefritis Lúpica (a mayor título, peor inflamación).
✅ **Consumo de Complemento:** C3 y C4 bajos indican brote lúpico activo. En un paciente en remisión, C3 y C4 son normales.
✅ **Eritrocitos Dismórficos:** Indican hematuria de origen **glomerular** (se deforman al pasar por la membrana basal rota).
✅ **Manejo Inicial Inductor (Clases III y IV):** Corticoides a altas dosis (Metilprednisolona IV) + Ciclofosfamida o Micofenolato Mofetilo. (El Micofenolato se prefiere en mujeres jóvenes por menor riesgo de falla ovárica que la ciclofosfamida).

Referencias
• KDIGO Clinical Practice Guideline for the Management of Glomerular Diseases.
• EULAR/ERA-EDTA recommendations for the management of lupus nephritis.
• Harrison's Principles of Internal Medicine.`,
  },
  {
    id: "ucc-conv-2025-06-21-45",
    university: "UCC",
    examArea: "Reumatología / Cristales / Urgencias",
    topic: "Reumatología",
    difficulty: "easy",
    tags: ["ucc", "convocatoria", "2025_06_21", "reumatologia", "gota", "hiperuricemia"],
    statement:
      "Hombre de 55 años con antecedente de hipertensión en hidroclorotiazida consulta por dolor intenso, hinchazón y eritema en primera articulación metatarsofalángica derecha de 24 horas de evolución. Signos vitales: temperatura 37.5 °C, resto normal. Examen: articulación I MCF derecha caliente, eritematosa, muy dolorosa a la mínima palpación. Ácido úrico sérico 9.2 mg/dL. No hay herida ni trauma. ¿Cuál es el manejo agudo MÁS apropiado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar alopurinol 300 mg/día de inmediato para normalizar el ácido úrico durante la crisis.",
        distractorProfile: "alopurinol_en_crisis_aguda",
        incorrectFeedback:
          "Iniciar alopurinol durante la crisis aguda puede empeorar o prolongar el ataque; el tratamiento agudo es antiinflamatorio.",
      },
      {
        id: "B",
        label: "B",
        text: "Aspirina en dosis altas como antiinflamatorio de primera línea.",
        distractorProfile: "aspirina_gota",
        incorrectFeedback:
          "La aspirina en dosis bajas-moderadas puede reducir la excreción urinaria de ácido úrico y empeorar la gota; se prefieren AINE, colchicina o esteroides.",
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar colchicina en dosis apropiada, AINE o prednisolona oral según contraindicaciones (función renal, comorbilidades).",
      },
      {
        id: "D",
        label: "D",
        text: "Artrocentesis no está indicada y debe evitarse en toda monoartritis aguda.",
        distractorProfile: "evitar_artrocentesis_monoartritis",
        incorrectFeedback:
          "La artrocentesis puede confirmar cristales de urato monosódico y descartar artritis séptica; no está contraindicada, aunque el manejo antiinflamatorio es prioritario.",
      },
    ],
    correctOptionId: "C",
    explanation:
      "Crisis aguda de gota en I MCF: colchicina, AINE o corticoide oral/intraarticular según contraindicaciones. No iniciar alopurinol en la crisis. La aspirina en dosis analgésicas habituales no es primera línea.\n\nEl objetivo inmediato es frenar la inflamación. Colchicina en dosis bajas (1 mg y 0.5 mg una hora después), AINE en dosis plenas o prednisolona oral son igual de eficaces; se elige según la función renal, el riesgo gastrointestinal o cardiovascular y la diabetes.",
    keyPoints: [
      "Gota aguda: colchicina, AINE o esteroide; no alopurinol en crisis.",
      "Evitar aspirina para tratar crisis de gota.",
      "Alopurinol se inicia tras resolución de la crisis si hay indicación.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nCrisis aguda de gota = antiinflamatorio (colchicina, AINE o corticoide). NO iniciar alopurinol durante la crisis.\n\n### ¿Qué está ocurriendo realmente?\nLos cristales de urato monosódico se depositan en la articulación (típicamente la primera metatarsofalángica, 'podagra') y activan el inflamasoma, con dolor, calor y eritema intensos. La hidroclorotiazida reduce la excreción renal de ácido úrico y es un desencadenante clásico.\n\n### ¿Por qué la opción C es la respuesta correcta?\nEl objetivo inmediato es frenar la inflamación. Colchicina en dosis bajas (1 mg y 0.5 mg una hora después), AINE en dosis plenas o prednisolona oral son igual de eficaces; se elige según la función renal, el riesgo gastrointestinal o cardiovascular y la diabetes.\n\n### ¿Por qué fallan las otras opciones?\n• Opción A: Iniciar alopurinol durante la crisis aguda puede empeorar o prolongar el ataque; el tratamiento agudo es antiinflamatorio.\n• Opción B: La aspirina en dosis bajas-moderadas puede reducir la excreción urinaria de ácido úrico y empeorar la gota; se prefieren AINE, colchicina o esteroides.\n• Opción D: La artrocentesis puede confirmar cristales de urato monosódico y descartar artritis séptica; no está contraindicada, aunque el manejo antiinflamatorio es prioritario.\n\n### La trampa del examen\nIniciar alopurinol en plena crisis: los cambios bruscos del ácido úrico movilizan cristales y prolongan o empeoran el ataque. Si el paciente ya lo tomaba, no se suspende.\n\n### Perlas de examen\n• El diagnóstico de certeza son los cristales con forma de aguja y birrefringencia negativa en el líquido sinovial.\n• El ácido úrico puede estar normal durante la crisis.\n• El alopurinol se inicia 2-4 semanas después, con colchicina profiláctica, buscando un ácido úrico < 6 mg/dL; cambiar la tiazida por losartán ayuda.",
  },
  {
    id: "ucc-conv-2025-06-21-46",
    university: "UCC",
    examArea: "Reumatología / Infectología / Urgencias",
    topic: "Reumatología",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "reumatologia", "artritis_septica", "monoartritis"],
    statement:
      "Hombre de 58 años, con diabetes mellitus, consulta por monoartritis aguda de rodilla derecha de 2 días: dolor intenso, incapacidad para la marcha, fiebre 38.8 °C. Signos vitales: PA 110/70 mmHg, FC 105 lpm. Rodilla: aumento de volumen importante, calor, eritema, dolor a mínimo movimiento. Leucocitos 18500/mm³, PCR 12 mg/dL. Radiografía de rodilla: aumento de partes blandas, sin fractura. ¿Cuál es la conducta MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar colchicina y alopurinol empíricamente por probable gota.",
        distractorProfile: "gota_sin_descartar_septica",
        incorrectFeedback:
          "Monoartritis febril con leucocitosis en diabético es artritis séptica hasta demostrar lo contrario; tratar como gota retrasa ATB y drenaje.",
      },
      {
        id: "B",
        label: "B",
        text: "Artrocentesis diagnóstica de urgencia, iniciar antibiótico empírico intravenoso tras obtener muestra y drenaje articular (artroscopia o lavado abierto según respuesta).",
      },
      {
        id: "C",
        label: "C",
        text: "Observación con AINE y control ambulatorio en 48 horas si no mejora.",
        distractorProfile: "observacion_artritis_septica",
        incorrectFeedback:
          "La artritis séptica es emergencia; el retraso en drenaje y ATB destruye cartílago en horas y aumenta mortalidad.",
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar metotrexato y prednisolona por sospecha de artritis reumatoide de inicio agudo.",
        distractorProfile: "inmunosupresion_artritis_septica",
        incorrectFeedback:
          "La inmunosupresión en artritis séptica no tratada es catastrófica; el cuadro febril monoarticular requiere artrocentesis y ATB.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "Monoartritis aguda febril en paciente diabético: artritis séptica hasta probar lo contrario. Artrocentesis urgente (Gram, cultivo, cristales), ATB IV empírico (antiestafilocócico según contexto) y drenaje articular.\n\nLa artrocentesis es diagnóstica (leucocitos > 50.000 con predominio de neutrófilos, Gram, cultivo y cristales) y se hace antes del antibiótico. Luego se inicia antibiótico IV empírico (cubriendo S. aureus, con vancomicina si hay riesgo de SAMR, más una cefalosporina de 3.ª generación si hay riesgo de gramnegativos) y se drena la articulación con punciones repetidas, artroscopia o cirugía.",
    keyPoints: [
      "Monoartritis febril = séptica hasta demostrar lo contrario.",
      "Artrocentesis urgente antes/durante ATB.",
      "Drenaje + ATB IV; no AINE ambulatorio ni inmunosupresores.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nMonoartritis aguda con fiebre en un diabético = artritis séptica hasta demostrar lo contrario: artrocentesis urgente, antibiótico IV y drenaje.\n\n### ¿Qué está ocurriendo realmente?\nLas bacterias (sobre todo S. aureus) llegan a la articulación por vía hematógena y producen pus. Las enzimas bacterianas y de los neutrófilos destruyen el cartílago en pocos días. La diabetes, la edad, la artritis previa y las prótesis aumentan el riesgo.\n\n### ¿Por qué la opción B es la respuesta correcta?\nLa artrocentesis es diagnóstica (leucocitos > 50.000 con predominio de neutrófilos, Gram, cultivo y cristales) y se hace antes del antibiótico. Luego se inicia antibiótico IV empírico (cubriendo S. aureus, con vancomicina si hay riesgo de SAMR, más una cefalosporina de 3.ª generación si hay riesgo de gramnegativos) y se drena la articulación con punciones repetidas, artroscopia o cirugía.\n\n### ¿Por qué fallan las otras opciones?\n• Opción A: Monoartritis febril con leucocitosis en diabético es artritis séptica hasta demostrar lo contrario; tratar como gota retrasa ATB y drenaje.\n• Opción C: La artritis séptica es emergencia; el retraso en drenaje y ATB destruye cartílago en horas y aumenta mortalidad.\n• Opción D: La inmunosupresión en artritis séptica no tratada es catastrófica; el cuadro febril monoarticular requiere artrocentesis y ATB.\n\n### La trampa del examen\nAtribuir la monoartritis a gota y dar colchicina sin puncionar. La gota y la artritis séptica pueden coexistir, y solo el líquido sinovial las diferencia.\n\n### Perlas de examen\n• La rodilla es la articulación más afectada.\n• En jóvenes sexualmente activos pensar en gonococo (poliartralgias, tenosinovitis, pústulas).\n• Los hemocultivos son positivos en cerca de la mitad de los casos; tomarlos siempre.",
  },
  {
    id: "ucc-conv-2025-06-21-47",
    university: "UCC",
    examArea: "Medicina Interna / Nefrología / Bioquímica",
    topic: "Medicina Interna",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "bioquimica", "acidosis_metabolica", "brecha_anionica"],
    statement:
      "Hombre de 45 años con diabetes mellitus tipo 2 mal controlada consulta a urgencias por náuseas, vómitos y respiración profunda de 12 horas. Signos vitales: PA 105/65 mmHg, FC 110 lpm, FR 28 rpm. Examen: deshidratación moderada, aliento cetósico. Gases arteriales: pH 7.18, PaCO₂ 28 mmHg, HCO₃⁻ 10 mEq/L. Sodio 132 mEq/L, potasio 5.2 mEq/L, cloro 100 mEq/L, glucosa 420 mg/dL. Brecha aniónica calculada: 22 mEq/L. ¿Cuál es el mecanismo MÁS probable de la acidosis metabólica y la conducta inicial MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Acidosis hiperclorémica por pérdida de bicarbonato; reponer bicarbonato IV como tratamiento principal.",
        distractorProfile: "bicarbonato_acidosis_hipercloremica",
        incorrectFeedback:
          "La brecha aniónica elevada (22) indica acidosis con gap aumentado (MUDPILES), no acidosis hiperclorémica normal gap.",
      },
      {
        id: "B",
        label: "B",
        text: "Cetoacidosis diabética por acumulación de cetonas; iniciar reanimación con solución salina al 0.9% y evaluar potasio antes de insulina intravenosa.",
      },
      {
        id: "C",
        label: "C",
        text: "Acidosis láctica por sepsis; iniciar antibióticos empíricos sin considerar la hiperglucemia.",
        distractorProfile: "lactica_sin_integrar_dm",
        incorrectFeedback:
          "Aliento cetósico, glucosa 420 y brecha aniónica en contexto de DM apuntan primero a CAD; no hay datos de sepsis como causa principal.",
      },
      {
        id: "D",
        label: "D",
        text: "Intoxicación por metanol; iniciar etanol empírico sin medir osmolalidad.",
        distractorProfile: "metanol_sin_evidencia",
        incorrectFeedback:
          "La intoxicación por metanol es posible con gap aumentado, pero aliento cetósico e hiperglucemia extrema orientan a CAD como diagnóstico principal.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "Diabético con hiperglucemia (420 mg/dL), respiración de Kussmaul, aliento cetósico y **acidosis metabólica con brecha aniónica elevada**: **cetoacidosis diabética**.\n- **Brecha aniónica** = Na − (Cl + HCO₃) = 132 − (100 + 10) = **22** (normal 8–12). Una brecha alta indica ácidos no medidos: aquí, los cuerpos cetónicos.\n- La PaCO₂ de 28 es la compensación respiratoria esperada.\n\nManejo, en orden:\n1. **Solución salina 0,9 %**: 15–20 mL/kg en la primera hora; es el pilar inicial.\n2. **Potasio**: aunque está en 5,2, el potasio corporal total está bajo. Se inicia la insulina si el K es de 3,3 o más; si es menor de 3,3 se repone primero.\n3. **Insulina regular IV** a 0,1 U/kg/h.\n4. Agregar **dextrosa** cuando la glucosa baje a unos 200–250 mg/dL, y seguir la insulina hasta cerrar la brecha aniónica.\n5. **Bicarbonato** solo si el pH es menor de 6,9.\n\n**TRAMPA DEL EXAMEN:** Tratar la acidosis con bicarbonato. En la cetoacidosis se corrige con líquidos e insulina, que frenan la producción de cetonas.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en la cetoacidosis piense en el orden: líquidos, potasio, insulina. La glucosa baja rápido; lo que importa es cerrar la brecha aniónica.",
    keyPoints: [
      "Brecha aniónica >12 → acidosis con gap (CAD, lactato, tóxicos).",
      "CAD: cetosis + hiperglucemia + aliento cetósico.",
      "Volumen primero; insulina cuando K⁺ seguro.",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-48",
    university: "UCC",
    examArea: "Medicina Interna / Cardiología / Hepatología",
    topic: "Medicina Interna",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "bioquimica", "enzimas_cardiacas", "hepatitis"],
    statement:
      "Hombre de 52 años consulta por dolor epigástrico y en hipocondrio derecho de 2 días, náuseas y orina oscura. Refiere consumo de alcohol en exceso el fin de semana previo. Signos vitales: PA 125/80 mmHg, FC 88 lpm. Examen: ictericia leve, hepatomegalia dolorosa, sin soplos. ECG: ritmo sinusal sin cambios isquémicos agudos. Laboratorios: AST 980 U/L, ALT 850 U/L, bilirrubina total 4.2 mg/dL, fosfatasa alcalina 180 U/L, troponina I <0.01 ng/mL, CK total 320 U/L (CK-MB 2%). ¿Cuál es la interpretación MÁS apropiada y la conducta inicial?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Infarto agudo de miocardio con elevación de transaminasas por shock hepático; iniciar anticoagulación plena y cateterismo urgente.",
        distractorProfile: "iam_por_ast_alt",
        incorrectFeedback:
          "Troponina negativa y ECG sin isquemia; AST/ALT muy elevadas con ictericia y contexto de alcohol orientan a hepatitis aguda, no IAM.",
      },
      {
        id: "B",
        label: "B",
        text: "Hepatitis aguda probablemente tóxica/alcoholica; manejo de soporte, suspender hepatotóxicos, evaluar gravedad (INR, encefalopatía) y considerar estudio de virus hepatotropos según protocolo.",
      },
      {
        id: "C",
        label: "C",
        text: "Embolia pulmonar masiva; solicitar angio-TAC de tórax de inmediato.",
        distractorProfile: "tep_por_transaminasas",
        incorrectFeedback:
          "No hay disnea súbita, hipoxemia ni datos de TEP; el cuadro es abdominal-hepático con ictericia.",
      },
      {
        id: "D",
        label: "D",
        text: "Rabdomiolisis primaria; iniciar bicarbonato y diálisis de urgencia.",
        distractorProfile: "rabdomiolisis_sin_ck_alta",
        incorrectFeedback:
          "CK total modesta y relación CK-MB baja no sugieren rabdomiolisis masiva; el patrón hepático (AST/ALT >> CK) es típico de lesión hepatocelular.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "El cuadro es una **lesión hepatocelular aguda** (hepatitis aguda), probablemente tóxica por alcohol, aunque hay que descartar otras causas. Lo que lo define:\n\n- **Transaminasas muy elevadas** (AST 980, ALT 850) con ictericia y hepatomegalia dolorosa: patrón hepatocelular.\n- **Troponina negativa y ECG sin isquemia**: descartan un infarto como causa del dolor epigástrico.\n- **CK apenas elevada** con transaminasas mucho más altas que la CK: no es rabdomiólisis.\n\nEl manejo inicial es de soporte: suspender el alcohol y cualquier hepatotóxico, hidratar, y evaluar la gravedad (INR, encefalopatía, bilirrubina, función renal). Se completa el estudio etiológico con serologías de virus hepatotropos (A, B, C, E) y niveles de acetaminofén si hay duda de ingesta.\n\n**TRAMPA DEL EXAMEN:** El dolor epigástrico en un hombre de 52 años tienta a pensar en infarto inferior. Pero con troponina negativa, ECG normal y transaminasas en cientos con ictericia, el órgano enfermo es el hígado.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., cuando vea transaminasas por encima de 500 con ictericia, piense primero en el hígado: tóxicos, virus o isquemia. Lo que define si el paciente está grave no son las transaminasas, sino el INR y la encefalopatía: esos dos datos le dicen si está ante una hepatitis aguda o una falla hepática.",
    keyPoints: [
      "AST/ALT >> CK + ictericia → hepatocelular, no IAM.",
      "Troponina y ECG descartan SCA en este caso.",
      "Evaluar gravedad hepática (INR, encefalopatía).",
    ],
  },
  {
    id: "ucc-conv-2025-06-21-49",
    university: "UCC",
    examArea: "Medicina Interna / Nefrología / Cardiología",
    topic: "Medicina Interna",
    difficulty: "medium",
    tags: ["ucc", "convocatoria", "2025_06_21", "bioquimica", "hiperkalemia", "ecg"],
    statement:
      "Mujer de 70 años con insuficiencia renal crónica estadio 4 (creatinina basal 3.8 mg/dL) en tratamiento con enalapril y espironolactona consulta por debilidad generalizada y palpitaciones. Signos vitales: PA 130/75 mmHg, FC 52 lpm. ECG: ondas T simétricas y acuminadas en precordiales, ensanchamiento del QRS a 130 ms, ondas P aplanadas. Potasio sérico 6.8 mEq/L. ¿Cuál es la conducta inmediata MÁS apropiada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Administrar gluconato de calcio al 10% intravenoso de inmediato para estabilización de membrana miocárdica.",
      },
      {
        id: "B",
        label: "B",
        text: "Iniciar insulina regular con dextrosa al 50% como primera medida sin calcio.",
        distractorProfile: "insulina_antes_calcio_ecg_toxico",
        incorrectFeedback:
          "Con cambios ECG por hiperkalemia (T acuminadas, QRS ancho), el calcio IV estabiliza el miocardio en minutos; la insulina baja K⁺ pero tarda más.",
      },
      {
        id: "C",
        label: "C",
        text: "Suspender enalapril y espironolactona y dar de alta con dieta baja en potasio sin otras medidas.",
        distractorProfile: "alta_hiperkalemia_ecg",
        incorrectFeedback:
          "K⁺ 6.8 con ECG tóxico es emergencia; suspender fármacos no basta y el alta es insegura.",
      },
      {
        id: "D",
        label: "D",
        text: "Administrar bicarbonato de sodio como única medida en paciente con pH arterial normal.",
        distractorProfile: "bicarbonato_monoterapia",
        incorrectFeedback:
          "El bicarbonato es adyuvante si hay acidosis; no sustituye calcio ni medidas de shift/eliminación en hiperkalemia con ECG alterado.",
      },
    ],
    correctOptionId: "A",
    explanation:
      "Hiperkalemia moderada-severa (6.8 mEq/L) con cambios ECG (T acuminadas, QRS ancho): gluconato de calcio IV primero para estabilizar miocardio; luego insulina + dextrosa, beta-agonista, resinas o diálisis según contexto; suspender IECA/espironolactona.\n\nEl calcio no baja el potasio, pero estabiliza la membrana del miocardio en 1-3 minutos y protege de la arritmia mientras actúan las demás medidas. Después: insulina regular + dextrosa y salbutamol nebulizado (mueven el K a la célula), y eliminación con diuréticos, quelantes (patiromer, ciclosilicato de zirconio) o diálisis. Se suspenden el IECA y la espironolactona.",
    keyPoints: [
      "Hiperkalemia + ECG tóxico → calcio IV primero.",
      "Insulina + dextrosa = shift intracelular (segundo paso).",
      "Diálisis si ERC avanzada o refractaria.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nHiperkalemia con cambios en el ECG (QRS ancho, T picudas) = gluconato de calcio IV PRIMERO. Luego se mete el potasio a la célula y se elimina.\n\n### ¿Qué está ocurriendo realmente?\nLa enfermedad renal crónica avanzada reduce la excreción de potasio; el enalapril y la espironolactona bloquean la aldosterona y la empeoran. El potasio alto despolariza parcialmente las células miocárdicas: T picudas, P aplanadas, QRS ancho y bradicardia. El siguiente paso puede ser un patrón sinusoidal y el paro.\n\n### ¿Por qué la opción A es la respuesta correcta?\nEl calcio no baja el potasio, pero estabiliza la membrana del miocardio en 1-3 minutos y protege de la arritmia mientras actúan las demás medidas. Después: insulina regular + dextrosa y salbutamol nebulizado (mueven el K a la célula), y eliminación con diuréticos, quelantes (patiromer, ciclosilicato de zirconio) o diálisis. Se suspenden el IECA y la espironolactona.\n\n### ¿Por qué fallan las otras opciones?\n• Opción B: Con cambios ECG por hiperkalemia (T acuminadas, QRS ancho), el calcio IV estabiliza el miocardio en minutos; la insulina baja K⁺ pero tarda más.\n• Opción C: K⁺ 6.8 con ECG tóxico es emergencia; suspender fármacos no basta y el alta es insegura.\n• Opción D: El bicarbonato es adyuvante si hay acidosis; no sustituye calcio ni medidas de shift/eliminación en hiperkalemia con ECG alterado.\n\n### La trampa del examen\nEmpezar por la insulina con dextrosa: tarda 15-30 minutos en actuar, y en ese tiempo puede aparecer una arritmia fatal.\n\n### Perlas de examen\n• Cambios del ECG por orden: T picudas → P aplanada y PR largo → QRS ancho → patrón sinusoidal → FV o asistolia.\n• Repetir el calcio si el ECG no mejora en 5-10 minutos.\n• El bicarbonato sirve sobre todo si hay acidosis metabólica.",
  },
  {
    id: "ucc-conv-2025-06-21-50",
    university: "UCC",
    examArea: "Medicina Interna / Endocrinología / Nefrología",
    topic: "Medicina Interna",
    difficulty: "hard",
    tags: ["ucc", "convocatoria", "2025_06_21", "bioquimica", "hipercalcemia", "malignidad"],
    statement:
      "Mujer de 64 años con antecedente de tabaquismo consulta por astenia, poliuria, polidipsia, estreñimiento y confusión leve de 3 semanas. Signos vitales: PA 145/90 mmHg, FC 98 lpm. Examen: deshidratación leve, no masas palpables cervicales. Laboratorios: calcio sérico corregido por albúmina 14.2 mg/dL, fosfato 2.0 mg/dL, PTH <5 pg/mL (suprimida), creatinina 1.8 mg/dL, albumina 3.5 g/dL. ECG: intervalo QT acortado. ¿Cuál es la causa MÁS probable y el manejo inicial MÁS apropiado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Hiperparatiroidismo primario; programar paratiroidectomía electiva ambulatoria.",
        distractorProfile: "hpt_primario_ptH_baja",
        incorrectFeedback:
          "En hiperparatiroidismo primario la PTH está elevada o inapropiadamente normal; aquí la PTH está suprimida.",
      },
      {
        id: "B",
        label: "B",
        text: "Hipercalcemia por malignidad (PTHrP u osteólisis); iniciar hidratación intravenosa con solución salina al 0.9% agresiva y considerar bifosfonato intravenoso tras reanimación.",
      },
      {
        id: "C",
        label: "C",
        text: "Intoxicación por vitamina D; iniciar diuréticos tiazídicos para aumentar excreción de calcio.",
        distractorProfile: "tiazidas_hipercalcemia",
        incorrectFeedback:
          "Las tiazidas reducen excreción urinaria de calcio y empeoran la hipercalcemia; están contraindicadas.",
      },
      {
        id: "D",
        label: "D",
        text: "Hipocalcemia por error de laboratorio; repetir calcio en 6 meses.",
        distractorProfile: "negar_hipercalcemia_sintomatica",
        incorrectFeedback:
          "Calcio 14.2 mg/dL con síntomas neurológicos, poliuria y QT acortado confirma hipercalcemia severa sintomática; requiere tratamiento urgente.",
      },
    ],
    correctOptionId: "B",
    explanation:
      "Hipercalcemia severa (Ca corregido 14.2) con PTH suprimida: causa no paratiroidea, más probable malignidad (PTHrP en tabaquista). Manejo: hidratación IV agresiva con SF 0.9%, luego bifosfonato IV (zoledronato); buscar neoplasia.\n\nLa solución salina IV corrige la deshidratación y aumenta la excreción renal de calcio. El bifosfonato IV (ácido zoledrónico) inhibe la resorción ósea y su efecto aparece en 2-4 días; la calcitonina actúa en horas como puente. Se busca la neoplasia de base.",
    keyPoints: [
      "PTH suprimida + hipercalcemia → pensar malignidad o vitamina D.",
      "Tratamiento agudo: SF 0.9% IV + bifosfonato.",
      "Tiazidas empeoran hipercalcemia; no usar.",
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\n\nLa clave es:\nHipercalcemia grave (> 14 mg/dL) con PTH suprimida = causa no paratiroidea, casi siempre cáncer. Manejo: salina 0.9% IV + bifosfonato IV (y calcitonina si urge).\n\n### ¿Qué está ocurriendo realmente?\nCon la PTH suprimida, el calcio viene de otra fuente: PTHrP secretada por el tumor (carcinoma escamoso de pulmón en un fumador), metástasis óseas líticas, mieloma o exceso de vitamina D. La hipercalcemia produce poliuria (diabetes insípida nefrogénica), deshidratación, estreñimiento, confusión y QT corto; la deshidratación empeora el calcio, formando un círculo vicioso.\n\n### ¿Por qué la opción B es la respuesta correcta?\nLa solución salina IV corrige la deshidratación y aumenta la excreción renal de calcio. El bifosfonato IV (ácido zoledrónico) inhibe la resorción ósea y su efecto aparece en 2-4 días; la calcitonina actúa en horas como puente. Se busca la neoplasia de base.\n\n### ¿Por qué fallan las otras opciones?\n• Opción A: En hiperparatiroidismo primario la PTH está elevada o inapropiadamente normal; aquí la PTH está suprimida.\n• Opción C: Las tiazidas reducen excreción urinaria de calcio y empeoran la hipercalcemia; están contraindicadas.\n• Opción D: Calcio 14.2 mg/dL con síntomas neurológicos, poliuria y QT acortado confirma hipercalcemia severa sintomática; requiere tratamiento urgente.\n\n### La trampa del examen\nPensar en hiperparatiroidismo primario: en él la PTH está alta o inapropiadamente normal y el calcio suele ser < 12 mg/dL.\n\n### Perlas de examen\n• Hipercalcemia + PTH alta = hiperparatiroidismo; + PTH baja = cáncer, vitamina D, granulomatosis.\n• Las tiazidas AUMENTAN el calcio; están contraindicadas.\n• Furosemida solo si hay sobrecarga de volumen, después de hidratar.",
  },
];
