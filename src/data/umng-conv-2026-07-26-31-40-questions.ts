import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UMNG — Edición #1 (26 jul 2026) · Preguntas #31–#40.
 */
export const UMNG_CONV_2026_07_26_31_40_QUESTIONS: TrainingQuestion[] = [
  {
    id: "umng-conv-2026-07-26-31",
    university: "UMNG",
    examArea: "TRAUMA / NEUROCIRUGÍA",
    topic: "NEUROCIRUGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un cadete de 20 años sufre un golpe con un bate en la región temporal derecha durante una riña. Inicialmente pierde el conocimiento por 1 minuto, pero luego se levanta, conversa de manera coherente y rechaza atención médica (Intervalo Lúcido). Dos horas después, en su dormitorio, presenta cefalea severa, vómitos en proyectil y deterioro rápido del estado de conciencia. Al ingresar a urgencias: Glasgow 6 (O1, V2, M3), PA 170/90 mmHg, FC 50 lpm. Al examen pupilar se evidencia midriasis paralítica de la pupila derecha (no responde a la luz) y hemiparesia izquierda. ¿Cuál es el diagnóstico anatómico más probable y el vaso sanguíneo responsable de esta catástrofe?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Hematoma Subdural Agudo / Ruptura de venas puente corticales.",
        distractorProfile: "wrong_vessel_and_onset",
        incorrectFeedback: "El hematoma subdural es de origen venoso (venas puente), típico en ancianos o alcohólicos tras traumas menores, y su evolución clínica suele ser más lenta y progresiva, rara vez presentando el clásico 'intervalo lúcido' tan demarcado."
      },
      {
        id: "B",
        label: "B",
        text: "Hematoma Epidural / Laceración de la arteria meníngea media."
      },
      {
        id: "C",
        label: "C",
        text: "Hemorragia Subaracnoidea Traumática / Ruptura de aneurisma de la arteria comunicante posterior.",
        distractorProfile: "aneurysm_vs_trauma",
        incorrectFeedback: "Una hemorragia subaracnoidea traumática causa cefalea y alteración de conciencia, pero no genera focalización pupilar por herniación tan aguda ni el patrón de intervalo lúcido clásico."
      },
      {
        id: "D",
        label: "D",
        text: "Contusión Cerebral Hemorrágica / Laceración del parénquima del lóbulo temporal.",
        distractorProfile: "parenchymal_vs_extraparenchymal",
        incorrectFeedback: "Las contusiones parenquimatosas generan edema y déficit focal inmediato, no un espacio libre de síntomas seguido de compresión masiva lateralizada."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurocirugía y trauma porque evalúa el hematoma epidural, una lesión que mata rápido pero tiene excelente pronóstico si se opera a tiempo.\n\nLa clave no es que el paciente \"esté hablando bien\".\nLa clave es:\nTrauma temporal + intervalo lúcido + deterioro rápido con pupila dilatada ipsilateral = hematoma epidural por lesión de la arteria meníngea media.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Golpe en la región temporal derecha.\n- Pérdida breve de la conciencia, luego recuperación (intervalo lúcido).\n- Dos horas después: cefalea, vómito y deterioro rápido (Glasgow 6).\n- Presión de 170/90 con bradicardia de 50 lpm.\n- Midriasis derecha arreactiva y hemiparesia izquierda.\n\nEsto corresponde a:\nHematoma epidural agudo con herniación uncal.\n\nRecordemos la fisiopatología:\n• El hueso temporal es delgado; la fractura lacera la arteria meníngea media.\n• La sangre arterial despega la duramadre del hueso y forma una colección biconvexa que no cruza las suturas.\n• La masa crece rápido y empuja el uncus del lóbulo temporal.\n• La compresión del tercer par da la pupila dilatada del mismo lado; la del pedúnculo cerebral, la hemiparesia del lado contrario.\n• La hipertensión con bradicardia (respuesta de Cushing) indica hipertensión endocraneana grave.\n\nPor lo tanto:\nSe asegura la vía aérea (Glasgow 6), se hace tomografía de cráneo de inmediato y se lleva a craneotomía urgente para evacuar el hematoma. Mientras tanto: cabecera a 30°, normocapnia y terapia hiperosmolar.\n\n¿Por qué la opción B es la respuesta correcta?\nLa secuencia de golpe temporal, intervalo lúcido y deterioro rápido con signos de herniación es característica del hematoma epidural por lesión de la arteria meníngea media.\n\n¿Por qué fallan las otras opciones?\n- Opción A (subdural por venas puente): es de origen venoso, más frecuente en ancianos y alcohólicos, de evolución más lenta y sin el intervalo lúcido tan marcado. En la tomografía tiene forma de semiluna.\n- Opción C (hemorragia subaracnoidea): produce cefalea y meningismo, pero no la secuencia de intervalo lúcido con herniación lateralizada. El aneurisma de la comunicante posterior no es una causa traumática.\n- Opción D (contusión hemorrágica): produce déficit desde el inicio, sin intervalo libre de síntomas.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Ya se recuperó y conversa, puede irse.\"\nPero el examen exige priorizar:\nEl mecanismo y la evolución en el tiempo.\nEl dato decisivo es:\nIntervalo lúcido seguido de deterioro con pupila dilatada del mismo lado del golpe.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar hematoma epidural ante trauma temporal con intervalo lúcido.\n2. Asegurar la vía aérea si el Glasgow es de 8 o menos.\n3. Tomografía de cráneo sin contraste urgente.\n4. Medidas contra la hipertensión endocraneana.\n5. Craneotomía y evacuación urgente.\n\nPerlas de examen\n✅ Epidural: arteria meníngea media, forma biconvexa (de lente), no cruza suturas.\n✅ Subdural: venas puente, forma de semiluna, sí cruza suturas.\n✅ Herniación uncal: pupila dilatada del mismo lado y hemiparesia del lado contrario.\n✅ La tríada de Cushing (hipertensión, bradicardia y respiración irregular) indica hipertensión endocraneana grave.\n✅ Operado a tiempo, el hematoma epidural tiene buen pronóstico.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición (American College of Surgeons).\n• Brain Trauma Foundation: Guidelines for the Management of Severe Traumatic Brain Injury, 4.ª edición (2016).\n• Greenberg. Manual de neurocirugía.",
    correctOptionId: "B",
    explanation: "Es la descripción de libro de un hematoma epidural (Hematoma Epidural agudo complicado con Herniación Uncal). La presentación bifásica (pérdida de conciencia inicial + \"Intervalo Lúcido\" + deterioro fulminante) es patognomónica. El golpe en la región temporal lacera clásicamente la arteria meníngea media. La triada de Cushing (hipertensión + bradicardia) indica hipertensión endocraneana (HIC) severa. La midriasis derecha (compresión del III par craneal ipsilateral) y hemiparesia izquierda (compresión del pedúnculo cerebral contralateral) configuran el síndrome de Herniación Uncal.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nColega, este es el paciente que te mata en urgencias si lo dejas sentado en la sala de espera porque \"está hablando normal\". Ese \"intervalo lúcido\" es el tiempo que tarda la sangre arterial a 120 mmHg en despegar la duramadre del hueso. Cuando lo logra, el hematoma aplasta el lóbulo temporal contra el tallo cerebral (herniación). Si ves que el paciente respira lento, la presión sube y el corazón se pone lento (Reflejo de Cushing), el cerebro se está asfixiando. ¡Tubo a la tráquea, manitol o salina hipertónica y a quirófano en menos de 30 minutos!",
    keyPoints: [
      "Cuando veas: Trauma temporal + Intervalo lúcido + Pupila dilatada ipsilateral + Hemiparesia contralateral.",
      "Debes pensar en: Hematoma Epidural por ruptura de la Arteria Meníngea Media. TAC: hiperdensidad biconvexa.",
      "Tema: ATLS / Neurocirugía Trauma Craneoencefálico."
    ]
  },
  {
    id: "umng-conv-2026-07-26-32",
    university: "UMNG",
    examArea: "MEDICINA TROPICAL / INFECTOLOGÍA",
    topic: "INFECTOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un soldado de 30 años es evacuado tras pasar dos semanas de patrullaje en zonas pantanosas e inundadas del Chocó. Consulta por 7 días de fiebre alta, escalofríos, mialgias incapacitantes (especialmente en las pantorrillas) y cefalea intensa. Al examen físico: ictericia marcada en piel y escleras, inyección conjuntival severa bilateral (sin secreción purulenta) y hepatomegalia. Los laboratorios muestran: Bilirrubina total 8.5 mg/dL (a predominio directo), Creatinina 3.2 mg/dL, BUN 85 mg/dL, Plaquetas 40.000 y CPK 1.500 U/L. Gota gruesa negativa para hemoparásitos. ¿Cuál es el diagnóstico más probable y el tratamiento antibiótico de elección intravenoso?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Malaria severa por Plasmodium falciparum / Artesunato intravenoso.",
        distractorProfile: "similar_tropical_syndrome",
        incorrectFeedback: "Aunque la clínica de fiebre, ictericia y falla renal es idéntica a la malaria severa, la gota gruesa negativa, la inyección conjuntival y el dolor en pantorrillas apuntan lejos del Plasmodium y directo a la bacteria espiroqueta."
      },
      {
        id: "B",
        label: "B",
        text: "Fiebre Amarilla / Tratamiento de soporte exclusivo (no hay antibiótico efectivo).",
        distractorProfile: "viral_hemorrhagic_fever",
        incorrectFeedback: "La fiebre amarilla da ictericia y falla renal, pero característicamente presenta el Signo de Faget (fiebre alta con bradicardia relativa) y la inyección conjuntival no es su sello clínico."
      },
      {
        id: "C",
        label: "C",
        text: "Leptospirosis (Síndrome de Weil) / Penicilina G cristalina o Ceftriaxona."
      },
      {
        id: "D",
        label: "D",
        text: "Dengue Grave / Cristaloides isotónicos y transfusión de plaquetas.",
        distractorProfile: "common_vector_borne",
        incorrectFeedback: "El dengue no suele cursar con falla renal oligúrica aguda ni ictericia severa como presentación principal, predominando la fuga capilar y el choque hipovolémico."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina tropical en Colombia porque evalúa el reconocimiento de la leptospirosis grave y su tratamiento.\n\nLa clave no es pensar en malaria por la fiebre con ictericia.\nLa clave es:\nAgua estancada + inyección conjuntival + dolor en pantorrillas + ictericia con falla renal = leptospirosis grave (síndrome de Weil).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Dos semanas de patrullaje en zonas inundadas del Chocó.\n- Fiebre alta, escalofríos, cefalea y mialgias intensas en pantorrillas.\n- Inyección conjuntival bilateral sin secreción.\n- Ictericia con bilirrubina directa de 8,5 mg/dL.\n- Creatinina de 3,2 mg/dL, plaquetas de 40.000 y CPK elevada.\n- Gota gruesa negativa.\n\nEsto corresponde a:\nLeptospirosis grave con ictericia, lesión renal aguda y trombocitopenia: síndrome de Weil.\n\nRecordemos la enfermedad:\n• La Leptospira es una espiroqueta que eliminan en la orina las ratas y otros animales.\n• Entra por la piel lesionada o las mucosas al contacto con agua o lodo contaminados (inundaciones, arrozales, minería, operaciones militares).\n• Produce vasculitis: daña el hígado, el riñón, el músculo (CPK alta) y el pulmón (hemorragia pulmonar).\n• La inyección conjuntival (sufusión) y las mialgias en pantorrillas son muy característicos.\n\nPor lo tanto:\nSe hospitaliza y se inicia penicilina G cristalina IV o ceftriaxona IV, con soporte de la falla renal (líquidos, diálisis si hace falta) y vigilancia de la hemorragia pulmonar. Se confirma con serología (MAT, ELISA IgM) o PCR, y se notifica al SIVIGILA.\n\n¿Por qué la opción C es la respuesta correcta?\nEl cuadro clínico y epidemiológico es de leptospirosis grave, y su tratamiento de elección en el paciente hospitalizado es la penicilina G IV o la ceftriaxona.\n\n¿Por qué fallan las otras opciones?\n- Opción A (malaria grave): también da fiebre, ictericia y falla renal, pero la gota gruesa es negativa, y la inyección conjuntival y el dolor en pantorrillas orientan a leptospirosis.\n- Opción B (fiebre amarilla): da ictericia, falla renal y sangrado, con bradicardia relativa (signo de Faget); el contexto de agua estancada, la sufusión conjuntival y la CPK alta apuntan a leptospirosis, que sí tiene antibiótico.\n- Opción D (dengue grave): predomina la fuga de plasma con choque; la ictericia intensa con falla renal no es su presentación típica.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Fiebre e ictericia en el Chocó = malaria.\"\nPero el examen exige priorizar:\nLa exposición a agua estancada y los signos característicos.\nEl dato decisivo es:\nInyección conjuntival + mialgias en pantorrillas + gota gruesa negativa.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Preguntar por contacto con agua o lodo contaminados.\n2. Buscar sufusión conjuntival, mialgias en pantorrillas e ictericia.\n3. Evaluar la función renal, la CPK, las plaquetas y la oxigenación.\n4. Iniciar penicilina G o ceftriaxona IV en la forma grave (doxiciclina en la leve).\n5. Confirmar con serología o PCR y notificar.\n\nPerlas de examen\n✅ Síndrome de Weil: ictericia + falla renal + hemorragias.\n✅ La sufusión conjuntival sin secreción es muy sugestiva de leptospirosis.\n✅ Forma leve: doxiciclina oral; forma grave: penicilina G o ceftriaxona IV.\n✅ La hemorragia pulmonar es la complicación más letal.\n✅ La doxiciclina semanal sirve como profilaxis en exposiciones de alto riesgo.\n\nReferencias\n• Instituto Nacional de Salud de Colombia: Protocolo de vigilancia en salud pública de leptospirosis.\n• Organización Mundial de la Salud: Human leptospirosis: guidance for diagnosis, surveillance and control.\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
    correctOptionId: "C",
    explanation: "El paciente cursa con Leptospirosis en su forma grave (Síndrome de Weil). El antecedente epidemiológico (aguas estancadas/pantanos) + Inyección conjuntival + Mialgias en pantorrillas severas son la clave. El Síndrome de Weil es la tríada de: Ictericia (bilirrubina a predominio directo) + Lesión Renal Aguda + Diátesis hemorrágica/Trombocitopenia. El tratamiento de primera línea avalado por la OMS y guías colombianas para la fase severa (hospitalizada) es la Penicilina G intravenosa o la Ceftriaxona. (Para la fase leve ambulatoria se usa Doxiciclina).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., si ves a un soldado o a un campesino que se metió a una poza de agua estancada y llega con los ojos rojos como un vampiro y sin poder caminar por el dolor en los gemelos, es una Leptospirosis. Los ratones orinan el agua, la espiroqueta entra por la piel macerada y destruye los capilares del hígado y el riñón. La Doxiciclina es fabulosa si el paciente llega caminando, pero si llega amarillo como un Simpson y sin orinar (Síndrome de Weil), trátalo con Ceftriaxona por la vena o lo perderás por diálisis.",
    keyPoints: [
      "Cuando veas: Aguas estancadas/inundaciones + Inyección conjuntival + Dolor en pantorrillas.",
      "Debes pensar en: Leptospirosis. Si hay Ictericia + Falla Renal = Síndrome de Weil.",
      "Tema: Infectología / Zoonosis Tropicales."
    ]
  },
  {
    id: "umng-conv-2026-07-26-33",
    university: "UMNG",
    examArea: "MEDICINA DE URGENCIAS / TOXICOLOGÍA",
    topic: "TOXICOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Se desata un incendio estructural en unos dormitorios militares con quema abundante de plásticos y poliuretano. Un soldado de 21 años es rescatado inconsciente del interior de la habitación. Al ingreso a urgencias: Glasgow 4, PA 70/40 mmHg, FC 140 lpm, FR 32 rpm. Presenta hollín en fosas nasales y boca. La pulsoximetría marca SatO2 de 99%. Se toman unos gases arteriales y venosos centrales que reportan: pH 6.95, HCO3 6 mEq/L, Lactato 14 mmol/L. Extrañamente, la sangre venosa extraída del catéter central luce de un color \"rojo brillante\" muy similar a la arterial. ¿Cuál es el antídoto específico que debe administrarse de INMEDIATO ante esta sospecha toxicológica?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Hidroxocobalamina intravenosa."
      },
      {
        id: "B",
        label: "B",
        text: "Oxígeno hiperbárico y azul de metileno.",
        distractorProfile: "methemoglobinemia_treatment",
        incorrectFeedback: "El azul de metileno es el tratamiento para la Metahemoglobinemia, no para el cianuro."
      },
      {
        id: "C",
        label: "C",
        text: "Flumazenil y Naloxona.",
        distractorProfile: "common_antidote_cocktail",
        incorrectFeedback: "Estos son antídotos para benzodiacepinas y opioides; no tienen efecto en la asfixia celular química."
      },
      {
        id: "D",
        label: "D",
        text: "Tiosulfato de sodio y Nitrito de amilo exclusivamente.",
        distractorProfile: "obsolete_cyanide_kit",
        incorrectFeedback: "Aunque el 'Kit de Cianuro' clásico se ha usado por décadas, los nitritos actúan induciendo metahemoglobinemia. En una víctima de incendio que ya tiene intoxicación por Monóxido de Carbono (CO), inducir metahemoglobinemia compromete aún más el transporte de oxígeno y puede ser letal."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa el cianuro en incendios.\n\nLa clave no es el azul de metileno.\nLa clave es:\nIncendio con plásticos + coma, choque y acidosis láctica grave + sangre venosa roja brillante = cianuro: hidroxocobalamina IV.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Rescatado de un incendio con plásticos.\n- Glasgow de 4.\n- Choque.\n- Hollín.\n- Saturación de 99 % (falsa).\n- pH de 6,95 y lactato de 14.\n- Sangre venosa roja.\n\nEsto corresponde a:\nIntoxicación por cianuro.\n\nRecordemos la enfermedad:\n• El cianuro bloquea el uso del oxígeno.\n• La sangre venosa vuelve oxigenada.\n• Lactato muy alto.\n• Hidroxocobalamina: antídoto en incendios.\n• Los nitritos empeoran si hay monóxido de carbono.\n\nPor lo tanto:\nSe da oxígeno al 100 % e hidroxocobalamina.\n\n¿Por qué la opción A es la respuesta correcta?\nEs el antídoto indicado.\n\n¿Por qué fallan las otras opciones?\n- Opción B (azul de metileno): es para metahemoglobinemia.\n- Opción C (flumazenil y naloxona): no corresponde.\n- Opción D (nitritos): empeoran con monóxido.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Saturación de 99 % = bien oxigenado.\"\nPero el examen exige priorizar:\nEl lactato.\nEl dato decisivo es:\nSangre venosa roja con lactato de 14.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Vía aérea.\n2. Oxígeno al 100 %.\n3. Hidroxocobalamina.\n4. Carboxihemoglobina.\n5. Soporte.\n\nPerlas de examen\n✅ Sangre venosa roja.\n✅ Lactato alto.\n✅ Hidroxocobalamina.\n✅ Plásticos.\n✅ Saturación falsa.\n\nReferencias\n• Goldfrank's Toxicologic Emergencies.\n• Borron SW, et al. Hydroxocobalamin for acute cyanide poisoning in smoke inhalation. Ann Emerg Med (2007).\n• Ministerio de Salud de Colombia: Guías para el manejo de urgencias toxicológicas.",
    correctOptionId: "A",
    explanation: "El diagnóstico es intoxicación aguda por Cianuro (asociada a intoxicación por Monóxido de Carbono). Combustión de plásticos/poliuretano + Acidosis láctica masiva + Sangre venosa rojo brillante (arterialización venosa) = Bloqueo de la Citocromo C Oxidasa. Las células no pueden extraer ni usar el oxígeno de la sangre, por lo que la sangre venosa regresa a los pulmones tan rica en O2 como cuando salió (rojo brillante). La Hidroxocobalamina (precursor de vitamina B12) es el antídoto moderno de primera línea para el cianuro. Se une directamente al cianuro intravascular formando cianocobalamina (Vitamina B12), la cual es inofensiva y se excreta en la orina.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nSi a un paciente asfixiado en un incendio lo ves con la sangre venosa igual de roja que la arterial, es porque su mitocondria se paralizó. El oxígeno pasa de largo. El cianuro bloquea el motor celular. Si le das el antiguo antídoto de nitritos (Opción D), oxidas la poca hemoglobina sana que le queda, y lo rematas. La Hidroxocobalamina es una maravilla biológica: atrapa el cianuro, se convierte en Vitamina B12 y el paciente la orina rosada. ¡Súper elegante y salva vidas!",
    keyPoints: [
      "Cuando veas: Incendio en espacio cerrado con plásticos + Acidosis láctica severa sin hipoxia (SatO2 99%) + Sangre venosa roja brillante.",
      "Debes pensar en: Intoxicación por Cianuro. Antídoto de elección: Hidroxocobalamina.",
      "Tema: Toxicología / Intoxicación por Humo y Gases."
    ]
  },
  {
    id: "umng-conv-2026-07-26-34",
    university: "UMNG",
    examArea: "CIRUGÍA GENERAL / VASCULAR",
    topic: "CIRUGÍA VASCULAR",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un joven de 25 años ingresa al servicio de urgencias tras recibir un disparo en la cara posterior de la rodilla derecha (fosa poplítea). Al examen físico, el paciente está ansioso. La extremidad inferior derecha se encuentra pálida, fría, con un llenado capilar de 5 segundos. No se palpan los pulsos pedio ni tibial posterior (estando los contralaterales presentes). A través de la herida se observa un sangrado pulsátil rojo rutilante y la formación de un hematoma rápidamente expansivo en la fosa poplítea. ¿Cuál es el siguiente paso diagnóstico o terapéutico más adecuado según los lineamientos de ATLS en trauma vascular periférico?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Solicitar una Angio-TC de miembros inferiores urgente para localizar exactamente la lesión arterial.",
        distractorProfile: "unnecessary_imaging_delay",
        incorrectFeedback: "Los estudios de imagen son mandatorios cuando el paciente tiene 'Signos Blandos'. Perder tiempo en imágenes cuando el vaso está francamente roto condena la extremidad a la amputación por isquemia prolongada."
      },
      {
        id: "B",
        label: "B",
        text: "Solicitar una Ecografía Doppler arterial y venosa en el servicio de urgencias.",
        distractorProfile: "inadequate_imaging_modality",
        incorrectFeedback: "Igualmente innecesario y retrasaría el manejo definitivo ante signos duros de trauma vascular."
      },
      {
        id: "C",
        label: "C",
        text: "Medir el Índice Tobillo-Brazo (ITB) y, si es menor a 0.9, proceder con arteriografía formal.",
        distractorProfile: "soft_signs_workup",
        incorrectFeedback: "El ITB y la arteriografía están indicados para signos blandos, no para isquemia clínica severa y sangrado activo."
      },
      {
        id: "D",
        label: "D",
        text: "Trasladar inmediatamente al paciente al quirófano para exploración quirúrgica vascular."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de trauma porque evalúa los signos duros de lesión vascular.\n\nLa clave no es pedir imágenes.\nLa clave es:\nHerida en la extremidad con sangrado pulsátil, hematoma en expansión, sin pulsos e isquemia = signos duros: quirófano de inmediato.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Disparo en la fosa poplítea.\n- Pierna pálida y fría.\n- Sin pulsos distales.\n- Sangrado pulsátil.\n- Hematoma en expansión.\n\nEsto corresponde a:\nLesión de la arteria poplítea con signos duros.\n\nRecordemos los signos:\n• Duros: sangrado pulsátil, hematoma en expansión, soplo o frémito, ausencia de pulsos, isquemia.\n• Blandos: hematoma estable, pulso disminuido, déficit nervioso.\n• Duros: cirugía.\n• Blandos: índice tobillo-brazo o imagen.\n• Poplítea: alto riesgo de amputación.\n\nPor lo tanto:\nSe controla el sangrado y se lleva al quirófano.\n\n¿Por qué la opción D es la respuesta correcta?\nLos signos duros exigen cirugía.\n\n¿Por qué fallan las otras opciones?\n- Opción A (angio-TC): retrasa.\n- Opción B (Doppler): retrasa.\n- Opción C (índice tobillo-brazo): es para signos blandos.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que localizar la lesión.\"\nPero el examen exige priorizar:\nEl tiempo.\nEl dato decisivo es:\nSangrado pulsátil.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Controlar sangrado.\n2. Identificar signos duros.\n3. Quirófano.\n4. Reparar.\n5. Fasciotomía.\n\nPerlas de examen\n✅ Signos duros: quirófano.\n✅ Signos blandos: imagen.\n✅ Poplítea: alto riesgo.\n✅ Fasciotomía.\n✅ Índice tobillo-brazo.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición.\n• EAST Practice Management Guideline: Penetrating Lower Extremity Arterial Trauma (2012).\n• Feliciano, Mattox y Moore. Trauma.",
    correctOptionId: "D",
    explanation: "El paciente presenta Trauma vascular periférico agudo con 'Signos Duros' de lesión vascular (sangrado pulsátil, hematoma expansivo, palidez, ausencia de pulsos). Los pacientes con Signos Duros (Ausencia de pulsos, Isquemia distal clínica [6 Ps], Sangrado pulsátil activo, Hematoma pulsátil o expansivo, Frémito o Soplo en la herida) tienen indicación de EXPLORACIÓN QUIRÚRGICA INMEDIATA sin necesidad de estudios de imagen previos.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., la arteria poplítea no perdona. A las 6 horas de estar ligada, el músculo se muere. Si un paciente llega botando sangre a chorros por detrás de la rodilla y el pie está frío como el hielo, ¡no llames al radiólogo! Todo ese tiempo la pierna se está ahogando. Llama al cirujano vascular o al general, preparen la sala, pasen heparina sistémica (si no hay contraindicación) y a reparar ese vaso con un injerto de safena. El bisturí es el único Doppler que necesitas aquí.",
    keyPoints: [
      "Cuando veas: Trauma penetrante de extremidades con Signos DUROS (Ausencia de pulso, soplo, hematoma que crece, sangrado a chorro).",
      "Debes pensar en: QUIRÓFANO DIRECTO. Signos blandos ameritan estudios de imagen, los duros NO.",
      "Tema: ATLS / Trauma Vascular Periférico."
    ]
  },
  {
    id: "umng-conv-2026-07-26-35",
    university: "UMNG",
    examArea: "MEDICINA INTERNA / NEUMOLOGÍA",
    topic: "NEUMOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un paciente masculino de 55 años, en su quinto día de recuperación posquirúrgica tras un reemplazo total de cadera, presenta de forma súbita disnea severa, dolor torácico pleurítico y diaforesis. Minutos después, pierde el conocimiento (síncope) y es reanimado en el piso. Al evaluarlo: paciente estuporoso, cianótico, PA 70/40 mmHg, FC 135 lpm, FR 35 rpm, SatO2 78% con FiO2 al 100%. Hay ingurgitación yugular marcada. El electrocardiograma (ECG) muestra taquicardia sinusal, bloqueo completo de rama derecha de novo y el patrón S1Q3T3. Un ecocardiograma a los pies de la cama revela el ventrículo derecho severamente dilatado y con hipocinesia de su pared libre (Signo de McConnell). Teniendo en cuenta la gravedad inminente del cuadro, ¿cuál es el tratamiento farmacológico OBLIGATORIO Y DEFINITIVO en este momento?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Infusión de Heparina No Fraccionada a dosis plenas de anticoagulación.",
        distractorProfile: "stable_pe_treatment",
        incorrectFeedback: "La heparina evitará que el trombo siga creciendo, pero NO disuelve el coágulo gigante que ya está obstruyendo la arteria pulmonar principal. En un TEP Masivo con choque, la heparina sola es insuficiente y el paciente morirá de falla ventricular derecha."
      },
      {
        id: "B",
        label: "B",
        text: "Administración de Alteplasa (rt-PA) intravenosa inmediata para trombólisis sistémica."
      },
      {
        id: "C",
        label: "C",
        text: "Colocación de un filtro de vena cava inferior de urgencia.",
        distractorProfile: "prevention_not_treatment",
        incorrectFeedback: "El filtro de vena cava previene nuevos émbolos si hay contraindicación absoluta para anticoagular, pero no arregla el colapso hemodinámico actual."
      },
      {
        id: "D",
        label: "D",
        text: "Administración de Rivaroxabán o Apixabán oral por sonda nasogástrica.",
        distractorProfile: "doac_in_shock",
        incorrectFeedback: "Los anticoagulantes directos orales (DOACs) son excelentes para el manejo a largo plazo del TEP estable (bajo riesgo), pero su absorción es nula en el choque y no son fibrinolíticos."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neumología y urgencias porque evalúa el tratamiento del tromboembolismo pulmonar de alto riesgo.\n\nLa clave no es solo anticoagular.\nLa clave es:\nTEP con choque o falla del ventrículo derecho con inestabilidad = trombólisis sistémica inmediata.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Quinto día después de un reemplazo de cadera (alto riesgo de trombosis).\n- Disnea súbita, dolor pleurítico y síncope.\n- Presión de 70/40, taquicardia de 135 y saturación de 78 % con oxígeno.\n- Ingurgitación yugular.\n- ECG con bloqueo de rama derecha y patrón S1Q3T3.\n- Ecocardiograma con ventrículo derecho dilatado e hipocinético (signo de McConnell).\n\nEsto corresponde a:\nTromboembolismo pulmonar de alto riesgo (masivo), con choque obstructivo.\n\nRecordemos la clasificación del riesgo del TEP (ESC):\n• Alto riesgo: hipotensión sostenida o choque. Tratamiento: trombólisis.\n• Riesgo intermedio: estable, pero con disfunción del ventrículo derecho o troponina alta. Tratamiento: anticoagulación y vigilancia (trombólisis de rescate si se deteriora).\n• Bajo riesgo: estable, sin disfunción ventricular. Tratamiento: anticoagulación, incluso ambulatoria.\n\nPor lo tanto:\nSe administra alteplasa IV (100 mg en 2 horas, o esquemas acelerados en paro) junto con la anticoagulación con heparina no fraccionada. Si la trombólisis está contraindicada o falla: embolectomía quirúrgica o tratamiento con catéter.\n\n¿Por qué la opción B es la respuesta correcta?\nEn el TEP con choque, la trombólisis sistémica disuelve el trombo, alivia la sobrecarga del ventrículo derecho y es la única terapia farmacológica que reduce la mortalidad de forma inmediata.\n\n¿Por qué fallan las otras opciones?\n- Opción A (solo heparina): evita que el trombo crezca, pero no lo disuelve; en el TEP masivo con choque es insuficiente.\n- Opción C (filtro de vena cava): se usa si la anticoagulación está contraindicada; no resuelve la obstrucción actual.\n- Opción D (anticoagulantes orales): son útiles en el TEP estable; no disuelven el trombo y se absorben mal en el choque.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"TEP = heparina.\"\nPero el examen exige priorizar:\nLa estratificación del riesgo según la estabilidad hemodinámica.\nEl dato decisivo es:\nHipotensión con ventrículo derecho dilatado.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar TEP ante disnea súbita en un paciente con factores de riesgo.\n2. Evaluar la estabilidad hemodinámica.\n3. Inestable: ecocardiograma a la cabecera; si hay disfunción del ventrículo derecho, trombólisis.\n4. Estable: angiotomografía y anticoagulación según el riesgo.\n5. Si la trombólisis está contraindicada: embolectomía quirúrgica o por catéter.\n\nPerlas de examen\n✅ El hallazgo más frecuente en el ECG del TEP es la taquicardia sinusal; el S1Q3T3 aparece en una minoría.\n✅ TEP de alto riesgo = hipotensión o choque.\n✅ El signo de McConnell es hipocinesia de la pared libre del ventrículo derecho con ápex conservado.\n✅ La cirugía de reemplazo de cadera o rodilla es un factor de riesgo mayor.\n✅ El dímero D solo sirve para descartar TEP en pacientes de baja probabilidad.\n\nReferencias\n• ESC Guidelines for the diagnosis and management of acute pulmonary embolism (2019).\n• American College of Chest Physicians: Antithrombotic Therapy for VTE Disease (CHEST, 2021).\n• Harrison. Principios de medicina interna.",
    correctOptionId: "B",
    explanation: "El paciente presenta un Tromboembolismo Pulmonar (TEP) Masivo (o de alto riesgo) indicado por Inestabilidad hemodinámica profunda (PA 70/40, síncope, estupor) + Falla del ventrículo derecho aguda demostrada (Ecocardiograma con dilatación del VD). La intervención de primera línea recomendada por las guías para salvar la vida es la Fibrinólisis Sistémica (Alteplasa, Tenecteplasa). Disuelve el coágulo en minutos, destapando el pulmón y salvando al ventrículo derecho.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nEl patrón S1Q3T3 que te enseñaron en la universidad es famoso, pero solo aparece en el 20% de los pacientes. Lo que no puedes fallar es en la conducta. El ventrículo derecho de este paciente está inflado como un globo tratando de empujar sangre contra una pared de concreto (el coágulo). Si le das solo Heparina, estás cruzando los dedos para que sus propias enzimas disuelvan la pared antes de que el ventrículo falle. ¡No hay tiempo! Ponle la Alteplasa, rompe el coágulo y revive ese corazón derecho.",
    keyPoints: [
      "Cuando veas: TEP Inestable/Masivo (Hipotensión <90 mmHg o Choque) + Falla ventricular derecha aguda.",
      "Debes pensar en: Trombólisis sistémica inmediata (Alteplasa/rt-PA).",
      "Tema: Neumología / Tromboembolismo Pulmonar."
    ]
  },
  {
    id: "umng-conv-2026-07-26-36",
    university: "UMNG",
    examArea: "PEDIATRÍA / CIRUGÍA PEDIÁTRICA",
    topic: "CIRUGÍA PEDIÁTRICA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un lactante varón de 8 meses, previamente sano, es llevado a urgencias por la madre debido a episodios de llanto inconsolable de inicio brusco. La madre describe que el niño grita, palidece y flexiona las rodillas hacia el abdomen durante unos minutos, luego se calma y parece letárgico, repitiendo el ciclo cada 20 minutos. Hace una hora presentó vómito alimentario y acaba de realizar una deposición sanguinolenta mezclada con moco (aspecto de \"jalea de grosella\"). Al examen físico se palpa una masa abdominal en forma de \"salchicha\" en el cuadrante superior derecho, y la fosa ilíaca derecha se percibe vacía (Signo de Dance). El diagnóstico se confirma mediante ecografía. ¿Cuál es el tratamiento inicial de elección (Gold Standard) para este cuadro clínico en ausencia de signos de peritonitis generalizada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Reducción hidrostática (enema de bario o aire) bajo guía fluoroscópica o ecográfica."
      },
      {
        id: "B",
        label: "B",
        text: "Cirugía abierta inmediata para resección intestinal y anastomosis.",
        distractorProfile: "premature_surgery",
        incorrectFeedback: "La cirugía se reserva ESTRICTAMENTE para casos donde el enema falla, o si el paciente ingresa inestable, con signos de peritonitis franca o neumoperitoneo (perforación)."
      },
      {
        id: "C",
        label: "C",
        text: "Observación clínica estrecha por 24 horas y administración de Buscapina y procinéticos.",
        distractorProfile: "harmful_conservative_management",
        incorrectFeedback: "Dar antiespasmódicos es mala praxis. El intestino se está isquemizando por estrangulación de la vasculatura mesentérica; retrasar la reducción causa necrosis y peritonitis."
      },
      {
        id: "D",
        label: "D",
        text: "Manejo con hidratación intravenosa, antibióticos y paso de sonda nasogástrica exclusivamente.",
        distractorProfile: "incomplete_treatment",
        incorrectFeedback: "Medidas de soporte importantes, pero ineficaces para revertir la obstrucción anatómica."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía pediátrica porque evalúa el tratamiento de primera línea de la invaginación intestinal.\n\nLa clave no es operar de entrada.\nLa clave es:\nEn el lactante estable sin peritonitis, la invaginación se reduce con un enema neumático o hidrostático guiado por imagen.\n\n¿Qué está ocurriendo realmente?\nEl lactante presenta:\n- 8 meses de edad.\n- Crisis de llanto con palidez y flexión de las piernas cada 20 minutos.\n- Letargia entre las crisis.\n- Vómito y deposición con sangre y moco (\"jalea de grosella\").\n- Masa en forma de salchicha en el cuadrante superior derecho y fosa ilíaca derecha vacía (signo de Dance).\n\nEsto corresponde a:\nInvaginación intestinal (intususcepción) ileocólica.\n\nRecordemos la fisiopatología:\n• Un segmento de intestino se introduce dentro del siguiente, casi siempre el íleon dentro del colon.\n• En el lactante, el punto de arrastre suele ser una hiperplasia de las placas de Peyer tras una infección viral.\n• Se comprimen las venas del mesenterio: edema, sangrado de la mucosa (jalea de grosella) y, si no se resuelve, isquemia y perforación.\n• Es la causa más frecuente de obstrucción intestinal entre los 6 meses y los 3 años.\n\nPor lo tanto:\nSe confirma con ecografía (imagen en \"diana\" o \"dona\"), se hidrata al niño y, si no hay peritonitis, perforación ni choque, se hace reducción con enema de aire o de líquido bajo guía ecográfica o fluoroscópica, con el cirujano disponible.\n\n¿Por qué la opción A es la respuesta correcta?\nLa reducción con enema es diagnóstica y terapéutica, tiene éxito en más del 80 % de los casos y evita la cirugía.\n\n¿Por qué fallan las otras opciones?\n- Opción B (cirugía inmediata): se reserva para la falla del enema, la peritonitis, la perforación o la inestabilidad.\n- Opción C (observación con antiespasmódicos): retrasa la reducción mientras el intestino se isquemiza.\n- Opción D (solo líquidos, antibióticos y sonda): son medidas de soporte que no reducen la invaginación.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Obstrucción intestinal = cirugía.\"\nPero el examen exige priorizar:\nEl tratamiento no quirúrgico en el lactante estable.\nEl dato decisivo es:\nLactante sin signos de peritonitis.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar invaginación ante llanto intermitente, letargia y heces en jalea de grosella.\n2. Confirmar con ecografía.\n3. Hidratar y descartar peritonitis o perforación.\n4. Reducción con enema neumático o hidrostático guiado por imagen.\n5. Cirugía si falla el enema o hay complicaciones.\n\nPerlas de examen\n✅ La ecografía muestra la imagen en \"diana\" o \"dona\".\n✅ Edad típica: 6 meses a 3 años.\n✅ La jalea de grosella es un signo tardío; su ausencia no descarta el diagnóstico.\n✅ Fuera de la edad típica, buscar un punto de arrastre (divertículo de Meckel, pólipo, linfoma).\n✅ Puede recurrir después de una reducción exitosa.\n\nReferencias\n• American College of Radiology: ACR Appropriateness Criteria, intussusception.\n• Nelson. Tratado de pediatría.\n• Holcomb y Ashcraft. Cirugía pediátrica.",
    correctOptionId: "A",
    explanation: "El paciente presenta Intususcepción intestinal (Invaginación intestinal). Tríada clásica: dolor abdominal intermitente (llanto con flexión de piernas) + deposición en \"jalea de grosella\" + masa en salchicha en cuadrante superior derecho, sumado al Signo de Dance (fosa ilíaca derecha vacía). En pacientes estables sin evidencia de perforación intestinal o peritonitis, el tratamiento de primera línea curativo y diagnóstico a la vez es la reducción no quirúrgica mediante presión neumática (aire) o hidrostática (solución salina o bario) aplicada a través de un enema rectal, usualmente bajo visión ecográfica o fluoroscópica. Tiene una tasa de éxito superior al 80%.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., imagínate un calcetín volteado hacia adentro. Eso es la intususcepción: el íleon se metió dentro del ciego y el colon. La sangre en moco de grosella es el llanto del intestino que se está gangrenando. Antes los abríamos a todos, pero ahora los radiólogos pediatras hacen magia metiendo una sonda por el recto y bombeando aire a presión. Esa fuerza infla el colon desde abajo y \"desdobla\" el calcetín. Solo si ves el vientre en tabla (peritonitis) asumes que ya se perforó y saltas directo a cirugía.",
    keyPoints: [
      "Cuando veas: Deposición en jalea de grosella + Masa en salchicha + Lactante.",
      "Debes pensar en: Intususcepción. El tratamiento primario en ausencia de peritonitis es el Enema neumático o hidrostático.",
      "Tema: Cirugía Pediátrica / Obstrucción Intestinal."
    ]
  },
  {
    id: "umng-conv-2026-07-26-37",
    university: "UMNG",
    examArea: "GINECOLOGÍA Y OBSTETRICIA / TRAUMA",
    topic: "GINECOLOGÍA Y OBSTETRICIA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Gestante de 34 semanas es traída a urgencias tras sufrir un accidente de tránsito frontal grave como pasajera. A su ingreso, la paciente se queja de un dolor abdominal generalizado, continuo y desgarrador, que no cede. Al examen físico: la PA es de 90/60 mmHg, FC 120 lpm. El abdomen está tenso, y el útero se palpa \"leñoso\" (duro como una tabla), sin relajarse en ningún momento. Se evidencia un leve sangrado vaginal de color oscuro. El monitor fetal muestra una frecuencia cardíaca fetal basal de 90 lpm (bradicardia severa sostenida) sin variabilidad. ¿Cuál es el diagnóstico más probable y la conducta obstétrica a seguir?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Placenta Previa Sangrante / Reposo absoluto, tocolíticos y maduración pulmonar.",
        distractorProfile: "painless_bleeding_mimic",
        incorrectFeedback: "La Placenta Previa se presenta clásicamente como un sangrado vaginal ROJO RUTILANTE (fresco), abundante, y característicamente INDOLORO. El útero suele estar blando y relajado."
      },
      {
        id: "B",
        label: "B",
        text: "Ruptura Prematura de Membranas Traumática / Inducción del trabajo de parto con Oxitocina.",
        distractorProfile: "wrong_obstetric_event",
        incorrectFeedback: "Una RPM no causa útero leñoso ni sangrado oscuro. Inducir el parto con bradicardia fetal aguda condenaría al feto a la muerte intrauterina inmediata."
      },
      {
        id: "C",
        label: "C",
        text: "Abruptio Placentae (Desprendimiento Prematuro de Placenta Normoinserta) / Cesárea de emergencia inmediata."
      },
      {
        id: "D",
        label: "D",
        text: "Ruptura Uterina / Ecografía abdominal para confirmar el defecto y manejo expectante.",
        distractorProfile: "wrong_tone_and_management",
        incorrectFeedback: "La ruptura uterina se caracteriza clásicamente por cese súbito de las contracciones, pérdida de la estación fetal y palpación fácil de las partes fetales bajo la piel materna. Su manejo es cirugía inmediata, jamás expectante."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa el diagnóstico del desprendimiento de placenta y su manejo cuando el feto está en riesgo.\n\nLa clave no es la cantidad de sangrado vaginal.\nLa clave es:\nDolor continuo + útero leñoso + sangrado oscuro tras un trauma = desprendimiento de placenta; con bradicardia fetal, cesárea de emergencia.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Gestación de 34 semanas.\n- Accidente de tránsito con desaceleración.\n- Dolor abdominal continuo e intenso.\n- Útero duro, que no se relaja (hipertonía).\n- Sangrado vaginal oscuro y escaso.\n- Presión de 90/60 y taquicardia de 120.\n- Frecuencia cardíaca fetal de 90 lpm sin variabilidad.\n\nEsto corresponde a:\nDesprendimiento prematuro de placenta normoinserta con compromiso materno y fetal.\n\nRecordemos la fisiopatología:\n• La placenta se separa de la pared del útero antes del parto.\n• La sangre se acumula detrás de la placenta: puede quedar oculta, por eso el sangrado externo no refleja la pérdida real.\n• La sangre irrita el miometrio y produce hipertonía (útero leñoso).\n• El feto pierde la superficie de intercambio y entra en hipoxia.\n• Puede causar coagulación intravascular diseminada.\n\nPor lo tanto:\nCon feto vivo y bradicardia, se hace reanimación materna (accesos gruesos, líquidos, hemoderivados, pruebas de coagulación) y cesárea de emergencia inmediata.\n\n¿Por qué la opción C es la respuesta correcta?\nEl cuadro es típico de desprendimiento de placenta, y la bradicardia fetal sostenida indica que el feto solo se salva con la extracción inmediata.\n\n¿Por qué fallan las otras opciones?\n- Opción A (placenta previa con manejo expectante): la placenta previa da sangrado rojo rutilante e indoloro, con útero blando.\n- Opción B (ruptura de membranas e inducción): no explica el útero leñoso ni el sangrado; inducir con bradicardia fetal llevaría a la muerte del feto.\n- Opción D (ruptura uterina con manejo expectante): cursa con cese de contracciones y partes fetales palpables, y se opera de inmediato, nunca se espera.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Poco sangrado = poca gravedad.\"\nPero el examen exige priorizar:\nLa hipertonía uterina y el estado fetal.\nEl dato decisivo es:\nÚtero leñoso con bradicardia fetal tras un trauma.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer el desprendimiento: dolor, hipertonía y sangrado oscuro.\n2. Reanimar a la madre y pedir pruebas de coagulación.\n3. Evaluar el bienestar fetal.\n4. Feto vivo con compromiso: cesárea de emergencia.\n5. Vigilar la coagulación intravascular diseminada y la hemorragia posparto.\n\nPerlas de examen\n✅ Desprendimiento: sangrado oscuro, doloroso, útero hipertónico.\n✅ Placenta previa: sangrado rojo, indoloro, útero blando.\n✅ El sangrado externo puede subestimar la pérdida real.\n✅ Factores de riesgo: hipertensión, trauma, cocaína, tabaquismo.\n✅ En la gestante traumatizada, el mejor tratamiento del feto es reanimar a la madre.\n\nReferencias\n• ACOG Practice Bulletin: Obstetric Hemorrhage.\n• ATLS: Advanced Trauma Life Support, 10.ª edición, trauma en la embarazada.\n• Williams Obstetrics.",
    correctOptionId: "C",
    explanation: "El traumatismo abdominal por desaceleración \"arranca\" la placenta de la pared uterina (Abruptio Placentae Grado III). La sangre retroplacentaria irrita el miometrio causando una contracción tetánica (útero leñoso, durísimo, doloroso). Ante sufrimiento fetal inminente (bradicardia severa) y madre con inestabilidad, la única vía de salvamento materno-fetal es la Cesárea de emergencia instantánea.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nEn obstetricia de urgencias, la hipertonía uterina es el llanto final de un útero que tiene un coágulo gigante despegando la placenta. El bebé no tiene de dónde sacar oxígeno; la FC de 90 lpm significa que su corazón se está parando por asfixia. Tratar de frenar este parto con tocolíticos (para detener \"las contracciones\") es letal. Abre el abdomen de inmediato. Muchas veces te encuentras el útero de color violeta oscuro, lleno de sangre miometrial, conocido como el temido Útero de Couvelaire.",
    keyPoints: [
      "Cuando veas: Sangrado oscuro + Dolor pélvico continuo + Útero hiper-tónico (leñoso) +/- Trauma.",
      "Debes pensar en: Desprendimiento Prematuro de Placenta (Abruptio). Indicación de Cesárea de Urgencia inmediata si el feto está vivo.",
      "Tema: Ginecología y Obstetricia / Hemorragias de la Segunda Mitad del Embarazo."
    ]
  },
  {
    id: "umng-conv-2026-07-26-38",
    university: "UMNG",
    examArea: "MEDICINA INTERNA / GASTROENTEROLOGÍA",
    topic: "GASTROENTEROLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un hombre de 62 años, conocido por tener cirrosis hepática por virus de la hepatitis C (Child-Pugh C) y ascitis severa a tensión, es traído por su familia debido a fiebre de 38.3°C, dolor abdominal difuso y franco deterioro de su estado de conciencia (encefalopatía hepática grado III) desde hace 24 horas. En urgencias, se realiza una paracentesis diagnóstica del líquido ascítico con los siguientes resultados: Proteínas 1.2 g/dL, Gradiente de albúmina suero-ascitis (GASA) de 1.8 g/dL, recuento de leucocitos totales 950/mm³ con 80% de Polimorfonucleares (PMN). ¿Cuál es la conducta diagnóstica y terapéutica más apropiada a instaurar INMEDIATAMENTE sin esperar resultados de cultivos?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Diagnosticar Peritonitis Bacteriana Espontánea e iniciar infusión de Ceftriaxona o Cefotaxima intravenosa."
      },
      {
        id: "B",
        label: "B",
        text: "Diagnosticar Ascitis tuberculosa e iniciar protocolo tetra-conjugado antifímico.",
        distractorProfile: "wrong_ascitic_fluid_profile",
        incorrectFeedback: "La ascitis tuberculosa produce característicamente un líquido con predominio de LINFOCITOS, proteínas elevadas (> 2.5 g/dL) y un GASA < 1.1 g/dL."
      },
      {
        id: "C",
        label: "C",
        text: "Administrar diuréticos de asa y espironolactona a altas dosis para reducir la hipertensión portal y la ascitis.",
        distractorProfile: "diuretic_in_infection_risk",
        incorrectFeedback: "Los diuréticos tratan la retención de sodio crónica, pero están contraindicados en la PBE aguda grave, ya que el paciente cursa con vasodilatación esplácnica, riesgo de falla renal aguda y Síndrome Hepatorrenal, necesitando expansión vascular (Albúmina), no depleción."
      },
      {
        id: "D",
        label: "D",
        text: "Diagnosticar Peritonitis Secundaria por perforación intestinal y programar laparotomía exploratoria.",
        distractorProfile: "surgical_misdiagnosis",
        incorrectFeedback: "La peritonitis secundaria se sospecha si el líquido tiene múltiples bacterias diferentes, proteínas MUY altas (> 1 g/dL pero suele ser >2.5), glucosa baja (< 50 mg/dL) y LDH alta."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de gastroenterología porque evalúa la peritonitis bacteriana espontánea.\n\nLa clave no es pensar en tuberculosis.\nLa clave es:\nCirrótico con ascitis + fiebre o encefalopatía + 250 o más neutrófilos en el líquido = peritonitis bacteriana espontánea: ceftriaxona o cefotaxima IV + albúmina.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 62 años con cirrosis Child C.\n- Ascitis.\n- Fiebre y dolor abdominal.\n- Encefalopatía.\n- Líquido con 760 neutrófilos (950 × 80 %).\n- GASA de 1,8.\n\nEsto corresponde a:\nPeritonitis bacteriana espontánea.\n\nRecordemos la enfermedad:\n• Diagnóstico: 250 o más neutrófilos.\n• Gérmenes: E. coli y Klebsiella.\n• Tratamiento: cefalosporina de tercera generación.\n• Albúmina: reduce falla renal y mortalidad.\n• Profilaxis posterior.\n\nPor lo tanto:\nSe dan antibióticos y albúmina.\n\n¿Por qué la opción A es la respuesta correcta?\nEs el diagnóstico y tratamiento.\n\n¿Por qué fallan las otras opciones?\n- Opción B (tuberculosis): GASA bajo y linfocitos.\n- Opción C (diuréticos): empeoran.\n- Opción D (secundaria): no hay signos de perforación.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que esperar el cultivo.\"\nPero el examen exige priorizar:\nEl recuento.\nEl dato decisivo es:\nMás de 250 neutrófilos.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Paracentesis.\n2. Recuento.\n3. Antibióticos.\n4. Albúmina.\n5. Profilaxis.\n\nPerlas de examen\n✅ 250 neutrófilos o más.\n✅ Ceftriaxona.\n✅ Albúmina.\n✅ GASA alto: hipertensión portal.\n✅ Profilaxis.\n\nReferencias\n• AASLD Practice Guidance: Diagnosis, Evaluation, and Management of Ascites, SBP and HRS (2021).\n• EASL Clinical Practice Guidelines for decompensated cirrhosis (2018).\n• Sleisenger y Fordtran. Enfermedades gastrointestinales y hepáticas.",
    correctOptionId: "A",
    explanation: "El criterio diagnóstico universal e inamovible de la Peritonitis Bacteriana Espontánea (PBE) es un recuento de PMN ≥ 250 cél/mm³ en el líquido ascítico. Aquí: 950 totales x 80% = 760 PMN. No se necesita esperar el cultivo (que sale negativo hasta en un 40% de los casos). El tratamiento empírico de elección es una Cefalosporina de 3ra generación intravenosa (Cefotaxima o Ceftriaxona) para cubrir bacterias entéricas que translocaron, asociada frecuentemente a albúmina IV para prevenir falla renal.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nEn el paciente cirrótico, la ascitis deja de ser agua inofensiva y se vuelve un caldo de cultivo. Las bacterias del intestino atraviesan la pared intestinal porque el sistema inmune portal está destruido (translocación bacteriana). Si esperas a que el cultivo crezca a las 48 horas, el paciente ya estará en shock séptico. Cefalosporinas de tercera para matar a la E. coli de entrada. Y cuidado con la orina: si le das diuréticos (Opción C) cuando está infectado, le destruyes los riñones y te hace un Síndrome Hepatorrenal letal.",
    keyPoints: [
      "Cuando veas: Cirrótico con fiebre o encefalopatía + PMN en líquido ascítico > 250/mm³.",
      "Debes pensar en: Peritonitis Bacteriana Espontánea (PBE). Tratamiento = Ceftriaxona o Cefotaxima intravenosa INMEDIATA + Albúmina IV.",
      "Tema: Gastroenterología / Complicaciones de Cirrosis."
    ]
  },
  {
    id: "umng-conv-2026-07-26-39",
    university: "UMNG",
    examArea: "MEDICINA DE URGENCIAS / ENDOCRINOLOGÍA",
    topic: "ENDOCRINOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Una mujer de 32 años, con antecedente de Enfermedad de Graves en abandono de tratamiento, es ingresada a la unidad de cuidados intensivos por cuadro de 24 horas de fiebre de 40.2°C, palpitaciones severas, vómito y agitación psicomotora que ha progresado a delirio franco. Se sospecha una Tormenta Tiroidea, precipitada probablemente por una neumonía basal incipiente. Signos vitales: PA 160/70 mmHg, FC 175 lpm, SatO2 94%. El equipo médico decide iniciar el manejo farmacológico de rescate. ¿Cuál es la SECUENCIA correcta de administración de los medicamentos específicos en las primeras horas para evitar empeorar la crisis?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Propiltiouracilo (PTU), seguido de Yodo inorgánico (Lugol) y finalmente Propranolol intravenoso.",
        distractorProfile: "delayed_beta_blocker",
        incorrectFeedback: "Retrasar el betabloqueador (propranolol) expone al paciente a muerte súbita por arritmias o falla cardiaca de alto gasto, debe ser el paso 1."
      },
      {
        id: "B",
        label: "B",
        text: "Propranolol intravenoso, seguido de Propiltiouracilo (PTU) altas dosis, seguido 1 a 2 horas después de Yodo inorgánico, y Glucocorticoides IV."
      },
      {
        id: "C",
        label: "C",
        text: "Yodo inorgánico (Solución de Lugol) en dosis altas de choque, seguido de Propranolol intravenoso y Metimazol.",
        distractorProfile: "jod_basedow_trigger",
        incorrectFeedback: "El error más letal en endocrinología. Si das yodo inorgánico antes de haber bloqueado la fábrica (con PTU), la tiroides hiperactiva usará ese yodo extra como combustible masivo para crear MÁS hormona tiroidea, exacerbando brutalmente la tormenta (Efecto Jod-Basedow)."
      },
      {
        id: "D",
        label: "D",
        text: "Glucocorticoides intravenosos en monoterapia asociados a enfriamiento físico extremo.",
        distractorProfile: "incomplete_hormonal_blockade",
        incorrectFeedback: "Los corticoides son parte del soporte, pero no frenan la cascada simpática adrenérgica letal ni bloquean la producción hormonal primaria de forma aislada."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de endocrinología porque evalúa el orden de los fármacos en la tormenta tiroidea.\n\nLa clave no es solo saber qué fármacos usar.\nLa clave es:\nEl yodo se da al menos una hora después de la tionamida; si se da antes, la tiroides lo usa para fabricar más hormona.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Enfermedad de Graves con abandono del tratamiento.\n- Fiebre de 40,2 °C.\n- Taquicardia de 175 lpm.\n- Vómito, agitación y delirio.\n- Neumonía como posible desencadenante.\n\nEsto corresponde a:\nTormenta tiroidea (escala de Burch-Wartofsky muy alta).\n\nRecordemos los blancos del tratamiento:\n• Bloquear los efectos adrenérgicos: betabloqueador (propranolol, que además reduce la conversión de T4 a T3).\n• Bloquear la síntesis de hormona nueva: tionamida (propiltiouracilo o metimazol).\n• Bloquear la liberación de hormona ya formada: yodo inorgánico (Lugol, yoduro de potasio).\n• Bloquear la conversión periférica y apoyar la suprarrenal: glucocorticoides.\n• Tratar el desencadenante y dar soporte (enfriamiento, líquidos).\n\nPor lo tanto:\nSe inicia propranolol para controlar la frecuencia, luego propiltiouracilo en dosis altas, y 1-2 horas después el yodo inorgánico; además hidrocortisona IV, antipiréticos (acetaminofén, no aspirina) y tratamiento de la neumonía.\n\n¿Por qué la opción B es la respuesta correcta?\nRespeta el orden seguro: betabloqueador, tionamida, yodo después de una hora y corticoides.\n\n¿Por qué fallan las otras opciones?\n- Opción A: los fármacos son correctos, pero deja el betabloqueador para el final, cuando la taquicardia es lo que pone en riesgo inmediato a la paciente.\n- Opción C (yodo primero): sin bloquear antes la síntesis, la tiroides usa el yodo para producir más hormona (efecto Jod-Basedow) y empeora la tormenta.\n- Opción D (solo corticoides y enfriamiento): son parte del soporte, pero no bloquean la síntesis ni los efectos adrenérgicos.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que bloquear la liberación de hormona cuanto antes: primero el yodo.\"\nPero el examen exige priorizar:\nBloquear la síntesis antes de dar yodo.\nEl dato decisivo es:\nEl orden de administración.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Betabloqueador (propranolol).\n2. Tionamida (propiltiouracilo preferido en la tormenta).\n3. Yodo inorgánico al menos una hora después.\n4. Glucocorticoides IV.\n5. Tratar el desencadenante y dar soporte.\n\nPerlas de examen\n✅ Desencadenantes frecuentes: infección, cirugía, parto, abandono del tratamiento, contraste yodado.\n✅ El propiltiouracilo además inhibe la conversión de T4 a T3.\n✅ Nunca dar yodo antes de la tionamida.\n✅ Evitar la aspirina: desplaza la hormona tiroidea de su proteína transportadora.\n✅ La escala de Burch-Wartofsky ayuda a estimar la probabilidad de tormenta.\n\nReferencias\n• American Thyroid Association: Guidelines for the Diagnosis and Management of Hyperthyroidism and Other Causes of Thyrotoxicosis (2016).\n• Williams. Tratado de endocrinología.\n• Harrison. Principios de medicina interna.",
    correctOptionId: "B",
    explanation: "El algoritmo de la ATA (Asociación Americana de Tiroides) para la Tormenta Tiroidea exige este orden estricto: 1) Bloqueo periférico autonómico: Propranolol (frena la taquicardia que mata a la paciente e inhibe la conversión de T4 a T3). 2) Bloqueo de SÍNTESIS nueva: Propiltiouracilo (PTU) o Metimazol (Bloquea la maquinaria de la tiroides). 3) Bloqueo de LIBERACIÓN: Yodo inorgánico (Lugol o Yoduro de potasio). CRUCIAL: Debe administrarse al menos 1 hora DESPUÉS del PTU (Efecto Wolff-Chaikoff). 4) Bloqueo de conversión periférica/Soporte adrenal: Glucocorticoides (Hidrocortisona o Dexametasona IV).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nSi a un paciente ardiendo en fiebre y con el corazón a 180 latidos por una tiroides loca le echas Yodo en el primer paso (Opción C), le estás echando gasolina al fuego. Le acabas de dar los ladrillos perfectos a la glándula para que arme millones de moléculas de tiroxina en segundos. Primero, calmas el corazón con Propranolol. Segundo, cierras la fábrica de cemento con el PTU. Cuando estás seguro de que la maquinaria está rota (1 hora después), ahogas la glándula con el yodo de Lugol para que la hormona que ya estaba hecha no pueda salir a la sangre.",
    keyPoints: [
      "Cuando veas: Tormenta Tiroidea (Fiebre + Taquicardia + Delirio en Hx de Hipertiroidismo).",
      "Debes pensar en: El orden estricto: 1. Betabloqueador -> 2. Antitiroideo (PTU) -> ESPERAR 1 HORA -> 3. Yodo inorgánico -> 4. Corticoides.",
      "Tema: Urgencias Endocrinológicas / Tormenta Tiroidea."
    ]
  },
  {
    id: "umng-conv-2026-07-26-40",
    university: "UMNG",
    examArea: "MEDICINA PREVENTIVA / INFECTOLOGÍA TRAUMA",
    topic: "INFECTOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un soldado de 20 años es traído al puesto de salud tras pisar una tabla con un clavo oxidado profundamente incrustado en el pie durante unas reparaciones en una granja abandonada (entorno altamente contaminado con heces de caballo y tierra). La herida es punzante, sangró poco, y sus bordes están macerados. El soldado manifiesta no recordar absolutamente nada sobre sus vacunas infantiles, no tiene carné y nunca ha recibido refuerzos durante su servicio militar. Luego del lavado quirúrgico profundo y el desbridamiento, ¿cuál es la profilaxis antitetánica EXACTA recomendada para este paciente según las guías mundiales y colombianas?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Aplicar Toxoide Tetánico (Vacuna Td) exclusivamente, con recomendación de refuerzo a los 10 años.",
        distractorProfile: "incomplete_prophylaxis_high_risk",
        incorrectFeedback: "Esta profilaxis es válida solo para heridas limpias y menores en un paciente con antecedente de vacunación incompleta, pero es peligrosamente insuficiente para una herida de alto riesgo tetánico."
      },
      {
        id: "B",
        label: "B",
        text: "Aplicar Inmunoglobulina Antitetánica Humana (IGT) exclusivamente en el glúteo para generar inmunidad rápida.",
        distractorProfile: "passive_only_immunity",
        incorrectFeedback: "La inmunoglobulina proporciona anticuerpos rápidos pero de corta duración. Sin la vacuna simultánea, el paciente quedará sin inmunidad activa a largo plazo."
      },
      {
        id: "C",
        label: "C",
        text: "Aplicar Toxoide Tetánico (Vacuna Td) intramuscular en un brazo e Inmunoglobulina Antitetánica Humana (IGT) en el sitio anatómico contralateral simultáneamente."
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar esquema completo de vacunación con DPT y observación estrecha sin necesidad de Inmunoglobulina.",
        distractorProfile: "delayed_immunity_risk",
        incorrectFeedback: "Iniciar solo las vacunas tomará semanas en generar anticuerpos protectores. En una herida tetanígena, el riesgo de tétanos es inminente y requiere inmunidad pasiva instantánea con IGT."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de infectología porque evalúa la profilaxis antitetánica.\n\nLa clave no es solo la vacuna.\nLa clave es:\nHerida tetanígena en una persona sin vacunas conocidas = vacuna Td + inmunoglobulina antitetánica en sitios distintos.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 20 años.\n- Clavo oxidado en el pie.\n- Entorno con heces y tierra.\n- Herida punzante y macerada.\n- Sin vacunas conocidas.\n\nEsto corresponde a:\nHerida de alto riesgo en persona no vacunada.\n\nRecordemos la tabla:\n• Herida limpia, vacunas desconocidas: Td.\n• Herida sucia, vacunas desconocidas o menos de 3 dosis: Td + inmunoglobulina.\n• 3 o más dosis: Td si la última fue hace más de 5 años (herida sucia) o 10 años (limpia).\n• Completar el esquema.\n\nPor lo tanto:\nSe aplican Td e inmunoglobulina en sitios distintos y se completa el esquema.\n\n¿Por qué la opción C es la respuesta correcta?\nDa protección inmediata y a largo plazo.\n\n¿Por qué fallan las otras opciones?\n- Opción A (solo Td): no da protección inmediata.\n- Opción B (solo inmunoglobulina): no da inmunidad duradera.\n- Opción D (DPT sin inmunoglobulina): no es para adultos y falta la inmunoglobulina.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Vacuna y listo.\"\nPero el examen exige priorizar:\nEl tipo de herida y las vacunas.\nEl dato decisivo es:\nHerida sucia sin vacunas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Lavar y desbridar.\n2. Td.\n3. Inmunoglobulina.\n4. Completar esquema.\n5. Seguimiento.\n\nPerlas de examen\n✅ Sucia + sin vacunas: Td + inmunoglobulina.\n✅ Sitios distintos.\n✅ Completar esquema.\n✅ Desbridar.\n✅ Refuerzo cada 10 años.\n\nReferencias\n• CDC: Tetanus, Clinical Guidance for Wound Management.\n• Ministerio de Salud de Colombia: Lineamientos del Programa Ampliado de Inmunizaciones.\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
    correctOptionId: "C",
    explanation: "El paciente presenta una herida de alto riesgo para tétanos (herida punzante, entorno rural, heces de caballo) sumado a un historial de vacunación desconocido (que cuenta como esquema incompleto o < 3 dosis). En estos casos de alto riesgo sin vacunas previas garantizadas, las directrices mundiales exigen aplicar AMBAS: inmunidad pasiva instantánea mediante la Inmunoglobulina Antitetánica Humana (IGT) e inmunidad activa empezando con el Toxoide Tetánico (Vacuna Td o Tdap). Es VITAL que ambas inyecciones se administren en sitios anatómicos diferentes (brazos contralaterales o un brazo y un glúteo) para evitar que la inmunoglobulina neutralice la vacuna in situ.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nColega, una herida punzante con un clavo oxidado cubierto de estiércol es la mansión perfecta para el Clostridium tetani (le encanta vivir sin oxígeno en lo profundo). Como no sabemos si el soldado tiene defensas, tenemos que asumir que está indefenso. Para protegerlo HOY MISMO, le pasamos los anticuerpos ya listos (la Inmunoglobulina Antitetánica). Para protegerlo el MES QUE VIENE, empezamos la vacuna. ¡Ojo clínico! Se ponen el mismo día pero NUNCA en la misma jeringa ni en la misma nalga; si las mezclas, se anulan mutuamente y el soldado terminará intubado con opistótonos en la UCI.",
    keyPoints: [
      "Cuando veas: Herida sucia, profunda o punzante (Tetanígera) + Paciente sin vacunas previas o esquema desconocido (< 3 dosis).",
      "Debes pensar en: Inmunización combinada: Vacuna (Td) + Inmunoglobulina (IGT) simultáneas en sitios anatómicos opuestos.",
      "Tema: Infectología / Profilaxis Antitetánica."
    ]
  }
];
