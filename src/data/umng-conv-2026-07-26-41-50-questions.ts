import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UMNG — Edición #1 (26 jul 2026) · Preguntas #41–#50.
 */
export const UMNG_CONV_2026_07_26_41_50_QUESTIONS: TrainingQuestion[] = [
  {
    id: "umng-conv-2026-07-26-41",
    university: "UMNG",
    examArea: "MEDICINA TROPICAL / INFECTOLOGÍA",
    topic: "INFECTOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un soldado de 19 años es llevado a sanidad militar tras un mes de patrullaje en zona rural de Casanare. Refiere un cuadro de 10 días de fiebre persistente, malestar general y mialgias. Al examen físico: temperatura de 38.5°C, adenopatías cervicales y un hallazgo muy llamativo en su rostro: edema palpebral unilateral derecho, violáceo, indoloro, asociado a hiperemia conjuntival y agrandamiento del ganglio preauricular homolateral. No hay secreción purulenta ocular. Un frotis de sangre periférica evidencia tripomastigotes móviles. ¿Cuál es el diagnóstico clínico y el tratamiento farmacológico de primera línea que debe iniciarse de inmediato para evitar cronicidad?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Leishmaniasis cutánea facial / Antimoniato de meglumina.",
        distractorProfile: "similar_endemic_disease",
        incorrectFeedback: "La Leishmaniasis cutánea produce úlceras crónicas de bordes elevados, no un edema palpebral agudo bipalpebral violáceo, y el frotis mostraría 'amastigotes', no tripomastigotes."
      },
      {
        id: "B",
        label: "B",
        text: "Enfermedad de Chagas aguda (Signo de Romaña) / Benznidazol o Nifurtimox."
      },
      {
        id: "C",
        label: "C",
        text: "Paludismo por Plasmodium vivax / Cloroquina + Primaquina.",
        distractorProfile: "wrong_parasite_and_signs",
        incorrectFeedback: "La malaria causa fiebre y escalofríos, pero no produce el Signo de Romaña y el frotis mostraría el parásito intracelular dentro del glóbulo rojo, no tripomastigotes nadando en el plasma."
      },
      {
        id: "D",
        label: "D",
        text: "Celulitis orbitaria bacteriana / Oxacilina + Ceftriaxona.",
        distractorProfile: "bacterial_mimic",
        incorrectFeedback: "La celulitis orbitaria es dolorosa, eritematosa, caliente y no se diagnostica con un frotis de sangre periférica."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina tropical porque evalúa la enfermedad de Chagas aguda.\n\nLa clave no es pensar en celulitis.\nLa clave es:\nPersona de zona rural con fiebre + edema palpebral unilateral indoloro con ganglio preauricular (signo de Romaña) + tripomastigotes en sangre = Chagas agudo: benznidazol o nifurtimox.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 19 años, zona rural de Casanare.\n- Fiebre de 10 días.\n- Edema palpebral unilateral violáceo e indoloro.\n- Ganglio preauricular.\n- Tripomastigotes en el frotis.\n\nEsto corresponde a:\nEnfermedad de Chagas aguda.\n\nRecordemos la enfermedad:\n• Trypanosoma cruzi, transmitido por el pito.\n• Signo de Romaña: entrada por la conjuntiva.\n• Fase aguda: parásitos en sangre.\n• Fase crónica: corazón y tubo digestivo.\n• Tratamiento en fase aguda: alta tasa de curación.\n\nPor lo tanto:\nSe trata con benznidazol o nifurtimox y se notifica.\n\n¿Por qué la opción B es la respuesta correcta?\nNombra el diagnóstico y el tratamiento.\n\n¿Por qué fallan las otras opciones?\n- Opción A (leishmaniasis): úlcera, no edema.\n- Opción C (malaria): no explica el signo.\n- Opción D (celulitis): es dolorosa.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Ojo hinchado = celulitis.\"\nPero el examen exige priorizar:\nEl contexto y el parásito.\nEl dato decisivo es:\nTripomastigotes en sangre.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Frotis.\n3. Benznidazol.\n4. Notificar.\n5. Seguimiento cardíaco.\n\nPerlas de examen\n✅ Signo de Romaña.\n✅ Pito.\n✅ Tripomastigotes.\n✅ Benznidazol.\n✅ Corazón en la fase crónica.\n\nReferencias\n• OPS: Guía para el diagnóstico y tratamiento de la enfermedad de Chagas (2018).\n• Instituto Nacional de Salud de Colombia: Protocolo de vigilancia de Chagas.\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
    correctOptionId: "B",
    explanation: "El paciente cursa con Tripanosomiasis Americana (Enfermedad de Chagas) en fase aguda. El complejo oftalmoganglionar o Signo de Romaña (edema palpebral unilateral violáceo e indoloro) es patognomónico de la fase aguda de la infección por Trypanosoma cruzi cuando la puerta de entrada es la conjuntiva. En la fase aguda, la parasitemia es altísima y el tratamiento tripanocida (Benznidazol de elección, o Nifurtimox) tiene tasas de curación superiores al 90%.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., diagnosticar un Chagas agudo es como ganarse la lotería en infectología, porque es el único momento en que realmente salvas al paciente. El pito pica de noche cerca del ojo, defeca, el soldado se rasca dormido y mete las heces llenas de parásitos a la conjuntiva. El ojo se hincha como si le hubieran dado un puñetazo, pero no le duele. Métele Benznidazol ya mismo. Si se te pasa este diagnóstico, estás condenando a ese joven a morir de una falla cardiaca irreversible o una arritmia mortal a los 40 años.",
    keyPoints: [
      "Cuando veas: Edema bipalpebral UNILATERAL + Indoloro + Zona rural endémica.",
      "Debes pensar en: Signo de Romaña (Chagas Agudo). Tratamiento: Benznidazol.",
      "Tema: Medicina Tropical / Enfermedad de Chagas."
    ]
  },
  {
    id: "umng-conv-2026-07-26-42",
    university: "UMNG",
    examArea: "TRAUMA / NEUROLOGÍA",
    topic: "NEUROLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un joven de 24 años es ingresado tras caer de un andamio de 5 metros de altura, impactando sobre su espalda. Al ingreso se encuentra alerta, pero no puede mover ni sentir las piernas. Signos vitales: PA 80/40 mmHg, FC 48 lpm, FR 22 rpm. Al examen físico, las extremidades superiores tienen fuerza normal, pero las extremidades inferiores están pléjicas, arreflexicas y llamativamente calientes y rosadas. No hay sangrado externo. El FAST es negativo y la pelvis es estable. Se inician 2 litros de cristaloides isotónicos, pero a los 15 minutos la PA sigue en 82/42 mmHg y la FC en 50 lpm. ¿Cuál es el manejo farmacológico intravenoso de primera línea indicado para este tipo específico de choque?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Infusión continua de Vasopresores (Norepinefrina)."
      },
      {
        id: "B",
        label: "B",
        text: "Transfusión inmediata de 2 unidades de Glóbulos Rojos Empaquetados tipo O negativo.",
        distractorProfile: "hemorrhagic_shock_protocol",
        incorrectFeedback: "Es el manejo del choque hemorrágico. El choque hemorrágico cursa con hipotensión pero con taquicardia y extremidades frías/pálidas, no bradicardia y calor."
      },
      {
        id: "C",
        label: "C",
        text: "Infusión de altas dosis de Metilprednisolona (esquema NASCIS II).",
        distractorProfile: "outdated_steroid_use",
        incorrectFeedback: "Los macrodosis de esteroides para trauma medular agudo han sido RETIRADOS de las guías neuroquirúrgicas recientes por falta de beneficio neurológico y alto riesgo de infecciones."
      },
      {
        id: "D",
        label: "D",
        text: "Administración de Atropina seguida de marcapasos transvenoso.",
        distractorProfile: "symptomatic_bradycardia_focus",
        incorrectFeedback: "La atropina puede usarse temporalmente si la bradicardia es inminentemente mortal, pero no corrige la vasoplejía masiva (hipotensión) que es la raíz del problema distributivo."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de trauma porque evalúa cómo reconocer el choque neurogénico y en qué se diferencia del choque hemorrágico.\n\nLa clave no es pensar que todo choque en trauma es hemorrágico.\nLa clave es:\nHipotensión + bradicardia + piel caliente en un trauma medular = choque neurogénico; si no responde a líquidos, vasopresor.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Caída de 5 metros sobre la espalda.\n- Paraplejía con arreflexia y pérdida de sensibilidad en las piernas.\n- Presión de 80/40 con frecuencia cardíaca de 48 lpm.\n- Piernas calientes y rosadas.\n- FAST negativo y pelvis estable.\n- No mejora con 2 litros de cristaloides.\n\nEsto corresponde a:\nChoque neurogénico por lesión medular.\n\nRecordemos la fisiopatología:\n• La lesión de la médula por encima de T6 corta las fibras simpáticas que bajan a los vasos y al corazón.\n• Los vasos pierden el tono y se dilatan (hipotensión con piel caliente).\n• Predomina el tono vagal sin oposición: bradicardia en lugar de taquicardia.\n• El choque medular es otra cosa: pérdida transitoria de reflejos y tono muscular por debajo de la lesión.\n\nPor lo tanto:\nTras descartar el sangrado y dar un reto de líquidos, se inicia norepinefrina para mantener una presión arterial media de 85-90 mmHg durante los primeros días (para proteger la perfusión de la médula). Si hay bradicardia sintomática, atropina. Inmovilización de la columna y valoración por neurocirugía.\n\n¿Por qué la opción A es la respuesta correcta?\nLa norepinefrina tiene efecto alfa (recupera el tono vascular) y algo de efecto beta (ayuda con la frecuencia), y es el vasopresor de elección en el choque neurogénico que no responde a líquidos.\n\n¿Por qué fallan las otras opciones?\n- Opción B (transfusión): es el manejo del choque hemorrágico, que da taquicardia y piel fría; aquí no hay fuente de sangrado.\n- Opción C (metilprednisolona en dosis altas): ya no se recomienda en el trauma medular por falta de beneficio y aumento de complicaciones.\n- Opción D (atropina y marcapasos): la atropina puede usarse si la bradicardia es grave, pero no corrige la vasodilatación, que es la causa de la hipotensión.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Trauma con hipotensión = sangrado; hay que transfundir.\"\nPero el examen exige priorizar:\nLa frecuencia cardíaca y la temperatura de la piel.\nEl dato decisivo es:\nBradicardia con piel caliente en un paciente con lesión medular.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Descartar siempre el sangrado primero (FAST, pelvis, tórax).\n2. Reconocer el choque neurogénico: hipotensión, bradicardia, piel caliente.\n3. Reto de líquidos.\n4. Si persiste: norepinefrina con meta de presión media de 85-90 mmHg.\n5. Inmovilizar la columna y consultar a neurocirugía.\n\nPerlas de examen\n✅ Choque neurogénico: hipotensión + bradicardia + piel caliente.\n✅ Choque hemorrágico: hipotensión + taquicardia + piel fría.\n✅ Ocurre en lesiones por encima de T6.\n✅ Los corticoides en dosis altas ya no se usan en el trauma medular.\n✅ El choque neurogénico es hemodinámico; el choque medular es neurológico.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición (American College of Surgeons).\n• AANS/CNS: Guidelines for the Management of Acute Cervical Spine and Spinal Cord Injuries (2013).\n• Greenberg. Manual de neurocirugía.",
    correctOptionId: "A",
    explanation: "El paciente presenta un Choque Neurogénico secundario a trauma raquimedular (TRM). La tríada hemodinámica paradójica: Hipotensión + BRADICARDIA + Extremidades calientes/rosadas en el contexto de un trauma medular evidente es patognomónica. La sección medular corta las vías simpáticas descendentes. Los vasos sanguíneos pierden su tono y se dilatan masivamente (vasoplejía). Tras un reto de fluidos inicial fallido, el tratamiento OBLIGATORIO es usar un agonista alfa-1 para \"apretar\" los vasos nuevamente, siendo la Norepinefrina el vasopresor de elección.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nEn trauma, la regla general dice que si la presión cae, el corazón se acelera (taquicardia). Si tienes un paciente politraumatizado, chocado, pero con el corazón latiendo relajado a 48 por minuto... ¡alerta roja! Su médula espinal se desconectó. El cerebro no puede mandarle la orden de \"pánico\" a los vasos ni al corazón. Sus arterias están dilatadas como mangueras de bomberos. Tratar de subir esa presión solo con suero es inútil; usa norepinefrina para \"exprimir\" las arterias y devolver la sangre al cerebro.",
    keyPoints: [
      "Cuando veas: Trauma + Hipotensión + Bradicardia + Piernas Calientes.",
      "Debes pensar en: Choque Neurogénico (Pérdida del tono simpático). Manejo: Norepinefrina (vasopresores).",
      "Tema: ATLS / Choque."
    ]
  },
  {
    id: "umng-conv-2026-07-26-43",
    university: "UMNG",
    examArea: "TOXICOLOGÍA / CARDIOLOGÍA",
    topic: "TOXICOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un hombre de 28 años es llevado a urgencias por la policía debido a agitación psicomotora extrema, agresividad y dolor torácico opresivo. Sus amigos confirman el consumo intranasal masivo de cocaína hace 1 hora. Al examen físico: sudoroso, midriático, PA 190/110 mmHg, FC 145 lpm. El ECG muestra isquemia subendocárdica en la pared anterior (infradesnivel del ST). Usted administra Diazepam intravenoso con buena respuesta sedante, pero el dolor torácico persiste y la taquicardia continúa. ¿Cuál de los siguientes medicamentos cardiovasculares está ESTRICTAMENTE CONTRAINDICADO y podría causar la muerte inmediata de este paciente?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Nitroglicerina intravenosa.",
        distractorProfile: "indicated_coronary_vasodilator",
        incorrectFeedback: "La Nitroglicerina es fundamental en este caso porque la cocaína causa isquemia principalmente por vasoespasmo coronario severo, y los nitratos alivian el vasoespasmo."
      },
      {
        id: "B",
        label: "B",
        text: "Propranolol o Metoprolol intravenoso."
      },
      {
        id: "C",
        label: "C",
        text: "Fentolamina (Antagonista alfa).",
        distractorProfile: "indicated_alpha_blocker",
        incorrectFeedback: "La Fentolamina (un bloqueador Alfa puro) es precisamente uno de los antídotos ideales para revertir el vasoespasmo y la crisis hipertensiva por cocaína."
      },
      {
        id: "D",
        label: "D",
        text: "Ácido Acetilsalicílico.",
        distractorProfile: "standard_acs_care",
        incorrectFeedback: "El AAS se administra de rutina porque la cocaína también es profundamente protrombótica (activa plaquetas)."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa la cocaína y los betabloqueadores.\n\nLa clave no es la nitroglicerina.\nLa clave es:\nIntoxicación por cocaína con dolor torácico = evitar betabloqueadores: dejan la estimulación alfa sin oposición y empeoran el vasoespasmo.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 28 años.\n- Cocaína hace 1 hora.\n- Agitación y dolor torácico.\n- Presión de 190/110 y frecuencia de 145.\n- Isquemia en el ECG.\n\nEsto corresponde a:\nSíndrome coronario por cocaína.\n\nRecordemos el manejo:\n• Benzodiacepinas: primera línea.\n• Aspirina.\n• Nitroglicerina.\n• Fentolamina o calcioantagonista si persiste.\n• Evitar betabloqueadores en la fase aguda.\n\nPor lo tanto:\nSe sigue con benzodiacepinas, aspirina y nitroglicerina.\n\n¿Por qué la opción B es la respuesta correcta?\nEs el fármaco contraindicado.\n\n¿Por qué fallan las otras opciones?\n- Opción A (nitroglicerina): está indicada.\n- Opción C (fentolamina): está indicada.\n- Opción D (aspirina): está indicada.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Taquicardia = betabloqueador.\"\nPero el examen exige priorizar:\nLa cocaína.\nEl dato decisivo es:\nConsumo de cocaína.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Benzodiacepinas.\n2. Aspirina.\n3. Nitroglicerina.\n4. Fentolamina.\n5. Evitar betabloqueadores.\n\nPerlas de examen\n✅ Benzodiacepinas primero.\n✅ Sin betabloqueadores.\n✅ Nitroglicerina.\n✅ Fentolamina.\n✅ Aspirina.\n\nReferencias\n• AHA Scientific Statement: Management of Cocaine-Associated Chest Pain and Myocardial Infarction (2008).\n• Goldfrank's Toxicologic Emergencies.\n• Braunwald. Tratado de cardiología.",
    correctOptionId: "B",
    explanation: "Los Betabloqueadores (puros como propranolol o metoprolol) son letales aquí por el fenómeno de 'Estímulo Alfa sin oposición' (Unopposed Alpha Stimulation). La cocaína inunda las sinapsis de noradrenalina y adrenalina, estimulando receptores Alfa y Beta. Si bloqueas los receptores Beta, toda la tormenta de catecolaminas se irá EXCLUSIVAMENTE a los receptores Alfa libres. Esto causa un vasoespasmo coronario catastrófico y una crisis hipertensiva fulminante.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., la cocaína exprime las glándulas suprarrenales. El paciente está nadando en adrenalina. Si le pones Metoprolol, le estás cerrando la única vía de escape (los receptores beta) a esa presión hiperbárica. Toda la adrenalina se irá a los receptores Alfa de los vasos sanguíneos, los cuales se contraerán con tanta violencia que la presión arterial volará a 250/150 y las arterias coronarias se cerrarán como un torniquete. Bájele la fiesta al cerebro con mucho Diazepam, y dele Nitroglicerina para abrirle las coronarias.",
    keyPoints: [
      "Cuando veas: Intoxicación aguda por Cocaína o Anfetaminas + Dolor torácico/Crisis hipertensiva.",
      "Debes pensar en: NUNCA dar Betabloqueadores. Riesgo de Estímulo Alfa sin oposición. Manejo: Benzodiacepinas + Nitratos/Fentolamina.",
      "Tema: Toxicología / Síndromes Simpaticomiméticos."
    ]
  },
  {
    id: "umng-conv-2026-07-26-44",
    university: "UMNG",
    examArea: "CIRUGÍA GENERAL / GASTROENTEROLOGÍA",
    topic: "CIRUGÍA GENERAL",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Mujer de 65 años con antecedente de colelitiasis conocida asiste a urgencias por un cuadro de 24 horas de dolor en hipocondrio derecho, ictericia en escleras y fiebre de 39.5°C con escalofríos. En las últimas 2 horas, sus familiares la notan muy confusa, respondiendo incoherencias. Al ingreso: PA 85/50 mmHg, FC 125 lpm. Examen físico: ictericia mucocutánea franca, defensa voluntaria en hipocondrio derecho, Glasgow de 12/15. Laboratorios: Leucocitosis de 22,000, Bilirrubina total 7.5 mg/dL (Directa 6.0 mg/dL), Fosfatasa alcalina 450 U/L. Se inician líquidos intravenosos y antibióticos de amplio espectro, pero la paciente persiste hipotensa (PA 88/55 mmHg). ¿Cuál es el tratamiento DEFINITIVO y mandatorio a realizar de urgencia para evitar la muerte inminente?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Colecistectomía laparoscópica de urgencia.",
        distractorProfile: "wrong_surgical_target",
        incorrectFeedback: "Sacar la vesícula biliar (colecistectomía) NO resuelve el problema agudo, porque la piedra infectada que está bloqueando el flujo y causando la sepsis está atorada 'más abajo', en el colédoco."
      },
      {
        id: "B",
        label: "B",
        text: "Descompresión biliar urgente mediante Colangiopancreatografía Retrógrada Endoscópica (CPRE)."
      },
      {
        id: "C",
        label: "C",
        text: "Laparotomía exploratoria con lavado peritoneal y colocación de Tubo en T.",
        distractorProfile: "obsolete_open_exploration",
        incorrectFeedback: "La exploración de la vía biliar abierta con Tubo en T es un procedimiento de la era antigua o un último recurso si la CPRE falla, pero no es la primera línea mundial actual por su invasividad en estado crítico."
      },
      {
        id: "D",
        label: "D",
        text: "Administración de Ácido Ursodesoxicólico y terapia vasopresora prolongada.",
        distractorProfile: "ineffective_medical_therapy",
        incorrectFeedback: "El ácido ursodesoxicólico disuelve cálculos pequeños de colesterol a largo plazo; es irrelevante en una urgencia infectológica mecánica."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía porque evalúa el tratamiento de la colangitis aguda grave.\n\nLa clave no es sacar la vesícula.\nLa clave es:\nEn la colangitis el problema es pus a presión en el colédoco obstruido: el tratamiento definitivo es la descompresión biliar urgente, idealmente por CPRE.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Antecedente de cálculos biliares.\n- Dolor en hipocondrio derecho, fiebre con escalofríos e ictericia (tríada de Charcot).\n- Confusión e hipotensión (péntada de Reynolds).\n- Leucocitosis, bilirrubina directa y fosfatasa alcalina elevadas.\n- Hipotensión que persiste a pesar de líquidos y antibióticos.\n\nEsto corresponde a:\nColangitis aguda grave (Tokio grado III) por coledocolitiasis.\n\nRecordemos la clasificación de Tokio:\n• Grado I (leve): responde al manejo médico.\n• Grado II (moderada): leucocitosis marcada, fiebre alta, edad avanzada, bilirrubina alta; requiere drenaje temprano.\n• Grado III (grave): disfunción de órganos (choque, confusión, falla renal o respiratoria, coagulopatía); requiere drenaje urgente.\n\nPor lo tanto:\nSe reanima, se dan antibióticos de amplio espectro y se hace descompresión biliar urgente por CPRE con esfinterotomía y extracción del cálculo (o colocación de un stent). Si la CPRE no es posible: drenaje percutáneo transhepático. La colecistectomía se hace después, cuando la paciente esté estable.\n\n¿Por qué la opción B es la respuesta correcta?\nLa CPRE drena el colédoco obstruido e infectado, y es lo que revierte el choque séptico en la colangitis grave.\n\n¿Por qué fallan las otras opciones?\n- Opción A (colecistectomía): no resuelve la obstrucción del colédoco y es riesgosa en una paciente en choque.\n- Opción C (laparotomía con tubo en T): es más invasiva; se reserva si fallan la CPRE y el drenaje percutáneo.\n- Opción D (ácido ursodesoxicólico y vasopresores): el ácido ursodesoxicólico no sirve en la urgencia, y el vasopresor solo no resuelve la causa.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Cálculos en la vesícula = colecistectomía.\"\nPero el examen exige priorizar:\nLa obstrucción infectada del colédoco.\nEl dato decisivo es:\nChoque y confusión con ictericia y fiebre (péntada de Reynolds).\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer la colangitis (tríada de Charcot) y su gravedad (Reynolds, Tokio).\n2. Reanimación y hemocultivos.\n3. Antibióticos de amplio espectro de inmediato.\n4. Descompresión biliar por CPRE (urgente en el grado III).\n5. Colecistectomía diferida cuando la paciente esté estable.\n\nPerlas de examen\n✅ Tríada de Charcot: fiebre, ictericia y dolor en hipocondrio derecho.\n✅ Péntada de Reynolds: Charcot + hipotensión + confusión.\n✅ La causa más frecuente es la coledocolitiasis.\n✅ El tratamiento definitivo es drenar la vía biliar.\n✅ Si la CPRE no es posible: drenaje percutáneo transhepático.\n\nReferencias\n• Tokyo Guidelines 2018 (TG18): management of acute cholangitis.\n• ASGE Guideline on the management of choledocholithiasis (2019).\n• Sabiston. Tratado de cirugía.",
    correctOptionId: "B",
    explanation: "El paciente cursa con Colangitis Aguda Tóxica (Severa), caracterizada por la Péntada de Reynolds: Dolor en HCD + Fiebre + Ictericia (Tríada de Charcot) MÁS Choque (Hipotensión) y Alteración del estado mental (Confusión). El problema mecánico es pus a alta presión en el colédoco. Los antibióticos no penetran vías biliares obstruidas. El gold standard salvavidas es la CPRE urgente. El endoscopista entra por la boca, corta el esfínter de Oddi, saca la piedra y el pus drena hacia el duodeno, revirtiendo el choque.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., la vía biliar obstruida e infectada es un tubo cerrado lleno de pus hirviendo bajo presión. Las bacterias pasan directamente a las venas hepáticas causando una bacteriemia masiva. Ponerle antibióticos a esta paciente es como intentar apagar un incendio forestal con una manguera de jardín si no destapas el drenaje. El endoscopista tiene que meter la guía de la CPRE, romper el esfínter y dejar que esa pus caiga al intestino. Sacar la vesícula se deja para meses después.",
    keyPoints: [
      "Cuando veas: Tríada de Charcot (Dolor, Fiebre, Ictericia) + Choque + Confusión (Péntada de Reynolds).",
      "Debes pensar en: Colangitis Tóxica Grave. Tratamiento innegociable = Descompresión Biliar Urgente (CPRE).",
      "Tema: Cirugía General / Patología Biliar."
    ]
  },
  {
    id: "umng-conv-2026-07-26-45",
    university: "UMNG",
    examArea: "TRAUMA / CIRUGÍA DE TÓRAX",
    topic: "CIRUGÍA DE TÓRAX",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un hombre de 30 años llega a urgencias tras recibir una puñalada en el cuarto espacio intercostal izquierdo, línea medio clavicular. Se encuentra cianótico, con disnea severa. Signos vitales: PA 80/50 mmHg, FC 140 lpm. El hemitórax izquierdo no tiene ruidos respiratorios y a la percusión se encuentra marcadamente mate. Se sospecha un Hemotórax Masivo. Se realiza una toracostomía (se coloca un tubo de tórax) en el quinto espacio intercostal izquierdo. Inmediatamente al conectar el tubo a la trampa de agua (Pleurovac), drenan bruscamente 1.600 cc (1.6 Litros) de sangre fresca. Según los protocolos del ATLS, ¿cuál es el paso a seguir de forma imperativa?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Pinzar el tubo de tórax inmediatamente para evitar la exanguinación y el edema de re-expansión.",
        distractorProfile: "harmful_chest_tube_clamping",
        incorrectFeedback: "Pinzar un tubo de tórax en un sangrado activo causa que la sangre se acumule de nuevo en el pecho, generando un taponamiento o colapsando el pulmón otra vez, lo que empeora el choque. El tubo NUNCA se pinza en esta fase."
      },
      {
        id: "B",
        label: "B",
        text: "Traslado inmediato a quirófano para Toracotomía de Emergencia."
      },
      {
        id: "C",
        label: "C",
        text: "Administrar Ácido Tranexámico y vigilar el gasto del tubo de tórax durante 4 horas.",
        distractorProfile: "fatal_delay_in_massive_hemorrhage",
        incorrectFeedback: "Esperar 4 horas vigilando a un paciente que acaba de vaciar la mitad de su volemia (1.5 L) por un tubo de plástico resultará en su fallecimiento en la hora siguiente."
      },
      {
        id: "D",
        label: "D",
        text: "Instilar fibrinolíticos intrapulmonares a través del tubo para evitar que la sangre remanente se coagule.",
        distractorProfile: "wrong_indication_for_fibrinolytics",
        incorrectFeedback: "Los fibrinolíticos intrapleurales se usan días o semanas después para hemotórax retenidos coagulados, NUNCA en un sangrado agudo activo."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de trauma de tórax porque evalúa cuándo un hemotórax requiere toracotomía.\n\nLa clave no es vigilar el tubo de tórax.\nLa clave es:\nUn drenaje inicial de 1.500 mL o más por el tubo de tórax es indicación de toracotomía.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Herida por arma blanca en el 4.º espacio intercostal izquierdo.\n- Disnea, cianosis y choque (presión de 80/50, taquicardia de 140).\n- Hemitórax izquierdo sin ruidos respiratorios y mate a la percusión.\n- Al colocar el tubo de tórax salen 1.600 mL de sangre.\n\nEsto corresponde a:\nHemotórax masivo con sangrado activo.\n\nRecordemos las indicaciones de toracotomía en el hemotórax (ATLS):\n• Drenaje inicial de 1.500 mL o más.\n• Drenaje de más de 200 mL por hora durante 2-4 horas.\n• Necesidad persistente de transfusión.\n• Inestabilidad hemodinámica persistente.\n\nPor lo tanto:\nSe continúa la reanimación con transfusión (protocolo de transfusión masiva) y se lleva al paciente de inmediato al quirófano para toracotomía y control del vaso que sangra (intercostal, mamaria interna, pulmón o grandes vasos).\n\n¿Por qué la opción B es la respuesta correcta?\nCon 1.600 mL de drenaje inicial y choque, el sangrado no se va a detener solo: hay que abrir el tórax y controlar el vaso lesionado.\n\n¿Por qué fallan las otras opciones?\n- Opción A (pinzar el tubo): la sangre se vuelve a acumular, colapsa el pulmón y puede comprimir el mediastino; el tubo no se pinza.\n- Opción C (ácido tranexámico y vigilar 4 horas): el ácido tranexámico puede darse, pero esperar 4 horas en un paciente que ya perdió un tercio de su volemia es mortal.\n- Opción D (fibrinolíticos intrapleurales): se usan días después para hemotórax retenidos, nunca en un sangrado activo.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Ya se colocó el tubo, ahora se vigila el gasto.\"\nPero el examen exige priorizar:\nEl volumen del drenaje inicial.\nEl dato decisivo es:\nDrenaje inicial de 1.600 mL.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer el hemotórax masivo (choque y matidez).\n2. Reanimación con hemoderivados.\n3. Tubo de tórax grueso en el 4.º-5.º espacio, línea axilar media.\n4. Si drena 1.500 mL o más, o más de 200 mL/h por 2-4 horas: toracotomía.\n5. Considerar la autotransfusión si está disponible.\n\nPerlas de examen\n✅ Hemotórax masivo: 1.500 mL o más en el tórax.\n✅ Hemotórax: matidez; neumotórax a tensión: hiperresonancia.\n✅ Indicación de toracotomía: 1.500 mL iniciales o más de 200 mL/h por 2-4 horas.\n✅ El tubo de tórax no se pinza en el sangrado activo.\n✅ Una herida medial a la línea medioclavicular puede lesionar el corazón o los grandes vasos.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición (American College of Surgeons).\n• Mattox. Trauma.\n• Sabiston. Tratado de cirugía.",
    correctOptionId: "B",
    explanation: "El ATLS (décima edición) establece indicaciones absolutas para Toracotomía de Emergencia en hemotórax: 1) Si el drenaje inicial es ≥ 1.500 cc de sangre (como en este caso, que fueron 1.600 cc). 2) Si el drenaje inicial es menor, pero el sangrado continuo es de ≥ 200 cc/hora durante 2 a 4 horas consecutivas. Ese pulmón o los vasos intercostales mayores están rotos y no dejarán de sangrar; hay que abrir el tórax y suturar el vaso directamente.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el cuerpo humano adulto tiene unos 5 litros de sangre en total. Si al meter el tubo te sale más de un litro y medio al piso, el paciente acaba de perder el 30% de su vida por ese orificio en menos de un segundo. Eso no es un capilar sangrando, eso es una arteria intercostal, la mamaria interna o el mismísimo parénquima pulmonar rebanado. Mientras gritas \"¡sangre O negativo!\", estás llamando al cirujano de turno para que baje volando, porque hay que rajarle el esternón o la axila para agarrar esa arteria con una pinza.",
    keyPoints: [
      "Cuando veas: Hemotórax con drenaje por tubo de tórax inicial > 1.500 mL (o > 200 mL/hr por 2-4 hrs).",
      "Debes pensar en: Indicación de Toracotomía de Emergencia.",
      "Tema: ATLS / Trauma de Tórax."
    ]
  },
  {
    id: "umng-conv-2026-07-26-46",
    university: "UMNG",
    examArea: "GINECOLOGÍA Y OBSTETRICIA",
    topic: "GINECOLOGÍA Y OBSTETRICIA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Una paciente primigestante de 18 años, con embarazo de 35 semanas, está hospitalizada recibiendo Sulfato de Magnesio IV para profilaxis de convulsiones por un diagnóstico de Preeclampsia Severa. En la ronda de la madrugada, usted encuentra a la paciente somnolienta, con dificultad para mantener los ojos abiertos. Al evaluarla, nota que su frecuencia respiratoria es de 8 respiraciones por minuto, y al percutir los tendones rotulianos, los reflejos osteotendinosos están totalmente ausentes (arreflexia 0/4). La diuresis de las últimas 4 horas fue de apenas 50 cc. ¿Cuál es la primera intervención terapéutica y el antídoto específico que debe administrar inmediatamente?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Suspender el sulfato de magnesio, asegurar vía aérea e inyectar Gluconato de Calcio al 10% IV."
      },
      {
        id: "B",
        label: "B",
        text: "Acelerar la infusión de cristaloides e inyectar Furosemida intravenosa para barrer el magnesio por la orina.",
        distractorProfile: "delayed_clearance_strategy",
        incorrectFeedback: "Forzar la diuresis es una terapia diferida. La prioridad de los primeros minutos es revertir el paro respiratorio inminente con calcio."
      },
      {
        id: "C",
        label: "C",
        text: "Suspender el sulfato de magnesio e inyectar Naloxona intravenosa para revertir la depresión respiratoria.",
        distractorProfile: "wrong_antidote",
        incorrectFeedback: "La Naloxona es el antídoto para opioides, no antagoniza los canales de calcio/magnesio."
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar Labetalol intravenoso porque estos signos indican progresión inminente a eclampsia (convulsión).",
        distractorProfile: "misinterpretation_of_reflexes",
        incorrectFeedback: "En la preeclampsia empeorando o eclampsia inminente, la paciente presenta hiperreflexia (clonus 3+ o 4+), no arreflexia (0+)."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa el reconocimiento y el tratamiento de la intoxicación por sulfato de magnesio.\n\nLa clave no es pensar que la paciente está empeorando hacia una eclampsia.\nLa clave es:\nArreflexia + depresión respiratoria + oliguria en una paciente con sulfato de magnesio = intoxicación: suspender la infusión y dar gluconato de calcio.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Preeclampsia grave en manejo con sulfato de magnesio.\n- Somnolencia.\n- Frecuencia respiratoria de 8 por minuto.\n- Reflejos rotulianos ausentes.\n- Diuresis de 50 mL en 4 horas (oliguria).\n\nEsto corresponde a:\nIntoxicación por magnesio, favorecida por la oliguria (el magnesio se elimina por el riñón).\n\nRecordemos los niveles de magnesio y sus efectos:\n• Rango terapéutico: 4-7 mEq/L.\n• Pérdida de reflejos rotulianos: 7-10 mEq/L.\n• Depresión respiratoria: más de 10 mEq/L.\n• Paro cardíaco: más de 15-25 mEq/L.\n• Por eso se vigilan los reflejos, la frecuencia respiratoria y la diuresis en cada control.\n\nPor lo tanto:\nSe suspende la infusión, se asegura la vía aérea y la ventilación (oxígeno, soporte si hace falta) y se administra gluconato de calcio al 10 %, 10 mL IV lento. Luego se miden los niveles de magnesio y la función renal.\n\n¿Por qué la opción A es la respuesta correcta?\nEl gluconato de calcio antagoniza el efecto del magnesio en la placa neuromuscular y revierte la depresión respiratoria en minutos. Suspender la infusión y asegurar la vía aérea son pasos inmediatos.\n\n¿Por qué fallan las otras opciones?\n- Opción B (cristaloides y furosemida): forzar la diuresis ayuda después, pero no revierte de inmediato la depresión respiratoria.\n- Opción C (naloxona): es el antídoto de los opioides; no actúa sobre el magnesio.\n- Opción D (labetalol por eclampsia inminente): la eclampsia inminente da hiperreflexia, no arreflexia.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Paciente con preeclampsia que se deteriora = va a convulsionar.\"\nPero el examen exige priorizar:\nLos reflejos: hiperreflexia sugiere eclampsia; arreflexia sugiere intoxicación por magnesio.\nEl dato decisivo es:\nReflejos ausentes, respiración de 8 por minuto y oliguria.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Vigilar reflejos, frecuencia respiratoria y diuresis en toda paciente con magnesio.\n2. Si hay arreflexia o respiración menor de 12: suspender la infusión.\n3. Asegurar la vía aérea y la ventilación.\n4. Gluconato de calcio al 10 %, 10 mL IV lento.\n5. Medir el magnesio y la función renal, y ajustar la dosis si se reinicia.\n\nPerlas de examen\n✅ El primer signo de intoxicación es la pérdida de los reflejos rotulianos.\n✅ Antídoto: gluconato de calcio al 10 %, 10 mL IV.\n✅ La oliguria favorece la intoxicación.\n✅ Mantener la diuresis por encima de 30 mL/h durante la infusión.\n✅ Hiperreflexia: riesgo de eclampsia; arreflexia: toxicidad por magnesio.\n\nReferencias\n• ACOG Practice Bulletin 222: Gestational Hypertension and Preeclampsia.\n• Ministerio de Salud de Colombia: Guía de práctica clínica de complicaciones hipertensivas del embarazo.\n• Williams Obstetrics.",
    correctOptionId: "A",
    explanation: "El cuadro clínico corresponde a Intoxicación aguda por Sulfato de Magnesio. Tríada de toxicidad: Arreflexia + Depresión respiratoria + Oliguria. Los signos siguen un orden: Pérdida de reflejos patelares (7-10 mEq/L) -> Depresión respiratoria profunda (<12 rpm, >10 mEq/L) -> Paro cardíaco (>15 mEq/L). Ante depresión respiratoria o arreflexia, el primer paso es DETENER LA INFUSIÓN. El segundo es el antídoto fisiológico, el Gluconato de Calcio al 10%, el cual antagoniza directamente al magnesio en la placa neuromuscular.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nEl Sulfato de Magnesio es el mejor amigo del ginecólogo y la peor pesadilla del médico rural descuidado. Si la paciente tiene los riñones tocados por la preeclampsia y no orina, la dosis normal de magnesio se le acumula en dos horas. El magnesio relaja los músculos. Relaja tanto, que primero le afloja las piernas (pierde reflejos), luego le afloja el diafragma (deja de respirar a 8 por minuto) y si te vas a dormir, le afloja el corazón (paro en diástole). El Calcio es el antagonista natural; ten la ampolla pegada a la pared del box cuando uses magnesio.",
    keyPoints: [
      "Cuando veas: Paciente en Sulfato de Magnesio con pérdida de reflejos patelares o FR < 12.",
      "Debes pensar en: Toxicidad por Magnesio. Antídoto inmediato: Gluconato de Calcio al 10% IV (deteniendo la infusión).",
      "Tema: Ginecología y Obstetricia / Preeclampsia y Toxicidad Farmacológica."
    ]
  },
  {
    id: "umng-conv-2026-07-26-47",
    university: "UMNG",
    examArea: "MEDICINA INTERNA / ENDOCRINOLOGÍA URGENCIAS",
    topic: "ENDOCRINOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Hombre de 40 años es traído a urgencias en estado de choque profundo. Familiar relata que el paciente tiene antecedente de artritis reumatoide grave para lo cual toma Prednisona oral 20 mg al día desde hace 2 años, pero debido a un viaje a zona rural hace una semana, se quedó sin sus pastillas y suspendió el medicamento abruptamente. Hace 2 días inició con vómitos severos y dolor abdominal. Al ingreso: estuporoso, PA 70/40 mmHg (que no responde tras infundir 2 Litros de Solución Salina), FC 130 lpm. Laboratorios rápidos revelan: Na+ 126 mEq/L, K+ 6.2 mEq/L, Glucosa 55 mg/dL. ¿Cuál es el tratamiento endovenoso salvavidas que cambiará de inmediato la hemodinamia de este paciente?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Hidrocortisona intravenosa a dosis de estrés (bolo de 100 mg)."
      },
      {
        id: "B",
        label: "B",
        text: "Adrenalina intravenosa en infusión continua (vasopresores).",
        distractorProfile: "vasopressor_without_substrate",
        incorrectFeedback: "Los vasopresores no van a funcionar. Si la célula muscular del vaso sanguíneo no tiene cortisol en su interior, los receptores adrenérgicos de la membrana se vuelven ciegos y sordos a las catecolaminas."
      },
      {
        id: "C",
        label: "C",
        text: "Insulina regular con Dextrosa al 50% para proteger el corazón de la hiperkalemia.",
        distractorProfile: "treating_secondary_sign",
        incorrectFeedback: "Darle insulina a un paciente que ya está hipoglucémico (55 mg/dL) es letal. Tratar la hiperkalemia es importante, pero es el síntoma secundario a la falta de aldosterona."
      },
      {
        id: "D",
        label: "D",
        text: "Bicarbonato de sodio para corregir la probable acidosis por el choque.",
        distractorProfile: "treating_acidosis_not_cause",
        incorrectFeedback: "El bicarbonato no ataca la raíz del problema, que es la deficiencia hormonal."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de endocrinología porque evalúa la crisis suprarrenal por suspensión de corticoides.\n\nLa clave no son los vasopresores.\nLa clave es:\nSuspensión brusca de prednisona prolongada + choque que no responde + sodio bajo, potasio alto y glucosa baja = crisis suprarrenal: hidrocortisona IV 100 mg.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 40 años con artritis reumatoide.\n- Prednisona 20 mg por 2 años.\n- Suspensión brusca.\n- Vómito y dolor abdominal.\n- Choque que no responde a 2 litros.\n- Sodio de 126, potasio de 6,2 y glucosa de 55.\n\nEsto corresponde a:\nCrisis suprarrenal.\n\nRecordemos la enfermedad:\n• Los corticoides suprimen el eje.\n• Al suspender, falta cortisol.\n• Sin cortisol, los vasos no responden.\n• Hidrocortisona IV.\n• Retiro gradual.\n\nPor lo tanto:\nSe da hidrocortisona, líquidos y dextrosa.\n\n¿Por qué la opción A es la respuesta correcta?\nCorrige la causa del choque.\n\n¿Por qué fallan las otras opciones?\n- Opción B (adrenalina): no trata la causa.\n- Opción C (insulina): la glucosa está baja.\n- Opción D (bicarbonato): no es la prioridad.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Choque refractario = vasopresores.\"\nPero el examen exige priorizar:\nLa causa.\nEl dato decisivo es:\nSuspensión brusca de prednisona.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Hidrocortisona.\n2. Líquidos.\n3. Dextrosa.\n4. Buscar causa.\n5. Educar.\n\nPerlas de examen\n✅ Hidrocortisona 100 mg.\n✅ Suspensión brusca.\n✅ Choque refractario.\n✅ Glucosa baja.\n✅ Retiro gradual.\n\nReferencias\n• Endocrine Society/ESE: Glucocorticoid-Induced Adrenal Insufficiency guideline (2024).\n• Williams. Tratado de endocrinología.\n• Harrison. Principios de medicina interna.",
    correctOptionId: "A",
    explanation: "El diagnóstico es Crisis Adrenal Aguda (Insuficiencia Suprarrenal Aguda). El uso prolongado de esteroides suprime el eje Hipotálamo-Hipófisis-Adrenal. Al suspender bruscamente la Prednisona, las glándulas suprarrenales son incapaces de producir cortisol y aldosterona ante el estrés. La falta de cortisol causa colapso vascular refractario. La falta de aldosterona causa hiponatremia e hiperkalemia. El ÚNICO tratamiento que salva la vida y revierte el choque en minutos es el reemplazo masivo con un glucocorticoide parenteral: Hidrocortisona bolo IV 100 mg.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., este es el \"choque de las tres H\": Hipotensión, Hiponatremia, Hiperkalemia. Sin cortisol, el sistema cardiovascular humano se desmorona como un castillo de naipes. Le puedes poner 10 litros de Lactato de Ringer y litros de noradrenalina, y la presión no va a subir de 70. Los vasos sanguíneos necesitan el cortisol para poder contraerse. Una ampolla de 100 mg de hidrocortisona por la vena en este paciente es mágica; en 30 minutos estará sentado en la cama preguntando por qué está en urgencias.",
    keyPoints: [
      "Cuando veas: Choque refractario a líquidos + Hiponatremia + Hiperkalemia + Hipoglucemia + Antecedente de suspensión abrupta de esteroides crónicos.",
      "Debes pensar en: Crisis Adrenal. Manejo inmediato: Bolo IV de Hidrocortisona 100 mg.",
      "Tema: Urgencias Endocrinológicas / Crisis Adrenal."
    ]
  },
  {
    id: "umng-conv-2026-07-26-48",
    university: "UMNG",
    examArea: "UROLOGÍA / ATLS",
    topic: "UROLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un hombre de 35 años sufre un accidente por aplastamiento en la cadera al caerle una carga pesada en el muelle. Al llegar a urgencias, el paciente está hemodinámicamente estable, con dolor pélvico severo. A la inspección de los genitales, usted evidencia un gran hematoma escrotal y perineal en \"alas de mariposa\" y presencia de sangre fresca en el meato uretral (uretrorragia). Al intentar realizar un tacto rectal, el cirujano reporta no palpar la próstata en su posición anatómica habitual (\"próstata flotante\" o ascendida). Ante la necesidad de monitorizar el gasto urinario y evaluar la anatomía, ¿cuál es la conducta MÁS ADECUADA a seguir?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Avanzar con delicadeza una sonda Foley calibre 16 French bien lubricada.",
        distractorProfile: "catastrophic_foley_insertion",
        incorrectFeedback: "El paso de una sonda de Foley en un paciente con una uretra parcialmente desgarrada, convertirá la lesión parcial en una ruptura uretral COMPLETA y definitiva."
      },
      {
        id: "B",
        label: "B",
        text: "Avanzar una sonda nelaton rígida guiada por una guía metálica para vencer el obstáculo.",
        distractorProfile: "aggressive_urethral_injury",
        incorrectFeedback: "Aún peor. Condena al paciente a hemorragias severas, creación de falsas vías, estenosis e impotencia irreversible."
      },
      {
        id: "C",
        label: "C",
        text: "Solicitar una Uretrografía Retrógrada diagnóstica antes de realizar cualquier intento de sondaje."
      },
      {
        id: "D",
        label: "D",
        text: "Realizar un lavado vesical continuo para destapar los coágulos uretrales.",
        distractorProfile: "harmful_irrigation",
        incorrectFeedback: "Meter líquidos a presión para lavar un conducto roto agravará la extravasación de sangre y orina al periné."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de trauma urológico porque evalúa la conducta ante signos de lesión de la uretra.\n\nLa clave no es pasar la sonda con cuidado.\nLa clave es:\nCon signos de lesión uretral, no se pasa sonda vesical: primero se hace una uretrografía retrógrada.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Aplastamiento de la pelvis.\n- Hematoma escrotal y perineal en \"alas de mariposa\".\n- Sangre en el meato uretral.\n- Próstata alta o \"flotante\" al tacto rectal.\n- Estable hemodinámicamente.\n\nEsto corresponde a:\nLesión de la uretra posterior asociada a fractura de pelvis.\n\nRecordemos la anatomía de la lesión uretral:\n• Uretra posterior (prostática y membranosa): se lesiona en las fracturas de pelvis.\n• Uretra anterior (bulbar y peneana): se lesiona en las caídas a horcajadas.\n• Signos de lesión: sangre en el meato, hematoma perineal, próstata alta, imposibilidad para orinar con vejiga llena.\n\nPor lo tanto:\nSe hace una uretrografía retrógrada antes de cualquier intento de sondaje. Si la uretra está lesionada y hay que drenar la vejiga, se coloca una cistostomía suprapúbica.\n\n¿Por qué la opción C es la respuesta correcta?\nLa uretrografía retrógrada muestra si hay lesión y su extensión, y evita que una ruptura parcial se convierta en completa por un sondaje a ciegas.\n\n¿Por qué fallan las otras opciones?\n- Opción A (sonda Foley con cuidado): puede convertir una ruptura parcial en completa y crear falsas vías.\n- Opción B (sonda rígida con guía): aumenta aún más el riesgo de falsas vías, sangrado, estenosis e impotencia.\n- Opción D (lavado vesical): no tiene sentido si no se ha confirmado la integridad de la uretra y favorece la extravasación.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Todo politraumatizado necesita sonda para medir la diuresis.\"\nPero el examen exige priorizar:\nDescartar la lesión uretral antes del sondaje.\nEl dato decisivo es:\nSangre en el meato, hematoma en alas de mariposa y próstata alta.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Buscar signos de lesión uretral en todo trauma pélvico.\n2. No pasar sonda si hay signos de lesión.\n3. Hacer uretrografía retrógrada.\n4. Si hay lesión y se necesita drenar la vejiga: cistostomía suprapúbica.\n5. Reparación diferida por urología.\n\nPerlas de examen\n✅ Sangre en el meato = no pasar sonda hasta hacer uretrografía.\n✅ Fractura de pelvis: lesión de uretra posterior.\n✅ Caída a horcajadas: lesión de uretra anterior (bulbar).\n✅ La cistostomía suprapúbica es la alternativa para drenar la vejiga.\n✅ Complicaciones a largo plazo: estenosis, incontinencia e impotencia.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición (American College of Surgeons).\n• American Urological Association: Urotrauma Guideline (2020).\n• Campbell-Walsh. Urología.",
    correctOptionId: "C",
    explanation: "El paciente presenta un Trauma Uretral con la tríada clásica: Sangre en el meato + Hematoma perineal + Próstata flotante. Según el protocolo del ATLS, ante cualquier signo de lesión uretral (sangre en el meato, equimosis perineal, próstata flotante o fractura pélvica compleja), el paso mandatorio antes de vaciar la vejiga es evaluar la integridad del conducto mediante una Uretrografía Retrógrada. El sondaje vesical ciego está ABSOLUTAMENTE CONTRAINDICADO.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., si metes una sonda Foley por una uretra que está a punto de cortarse, tu plástico terminará de rasgar el conducto. La orina se saldrá al abdomen, y los nervios de la erección se cortarán. Has salvado la vida del paciente, pero lo dejaste usando pañales, con una sonda de por vida por el ombligo y sufriendo disfunción eréctil permanente. Cuando veas sangre asomando por la punta del pene en un atropellado o aplastado, grita \"¡Nadie toca esa uretra!\" y llama al urólogo.",
    keyPoints: [
      "Cuando veas: Sangre en el meato + Trauma Pélvico / Próstata flotante.",
      "Debes pensar en: ¡PROHIBIDO PASAR SONDA FOLEY! Siguiente paso obligatorio: Uretrografía Retrógrada.",
      "Tema: ATLS / Trauma Genitourinario."
    ]
  },
  {
    id: "umng-conv-2026-07-26-49",
    university: "UMNG",
    examArea: "PEDIATRÍA / INFECTOLOGÍA",
    topic: "PEDIATRÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un cadete de 18 años, residente en los alojamientos del batallón, fallece 12 horas después de ser ingresado a la UCI militar con un cuadro de fiebre de 40°C, rigidez de nuca, alteración del estado de conciencia y la aparición de un exantema petequial purpúrico que progresó rápidamente a equimosis generalizadas. El cultivo de líquido cefalorraquídeo reporta diplococos Gram negativos. Sanidad militar debe intervenir de inmediato para evitar un brote en el batallón. Para los cadetes sanos que compartían la misma habitación y el comedor con el paciente, ¿cuál es la profilaxis antibiótica post-exposición de elección recomendada por las guías para erradicar el estado de portador nasofaríngeo?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Amoxicilina oral por 10 días.",
        distractorProfile: "poor_mucosal_penetration",
        incorrectFeedback: "Las penicilinas clásicas curan la enfermedad activa en el SNC, pero no logran alcanzar concentraciones altas en la mucosa nasofaríngea para erradicar el estado de portador."
      },
      {
        id: "B",
        label: "B",
        text: "Ciprofloxacina oral en dosis única, o Rifampicina oral por 2 días."
      },
      {
        id: "C",
        label: "C",
        text: "Vancomicina intravenosa en dosis única.",
        distractorProfile: "wrong_route_and_spectrum",
        incorrectFeedback: "La Vancomicina se usa en el tratamiento empírico para S. pneumoniae resistente, pero no como profilaxis oral."
      },
      {
        id: "D",
        label: "D",
        text: "Aislamiento respiratorio estricto sin necesidad de antibióticos profilácticos.",
        distractorProfile: "passive_public_health_failure",
        incorrectFeedback: "La meningococcemia es una urgencia epidémica; dejar a los contactos estrechos sin profilaxis asegura nuevos casos fatales."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de salud pública porque evalúa la profilaxis de la meningitis por meningococo.\n\nLa clave no es el aislamiento solo.\nLa clave es:\nContactos cercanos de un caso de meningococo = ciprofloxacina dosis única, rifampicina por 2 días o ceftriaxona IM dosis única.\n\n¿Qué está ocurriendo realmente?\nEl caso presenta:\n- Cadete con fiebre, rigidez y púrpura.\n- Diplococos gramnegativos.\n- Muerte en 12 horas.\n\nLos contactos presentan:\n• Habitación y comedor compartidos.\n\nEsto corresponde a:\nIndicación de profilaxis de contactos.\n\nRecordemos la profilaxis:\n• Contactos cercanos: convivientes, compañeros de habitación, exposición a secreciones.\n• Ciprofloxacina 500 mg dosis única.\n• Rifampicina por 2 días.\n• Ceftriaxona IM dosis única (embarazadas).\n• Idealmente en las primeras 24 horas.\n• Vacunación en brotes.\n\nPor lo tanto:\nSe da profilaxis a los contactos y se notifica.\n\n¿Por qué la opción B es la respuesta correcta?\nErradica el estado de portador.\n\n¿Por qué fallan las otras opciones?\n- Opción A (amoxicilina): no erradica el portador.\n- Opción C (vancomicina): no corresponde.\n- Opción D (sin antibióticos): deja riesgo.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Aislar es suficiente.\"\nPero el examen exige priorizar:\nEl portador.\nEl dato decisivo es:\nContactos cercanos.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Identificar contactos.\n2. Profilaxis.\n3. Notificar.\n4. Vacunar si hay brote.\n5. Vigilar.\n\nPerlas de examen\n✅ Ciprofloxacina dosis única.\n✅ Rifampicina 2 días.\n✅ Ceftriaxona en embarazo.\n✅ Primeras 24 horas.\n✅ Notificar.\n\nReferencias\n• CDC: Meningococcal Disease, Chemoprophylaxis.\n• Instituto Nacional de Salud de Colombia: Protocolo de vigilancia de meningitis bacteriana.\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
    correctOptionId: "B",
    explanation: "El cuadro es de Meningitis Meningocócica fulminante por Neisseria meningitidis (diplococo Gram negativo). La profilaxis está indicada ÚNICAMENTE para contactos estrechos (quienes duermen en la misma habitación, compañeros de trinchera). El objetivo es matar la bacteria en la garganta antes de que invada. Las guías recomiendan: Ciprofloxacina 500 mg PO (dosis única), Rifampicina PO (cada 12h por 2 días), o Ceftriaxona 250 mg IM (dosis única).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nEl meningococo es la bacteria que más asusta a los médicos militares y pediatras. Puede matar a un muchacho sano en menos de 12 horas haciendo un coágulo en cada vaso capilar de su piel y adrenales. Se transmite por gotitas de saliva al dormir o hablar de cerca. A los amigos del dormitorio no les das jarabe de amoxicilina; les das una pastilla de Ciprofloxacina de inmediato. ¡Ojo! Al enfermero que solo le tomó la presión arterial no le toca profilaxis; solo a los \"contactos íntimos\" respiratorios.",
    keyPoints: [
      "Cuando veas: Meningitis + Rash petequial fulminante en ambientes cerrados.",
      "Debes pensar en: Meningococo (Neisseria meningitidis). Profilaxis contactos estrechos: Ciprofloxacina 500mg dosis única o Rifampicina por 2 días.",
      "Tema: Salud Pública / Profilaxis Meningitis."
    ]
  },
  {
    id: "umng-conv-2026-07-26-50",
    university: "UMNG",
    examArea: "PEDIATRÍA / URGENCIAS",
    topic: "PEDIATRÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Lactante masculino de 14 meses de edad es traído a urgencias desde una zona rural tras presentar 10 episodios de diarrea acuosa profusa (como \"agua de arroz\") y 5 vómitos desde hace 24 horas. Al ingreso, el niño está marcadamente letárgico, ojos severamente hundidos y fontanela deprimida. Al examen físico: PA no audible, FC 170 lpm (pulsos radiales filiformes, casi imperceptibles), llenado capilar de 5 segundos, y el pliegue cutáneo abdominal se deshace muy lentamente (Signo del pliegue positivo >2 seg). Según la estrategia AIEPI y las directrices de reanimación pediátrica, ¿cuál es la conducta hídrica OBLIGATORIA E INMEDIATA a seguir?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Administrar Sales de Rehidratación Oral (SRO) a sorbos pequeños o por sonda nasogástrica bajo el \"Plan C\".",
        distractorProfile: "enteral_in_shock",
        incorrectFeedback: "Intentar rehidratación oral o nasogástrica en un paciente letárgico, vomitando y en CHOQUE es inútil y letal por riesgo de aspiración."
      },
      {
        id: "B",
        label: "B",
        text: "Canalizar acceso venoso/intraóseo y administrar un bolo rápido de Solución Salina Normal (o Lactato de Ringer) a 20 cc/kg."
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar infusión de Solución Salina Normal a dosis de mantenimiento (Regla de Holliday-Segar) más las pérdidas estimadas.",
        distractorProfile: "maintenance_instead_of_resuscitation",
        incorrectFeedback: "La regla de Holliday-Segar se usa para calcular el mantenimiento de 24 horas una vez que el paciente ya está reanimado y estable. No salva al paciente del choque agudo."
      },
      {
        id: "D",
        label: "D",
        text: "Canalizar acceso venoso y administrar un bolo rápido de Dextrosa al 5% en Agua Destilada a 10 cc/kg para corregir posible hipoglucemia.",
        distractorProfile: "hypotonic_fluid_in_shock",
        incorrectFeedback: "Jamás se debe hacer expansión de volumen con soluciones hipotónicas. Al no tener sodio, el agua abandona los vasos sanguíneos causando edema cerebral y no sube la presión."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la reanimación del niño con deshidratación grave y choque.\n\nLa clave no es la rehidratación oral ni los líquidos de mantenimiento.\nLa clave es:\nNiño con diarrea en choque = bolo rápido de cristaloide isotónico a 20 mL/kg por vía IV o intraósea, repetido según la respuesta.\n\n¿Qué está ocurriendo realmente?\nEl lactante presenta:\n- 14 meses, diarrea acuosa profusa (\"agua de arroz\") y vómito.\n- Letargia, ojos muy hundidos, fontanela deprimida.\n- Presión no audible, frecuencia de 170 lpm, pulsos filiformes.\n- Llenado capilar de 5 segundos y pliegue que se recupera muy lento.\n\nEsto corresponde a:\nDeshidratación grave con choque hipovolémico descompensado.\n\nRecordemos la clasificación de la deshidratación (AIEPI):\n• Sin deshidratación: plan A, manejo en casa.\n• Algún grado de deshidratación: plan B, sales de rehidratación oral en el servicio.\n• Deshidratación grave: plan C, líquidos IV.\n• Con choque (pulsos débiles, llenado lento, alteración de la conciencia): primero bolos de cristaloide isotónico.\n\nPor lo tanto:\nSe canaliza una vía venosa o intraósea (si la vena no se logra en 90 segundos) y se pasa un bolo de 20 mL/kg de solución salina 0,9 % o lactato de Ringer en 5-20 minutos. Se reevalúa y se repite hasta 60 mL/kg si persiste el choque, vigilando la sobrecarga. Luego se completa la rehidratación del plan C y se mide la glucosa.\n\n¿Por qué la opción B es la respuesta correcta?\nEl bolo rápido de cristaloide isotónico a 20 mL/kg es el primer paso de la reanimación del choque hipovolémico pediátrico según el PALS y el AIEPI.\n\n¿Por qué fallan las otras opciones?\n- Opción A (sales de rehidratación oral): en un niño letárgico, en choque y con vómito, la vía oral es insuficiente y riesgosa.\n- Opción C (líquidos de mantenimiento): la fórmula de Holliday-Segar es para el niño ya reanimado; no corrige el choque.\n- Opción D (dextrosa al 5 %): es una solución hipotónica; no expande el volumen y produce hiponatremia y edema cerebral. La glucosa se corrige aparte si está baja.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Diarrea = sales de rehidratación oral.\"\nPero el examen exige priorizar:\nReconocer el choque y tratarlo con volumen IV.\nEl dato decisivo es:\nPulsos filiformes, llenado capilar de 5 segundos y letargia.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer la deshidratación grave y los signos de choque.\n2. Acceso IV o intraóseo.\n3. Bolo de 20 mL/kg de cristaloide isotónico y reevaluar.\n4. Repetir hasta 60 mL/kg si persiste el choque.\n5. Completar la rehidratación, medir glucosa y electrolitos, y pasar a vía oral cuando sea posible.\n\nPerlas de examen\n✅ En el niño, la hipotensión es un signo tardío de choque.\n✅ El bolo se hace con cristaloide isotónico, nunca con dextrosa.\n✅ Si no hay vena en 90 segundos: acceso intraóseo.\n✅ \"Agua de arroz\" en zona rural: sospechar cólera y notificar.\n✅ El zinc y las sales de rehidratación se indican al recuperar la vía oral.\n\nReferencias\n• Organización Panamericana de la Salud / Ministerio de Salud de Colombia: AIEPI, Atención Integrada a las Enfermedades Prevalentes de la Infancia.\n• American Heart Association: PALS, Pediatric Advanced Life Support.\n• Organización Mundial de la Salud: The treatment of diarrhoea, a manual for physicians.",
    correctOptionId: "B",
    explanation: "El niño está en Deshidratación Severa complicada con Choque Hipovolémico Descompensado (letargia, PA no audible, pulsos filiformes). El paso salvavidas inmediato mundial en pediatría (PALS) para un niño en choque (no cardiogénico) es la administración de bolosos rápidos de cristaloides isotónicos (SSN 0.9% o Lactato de Ringer) a dosis de 20 cc/kg de peso, pasados tan rápido como sea posible. Si no hay respuesta tras el primer bolo, se repite hasta 2 o 3 veces (60 cc/kg totales) hasta que retorne el pulso.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., si a este bebé le pasas los líquidos usando la fórmula de Holliday-Segar, gotita a gotita en la bomba de infusión, hará un paro cardiaco por corazón vacío en 15 minutos. Sus venas están secas. Tienes que meterle 20 centímetros cúbicos por cada kilo de peso, empujando la jeringa con fuerza tú mismo por el catéter. Y si no le encuentras la vena en 90 segundos porque están colapsadas, ¡no lo dudes! Agarra el taladro intraóseo, trépale la aguja en la tibia proximal y pásale el suero por la médula ósea. ¡Salva a ese niño!",
    keyPoints: [
      "Cuando veas: Deshidratación severa CON Signos de CHOQUE (Pulsos débiles, letargia, PA inaudible).",
      "Debes pensar en: BOLO 20 ml/kg de Solución Salina Normal o Lactato de Ringer (rápido en 10-15 min). Vía IV o Intraósea.",
      "Tema: Pediatría / Reanimación Pediátrica PALS."
    ]
  }
];
