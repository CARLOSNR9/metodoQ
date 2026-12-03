import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UCC — Edición #4 (26 jul 2026) · Preguntas #61–#70.
 */
export const UCC_CONV_2026_07_26_61_70_QUESTIONS: TrainingQuestion[] = [
  {
    "id": "ucc-conv-2026-07-26-61",
    "university": "UCC",
    "examArea": "PEDIATRÍA - DERMATOLOGÍA / INFECTOLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un lactante de 8 meses de edad es traído a urgencias por presentar fiebre de 39°C e irritabilidad extrema. La madre relata que el cuadro inició hace dos días con un foco de infección purulenta en el cordón umbilical (onfalitis tardía). Hoy, la piel de todo el cuerpo se ha tornado de un color rojo escarlata intenso, marcadamente dolorosa al tacto (el niño llora con desesperación al ser alzado). Al examinarlo, se observan costras melicéricas alrededor de la boca y la nariz, pero la mucosa oral, ocular y genital está estrictamente respetada y sana. Al aplicar una suave fricción tangencial sobre la piel eritematosa del tórax, la epidermis se desprende fácilmente en láminas dejando una superficie denudada, húmeda y roja (Signo de Nikolsky positivo). ¿Cuál es el diagnóstico clínico y el abordaje antibiótico intravenoso empírico OBLIGATORIO?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Necrólisis Epidérmica Tóxica (NET); el tratamiento requiere soporte en unidad de quemados e Inmunoglobulina G intravenosa (IGIV).",
        "distractorProfile": "deadly_drug_reaction_misdiagnosis",
        "incorrectFeedback": "La NET destruye casi la totalidad de la epidermis en todas sus capas, se desencadena por fármacos y clásicamente afecta destructivamente las mucosas, factores ausentes en este paciente pediátrico."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Síndrome de Stevens-Johnson (SSJ); suspender inmediatamente posibles fármacos sospechosos y dar soporte con corticoides.",
        "distractorProfile": "generic_mucocutaneous_error",
        "incorrectFeedback": "El SSJ, al igual que la NET, es provocado por reacciones a fármacos (no toxinas focales) e involucra prominentemente la ulceración mucosa (hasta el 10% de la superficie). Tratar una infección diseminada secretora de toxinas estafilocócicas con inmunosupresores (corticoides) es iatrogénico."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Síndrome de Piel Escaldada Estafilocócica (SSSS); el tratamiento de elección es Oxacilina, Nafcilina o Cefazolina intravenosa."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Impétigo bulloso diseminado; manejo ambulatorio con Mupirocina tópica y Cefalexina oral.",
        "distractorProfile": "superficial_infection_underestimation",
        "incorrectFeedback": "Aunque provocado por las mismas toxinas, el impétigo bulloso se limita a lesiones ampollosas grandes, turbias y circunscritas SIN la eritrodermia generalizada intensa, la irritabilidad ni la fiebre sistémica masiva del paciente, quien amerita innegociablemente manejo parenteral."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa el síndrome de piel escaldada estafilocócica.\n\nLa clave no es la necrólisis epidérmica tóxica.\nLa clave es:\nLactante con foco estafilocócico + eritema doloroso + Nikolsky positivo + mucosas respetadas = síndrome de piel escaldada estafilocócica: antiestafilocócico IV (oxacilina, nafcilina o cefazolina; vancomicina si hay riesgo de SAMR).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 8 meses.\n- Foco infeccioso.\n- Fiebre.\n- Eritema escarlata doloroso.\n- Costras periorales.\n- Nikolsky positivo.\n- Mucosas sanas.\n\nEsto corresponde a:\nSíndrome de piel escaldada estafilocócica.\n\nRecordemos la enfermedad:\n• Toxinas exfoliativas (desmogleína 1).\n• Separación en la capa granulosa.\n• Menores de 5 años.\n• Mucosas sanas.\n• Antiestafilocócico IV.\n• Buen pronóstico.\n\nPor lo tanto:\nOxacilina o cefazolina.\n\n¿Por qué la opción C es la respuesta correcta?\nTrata la fuente de la toxina.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la NET afecta mucosas y es por fármacos.\n- Opción B: el SSJ afecta mucosas.\n- Opción D: es diseminado y sistémico; requiere IV.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Nikolsky positivo = NET.\"\nPero el examen exige priorizar:\nLas mucosas.\nEl dato decisivo es:\nMucosas respetadas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Mucosas.\n3. Antibiótico IV.\n4. Cuidado de la piel.\n5. Líquidos.\n\nPerlas de examen\n✅ Mucosas sanas.\n✅ Nikolsky.\n✅ Toxina exfoliativa.\n✅ Oxacilina.\n✅ Niños.\n\nReferencias\n• IDSA Practice Guidelines for Skin and Soft Tissue Infections (2014).\n• AAP Red Book (2024).\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "C",
    "explanation": "El paciente cursa con un **Síndrome de Piel Escaldada Estafilocócica (SSSS o Enfermedad de Ritter)**. Es causado por cepas de *Staphylococcus aureus* productoras de toxinas exfoliativas (ETA y ETB), las cuales rompen la desmogleína-1 en los desmosomas de la epidermis superficial (capa granulosa). La clínica de oro que lo distingue de las temidas farmacodermias severas (Stevens-Johnson o NET) es que el SSSS **NUNCA afecta las mucosas** (boca, ojos, genitales sanos) y ocurre habitualmente en niños menores de 5 años. Las costras periorificiales con descamación cutánea diseminada (Nikolsky positivo) son su sello. El manejo requiere hospitalización, aislamiento, soporte hídrico (como un paciente gran quemado superficial) y antibióticos intravenosos anti-estafilocócicos penicilinasa-resistentes (Oxacilina o Cefazolina), ya que la bacteria rara vez es un SAMR comunitario en este cuadro específico.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., en dermatología pediátrica de urgencias, las mucosas te dictan el diagnóstico. El terror del médico es confundir el SSSS con una Necrólisis Epidérmica Tóxica (NET). La NET es una reacción a medicamentos que causa apoptosis de todo el grosor de la epidermis (epidermis y dermis se separan), es mortal, y las mucosas de la boca y los ojos están destrozadas y sangrantes. En el SSSS, el estafilococo liberó una toxina desde un abceso distante (como el ombligo del bebé) que viaja por la sangre y \"despega\" solo el techo de la piel (capa granulosa). Las mucosas están perfectas. Darle corticoides (Opción B) a un niño con SSSS es un error gravísimo porque la base es una infección bacteriana diseminada que requiere oxacilina.",
    "keyPoints": [
      "Cuando veas: Niño < 5 años con fiebre, eritrodermia generalizada y descamación superficial (Nikolsky +) + Presencia de costras periorales pero con MUCOSAS RESPETADAS.",
      "Debes pensar en: Síndrome de Piel Escaldada Estafilocócica (SSSS). Si las mucosas estuvieran afectadas (úlceras en boca/ojos), pensarías en NET/SSJ por fármacos. El SSSS se cura con Oxacilina IV y tiene excelente pronóstico porque la descamación es intraepidérmica superficial.",
      "Tema: Infectología Dermatológica Pediátrica."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-62",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - TOXICOLOGÍA / NEFROLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 42 años, en situación de indigencia y alcoholismo crónico, es hallado convulsionando en un callejón y trasladado a urgencias. A su ingreso, el paciente se encuentra en coma (Glasgow 5/15), con respiración de Kussmaul severa (FR 35 rpm) y anuria (no hay producción de orina en la sonda vesical). Signos vitales: PA 100/60 mmHg, FC 110 lpm. Los gases arteriales reportan: pH 7.12, PaCO2 20 mmHg, HCO3 6 mEq/L, con un Anión Gap plasmático de 32 mEq/L (acidosis metabólica severa). La brecha osmolar (Osmolar Gap) se calcula en 45 mOsm/kg H2O (elevada). Al examinar el sedimento de una muestra de orina residual extraída de la sonda, se reporta la presencia masiva de **cristales en forma de \"sobre de carta\" o pirámides octahédricas**. ¿Cuál es el tóxico ingerido MÁS probable y el tratamiento farmacológico OBLIGATORIO para bloquear su metabolismo?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Metanol; el tratamiento exige administración de Ácido Folínico y Etanol endovenoso.",
        "distractorProfile": "toxic_alcohol_overlap",
        "incorrectFeedback": "El metanol genera la misma acidosis profunda y brecha osmolar, pero sus metabolitos (ácido fórmico) atacan preferentemente la retina/nervio óptico y los ganglios basales encefálicos, NO precipitan como cristales piramidales insolubles en el túbulo renal (que son la huella dactilar patognomónica del oxalato cálcico del etilenglicol)."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Salicilatos; requiere alcalinización de la orina inmediata con Bicarbonato de Sodio.",
        "distractorProfile": "anion_gap_acidosis_distractor",
        "incorrectFeedback": "La sobredosis de aspirina causa acidosis metabólica de anion gap alto combinada clásicamente con alcalosis respiratoria primaria (por estimulación central bulbar de la respiración). Además, no incrementa significativamente la brecha osmolar (Osmolar Gap) y no produce la cristaluria descrita."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Etilenglicol; el tratamiento de elección es la administración de Fomepizol o Etanol intravenoso."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Isopropanol; requiere administración de N-acetilcisteína e infusión de lípidos al 20%.",
        "distractorProfile": "wrong_alcohol_and_wrong_antidote",
        "incorrectFeedback": "El isopropanol se metaboliza a acetona, originando un cuadro peculiar de brecha osmolar muy elevada (por el alcohol) con \"cetosis SIN acidosis\" (el pH suele estar conservado o levemente bajo). La N-acetilcisteína es antídoto exclusivo para la hepatotoxicidad por acetaminofén/paracetamol."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa cómo diferenciar los alcoholes tóxicos y cuál es su antídoto.\n\nLa clave no es la acidosis, que comparten varios tóxicos.\nLa clave es:\nAcidosis con brecha aniónica alta + brecha osmolar alta + falla renal + cristales de oxalato de calcio = etilenglicol: fomepizol o etanol.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Alcoholismo crónico, hallado convulsionando.\n- Coma, respiración de Kussmaul y anuria.\n- pH 7,12, bicarbonato de 6 y brecha aniónica de 32.\n- Brecha osmolar de 45.\n- Cristales en forma de \"sobre de carta\" en la orina.\n\nEsto corresponde a:\nIntoxicación por etilenglicol (anticongelante).\n\nRecordemos cómo diferenciar los alcoholes tóxicos:\n• Metanol: acidosis con brecha alta y brecha osmolar alta; daño de la retina (\"visión de tormenta de nieve\") y de los ganglios basales.\n• Etilenglicol: acidosis con brecha alta y brecha osmolar alta; falla renal y cristales de oxalato de calcio; hipocalcemia.\n• Isopropanol: brecha osmolar alta con cetosis sin acidosis.\n• En el metanol y el etilenglicol, la alcohol deshidrogenasa produce los metabolitos tóxicos.\n\nPor lo tanto:\nSe bloquea la alcohol deshidrogenasa con fomepizol (o etanol si no está disponible), se da bicarbonato para la acidosis, se hace hemodiálisis (indicada por la acidosis grave y la falla renal) y se administran tiamina y piridoxina para desviar el metabolismo hacia productos menos tóxicos.\n\n¿Por qué la opción C es la respuesta correcta?\nLos cristales de oxalato de calcio con falla renal identifican al etilenglicol, y el fomepizol o el etanol impiden que se siga transformando en sus metabolitos tóxicos.\n\n¿Por qué fallan las otras opciones?\n- Opción A (metanol): comparte la acidosis y la brecha osmolar, pero daña la retina y no produce cristales de oxalato en la orina.\n- Opción B (salicilatos): no produce brecha osmolar importante ni cristales, y suele asociar alcalosis respiratoria primaria.\n- Opción D (isopropanol): produce cetosis sin acidosis importante, y la N-acetilcisteína es el antídoto del acetaminofén.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Alcohólico con acidosis = metanol.\"\nPero el examen exige priorizar:\nEl órgano dañado y los hallazgos en la orina.\nEl dato decisivo es:\nCristales de oxalato de calcio con falla renal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Calcular la brecha aniónica y la brecha osmolar.\n2. Buscar el órgano blanco: ojo (metanol) o riñón (etilenglicol).\n3. Fomepizol o etanol.\n4. Bicarbonato y hemodiálisis si hay acidosis grave o falla de órganos.\n5. Tiamina y piridoxina en el etilenglicol; ácido fólico en el metanol.\n\nPerlas de examen\n✅ Etilenglicol: falla renal y cristales de oxalato de calcio.\n✅ Metanol: ceguera.\n✅ Isopropanol: cetosis sin acidosis.\n✅ Antídoto: fomepizol (alternativa: etanol).\n✅ La hemodiálisis elimina el tóxico y sus metabolitos.\n\nReferencias\n• American Academy of Clinical Toxicology: Practice guidelines on the treatment of ethylene glycol poisoning.\n• EXTRIP Workgroup: Extracorporeal treatment for toxic alcohol poisoning.\n• Goldfrank's Toxicologic Emergencies.",
    "correctOptionId": "C",
    "explanation": "El paciente cursa con una **Intoxicación por Etilenglicol** (el componente principal de los líquidos anticongelantes de automóviles, que a menudo es ingerido por indigentes debido a su sabor dulce y efecto embriagante). La fisiopatología clínica es devastadora: el alcohol deshidrogenasa (ADH) metaboliza el etilenglicol en ácido glicólico (responsable de la acidosis metabólica de anión gap alto y brecha osmolar alta) y finalmente en ácido oxálico. El ácido oxálico se une al calcio de la sangre y precipita en los túbulos renales formando **cristales de oxalato de calcio monohidratado o dihidratado (que al microscopio tienen forma inconfundible de \"sobre de carta\" o pirámides)**, provocando una insuficiencia renal aguda anúrica irreversible. El tratamiento salvavidas se basa en dos pilares: 1) Bloquear la enzima ADH con su antídoto competitivo, el **Fomepizol** (o Etanol IV si no hay Fomepizol), para evitar la producción de los ácidos tóxicos; y 2) **Hemodiálisis de urgencia** para remover el etilenglicol intacto y corregir la acidosis y la falla renal.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Esta es la regla mnemotécnica visual del toxicólogo. Los alcoholes tóxicos (Metanol y Etilenglicol) te dan la misma acidosis brutal con brecha osmolar alta. ¿Cómo te los diferencian en los exámenes? Por el órgano diana y el examen de gabinete:\n\n1. **Metanol**: El paciente te dice \"Doctor, veo como si estuviera en una tormenta de nieve\" (Daño del nervio óptico por ácido fórmico) y hace necrosis de los ganglios basales (Putamen) en la TAC de cráneo.\n2. **Etilenglicol**: El paciente hace falla renal aguda anúrica y orina cristales de oxalato de calcio (\"sobres de carta\").\nEl Isopropanol (Opción D) da cetosis y brecha osmolar alta, pero NO DA ACIDOSIS (el pH es normal) y no requiere antídotos complejos, solo soporte. Fomepizol es la respuesta ganadora aquí, y alista la máquina de diálisis.",
    "keyPoints": [
      "Cuando veas: Paciente alcohólico o con intento de suicidio en coma y acidosis metabólica extrema + Laboratorio: Anion Gap Alto + Brecha Osmolar Alta (Intoxicación por alcoholes tóxicos) + Sedimento urinario: Cristales en \"sobre de carta\" (Oxalato de calcio) + Falla renal aguda.",
      "Debes pensar en: Etilenglicol. El metanol daña el ojo (ceguera), el etilenglicol daña el riñón (cristales). Antídoto para ambos: Fomepizol.",
      "Tema: Toxicología / Etilenglicol."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-63",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - CARDIOLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un joven de 19 años, jugador universitario de baloncesto, acude a urgencias tras haber presentado un episodio de síncope súbito mientras jugaba un partido, con recuperación completa espontánea en 2 minutos. Niega síntomas previos, uso de drogas o antecedentes convulsivos. Su padre falleció repentinamente a los 38 años por \"un infarto\". Al examen físico en reposo, PA 115/70 mmHg, FC 68 lpm. A la auscultación cardíaca se detecta un soplo sistólico eyectivo de intensidad III/VI en el borde esternal izquierdo bajo y ápex. Al solicitar al paciente que pase a una **posición de cuclillas (squatting)** rápida, el soplo disminuye drásticamente de intensidad casi hasta desaparecer. Al pedirle que se ponga de pie rápidamente y realice la maniobra de **Valsalva**, el soplo aumenta notoriamente en intensidad y se vuelve rudo. Un ECG muestra signos de hipertrofia ventricular izquierda con ondas Q profundas, \"en daga\", en derivadas inferiores y laterales. Con alta sospecha de Miocardiopatía Hipertrófica Obstructiva (MCH), ¿cuál de los siguientes grupos de medicamentos está ESTRICTAMENTE CONTRAINDICADO por el riesgo de inducir colapso hemodinámico letal?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Betabloqueadores cardioselectivos (ej. Metoprolol o Bisoprolol).",
        "distractorProfile": "first_line_therapy_trap",
        "incorrectFeedback": "Los betabloqueadores son la piedra angular y PRIMERA LÍNEA de tratamiento para la MCH. Al generar inotropismo y cronotropismo negativo, aumentan el tiempo de diástole permitiendo un mayor llenado ventricular (precarga), lo que separa las paredes del corazón y alivia la obstrucción dinámica."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Calcioantagonistas no dihidropiridínicos (ej. Verapamilo o Diltiazem).",
        "distractorProfile": "secondary_safe_therapy",
        "incorrectFeedback": "El Verapamilo es la segunda línea de tratamiento de elección si los betabloqueadores fallan o están contraindicados (ej. en asma), ya que también actúan como inotrópicos negativos que mejoran la distensibilidad diastólica."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Diuréticos de asa (ej. Furosemida) y Nitratos (ej. Isosorbide)."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Antagonistas de los receptores de angiotensina II (ej. Losartán).",
        "distractorProfile": "general_cardiology_med",
        "incorrectFeedback": "Aunque no son la primera línea para la obstrucción, no generan el colapso hemodinámico agudo masivo y dependiente de volumen que causan los diuréticos y nitratos, siendo a veces útiles en el fenotipo no obstructivo."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa la miocardiopatía hipertrófica obstructiva.\n\nLa clave no son los betabloqueadores.\nLa clave es:\nSoplo que aumenta con Valsalva y disminuye en cuclillas = miocardiopatía hipertrófica obstructiva: evitar todo lo que baje la precarga o la poscarga (diuréticos, nitratos, vasodilatadores).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 19 años, deportista.\n- Síncope de esfuerzo.\n- Padre con muerte súbita.\n- Soplo sistólico.\n- Aumenta con Valsalva.\n- Disminuye en cuclillas.\n- Ondas Q en daga.\n\nEsto corresponde a:\nMiocardiopatía hipertrófica obstructiva.\n\nRecordemos la enfermedad:\n• Autosómica dominante.\n• Muerte súbita en jóvenes deportistas.\n• Menos volumen = más obstrucción.\n• Betabloqueadores y verapamilo: tratamiento.\n• Evitar diuréticos, nitratos, vasodilatadores.\n• Desfibrilador si hay riesgo.\n\nPor lo tanto:\nDiuréticos y nitratos contraindicados.\n\n¿Por qué la opción C es la respuesta correcta?\nBajan la precarga y aumentan la obstrucción.\n\n¿Por qué fallan las otras opciones?\n- Opción A: es el tratamiento de elección.\n- Opción B: es alternativa.\n- Opción D: no es la contraindicación clásica.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Betabloqueador en síncope = peligroso.\"\nPero el examen exige priorizar:\nLa precarga.\nEl dato decisivo es:\nAumenta con Valsalva.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Eco.\n3. Betabloqueador.\n4. Evitar vasodilatadores.\n5. Riesgo de muerte súbita.\n\nPerlas de examen\n✅ Valsalva aumenta.\n✅ Cuclillas disminuye.\n✅ Betabloqueador.\n✅ Sin nitratos.\n✅ Sin diuréticos.\n\nReferencias\n• AHA/ACC Guideline for Hypertrophic Cardiomyopathy (2024).\n• ESC Guidelines for Cardiomyopathies (2023).\n• Braunwald. Tratado de cardiología.",
    "correctOptionId": "C",
    "explanation": "El paciente cursa con una **Miocardiopatía Hipertrófica Obstructiva (MCH)**, la causa número uno de muerte súbita en atletas jóvenes. La fisiopatología radica en un septum interventricular tan grueso que, durante la sístole, la valva anterior de la válvula mitral es succionada hacia el septum (Movimiento Sistólico Anterior - SAM), obstruyendo el tracto de salida del ventrículo izquierdo (TSVI). **La dinámica del soplo es la perla clínica absoluta**: cualquier maniobra que *disminuya la precarga* (Valsalva, ponerse de pie) vacía el ventrículo izquierdo, acercando la válvula al septum y empeorando la obstrucción (el soplo AUMENTA). Cualquier maniobra que *aumente la precarga o postcarga* (Cuclillas, elevación pasiva de piernas) llena el ventrículo izquierdo de sangre, separando la válvula del septum y aliviando la obstrucción (el soplo DISMINUYE). Por tanto, **los fármacos que reducen la precarga (Diuréticos y Nitratos)** están ESTRÍCTAMENTE CONTRAINDICADOS en la MCH, ya que \"vacían\" el corazón y pueden inducir un cierre total del TSVI, provocando síncope o muerte súbita.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** La maniobra de Valsalva es el filtro definitivo en los exámenes de cardiología. Casi todos los soplos del corazón (estenosis aórtica, insuficiencia mitral) se escuchan MENOS cuando haces Valsalva porque le quitas sangre al corazón. Pero hay dos excepciones que hacen exactamente lo contrario y AUMENTAN su intensidad cuando el paciente hace Valsalva (porque el corazón se queda vacío de sangre): La Miocardiopatía Hipertrófica y el Prolapso de Válvula Mitral. Si a este joven le das Furosemida (Opción C), lo vas a deshidratar, el ventrículo se quedará vacío y las gruesas paredes colapsarán una contra la otra durante el latido, impidiendo que la sangre salga hacia la aorta.",
    "keyPoints": [
      "Cuando veas: Atleta joven con síncope de esfuerzo y antecedente familiar de muerte súbita + Soplo sistólico que AUMENTA con Valsalva o al ponerse de pie (lo opuesto a casi todos los demás soplos) + Soplo que DISMINUYE en cuclillas.",
      "Debes pensar en: Miocardiopatía Hipertrófica Obstructiva. El tratamiento de elección son los Betabloqueadores (para prolongar la diástole y llenar más el ventrículo). Prohibido usar diuréticos, nitratos o inotrópicos positivos (digoxina).",
      "Tema: Cardiología / Miocardiopatía Hipertrófica."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-64",
    "university": "UCC",
    "examArea": "PEDIATRÍA - GASTROENTEROLOGÍA / CIRUGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un recién nacido a término es valorado al tercer día de vida por presentar distensión abdominal progresiva, rechazo a la vía oral y vómitos biliosos repetidos. La enfermera de la sala de maternidad reporta que el neonato **no ha expulsado meconio desde su nacimiento**. Al realizar un tacto rectal cuidadoso, se palpa un canal anal estrecho (ampolla rectal vacía) e inmediatamente después de retirar el dedo explorador, se produce una salida explosiva de gas fétido y materia fecal líquida retenida. Una radiografía de abdomen revela marcada dilatación de asas intestinales sin neumoperitoneo. Se realiza un colon por enema con contraste que evidencia un recto estrecho, seguido de una zona de transición en forma de embudo y un colon sigmoides masivamente dilatado. ¿Cuál es el examen diagnóstico considerado el **Gold Standard** definitivo para confirmar esta patología antes de planificar la resección quirúrgica?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Manometría anorrectal seriada.",
        "distractorProfile": "screening_vs_gold_standard",
        "incorrectFeedback": "Es una prueba funcional excelente como tamizaje, pero su resultado debe confirmarse siempre con el hallazgo histopatológico de la biopsia antes de proceder con una cirugía resectiva de pull-through colónico."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Biopsia rectal por succión para análisis histopatológico e histoquímico."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Tránsito intestinal con bario seriado (SEGD).",
        "distractorProfile": "upper_gi_investigation_error",
        "incorrectFeedback": "El tránsito de vías digestivas altas se utiliza para descartar malrotación intestinal o vólvulo de intestino medio (que también dan vómito bilioso neonatal), pero no evalúa el recto ni el colon distal donde radica el defecto aganglionar."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Tomografía Computarizada (TC) de abdomen y pelvis con reconstrucción 3D.",
        "distractorProfile": "unnecessary_radiation_and_cost",
        "incorrectFeedback": "La TC carece de sensibilidad para delimitar zonas de aganglionosis funcional, somete al neonato a radiación masiva innecesaria y no sustituye la obligación legal e histológica de una biopsia de tejido."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la enfermedad de Hirschsprung.\n\nLa clave no es la manometría.\nLa clave es:\nNeonato sin meconio en 48 horas + distensión + salida explosiva tras tacto rectal + zona de transición en el enema = Hirschsprung: biopsia rectal por succión (ausencia de células ganglionares).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- No ha expulsado meconio.\n- Distensión.\n- Vómito bilioso.\n- Salida explosiva tras tacto rectal.\n- Zona de transición.\n\nEsto corresponde a:\nEnfermedad de Hirschsprung.\n\nRecordemos la enfermedad:\n• Falta de células ganglionares.\n• Recto y sigmoides.\n• Síndrome de Down.\n• Biopsia: ausencia de ganglios, acetilcolinesterasa aumentada.\n• Riesgo de enterocolitis.\n• Cirugía: descenso.\n\nPor lo tanto:\nBiopsia rectal.\n\n¿Por qué la opción B es la respuesta correcta?\nConfirma el diagnóstico.\n\n¿Por qué fallan las otras opciones?\n- Opción A: apoya, no confirma.\n- Opción C: no sirve.\n- Opción D: no sirve.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"El enema confirma.\"\nPero el examen exige priorizar:\nLa biopsia.\nEl dato decisivo es:\nGold standard.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Radiografía.\n3. Enema.\n4. Biopsia.\n5. Cirugía.\n\nPerlas de examen\n✅ Sin meconio.\n✅ Explosiva.\n✅ Biopsia.\n✅ Down.\n✅ Enterocolitis.\n\nReferencias\n• ANMS-ESNM Consensus on Hirschsprung Disease (2019).\n• Holcomb y Ashcraft. Cirugía pediátrica.\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "B",
    "explanation": "El paciente cursa con la **Enfermedad de Hirschsprung (Megacolon Aganglionar Congénito)**. Fisiopatológicamente, se produce por la detención en la migración céfalo-caudal de las células de la cresta neural durante la embriogénesis, dejando el segmento distal del colon (siempre afectando el recto y extendiéndose proximalmente) sin los plexos nerviosos intramurales de Meissner y Auerbach. Sin estos nervios, el intestino afectado queda permanentemente contraído y espástico (incapaz de relajarse), actuando como una barrera obstructiva. Todo el intestino proximal sano se dilata masivamente intentando vencer la resistencia (Megacolon). Aunque el colon por enema con la \"zona de transición\" es el estudio radiológico orientador clásico, el diagnóstico definitivo OBLIGATORIO antes de la cirugía se realiza con la **Biopsia Rectal por Succión**. La muestra debe ser tomada a 2-3 cm de la línea dentada y confirmar histológicamente dos hallazgos: **1) Ausencia total de células ganglionares** en la submucosa, y **2) Hipertrofia de troncos nerviosos extrínsecos** con tinción positiva excesiva para Acetilcolinesterasa (AChE).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., en cirugía pediátrica el diagnóstico por imagen te da la sospecha, pero la biopsia da la sentencia. Cortar el intestino de un niño basándote solo en una radiografía es una ruleta rusa médica. La Manometría Anorrectal (Opción A) es una prueba de tamizaje muy útil en niños mayores o escolares con constipación crónica; detecta la falta del reflejo inhibitorio rectoanal (RAIR), pero en recién nacidos su precisión es variable y no es el patrón de oro. Solo la biopsia rectal por succión, que extrae un pellizco de la submucosa sin requerir anestesia general, le da al patólogo la capacidad de sellar el dictamen: si no hay ganglios de Meissner, el niño tiene Hirschsprung.",
    "keyPoints": [
      "Cuando veas: Recién nacido que NO expulsa meconio en las primeras 48 horas + Distensión y Vómito bilioso + Tacto rectal con salida explosiva de gas/heces (\"Signo de la escupitada\") + Enema opaco con Zona de Transición (recto estrecho, colon proximal gigante).",
      "Debes pensar en: Enfermedad de Hirschsprung. El diagnóstico de oro innegociable es la Biopsia Rectal (Ausencia de ganglios parasimpáticos).",
      "Tema: Cirugía Pediátrica / Enfermedad de Hirschsprung."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-65",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - REUMATOLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un hombre de 26 años acude a consulta por presentar dolor lumbar insidioso de 6 meses de evolución. Refiere que el dolor es peor en la segunda mitad de la noche, lo despierta de madrugada y se acompaña de una rigidez matutina en la espalda que dura más de 45 minutos. Curiosamente, nota que el dolor mejora significativamente a lo largo del día cuando realiza actividad física o camina, pero empeora con el reposo. Adicionalmente, reporta que hace un año tuvo un episodio de enrojecimiento doloroso en el ojo derecho diagnosticado como \"uveítis anterior aguda\". Al examen físico: limitación dolorosa para la flexión lumbar (Test de Schöber modificado con expansión de solo 2 cm). Una radiografía de pelvis en proyección AP revela esclerosis subcondral bilateral con erosiones en los márgenes de las articulaciones sacroilíacas (Sacroileítis grado 2-3). ¿Cuál es la terapia farmacológica continua de PRIMERA LÍNEA para inducir la remisión de los síntomas espinales y mejorar la movilidad en este paciente?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Glucocorticoides sistémicos orales (Prednisona) a dosis de mantenimiento.",
        "distractorProfile": "generic_rheumatology_treatment_error",
        "incorrectFeedback": "Los esteroides orales carecen de eficacia probada para el manejo de los síntomas de la enfermedad axial en las espondiloartritis y aumentan drásticamente el riesgo de osteoporosis en un hueso ya predispuesto a fracturas frágiles por la anquilosis espinal."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Fármacos modificadores de la enfermedad sintéticos tradicionales como Metotrexato o Sulfasalazina.",
        "distractorProfile": "misapplied_dmard_therapy",
        "incorrectFeedback": "El Metotrexato y la Sulfasalazina son ineficaces para el componente inflamatorio AXIAL (columna y sacroilíacas). Su única indicación en EA es cuando el paciente presenta artritis periférica activa (articulaciones de miembros) que no responde a AINEs."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Antiinflamatorios No Esteroideos (AINEs) a dosis máximas antiinflamatorias de forma continua."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Terapia biológica directa con Infliximab o Adalimumab sin paso previo por otros fármacos.",
        "distractorProfile": "premature_biologic_escalation",
        "incorrectFeedback": "Aunque los anti-TNF son dramáticamente efectivos, las guías internacionales exigen documentar primero el fracaso terapéutico (o intolerancia) a un ciclo adecuado y continuo de al menos dos AINEs diferentes a dosis plenas antes de escalar por motivos de seguridad y costo-efectividad."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de reumatología porque evalúa el tratamiento inicial de la espondilitis anquilosante.\n\nLa clave no es empezar con corticoides, metotrexato o biológicos.\nLa clave es:\nDolor lumbar inflamatorio en un hombre joven con sacroileítis = espondilitis anquilosante: la primera línea son los AINE en dosis plenas, más ejercicio.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Hombre de 26 años con dolor lumbar de 6 meses.\n- Dolor que empeora en reposo y de madrugada, con rigidez matutina mayor de 45 minutos.\n- Mejora con el ejercicio.\n- Antecedente de uveítis anterior.\n- Limitación de la flexión lumbar (Schober).\n- Sacroileítis bilateral en la radiografía.\n\nEsto corresponde a:\nEspondilitis anquilosante (espondiloartritis axial).\n\nRecordemos el dolor lumbar inflamatorio:\n• Inicio antes de los 40 años, de forma insidiosa.\n• Mejora con el ejercicio y no con el reposo.\n• Despierta al paciente en la segunda mitad de la noche.\n• Rigidez matutina prolongada.\n• Se asocia a HLA-B27, uveítis anterior, enfermedad inflamatoria intestinal y psoriasis.\n\nPor lo tanto:\nSe inician AINE en dosis plenas de forma continua, con ejercicio y fisioterapia. Si no hay respuesta tras dos AINE en dosis plenas, se pasa a biológicos (anti-TNF o anti-IL-17) o inhibidores de JAK. Los corticoides sistémicos y el metotrexato no sirven para la enfermedad axial.\n\n¿Por qué la opción C es la respuesta correcta?\nLos AINE son la primera línea en la espondilitis anquilosante: controlan el dolor y la rigidez, y mejoran la movilidad.\n\n¿Por qué fallan las otras opciones?\n- Opción A (prednisona): los corticoides sistémicos no son eficaces en la enfermedad axial y aumentan la osteoporosis.\n- Opción B (metotrexato o sulfasalazina): no funcionan en la enfermedad axial; se usan si hay artritis periférica.\n- Opción D (biológico de entrada): es muy eficaz, pero se reserva para quien no responde a dos AINE en dosis plenas.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Enfermedad autoinmune = corticoides o inmunosupresores.\"\nPero el examen exige priorizar:\nLa primera línea específica de la espondiloartritis axial.\nEl dato decisivo es:\nDolor lumbar inflamatorio con sacroileítis, sin tratamiento previo.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer el dolor lumbar inflamatorio.\n2. Confirmar con imagen de las sacroilíacas (radiografía o resonancia) y HLA-B27.\n3. AINE en dosis plenas y ejercicio.\n4. Si fallan dos AINE: biológico (anti-TNF o anti-IL-17).\n5. Vigilar la uveítis y las manifestaciones extraarticulares.\n\nPerlas de examen\n✅ Dolor lumbar inflamatorio: mejora con el ejercicio, empeora con el reposo.\n✅ HLA-B27 positivo en la mayoría.\n✅ La uveítis anterior es la manifestación extraarticular más frecuente.\n✅ Primera línea: AINE.\n✅ Radiografía avanzada: columna en \"caña de bambú\".\n\nReferencias\n• ASAS-EULAR recommendations for the management of axial spondyloarthritis (2022).\n• ACR/SAA/SPARTAN: Recommendations for the treatment of ankylosing spondylitis (2019).\n• Kelley y Firestein. Tratado de reumatología.",
    "correctOptionId": "C",
    "explanation": "El paciente presenta el fenotipo clásico inconfundible de la **Espondilitis Anquilosante** (EA), la más representativa de las Espondiloartropatías Seronegativas. Afecta típicamente a hombres jóvenes (<40 años), y su sello es el **Dolor Lumbar Inflamatorio** (empeora con el reposo, lo despierta en la noche, rigidez matutina >30 min y mejora con el ejercicio). Se asocia frecuentemente a positividad del antígeno HLA-B27 y su manifestación extraarticular más común es la Uveítis Anterior Aguda (ojo rojo doloroso unilateral). Las guías reumatológicas (ASAS/EULAR) dictaminan que el tratamiento de **PRIMERA LÍNEA** para los pacientes con enfermedad puramente axial (espalda/sacroilíacas) no es el paracetamol ni los esteroides, sino los **AINEs (Indometacina, Naproxeno, Diclofenaco) usados a dosis máximas de manera continua y diaria** (no solo \"a demanda\"). En una gran proporción de pacientes, los AINEs logran un control sintomático completo y detienen el dolor estructural. Solo si el paciente falla a dos AINEs diferentes usados a dosis plenas por un mes, se debe escalar a la terapia biológica anti-TNF (Segunda línea).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un error conceptual enorme es tratar todas las enfermedades reumatológicas como si fueran Artritis Reumatoide. En la Artritis Reumatoide, los esteroides orales y el Metotrexato son los reyes. Pero en la Espondilitis Anquilosante, si el dolor es puramente en la columna (axial), darle Metotrexato o Sulfasalazina (Opción B) es tirar pólvora en salvas: no penetran, no funcionan y no detienen la anquilosis espinal (solo sirven si el paciente tuviera artritis periférica en una rodilla o codo). Asimismo, los corticoides orales sistémicos (Opción A) no tienen ningún nivel de evidencia para apagar la inflamación sacroilíaca, y las guías los desaconsejan fuertemente. Los AINEs continuos son el cimiento de la terapia; si el paciente sigue rígido tras probar Naproxeno e Indometacina, saltas directamente a los biológicos Anti-TNF.",
    "keyPoints": [
      "Cuando veas: Hombre joven (20-30 años) con dolor lumbar que MEJORA con ejercicio y EMPEORA en reposo + Uveítis anterior aguda y/o antígeno HLA-B27 positivo + Radiografía con Sacroileítis o \"Columna en caña de bambú\" (sindesmofitos marginales, fase tardía).",
      "Debes pensar en: Espondilitis Anquilosante. Tratamiento de 1ra línea: AINEs continuos a dosis máximas + Ejercicio/Fisioterapia. Los corticoides sistémicos y el Metotrexato NO SIRVEN para la enfermedad axial.",
      "Tema: Espondiloartropatías / Espondilitis Anquilosante."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-66",
    "university": "UCC",
    "examArea": "PEDIATRÍA - NEONATOLOGÍA / NEUMOLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un recién nacido prematuro, nacido por cesárea a las 28 semanas de gestación (sin maduración pulmonar prenatal con corticoides debido a preeclampsia severa hiperaguda), desarrolla a los 15 minutos de vida franca dificultad respiratoria con quejido espiratorio intenso, cianosis, retracciones subcostales marcadas y aleteo nasal. Se inicia presión positiva continua en la vía aérea (CPAP) con FiO2 del 40%, pero el neonato persiste saturando 82%. Una radiografía de tórax portátil evidencia de forma bilateral un patrón reticulogranular difuso (imagen en \"vidrio esmerilado\"), con disminución acentuada de los volúmenes pulmonares y múltiples **broncogramas aéreos** que se extienden hasta la periferia. Ante el diagnóstico de Síndrome de Dificultad Respiratoria tipo 1 (Enfermedad de Membrana Hialina) severo y refractario al CPAP, ¿cuál es el tratamiento farmacológico local OBLIGATORIO que debe administrarse como medida de rescate vital?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Administración de Dexametasona intravenosa a altas dosis para madurar los neumocitos tipo II.",
        "distractorProfile": "wrong_timing_for_steroid_use",
        "incorrectFeedback": "Los corticosteroides para inducir maduración pulmonar son eficaces SOLO cuando se administran de forma ANTENATAL a la madre (>24 horas antes del parto). Postnatalmente, los esteroides tempranos sistémicos en prematuros no alivian la fase aguda del SDR e incrementan significativamente el riesgo de daño neurológico y perforación intestinal."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Infusión de Óxido Nítrico inhalado (iNO) continuo.",
        "distractorProfile": "hppn_treatment_misapplied",
        "incorrectFeedback": "El iNO es el vasodilatador pulmonar de elección para la Hipertensión Pulmonar Persistente del Neonato (común en asfixia o SAM a término), no para un pulmón microatelectasiado por deficiencia pura de tensión superficial alveolar."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Instilación intratraqueal de Surfactante Pulmonar exógeno (ej. Poractant alfa o Beractant)."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Profilaxis inmediata con Ampicilina y Cefotaxima por sospecha de neumonía por *Listeria monocytogenes* que imita el cuadro.",
        "distractorProfile": "sepsis_overlap_trap",
        "incorrectFeedback": "Aunque a los prematuros críticos se les extraen hemocultivos y pueden recibir cobertura empírica si hay sospecha infecciosa, la neumonía no excluye el manejo fisiopatológico directo. El rescate ventilatorio y oxigenatorio que invierte la mortalidad de un SDR puro refractario es la restitución del surfactante ausente."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la enfermedad de membrana hialina.\n\nLa clave no es la dexametasona.\nLa clave es:\nPrematuro con dificultad respiratoria, vidrio esmerilado y broncogramas que no mejora con CPAP (FiO2 mayor de 30 %) = surfactante intratraqueal.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 28 semanas.\n- Sin corticoides prenatales.\n- Quejido, retracciones.\n- CPAP con FiO2 de 40 %.\n- Saturación de 82 %.\n- Vidrio esmerilado.\n- Broncogramas.\n\nEsto corresponde a:\nEnfermedad de membrana hialina.\n\nRecordemos el manejo:\n• Déficit de surfactante.\n• CPAP temprano.\n• Surfactante si FiO2 mayor de 30 %.\n• Técnica INSURE o LISA.\n• Corticoides prenatales.\n\nPor lo tanto:\nSurfactante.\n\n¿Por qué la opción C es la respuesta correcta?\nRepone lo que falta.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no es útil en el neonato.\n- Opción B: es para hipertensión pulmonar.\n- Opción D: no es el tratamiento.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Más oxígeno.\"\nPero el examen exige priorizar:\nEl surfactante.\nEl dato decisivo es:\nFiO2 mayor de 30 %.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. CPAP.\n2. FiO2.\n3. Surfactante.\n4. Ventilación.\n5. Prevención.\n\nPerlas de examen\n✅ Prematuro.\n✅ Vidrio esmerilado.\n✅ Broncogramas.\n✅ Surfactante.\n✅ FiO2 mayor de 30 %.\n\nReferencias\n• European Consensus Guidelines on RDS (2022).\n• AAP Clinical Report: Respiratory Support in Preterm Infants (2014).\n• Cloherty. Manual de neonatología.",
    "correctOptionId": "C",
    "explanation": "El paciente cursa con el **Síndrome de Dificultad Respiratoria (SDR) o Enfermedad de Membrana Hialina**, la patología respiratoria más común y grave de los grandes prematuros (< 32 semanas). Su fisiopatología es una deficiencia primaria de **Surfactante Pulmonar** (producido por los neumocitos tipo II). Sin esta sustancia lipoproteica, la tensión superficial dentro del alvéolo colapsa las vías aéreas distales durante la espiración, causando atelectasia difusa masiva (pulmones blancos de volumen bajo, \"vidrio esmerilado\") y forzando al bebé a quejarse para mantener algo de PEEP fisiológica. El tratamiento actual dictaminado por las guías europeas (Consenso Europeo de SDR) es intentar estabilizar con CPAP nasal precoz; si el CPAP fracasa (requisitos de FiO2 > 30% en los más inmaduros para saturar >90%), el tratamiento de RESCATE de oro es la **administración de Surfactante exógeno (natural, derivado de cerdo o bovino) directamente en la tráquea**. Esto se hace comúnmente mediante las técnicas INSURE (Intubate-SURfactant-Extubate) o LISA/MIST (Administración de surfactante mínimamente invasiva mediante catéter delgado mientras el bebé respira en CPAP), expandiendo los alvéolos casi de inmediato.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., no puedes salir a tu internado o residencia sin diferenciar los tres pulmones del neonato. 1) Término nacido por cesárea + pulmón grande con líquido = TTN (Oxígeno y paciencia). 2) Post-término que sufrió asfixia + pulmón asimétrico con parches blancos algodonosos = Aspiración de Meconio (Óxido Nítrico si hace HPPN). 3) Prematuro puro + pulmón blanco, \"vidrio molido\", chiquito con broncograma = Enfermedad de Membrana Hialina. Aquí el tratamiento es físico-químico: le falta el \"jabón\" que mantiene abierto el alvéolo. Los esteroides prenatales (a la madre) salvan vidas creando surfactante endógeno, pero dárselos al bebé directamente en vena cuando ya nació (Opción A) no acelera la producción inmediata y expone al niño a un neurodesarrollo catastrófico (se relacionan con parálisis cerebral si se dan tempranamente para prevenir displasia). El tubo va a la tráquea, el surfactante va al tubo.",
    "keyPoints": [
      "Cuando veas: Neonato Pretérmino (<32-34 semanas), especialmente si no hubo esteroides prenatales a la madre + Dificultad respiratoria precoz extrema (Quejido constante) + Radiografía: Pulmones chiquitos, \"vidrio esmerilado\" y broncograma aéreo (vías negras sobre pulmón blanco).",
      "Debes pensar en: Enfermedad de Membrana Hialina. Tratamiento: CPAP inicial -> Falla -> Surfactante Intratraqueal de Rescate Temprano.",
      "Tema: Urgencias Neonatales / SDR."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-67",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - HEMATOLOGÍA / NEUROLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Mujer de 72 años, de hábitos veganos estrictos durante los últimos 15 años sin supervisión nutricional. Consulta por un cuadro de varios meses de evolución consistente en astenia, glositis (lengua lisa, despapilada y dolorosa) y marcha inestable. En las últimas semanas nota \"hormigueo\" constante en ambas piernas y dificultad para abotonarse la camisa. Al examen físico se documenta marcha atáxica con signo de Romberg positivo (cae al cerrar los ojos). Presenta profunda abolición de la sensibilidad vibratoria (palestesia) y propioceptiva en los pies, asociada paradójicamente a hiperreflexia rotuliana (+++) y signo de Babinski bilateral presente. Los exámenes revelan Hemoglobina de 8.5 g/dL, Volumen Corpuscular Medio (VCM) de 118 fL y neutrófilos hipersegmentados. Se encuentra en curso la medición sérica de vitaminas. ¿Qué patrón bioquímico exacto confirmará la deficiencia nutricional patogénica causante de este cuadro de neurodegeneración combinada?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Ácido Metilmalónico elevado con niveles de Homocisteína normales.",
        "distractorProfile": "partial_pathway_understanding",
        "incorrectFeedback": "La vitamina B12 interviene en ambas vías metabólicas. Es fisiológicamente implausible tener un déficit celular severo de cobalamina (suficiente para subir el ácido metilmalónico y causar daño medular) que no afecte paralelamente la conversión de homocisteína, por lo que ambos metabolitos ascienden sincrónicamente."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Ácido Metilmalónico normal con niveles de Homocisteína sérica elevados.",
        "distractorProfile": "folic_acid_deficiency_pattern",
        "incorrectFeedback": "Este es el perfil bioquímico patognomónico del déficit de Ácido Fólico (vitamina B9). El folato interviene solo en el ciclo de la homocisteína, no en el del ácido metilmalónico. Además, la carencia de folato NO produce la mielopatía degenerativa de cordones posteriores."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Ácido Metilmalónico elevado y niveles de Homocisteína sérica francamente elevados."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Ácido Fólico intraeritrocitario disminuido asociado a Ferropenia compensatoria severa.",
        "distractorProfile": "wrong_nutritional_deficiency",
        "incorrectFeedback": "Apunta a una anemia mixta fólico/ferropénica. La ferropenia \"tiraría\" del VCM hacia abajo (microcitosis), chocando con la macrocitosis franca (118 fL) observada, y no justificaría la destrucción desmielinizante de los tractos espinales ascendentes y descendentes."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa el déficit de vitamina B12.\n\nLa clave no es el ácido fólico.\nLa clave es:\nAnemia megaloblástica + degeneración combinada subaguda (cordones posteriores y laterales) en vegana = déficit de B12: ácido metilmalónico y homocisteína elevados.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Vegana estricta.\n- Glositis.\n- Ataxia, Romberg positivo.\n- Pérdida de vibración y posición.\n- Hiperreflexia, Babinski.\n- VCM de 118.\n- Neutrófilos hipersegmentados.\n\nEsto corresponde a:\nDéficit de vitamina B12.\n\nRecordemos la enfermedad:\n• B12: ácido metilmalónico y homocisteína altos.\n• Folato: solo homocisteína alta.\n• Degeneración combinada subaguda.\n• Veganos, anemia perniciosa, metformina.\n• B12 IM.\n\nPor lo tanto:\nAmbos elevados.\n\n¿Por qué la opción C es la respuesta correcta?\nEs el perfil de la B12.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no es el patrón.\n- Opción B: es el folato.\n- Opción D: no explica.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Megaloblástica = folato.\"\nPero el examen exige priorizar:\nLa clínica neurológica.\nEl dato decisivo es:\nÁcido metilmalónico.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. B12.\n3. Ácido metilmalónico.\n4. Homocisteína.\n5. Reponer.\n\nPerlas de examen\n✅ Vegano.\n✅ Cordones posteriores.\n✅ Ácido metilmalónico.\n✅ Homocisteína.\n✅ B12 IM.\n\nReferencias\n• BSH Guidelines on Cobalamin and Folate Disorders (2014).\n• Stabler SP. Vitamin B12 Deficiency. N Engl J Med (2013).\n• Harrison. Principios de medicina interna.",
    "correctOptionId": "C",
    "explanation": "La paciente cursa con una **Deficiencia severa de Vitamina B12 (Cobalamina)**, inducida por dieta vegana estricta prolongada. Clínicamente, el déficit produce una anemia megaloblástica idéntica a la deficiencia de folatos (VCM > 115, neutrófilos hipersegmentados). SIN EMBARGO, el déficit de B12 genera un cuadro neurodegenerativo devastador y único: la **Degeneración Combinada Subaguda de la Médula Espinal**. Se llama \"combinada\" porque daña al mismo tiempo las vías de mielina posteriores (pérdida de vibración/propiocepción = ataxia sensitiva, Romberg +) y los tractos piramidales laterales (neurona motora superior = hiperreflexia, Babinski +). Para confirmar la deficiencia (especialmente cuando los niveles de vitamina en suero son \"grises\" o borderline), los metabolitos funcionales son la clave: la Vitamina B12 es un cofactor indispensable para dos enzimas. 1) Para convertir la homocisteína en metionina (al fallar, la **Homocisteína sube**) y 2) Para convertir el ácido metilmalónico en succinil-CoA (al fallar, el **Ácido Metilmalónico sube**). Este es el sello diagnóstico de oro.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un pilar del diagnóstico diferencial en medicina interna. Si a esta pobre mujer en lugar de medirle los metabolitos, tú assumes \"Anemia por dieta pobre = Démosle Ácido Fólico\", cometerás una de las peores iatrogenias hematológicas. Si le das dosis masivas de ácido fólico a un paciente con deficiencia oculta de B12, el fólico \"engaña\" a la médula y corregirá la anemia macrocítica, pero ACELERARÁ el daño de los nervios de la médula espinal. La paciente dejará de estar anémica, pero quedará parapléjica en silla de ruedas un mes después. Para diferenciar B12 de Folato en el laboratorio, mira el **Ácido Metilmalónico**: El Ácido Metilmalónico SÓLO sube si falta B12 (porque la enzima metilmalonil-CoA mutasa no usa folato). Ambos déficits elevan la Homocisteína.",
    "keyPoints": [
      "Cuando veas: Paciente anciano, vegano, o con cirugía bariátrica/gastritis atrófica + Anemia macrocítica severa (VCM > 115) + Alteraciones neurológicas características: Pérdida de propiocepción/vibración combinada con hiperreflexia/Babinski.",
      "Debes pensar en: Déficit de Vitamina B12 (Cobalamina) causando Degeneración Combinada Subaguda de la Médula. El perfil laboratorial definitivo que lo separa del déficit de ácido fólico es: Elevación simultánea de Ácido Metilmalónico + Homocisteína.",
      "Tema: Anemias Megaloblásticas / Neurología Sistémica."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-68",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - GASTROENTEROLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 42 años, con diagnóstico de Colitis Ulcerativa extensa de 8 años de evolución, acude a consulta refiriendo astenia, pérdida de peso leve y aparición de prurito intenso, sin dolor abdominal agudo. Al examen físico: ictericia leve en escleras, excoriaciones diseminadas y hepatomegalia a 3 cm bajo el reborde costal. Paraclínicos: AST 65 U/L, ALT 58 U/L, Bilirrubina Total 3.2 mg/dL (Bilirrubina Directa 2.5 mg/dL), **Fosfatasa Alcalina 1.150 U/L (marcadamente elevada)**. Los anticuerpos antimitocondriales (AMA) y anti-músculo liso (ASMA) son negativos; el **p-ANCA resulta fuertemente positivo**. Una Colangiopancreatografía por Resonancia Magnética (Colangio-RMN) evidencia múltiples estenosis cortas y dilataciones saculares intercaladas tanto en los conductos biliares intrahepáticos como en el colédoco extrahepático, dándole un aspecto arrosariado o en **\"collar de cuentas\" (beaded appearance)**. Dado el diagnóstico establecido, ¿cuál es la complicación a largo plazo MÁS letal por la que este paciente debe ser sometido a tamizaje anual estricto?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Desarrollo de un Carcinoma Hepatocelular primario de forma fulminante independiente de la cirrosis.",
        "distractorProfile": "wrong_hepatic_malignancy_target",
        "incorrectFeedback": "El carcinoma hepatocelular (CHC) nace de los hepatocitos y su desarrollo en la CEP ocurre principalmente en la fase de cirrosis terminal de larga data, no siendo la neoplasia primaria fulminante específica derivada del epitelio inflamado de los conductos que caracteriza el alto riesgo de esta enfermedad."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Transformación maligna del epitelio biliar hacia un Colangiocarcinoma (CCA)."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Falla hepática aguda sobre crónica por reactivación autoinmune tipo overlap (superposición).",
        "distractorProfile": "overlap_syndrome_overestimation",
        "incorrectFeedback": "Aunque los síndromes de superposición (CEP + Hepatitis Autoinmune) existen, la falla hepática aguda no es la principal causa de mortalidad sometida a tamizaje protocolario riguroso; la progresión de la CEP clásica suele ser muy indolente e insidiosa a lo largo de 10 a 15 años."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Ruptura de un seudoaneurisma de la arteria hepática secundaria a vasculitis ANCA destructiva de vasos medianos.",
        "distractorProfile": "p_anca_mechanism_misinterpretation",
        "incorrectFeedback": "La presencia del p-ANCA en la CEP y en la Colitis Ulcerativa es un epifenómeno genético cruzado (usualmente dirigido contra la catepsina G o la lactoferrina, p-ANCA atípico), y no significa que el paciente tenga una verdadera vasculitis de vasos medianos (como la Panarteritis Nodosa) que induzca aneurismas isquémicos arteriales mortales."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de gastroenterología porque evalúa la colangitis esclerosante primaria y su complicación más temida.\n\nLa clave no es el carcinoma hepatocelular.\nLa clave es:\nColitis ulcerativa + colestasis + colangiografía \"en collar de cuentas\" = colangitis esclerosante primaria, con alto riesgo de colangiocarcinoma.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Colitis ulcerativa extensa de 8 años.\n- Astenia, pérdida de peso, prurito e ictericia.\n- Fosfatasa alcalina muy elevada (patrón colestásico).\n- Antimitocondriales y antimúsculo liso negativos; p-ANCA positivo.\n- Colangiorresonancia con estenosis y dilataciones de las vías biliares dentro y fuera del hígado.\n\nEsto corresponde a:\nColangitis esclerosante primaria.\n\nRecordemos la enfermedad:\n• Es una inflamación y fibrosis de los conductos biliares que forma estenosis y dilataciones (\"collar de cuentas\").\n• Se asocia en la mayoría de los casos a la colitis ulcerativa.\n• Progresa a cirrosis biliar.\n• Riesgos de cáncer: colangiocarcinoma (el más temido), cáncer de vesícula y cáncer colorrectal (por la colitis asociada).\n\nPor lo tanto:\nSe hace tamizaje del colangiocarcinoma con imagen (resonancia o ecografía) y CA 19-9 cada 6-12 meses, colonoscopia anual por el riesgo de cáncer colorrectal, y se maneja el prurito. No hay tratamiento médico que cambie la evolución; el trasplante hepático es el tratamiento definitivo en la enfermedad avanzada.\n\n¿Por qué la opción B es la respuesta correcta?\nEl colangiocarcinoma es la complicación maligna más letal de la colangitis esclerosante primaria, con un riesgo muy superior al de la población general.\n\n¿Por qué fallan las otras opciones?\n- Opción A (carcinoma hepatocelular): puede aparecer en la cirrosis avanzada, pero no es la neoplasia característica de esta enfermedad.\n- Opción C (falla hepática por superposición autoinmune): existe, pero no es la principal razón del tamizaje anual.\n- Opción D (seudoaneurisma por vasculitis): el p-ANCA en esta enfermedad no indica una vasculitis.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Enfermedad hepática crónica = carcinoma hepatocelular.\"\nPero el examen exige priorizar:\nLa neoplasia que nace del epitelio de los conductos biliares.\nEl dato decisivo es:\nColangiografía en \"collar de cuentas\" en un paciente con colitis ulcerativa.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar colangitis esclerosante en el paciente con colitis ulcerativa y colestasis.\n2. Confirmar con colangiorresonancia.\n3. Tamizaje del colangiocarcinoma con imagen y CA 19-9.\n4. Colonoscopia anual.\n5. Trasplante hepático en la enfermedad avanzada.\n\nPerlas de examen\n✅ Colangitis esclerosante primaria: colitis ulcerativa + colestasis.\n✅ Imagen: \"collar de cuentas\".\n✅ Riesgo principal: colangiocarcinoma.\n✅ Colonoscopia anual por el riesgo de cáncer colorrectal.\n✅ Colangitis biliar primaria: mujeres, antimitocondriales positivos.\n\nReferencias\n• AASLD Practice Guidance: Primary Sclerosing Cholangitis (2022).\n• EASL Clinical Practice Guidelines on sclerosing cholangitis (2022).\n• Sleisenger y Fordtran. Enfermedades gastrointestinales y hepáticas.",
    "correctOptionId": "B",
    "explanation": "El paciente presenta la descripción magistral de la **Colangitis Esclerosante Primaria (CEP)**. Esta hepatopatía crónica fibroinflamatoria ataca y necrosa los conductos biliares *intra y extrahepáticos*. Se asocia de manera poderosísima e ineludible con la **Enfermedad Inflamatoria Intestinal (EII)**, particularmente la Colitis Ulcerativa (el 70-80% de los pacientes con CEP tienen CU). Su sello inmunológico peculiar es la presencia frecuente de p-ANCA atípico positivo (a pesar de no ser una vasculitis granulomatosa clásica). La prueba diagnóstica de oro no invasiva es la Colangio-RMN, que revela el patrón patognomónico en \"collar de cuentas\" o \"arrosariado\" por fibrosis focal. A diferencia de la Colangitis Biliar Primaria (CBP, que ataca solo conductos pequeños intrahepáticos y se trata con ácido ursodesoxicólico), la CEP no tiene un tratamiento médico frenador demostrado. El riesgo supremo y la principal causa de mortalidad en la CEP es la enorme probabilidad (hasta 10-20% de incidencia vitalicia) de desarrollar un **Colangiocarcinoma (cáncer de las vías biliares)**, a menudo silente, obligando a tamizar al paciente anualmente con CA 19-9, resonancias magnéticas y, en ocasiones, cepillados endoscópicos.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., aquí te exigen que domines el tridente de las hepatopatías inmunológicas y sus castigos a largo plazo.\n\n1. La Hepatitis Autoinmune mata por cirrosis fulminante precoz.\n2. La Colangitis Biliar Primaria (mujeres, AMA +, ductos microscópicos) mata por cirrosis biliar tardía.\n3. La Colangitis Esclerosante Primaria (hombres, CU, p-ANCA +, grandes ductos extrahepáticos en rosario) es un monstruo que engendra dos tumores: el colon de la colitis ulcerativa desarrolla displasia y cáncer temprano, pero la amenaza oculta es el **Colangiocarcinoma** que crece dentro de la estenosis inflamada del colédoco. Un error de control de este paciente resultará en que acuda amarillo y obstruido en 5 años por un tumor de Klatskin inoperable.",
    "keyPoints": [
      "Cuando veas: Hombre joven/adulto medio con **Colitis Ulcerativa** que debuta con **Fosfatasa Alcalina en mil (Patrón Colestásico)** + Anticuerpos: p-ANCA atípicos positivos (AMA negativos) + RMN: Vías biliares intra y extrahepáticas estenosadas en forma de \"cuentas de rosario\".",
      "Debes pensar en: Colangitis Esclerosante Primaria (CEP). Su principal amenaza letal a vigilar de por vida es la aparición de **Colangiocarcinoma**. También tienen un riesgo masivo de cáncer de colon, requiriendo colonoscopias anuales.",
      "Tema: Hepatopatías Autoinmunes / Colangitis Esclerosante Primaria."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-69",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - NEFROLOGÍA / ONCOLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un hombre de 62 años, con historial de tabaquismo pesado y tos crónica, es ingresado por presentar letargia progresiva, confusión mental, anorexia y calambres musculares en la última semana. Una radiografía de tórax evidencia una gran masa cavitada central en el hemitórax izquierdo, sugestiva de un Carcinoma Microcítico de Pulmón (células en avena / oat cell). Al examen físico, el paciente luce rigurosamente **euvolémico** (sin edema periférico, ascitis ni distensión yugular, con hidratación mucosa normal) y normotenso. Los laboratorios iniciales reportan: **Sodio sérico 116 mEq/L (hiponatremia profunda)**, Potasio 4.0 mEq/L, Creatinina 0.8 mg/dL. Glucemia normal y Ácido úrico en 2.0 mg/dL (disminuido). Osmolaridad sérica en 245 mOsm/kg. La muestra aislada de orina reporta un Sodio urinario de **65 mEq/L** y una Osmolaridad urinaria de **450 mOsm/kg**. Ante el cuadro neurológico secundario, el médico tratante descarta el uso de solución salina hipertónica ya que el paciente no está en coma ni convulsionando. ¿Cuál es el manejo inicial de PRIMERA LÍNEA para el tratamiento lento y sostenido de esta complicación paraneoplásica?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Administración de bolos de Solución Salina Normal (NaCl al 0.9%) a 20 cc/kg para corregir el déficit de sodio latente.",
        "distractorProfile": "counterproductive_fluid_mismanagement",
        "incorrectFeedback": "La infusión de solución salina isotónica en un paciente con SIADH activo exacerba paradójicamente la hiponatremia. El riñón excreta el soluto aportado (sodio) rápidamente pero la ADH retiene pasivamente el agua libre del cristaloide en el espacio intravascular, diluyendo aún más el suero de forma peligrosa."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Instituir restricción hídrica estricta (800 a 1.000 cc de agua libre al día) como pilar terapéutico basal."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Prescribir Fludrocortisona oral a dosis altas para incrementar la reabsorción de sodio en el túbulo distal renal.",
        "distractorProfile": "wrong_endocrine_hypokalemia_trap",
        "incorrectFeedback": "La fludrocortisona (mineralocorticoide) corrige la pérdida renal de sal primaria propia de la Insuficiencia Suprarrenal o Cerebro Perdedor de Sal. En el SIADH paraneoplásico no hay deficiencia de aldosterona; forzar la reabsorción distal solo causaría hipertensión e hipokalemia sin corregir la retención de agua libre antidiurética."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Administrar Desmopresina (DDAVP) endovenosa cada 12 horas hasta que los niveles de sodio sérico superen 125 mEq/L.",
        "distractorProfile": "paradoxical_fatal_aggravation",
        "incorrectFeedback": "La desmopresina ES la hormona antidiurética sintética (el análogo de la ADH). Su administración a un paciente que ya sufre de exceso tóxico de ADH exógena tumoral cerraría por completo la excreción renal de agua libre, induciendo un encharcamiento cerebral osmótico en minutos y muerte inmediata."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa el SIADH.\n\nLa clave no es la salina normal.\nLa clave es:\nHiponatremia hipotónica euvolémica con orina concentrada (mayor de 100 mOsm), sodio urinario alto y ácido úrico bajo en paciente con cáncer de pulmón de células pequeñas = SIADH: restricción hídrica.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Fumador.\n- Cáncer de células pequeñas.\n- Letargia.\n- Euvolemia.\n- Sodio de 116.\n- Osmolaridad sérica baja.\n- Orina concentrada.\n- Sodio urinario alto.\n- Ácido úrico bajo.\n\nEsto corresponde a:\nSIADH.\n\nRecordemos el manejo:\n• Restricción hídrica.\n• Graves: salina al 3 %.\n• Refractario: tabletas de sal, urea, tolvaptán.\n• Corrección máxima 8-10 mEq/L en 24 horas.\n• Tratar el tumor.\n\nPor lo tanto:\nRestricción hídrica.\n\n¿Por qué la opción B es la respuesta correcta?\nEs la primera línea.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la salina normal puede empeorar.\n- Opción C: no es el tratamiento.\n- Opción D: empeora.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sodio bajo = dar sodio.\"\nPero el examen exige priorizar:\nEl agua.\nEl dato decisivo es:\nEuvolemia.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Osmolaridad.\n2. Volemia.\n3. Orina.\n4. Restricción.\n5. Causa.\n\nPerlas de examen\n✅ Euvolemia.\n✅ Ácido úrico bajo.\n✅ Restricción.\n✅ Células pequeñas.\n✅ Tolvaptán.\n\nReferencias\n• European Clinical Practice Guideline on Hyponatraemia (2014).\n• Verbalis JG, et al. Hyponatremia Treatment Guidelines. Am J Med (2013).\n• Harrison. Principios de medicina interna.",
    "correctOptionId": "B",
    "explanation": "El paciente cursa con un **Síndrome de Secreción Inadecuada de Hormona Antidiurética (SIADH)**, el síndrome paraneoplásico endócrino más frecuentemente asociado al Cáncer de Pulmón de Células Pequeñas (Oat cell). El tumor secreta ADH ectópica, la cual fuerza a los riñones a reabsorber agua libre pura, diluyendo la sangre (Osmolaridad baja y Sodio sérico de 116). Como el cuerpo no está reteniendo sodio, sino solo agua, el paciente se vuelve \"euvolémico diluido\". El riñón orina de manera muy concentrada (Osmolaridad urinaria alta >100 y Sodio urinario alto >40) porque la ADH cerró las puertas de salida de agua. Si la hiponatremia crónica produce síntomas graves (coma/convulsiones), el tratamiento es con Salina al 3%. Pero en este caso, donde el paciente tiene síntomas moderados/leves (letargia, confusión) sin amenaza de vida inmediata, **el tratamiento fisiopatológico de primera línea OBLIGATORIO es la restricción hídrica estricta (<1.000 cc al día)**. Si la restricción falla en subir el sodio o el paciente no la tolera, se escalan a Vaptanes (Conivaptán/Tolvaptán - antagonistas del receptor V2) o Demeclociclina.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., aquí te prueban tus conceptos físicos de nefrología en urgencias. Si a este señor con Sodio de 116 por culpa de un SIADH tú le pones un goteo de Solución Salina al 0.9% (Opción A) pensando \"quiero subirle la sal\", cometerás una gran iatrogenia. El problema del SIADH no es que le falte sal, es que tiene AGUA retenida en exceso. Si le pasas un litro de Suero al 0.9%, el riñón eliminará toda la sal de esa bolsa por la orina (porque no le hace falta sal), ¡pero la ADH del tumor retendrá en el cuerpo toda el agua de la bolsa intravenosa! El resultado será que el paciente tendrá aún más agua libre retenida y el sodio en sangre caerá a 110 mEq/L al día siguiente, precipitando un edema cerebral letal. La regla suprema es: \"Al SIADH no se le da volumen isotónico, se le quita la jarra de agua\".",
    "keyPoints": [
      "Cuando veas: Paciente fumador con masa central pulmonar (células pequeñas) + Hiponatremia profunda (Sodio < 135) pero estado de volemia NORMAL (ni seco, ni edematizado) + Laboratorio pivote: Orina anormalmente concentrada (Osmolaridad urinaria alta) a pesar de tener la sangre súper diluida (Osmolaridad sérica baja).",
      "Debes pensar en: SIADH Paraneoplásico. Tratamiento de elección (no grave/sin crisis convulsiva): Restricción de agua pura. Dar Salina Normal empeora el cuadro.",
      "Tema: Trastornos del Sodio / Oncología."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-70",
    "university": "UCC",
    "examArea": "PEDIATRÍA - CARDIOLOGÍA / GENÉTICA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Una mujer es sometida a cesárea a las 38 semanas de gestación por sufrimiento fetal. Su embarazo se reportó sin complicaciones mayores, salvo por un diagnóstico materno en el primer trimestre de Trastorno Afectivo Bipolar grave, requiriendo el uso compasivo e ininterrumpido de **Carbonato de Litio** durante toda la etapa embrionaria y fetal temprana. Al nacer, el neonato presenta un llanto vigoroso inicial que en cuestión de horas evoluciona a una cianosis profunda generalizada (SatO2 75% al ambiente) y un abombamiento precordial visible. Al examen físico se palpa un hígado a 5 cm bajo el reborde costal y se ausculta un ritmo de galope a cuatro tiempos acompañado de un soplo holosistólico en borde paraesternal izquierdo bajo. Una radiografía de tórax urgente revela un corazón gigantesco (\"corazón en forma de caja / box-shaped heart\") ocupando toda la silueta pulmonar, con oligemia (ausencia de vascularidad) en los campos pulmonares. ¿Cuál es el diagnóstico malformativo MÁS probable derivado de la exposición teratogénica y el hallazgo anatómico responsable de la clínica?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Atresia Tricuspídea pura; ausencia de comunicación entre la aurícula y el ventrículo derecho, generando hipertrofia masiva del ventrículo izquierdo compensador.",
        "distractorProfile": "overlapping_cyanotic_disease",
        "incorrectFeedback": "La atresia tricuspídea pura cursa con cianosis por paso de sangre por el foramen oval y atrofia del ventrículo derecho, pero cursa típicamente con hipertrofia ventricular IZQUIERDA en el ECG y carece del antecedente toxicológico específico del carbonato de litio asociado al desplazamiento valvar."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Anomalía de Ebstein; desplazamiento apical extremo de las valvas tricuspídeas septal y posterior, \"aurializando\" gran parte del ventrículo derecho y causando insuficiencia tricuspídea severa."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Transposición de Grandes Arterias; emergencia de la Aorta desde el ventrículo derecho dilatado, causando un choque cianótico inmediato al cerrarse el ductus.",
        "distractorProfile": "most_common_neonatal_cyanotic_disease",
        "incorrectFeedback": "Es la cardiopatía cianógena más común en el neonato, pero radiológicamente presenta el signo del \"huevo en un hilo/cuerda\" (pedículo vascular estrecho), y su teratógeno materno clásico asociado es la diabetes pregestacional, no el litio."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Comunicación Interventricular (CIV) perimembranosa gigante; un cortocircuito masivo de izquierda a derecha en un corazón sin restricciones previas de flujo.",
        "distractorProfile": "acyanotic_congenital_heart_disease_error",
        "incorrectFeedback": "Una CIV grande produce hiperflujo pulmonar (pletora, no oligemia) y clásicamente no cursa con cianosis profunda precoz (acianógena). Además, el \"corazón en caja\" masivo es un sello de dilatación auricular derecha gigantesca de la enfermedad tricuspídea primaria."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la anomalía de Ebstein.\n\nLa clave no es la transposición.\nLa clave es:\nExposición a litio + cianosis + corazón gigante en caja + oligemia + soplo de insuficiencia tricuspídea = anomalía de Ebstein.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Madre con litio.\n- Cianosis.\n- Hepatomegalia.\n- Galope.\n- Soplo holosistólico.\n- Corazón en caja.\n- Oligemia.\n\nEsto corresponde a:\nAnomalía de Ebstein.\n\nRecordemos la enfermedad:\n• Tricúspide desplazada hacia abajo.\n• Ventrículo derecho atrializado.\n• Insuficiencia tricuspídea.\n• Wolff-Parkinson-White.\n• Litio.\n\nPor lo tanto:\nEbstein.\n\n¿Por qué la opción B es la respuesta correcta?\nExplica todo.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no se asocia con litio.\n- Opción C: da corazón en huevo.\n- Opción D: no da cianosis ni oligemia.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Cianosis neonatal = transposición.\"\nPero el examen exige priorizar:\nEl litio.\nEl dato decisivo es:\nCorazón en caja.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Radiografía.\n3. Eco.\n4. Prostaglandinas si se requiere.\n5. Cirugía.\n\nPerlas de examen\n✅ Litio.\n✅ Caja.\n✅ Atrialización.\n✅ WPW.\n✅ Oligemia.\n\nReferencias\n• AHA/ACC Guideline for Adults with Congenital Heart Disease (2018).\n• Park MK. Cardiología pediátrica.\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "B",
    "explanation": "El paciente cursa con un debut neonatal crítico de la **Anomalía de Ebstein**. La exposición intrauterina en el primer trimestre al Carbonato de Litio está asombrosamente correlacionada (clásicamente descrita en todos los libros) con esta cardiopatía congénita específica. Anatómicamente, las valvas septal y posterior de la válvula tricúspide están desplazadas hacia la punta (ápex) del ventrículo derecho. Esto causa que una gran porción del ventrículo derecho funcional pase a comportarse como si fuera aurícula derecha (\"aurialización del ventrículo derecho\"). Al quedar un ventrículo derecho diminuto e insuficiente, se genera una regurgitación tricuspídea masiva que dilata la aurícula derecha hasta tamaños gigantes (dando la imagen radiológica clásica del \"corazón en caja\" que ocupa todo el tórax) y causa severa falla cardíaca derecha (hepatomegalia, galope). La falta de flujo eficaz hacia las arterias pulmonares genera la cianosis extrema y los campos pulmonares hipoperfundidos (oligémicos).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., en genética y teratología cardiovascular hay asociaciones inquebrantables para el examen. Rubéola = Persistencia del Conducto Arterioso. Síndrome de Turner = Coartación de Aorta. Madre Diabética = Hipertrofia del tabique asimétrica. Madre que toma Litio = Anomalía de Ebstein. El corazón de este neonato es tan gigante por culpa de la aurícula derecha distendida que literalmente no deja espacio para los pulmones en la radiografía, formando una silueta de \"caja\". Si te equivocas marcando Transposición de Grandes Arterias (Opción C), recuerda que la Transposición da la imagen del corazón en \"huevo sobre una cuerda\" por el pedículo angosto, no en caja, y se asocia más a diabetes materna pregestacional, no a Litio.",
    "keyPoints": [
      "Cuando veas: Neonato con cianosis profunda e insuficiencia cardíaca derecha extrema + Radiografía con cardiomegalia masiva (\"corazón en forma de caja / wall-to-wall heart\") + Antecedente clave: Madre consumió Litio en el primer trimestre.",
      "Debes pensar en: Anomalía de Ebstein. Anatómicamente es la \"aurialización\" del ventrículo derecho por desplazamiento apical de la válvula tricúspide, generando insuficiencia severa.",
      "Tema: Cardiopatías Congénitas / Anomalía de Ebstein."
    ]
  }
];
