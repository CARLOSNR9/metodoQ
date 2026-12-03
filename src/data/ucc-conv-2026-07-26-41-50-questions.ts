import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UCC — Edición #4 (26 jul 2026) · Preguntas #41–#50.
 */
export const UCC_CONV_2026_07_26_41_50_QUESTIONS: TrainingQuestion[] = [
  {
    "id": "ucc-conv-2026-07-26-41",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - INFECTOLOGÍA / CARDIOLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 68 años, a quien se le realizó un reemplazo valvular aórtico con prótesis mecánica hace 4 meses debido a una estenosis aórtica degenerativa severa. Ingresa por un cuadro de 2 semanas de fiebre intermitente (38.5°C), astenia y escalofríos. Al examen físico se ausculta un nuevo soplo diastólico regurgitante en el foco aórtico. El ecocardiograma transesofágico evidencia una vegetación de 10 mm adherida al anillo de la prótesis, con dehiscencia parcial de la misma. Se toman tres sets de hemocultivos que resultan positivos a las 18 horas para *Staphylococcus epidermidis* (Estafilococo Coagulasa Negativo). ¿Cuál es el régimen antibiótico intravenoso empírico/definitivo MÁS apropiado según las guías de la AHA/ESC para esta entidad específica?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Vancomicina más Ceftriaxona en infusión continua durante 6 semanas.",
        "incorrectFeedback": "La ceftriaxona no tiene actividad contra estafilococos coagulasa negativos meticilino-resistentes y esta combinación omite la rifampicina, el único fármaco capaz de penetrar el biofilm sobre la prótesis. El régimen recomendado es vancomicina + rifampicina (≥ 6 semanas) + gentamicina (2 semanas)."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Oxacilina a dosis altas asociada a Gentamicina durante las primeras 2 semanas.",
        "incorrectFeedback": "Los estafilococos coagulasa negativos de la endocarditis protésica temprana son de adquisición nosocomial y se asumen meticilino-resistentes, por lo que la oxacilina no es adecuada como tratamiento empírico. Además falta la rifampicina para erradicar el biofilm protésico."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Vancomicina combinada con Rifampicina y Gentamicina."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Daptomicina en monoterapia a dosis altas (10 mg/kg) para penetrar el tejido protésico.",
        "incorrectFeedback": "La daptomicina es una alternativa en algunos casos, pero en monoterapia no es el estándar en la endocarditis sobre válvula protésica por estafilococo. Las guías AHA/ESC exigen terapia combinada con rifampicina (activa contra el biofilm) y gentamicina."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa la endocarditis protésica.\n\nLa clave no es la oxacilina.\nLa clave es:\nEndocarditis de válvula protésica por estafilococo coagulasa negativo = vancomicina + rifampicina (6 semanas o más) + gentamicina (2 semanas).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Prótesis mecánica de 4 meses.\n- Fiebre.\n- Soplo nuevo.\n- Vegetación con dehiscencia.\n- S. epidermidis.\n\nEsto corresponde a:\nEndocarditis protésica temprana.\n\nRecordemos el manejo:\n• S. epidermidis suele ser resistente a meticilina.\n• Rifampicina: penetra la biopelícula.\n• Gentamicina 2 semanas.\n• Dehiscencia: cirugía.\n\nPor lo tanto:\nVancomicina, rifampicina y gentamicina.\n\n¿Por qué la opción C es la respuesta correcta?\nCubre y penetra la biopelícula.\n\n¿Por qué fallan las otras opciones?\n- Opción A: sin rifampicina.\n- Opción B: suele ser resistente.\n- Opción D: no es la primera línea.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"S. epidermidis = contaminante.\"\nPero el examen exige priorizar:\nLa prótesis.\nEl dato decisivo es:\nTres hemocultivos positivos.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Hemocultivos.\n2. Eco transesofágico.\n3. Antibióticos.\n4. Cirugía si hay dehiscencia.\n5. 6 semanas.\n\nPerlas de examen\n✅ Rifampicina.\n✅ Biopelícula.\n✅ Vancomicina.\n✅ Gentamicina.\n✅ Cirugía.\n\nReferencias\n• ESC Guidelines for Infective Endocarditis (2023).\n• AHA Scientific Statement: Infective Endocarditis in Adults (2015).\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
    "correctOptionId": "C",
    "explanation": "El paciente cursa con una **Endocarditis de Válvula Protésica Temprana** (ocurrida dentro del primer año post-cirugía). El agente etiológico dominante en este escenario son los Estafilococos Coagulasa Negativos (como *S. epidermidis*), los cuales se asumen universalmente como meticilino-resistentes (MRSE) debido a su adquisición nosocomial. La característica letal de estas bacterias es su capacidad para formar una densa **biopelícula (biofilm)** sobre el material protésico (metal o dacrón). La Vancomicina por sí sola no logra penetrar ni esterilizar el interior del biofilm. Las guías exigen una TRIPLE TERAPIA: **Vancomicina** (como pilar base), **Rifampicina** (el único antibiótico capaz de penetrar activamente la matriz del biofilm y erradicar las bacterias adheridas) y **Gentamicina** (durante las primeras 2 semanas para generar un efecto bactericida sinérgico temprano y evitar la rápida resistencia a la rifampicina).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., esta es una receta de cocina que no admite variaciones en el examen de residencia. Si la endocarditis es en válvula NATIVA, la Rifampicina y la Gentamicina ya no se usan rutinariamente (las guías las quitaron por la nefrotoxicidad y porque en la válvula nativa no hay \"plástico\" que haga biofilm irrompible). Pero si la válvula es de \"lata o cerdo\" (Protésica o Biológica), el estafilococo se atrinchera en el material inerte. Si no das Rifampicina, la infección jamás se curará y el paciente requerirá un re-reemplazo valvular de emergencia (que este paciente ya va a necesitar de todos modos por la dehiscencia, pero necesitas esterilizar la sangre antes de que el cirujano entre).\n\n* distractorProfile: wrong_native_valve_protocol\n* incorrectFeedback: La asociación de Vancomicina con Cefalosporinas no aborda la barrera física de la biopelícula en el material protésico inerte, garantizando el fracaso terapéutico esterilizante.\n* distractorProfile: catastrophic_resistance_assumption\n* incorrectFeedback: Más del 80-90% de los S. epidermidis asociados a dispositivos médicos tempranos portan el gen mecA, haciéndolos intrínsecamente resistentes a la Oxacilina (MRSE); usarla como base es ineficaz.\n* distractorProfile: monotherapy_in_prosthetic_infection\n* incorrectFeedback: La Daptomicina es un excelente bactericida de rescate, pero en válvulas protésicas la monoterapia fracasa y promueve resistencia; si se usa daptomicina, también debe combinarse con rifampicina y/o gentamicina en escenarios de alergia a la vancomicina.",
    "keyPoints": [
      "Cuando veas: Paciente con Endocarditis de Válvula PROTÉSICA (especialmente < 1 año de la cirugía) + Cultivos positivos para Estafilococo (S. aureus o S. epidermidis).",
      "Debes pensar en: El biofilm protésico. El tratamiento médico exige la triada: Vancomicina + Rifampicina + Gentamicina. La rifampicina es el \"rompe-puertas\" de la biopelícula.",
      "Tema: Endocarditis Infecciosa / Válvula Protésica."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-42",
    "university": "UCC",
    "examArea": "PEDIATRÍA - GASTROENTEROLOGÍA / REUMATOLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un niño de 7 años es llevado a urgencias por presentar episodios de dolor abdominal intenso de tipo cólico paroxístico, acompañados de llanto inconsolable y vómitos biliosos. Durante su estancia en urgencias, realiza una deposición con aspecto de \"jalea de grosella\". Una ecografía abdominal reporta una imagen en \"diana\" o \"pseudoriñón\" en el flanco derecho, confirmando una invaginación intestinal (intususcepción). Al revisar sus antecedentes recientes, la madre menciona que el niño tuvo un cuadro respiratorio hace dos semanas y, desde hace 5 días, presenta un sarpullido que no pica en las nalgas y piernas, asociado a dolor y aumento de volumen en ambos tobillos. Al examen físico actual, se evidencian múltiples pápulas eritemato-violáceas palpables en miembros inferiores. ¿Cuál es la \"cabeza de invaginación\" (punto guía patológico) MÁS probable que desencadenó esta urgencia quirúrgica?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Un Divertículo de Meckel no diagnosticado.",
        "distractorProfile": "alternative_lead_point_ignoring_systemic_signs",
        "incorrectFeedback": "El divertículo de Meckel es un punto de guía anatómico clásico, pero cursa de forma aislada sin compromiso reumatológico, no justificando la púrpura palpable ni las artralgias evidentes en el examen físico."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Un hematoma submucoso intestinal secundario a Vasculitis por IgA."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Placas de Peyer hipertrofiadas secundarias a una infección por Adenovirus.",
        "distractorProfile": "infant_etiology_applied_to_older_child",
        "incorrectFeedback": "Es la causa idiopática típica del 90% de las invaginaciones en LACTANTES (de 6 a 36 meses). En un escolar de 7 años, la hipertrofia linfoide aislada es sumamente rara y no explica el exantema purpúrico."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Un linfoma de Burkitt ileocecal esporádico.",
        "distractorProfile": "oncologic_lead_point_trap",
        "incorrectFeedback": "El linfoma de Burkitt abdominal presenta masas de crecimiento ultrarrápido y puede invaginarse, pero típicamente asocia síndrome constitucional, pérdida de peso, y NO genera púrpura palpable asimétrica ni artritis reactiva."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la invaginación con punto guía.\n\nLa clave no es el divertículo de Meckel.\nLa clave es:\nInvaginación en niño mayor con púrpura palpable en piernas y artritis = vasculitis por IgA (Henoch-Schönlein): el hematoma submucoso es el punto guía.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 7 años.\n- Dolor cólico.\n- Heces en jalea.\n- Diana en eco.\n- Infección respiratoria previa.\n- Púrpura palpable.\n- Artritis de tobillos.\n\nEsto corresponde a:\nInvaginación por vasculitis por IgA.\n\nRecordemos la enfermedad:\n• Púrpura, artritis, dolor abdominal, nefritis.\n• Hematoma submucoso.\n• Invaginación ileoileal.\n• Puede no reducirse con enema.\n\nPor lo tanto:\nHematoma por IgA.\n\n¿Por qué la opción B es la respuesta correcta?\nExplica todo.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no explica la púrpura.\n- Opción C: es la causa idiopática en lactantes.\n- Opción D: no da púrpura.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Punto guía = Meckel.\"\nPero el examen exige priorizar:\nLa púrpura.\nEl dato decisivo es:\nPúrpura en las piernas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Diagnóstico.\n2. Eco.\n3. Reducción o cirugía.\n4. Evaluar riñón.\n5. Seguimiento.\n\nPerlas de examen\n✅ Púrpura palpable.\n✅ Hematoma.\n✅ Ileoileal.\n✅ Riñón.\n✅ Niño mayor.\n\nReferencias\n• EULAR/PRINTO/PReS Criteria for IgA Vasculitis (2010).\n• SHARE Recommendations for IgA Vasculitis (2019).\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "B",
    "explanation": "El paciente cursa con una **Invaginación Intestinal** (dolor cólico, jalea de grosella, masa en diana). Aunque en lactantes (menores de 2 años) la invaginación suele ser \"idiopática\" (por hipertrofia de placas de Peyer post-viral), en niños **mayores de 4 a 5 años**, una invaginación es altamente sospechosa de tener un punto guía patológico (una masa física que arrastra el intestino hacia adentro). La pista clínica suprema de la viñeta es la púrpura palpable en glúteos/piernas y la artritis de tobillos, que diagnostican de forma innegable una **Vasculitis por IgA (Púrpura de Henoch-Schönlein)**. En esta vasculitis, los depósitos de IgA en los vasos del tracto gastrointestinal generan isquemia y **hematomas submucosos** focales masivos en la pared del intestino. Uno de estos hematomas rígidos actúa como la \"cabeza de invaginación\" que el peristaltismo intenta empujar, causando el cuadro obstructivo.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., aquí te evalúan tu capacidad para unir \"dos enfermedades\" en una sola fisiopatología. La púrpura de Henoch-Schönlein a menudo da dolor abdominal cólico simple por la inflamación de los vasos, y se maneja con analgésicos o esteroides. PERO, si el dolor se vuelve de intensidad extrema, con vómito bilioso y deposición en jalea de grosella, la vasculitis hizo un hematoma tan grande que el intestino se invaginó sobre sí mismo. Un Divertículo de Meckel (Opción A) también es causa de invaginación en niños mayores, pero no explica en absoluto las manchas moradas palpables en las piernas ni la artritis de los tobillos.",
    "keyPoints": [
      "Cuando veas: Niño escolar (> 4-5 años) con Invaginación Intestinal + Presencia de Púrpura Palpable en extremidades inferiores + Artralgias.",
      "Debes pensar en: Vasculitis por IgA (Púrpura de Henoch-Schönlein) complicada. La cabeza de invaginación es un hematoma submucoso. Este escenario tiene alto riesgo de requerir reducción quirúrgica, ya que el enema neumático puede fallar o perforar el intestino isquémico.",
      "Tema: Abdomen Agudo / Vasculitis por IgA."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-43",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - ENDOCRINOLOGÍA / INFECTOLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 48 años con antecedente de Diabetes Mellitus tipo 2 de mal control (HbA1c 11.2%). Ingresa a urgencias en estado de Cetoacidosis Diabética (CAD) severa (pH 7.05, Glucosa 480 mg/dL). Durante el segundo día de hospitalización, a pesar de estar resolviendo la cetosis, el paciente se queja de un dolor facial derecho sordo y continuo. Al examen físico: edema periorbitario derecho, proptosis del ojo derecho con limitación dolorosa para los movimientos oculares (oftalmoplejía). Al inspeccionar la cavidad oral y nasal, se documenta una úlcera con una **escara negra necrótica** en el cornete nasal medio derecho y en el paladar duro ipsilateral. ¿Cuál es el enfoque terapéutico INMEDIATO Y COMBINADO de primera línea para salvar la vida de este paciente?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Iniciar Ceftriaxona más Vancomicina por sospecha de celulitis orbitaria complicada, y solicitar TAC de senos paranasales diferida.",
        "distractorProfile": "bacterial_misdiagnosis_of_fungal_emergency",
        "incorrectFeedback": "La celulitis bacteriana causa eritema y edema, pero NO produce úlceras isquémicas de aspecto necrótico/negro y progresa de forma distinta. Retrasar la cirugía en mucormicosis es invariablemente letal."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Intervención quirúrgica agresiva inmediata para desbridamiento de todo el tejido necrótico, combinada con Anfotericina B Liposomal intravenosa a dosis altas."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Iniciar terapia con Voriconazol o Fluconazol intravenoso exclusivo para bloquear la síntesis de ergosterol fúngico.",
        "distractorProfile": "wrong_antifungal_spectrum",
        "incorrectFeedback": "Los Mucorales son intrínsecamente resistentes al Fluconazol y al Voriconazol. Los únicos azoles con alguna actividad son el Posaconazol y el Isavuconazol (usados como terapia de paso tardío), pero la Anfotericina B liposomal es el gold standard de inducción aguda."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Optimizar el control glucémico con insulina en infusión y administrar Dexametasona a altas dosis para reducir el edema retroorbitario.",
        "distractorProfile": "immunosuppressive_fuel_to_the_fire",
        "incorrectFeedback": "Administrar corticosteroides a un paciente diabético con una infección fúngica invasiva rampante paralizará por completo la fagocitosis de los macrófagos y disparará la glucemia, acelerando la invasión fúngica hacia los lóbulos frontales del cerebro."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de infectología porque evalúa la mucormicosis rino-órbito-cerebral, una urgencia que mata en días si no se actúa rápido.\n\nLa clave no es tratarla como una celulitis bacteriana.\nLa clave es:\nDiabético con cetoacidosis + dolor facial + escara negra en nariz o paladar = mucormicosis: cirugía de desbridamiento y anfotericina B liposomal de inmediato.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Diabetes mal controlada con cetoacidosis grave.\n- Dolor facial derecho, edema periorbitario, proptosis y oftalmoplejía.\n- Escara negra necrótica en el cornete medio y en el paladar.\n\nEsto corresponde a:\nMucormicosis rino-órbito-cerebral.\n\nRecordemos la enfermedad:\n• La causan hongos del orden Mucorales (Rhizopus, Mucor).\n• Crecen en ambientes con glucosa alta, acidosis y hierro libre: por eso la cetoacidosis es el gran factor de riesgo.\n• Invaden los vasos sanguíneos y producen trombosis e infartos de los tejidos: escaras negras.\n• Avanzan rápido desde la nariz hacia la órbita y el cerebro.\n\nPor lo tanto:\nSe hace desbridamiento quirúrgico agresivo de todo el tejido necrótico (a veces repetido), se inicia anfotericina B liposomal IV en dosis altas y se corrige la cetoacidosis y la hiperglucemia. El posaconazol o el isavuconazol se usan como continuación o alternativa.\n\n¿Por qué la opción B es la respuesta correcta?\nLa combinación de cirugía inmediata y anfotericina B liposomal, junto con la corrección del trastorno metabólico, es lo único que mejora la supervivencia.\n\n¿Por qué fallan las otras opciones?\n- Opción A (antibióticos para celulitis): la celulitis bacteriana no produce escaras negras; retrasar la cirugía en la mucormicosis es mortal.\n- Opción C (voriconazol o fluconazol): los Mucorales son resistentes a estos azoles.\n- Opción D (corticoides): empeoran la inmunidad y la hiperglucemia, y aceleran la infección.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Edema periorbitario con fiebre = celulitis orbitaria bacteriana.\"\nPero el examen exige priorizar:\nLa escara negra en un diabético con cetoacidosis.\nEl dato decisivo es:\nEscara necrótica en el cornete y el paladar.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar mucormicosis en el diabético con cetoacidosis y dolor facial.\n2. Buscar escaras en la nariz y el paladar.\n3. Tomografía o resonancia y biopsia urgente.\n4. Desbridamiento quirúrgico y anfotericina B liposomal.\n5. Corregir la cetoacidosis y la glucosa.\n\nPerlas de examen\n✅ Factor de riesgo clásico: cetoacidosis diabética.\n✅ Escara negra en nariz o paladar.\n✅ Biopsia: hifas anchas, sin septos y que se ramifican en ángulo recto.\n✅ Tratamiento: cirugía + anfotericina B liposomal.\n✅ Los Mucorales son resistentes al voriconazol.\n\nReferencias\n• ECMM/MSG ERC: Global guideline for the diagnosis and management of mucormycosis (Lancet Infect Dis, 2019).\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.\n• Harrison. Principios de medicina interna.",
    "correctOptionId": "B",
    "explanation": "El paciente presenta **Mucormicosis Rino-órbito-cerebral**, una infección fúngica oportunista angioinvasiva y letal. El hongo (del orden Mucorales, frecuentemente *Rhizopus*) tiene un tropismo extraordinario por los ambientes ricos en glucosa, hierro libre y un pH ácido (de ahí que la **Cetoacidosis Diabética** sea su caldo de cultivo perfecto). Las hifas invaden los vasos sanguíneos causando trombosis y necrosis tisular isquémica fulminante (evidenciado clínicamente como la **escara negra necrótica** en paladar o nariz y la rápida invasión hacia la órbita causando proptosis). La mortalidad es altísima si no se interviene a tiempo. Las guías exigen un manejo urgente en tres frentes simultáneos: 1) Reversión de la cetoacidosis; 2) **Desbridamiento quirúrgico emergente y mutilante** (resecando todo el tejido muerto y con trombosis hasta encontrar bordes sangrantes, a menudo requiriendo exenteración orbitaria); y 3) Terapia antifúngica sistémica con **Anfotericina B Liposomal**.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un diagnóstico que todo internista debe hacer en segundos. Si a un paciente en CAD le duele la cara y le ves una mancha negra en el paladar, tienes las horas contadas antes de que el hongo llegue al cerebro. Este hongo viaja comiéndose las arterias; por lo tanto, el tejido que ves negro ya no tiene flujo sanguíneo. Por esa razón, si solo le das Anfotericina B por la vena, el medicamento nunca llegará a la zona infectada porque las arterias están tapadas. Tienes que llamar al cirujano maxilofacial para que corte y excave todo el tejido muerto hasta llegar a la carne viva que sangra, para que allí sí pueda penetrar el antifúngico. Las azoles de rutina (Fluconazol o Voriconazol, Opción C) son completamente inútiles contra los Mucorales.",
    "keyPoints": [
      "Cuando veas: Paciente con Cetoacidosis Diabética (o neutropenia severa) + Edema facial/orbitario unilateral + Oftalmoplejía + Lesión patognomónica: Úlcera con costra/escara NEGRA en el paladar duro o la fosa nasal.",
      "Debes pensar en: Mucormicosis rino-órbito-cerebral. Tratamiento de rescate: Cirugía resectiva MÁS Anfotericina B Liposomal. Voriconazol NO tiene actividad contra Mucorales.",
      "Tema: Infecciones Oportunistas / Complicaciones CAD."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-44",
    "university": "UCC",
    "examArea": "PEDIATRÍA - URGENCIAS / NEFROLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un lactante femenino de 4 meses es traído a urgencias en ambulancia por presentar un episodio convulsivo tónico-clónico generalizado que lleva 10 minutos de duración. Los padres refieren que la niña estaba sana, pero desde hace dos días presenta diarrea acuosa leve. Debido a problemas económicos, la madre admite haber estado diluyendo la fórmula láctea en polvo con el triple de agua recomendada para que \"el tarro rindiera más\". Al ingreso: convulsión activa, paciente letárgica, afebril, con leve edema facial. La glucemia capilar es de 85 mg/dL. Se asegura la vía aérea y se extraen laboratorios de choque que reportan un **Sodio Sérico de 116 mEq/L** (Hiponatremia grave). ¿Cuál es la terapia intravenosa INMEDIATA de rescate neurológico de primera línea para detener la crisis y prevenir el daño cerebral?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Administrar un bolo rápido de 20 mL/kg de Solución Salina Normal (0.9%) seguido de fenitoína.",
        "distractorProfile": "standard_shock_fluid_error",
        "incorrectFeedback": "La paciente no está en choque hipovolémico, está edematizada por exceso de agua. Un bolo de SSN 0.9% no elevará el sodio con la rapidez necesaria para revertir el edema cerebral osmótico que está causando el estatus epiléptico."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Infundir Solución Salina al 0.45% (Hipotónica) para subir el sodio gradualmente y evitar el síndrome de desmielinización osmótica.",
        "distractorProfile": "catastrophic_hypotonic_exacerbation",
        "incorrectFeedback": "Infundir más líquidos hipotónicos agravará críticamente la intoxicación acuosa, bajando aún más el nivel sérico de sodio y garantizando un enclavamiento de amígdalas cerebelosas letal."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Administrar un bolo intravenoso de Solución Salina Hipertónica al 3% a dosis de 3 a 5 mL/kg."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Administrar Diazepam intravenoso y aplicar restricción hídrica estricta en las siguientes 24 horas.",
        "distractorProfile": "treating_symptom_not_osmolarity",
        "incorrectFeedback": "Las benzodiacepinas pueden deprimir el centro respiratorio, y las convulsiones osmolares son altamente refractarias a los anticonvulsivantes si no se alivia la presión del edema cerebral simultáneamente con la sal hipertónica."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la hiponatremia sintomática.\n\nLa clave no es la salina normal.\nLa clave es:\nHiponatremia aguda con convulsión = bolo de salina hipertónica al 3 % (3-5 mL/kg) para subir el sodio 4-6 mEq/L y detener la crisis.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 4 meses.\n- Fórmula diluida.\n- Diarrea.\n- Convulsión de 10 minutos.\n- Glucosa normal.\n- Sodio de 116.\n\nEsto corresponde a:\nHiponatremia hipotónica sintomática.\n\nRecordemos el manejo:\n• Exceso de agua libre.\n• Convulsión: salina al 3 %.\n• Meta: subir 4-6 mEq/L.\n• No más de 10-12 mEq/L en 24 horas.\n• Educar sobre la fórmula.\n\nPor lo tanto:\nSalina al 3 %.\n\n¿Por qué la opción C es la respuesta correcta?\nDetiene la convulsión.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la salina normal sube el sodio muy poco.\n- Opción B: la salina hipotónica empeora.\n- Opción D: no corrige la causa.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Convulsión = anticonvulsivante.\"\nPero el examen exige priorizar:\nEl sodio.\nEl dato decisivo es:\n116.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Glucosa.\n2. Sodio.\n3. Salina al 3 %.\n4. Controles.\n5. Educar.\n\nPerlas de examen\n✅ Fórmula diluida.\n✅ Salina al 3 %.\n✅ 4-6 mEq/L.\n✅ Máximo 10-12.\n✅ Glucosa primero.\n\nReferencias\n• European Clinical Practice Guideline on Hyponatraemia (2014).\n• Moritz ML, Ayus JC. Hyponatremia in children. Pediatr Nephrol (2010).\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "C",
    "explanation": "La paciente cursa con una **Hiponatremia Aguda Severa Sintomática** (Intoxicación hídrica por dilución excesiva de la fórmula láctea). En los lactantes que ingieren cantidades masivas de agua libre en fórmulas mal diluidas (o tés caseros), el riñón no puede excretar tanta agua, llevando a una dilución profunda del sodio sérico (116 mEq/L) y forzando el paso de agua hacia el cerebro, causando edema cerebral agudo y convulsiones. Cuando una hiponatremia es tan profunda que genera SÍNTOMAS NEUROLÓGICOS SEVEROS (convulsiones o coma), la regla estricta de \"corrección lenta\" se suspende temporalmente por el inminente riesgo de muerte por enclavamiento. La guía pediátrica y neurológica exige el rescate inmediato con un **bolo de Solución Salina Hipertónica al 3% (3 a 5 mL/kg)**. Este bolo elevará el sodio sérico rápidamente unos 2 a 4 mEq/L en minutos, lo cual es fisiológicamente suficiente para extraer agua del cerebro, reducir el edema citotóxico cerebral y detener la convulsión al instante.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., aquí el miedo a la iatrogenia (Mielinolisis Pontina Central) mata al paciente. Nos han enseñado tanto a no subir el sodio rápido, que el interno se aterroriza ante la idea de pasar Salina al 3% (Opción C). ¡Pero esta hiponatremia es AGUDA y está convulsionando! El cerebro no ha tenido tiempo de adaptarse. Si usas Solución Salina Normal al 0.9% (Opción A), que tiene mucho más sodio que la sangre de la niña, pensarías que vas a arreglarlo; pero en la intoxicación por agua, el 0.9% empeorará el cuadro porque le darás más volumen libre que no puede manejar. Las convulsiones por hiponatremia casi nunca ceden con Diazepam o Fenitoína (Opción D); el problema no es eléctrico primario, es el cerebro que está hinchado contra el cráneo.",
    "keyPoints": [
      "Cuando veas: Lactante alimentado con tés, agua pura excesiva o fórmula \"muy aguada/diluida\" + Episodio de Convulsiones afebriles / Letargia aguda + Laboratorios: Sodio sérico < 120-125 mEq/L.",
      "Debes pensar en: Intoxicación por agua (Hiponatremia dilucional sintomática). Antídoto de rescate convulsivo: Solución Salina Hipertónica al 3% (3-5 cc/kg). ¡Los anticonvulsivantes tradicionales fallan si no sacas el agua del cerebro!",
      "Tema: Urgencias Pediátricas / Trastornos del Sodio."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-45",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - GASTROENTEROLOGÍA / CIRUGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un hombre de 32 años, con diagnóstico de Colitis Ulcerativa desde hace 5 años, ingresa a hospitalización por un brote grave de su enfermedad (Criterios de Truelove-Witts severos: 12 deposiciones sanguinolentas al día, fiebre de 38°C, PCR en 70 mg/L). Se instaura tratamiento agresivo con líquidos endovenosos, heparina profiláctica y Metilprednisolona intravenosa a dosis altas (60 mg/día). Al **tercer día** de este esquema esteroideo pleno, el paciente persiste idéntico: 10 deposiciones con sangre fresca diarias, fiebre vespertina y dolor cólico intenso, sin documentarse radiológicamente megacolon tóxico. Se descarta sobreinfección por C. difficile y Citomegalovirus (CMV). Ante la refractariedad a los corticosteroides intravenosos, ¿cuál es la terapia médica de RESCATE de primera línea que debe instaurarse para evitar una colectomía total de emergencia?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Escalar la dosis de Metilprednisolona a 1 gramo diario en forma de pulsos por 3 días adicionales.",
        "distractorProfile": "toxic_steroid_overload",
        "incorrectFeedback": "No existe evidencia de que dosis superiores al equivalente de 60 mg de metilprednisolona en CU ofrezcan mayor eficacia, pero sí aumentan exponencialmente la toxicidad metabólica, riesgo de infecciones oportunistas y complicaciones cicatrizales si el paciente termina en cirugía."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Iniciar terapia de rescate biológica con Infliximab o terapia inmunosupresora intravenosa con Ciclosporina."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Administrar antibióticos de amplio espectro (Meropenem) y añadir Azatioprina vía oral.",
        "distractorProfile": "slow_acting_chronic_therapy_trap",
        "incorrectFeedback": "La Azatioprina (tiopurina) es un excelente inmunomodulador para mantenimiento a largo plazo, pero tarda de 8 a 12 semanas en iniciar su efecto clínico pleno; es totalmente inútil para apagar la inflamación mucosa hiperaguda en 24 horas."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Pasar directamente a Colectomía Subtotal de emergencia, ya que la falla al esteroide es indicación quirúrgica ineludible.",
        "distractorProfile": "premature_radical_surgery",
        "incorrectFeedback": "La colectomía es el tratamiento definitivo, pero enviar a un paciente estable sin megacolon tóxico ni perforación al quirófano sin ofrecerle la oportunidad de rescate con Infliximab o Ciclosporina le roba la posibilidad (>50% de éxito) de conservar su intestino."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa la colitis ulcerativa grave refractaria.\n\nLa clave no es subir el esteroide.\nLa clave es:\nColitis ulcerativa grave sin respuesta al día 3 de esteroides IV = rescate con infliximab o ciclosporina; colectomía si falla.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Brote grave.\n- Esteroide IV.\n- Día 3 sin mejoría.\n- Sin megacolon.\n- Sin C. difficile ni CMV.\n\nEsto corresponde a:\nColitis ulcerativa grave corticorrefractaria.\n\nRecordemos el manejo:\n• Evaluar el día 3 (criterios de Oxford).\n• Rescate: infliximab o ciclosporina.\n• Si falla en 4-7 días: colectomía.\n• No retrasar la cirugía.\n\nPor lo tanto:\nInfliximab o ciclosporina.\n\n¿Por qué la opción B es la respuesta correcta?\nEvita la colectomía.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no hay beneficio.\n- Opción C: la azatioprina es lenta.\n- Opción D: hay rescate médico primero.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Falla al esteroide = cirugía.\"\nPero el examen exige priorizar:\nEl rescate.\nEl dato decisivo es:\nDía 3 sin megacolon.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Esteroide IV.\n2. Día 3.\n3. Rescate.\n4. Evaluar.\n5. Colectomía si falla.\n\nPerlas de examen\n✅ Truelove-Witts.\n✅ Día 3.\n✅ Infliximab.\n✅ Ciclosporina.\n✅ Cirugía si falla.\n\nReferencias\n• ECCO Guidelines on Ulcerative Colitis (2022).\n• ACG Clinical Guideline: Ulcerative Colitis (2019).\n• Sleisenger y Fordtran. Enfermedades gastrointestinales y hepáticas.",
    "correctOptionId": "B",
    "explanation": "El paciente cursa con un brote de Colitis Ulcerativa Aguda Grave (CUAG) clasificado como **Corticorrefractario** (ausencia de respuesta clínica o laboratorial tras 3 a 5 días de esteroides endovenosos a dosis plenas). Las guías internacionales (ECCO y ACG) establecen un límite temporal muy estricto: no se debe mantener al paciente con esteroides inútiles más allá de 3-5 días porque se aumenta drásticamente la mortalidad quirúrgica posterior. Ante la falla del esteroide y descartando sobreinfecciones ocultas (como el CMV), el algoritmo exige saltar de inmediato a la TERAPIA MÉDICA DE RESCATE antes del bisturí. Las dos únicas opciones validadas con nivel de evidencia 1 para salvar el colon (evitar colectomía a corto plazo) son: el **Infliximab** (anticuerpo monoclonal Anti-TNF alfa, generalmente una dosis masiva de 5 mg/kg) o la **Ciclosporina intravenosa** (inhibidor de calcineurina de acción ultrarrápida).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** En gastroenterología clínica, prolongar la agonía de un brote es mala praxis. Si le diste 60 mg de Metilprednisolona por la vena y en 72 horas el colon sigue sangrando igual, ese colon no va a responder nunca al esteroide (ni aunque le subas a 1 gramo, Opción A). Retrasar la decisión solo desnutre al paciente y lo somete a infecciones nosocomiales. Aquí usas el \"botón rojo\" biológico: Infliximab IV. Si en 3 a 5 días post-Infliximab o Ciclosporina el paciente sigue sangrando, ahí sí, el gastroenterólogo levanta las manos, se rinde, y el cirujano colorrectal procede con la Colectomía (Opción D).",
    "keyPoints": [
      "Cuando veas: Paciente con Colitis Ulcerativa severa hospitalizado (Truelove-Witts grave) + Recibe Metilprednisolona o Hidrocortisona IV y llega al día 3-5 SIN mejoría (Sigue sangrando, PCR sigue alta) + Descartado CMV y C. difficile.",
      "Debes pensar en: Brote Corticorrefractario. La terapia médica de rescate que salva el colon es Infliximab o Ciclosporina IV.",
      "Tema: Enfermedad Inflamatoria Intestinal / CU."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-46",
    "university": "UCC",
    "examArea": "PEDIATRÍA - NEUMOLOGÍA / CUIDADO INTENSIVO",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Lactante masculino de 2 meses de edad, sin antecedentes de inmunización DTaP ni vacunación materna durante la gestación. Es ingresado a la Unidad de Cuidados Intensivos por un cuadro de accesos de tos sofocantes y cianozantes seguidos de estridor inspiratorio (gallo), el cual ha progresado en las últimas 24 horas a falla respiratoria franca requiriendo intubación orotraqueal y ventilación mecánica. A pesar de parámetros ventilatorios óptimos, el paciente desarrolla hipoxemia profunda, hipotensión sostenida y un ecocardiograma evidencia hipertrofia ventricular derecha con hipertensión pulmonar severa (Cor Pulmonale agudo). Los laboratorios reportan un hemograma con **Leucocitos de 110,000/mm³** (con 85% de linfocitos maduros). Con el diagnóstico de Pertussis Maligna (Tosferina severa), ¿cuál es la intervención hematológica de RESCATE VITAL demostrada para disminuir la mortalidad por fallo cardíaco derecho en este cuadro?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Transfusión masiva de concentrados plaquetarios para prevenir el sangrado alveolar intrapulmonar.",
        "distractorProfile": "wrong_hyperviscosity_component",
        "incorrectFeedback": "La falla respiratoria en la pertussis maligna no es por hemorragia alveolar sino por obstrucción isquémica leucocitaria. Transfundir plaquetas a una sangre ya hiperviscosa exacerbaría catastróficamente los microtrombos capilares y la hipertensión pulmonar."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Infusión de Inmunoglobulina G intravenosa (IGIV) combinada con pulsos de Metilprednisolona.",
        "distractorProfile": "immunomodulatory_inefficacy_in_mechanical_problem",
        "incorrectFeedback": "Aunque la IGIV se ha intentado de manera experimental para neutralizar la toxina pertussis, no actúa con la velocidad necesaria para desagregar los leucocitos estancados en los capilares pulmonares que están matando al paciente en fase aguda."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Exanguinotransfusión urgente o Leucoféresis para reducir agudamente la carga de leucocitos circulantes."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Instaurar un goteo continuo de Azitromicina intravenosa a dosis bactericidas máximas.",
        "distractorProfile": "antimicrobial_limitations_in_toxin_phase",
        "incorrectFeedback": "Los macrólidos (azitromicina) erradican la bacteria y cortan la transmisibilidad en la fase catarral temprana. En la fase paroxística grave/maligna, el daño está impulsado por la toxina pertussis ya diseminada; el antibiótico no cambia el pronóstico letal hiperagudo."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la tos ferina maligna del lactante y su tratamiento de rescate.\n\nLa clave no es el antibiótico en la fase tardía.\nLa clave es:\nTos ferina con leucocitosis extrema e hipertensión pulmonar = reducir los leucocitos con exanguinotransfusión o leucoféresis.\n\n¿Qué está ocurriendo realmente?\nEl lactante presenta:\n- 2 meses, sin vacunas ni vacunación materna.\n- Accesos de tos con cianosis y gallo inspiratorio.\n- Falla respiratoria con ventilación mecánica.\n- Hipoxemia grave, hipotensión e hipertensión pulmonar con falla del ventrículo derecho.\n- Leucocitos de 110.000 con predominio de linfocitos.\n\nEsto corresponde a:\nTos ferina maligna (forma grave de la infección por Bordetella pertussis).\n\nRecordemos la fisiopatología:\n• La toxina pertussis produce una linfocitosis muy marcada.\n• Los leucocitos se acumulan en los capilares pulmonares y los obstruyen (leucostasis).\n• Se produce hipertensión pulmonar grave y falla del ventrículo derecho.\n• Es la principal causa de muerte por tos ferina en lactantes pequeños.\n\nPor lo tanto:\nSe hace exanguinotransfusión o leucoféresis para bajar rápidamente los leucocitos, junto con soporte ventilatorio, manejo de la hipertensión pulmonar (óxido nítrico) y azitromicina. En casos refractarios se considera la oxigenación extracorpórea.\n\n¿Por qué la opción C es la respuesta correcta?\nReducir la carga de leucocitos alivia la obstrucción de los capilares pulmonares y es la intervención que ha mostrado disminuir la mortalidad en la tos ferina maligna.\n\n¿Por qué fallan las otras opciones?\n- Opción A (transfusión de plaquetas): el problema es la leucostasis, no el sangrado; las plaquetas empeorarían la viscosidad.\n- Opción B (inmunoglobulina y corticoides): no tienen la rapidez ni la eficacia probada para revertir la leucostasis.\n- Opción D (solo azitromicina): se da para erradicar la bacteria y cortar el contagio, pero no revierte el daño de la toxina en esta fase.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Infección bacteriana = el antibiótico lo resuelve.\"\nPero el examen exige priorizar:\nEl mecanismo de muerte en la tos ferina maligna.\nEl dato decisivo es:\nLeucocitosis de 110.000 con hipertensión pulmonar.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer la tos ferina grave en el lactante no vacunado.\n2. Medir los leucocitos y buscar hipertensión pulmonar.\n3. Azitromicina y soporte en UCI.\n4. Leucocitosis extrema con deterioro: exanguinotransfusión o leucoféresis.\n5. Profilaxis a los contactos y vacunación.\n\nPerlas de examen\n✅ Los lactantes menores de 3 meses tienen el mayor riesgo de muerte.\n✅ La leucocitosis mayor de 30.000-50.000 es un signo de mal pronóstico.\n✅ Antibiótico de elección: azitromicina.\n✅ La vacunación de la gestante (Tdap) protege al recién nacido.\n✅ Rescate en la forma maligna: exanguinotransfusión o leucoféresis.\n\nReferencias\n• American Academy of Pediatrics: Red Book, Pertussis.\n• Ministerio de Salud de Colombia: Lineamientos de vacunación de la gestante (Tdap).\n• Nieves D, et al. Exchange blood transfusion in the management of severe pertussis in young infants. Pediatr Infect Dis J (2013).",
    "correctOptionId": "C",
    "explanation": "El paciente cursa con **Tosferina Maligna** (Malignant Pertussis), una complicación catastrófica y frecuentemente letal en lactantes pequeños no vacunados, caracterizada por insuficiencia respiratoria severa progresiva, hipertensión pulmonar intratable y choque cardiogénico derecho. La fisiopatología detrás de la muerte no es simplemente la neumonía bacteriana, sino la **Hiperleucocitosis masiva extrema** (usualmente leucocitos > 50.000 a 100.000/mm³, producida por la Toxina Pertussis). Estos cientos de miles de linfocitos taponan físicamente los pequeños capilares arteriales del pulmón formando agregados hiperviscosos. Este taponamiento mecánico de la red vascular pulmonar dispara la resistencia pulmonar, provocando que el ventrículo derecho fracase al intentar empujar sangre (hipertensión pulmonar grave). La única medida heroica para \"destapar\" los pulmones del bebé antes del uso de ECMO es la extracción física de la masa blanca viscosa: **Exanguinotransfusión (recambio sanguíneo) o Leucoféresis de urgencia** para bajar los leucocitos por debajo de 50.000/mm³.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un escenario aterrador en las UCIs pediátricas. El médico inexperto ve 110.000 leucocitos y cree que es \"solo el reflejo de la infección\" o piensa en leucemia. En el lactante con tosferina, esta cantidad brutal de células blancas es un fango denso que estanca la sangre dentro de los pulmones. Si le das Azitromicina (Opción D), el antibiótico matará a la *Bordetella pertussis* en la garganta para que no contagie a otros, pero NO revertirá en absoluto la hiperleucocitosis reactiva ni salvará al corazón derecho del bebé que está claudicando. Tienes que lavar esa sangre mecánicamente sacándola del cuerpo y reemplazándola con sangre de banco limpia.",
    "keyPoints": [
      "Cuando veas: Lactante < 3 meses no vacunado con Tosferina (Pertussis) comprobada o clínica clara + Rápido desarrollo de Hipertensión Pulmonar, choque e hipoxemia severa + Hemograma: Leucocitos > 80.000 a 100.000/mm³.",
      "Debes pensar en: Pertussis Maligna por Hiperviscosidad leucocitaria. El tratamiento de soporte avanzado ineludible es Exanguinotransfusión o Leucoféresis para remover la masa linfocítica obstructiva de los pulmones.",
      "Tema: Infectología Pediátrica / Pertussis Maligna."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-47",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - NEUMOLOGÍA / CUIDADO INTENSIVO",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 50 años, con diagnóstico de Neumonía Viral Severa, se encuentra hospitalizado en la Unidad de Cuidados Intensivos bajo Intubación Orotraqueal y Ventilación Mecánica. Sus parámetros ventilatorios actuales están optimizados según protocolo de protección pulmonar: Volumen Corriente (Tidal) de 6 mL/kg de peso ideal, Presión Positiva al Final de la Espiración (PEEP) ajustada a 14 cmH2O, y una Fracción Inspirada de Oxígeno (FiO2) al 100%. Pese a estas medidas, sus últimos gases arteriales reportan una PaO2 de 55 mmHg (índice PaO2/FiO2 de 55), evidenciando un Síndrome de Dificultad Respiratoria Aguda (SDRA) grave refractario. La mecánica pulmonar revela una presión Plateau de 28 cmH2O. El paciente se encuentra hemodinámicamente estable. De acuerdo con el ensayo clínico multicéntrico PROSEVA, ¿cuál es la intervención de mecánica postural MÁS comprobada para reducir la mortalidad a los 28 días en este paciente?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Realizar Toracostomía con tubo de tórax bilateral profiláctica para expandir el volumen pulmonar total.",
        "distractorProfile": "invasive_iatrogenic_harm",
        "incorrectFeedback": "La colocación de tubos de tórax sin evidencia de neumotórax o derrame pleural masivo no recluta alvéolos enfermos por SDRA, sino que somete al paciente a riesgos innecesarios de hemorragia, infección y fístulas broncopleurales."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Modificar el soporte a ventilación de Alta Frecuencia Oscilatoria (VAFO) por al menos 48 horas continuas.",
        "distractorProfile": "failed_adult_trial_therapy",
        "incorrectFeedback": "Aunque la VAFO se usa en neonatos, en adultos con SDRA los grandes ensayos clínicos demostraron un aumento de la mortalidad y peores desenlaces hemodinámicos, por lo que su uso rutinario temprano está desaconsejado frente al prono."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Colocar al paciente en posición de decúbito prono durante sesiones prolongadas de al menos 16 horas al día."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Elevar la cabecera de la cama a 45 grados y aplicar fisioterapia de percusión torácica intensa cada 4 horas.",
        "distractorProfile": "mild_nursing_measure_for_vamp_prevention",
        "incorrectFeedback": "Elevar la cabecera previene la neumonía asociada al ventilador (NAV), pero no revierte el shunt intrapulmonar masivo ni recluta alvéolos atelectasiados en las zonas dependientes como lo hace la posición prona completa."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa el SDRA grave.\n\nLa clave no es la ventilación oscilatoria.\nLa clave es:\nSDRA grave con PaO2/FiO2 menor de 150 pese a ventilación protectora = posición prona por 16 horas o más al día (PROSEVA).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Neumonía viral.\n- Ventilación protectora.\n- PEEP de 14.\n- FiO2 de 100 %.\n- PaO2/FiO2 de 55.\n- Plateau de 28.\n\nEsto corresponde a:\nSDRA grave.\n\nRecordemos el manejo:\n• Volumen de 6 mL/kg.\n• Plateau menor de 30.\n• PEEP alta.\n• Prono si P/F menor de 150.\n• Bloqueo neuromuscular.\n• ECMO si falla.\n\nPor lo tanto:\nProno.\n\n¿Por qué la opción C es la respuesta correcta?\nReduce la mortalidad.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no tiene indicación.\n- Opción B: aumenta la mortalidad.\n- Opción D: no es efectivo.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hipoxemia = más presión.\"\nPero el examen exige priorizar:\nEl prono.\nEl dato decisivo es:\nP/F de 55.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Ventilación protectora.\n2. PEEP.\n3. Prono.\n4. Bloqueo.\n5. ECMO.\n\nPerlas de examen\n✅ PROSEVA.\n✅ 16 horas.\n✅ P/F menor de 150.\n✅ Sin oscilatoria.\n✅ ECMO.\n\nReferencias\n• Guérin C, et al. PROSEVA. N Engl J Med (2013).\n• ATS/ESICM/SCCM Guideline: Mechanical Ventilation in ARDS (2024).\n• Harrison. Principios de medicina interna.",
    "correctOptionId": "C",
    "explanation": "El paciente cursa con un SDRA Severo (PaO2/FiO2 < 100). Ya se ha optimizado el pilar principal de sobrevida: la ventilación mecánica protectora (Vt 6 mL/kg y Presión Meseta < 30 cmH2O). Cuando un paciente con SDRA moderado a severo (PaO2/FiO2 < 150) persiste hipoxémico tras la optimización del ventilador, la intervención con el mayor grado de evidencia médica para reducir drásticamente la mortalidad (demostrado sólidamente en el estudio PROSEVA) es la ventilación en **Decúbito Prono** (boca abajo) precoz y prolongada (idealmente **16 horas o más al día**). Fisiopatológicamente, la posición prona alivia el peso del corazón sobre los lóbulos pulmonares inferiores, recluta los alvéolos de las regiones dorsales dependientes (que están colapsados y llenos de edema por gravedad) y re-direcciona el flujo sanguíneo hacia zonas mejor ventiladas, mejorando radicalmente la relación Ventilación/Perfusión (V/Q).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un pilar de la terapia intensiva desde la pandemia de COVID-19. La posición prono no es un \"truco temporal\", es medicina basada en evidencia pura. El pulmón del ser humano tiene mucha más masa de intercambio gaseoso en la parte de atrás (dorsal) que en la de adelante (ventral). Cuando acuestas a un paciente boca arriba (supino), todo el líquido inflamatorio se va para atrás y aplasta el 60% de sus alvéolos. Al ponerlo boca abajo (prono), ese peso se libera y los alvéolos traseros se vuelven a inflar. Las terapias avanzadas como la VAFO (Alta Frecuencia Oscilatoria, Opción B) fracasaron en los ensayos clínicos (OSCAR y OSCILLATE), demostrando no solo falta de beneficio, sino que en adultos aumentaban la mortalidad hemodinámica.",
    "keyPoints": [
      "Cuando veas: Paciente en UCI con SDRA Severo (PaO2/FiO2 < 150) + Parámetros del ventilador ya optimizados (Vt bajos, PEEP alta) + Refractariedad hipoxémica continua.",
      "Debes pensar en: Posición en Decúbito Prono prolongado (>16 horas/día). Es una maniobra mecánica de cero costo farmacológico que salva vidas al reclutar los alvéolos posteriores colapsados.",
      "Tema: Cuidado Intensivo / SDRA Severo."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-48",
    "university": "UCC",
    "examArea": "PEDIATRÍA - INFECTOLOGÍA / NEUROLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un niño de 3 años, residente de estrato socioeconómico bajo con contacto familiar tosedor crónico, es llevado al hospital tras 3 semanas de apatía, febrícula intermitente, anorexia e irritabilidad. En los últimos dos días, los padres notaron que el niño presenta \"bizquera\" y mantiene el ojo derecho con el párpado cerrado (ptosis palpebral derecha y parálisis de la mirada ipsilateral). Al ingreso a urgencias convulsiona y cae en estupor profundo. Una Tomografía Computarizada (TC) de cráneo muestra un intenso realce de las cisternas basales y dilatación de los ventrículos laterales (Hidrocefalia comunicante aguda). Se le realiza punción lumbar reportando: Presión de apertura aumentada, Leucocitos 320/mm³ (90% linfocitos), Proteínas 280 mg/dL, Glucosa 15 mg/dL. Se instaura inmediatamente terapia con Isoniazida, Rifampicina, Pirazinamida y Etambutol (esquema HRZE). ¿Cuál es la terapia COADYUVANTE OBLIGATORIA demostrada para reducir el riesgo de muerte y las graves secuelas neurológicas a largo plazo?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Infusión intravenosa profiláctica de Aciclovir hasta la finalización de los cultivos virales.",
        "distractorProfile": "wrong_viral_mimic_therapy",
        "incorrectFeedback": "La encefalitis herpética cursa de forma hiperaguda (días, no semanas), con focalización bitemporal y un LCR con glucosa normal; el aciclovir no tiene impacto en el exudado fibrinoso tuberculoso de las cisternas basales."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Derivación ventriculoperitoneal inmediata antes de administrar cualquier fármaco sistémico.",
        "distractorProfile": "neurosurgical_delay_of_medical_treatment",
        "incorrectFeedback": "Aunque la hidrocefalia puede requerir drenaje externo temporal o derivación, los fármacos antituberculosos y los corticoides son los que apagan la inflamación causante de la obstrucción; retrasar la terapia médica por el bisturí resulta en progresión de la vasculitis y muerte cerebral."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Administrar Dexametasona intravenosa con desmonte progresivo a lo largo de 4 a 6 semanas."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Adicionar Estreptomicina y Amikacina intramuscular al esquema antituberculoso inicial.",
        "distractorProfile": "multi_drug_overkill_trap",
        "incorrectFeedback": "El esquema HRZE es de primera línea suficiente a menos que se confirme multidrogorresistencia (MDR). Añadir aminoglucósidos innecesarios como la estreptomicina aumenta drásticamente el riesgo de ototoxicidad (sordera irreversible) en un niño ya propenso a daño de nervios craneales."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la meningitis tuberculosa.\n\nLa clave no es el aciclovir.\nLa clave es:\nMeningitis tuberculosa = HRZE + dexametasona con desmonte por 4 a 6 semanas, porque reduce la muerte y las secuelas.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 3 años.\n- Contacto tosedor.\n- Síntomas subagudos.\n- Pares craneales.\n- Convulsión, estupor.\n- Realce basal e hidrocefalia.\n- LCR linfocitario, glucosa muy baja.\n\nEsto corresponde a:\nMeningitis tuberculosa.\n\nRecordemos la enfermedad:\n• Inicio subagudo.\n• Pares craneales.\n• Realce basal.\n• Hidrocefalia.\n• HRZE.\n• Dexametasona.\n\nPor lo tanto:\nDexametasona.\n\n¿Por qué la opción C es la respuesta correcta?\nReduce la mortalidad.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no es viral.\n- Opción B: no se retrasa el tratamiento.\n- Opción D: no es necesario.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Infección = no esteroides.\"\nPero el examen exige priorizar:\nLa dexametasona.\nEl dato decisivo es:\nMeningitis tuberculosa.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Punción.\n3. HRZE.\n4. Dexametasona.\n5. Hidrocefalia.\n\nPerlas de examen\n✅ Contacto.\n✅ Realce basal.\n✅ Glucosa baja.\n✅ Dexametasona.\n✅ HRZE.\n\nReferencias\n• WHO Guidelines: Tuberculosis in Children (2022).\n• Thwaites GE, et al. Dexamethasone for TB meningitis. N Engl J Med (2004).\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "C",
    "explanation": "El paciente cursa con un cuadro clásico y avanzado de **Meningitis Tuberculosa** (Meningitis TBC). Las pistas son implacables: curso subagudo (semanas de evolución), compromiso de la base del cerebro (que se manifiesta clínicamente como parálisis de pares craneales, en este caso el III par derecho, y radiológicamente como realce meníngeo basal), hidrocefalia secundaria (por taponamiento del drenaje del LCR con fibrina tuberculosa) y un LCR hipoglucorraquio severo con perfil linfocitario e hiperproteinorraquia marcada. En la Meningitis TBC, gran parte del daño cerebral permanente (infartos lacunares por vasculitis de base y parálisis craneales) es causado por la respuesta inflamatoria masiva del propio sistema inmune frente a la lisis de la micobacteria. Múltiples metaanálisis han demostrado que **el uso adyuvante de corticosteroides (Dexametasona o Prednisolona)** durante las primeras semanas de tratamiento es de estricto cumplimiento y OBLIGATORIO, ya que reduce la mortalidad, previene los infartos por vasculitis y disminuye la sordera/ceguera permanente residual.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un escenario que no perdona demoras. Así como en la Meningitis por Neumococo das esteroides, en la TBC cerebral es aún más crítico. El bacilo de la tuberculosis provoca una nata gruesa y pegajosa de fibrina en toda la base del cráneo (por donde salen todos los nervios del ojo y de la cara). Al darle el HRZE, el bacilo muere y explota, generando aún más inflamación que estrangula las arterias pequeñas del cerebro y ciega al niño. La Dexametasona detiene esa tormenta, derrite el exudado y previene la hidrocefalia isquémica. Solo ten cuidado de no ponerla en Meningitis Criptocócica (hongos), ahí sí está prohibida.",
    "keyPoints": [
      "Cuando veas: Niño o adulto con cuadro subagudo (semanas) de alteración del sensorio, febrícula y Parálisis de Pares Craneales (ej. ptosis, estrabismo) + TC cerebral con realce en las cisternas basales e hidrocefalia + LCR: Linfocitos altos, Glucosa muy baja, Proteínas muy altas.",
      "Debes pensar en: Meningitis Tuberculosa. La adición de Dexametasona IV al esquema antituberculoso HRZE es mandatoria (salva la vida y el cerebro del paciente de la tormenta inflamatoria).",
      "Tema: Neuroinfección / Meningitis Tuberculosa Pediátrica."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-49",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - NEFROLOGÍA / DERMATOLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un hombre de 65 años, con antecedente de Enfermedad Renal Crónica terminal secundaria a nefroesclerosis diabética, se encuentra en hemodiálisis trisemanal crónica desde hace 5 años y recibe manejo cardiológico preventivo con Warfarina por una Fibrilación Auricular permanente. Acude a consulta quejándose de un dolor insoportable (10/10) en la cara lateral de ambos muslos y en la región periumbilical abdominal. Al examen físico se evidencian placas cutáneas induradas, extensamente violáceas (livedo reticularis), las cuales han evolucionado en el centro hacia profundas úlceras necróticas con costras negras fuertemente adheridas (escaras). Los pulsos distales (pedios y tibiales posteriores) se palpan rítmicos y de buena intensidad. Laboratorios reportan: Calcio sérico de 10.5 mg/dL, Fósforo sérico de 8.0 mg/dL (producto calcio-fósforo marcadamente elevado) y Hormona Paratiroidea intacta (PTHi) de 800 pg/mL. Ante la gravísima sospecha diagnóstica, ¿cuál es el abordaje terapéutico inicial MÁS efectivo y recomendado para revertir esta letal complicación urémica?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Suspender inmediatamente la Warfarina, intensificar la hemodiálisis para control del fósforo e iniciar Tiosulfato de Sodio intravenoso."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Remitir al paciente de forma urgente para amputación bilateral supra-rotuliana y desbridamiento abdominal antes de que se desarrolle gangrena gaseosa.",
        "distractorProfile": "destructive_surgical_overreaction",
        "incorrectFeedback": "La cirugía mutilante inicial está contraindicada porque el tejido adyacente a la amputación sufrirá isquemia secundaria por la misma calcificación vascular sistémica, resultando en fracaso masivo de la cicatrización y dehiscencia infecciosa postoperatoria; el manejo primario es médico y de heridas locales suaves."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Incrementar la dosis de Warfarina a un INR meta de 3.0-4.0 para disolver la trombosis microvascular cutánea responsable del cuadro.",
        "distractorProfile": "paradoxical_poison_escalation",
        "incorrectFeedback": "La Warfarina es el catalizador fisiopatológico número uno de la calcifilaxis al inhibir la Proteína Gla de la matriz. Aumentar su dosis acelerará explosivamente la calcificación de todos los capilares de la piel remanente."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Iniciar pulsos de Metilprednisolona y Ciclofosfamida intravenosa ante la alta sospecha clínica de Poliangeítis Microscópica (vasculitis ANCA).",
        "distractorProfile": "wrong_ischemic_pathology_trap",
        "incorrectFeedback": "Aunque las vasculitis producen isquemia cutánea, el contexto de un paciente en diálisis con un producto calcio-fósforo desproporcionado, asociado al patrón de lesiones adiposas (muslos/abdomen), hace del diagnóstico de Calcifilaxis algo inequívoco frente al cual la inmunosupresión empeorará solo la sepsis de las úlceras."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de nefrología porque evalúa la calcifilaxis, una complicación grave del paciente en diálisis.\n\nLa clave no es la cirugía ni la anticoagulación.\nLa clave es:\nPaciente en diálisis con úlceras necróticas dolorosas en zonas con grasa, producto calcio-fósforo alto y uso de warfarina = calcifilaxis: suspender la warfarina, controlar el fósforo y dar tiosulfato de sodio.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Enfermedad renal crónica terminal en hemodiálisis.\n- Uso de warfarina.\n- Dolor intenso en muslos y abdomen.\n- Placas violáceas que evolucionan a úlceras con escaras negras.\n- Pulsos distales normales.\n- Fósforo alto y PTH muy elevada.\n\nEsto corresponde a:\nCalcifilaxis (arteriolopatía urémica calcificante).\n\nRecordemos la fisiopatología:\n• Se calcifican las arteriolas de la piel y la grasa, y luego se trombosan.\n• Los tejidos irrigados por ellas se necrosan.\n• Factores de riesgo: diálisis, fósforo alto, PTH alta, warfarina, obesidad, sexo femenino.\n• La warfarina inhibe una proteína que impide la calcificación de los vasos.\n• Tiene una mortalidad muy alta, sobre todo por infección de las úlceras.\n\nPor lo tanto:\nSe suspende la warfarina (y se busca otra forma de anticoagular), se intensifica la diálisis, se controla el fósforo con quelantes sin calcio, se trata el hiperparatiroidismo (cinacalcet o paratiroidectomía), se administra tiosulfato de sodio IV y se cuidan las heridas con manejo del dolor.\n\n¿Por qué la opción A es la respuesta correcta?\nSuspender la warfarina, controlar el fósforo y dar tiosulfato de sodio son las medidas recomendadas para frenar la calcificación y la progresión de las lesiones.\n\n¿Por qué fallan las otras opciones?\n- Opción B (amputación urgente): la cirugía inicial tiene mala cicatrización por la misma enfermedad vascular; el manejo es médico y local.\n- Opción C (aumentar la warfarina): la warfarina favorece la calcificación de los vasos y empeora la enfermedad.\n- Opción D (corticoides y ciclofosfamida): no es una vasculitis; la inmunosupresión aumenta el riesgo de sepsis.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Necrosis por trombosis = más anticoagulación.\"\nPero el examen exige priorizar:\nEl papel de la warfarina en la calcificación vascular.\nEl dato decisivo es:\nPaciente en diálisis con warfarina, úlceras en zonas con grasa y producto calcio-fósforo alto.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar calcifilaxis ante úlceras necróticas dolorosas en un paciente en diálisis.\n2. Suspender la warfarina.\n3. Controlar el calcio, el fósforo y la PTH; intensificar la diálisis.\n4. Tiosulfato de sodio IV.\n5. Cuidado de heridas, control del dolor y vigilancia de infección.\n\nPerlas de examen\n✅ Calcifilaxis: úlceras necróticas muy dolorosas en muslos, abdomen y glúteos.\n✅ La warfarina es un factor de riesgo importante.\n✅ Los pulsos distales suelen estar conservados.\n✅ El tiosulfato de sodio es el tratamiento específico más usado.\n✅ La principal causa de muerte es la sepsis.\n\nReferencias\n• Nigwekar SU, et al. Calciphylaxis. N Engl J Med (2018).\n• KDIGO: Clinical Practice Guideline for CKD-MBD (2017).\n• Brenner y Rector. El riñón.",
    "correctOptionId": "A",
    "explanation": "El paciente cursa con una **Calcifilaxis** (Arteriolopatía Urémica Calcificante), una patología isquémica cutánea rara pero de altísima mortalidad (50-80%) típica de los pacientes con enfermedad renal crónica terminal en diálisis. Fisiopatológicamente, se produce una calcificación intensa y rápida de la capa media de las pequeñas arteriolas dérmicas y subcutáneas, seguida de trombosis secundaria (por ello las úlceras necróticas dolorosísimas ocurren típicamente en áreas con mucha grasa como muslos, glúteos y abdomen, mientras que los grandes pulsos distales de las arterias principales siguen intactos). El perfil de riesgo clásico es: Diálisis, producto Calcio-Fósforo muy alto, Hiperparatiroidismo Secundario (PTH > 800), obesidad y el **uso de WARFARINA**. La Warfarina es el gran precipitante porque bloquea la proteína Gla de la matriz (la cual requiere vitamina K para funcionar), un inhibidor natural que evita que los vasos se calcifiquen. El tratamiento es multidisciplinario e incluye: **suspender absolutamente la Warfarina** (cambiando a heparinas o DOACs si el riñón lo permite), control estricto del fósforo mediante diálisis diaria y el uso fuera de etiqueta pero ampliamente avalado de **Tiosulfato de Sodio** intravenoso (un agente que aumenta la solubilidad del calcio en los tejidos y tiene un potente efecto antioxidante analgésico).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un diagnóstico verdaderamente cruel en nefrología. Las lesiones duelen tanto que ni siquiera el fentanilo las calma, porque la piel se está muriendo viva. La trampa mortal de esta viñeta es la fisiopatología de la Warfarina. Como el médico ve úlceras isquémicas que se ponen negras, cree que es un coágulo \"común\" y su instinto lo lleva a AUMENTAR la Warfarina (Opción C) o poner antiagregantes. La warfarina aquí es el veneno causante; si no inhibe a la vitamina K, el vaso sanguíneo pierde a su principal policía anti-calcificación y se vuelve literalmente una piedra de calcio. La amputación primaria (Opción B) es un error porque las heridas en calcifilaxis no cicatrizan, terminarás cortando el fémur y la necrosis subirá hacia la cadera en una semana.",
    "keyPoints": [
      "Cuando veas: Paciente en Diálisis con Fósforo y Calcio altos + Dolor EXTREMO en muslos o abdomen + Placas violáceas que se vuelven úlceras negras necróticas + Pulsos distales grandes conservados + Tratamiento crónico con Warfarina o análogos de Vitamina D/Calcio.",
      "Debes pensar en: Calcifilaxis (Arteriolopatía Urémica Calcificante). Medidas críticas: Detener la Warfarina innegociablemente, suspender fijadores de fósforo con calcio y prescribir Tiosulfato de Sodio IV.",
      "Tema: Complicaciones de ERC en Hemodiálisis / Calcifilaxis."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-50",
    "university": "UCC",
    "examArea": "PEDIATRÍA - ONCOLOGÍA / URGENCIAS",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un niño de 5 años, con antecedentes de fiebre continua inexplicable de 3 semanas de duración (picos diarios de hasta 39.8°C), ingresa a urgencias en muy regulares condiciones. Sus padres notan que el abdomen \"le ha crecido mucho en este último mes\". Al examen físico se documenta ictericia leve y una esplenomegalia masiva que cruza la línea media umbilical. El paciente se observa pálido y presenta sangrado gingival activo espontáneo. Laboratorios críticos: Pancitopenia (Hemoglobina 6.5 g/dL, Leucocitos 1.500/mm³, Plaquetas 18.000/mm³). **Ferritina sérica de 16,500 ng/mL**, Triglicéridos de 450 mg/dL y Fibrinógeno plasmático de 85 mg/dL (disminuido). Cultivos repetidos de sangre, orina y punción lumbar son repetidamente negativos. Se programa una biopsia de médula ósea. ¿Cuál es el diagnóstico clínico MÁS probable que configura esta tormenta inmunológica severa?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Linfohistiocitosis Hemofagocítica (HLH)."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Leucemia Linfoblástica Aguda de precursores T.",
        "distractorProfile": "hematologic_malignancy_overlap",
        "incorrectFeedback": "La leucemia produce fiebre, pancitopenia y esplenomegalia por infiltración de blastos, pero típicamente no presenta hipertrigliceridemia extrema, hipofibrinogenemia ni niveles de ferritina tan desproporcionadamente elevados, los cuales son el sello fisiopatológico del síndrome hemofagocítico."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Infección diseminada y aislada por Citomegalovirus (CMV).",
        "distractorProfile": "viral_trigger_mistaken_as_sole_diagnosis",
        "incorrectFeedback": "Aunque infecciones severas por CMV o VEB pueden ser los \"gatillos\" que desencadenan una HLH secundaria, la infección viral per se no justifica los niveles catastróficos de ferritina ni el consumo de fibrinógeno si no se ha desatado ya el síndrome de activación macrofágica subyacente."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Artritis Idiopática Juvenil de inicio sistémico precoz.",
        "distractorProfile": "rheumatologic_underlying_disease_trap",
        "incorrectFeedback": "La AIJ sistémica causa fiebres prolongadas y hepatoesplenomegalia. Sin embargo, típicamente cursa con leucocitosis reactiva y trombocitosis extrema (marcadores de fase aguda), no con pancitopenia fulminante ni hipofibrinogenemia, a menos que se haya complicado secundariamente con un Síndrome de Activación Macrofágica (un fenotipo de HLH)."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la linfohistiocitosis hemofagocítica.\n\nLa clave no es la leucemia.\nLa clave es:\nFiebre prolongada + esplenomegalia + citopenias + ferritina muy alta + triglicéridos altos + fibrinógeno bajo = linfohistiocitosis hemofagocítica (HLH).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 5 años.\n- Fiebre de 3 semanas.\n- Esplenomegalia masiva.\n- Pancitopenia.\n- Ferritina de 16.500.\n- Triglicéridos de 450.\n- Fibrinógeno de 85.\n\nEsto corresponde a:\nHLH.\n\nRecordemos la enfermedad:\n• Activación inmune descontrolada.\n• Criterios HLH-2004 (5 de 8).\n• Ferritina mayor de 10.000: muy sugestiva.\n• Primaria o secundaria (VEB).\n• Dexametasona y etopósido.\n\nPor lo tanto:\nHLH.\n\n¿Por qué la opción A es la respuesta correcta?\nCumple los criterios.\n\n¿Por qué fallan las otras opciones?\n- Opción B: no explica la ferritina.\n- Opción C: no explica todo.\n- Opción D: no da pancitopenia.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Pancitopenia = leucemia.\"\nPero el examen exige priorizar:\nLa ferritina.\nEl dato decisivo es:\n16.500.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Criterios.\n3. Médula.\n4. Causa.\n5. Tratamiento.\n\nPerlas de examen\n✅ Ferritina.\n✅ Triglicéridos.\n✅ Fibrinógeno bajo.\n✅ HLH-2004.\n✅ VEB.\n\nReferencias\n• Histiocyte Society HLH-2004 Guidelines.\n• Jordan MB, et al. How I treat HLH. Blood (2011).\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "A",
    "explanation": "El niño cursa con una **Linfohistiocitosis Hemofagocítica (HLH)**. Este síndrome hiperinflamatorio amenazante para la vida es causado por una activación anormal y agresiva de macrófagos, células NK y células T citotóxicas, que pierden sus frenos inhibitorios e infiltran masivamente los órganos (hígado, bazo y médula ósea) \"fagocitando\" (devorando) literalmente los glóbulos rojos, blancos y plaquetas del propio paciente. El cuadro puede ser primario (genético/familiar en niños pequeños) o secundario (reactivo a virus como el Epstein-Barr o reumatológico, conocido como Síndrome de Activación Macrofágica, SAM). El diagnóstico se realiza sumando 5 de 8 criterios clínicos: Fiebre prolongada, esplenomegalia masiva, citopenias en al menos dos líneas, hipertrigliceridemia y/o hipofibrinogenemia, **ferritina extremadamente alta (> 500 ng/mL, comúnmente en miles como los 16.500 de la viñeta)**, y la demostración de hemofagocitosis en la médula ósea. La condición es fatal si no se instaura terapia supresora de citoquinas inmediata (protocolo HLH-94/2004 con Dexametasona, Etopósido y Ciclosporina).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., la clave aquí es la Ferritina y la Pancitopenia. Si a este niño se le sospecha una leucemia (Opción B), la médula ósea estaría llena de blastos, pero no tendrías la Ferritina en más de 16,000 ni los triglicéridos por las nubes. La HLH es como si los macrófagos del cuerpo se hubieran vuelto \"zombies\" y estuvieran comiéndose tu propia sangre viva. El hígado y bazo crecen gigantes porque se llenan de estos macrófagos asesinos. La única forma de apagar este incendio inmunológico es con Dexametasona, Etopósido o Ciclosporina a dosis masivas.",
    "keyPoints": [
      "Cuando veas: Niño con fiebre prolongada refractaria y Esplenomegalia masiva + Pancitopenia severa, hipertrigliceridemia o hipofibrinogenemia + Marcador pivote: Ferritina estratosférica (> 500-10,000 ng/mL).",
      "Debes pensar en: Linfohistiocitosis Hemofagocítica (HLH) o Síndrome de Activación Macrofágica. El diagnóstico se confirma con biopsia de médula ósea demostrando fagocitosis de células sanguíneas. Tratamiento: Inmunosupresión urgente.",
      "Tema: Urgencias Hematológicas / Linfohistiocitosis Hemofagocítica."
    ]
  }
];
