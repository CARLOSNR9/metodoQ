import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UCC — Edición #4 (26 jul 2026) · Preguntas #31–#40.
 */
export const UCC_CONV_2026_07_26_31_40_QUESTIONS: TrainingQuestion[] = [
  {
    "id": "ucc-conv-2026-07-26-31",
    "university": "UCC",
    "examArea": "PEDIATRÍA - INFECTOLOGÍA / NEUROLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Lactante femenina de 4 meses de edad, previamente sana y con esquema de vacunación al día. Es traída a urgencias por un cuadro de 4 días de evolución de estreñimiento severo, al cual se ha sumado hoy una debilidad muscular generalizada profunda. Al examen físico: la paciente se observa letárgica, con llanto débil, succión pobre y franca hipotonía (\"bebé laxo\" o *floppy baby*). Se documenta ptosis palpebral bilateral, pupilas midriáticas con respuesta lenta a la luz y ausencia de reflejo nauseoso (gag reflex). Los padres refieren que, debido a un cuadro gripal la semana anterior, le dieron a probar un \"chupo endulzado con miel de abejas artesanal\" para la tos. Los paraclínicos (LCR, hemograma y electrolitos) son normales. Ante el diagnóstico tóxico-infeccioso más probable, ¿cuál es la terapia ESPECÍFICA de primera línea que debe administrarse de inmediato?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Administrar Antitoxina Botulínica Equina trivalente intravenosa y notificar a salud pública.",
        "incorrectFeedback": "La antitoxina equina se reserva para el botulismo del adulto (alimentario o por heridas). En menores de 1 año el tratamiento específico es la Inmunoglobulina Botulínica HUMANA (BabyBIG), que acorta la hospitalización y la ventilación mecánica y evita el riesgo de anafilaxia y enfermedad del suero del suero equino."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Iniciar Inmunoglobulina Botulínica Humana (BabyBIG) intravenosa de forma urgente."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Prescribir Penicilina G cristalina o Metronidazol intravenoso para erradicar la colonización bacteriana intestinal.",
        "incorrectFeedback": "Los antibióticos no están indicados en el botulismo del lactante: no neutralizan la toxina y, al lisar las bacterias en el intestino, pueden liberar más toxina. Los aminoglucósidos además potencian el bloqueo neuromuscular. El tratamiento específico es la BabyBIG más soporte."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Administrar Neostigmina intravenosa o Piridostigmina para revertir el bloqueo de la placa neuromuscular.",
        "incorrectFeedback": "Los inhibidores de la acetilcolinesterasa (neostigmina, piridostigmina) se usan en la miastenia gravis (bloqueo postsináptico). La toxina botulínica impide la LIBERACIÓN presináptica de acetilcolina, por lo que estos fármacos no revierten la parálisis. El tratamiento es la BabyBIG."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa el botulismo del lactante.\n\nLa clave no es la antitoxina equina.\nLa clave es:\nLactante menor de 1 año con estreñimiento, hipotonía, ptosis, midriasis y consumo de miel = botulismo infantil: inmunoglobulina botulínica humana (BabyBIG).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 4 meses.\n- Estreñimiento.\n- Hipotonía.\n- Llanto y succión débiles.\n- Ptosis, midriasis.\n- Sin reflejo nauseoso.\n- Miel.\n\nEsto corresponde a:\nBotulismo del lactante.\n\nRecordemos la enfermedad:\n• Esporas en miel o polvo.\n• La toxina bloquea la acetilcolina.\n• Parálisis descendente.\n• Primer signo: estreñimiento.\n• BabyBIG.\n• Sin antibióticos (aumentan la toxina).\n\nPor lo tanto:\nBabyBIG.\n\n¿Por qué la opción B es la respuesta correcta?\nEs el tratamiento específico.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la equina es para adultos.\n- Opción C: los antibióticos liberan toxina.\n- Opción D: no sirve.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Infección = antibiótico.\"\nPero el examen exige priorizar:\nLa antitoxina.\nEl dato decisivo es:\nMiel.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Soporte respiratorio.\n3. BabyBIG.\n4. Notificar.\n5. Rehabilitación.\n\nPerlas de examen\n✅ Miel.\n✅ Estreñimiento.\n✅ BabyBIG.\n✅ Sin aminoglucósidos.\n✅ Descendente.\n\nReferencias\n• CDC: Infant Botulism Clinical Guidelines (2021).\n• AAP Red Book (2024).\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "B",
    "explanation": "La paciente cursa con **Botulismo del Lactante**. A diferencia del botulismo del adulto (donde se ingiere la toxina preformada en latas), en los lactantes (< 1 año), la ingesta de las **esporas** de *Clostridium botulinum* (clásicamente al consumir miel de abejas no pasteurizada) permite que la bacteria colonice el intestino inmaduro y produzca la toxina *in vivo*. La clínica clásica es una parálisis flácida simétrica DESCENDENTE, que debuta con **estreñimiento**, seguido de parálisis de pares craneales (ptosis, pérdida del reflejo nauseoso) e hipotonía global. El tratamiento salvavidas exclusivo para menores de 1 año es la **Inmunoglobulina Botulínica Humana (BabyBIG)**. Esta neutraliza la toxina circulante antes de que se una irreversiblemente a la membrana presináptica.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., aquí hay dos trampas venenosas. La primera es la Antitoxina Equina (Opción A): esta se reserva EXCLUSIVAMENTE para adultos o niños mayores con botulismo alimentario clásico; en lactantes, la proteína de caballo causa anafilaxia severa y enfermedad del suero, por lo que se inventó el suero humano (BabyBIG). La segunda trampa es darle antibióticos (Opción C): si le das Penicilina a un bebé con botulismo, el antibiótico liza (destruye) a las bacterias *C. botulinum* en el intestino, provocando una liberación masiva e instantánea de toxina botulínica intracelular hacia la sangre del niño, empeorando la parálisis respiratoria de forma letal. Solo dales soporte ventilatorio y el antídoto humano.\n\n* distractorProfile: wrong_antidote_formulation_for_age\n* incorrectFeedback: La antitoxina derivada de equinos tiene una alta tasa de reacciones de hipersensibilidad (enfermedad del suero, anafilaxia) en menores de un año, por lo que está contraindicada, siendo el producto derivado de plasma humano (BabyBIG) el único avalado por la FDA para esta edad.\n* distractorProfile: deadly_bactericidal_toxin_release\n* incorrectFeedback: Los antibióticos lisan la pared bacteriana intraluminal, induciendo una liberación masiva en bolo de la toxina botulínica preformada en el intestino, lo que agravará hiperagudamente la parálisis neuromuscular.\n* distractorProfile: wrong_neuromuscular_pathology\n* incorrectFeedback: Los inhibidores de la acetilcolinesterasa (Neostigmina) son útiles en la Miastenia Gravis (defecto postsináptico), pero son completamente ineficaces en el botulismo, donde el defecto es presináptico (las vesículas de acetilcolina no pueden fusionarse ni liberarse).",
    "keyPoints": [
      "Cuando veas: Lactante < 1 año con estreñimiento súbito seguido de hipotonía (\"bebé laxo\") y parálisis craneal (ptosis) + Antecedente epidemiológico de ingesta de miel cruda/artesanal.",
      "Debes pensar en: Botulismo del Lactante. El tratamiento es Inmunoglobulina Botulínica Humana. La antitoxina equina causa enfermedad del suero en bebés y los antibióticos empeoran el cuadro.",
      "Tema: Neuroinfección / Botulismo Pediátrico."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-32",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - REUMATOLOGÍA / NEUMOLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 42 años con antecedente de asma de difícil control de inicio en la adultez, en manejo con dosis altas de corticosteroides inhalados y antileucotrienos. Consulta por un cuadro de 3 meses de empeoramiento de sus síntomas respiratorios, sumado a la aparición reciente de debilidad y \"caída del pie derecho\" (pie péndulo) y parestesias dolorosas en el territorio del nervio cubital izquierdo (Mononeuritis múltiple). Al examen físico se observan pólipos nasales y rinosinusitis crónica. Laboratorios: Hemograma con Leucocitos 12,000/mm³ y una **Eosinofilia masiva del 25%** (3,000 eosinófilos/uL absolutos). Radiografía de tórax con infiltrados pulmonares migratorios no cavitados. ¿Cuál es el marcador inmunológico MÁS específico y esperado para confirmar la sospecha diagnóstica de esta vasculitis sistémica?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Anticuerpos anticitoplasma de neutrófilos con patrón citoplasmático (c-ANCA / Anti-PR3).",
        "distractorProfile": "wegener_vasculitis_overlap",
        "incorrectFeedback": "Los c-ANCA son el sello de la Granulomatosis con Poliangeítis (GPA / Wegener), la cual cursa con afectación granulomatosa destructiva del tracto respiratorio superior y glomerulonefritis, pero NO se caracteriza por asma, pólipos nasales ni eosinofilia masiva periférica."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Anticuerpos antinucleares (ANA) con patrón moteado y anti-Ro/SSA positivos.",
        "distractorProfile": "wrong_connective_tissue_disease",
        "incorrectFeedback": "Este es el perfil serológico clásico del Síndrome de Sjögren (sequedad ocular y bucal), el cual no produce asma de inicio tardío, eosinofilia extrema ni vasculitis necrotizante causante de mononeuritis múltiple."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Anticuerpos anticitoplasma de neutrófilos con patrón perinuclear (p-ANCA / Anti-MPO)."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Anticuerpos anti-membrana basal glomerular (Anti-MBG) positivos.",
        "distractorProfile": "goodpasture_syndrome_trap",
        "incorrectFeedback": "La Enfermedad de Goodpasture produce un síndrome pulmón-riñón (hemorragia alveolar masiva y glomerulonefritis rápidamente progresiva), pero no presenta neuropatía periférica, asma alérgica ni hipereosinofilia tisular/sanguínea."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa el reconocimiento de la granulomatosis eosinofílica con poliangeítis.\n\nLa clave no es confundir las vasculitis ANCA.\nLa clave es:\nAsma de inicio tardío + pólipos nasales + eosinofilia marcada + mononeuritis múltiple = granulomatosis eosinofílica con poliangeítis (Churg-Strauss), asociada a p-ANCA (anti-MPO).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Asma grave de inicio en la adultez.\n- Pólipos nasales y rinosinusitis crónica.\n- Pie caído y parestesias cubitales (mononeuritis múltiple).\n- Eosinofilia del 25 % (3.000/µL).\n- Infiltrados pulmonares migratorios.\n\nEsto corresponde a:\nGranulomatosis eosinofílica con poliangeítis (antes síndrome de Churg-Strauss).\n\nRecordemos las tres fases de la enfermedad:\n• Fase prodrómica: asma de inicio tardío, rinitis alérgica y pólipos nasales.\n• Fase eosinofílica: eosinofilia en sangre e infiltración de tejidos (infiltrados pulmonares migratorios, gastroenteritis).\n• Fase vasculítica: mononeuritis múltiple, púrpura, compromiso cardíaco (principal causa de muerte) y renal.\n• Los ANCA son positivos en alrededor del 40 %, casi siempre p-ANCA (anti-MPO).\n\nPor lo tanto:\nSe confirma con la clínica, la eosinofilia, los ANCA y, si es posible, una biopsia (vasculitis con eosinófilos y granulomas). Se trata con corticoides y, en formas graves (compromiso neurológico, cardíaco o renal), ciclofosfamida o rituximab; el mepolizumab sirve en formas recurrentes o refractarias. Se evalúa el corazón con ecocardiograma y troponinas.\n\n¿Por qué la opción C es la respuesta correcta?\nEntre los anticuerpos de las opciones, el p-ANCA (anti-MPO) es el que se asocia a la granulomatosis eosinofílica con poliangeítis.\n\n¿Por qué fallan las otras opciones?\n- Opción A (c-ANCA, anti-PR3): es el marcador de la granulomatosis con poliangeítis (Wegener), que no cursa con asma ni eosinofilia marcada.\n- Opción B (ANA y anti-Ro): corresponden al síndrome de Sjögren o al lupus.\n- Opción D (anti-membrana basal glomerular): corresponde a la enfermedad de Goodpasture, sin asma, eosinofilia ni neuropatía.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Vasculitis con compromiso de la vía aérea = c-ANCA.\"\nPero el examen exige priorizar:\nEl asma y la eosinofilia.\nEl dato decisivo es:\nAsma de inicio tardío con eosinofilia del 25 % y mononeuritis múltiple.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar ante asma de inicio tardío con eosinofilia marcada.\n2. Buscar vasculitis: mononeuritis, púrpura, compromiso cardíaco y renal.\n3. Medir los ANCA (p-ANCA, anti-MPO).\n4. Biopsia del órgano afectado si es posible.\n5. Corticoides, más inmunosupresor en formas graves.\n\nPerlas de examen\n✅ Churg-Strauss: asma + eosinofilia + vasculitis.\n✅ ANCA positivos en alrededor del 40 %, casi siempre p-ANCA.\n✅ El compromiso cardíaco es la principal causa de muerte.\n✅ Wegener: c-ANCA, vía aérea superior destructiva, riñón.\n✅ Poliangeítis microscópica: p-ANCA, sin granulomas ni asma.\n\nReferencias\n• American College of Rheumatology / Vasculitis Foundation: Guideline for the Management of ANCA-Associated Vasculitis (2021).\n• Clasificación ACR/EULAR 2022 para la granulomatosis eosinofílica con poliangeítis.\n• Kelley y Firestein. Tratado de reumatología.",
    "correctOptionId": "C",
    "explanation": "El paciente presenta la clásica **Granulomatosis Eosinofílica con Poliangeítis (EGPA)**, antiguamente conocida como Síndrome de Churg-Strauss. Esta vasculitis necrotizante de vasos pequeños y medianos tiene una tríada patognomónica inconfundible en los exámenes: 1) Asma de inicio tardío (adultez) muy severa o rinosinusitis con pólipos; 2) Eosinofilia en sangre periférica muy elevada (>1.500/uL o >10%); y 3) Vasculitis sistémica (típicamente manifestada como mononeuritis múltiple, es decir, daño asimétrico de nervios periféricos como el ciático poplíteo externo causando \"pie caído\"). A nivel inmunológico, la EGPA se asocia en un 40-60% de los casos a la presencia de anticuerpos **p-ANCA**, dirigidos contra la Mieloperoxidasa (Anti-MPO), los cuales son marcadores clave para confirmar el diagnóstico junto a la biopsia de tejido (que mostraría granulomas eosinofílicos extravasculares).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., no confundas las vasculitis ANCA. Si el paciente tiene la nariz destruida (nariz en silla de montar), tose sangre y el riñón falla sin asma previo, es Granulomatosis con Poliangeítis (Wegener) y el anticuerpo es el **c-ANCA (Anti-PR3)**. Pero si el paciente era un \"asmático\" que de repente hizo muchísimos eosinófilos y los nervios de las piernas o los brazos se le \"desconectan\" asimétricamente (mononeuritis múltiple), eso es Churg-Strauss (EGPA), y el anticuerpo es el **p-ANCA (Anti-MPO)**. Los anticuerpos anti-MBG (Opción D) son de Goodpasture, que da hemorragia alveolar y falla renal, pero jamás da asma ni eosinofilia.",
    "keyPoints": [
      "Cuando veas: Adulto con \"Asma\" de nuevo inicio, resistente, más Rinosinusitis crónica + Eosinofilia periférica masiva + Afectación neurológica asimétrica (Mononeuritis múltiple / Pie péndulo).",
      "Debes pensar en: Síndrome de Churg-Strauss (EGPA). El marcador clave es el p-ANCA (Anti-MPO).",
      "Tema: Vasculitis de Vasos Pequeños / EGPA."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-33",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - CARDIOLOGÍA / URGENCIAS",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 56 años con factores de riesgo cardiovascular acude a urgencias por un cuadro de 45 minutos de dolor torácico opresivo, diaforesis y náuseas. A su ingreso, sus signos vitales son: PA 110/70 mmHg, FC 85 lpm, SatO2 96%. Se realiza un electrocardiograma (ECG) de 12 derivaciones en los primeros 5 minutos, el cual muestra una **depresión horizontal del segmento ST de 2 a 3 mm en las derivaciones V1, V2 y V3**, acompañada de **ondas R inusualmente altas y anchas** y ondas T prominentes y simétricas (upright) en estas mismas derivaciones. No se observan elevaciones del segmento ST en las derivaciones inferiores o laterales del ECG estándar. El paciente persiste con dolor 10/10 a pesar del uso de nitratos. ¿Cuál es el paso INMEDIATO OBLIGATORIO para confirmar la fisiopatología isquémica subyacente que cambiaría radicalmente la conducta hacia terapia de reperfusión?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Realizar una ecocardiografía transtorácica a la cabecera para evaluar la motilidad del ventrículo derecho.",
        "distractorProfile": "wrong_ventricle_and_modality",
        "incorrectFeedback": "La ecocardiografía es útil, pero el ventrículo derecho se evalúa con derivaciones V3R-V4R ante infartos INFERIORES (supra-ST en II, III, aVF). Aquí la clínica apunta a la pared posterior izquierda, y el estándar diagnóstico inicial hiperagudo sigue siendo el ECG extendido."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Solicitar de inmediato un nuevo ECG ubicando las derivaciones posteriores (V7, V8, V9) en la región interescapular."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Activar el código infarto y administrar terapia trombolítica con Alteplase basándose únicamente en el infradesnivel de V1-V3.",
        "distractorProfile": "premature_and_dangerous_thrombolysis",
        "incorrectFeedback": "Administrar trombolíticos basándose *exclusivamente* en un infradesnivel del ST sin confirmar la elevación posterior es una violación del protocolo ACLS. Si resultase ser una isquemia verdadera sin oclusión total (NSTEMI real), el fibrinolítico estaría contraindicado y causaría sangrados y efecto protrombótico paradójico."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Solicitar biomarcadores de troponina ultrasensible y esperar 1 hora para confirmar el diagnóstico de IAMSEST.",
        "distractorProfile": "lethal_reperfusion_delay",
        "incorrectFeedback": "Esperar las troponinas en un paciente con sospecha de infarto con oclusión total (STEMI posterior oculto) retrasa la reperfusión miocárdica (door-to-balloon time), resultando en pérdida irreversible de miocardio viable."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa el infarto posterior.\n\nLa clave no es el IAMSEST.\nLa clave es:\nDepresión del ST en V1-V3 con R altas y T positivas = imagen en espejo de un infarto posterior: ECG con V7-V9 (elevación mayor de 0,5 mm confirma) y reperfusión.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Dolor típico.\n- Depresión del ST en V1-V3.\n- R altas.\n- T positivas.\n- Dolor persistente.\n\nEsto corresponde a:\nProbable infarto posterior.\n\nRecordemos el concepto:\n• Pared posterior: circunfleja o coronaria derecha.\n• Espejo en V1-V3.\n• V7-V9: elevación mayor de 0,5 mm.\n• Equivale a IAMCEST.\n• Reperfusión urgente.\n\nPor lo tanto:\nV7-V9.\n\n¿Por qué la opción B es la respuesta correcta?\nConfirma el infarto con elevación.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no confirma.\n- Opción C: no se trata sin confirmar.\n- Opción D: retrasa.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Depresión del ST = IAMSEST.\"\nPero el examen exige priorizar:\nEl espejo.\nEl dato decisivo es:\nR altas en V1-V2.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. V7-V9.\n3. Activar código.\n4. Reperfundir.\n5. Seguimiento.\n\nPerlas de examen\n✅ Espejo.\n✅ V7-V9.\n✅ 0,5 mm.\n✅ Circunfleja.\n✅ IAMCEST equivalente.\n\nReferencias\n• ESC Guidelines for Acute Coronary Syndromes (2023).\n• Fourth Universal Definition of Myocardial Infarction (2018).\n• Braunwald. Tratado de cardiología.",
    "correctOptionId": "B",
    "explanation": "El paciente presenta el trazado clásico de un **Infarto Agudo de Miocardio Posterior verdadero** (IAMCEST posterior). Como la pared posterior del ventrículo izquierdo no se \"ve\" directamente con los electrodos convencionales de la pared anterior (V1-V6), el infarto se manifiesta como una \"imagen en espejo\" (cambios recíprocos) en la cara anteroseptal. Por lo tanto, un supra-ST posterior se ve como un **infra-ST en V1-V3**, y la onda Q de necrosis posterior se ve como una **onda R ancha y alta en V1-V2** (R > S). Un paciente con isquemia activa y estas alteraciones en V1-V3 no debe catalogarse automáticamente como IAM sin elevación del ST (IAMSEST); es mandatorio y obligatorio tomar las **derivaciones posteriores (V7, V8, V9)**. Si estas derivaciones muestran una elevación del ST ≥ 0.5 mm, se confirma un IAMCEST, lo que obliga a activar inmediatamente el código de reperfusión (angioplastia primaria o trombólisis), cambiando la vida del paciente.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., este es el \"Infarto Oculto\" que más cuesta vidas en los servicios de urgencias. El médico inexperto ve un infradesnivel en V1-V3 y anota en la historia clínica: \"Isquemia subendocárdica anteroseptal (IAMSEST)\". Le pone enoxaparina, aspirina, y lo deja en una camilla esperando las troponinas. ¡Error letal! Ese infradesnivel es en realidad el supra-ST de la parte de atrás del corazón mirado al revés. El paciente tiene una arteria circunfleja o descendente posterior ocluida al 100%. Si no le tomas V7, V8 y V9 (que se ponen debajo de la escápula izquierda) no verás la elevación, no activarás la sala de hemodinamia y el paciente perderá un tercio de su masa muscular cardíaca.",
    "keyPoints": [
      "Cuando veas: Paciente con dolor isquémico agudo + ECG con Depresión del ST en V1, V2 y V3, acompañado de Ondas R altas y T prominentes en esas mismas derivaciones.",
      "Debes pensar en: IAM Posterior (Imagen en espejo). El paso ineludible es pedir las derivaciones V7-V9 para buscar el Supra-ST oculto y activar el cateterismo de emergencia.",
      "Tema: Urgencias Cardiovasculares / IAM Posterior."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-34",
    "university": "UCC",
    "examArea": "PEDIATRÍA - NEUROLOGÍA / GENÉTICA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un niño de 4 años es traído a consulta porque sus padres notan que \"se cae con facilidad\" y tiene dificultades para subir las escaleras en comparación con sus pares. Al interrogar a la madre, refiere que el niño tardó en caminar de forma independiente (lo logró a los 18 meses). Al examen físico: el paciente presenta una marcha \"de pato\" (bamboleante). Llama poderosamente la atención un aumento del volumen y firmeza inusual en ambas pantorrillas (pseudohipertrofia gemelar). Al pedirle al niño que se levante desde la posición de decúbito supino en el suelo, el niño se voltea boca abajo, \"trepa\" sobre sus propias piernas apoyando sus manos en las rodillas y muslos para lograr erguirse (Signo de Gowers positivo). Ante la altísima sospecha de una Distrofia Muscular, ¿cuál es el examen inicial de MAYOR rendimiento, más rápido y costo-efectivo para confirmar la lisis muscular activa antes de solicitar el panel genético confirmatorio?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Biopsia muscular de la pantorrilla con tinción inmunohistoquímica para distrofina.",
        "distractorProfile": "obsolete_historical_gold_standard",
        "incorrectFeedback": "La biopsia muscular era el patrón de oro histórico, pero debido a su invasividad, ha sido desplazada a segunda o tercera línea en las guías actuales; hoy en día el diagnóstico se confirma con niveles de CPK altos y un panel de genética molecular en sangre."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Medición de los niveles séricos de Creatina Quinasa (CPK/CK) total."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Electromiografía (EMG) de los miembros inferiores para evaluar potenciales de fibrilación.",
        "distractorProfile": "painful_and_unspecific_test",
        "incorrectFeedback": "La EMG mostrará un patrón miopático inespecífico, es extremadamente dolorosa e intolerada en preescolares, y no es necesaria para el cribado inicial si la clínica y la CPK son concluyentes."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Ecocardiograma transtorácico para descartar miocardiopatía dilatada incipiente.",
        "distractorProfile": "screening_for_late_complication",
        "incorrectFeedback": "Aunque la miocardiopatía dilatada es una complicación letal en Duchenne, suele desarrollarse en la adolescencia; el ecocardiograma es un examen de seguimiento, no una herramienta diagnóstica primaria para la lisis del músculo esquelético."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la distrofia de Duchenne.\n\nLa clave no es la biopsia.\nLa clave es:\nNiño con debilidad proximal, pseudohipertrofia de pantorrillas y Gowers positivo = Duchenne: CK sérica muy elevada como primer examen.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 4 años.\n- Caídas.\n- Retraso en la marcha.\n- Marcha de pato.\n- Pseudohipertrofia.\n- Gowers positivo.\n\nEsto corresponde a:\nDistrofia muscular de Duchenne.\n\nRecordemos la enfermedad:\n• Ligada al X.\n• Ausencia de distrofina.\n• CK de 10 a 100 veces lo normal.\n• Confirmación: genética.\n• Esteroides.\n• Miocardiopatía, escoliosis.\n\nPor lo tanto:\nCK.\n\n¿Por qué la opción B es la respuesta correcta?\nEs simple y muy sensible.\n\n¿Por qué fallan las otras opciones?\n- Opción A: es invasiva.\n- Opción C: no es la primera.\n- Opción D: no diagnostica.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Confirmar = biopsia.\"\nPero el examen exige priorizar:\nLa CK.\nEl dato decisivo es:\nGowers.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. CK.\n3. Genética.\n4. Esteroides.\n5. Seguimiento cardíaco.\n\nPerlas de examen\n✅ Gowers.\n✅ Pseudohipertrofia.\n✅ CK.\n✅ Distrofina.\n✅ Ligada al X.\n\nReferencias\n• DMD Care Considerations Working Group (2018).\n• Birnkrant DJ, et al. Lancet Neurol (2018).\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "B",
    "explanation": "El paciente cursa con la presentación clínica clásica de la **Distrofia Muscular de Duchenne (DMD)**, un trastorno recesivo ligado al cromosoma X causado por la ausencia total de la proteína *distrofina*, vital para la estabilidad de la membrana muscular (sarcolema). El signo de Gowers (trepar sobre uno mismo) y la pseudohipertrofia de pantorrillas (músculo reemplazado por grasa y tejido conectivo) son patognomónicos en la edad preescolar. En la fase activa de la enfermedad temprana (antes de que el músculo se destruya por completo), la continua ruptura de las fibras musculares libera cantidades masivas de enzimas intracelulares a la sangre. El examen de despistaje inicial de elección es la **Creatina Quinasa (CPK) sérica**, la cual estará astronómicamente elevada, típicamente > 10.000 a 50.000 U/L (lo normal es < 200). Un nivel normal de CPK en esta etapa descartaría casi por completo Duchenne. Una vez documentada la elevación masiva, se procede al diagnóstico definitivo mediante pruebas genéticas (deleciones del gen DMD).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** En la ruta diagnóstica de la pediatría moderna, evitar el bisturí es la meta. Si la viñeta describe un Signo de Gowers claro, tienes Duchenne frente a ti. Hace 20 años, la respuesta a esta pregunta habría sido \"Biopsia Muscular\" (Opción A). Hoy, la biopsia muscular ha quedado completamente relegada gracias a la biología molecular. Lo que haces en tu consultorio hoy mismo es pedirle una CPK en sangre periférica. Te saldrá en 25.000. Con ese papel, remitirás al niño al genetista para que le haga la prueba de ADN en sangre, diagnosticándolo sin necesidad de tajarle el músculo de la pierna en el quirófano.",
    "keyPoints": [
      "Cuando veas: Niño varón de 3-5 años con marcha de pato y caídas frecuentes + Signo de Gowers positivo + Pantorrillas grandes y duras (Pseudohipertrofia).",
      "Debes pensar en: Distrofia Muscular de Duchenne. El test inicial de pesquisa (screening) más rentable es la **Creatina Quinasa (CPK) sérica**, la cual estará en niveles estratosféricos (>10.000).",
      "Tema: Enfermedades Neuromusculares Pediátricas / Duchenne."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-35",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - ENDOCRINOLOGÍA / NEUROLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 48 años acude a consulta por \"cambios en su apariencia\" a lo largo de los últimos 4 años. Refiere que sus anillos de matrimonio ya no le entran y ha tenido que cambiar su talla de zapatos en dos ocasiones. Se queja de sudoración profusa nocturna (hiperhidrosis), ronquidos insoportables (apnea obstructiva del sueño) y parestesias dolorosas en el territorio de los primeros tres dedos de ambas manos (Síndrome del Túnel Carpiano bilateral). Al examen físico: frente prominente (prominencia frontal), prognatismo, macroglosia y separación notable de los incisivos inferiores (diastema). La presión arterial es de 155/95 mmHg. Ante la fuerte sospecha clínica de Acromegalia debida a un adenoma hipofisiario, ¿cuál es el examen de cribado (screening) INICIAL MÁS sensible y adecuado?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Medición de los niveles séricos aislados de Hormona de Crecimiento (GH) a primera hora de la mañana.",
        "distractorProfile": "pulsatile_hormone_trap",
        "incorrectFeedback": "La secreción de GH es altamente pulsátil y tiene una vida media muy corta (20 min). Los niveles aleatorios pueden ser \"normales\" en pacientes con acromegalia activa severa y pueden estar transitoriamente elevados en personas sanas por estrés, sueño o ejercicio, haciendo de este test inútil para cribado."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Determinación de los niveles séricos de Factor de Crecimiento Insulinoide Tipo 1 (IGF-1 / Somatomedina C)."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Prueba de supresión de la Hormona de Crecimiento (GH) con una carga de 75 g de glucosa oral (PTOG).",
        "distractorProfile": "confirmatory_test_used_as_screening",
        "incorrectFeedback": "Esta es la prueba CONFIRMATORIA de oro o diagnóstica definitiva, pero debido a su costo, incomodidad y tiempo, no se realiza como el primer paso de pesquisa (screening). Solo se ordena si el nivel de IGF-1 resulta anormalmente alto."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Resonancia Magnética (RMN) contrastada de la silla turca como primer paso diagnóstico estructural.",
        "distractorProfile": "imaging_before_biochemistry_error",
        "incorrectFeedback": "En endocrinología, la confirmación bioquímica de hipersecreción hormonal siempre debe preceder a las imágenes anatómicas para evitar tratar \"incidentalomas\" asintomáticos no funcionantes que coexisten en la población general."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de endocrinología porque evalúa el estudio inicial de la acromegalia.\n\nLa clave no es medir la hormona de crecimiento al azar.\nLa clave es:\nEl mejor examen inicial en la sospecha de acromegalia es el IGF-1; si está alto, se confirma con la supresión de la hormona de crecimiento con glucosa.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Cambios en la apariencia durante 4 años.\n- Crecimiento de manos y pies (anillos y zapatos que ya no le quedan).\n- Sudoración, ronquidos (apnea del sueño) y túnel carpiano bilateral.\n- Prominencia frontal, prognatismo, macroglosia y separación de los dientes.\n- Hipertensión.\n\nEsto corresponde a:\nSospecha de acromegalia por adenoma hipofisario productor de hormona de crecimiento.\n\nRecordemos la fisiología del eje:\n• La hipófisis libera la hormona de crecimiento en pulsos, con picos y valles a lo largo del día.\n• La hormona de crecimiento estimula al hígado a producir IGF-1.\n• El IGF-1 tiene niveles estables durante el día y refleja la secreción promedio de hormona de crecimiento.\n• En condiciones normales, la glucosa suprime la hormona de crecimiento; en la acromegalia no la suprime.\n\nPor lo tanto:\nSe mide el IGF-1 (ajustado por edad y sexo). Si está elevado, se hace la prueba de tolerancia oral a la glucosa con medición de hormona de crecimiento. Confirmado el diagnóstico bioquímico, se hace resonancia de silla turca y se evalúan las complicaciones (cardíacas, diabetes, apnea, pólipos de colon). El tratamiento de elección es la cirugía transesfenoidal.\n\n¿Por qué la opción B es la respuesta correcta?\nEl IGF-1 es estable y refleja la secreción integrada de hormona de crecimiento; es el examen de tamizaje más sensible.\n\n¿Por qué fallan las otras opciones?\n- Opción A (hormona de crecimiento al azar): por su secreción en pulsos puede salir normal en un paciente enfermo o alta en una persona sana.\n- Opción C (supresión con glucosa): es la prueba confirmatoria; se hace si el IGF-1 está alto.\n- Opción D (resonancia primero): en endocrinología se confirma primero el exceso hormonal y después se busca el tumor, para no confundirlo con un incidentaloma.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Si sobra hormona de crecimiento, hay que medir la hormona de crecimiento.\"\nPero el examen exige priorizar:\nLa secreción en pulsos que hace poco útil una medición aislada.\nEl dato decisivo es:\nSe pide el examen inicial de tamizaje.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar acromegalia por el fenotipo.\n2. Medir el IGF-1.\n3. Si está alto: prueba de supresión de hormona de crecimiento con glucosa.\n4. Resonancia de silla turca.\n5. Cirugía transesfenoidal; análogos de somatostatina si no se cura.\n\nPerlas de examen\n✅ Tamizaje: IGF-1.\n✅ Confirmación: falta de supresión de la hormona de crecimiento con glucosa.\n✅ La principal causa de muerte es cardiovascular.\n✅ Hay mayor riesgo de pólipos y cáncer de colon: colonoscopia.\n✅ El túnel carpiano bilateral y la apnea del sueño son frecuentes.\n\nReferencias\n• Endocrine Society Clinical Practice Guideline: Acromegaly (2014).\n• Consenso de la Pituitary Society sobre diagnóstico de acromegalia (2020).\n• Williams. Tratado de endocrinología.",
    "correctOptionId": "B",
    "explanation": "El paciente presenta el fenotipo dismórfico inconfundible de la **Acromegalia**, un síndrome causado en el 98% de los casos por un adenoma pituitario hipersecretor de Hormona de Crecimiento (GH). Sin embargo, el nivel de GH en la sangre no es un buen marcador de cribado porque la hipófisis secreta la GH de forma *pulsátil* (en \"picos\"); una toma aleatoria de GH puede salir normal entre un pulso y otro, arrojando falsos negativos. La GH actúa en el hígado estimulando la producción del **Factor de Crecimiento Insulinoide Tipo 1 (IGF-1)**, el cual no es pulsátil, tiene una vida media larga (15 horas) y sus niveles plasmáticos reflejan la secreción integrada y sostenida de la GH durante todo el día. Por lo tanto, las guías de la Endocrine Society establecen que el **nivel de IGF-1 es el mejor test de cribado (screening)**. Si el IGF-1 resulta elevado para la edad y sexo del paciente, el siguiente paso es la confirmación dinámica con la Prueba de Tolerancia Oral a la Glucosa (PTOG), observando si hay falta de supresión de la GH.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., en endocrinología \"las hormonas que saltan no se miden sueltas\". Medir la GH (Hormona de crecimiento) basal (Opción A) en Acromegalia es como intentar medir tu velocidad máxima en el coche tomando solo una foto; tal vez justo estabas frenando en un semáforo. El IGF-1 es el tacómetro que acumula la velocidad promedio de todo el día. Primero pides el IGF-1. Si sale normal, la Acromegalia queda descartada. Si sale altísimo, pasas a la prueba confirmatoria: le das de beber al paciente un jarabe con 75 gramos de glucosa pura. La glucosa en un cuerpo normal \"apaga\" (suprime) a la GH. En la Acromegalia, el tumor rebelde no hace caso al azúcar y la GH no baja a menos de 1 ng/mL (Prueba de supresión, Opción C). Y recuerda, el resonador magnético de la silla turca es el *último* paso para ver el tamaño del tumor, una vez que la bioquímica esté confirmada.",
    "keyPoints": [
      "Cuando veas: Adulto con crecimiento de acras (manos, pies), prognatismo, diastema dental + Síntomas asociados: Síndrome del túnel carpiano bilateral, apnea del sueño, hiperhidrosis + Sospecha diagnóstica o pesquisa de Acromegalia.",
      "Debes pensar en: El test de cribado INICIAL es medir el **IGF-1** (Factor de crecimiento insulino-símil 1). NO medir la GH aleatoria por su pulsatilidad engañosa.",
      "Tema: Endocrinología / Acromegalia."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-36",
    "university": "UCC",
    "examArea": "PEDIATRÍA - HEMATOLOGÍA / INFECTOLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un escolar de 8 años, con diagnóstico conocido de Esferocitosis Hereditaria asintomática (manteniendo usualmente niveles de hemoglobina entre 10-11 g/dL y reticulocitos altos), es traído a urgencias por sus padres. Refieren que el niño tuvo un cuadro de febrícula y una erupción intensamente roja en ambas mejillas (\"signo de la mejilla abofeteada\") hace 5 días. Hoy presenta palidez extrema (\"color papel\"), astenia, taquicardia (FC 145 lpm) y soplo sistólico eyectivo audible en todos los focos. No presenta ictericia ni visceromegalias dolorosas nuevas. Paraclínicos: Hemoglobina 4.2 g/dL (caída masiva). Bilirrubina indirecta y LDH dentro de parámetros casi normales. El dato pivote de laboratorio revela un recuento de **Reticulocitos de 0.1%** (marcadamente disminuido). ¿Cuál es el diagnóstico patogénico y el agente etiológico responsable de esta crisis aguda?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Crisis de secuestro esplénico agudo masivo; etiología vascular oclusiva.",
        "distractorProfile": "wrong_hematological_crisis_presentation",
        "incorrectFeedback": "El secuestro esplénico causa anemia severa, pero cursa con esplenomegalia masiva aguda, dolor abdominal profundo, y la médula ósea hiper-responde lanzando reticulocitos a la sangre periférica (>10-20%), contrario a la reticulocitopenia del paciente."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Crisis hemolítica hiperaguda fulminante inducida por sobreinfección por Epstein-Barr.",
        "distractorProfile": "pathophysiological_clash_with_labs",
        "incorrectFeedback": "Una crisis hemolítica pura destruiría los eritrocitos maduros, liberando niveles astronómicos de bilirrubina indirecta y LDH (aquí normales), y la médula reaccionaría con una intensa reticulocitosis para compensar las pérdidas de sangre periférica."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Crisis Aplásica Transitoria inducida por el Parvovirus B19."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Síndrome Hemofagocítico reactivo a una infección por Streptococcus pyogenes.",
        "distractorProfile": "wrong_systemic_inflammatory_picture",
        "incorrectFeedback": "El síndrome hemofagocítico destruye todas las líneas celulares (pancitopenia), no solo los eritrocitos, y cursa con fiebre continua abrumadora, ferritina estratosférica y esplenomegalia, no siendo el cuadro post-viral aislado aquí descrito."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la crisis aplásica.\n\nLa clave no es la hemólisis.\nLa clave es:\nAnemia hemolítica crónica + eritema infeccioso (mejillas abofeteadas) + anemia grave con reticulocitos casi en cero = crisis aplásica transitoria por parvovirus B19.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Esferocitosis.\n- Mejillas abofeteadas.\n- Palidez extrema.\n- Hemoglobina de 4,2.\n- Sin ictericia nueva.\n- Reticulocitos de 0,1 %.\n\nEsto corresponde a:\nCrisis aplásica por parvovirus B19.\n\nRecordemos la enfermedad:\n• El virus infecta precursores eritroides.\n• Detiene la producción por 7-10 días.\n• Grave si la vida de los glóbulos rojos es corta.\n• Transfusión.\n• Autolimitada.\n\nPor lo tanto:\nParvovirus B19.\n\n¿Por qué la opción C es la respuesta correcta?\nExplica la caída sin hemólisis.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no hay esplenomegalia.\n- Opción B: no hay hemólisis.\n- Opción D: no es el cuadro.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Anemia en esferocitosis = hemólisis.\"\nPero el examen exige priorizar:\nLos reticulocitos.\nEl dato decisivo es:\n0,1 %.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reticulocitos.\n2. Sospechar.\n3. Transfundir.\n4. Aislar.\n5. Seguimiento.\n\nPerlas de examen\n✅ Parvovirus.\n✅ Reticulocitos bajos.\n✅ Mejillas.\n✅ Transfusión.\n✅ Autolimitada.\n\nReferencias\n• AAP Red Book (2024).\n• Young NS, Brown KE. Parvovirus B19. N Engl J Med (2004).\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "C",
    "explanation": "El paciente cursa con una **Crisis Aplásica Transitoria**. Los pacientes con anemias hemolíticas crónicas congénitas (Esferocitosis, Anemia Falciforme, Talasemias) destruyen sus glóbulos rojos muy rápido, por lo que sobreviven gracias a que su médula ósea trabaja al 200% produciendo eritrocitos nuevos constantemente (lo cual se refleja en reticulocitos basales siempre altos, > 5-10%). El **Parvovirus B19** (el virus que causa el Eritema Infeccioso o Quinta Enfermedad, evidenciado aquí por la \"mejilla abofeteada\") tiene un tropismo selectivo y destructivo por los precursores eritroides en la médula ósea, paralizando su producción por 7 a 10 días. En un niño sano esto pasa desapercibido, pero en un niño con Esferocitosis, si \"apagas la fábrica\" de la médula ósea por 10 días, sus glóbulos rojos circulantes morirán de viejos y no habrá reemplazo, sufriendo una anemia profunda, letal y súbita caracterizada por un recuento de **Reticulocitos ausentes o muy bajos (< 1%)**.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., aquí te evalúan si sabes leer el recuento de Reticulocitos. Si un niño con Esferocitosis tiene la hemoglobina en 4, puede ser por dos razones: o destruyó toda la sangre (Crisis hemolítica/secuestro) o dejó de fabricar sangre nueva (Crisis aplásica). ¿Cómo lo sabes? Si es un secuestro en el bazo (Opción A), la médula estará gritando auxilio y botará millones de reticulocitos a la sangre (>15%) tratando de compensar, y el bazo estará enorme. Si es hemólisis (Opción B), la bilirrubina estará altísima, los ojos amarillos y los reticulocitos volando. Pero si los reticulocitos están en CERO, la médula está paralizada. El virus que \"apaga\" a la médula ósea en pediatría y da las mejillas rojas es el Parvovirus B19.",
    "keyPoints": [
      "Cuando veas: Niño con anemia crónica de base (Falciforme, Esferocitosis) + Caída súbita y severa de la Hemoglobina, pero SIN ictericia nueva ni secuestro masivo + Marcador Pivote: Reticulocitos en el piso (ausentes / 0.1%), denotando parálisis de la médula + Pista clínica: \"Mejillas abofeteadas\" (Quinta enfermedad).",
      "Debes pensar en: Crisis Aplásica Transitoria inducida por Parvovirus B19. El tratamiento es soporte transfusional de glóbulos rojos hasta que la médula ósea reinicie operaciones en 1 a 2 semanas.",
      "Tema: Urgencias Hematológicas Pediátricas / Parvovirus B19."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-37",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - GASTROENTEROLOGÍA / NEUROLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 22 años, sin antecedentes psiquiátricos familiares, es llevado a urgencias por su pareja debido al desarrollo de temblor grueso de reposo en la mano derecha, disartria progresiva (dificultad para hablar) e \"inestabilidad al caminar\" que han empeorado en los últimos 3 meses. Adicionalmente, el paciente ha presentado episodios recientes de agresividad inusual y labilidad afectiva extrema. Al examen físico resalta un leve tinte ictérico escleral y hepatomegalia. Los laboratorios revelan: AST 180 U/L, ALT 150 U/L, Fosfatasa Alcalina 45 U/L. Hemoglobina de 11 g/dL con un test de Coombs Directo Negativo y signos de hemólisis leve no inmune. La lámpara de hendidura por el oftalmólogo evidencia la presencia de un anillo marrón-dorado en la periferia de la córnea (membrana de Descemet) bilateralmente. ¿Cuál de los siguientes perfiles bioquímicos confirma la patología metabólica de este paciente?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Ceruloplasmina sérica baja, Cobre sérico total bajo y Cobre urinario en 24 horas francamente elevado."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Saturación de Transferrina > 50%, Ferritina sérica > 1,000 ng/mL y hepcidina suprimida.",
        "distractorProfile": "hemochromatosis_overlap",
        "incorrectFeedback": "Este perfil confirma la Hemocromatosis Hereditaria (sobrecarga de hierro). Aunque causa daño hepático, afecta comúnmente a varones mayores de 40 años, debuta con diabetes y piel bronceada, y carece de la sintomatología neurológica extrapiramidal fulminante de la intoxicación por cobre en jóvenes."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Ceruloplasmina sérica muy elevada, Cobre sérico total elevado y Cobre urinario ausente.",
        "distractorProfile": "logical_but_physiologically_wrong",
        "incorrectFeedback": "Es una falacia instintiva; la ceruloplasmina, al estar mal estructurada por la falla en el empaque del cobre, se degrada rápidamente, por lo cual se encuentra disminuida en el 90% de los pacientes con Wilson clásico. El cobre no se retiene en sangre, sino en los tejidos."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Alfa-1-Antitripsina sérica severamente disminuida con genotipo homocigoto PiZZ.",
        "distractorProfile": "wrong_metabolic_hepatopathy",
        "incorrectFeedback": "El déficit de A1AT produce cirrosis hepática en jóvenes y niños, pero su sello extrahepático es el enfisema pulmonar panacinar basal, no el depósito corneal de anillos de Kayser-Fleischer ni síntomas psiquiátricos por necrosis del putamen."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa la enfermedad de Wilson.\n\nLa clave no es el hierro.\nLa clave es:\nJoven con hepatopatía + síntomas neurológicos y psiquiátricos + hemólisis Coombs negativa + anillo de Kayser-Fleischer = Wilson: ceruloplasmina baja, cobre sérico total bajo y cobre urinario alto.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 22 años.\n- Temblor, disartria, ataxia.\n- Cambios de conducta.\n- Ictericia, hepatomegalia.\n- Hemólisis Coombs negativa.\n- Fosfatasa alcalina baja.\n- Anillo de Kayser-Fleischer.\n\nEsto corresponde a:\nEnfermedad de Wilson.\n\nRecordemos la enfermedad:\n• ATP7B, autosómica recesiva.\n• Ceruloplasmina baja.\n• Cobre urinario alto.\n• Kayser-Fleischer.\n• Quelantes: penicilamina, trientina.\n• Zinc.\n\nPor lo tanto:\nCeruloplasmina baja y cobre urinario alto.\n\n¿Por qué la opción A es la respuesta correcta?\nEs el perfil típico.\n\n¿Por qué fallan las otras opciones?\n- Opción B: es hemocromatosis.\n- Opción C: es el perfil opuesto.\n- Opción D: es déficit de alfa-1.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Exceso de cobre = cobre sérico alto.\"\nPero el examen exige priorizar:\nEl cobre urinario.\nEl dato decisivo es:\nKayser-Fleischer.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Ceruloplasmina.\n3. Cobre urinario.\n4. Genética.\n5. Quelante.\n\nPerlas de examen\n✅ Kayser-Fleischer.\n✅ Ceruloplasmina baja.\n✅ Cobre urinario.\n✅ Fosfatasa baja.\n✅ Joven.\n\nReferencias\n• AASLD Practice Guidance: Wilson Disease (2022).\n• EASL Clinical Practice Guidelines: Wilson's Disease (2012).\n• Harrison. Principios de medicina interna.",
    "correctOptionId": "A",
    "explanation": "El paciente cursa con **Enfermedad de Wilson (Degeneración Hepatolenticular)**, un trastorno autosómico recesivo causado por la mutación del gen *ATP7B*. El defecto impide la excreción del cobre en la bilis y su acoplamiento a la proteína transportadora (ceruloplasmina) en el hígado. Esto provoca la acumulación tóxica masiva de cobre libre primero en el hígado (hepatitis, cirrosis, falla hepática), luego pasa a la sangre destruyendo glóbulos rojos (anemia hemolítica Coombs negativa aguda), y finalmente se deposita en el sistema nervioso central (ganglios basales), causando parkinsonismo juvenil, ataxia, disartria y severos trastornos psiquiátricos. El anillo de Kayser-Fleischer es el depósito de cobre en la córnea y es patognomónico. El perfil bioquímico de oro es contraintuitivo: el cobre total en sangre es **BAJO** (porque la ceruloplasmina, que transporta el 90% del cobre en sangre, se destruye al no acoplarse y sus niveles séricos están en el piso), pero el cobre *libre* (no unido) es alto y se filtra por el riñón masivamente, arrojando un **Cobre Urinario en 24 horas muy elevado** (típicamente >100 mcg/24h).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Esta es la trampa bioquímica de la Enfermedad de Wilson. Cualquiera pensaría que, si te intoxicas con cobre, el cobre en sangre (Opción C) saldrá por las nubes. ¡Falso! El examen del laboratorio mide el \"cobre total\", y como la proteína transportadora (Ceruloplasmina) es deficiente y se destruye rápido, el 90% de la carga de cobre medida en la sangre desaparecerá de los resultados, dando un valor \"bajo\" o normal. Para descubrir la verdad, debes buscar el \"cobre libre\" que se está escapando tóxicamente por la orina; el test de Cobre Urinario de 24 horas mostrará valores astronómicos. A este paciente debes prescribirle D-Penicilamina o Trientina urgentes para quelar el metal, o su cerebro y su hígado sufrirán un daño esclerótico terminal.",
    "keyPoints": [
      "Cuando veas: Adulto JOVEN (<35 años) con problemas motores (Temblor, Parkinsonismo, ataxia) + Síntomas psiquiátricos + Coexistencia de alteración hepática silente o franca (AST/ALT altas) y/o Hemólisis Coombs Negativa + Lámpara de hendidura con anillos de Kayser-Fleischer.",
      "Debes pensar en: Enfermedad de Wilson (Acumulación tóxica de cobre). Perfil clave: Ceruloplasmina BAJA, Cobre total sérico BAJO, pero Cobre en orina de 24h ALTO.",
      "Tema: Hepatopatías Metabólicas / Enfermedad de Wilson."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-38",
    "university": "UCC",
    "examArea": "PEDIATRÍA - ENDOCRINOLOGÍA / GENÉTICA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un recién nacido a término, femenino fenotípicamente, presenta a las 48 horas de vida edema marcado y simétrico en el dorso de las manos y de los pies, asociado a un pliegue nucal redundante y grueso (cuello alado o *pterigium colli*). El embarazo cursó con un higroma quístico cervical detectado en la ecografía del segundo trimestre que resolvió espontáneamente. Al examen físico, los pulsos de las extremidades inferiores son débiles comparados con los braquiales. Ante la sospecha altamente probable de un Síndrome de Turner (Cariotipo 45,X o mosaicismo), ¿cuál de los siguientes estudios complementarios DEBE solicitarse de forma protocolaria e imperativa en el período neonatal para descartar las complicaciones congénitas ocultas más mortales asociadas a este síndrome?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Tomografía de cráneo simple para descartar holoprosencefalia y agenesia del cuerpo calloso.",
        "distractorProfile": "wrong_chromosomopathy_overlap",
        "incorrectFeedback": "La holoprosencefalia y defectos masivos de la línea media cerebral son el sello patognomónico del Síndrome de Patau (Trisomía 13), el cual cursa con labio/paladar hendido y polidactilia, no del Síndrome de Turner, que clásicamente cursa con inteligencia normal."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Radiografía de tórax y ecografía pulmonar para evaluar hipoplasia pulmonar severa por el higroma.",
        "distractorProfile": "wrong_congenital_pulmonary_lesion",
        "incorrectFeedback": "El higroma quístico cervical no comprime la cavidad torácica fetal hasta el punto de generar hipoplasia pulmonar; esta última complicación es típica de la Hernia Diafragmática Congénita o del oligohidramnios masivo (Secuencia de Potter)."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Ecocardiograma transtorácico y Ecografía renal/vías urinarias."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Niveles de 17-hidroxiprogesterona y andrógenos para descartar hiperplasia suprarrenal congénita perdedora de sal.",
        "distractorProfile": "virilization_vs_lymphedema_trap",
        "incorrectFeedback": "La Hiperplasia Suprarrenal Congénita viriliza a las niñas genéticas (genitales ambiguos), pero no produce linfedema periférico congénito ni cuello alado, y su tamizaje se realiza rutinariamente en el cribado metabólico del talón por alteración hidroelectrolítica, no por fenotipo dismórfico somático."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría y genética porque evalúa el estudio de las malformaciones asociadas al síndrome de Turner.\n\nLa clave no es buscar malformaciones del cerebro.\nLa clave es:\nEn toda niña con síndrome de Turner se hacen ecocardiograma y ecografía renal, porque las malformaciones cardíacas y renales son las más frecuentes y peligrosas.\n\n¿Qué está ocurriendo realmente?\nLa recién nacida presenta:\n- Edema de manos y pies (linfedema).\n- Cuello alado (pterigium colli).\n- Antecedente de higroma quístico en la ecografía prenatal.\n- Pulsos más débiles en las piernas que en los brazos.\n\nEsto corresponde a:\nSíndrome de Turner (45,X o mosaicismo), con probable coartación de aorta.\n\nRecordemos las alteraciones del síndrome de Turner:\n• Talla baja y disgenesia gonadal (falla ovárica).\n• Cardiovasculares: válvula aórtica bicúspide (la más frecuente) y coartación de aorta; riesgo de disección aórtica.\n• Renales: riñón en herradura y otras anomalías.\n• Hipotiroidismo, intolerancia a la glucosa, hipoacusia.\n• La inteligencia suele ser normal.\n\nPor lo tanto:\nSe confirma con cariotipo y se pide ecocardiograma (y resonancia cardíaca en el seguimiento) y ecografía renal y de vías urinarias. Seguimiento multidisciplinario: endocrinología (hormona de crecimiento, reemplazo estrogénico en la pubertad), cardiología, audiología y función tiroidea.\n\n¿Por qué la opción C es la respuesta correcta?\nEl ecocardiograma detecta la coartación y la válvula bicúspide, y la ecografía renal detecta las malformaciones urinarias: son los estudios que las guías indican en toda niña recién diagnosticada.\n\n¿Por qué fallan las otras opciones?\n- Opción A (tomografía de cráneo): la holoprosencefalia es típica de la trisomía 13, no del Turner.\n- Opción B (hipoplasia pulmonar): el higroma quístico no produce hipoplasia pulmonar.\n- Opción D (17-hidroxiprogesterona): estudia la hiperplasia suprarrenal congénita, que no produce linfedema ni cuello alado.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Síndrome genético = estudiar el cerebro.\"\nPero el examen exige priorizar:\nLas malformaciones propias del síndrome de Turner.\nEl dato decisivo es:\nPulsos débiles en las piernas (coartación de aorta).\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar Turner por el linfedema y el cuello alado.\n2. Cariotipo.\n3. Ecocardiograma y ecografía renal.\n4. Función tiroidea y audición.\n5. Seguimiento del crecimiento y de la pubertad.\n\nPerlas de examen\n✅ La malformación cardíaca más frecuente es la válvula aórtica bicúspide.\n✅ La coartación de aorta da pulsos débiles en las piernas.\n✅ El riñón en herradura es la anomalía renal clásica.\n✅ La hormona de crecimiento mejora la talla final.\n✅ Linfedema de manos y pies al nacer es una pista clave.\n\nReferencias\n• Gravholt CH, et al. Clinical practice guidelines for the care of girls and women with Turner syndrome (Eur J Endocrinol, 2024).\n• Nelson. Tratado de pediatría.\n• Smith. Patrones reconocibles de malformaciones humanas.",
    "correctOptionId": "C",
    "explanation": "La paciente presenta los signos neonatales cardinales del **Síndrome de Turner (45,X)**: el linfedema duro no compresible de manos y pies (marcador clásico neonatal), cuello alado (residuo del higroma quístico fetal resuelto) y, por semiología, una coartación aórtica (pulsos femorales débiles). Las guías de seguimiento pediátrico y de la Endocrine Society para Síndrome de Turner exigen que TODA niña recién diagnosticada sea sometida a un despistaje exhaustivo de las dos grandes malformaciones estructurales embriológicas asociadas: **1) Malformaciones cardiovasculares izquierdas**, presentes hasta en el 50% de las pacientes (la **Válvula Aórtica Bicúspide** es la más común, y la **Coartación de Aorta** es la más letal en etapa neonatal, exigiendo un ecocardiograma mandatorio); y **2) Malformaciones del tracto urinario**, presentes en un tercio de las pacientes (el **Riñón en Herradura** o agenesia renal, exigiendo ecografía renal).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Esta viñeta integra la genética con el tamizaje clínico práctico. Si recibes a un bebé con el dorso de los pies y manos como \"guantes de boxeo\" acolchados que no dejan fóvea, esa bebé tiene un 90% de probabilidades de ser Turner. El linfedema se debe a la hipoplasia de los vasos linfáticos periféricos. El error trágico es darla de alta por \"lucir bien\"; si no le pides el ecocardiograma (Opción C) antes de que se vaya, a la semana su ductus arterioso se cerrará y la Coartación de Aorta oculta que tiene la hará regresar en paro cardíaco por choque obstructivo. Revisar corazón y riñones de entrada es tu seguro de vida para estas pacientes.",
    "keyPoints": [
      "Cuando veas: Recién nacido \"niña\" con manos y pies hinchados (linfedema) + cuello alado (pterigium colli) + Antecedente prenatal de Higroma Quístico.",
      "Debes pensar en: Síndrome de Turner (Monosomía X). Screening estructural inicial OBLIGATORIO: Corazón (Ecocardiograma buscando Coartación Aórtica / Válvula aórtica bicúspide) y Riñón (Ecografía buscando Riñón en Herradura).",
      "Tema: Trastornos Cromosómicos / Síndrome de Turner."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-39",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - HEMATOLOGÍA / INMUNOLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 42 años, con grupo sanguíneo O Positivo, ingresa politraumatizado por accidente de tránsito. Requiere cirugía de urgencia por ruptura esplénica. Durante el procedimiento intraoperatorio, debido a hemorragia masiva clase IV, se transfunden 4 unidades de Glóbulos Rojos Empaquetados (GRE) despachadas de emergencia (Sangre tipo A Positivo, transfundidas por error humano no cruzado). A los 15 minutos de iniciada la primera transfusión, el anestesiólogo reporta que la presión arterial del paciente cae bruscamente a 50/30 mmHg (Choque profundo), el paciente desarrolla fiebre de 39°C intraoperatoria, taquicardia de 145 lpm y la orina en la sonda vesical se torna súbitamente de color rojo vino oscuro (hemoglobinuria). Se observa sangrado en sábana o rezumamiento incontrolable por todos los bordes de la herida quirúrgica y catéteres. ¿Cuál es el mecanismo fisiopatológico primario y letal de esta reacción adversa transfusional?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Activación de linfocitos T del donante que atacan el tejido del huésped induciendo un síndrome de hipercitocinemia y aplasia medular fulminante.",
        "distractorProfile": "graft_versus_host_overlap",
        "incorrectFeedback": "Esta patogenia corresponde a la Enfermedad de Injerto Contra Huésped asociada a transfusión (TA-GVHD), la cual ocurre semanas después en pacientes severamente inmunosuprimidos que reciben sangre no irradiada, cursando con rash, daño hepático y pancitopenia, no choque agudo en minutos."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Reacción anafiláctica pura mediada por degranulación de mastocitos e histamina frente a proteínas plasmáticas extrañas infundidas en los concentrados eritrocitarios.",
        "distractorProfile": "anaphylaxis_overlap_error",
        "incorrectFeedback": "La anafilaxia transfusional (común en deficiencia de IgA) causa hipotensión severa y broncoespasmo a los pocos minutos, pero se caracteriza por ausencia de hemólisis; por lo tanto, no presenta fiebre, ni hemoglobinuria (orina oscura), ni CID masiva."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Destrucción eritrocitaria extravascular lenta mediada por macrófagos esplénicos al detectar anticuerpos IgG de memoria (aloanticuerpos irregulares).",
        "distractorProfile": "delayed_hemolytic_reaction",
        "incorrectFeedback": "Esta es la Reacción Hemolítica Retardada (mediada por IgG). Se presenta días a semanas posteriores a la transfusión con una caída inexplicable de hemoglobina, ictericia y fiebre leve, siendo asintomática en urgencias y de curso indolente a nivel hemodinámico."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Lisis intravascular aguda de los glóbulos rojos del donante por anticuerpos naturales IgM preformados del receptor, induciendo activación completa y catastrófica del sistema de complemento."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa la reacción hemolítica aguda.\n\nLa clave no es la anafilaxia.\nLa clave es:\nIncompatibilidad ABO = anticuerpos IgM naturales del receptor destruyen los glóbulos rojos del donante dentro del vaso, con activación del complemento: choque, fiebre, hemoglobinuria y CID.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Grupo O.\n- Recibió sangre A.\n- A los 15 minutos.\n- Choque.\n- Fiebre.\n- Hemoglobinuria.\n- Sangrado difuso.\n\nEsto corresponde a:\nReacción hemolítica aguda por incompatibilidad ABO.\n\nRecordemos el manejo:\n• Suspender la transfusión.\n• Líquidos.\n• Diuresis.\n• Manejar la CID.\n• Avisar al banco de sangre.\n\nPor lo tanto:\nLisis intravascular.\n\n¿Por qué la opción D es la respuesta correcta?\nEs el mecanismo.\n\n¿Por qué fallan las otras opciones?\n- Opción A: es injerto contra huésped.\n- Opción B: no explica la hemoglobinuria.\n- Opción C: es la reacción tardía.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Choque en transfusión = anafilaxia.\"\nPero el examen exige priorizar:\nLa hemólisis.\nEl dato decisivo es:\nHemoglobinuria.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Suspender.\n2. Líquidos.\n3. Diuresis.\n4. CID.\n5. Notificar.\n\nPerlas de examen\n✅ ABO.\n✅ IgM.\n✅ Complemento.\n✅ Hemoglobinuria.\n✅ Error humano.\n\nReferencias\n• AABB Technical Manual (2023).\n• Hillyer CD. Transfusion Medicine and Hemostasis.\n• Harrison. Principios de medicina interna.",
    "correctOptionId": "D",
    "explanation": "El paciente cursa con una **Reacción Hemolítica Transfusional Aguda**, el error iatrogénico más mortal en medicina transfusional. En este caso clínico, un paciente O positivo (que posee de forma natural anticuerpos anti-A y anti-B de tipo IgM en su plasma) recibió por error sangre A positivo (cuyos glóbulos rojos están repletos de antígenos A). Los anticuerpos IgM preformados del paciente se adhieren instantáneamente a los glóbulos rojos forasteros y fijan la vía clásica del complemento de forma completa hasta el complejo de ataque a la membrana (C5b-C9). Esto provoca una **hemólisis INTRAvascular fulminante**. La liberación explosiva del estroma de los glóbulos rojos y la hemoglobina libre desencadenan tres catástrofes simultáneas: 1) Activación masiva de bradicininas y citocinas inflamatorias (Fiebre y Choque vasodilatador); 2) Activación del factor tisular llevando a Coagulación Intravascular Diseminada, CID (rezumamiento de sangre por todas las heridas quirúrgicas); y 3) Hemoglobinuria severa que tapa los túbulos y causa Insuficiencia Renal Aguda por necrosis tubular isquémica y tóxica.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un escenario de pesadilla en los hospitales. Tienes que saber diferenciar las complicaciones transfusionales por su fisiopatología. La reacción anafiláctica (Opción B) chocaría al paciente, pero no destruye glóbulos rojos, así que NUNCA habría orina roja (hemoglobinuria) ni sangrado difuso por las heridas por CID. La reacción extravascular tardía (Opción C) ocurre a los 5 a 10 días de transfundido por anticuerpos IgG como el anti-Kidd o anti-Duffy, es muy lenta (extravascular en el bazo), da ictericia pero rara vez es letal con choque agudo. La reacción hemolítica aguda por ABO es la bomba atómica del sistema inmunológico; la IgM hace que las células del donante exploten dentro de la vena del paciente, liberando veneno puro a la circulación sistémica.",
    "keyPoints": [
      "Cuando veas: Paciente recibiendo transfusión de sangre que en MINUTOS presenta choque profundo, fiebre y orina oscura (Hemoglobinuria/Daño renal) + Signos de CID aguda (sangrado por sitios de punción/bordes quirúrgicos).",
      "Debes pensar en: Reacción Hemolítica Aguda (usualmente Incompatibilidad de grupo ABO). Mecanismo: Hemólisis Intravascular por IgM y Complemento. Obliga a suspender transfusión, reanimar con líquidos a chorro para proteger el riñón y notificar a banco de sangre.",
      "Tema: Urgencias Transfusionales / Reacción Hemolítica Aguda."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-40",
    "university": "UCC",
    "examArea": "PEDIATRÍA - NEONATOLOGÍA / URGENCIAS",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un recién nacido a término es atendido en sala de partos. Al nacer llora inmediatamente y presenta un tono adecuado. Sin embargo, minutos después y encontrándose en reposo en la cuna térmica, la enfermera nota que el neonato desarrolla una cianosis central franca. Lo más llamativo es que la cianosis empeora cuando el niño está tranquilo o intentando dormir, pero **desaparece por completo y el bebé recobra un color rosado (se oxigena) cada vez que inicia episodios de llanto intenso**. Al examen físico no hay soplos cardíacos ni retracciones torácicas asimétricas. El intento de pasar una pequeña sonda por las fosas nasales es imposible, encontrando un tope firme en la cavidad posterior de ambas narinas a nivel óseo. ¿Cuál es el diagnóstico más probable y el manejo inicial de soporte OBLIGATORIO en la sala de partos mientras se planea la corrección definitiva?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Atresia de Coanas bilateral; requiere inserción urgente de una cánula orofaríngea (Guedel) o un chupete tipo McGovern para mantener la boca abierta."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Síndrome de Pierre Robin; el tratamiento inmediato exige la intubación nasotraqueal a ciegas.",
        "distractorProfile": "wrong_airway_obstruction_syndrome",
        "incorrectFeedback": "El Síndrome de Pierre Robin se caracteriza por micrognatia severa y glosoptosis (la lengua cae hacia atrás tapando la vía aérea), pero las coanas están permeables; su cianosis no mejora clásicamente con el llanto y la intubación nasotraqueal suele ser extremadamente difícil o contraindicada a ciegas."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Atresia Esofágica tipo A; se requiere colocar al paciente en posición de Trendelenburg invertido e instaurar nutrición parenteral.",
        "distractorProfile": "esophageal_vs_nasal_atresia",
        "incorrectFeedback": "La atresia esofágica produce sialorrea masiva (burbujeo constante por la boca) y episodios de atragantamiento o cianosis al intentar alimentar al bebé, no cianosis de reposo que mejora con el llanto; además, el tope de la sonda en la atresia esofágica ocurre a los 10-12 cm, no a los 3-4 cm."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Hipoplasia Pulmonar bilateral secundaria a Secuencia de Potter; la ventilación invasiva a altas presiones con óxido nítrico es mandatoria y de rescate único.",
        "distractorProfile": "lower_vs_upper_airway_pathology",
        "incorrectFeedback": "La hipoplasia pulmonar causa dificultad respiratoria severa intrínseca y cianosis constante que NO mejora con el llanto, pues el problema radica en el intercambio alveolar y la resistencia vascular pulmonar, no en una simple obstrucción alta."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neonatología porque evalúa la atresia de coanas bilateral, una urgencia que se reconoce por un patrón muy particular.\n\nLa clave no es pensar en una cardiopatía o un problema pulmonar.\nLa clave es:\nCianosis en reposo que mejora con el llanto + imposibilidad de pasar una sonda por la nariz = atresia de coanas bilateral: mantener la boca abierta con una cánula.\n\n¿Qué está ocurriendo realmente?\nEl recién nacido presenta:\n- Llora bien al nacer y tiene buen tono.\n- Cianosis central en reposo o al dormir.\n- La cianosis desaparece cuando llora.\n- Sin soplos ni dificultad respiratoria asimétrica.\n- La sonda no pasa por ninguna de las dos fosas nasales.\n\nEsto corresponde a:\nAtresia de coanas bilateral.\n\nRecordemos la fisiología:\n• El recién nacido respira por la nariz de forma obligatoria durante los primeros meses.\n• Si las dos coanas están cerradas, no puede respirar con la boca cerrada: se pone cianótico en reposo.\n• Al llorar abre la boca, entra el aire y se oxigena (cianosis cíclica o paradójica).\n• Puede asociarse al síndrome CHARGE.\n\nPor lo tanto:\nSe coloca de inmediato una cánula orofaríngea (Guedel) o un chupete tipo McGovern para mantener la boca abierta; si no basta, intubación orotraqueal. Se confirma con tomografía y se planea la corrección quirúrgica. Se buscan otras malformaciones (CHARGE).\n\n¿Por qué la opción A es la respuesta correcta?\nLa cánula orofaríngea o el chupete de McGovern abren una vía respiratoria por la boca y resuelven la obstrucción mientras se programa la cirugía.\n\n¿Por qué fallan las otras opciones?\n- Opción B (Pierre Robin con intubación nasotraqueal): el Pierre Robin produce obstrucción por la lengua y la mandíbula pequeña, con las coanas permeables; además, la intubación a ciegas por la nariz no está indicada.\n- Opción C (atresia esofágica): produce salivación abundante y atragantamiento al comer, y la sonda se detiene a unos 10-12 cm, no en la nariz.\n- Opción D (hipoplasia pulmonar): produce cianosis y dificultad respiratoria constantes, que no mejoran con el llanto.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Cianosis en el recién nacido = cardiopatía.\"\nPero el examen exige priorizar:\nEl patrón de la cianosis: empeora en reposo y mejora al llorar.\nEl dato decisivo es:\nCianosis que desaparece con el llanto y sonda que no pasa por la nariz.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar atresia de coanas ante cianosis que mejora con el llanto.\n2. Intentar pasar una sonda por cada fosa nasal.\n3. Mantener la boca abierta con cánula de Guedel o chupete de McGovern.\n4. Intubar si es necesario.\n5. Tomografía y corrección quirúrgica; buscar el síndrome CHARGE.\n\nPerlas de examen\n✅ El recién nacido respira por la nariz de forma obligatoria.\n✅ Cianosis cíclica: empeora en reposo, mejora con el llanto.\n✅ La atresia unilateral puede pasar desapercibida y dar rinorrea unilateral.\n✅ Se asocia al síndrome CHARGE.\n✅ La tomografía confirma el diagnóstico y el tipo de atresia.\n\nReferencias\n• Cummings. Otorrinolaringología pediátrica.\n• Nelson. Tratado de pediatría.\n• American Academy of Pediatrics: Neonatal airway management.",
    "correctOptionId": "A",
    "explanation": "El recién nacido presenta el cuadro patognomónico de la **Atresia de Coanas Bilateral** (una obstrucción ósea o membranosa congénita de la parte posterior de las fosas nasales). Este defecto revela una particularidad fisiológica crítica: los recién nacidos son **respiradores nasales obligados** durante los primeros meses de vida. Si su nariz está sellada (atresia de coanas), el bebé simplemente se asfixia en silencio cuando tiene la boca cerrada (cianosis cíclica en reposo). Sin embargo, cuando el niño llora, abre la boca, forzando la entrada de aire y resolviendo temporalmente la hipoxia (la clásica cianosis que \"mejora con el llanto\"). La incapacidad de avanzar una sonda nasogástrica más allá de 3-4 cm confirma el tope óseo choanal. El manejo primario no es operar de inmediato; el rescate vital es simplemente **romper el sello labial** asegurando que la boca permanezca abierta. Esto se logra introduciendo una cánula orofaríngea (Tubo de Guedel) o un chupete modificado (Chupete de McGovern, al cual se le recorta la punta), forzando al bebé a respirar por la boca de forma temporal hasta que el cirujano perfore la coana y restablezca la vía aérea nasal.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., esta pregunta es un clásico de fisiología neonatal pura. Recuerda siempre: los bebés no saben respirar por la boca de forma voluntaria al nacer; instintivamente intentan usar la nariz. Si la nariz está tapada por una atresia de coanas, se ahogan en silencio. Pero cuando lloran (por dolor, incomodidad o hipoxia), abren la boca por reflejo y ¡magia! se oxigenan y se ponen rosados. Ese patrón \"cianosis cíclica que mejora con el llanto\" es el diagnóstico en la puerta. No necesitas intubarlo de entrada (Opción B) ni inventar ventilaciones de rescate (Opción D); el truco de supervivencia es simplemente meterle un chupete modificado o una cánula en la boca para obligarlo a respirar por ahí mientras llega el cirujano.",
    "keyPoints": [
      "Cuando veas: Recién nacido con cianosis en reposo que desaparece al llorar + Incapacidad para pasar sonda nasogástrica por ambas narinas.",
      "Debes pensar en: Atresia de Coanas bilateral. El neonato es respirador nasal obligado. Manejo inmediato: Cánula de Guedel o chupete de McGovern para mantener la boca abierta.",
      "Tema: Urgencias Neonatales / Atresia de Coanas."
    ]
  }
];
