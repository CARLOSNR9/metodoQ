import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UCC — Edición #4 (26 jul 2026) · Preguntas #91–#100.
 */
export const UCC_CONV_2026_07_26_91_100_QUESTIONS: TrainingQuestion[] = [
  {
    "id": "ucc-conv-2026-07-26-91",
    "university": "UCC",
    "examArea": "PEDIATRÍA - REUMATOLOGÍA / CARDIOLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un recién nacido a término es evaluado en la sala de partos por presentar una frecuencia cardíaca basal de 45 latidos por minuto, la cual no aumenta con el llanto ni con la estimulación física. El neonato no presenta cianosis ni dificultad respiratoria severa al reposo, pero luce hipoactivo. El electrocardiograma (ECG) confirma un Bloqueo Auriculoventricular (AV) Completo (de tercer grado) estructural, sin otras malformaciones cardíacas asociadas en el ecocardiograma (corazón anatómicamente normal). Al interrogar a la madre (de 28 años), ella refiere haber padecido episodios de \"resequedad extrema en los ojos y boca\" y fotosensibilidad durante los últimos dos años, aunque nunca recibió un diagnóstico formal. ¿Cuál es el anticuerpo materno responsable de esta patología neonatal y cuál es la naturaleza de la lesión cardíaca en el recién nacido?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Anticuerpos anti-ADN de doble cadena (anti-dsDNA); la lesión es una miocarditis inflamatoria aguda reversible con corticoides posnatales.",
        "distractorProfile": "wrong_antibody_and_reversibility_myth",
        "incorrectFeedback": "Los anti-dsDNA son altamente específicos para el LES materno y el riesgo de nefritis, pero no tienen tropismo por el tejido de conducción cardíaco fetal. Además, la lesión que define el bloqueo en el lupus neonatal no es reversible (es fibrótica)."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Anticuerpos anti-Ro/SSA y anti-La/SSB; la lesión es una fibrosis irreversible del nodo AV y el haz de His que requerirá marcapasos definitivo."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Anticuerpos anti-RNP; la lesión es un espasmo transitorio de la arteria del nodo AV que resuelve al eliminar los anticuerpos maternos en 6 meses.",
        "distractorProfile": "mctd_marker_and_transient_course",
        "incorrectFeedback": "Los anticuerpos anti-RNP caracterizan a la Enfermedad Mixta del Tejido Conectivo. Las manifestaciones cutáneas del lupus neonatal sí desaparecen en 6 meses, pero el bloqueo cardíaco congénito por los verdaderos anticuerpos (anti-Ro) es cicatricial y permanente."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Anticuerpos anticentrómero; la lesión es una calcificación valvular que requiere reemplazo anatómico en el primer año de vida.",
        "distractorProfile": "scleroderma_marker_confusion",
        "incorrectFeedback": "Los anticuerpos anticentrómero son patognomónicos de la Esclerosis Sistémica limitada (Síndrome CREST) materna, los cuales no generan un fenotipo de transferencia transplacentaria destructiva del nodo AV en el feto."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa el lupus neonatal.\n\nLa clave no es el anti-ADN.\nLa clave es:\nBloqueo AV completo congénito en corazón normal + madre con síntomas de Sjögren = anticuerpos anti-Ro/SSA y anti-La/SSB: fibrosis irreversible del sistema de conducción, requiere marcapasos.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- FC de 45.\n- Bloqueo AV completo.\n- Corazón normal.\n- Madre con ojos y boca secos.\n- Fotosensibilidad.\n\nEsto corresponde a:\nBloqueo cardíaco congénito por lupus neonatal.\n\nRecordemos la enfermedad:\n• Anti-Ro cruza la placenta.\n• Daña el nodo AV entre las semanas 16 y 24.\n• El bloqueo es permanente.\n• El exantema se resuelve.\n• Marcapasos.\n• Hidroxicloroquina en embarazos futuros.\n\nPor lo tanto:\nAnti-Ro y anti-La.\n\n¿Por qué la opción B es la respuesta correcta?\nExplica el bloqueo y su permanencia.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no causa bloqueo.\n- Opción C: no causa bloqueo.\n- Opción D: no causa bloqueo.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Lupus neonatal = desaparece.\"\nPero el examen exige priorizar:\nEl corazón.\nEl dato decisivo es:\nBloqueo con corazón normal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Bradicardia.\n2. ECG.\n3. Anticuerpos maternos.\n4. Marcapasos.\n5. Estudiar a la madre.\n\nPerlas de examen\n✅ Anti-Ro.\n✅ Bloqueo permanente.\n✅ Marcapasos.\n✅ Sjögren.\n✅ Hidroxicloroquina.\n\nReferencias\n• ACR Guideline for Reproductive Health in Rheumatic Diseases (2020).\n• Buyon JP. Neonatal lupus. Nat Rev Rheumatol.\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "B",
    "explanation": "El paciente cursa con **Lupus Neonatal**, un síndrome adquirido pasivamente por la transferencia transplacentaria de autoanticuerpos maternos de tipo IgG (**anti-Ro/SSA y, con menor frecuencia, anti-La/SSB**). Estos anticuerpos están clásicamente asociados al Síndrome de Sjögren y al Lupus Eritematoso Sistémico (LES) en la madre, quien a menudo puede estar completamente asintomática al momento del parto. Los anticuerpos atacan específicamente el tejido de conducción del feto (nodo AV) entre las semanas 16 y 24 de gestación, desencadenando una respuesta inflamatoria que culmina en fibrosis calcificada y necrosis tisular. A diferencia de las manifestaciones cutáneas o hepáticas del lupus neonatal (que desaparecen a los 6 meses cuando los anticuerpos maternos se degradan), el **Bloqueo AV Completo es definitivo, estructural e IRREVERSIBLE**. La gran mayoría de estos niños requerirá la implantación de un marcapasos epicárdico definitivo en el periodo neonatal o durante la primera infancia para prevenir la muerte súbita por bajo gasto.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., esta pregunta es un clásico absoluto de la conexión materno-fetal en reumatología. El Anti-Ro (SSA) es un anticuerpo asesino para el sistema eléctrico del bebé. La trampa más grande de los exámenes es hacerte creer que como los anticuerpos de la mamá \"se lavan\" de la sangre del bebé a los 6 meses de nacido, la enfermedad del corazón también desaparecerá (Opción C y A). Falso. El anticuerpo se lava, pero la cicatriz fibrótica que dejó en el nodo AV durante el embarazo se queda para siempre. Ese cableado eléctrico está muerto. El bebé necesita un marcapasos. Los anticuerpos anti-dsDNA (Opción A) causan la nefritis lúpica en la madre, pero no producen bloqueo cardíaco fetal.",
    "keyPoints": [
      "Cuando veas: Neonato con Bloqueo AV Completo congénito (bradicardia severa) con corazón anatómicamente normal + Madre con antecedente (o clínica) de Lupus o Síndrome de Sjögren.",
      "Debes pensar en: Lupus Neonatal. Anticuerpos culpables: Anti-Ro (SSA) y Anti-La (SSB). El daño cardíaco es una fibrosis irreversible; requiere marcapasos definitivo. Las lesiones de piel sí son reversibles.",
      "Tema: Reumatología Pediátrica / Lupus Neonatal."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-92",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - NEUMOLOGÍA / HEPATOLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 56 años con diagnóstico de cirrosis hepática alcohólica (Child-Pugh B), consulta por disnea progresiva de 6 meses de evolución. Refiere un síntoma sumamente peculiar: amanece respirando aceptablemente bien mientras está acostado en la cama, pero **al ponerse de pie o caminar unos metros, experimenta una disnea extrema y asfixiante (Platipnea)**. Al examen físico: estigmas de hepatopatía crónica, cianosis perioral leve al estar de pie, sin soplos cardíacos ni crepitantes pulmonares. Una oximetría de pulso tomada en decúbito supino marca 95%, pero **al sentarse/ponerse de pie, la saturación cae abruptamente al 84% (Ortodeoxia)**. Una ecocardiografía con contraste de solución salina agitada (prueba de microburbujas) reporta la aparición de burbujas en la aurícula izquierda tras 5 a 6 latidos cardíacos posteriores a la visualización de las burbujas en la aurícula derecha. ¿Cuál es la alteración fisiopatológica que explica este síndrome?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Vasoconstricción hipóxica severa y remodelado de la arteria pulmonar (Hipertensión Portopulmonar).",
        "distractorProfile": "opposing_physiopathologic_disease",
        "incorrectFeedback": "La Hipertensión Portopulmonar es un remodelado oclusivo/vasoconstrictivo (no vasodilatador) secundario a cirrosis. Se diagnostica mediante ecocardiograma y cateterismo mostrando presiones altas (> 25 mmHg) sin ortodeoxia clásica y el eco con burbujas no mostraría un gran paso tardío de burbujas al ventrículo izquierdo."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Cortocircuito intracardíaco directo de derecha a izquierda a través de un Foramen Oval Permeable (FOP).",
        "distractorProfile": "timing_of_bubbles_in_echo",
        "incorrectFeedback": "Un shunt anatómico intracardíaco (como un FOP) permite el paso casi instantáneo de las microburbujas a la aurícula izquierda (dentro de los primeros 1 a 3 latidos máximo tras llegar a la aurícula derecha), el paciente tiene un retraso franco (5 a 6 latidos) que comprueba el tránsito intrapulmonar dilatado extracardíaco."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Dilatación vascular masiva en los capilares pulmonares basales que genera un cortocircuito (shunt) intrapulmonar de derecha a izquierda."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Falla cardíaca derecha aislada inducida por el aumento de la presión hidrostática portal con trasudación pleural masiva.",
        "distractorProfile": "basic_fluid_overload_trap",
        "incorrectFeedback": "Aunque la cirrosis puede causar hidrotórax hepático (trasudación de ascitis), los derrames masivos empeoran la disnea en DECÚBITO supino (ortopnea), lo contrario a la viñeta (platipnea). Además, no causaría el paso de microburbujas a la circulación sistémica."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de hepatología y neumología porque evalúa el síndrome hepatopulmonar en el paciente cirrótico.\n\nLa clave no es la hipertensión portopulmonar.\nLa clave es:\nCirrosis + platipnea + ortodeoxia + burbujas que llegan a la aurícula izquierda después de 3 latidos = síndrome hepatopulmonar por dilatación de los capilares pulmonares.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Cirrosis alcohólica Child-Pugh B.\n- Disnea que empeora al ponerse de pie (platipnea).\n- Saturación que cae de 95 % acostado a 84 % de pie (ortodeoxia).\n- Sin soplos ni crepitantes.\n- Ecocardiograma con burbujas que aparecen en la aurícula izquierda 5 a 6 latidos después.\n\nEsto corresponde a:\nSíndrome hepatopulmonar.\n\nRecordemos la fisiopatología:\n• El hígado enfermo no depura sustancias vasodilatadoras, sobre todo el óxido nítrico.\n• Los capilares pulmonares se dilatan mucho, especialmente en las bases.\n• La sangre pasa rápido y parte no se oxigena: es un cortocircuito dentro del pulmón.\n• De pie, la sangre se va a las bases, donde están los vasos más dilatados: baja la saturación.\n• En el ecocardiograma con burbujas, el paso tardío (más de 3 latidos) indica un cortocircuito pulmonar; el paso inmediato indica un defecto dentro del corazón.\n\nPor lo tanto:\nSe da oxígeno suplementario y se evalúa para trasplante hepático, que es el único tratamiento que revierte el síndrome. Una PaO2 menor de 60 mmHg da prioridad en la lista de trasplante.\n\n¿Por qué la opción C es la respuesta correcta?\nLa dilatación de los capilares pulmonares basales explica la ortodeoxia y el paso tardío de las burbujas.\n\n¿Por qué fallan las otras opciones?\n- Opción A (hipertensión portopulmonar): los vasos están estrechos, no dilatados; produce presión pulmonar alta, sin ortodeoxia típica.\n- Opción B (foramen oval permeable): las burbujas pasarían en los primeros 1 a 3 latidos.\n- Opción D (falla derecha con derrame): empeoraría acostado, no de pie, y no explica el paso de burbujas.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Burbujas en el corazón izquierdo = foramen oval permeable.\"\nPero el examen exige priorizar:\nEl tiempo que tardan en pasar las burbujas.\nEl dato decisivo es:\nPaso de burbujas después de 5 a 6 latidos con ortodeoxia.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Cirrótico con disnea: medir la saturación acostado y de pie.\n2. Gases arteriales: hipoxemia y gradiente alvéolo-arterial alto.\n3. Ecocardiograma con burbujas: paso tardío.\n4. Oxígeno suplementario.\n5. Evaluación para trasplante hepático.\n\nPerlas de examen\n✅ Síndrome hepatopulmonar: vasos dilatados.\n✅ Hipertensión portopulmonar: vasos estrechos con presión pulmonar alta.\n✅ Platipnea y ortodeoxia.\n✅ Burbujas tardías (más de 3 latidos) = cortocircuito pulmonar.\n✅ Tratamiento definitivo: trasplante hepático.\n\nReferencias\n• European Respiratory Society/ERS Task Force: Pulmonary-hepatic vascular disorders.\n• International Liver Transplant Society: Practice guidelines on hepatopulmonary syndrome and portopulmonary hypertension (2016).\n• Sleisenger y Fordtran. Enfermedades gastrointestinales y hepáticas.",
    "correctOptionId": "C",
    "explanation": "El paciente cursa con el inconfundible **Síndrome Hepatopulmonar (SHP)**. Es una complicación de la hipertensión portal (frecuente en cirrosis) caracterizada por una dilatación vascular intrapulmonar patológica masiva, especialmente en las bases pulmonares, debido a un exceso de óxido nítrico hepático no depurado. La sangre pasa tan rápido por estos capilares dilatados que los glóbulos rojos centrales no alcanzan a oxigenarse, creando un cortocircuito (shunt) intrapulmonar puro. La clínica es patognomónica: **Platipnea** (disnea que empeora al estar de pie) y **Ortodeoxia** (desaturación al estar de pie). ¿Por qué? Porque al ponerse de pie, la gravedad manda más sangre a las bases pulmonares (donde están las dilataciones patológicas), empeorando el shunt. El ecocardiograma con microburbujas confirma el diagnóstico: las burbujas normalmente quedan atrapadas en los capilares pulmonares sanos; pero aquí, como están dilatados, las burbujas cruzan el pulmón y llegan a la aurícula izquierda de forma \"tardía\" (a los 3-6 latidos), diferenciándolo de un shunt intracardíaco (Foramen Oval) donde las burbujas pasan en el primer latido.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., aquí te miden si sabes diferenciar el pulmón del hígado en dos enfermedades opuestas. En el Síndrome Hepatopulmonar (esta pregunta), las arterias del pulmón están **dilatadísimas** (como túneles abiertos), la sangre pasa sin oxigenarse y el tratamiento definitivo es trasplantar el hígado. En la Hipertensión Portopulmonar (Opción A), las arterias del pulmón están **cerradas, fibróticas e hipertensas**; en esta última no hay platipnea y la presión de la arteria pulmonar vuela. El truco del eco con burbujas es magia pura: si el hueco está dentro del corazón (Foramen Oval, Opción B), las burbujas saltan del ventrículo derecho al izquierdo inmediatamente (1er a 2do latido). Si las burbujas tardan 5 latidos en aparecer en el lado izquierdo, significa que tuvieron que hacer el viaje largo por los pulmones para cruzar, demostrando que los capilares pulmonares están peligrosamente dilatados.",
    "keyPoints": [
      "Cuando veas: Paciente cirrótico con Disnea + Platipnea y Ortodeoxia (Desatura al ponerse de pie, mejora acostado) + Ecocardiograma con burbujas \"tardías\" (3 a 6 latidos) en cavidades izquierdas.",
      "Debes pensar en: Síndrome Hepatopulmonar. Fisiopatología: Shunt INTRAPULMONAR por vasodilatación capilar severa en las bases. El único tratamiento definitivo es el trasplante hepático.",
      "Tema: Complicaciones de Cirrosis / Neumología."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-93",
    "university": "UCC",
    "examArea": "PEDIATRÍA - URGENCIAS / METABOLISMO",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un recién nacido varón, aparentemente sano, comienza a presentar a las 48 horas de vida un cuadro de letargia profunda, rechazo total a la alimentación y vómitos, que progresa rápidamente hacia el coma y la aparición de convulsiones mioclónicas. No hay dismorfias ni olor inusual en la orina. Los paraclínicos de urgencia revelan: Glucemia 85 mg/dL (normal), Sodio 138 mEq/L, Cloro 105 mEq/L. Los gases arteriales muestran: pH 7.52, pCO2 24 mmHg, HCO3 22 mEq/L (**Alcalosis Respiratoria pura**). El Anión Gap es de 11 mEq/L (Normal) y no hay cetonas en orina ni en sangre. Ante el deterioro neurológico masivo sin acidosis, se solicita un nivel de **Amonio sérico, el cual reporta 1.200 µmol/L** (Límite normal < 50 µmol/L). ¿Cuál es el grupo de enfermedades metabólicas MÁS probable que afecta a este neonato?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Defecto del Ciclo de la Urea (ej. Deficiencia de Ornitina Transcarbamilasa - OTC)."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Acidemia Orgánica (ej. Acidemia Metilmalónica o Propiónica).",
        "distractorProfile": "metabolic_acidosis_overlap",
        "incorrectFeedback": "Las acidemias orgánicas producen secundariamente hiperamonemia, pero su sello patognomónico inconfundible es una Acidosis Metabólica profunda con anión gap marcadamente elevado y presencia de cuerpos cetónicos masivos en orina, lo cual está ausente aquí."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Defecto de la Beta-Oxidación de los Ácidos Grasos (ej. MCAD).",
        "distractorProfile": "hypoglycemia_without_ketones_profile",
        "incorrectFeedback": "Las alteraciones de la beta-oxidación (como MCAD o LCHAD) se presentan clásicamente con hipoglucemias hipocetósicas profundas inducidas por el ayuno prolongado. Generan hiperamonemia, pero de rango leve/moderado, y el pH arterial suele estar normal o levemente acidótico."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Galactosemia Clásica por deficiencia de GALT.",
        "distractorProfile": "wrong_metabolic_toxin",
        "incorrectFeedback": "La galactosemia debuta con ictericia neonatal temprana, hepatomegalia, cataratas y un riesgo inmenso de sepsis por E. coli tras la ingesta de leche materna/fórmula, pero no cursa con amonios de 1.200 ni con alcalosis respiratoria primaria como primer evento."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa los defectos del ciclo de la urea.\n\nLa clave no es la acidemia orgánica.\nLa clave es:\nNeonato sano que se deteriora a las 48 horas con amonio muy alto, alcalosis respiratoria, sin acidosis ni cetosis = defecto del ciclo de la urea (ej. OTC).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 48 horas.\n- Letargia, vómito.\n- Coma y convulsiones.\n- Glucosa normal.\n- Alcalosis respiratoria.\n- Brecha normal.\n- Sin cetonas.\n- Amonio de 1.200.\n\nEsto corresponde a:\nDefecto del ciclo de la urea.\n\nRecordemos la enfermedad:\n• El amonio estimula la respiración.\n• Acidemias orgánicas: acidosis y cetosis.\n• OTC: ligada al X, ácido orótico alto.\n• Suspender proteínas.\n• Benzoato, fenilacetato.\n• Hemodiálisis.\n\nPor lo tanto:\nCiclo de la urea.\n\n¿Por qué la opción A es la respuesta correcta?\nAmonio alto sin acidosis.\n\n¿Por qué fallan las otras opciones?\n- Opción B: da acidosis.\n- Opción C: da hipoglucemia.\n- Opción D: da ictericia y E. coli.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Amonio alto = acidemia orgánica.\"\nPero el examen exige priorizar:\nEl pH.\nEl dato decisivo es:\nAlcalosis respiratoria.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Amonio.\n2. Gases.\n3. Suspender proteínas.\n4. Quelantes.\n5. Hemodiálisis.\n\nPerlas de examen\n✅ Amonio.\n✅ Alcalosis.\n✅ OTC.\n✅ Ácido orótico.\n✅ Hemodiálisis.\n\nReferencias\n• Häberle J, et al. Guidelines for Urea Cycle Disorders (2019).\n• Saudubray. Inborn Metabolic Diseases.\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "A",
    "explanation": "El paciente cursa con una encefalopatía hiperamonémica neonatal fulminante. El perfil bioquímico presentado es el \"santo grial\" para diferenciar los errores innatos del metabolismo en la UCIN. Cuando un neonato tiene el **amonio por las nubes (hiperamonemia severa > 1000)**, debes mirar inmediatamente los gases arteriales y la glucosa. Si el bebé NO tiene acidosis metabólica, NO tiene cetonas, y en su lugar presenta una **Alcalosis Respiratoria** (porque el amonio estimula directamente el centro respiratorio bulbar induciendo hiperventilación central), el diagnóstico ineludible es un **Defecto Primario del Ciclo de la Urea**. La deficiencia de Ornitina Transcarbamilasa (OTC) es la más común y severa, ligada al cromosoma X (afecta gravemente a varones). El amonio es extremadamente neurotóxico y destruye los astrocitos, causando edema cerebral y muerte si no se instaura hemodiálisis de urgencia y quelantes de amonio (Benzoato/Fenilacetato de Sodio).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un flujograma de urgencias de subespecialidad que salva vidas. Memoriza esta regla metabólica para los exámenes:\n\n* Si el amonio está alto + hay ACIDOSIS METABÓLICA severa (Anion Gap alto) + Cetonas en orina = **Acidemia Orgánica** (Opción B).\n* Si el amonio está levemente alto + hay HIPOGLUCEMIA severa sin cetonas (hipocetósica) = **Defecto de Beta-Oxidación de Ácidos Grasos** (Opción C).\n* Si el amonio está altísimo + hay ALCALOSIS RESPIRATORIA + Azúcar y Gap normales = **Defecto del Ciclo de la Urea** (Opción A). El amonio libre cruza la barrera hematoencefálica, estimula el bulbo raquídeo y el bebé hiperventila barriendo todo su CO2.",
    "keyPoints": [
      "Cuando veas: Neonato que debuta con coma/convulsiones a los 2-3 días de vida (al iniciar proteínas en la leche) + Amonio SÉRICO GIGANTE (> 1000) + Perfil pivote: ALCALOSIS RESPIRATORIA (pH alto, CO2 bajo) + Anión Gap NORMAL + Glucosa Normal.",
      "Debes pensar en: Defecto del Ciclo de la Urea (UCD). El amonio alto te hace hiperventilar (alcalosis respiratoria) y no daña el metabolismo ácido-base endógeno como sí lo hacen las acidemias orgánicas.",
      "Tema: Errores Innatos del Metabolismo Pediátrico."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-94",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - CARDIOLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Mujer de 55 años, con antecedente de cáncer de mama tratado hace 15 años con cuadrantectomía y radioterapia torácica extensa. Consulta por cuadro progresivo de edema severo en miembros inferiores, aumento de perímetro abdominal (ascitis) y fatiga intensa. Niega disnea paroxística nocturna u ortopnea. Al examen físico: ruidos cardíacos rítmicos, taquicárdica (105 lpm), sin soplos de intensidad relevante, pulmones completamente limpios. Llama la atención una ingurgitación yugular masiva que **aumenta paradójicamente durante la inspiración profunda (Signo de Kussmaul positivo)**. En el pulso venoso yugular se documenta un colapso \"y\" muy profundo y rápido. A la auscultación se detecta un ruido diastólico temprano extratonal fuerte (Knock o chasquido pericárdico). ¿Cuál es el diagnóstico MÁS probable que explica la fisiopatología congestiva derecha predominante de esta paciente?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Miocardiopatía Restrictiva secundaria a amiloidosis cardíaca por radioterapia.",
        "distractorProfile": "overlapping_diastolic_failure",
        "incorrectFeedback": "La miocardiopatía restrictiva es el principal diagnóstico diferencial y puede dar Signo de Kussmaul. Sin embargo, la radioterapia no causa amiloidosis (causa fibrosis focal miocárdica y daño pericárdico) y la amiloidosis cursaría típicamente con bajo voltaje en ECG, macroglosia y disfunción miocárdica restrictiva bi-ventricular sin el \"knock\" pericárdico."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Pericarditis Constrictiva crónica secundaria a toxicidad por radiación (radioterapia)."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Falla cardíaca derecha aislada por hipertensión pulmonar tromboembólica crónica.",
        "distractorProfile": "cor_pulmonale_mimic",
        "incorrectFeedback": "La hipertensión pulmonar daría signos de falla derecha, pero su auscultación clásica es un segundo ruido pulmonar (P2) fuerte e hipertrófico y soplos de insuficiencia tricuspídea, careciendo del knock pericárdico y del antecedente patognomónico de radioterapia local."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Taponamiento cardíaco subagudo por recurrencia metastásica pericárdica.",
        "distractorProfile": "wrong_hemodynamic_pericardial_disease",
        "incorrectFeedback": "El taponamiento cardíaco genera Pulso Paradójico (caída de la presión sistólica > 10 mmHg en la inspiración), pero típicamente tiene un Signo de Kussmaul negativo y el descenso \"y\" del pulso yugular está borrado (ausente), lo inverso a la constricción."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa la pericarditis constrictiva.\n\nLa clave no es la miocardiopatía restrictiva.\nLa clave es:\nAntecedente de radioterapia + congestión derecha + Kussmaul + colapso \"y\" profundo + knock pericárdico = pericarditis constrictiva.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Radioterapia torácica.\n- Edema y ascitis.\n- Pulmones limpios.\n- Kussmaul positivo.\n- Colapso \"y\" profundo.\n- Knock pericárdico.\n\nEsto corresponde a:\nPericarditis constrictiva.\n\nRecordemos la enfermedad:\n• Causas: radiación, tuberculosis, cirugía.\n• Llenado brusco que se detiene.\n• Calcificación en imagen.\n• Pericardiectomía.\n\nPor lo tanto:\nPericarditis constrictiva.\n\n¿Por qué la opción B es la respuesta correcta?\nExplica el knock y el antecedente.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la radiación no causa amiloidosis.\n- Opción C: no hay datos.\n- Opción D: no da knock.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Congestión derecha = falla cardíaca.\"\nPero el examen exige priorizar:\nEl knock.\nEl dato decisivo es:\nRadioterapia.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Eco.\n3. TC o RM.\n4. Cateterismo.\n5. Pericardiectomía.\n\nPerlas de examen\n✅ Kussmaul.\n✅ Knock.\n✅ Radioterapia.\n✅ Colapso \"y\".\n✅ Pericardiectomía.\n\nReferencias\n• ESC Guidelines for the Diagnosis and Management of Pericardial Diseases (2015).\n• Welch TD. Constrictive pericarditis. Heart (2018).\n• Braunwald. Tratado de cardiología.",
    "correctOptionId": "B",
    "explanation": "La paciente cursa con **Pericarditis Constrictiva**. El antecedente de radioterapia torácica antigua (hace más de 10-15 años) es el gatillo clásico moderno (junto a la tuberculosis y las cirugías cardíacas previas) para la fibrosis severa, cicatrización y calcificación de la bolsa pericárdica. El corazón queda atrapado en una coraza rígida. La fisiopatología es un fallo de llenado diastólico puro de las cavidades derechas. El **Signo de Kussmaul positivo** (las yugulares se ingurgitan en lugar de colapsar cuando el paciente inspira) es el sello de oro de la constricción: al inspirar, la sangre intenta volver al corazón, pero como el ventrículo derecho no se puede expandir por la coraza, la sangre rebota hacia las venas del cuello. El colapso \"y\" profundo (la sangre entra de golpe al ventrículo pero se frena de forma abrupta contra el pericardio rígido) genera el sonido patognomónico del **\"Knock\" o chasquido pericárdico protodiastólico**. El tratamiento definitivo es la pericardiectomía quirúrgica (pelar el corazón).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., aquí el examinador te va a intentar engañar entre Taponamiento, Miocardiopatía Restrictiva y Constricción.\n\n1. **Taponamiento** (Opción D): Hay líquido asfixiando el corazón. Da \"Pulso Paradójico\" (la presión arterial cae al inspirar), pero las yugulares bajan al inspirar. El seno \"y\" está borrado.\n2. **Miocardiopatía Restrictiva** (Opción A): El músculo en sí está rígido (por amiloide o sarcoidosis). Puede dar Kussmaul, pero a menudo tiene hipertensión pulmonar y afectación severa izquierda.\n3. **Pericarditis Constrictiva** (Nuestra respuesta): El músculo está sano, el problema es el \"cascarón\" rígido que dejó la radiación de la mama. Tiene Kussmaul, un seno \"y\" profundo como un precipicio, y un chasquido al rebotar la sangre. La radiación daña el pericardio a largo plazo; los pulmones de esta paciente están limpios porque el lado izquierdo del corazón no tiene problemas, el lado derecho es el que no deja entrar la sangre.",
    "keyPoints": [
      "Cuando veas: Antecedente de Radioterapia torácica, TBC o cirugía a corazón abierto + Signos de Falla Derecha severa (Ascitis, edemas, yugulares llenas) pero PULMONES LIMPIOS + Signos Pivotales: Signo de Kussmaul positivo (las yugulares suben al inspirar) y Knock (chasquido) pericárdico.",
      "Debes pensar en: Pericarditis Constrictiva crónica. El pericardio calcificado impide el llenado ventricular. El tratamiento es quirúrgico (pericardiectomía).",
      "Tema: Cardiología / Enfermedades del Pericardio."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-95",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - ONCOLOGÍA / NEUMOLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 62 años, fumador crónico, consulta a urgencias por un cuadro de 3 semanas de evolución de edema facial masivo (\"cara de luna llena\"), plétora venosa en el cuello, ensanchamiento del diámetro del cuello (\"cuello de toro\") y tos persistente. Relata que en las últimas 48 horas ha desarrollado cefalea intensa que empeora al agacharse, visión borrosa y episodios de confusión. Al examen físico, se observa una abrumadora dilatación de las venas superficiales del tórax superior y cianosis facial al inclinarse hacia adelante. Una Angio-TC de tórax revela una gran masa mediastínica derecha que ocluye en un 95% el flujo de la Vena Cava Superior, con infiltración difusa sugerente de un Carcinoma Microcítico de Pulmón (células pequeñas). Ante la inestabilidad neurológica inminente por edema cerebral secundario, ¿cuál es el tratamiento intervencionista de MAYOR RAPIDEZ Y EFICACIA para aliviar mecánicamente la obstrucción venosa en este síndrome paraneoplásico urgente?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Radioterapia mediastínica de emergencia fraccionada hiperaguda.",
        "distractorProfile": "obsolete_historical_gold_standard",
        "incorrectFeedback": "La radioterapia fue la terapia empírica histórica de elección, pero retrasa la obtención del diagnóstico histológico exacto (destruye el tejido diana de la biopsia) y tarda días en surtir efecto, siendo inferior en rapidez sintomática al stent endovascular."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Colocación endovascular de un stent autoexpandible en la Vena Cava Superior."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Inicio inmediato de quimioterapia citotóxica combinada (Etopósido + Cisplatino) a altas dosis.",
        "distractorProfile": "definitive_oncological_treatment_delay",
        "incorrectFeedback": "Es el tratamiento oncológico primario y definitivo del cáncer microcítico, pero su acción requiere de varios días. En presencia de signos de alerta neurológica severos (edema cerebral), el alivio mecánico de la presión venosa debe preceder al abordaje quimioterapéutico."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Infusión de corticosteroides (Dexametasona) a altas dosis y diuréticos de asa para barrer el edema cerebral.",
        "distractorProfile": "symptomatic_adjuvant_therapy",
        "incorrectFeedback": "Los esteroides son coadyuvantes útiles si el tumor es esteroide-sensible (ej. Linfoma), y los diuréticos bajan algo la presión venosa, pero ninguna de estas medidas farmacológicas resuelve la obstrucción anatómica venosa intratorácica que causará la muerte del paciente."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de oncología y urgencias porque evalúa el manejo del síndrome de vena cava superior grave.\n\nLa clave no es la radioterapia de urgencia.\nLa clave es:\nSíndrome de vena cava superior con síntomas neurológicos (edema cerebral) = stent endovascular en la vena cava, que alivia la obstrucción en horas.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Fumador crónico con masa mediastínica derecha.\n- Edema facial, plétora del cuello y venas dilatadas en el tórax.\n- Cefalea que empeora al agacharse, visión borrosa y confusión.\n- Oclusión del 95 % de la vena cava superior.\n- Sospecha de carcinoma de células pequeñas.\n\nEsto corresponde a:\nSíndrome de vena cava superior grave con compromiso neurológico.\n\nRecordemos la fisiopatología:\n• La vena cava superior drena la cabeza, el cuello y los brazos.\n• Una masa (cáncer de pulmón o linfoma) la comprime y la sangre se acumula arriba.\n• Aparece edema de la cara y el cuello, y circulación colateral en el tórax.\n• Si se compromete el cerebro (edema cerebral) o la vía aérea (edema de laringe), es una emergencia.\n\nPor lo tanto:\nCon síntomas graves se coloca un stent endovascular en la vena cava superior, que alivia los síntomas en 24-72 horas y no impide la biopsia. Se eleva la cabecera y luego se confirma el diagnóstico histológico para iniciar el tratamiento oncológico (quimioterapia en el carcinoma de células pequeñas).\n\n¿Por qué la opción B es la respuesta correcta?\nEl stent abre mecánicamente la vena de forma rápida y es la medida que alivia antes el edema cerebral.\n\n¿Por qué fallan las otras opciones?\n- Opción A (radioterapia de urgencia): tarda días en actuar y puede dañar el tejido necesario para la biopsia.\n- Opción C (quimioterapia inmediata): es el tratamiento definitivo, pero se necesita el diagnóstico y tarda días en aliviar la obstrucción.\n- Opción D (corticoides y diuréticos): son medidas de apoyo que no resuelven la obstrucción.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Cáncer que comprime = radioterapia urgente.\"\nPero el examen exige priorizar:\nLa gravedad de los síntomas y la rapidez del alivio.\nEl dato decisivo es:\nConfusión y alteraciones visuales por edema cerebral.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer el síndrome de vena cava superior.\n2. Evaluar la gravedad: edema cerebral o de la vía aérea.\n3. Síntomas graves: stent endovascular.\n4. Biopsia para el diagnóstico histológico.\n5. Tratamiento oncológico según el tipo de tumor.\n\nPerlas de examen\n✅ Causa más frecuente: cáncer de pulmón (sobre todo de células pequeñas).\n✅ Segunda causa: linfoma no Hodgkin.\n✅ Con síntomas graves: stent endovascular.\n✅ Buscar el diagnóstico histológico antes de la radioterapia.\n✅ Las causas benignas en aumento: catéteres y marcapasos.\n\nReferencias\n• Wilson LD, et al. Superior vena cava syndrome with malignant causes. N Engl J Med (2007).\n• NCCN Guidelines: Small Cell Lung Cancer.\n• DeVita, Hellman y Rosenberg. Cáncer: principios y práctica de oncología.",
    "correctOptionId": "B",
    "explanation": "El paciente cursa con un **Síndrome de Vena Cava Superior (SVCS)** de alto riesgo vital. La masa oncológica (muy probablemente un carcinoma microcítico o un linfoma no Hodgkin) comprime la vena principal de retorno de la cabeza, causando estasis venosa cerebral, lo que explica la cefalea postural, los cambios visuales y la confusión mental (edema cerebral hiperémico inminente). En un paciente con SVCS sintomático severo (afectación de vía aérea o neurológica), la intervención que proporciona el alivio hemodinámico MÁS RÁPIDO y espectacular (en cuestión de 24 a 48 horas) es la **inserción endovascular de un stent en la VCS** a través de radiología intervencionista. Una vez que el stent restablece mecánicamente el drenaje venoso cerebral, el paciente puede someterse a biopsia, radioterapia o quimioterapia definitiva de forma segura, reduciendo el riesgo de muerte súbita por herniación craneal o asfixia en el intertanto.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un cambio radical en las guías oncológicas modernas que debes dominar. Históricamente (y lo verás en textos viejos de los 90s), a estos pacientes se les daba \"Radioterapia de Emergencia\" (Opción A) el mismo día que ingresaban al hospital. Sin embargo, la radiación inicial inflama el tumor, pudiendo paradójicamente *aumentar* su tamaño durante las primeras 48 horas y terminar de asfixiar al paciente. El carcinoma de células pequeñas sí responde a la quimioterapia (Opción C) mágicamente, pero la quimio tarda de 3 a 5 días en encoger el tumor. Si el cerebro del paciente ya está encharcado y está confuso (edema venoso cerebral), no tienes 5 días. Mandar al paciente a la sala de hemodinamia y ponerle una malla metálica (Stent) dentro de la vena restaura el flujo hacia el corazón en un par de minutos; es el único rescate mecánico que le dará tiempo a la oncología médica para actuar.",
    "keyPoints": [
      "Cuando veas: Fumador con masa mediastínica (cáncer de pulmón) + Edema facial/cuello, plétora, y venas turgentes en el tórax + Complicaciones graves inminentes: Disnea severa, estridor, cefalea, o confusión mental.",
      "Debes pensar en: Síndrome de Vena Cava Superior (SVCS). Intervención de mayor rapidez sintomática para evitar muerte por edema de vía aérea/cerebral: Colocación de Stent Endovascular en la VCS.",
      "Tema: Urgencias Oncológicas / SVCS."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-96",
    "university": "UCC",
    "examArea": "PEDIATRÍA - INFECTOLOGÍA / NEONATOLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un recién nacido varón, pequeño para la edad gestacional (2.100 gramos), nace de una madre inmigrante de una zona sin acceso a salud prenatal ni esquemas de vacunación. Al examen físico neonatal, se evidencia un soplo continuo áspero, \"en maquinaria\", mejor audible en la región infraclavicular izquierda, y pulsos periféricos saltones. La evaluación oftálmica documenta un reflejo rojo ausente bilateral debido a la presencia de **cataratas nucleares densas y opacas centrales**. En la evaluación del neurodesarrollo temprano, la prueba de emisiones otoacústicas (tamizaje auditivo) reporta fallo bilateral masivo sugestivo de **sordera neurosensorial profunda**. El neonato también presenta hepatoesplenomegalia leve y lesiones purpúricas pequeñas. ¿Cuál es el virus patogénico responsable de esta infección intrauterina devastadora e irreversible, clásica de la tríada de Gregg?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Virus de la Rubéola."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Citomegalovirus (CMV).",
        "distractorProfile": "general_torch_overlap",
        "incorrectFeedback": "El CMV causa sordera neurosensorial y hepatoesplenomegalia (incluso el exantema de muffin de arándanos), pero NO es causa típica de malformaciones estructurales cardíacas mayores (PDA) ni produce clásicamente cataratas nucleares tempranas, siendo su lesión oftalmológica principal la coriorretinitis."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Parvovirus B19.",
        "distractorProfile": "wrong_viral_teratogen",
        "incorrectFeedback": "El Parvovirus B19 intrauterino ataca los precursores de los glóbulos rojos, causando anemia fetal profunda, falla cardíaca secundaria y Hydrops fetalis (anasarca severo), pero carece de un fenotipo teratogénico que produzca anomalías congénitas en el ojo, oído interno o válvulas cardíacas."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Virus del Herpes Simple tipo 2 (VHS-2).",
        "distractorProfile": "perinatal_vs_congenital_timing",
        "incorrectFeedback": "El herpes se transmite habitualmente durante el paso por el canal del parto (perinatal), produciendo encefalitis necrotizante o vesículas cutáneas agudas; la afección estructural u organogénica crónica cardíaca u ocular es virtualmente nula porque la infección no ocurre en el primer trimestre."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la rubéola congénita.\n\nLa clave no es el CMV.\nLa clave es:\nTríada de Gregg: catarata, sordera neurosensorial y cardiopatía (ductus arterioso persistente) = rubéola congénita.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Madre sin vacunas.\n- Bajo peso.\n- Soplo en maquinaria.\n- Cataratas.\n- Sordera.\n- Hepatoesplenomegalia.\n- Púrpura.\n\nEsto corresponde a:\nSíndrome de rubéola congénita.\n\nRecordemos la enfermedad:\n• Peor en el primer trimestre.\n• Catarata, sordera, ductus.\n• \"Muffin de arándanos\".\n• Prevención: vacuna triple viral.\n\nPor lo tanto:\nRubéola.\n\n¿Por qué la opción A es la respuesta correcta?\nEs la tríada clásica.\n\n¿Por qué fallan las otras opciones?\n- Opción B: calcificaciones periventriculares.\n- Opción C: hidrops.\n- Opción D: vesículas.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sordera congénita = CMV.\"\nPero el examen exige priorizar:\nLa catarata.\nEl dato decisivo es:\nDuctus con catarata.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. IgM.\n3. Evaluación.\n4. Aislamiento.\n5. Prevención.\n\nPerlas de examen\n✅ Gregg.\n✅ Catarata.\n✅ Ductus.\n✅ Sordera.\n✅ Vacuna.\n\nReferencias\n• AAP Red Book (2024).\n• CDC: Congenital Rubella Syndrome.\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "A",
    "explanation": "El paciente cursa con un **Síndrome de Rubéola Congénita**, una embriopatía viral clásicamente prevenible pero resurgente en poblaciones no vacunadas. Cuando la infección materna ocurre en el primer trimestre (donde el riesgo de transmisión y daño supera el 85%), el virus interfiere masivamente con la organogénesis, ocasionando la icónica **Tríada de Gregg**: 1) Defectos Cardiovasculares (siendo el Conducto Arterioso Permeable - PDA - y la Estenosis de la Arteria Pulmonar los más característicos); 2) Alteraciones Oculares (Cataratas congénitas bilaterales u \"ojo de sal y pimienta\"); y 3) **Sordera neurosensorial profunda** (la secuela permanente más común). A diferencia de otras infecciones del complejo TORCH, las secuelas estructurales oculares y cardíacas tempranas son el sello inconfundible de la rubéola congénita y lamentablemente no responden a terapia antiviral, basándose su abordaje en soporte y cirugía correctiva (cirugía del ductus y cataratas).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., aquí te exigen dominar los \"sellos de fábrica\" del síndrome TORCH para no confundir a los virus.\n\n* Si tiene cataratas y daño en el corazón (Ductus): ¡Es Rubéola! (Opción A).\n* Si tiene microcefalia y calcificaciones periventriculares: Es Citomegalovirus (Opción B).\n* Si tiene hidrocefalia y calcificaciones esparcidas por todo el cerebro (difusas): Es Toxoplasmosis.\n* Si tiene hidropesía fetal masiva y anemia severa desde el útero: Es Parvovirus B19 (Opción C).\nLa tríada de Gregg (Corazón, Ojos y Oídos) le valió a este síndrome un lugar fijo en los libros de texto médicos de todo el mundo. Las cataratas te quitan el reflejo rojo de la retina; y el soplo en maquinaria te avisa que el conducto arterioso está abierto de par en par. La prevención con la vacuna Triple Viral (SRP) a la madre en la infancia es la única cura.",
    "keyPoints": [
      "Cuando veas: Recién nacido de madre no vacunada/inmigrante sin control + Tríada de Gregg: Sordera neurosensorial + Cataratas congénitas (reflejo rojo ausente) + Cardiopatía (Soplo continuo del Ductus Arterioso Permeable).",
      "Debes pensar en: Síndrome de Rubéola Congénita. Infección del primer trimestre. Es un diagnóstico eminentemente clínico apoyado en la epidemiología del no-vacunado.",
      "Tema: Infecciones Perinatales (TORCH) / Rubéola."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-97",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - NEFROLOGÍA / REUMATOLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Mujer de 28 años, con diagnóstico establecido de Lupus Eritematoso Sistémico (LES) de 4 años de evolución (con afectación articular y cutánea previas, tratada con hidroxicloroquina). Acude a urgencias por la instauración subaguda de edema masivo generalizado (anasarca), el cual afecta cara, región sacra y miembros inferiores hasta las ingles. Relata orina \"muy espumosa\". Laboratorios: Creatinina sérica 0.8 mg/dL (completamente normal), Albúmina sérica de 1.9 g/dL. El parcial de orina muestra: **Proteínas > 500 mg/dL**, con sedimento urinario **inactivo** (ausencia total de glóbulos rojos dismórficos y sin cilindros celulares). La proteinuria en recolección de 24 horas reporta 8.5 gramos (rango nefrótico profundo). Los niveles de complemento (C3 y C4) son normales. Se realiza biopsia renal urgente. Ante la presentación puramente nefrótica sin falla renal ni inflamación glomerular activa, ¿cuál es la clase histológica OBLIGATORIA de Nefritis Lúpica que padece la paciente (Clasificación ISN/RPS)?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Clase II (Nefritis Lúpica Proliferativa Mesangial).",
        "distractorProfile": "mild_disease_class_overlap",
        "incorrectFeedback": "La clase II se presenta con hematuria microscópica aislada y, si presenta proteinuria, esta es casi siempre subnefrótica (leve, < 1 gramo al día). Un síndrome nefrótico masivo de 8.5 gramos es incompatible con una simple afectación mesangial."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Clase III (Nefritis Lúpica Focal).",
        "distractorProfile": "active_nephritic_sediment_class",
        "incorrectFeedback": "La clase III (proliferativa focal) comparte la patogenia destructiva inflamatoria de la clase IV (pero en menos del 50% de los glomérulos). Cursa invariablemente con sedimento activo, hematuria dismórfica e hipertensión, ausentes en la paciente."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Clase IV (Nefritis Lúpica Proliferativa Difusa).",
        "distractorProfile": "severe_nephritic_overlap_trap",
        "incorrectFeedback": "La clase IV es la más grave de todas; destruye el endotelio capilar generando un síndrome predominantemente Nefrítico grave (Falla renal aguda rápida, hematuria glomerular florida, cilindros eritrocitarios y gran consumo de complemento), opuesto a la presentación indolente y nefrótica pura de la viñeta."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Clase V (Nefritis Lúpica Membranosa)."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa la nefritis lúpica membranosa.\n\nLa clave no es la clase IV.\nLa clave es:\nLupus con síndrome nefrótico puro, sedimento inactivo, creatinina y complemento normales = nefritis lúpica clase V (membranosa).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Lupus.\n- Anasarca.\n- Orina espumosa.\n- Proteinuria de 8,5 g.\n- Sedimento inactivo.\n- Creatinina normal.\n- Complemento normal.\n\nEsto corresponde a:\nNefritis lúpica clase V.\n\nRecordemos la clasificación:\n• I y II: mesangial.\n• III y IV: proliferativas, nefríticas.\n• V: membranosa, nefrótica.\n• VI: esclerosante.\n• Clase V: riesgo de trombosis.\n\nPor lo tanto:\nClase V.\n\n¿Por qué la opción D es la respuesta correcta?\nEs la forma nefrótica.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no da nefrótico grave.\n- Opción B: es nefrítica.\n- Opción C: es nefrítica.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Lupus renal = clase IV.\"\nPero el examen exige priorizar:\nEl sedimento.\nEl dato decisivo es:\nSedimento inactivo.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Proteinuria.\n2. Sedimento.\n3. Biopsia.\n4. Clase.\n5. Tratamiento.\n\nPerlas de examen\n✅ Clase V.\n✅ Nefrótico.\n✅ Sedimento inactivo.\n✅ Trombosis.\n✅ Biopsia.\n\nReferencias\n• KDIGO Clinical Practice Guideline for Lupus Nephritis (2024).\n• ISN/RPS Classification of Lupus Nephritis (2018 revision).\n• Harrison. Principios de medicina interna.",
    "correctOptionId": "D",
    "explanation": "La paciente cursa con **Nefritis Lúpica Clase V (Membranosa)**. El riñón lúpico se clasifica en 6 clases histopatológicas que dictan pronósticos y tratamientos radicalmente distintos. La Clase V (Membranosa) tiene una presentación clínica inconfundible y diametralmente opuesta a las clases agresivas: los inmunocomplejos se depositan en el espacio subepitelial (debajo de los podocitos), dañando severamente la barrera de filtración sin reclutar células inflamatorias al espacio intravascular. El resultado clínico es un **Síndrome Nefrótico PURO y florido** (proteinuria masiva > 3.5g, anasarca severa, hipoalbuminemia), pero con **Sedimento urinario inactivo** (sin glóbulos rojos ni cilindros, porque no hay proliferación celular rompiendo el capilar), con función renal (creatinina) típicamente conservada y a menudo con niveles de complemento normales. Requiere inmunosupresión dirigida si la proteinuria no remite, pero tiene un curso de falla renal mucho más lento que las clases proliferativas.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., aquí te evalúan la dicotomía de la nefritis lúpica. Apréndete este contraste dorado:\n\n* **Clase IV (Proliferativa Difusa)**: Es el \"Tiranosaurio Rex\" del Lupus (la más común y más grave, Opción C). El paciente llega hipertenso, con la creatinina alta, los complementos por el piso y orinando sangre (hematuria con cilindros). Requiere Ciclofosfamida o Micofenolato inmediato para no perder el riñón.\n* **Clase V (Membranosa)**: Es el \"Ladrón Silencioso\" (Nuestra paciente, Opción D). No inflama el glomérulo, no orina sangre, no sube la creatinina. Pero deja el filtro abierto de par en par, y la paciente pierde toda su albúmina corporal en el inodoro (9 gramos al día), hinchándose hasta el cuello. La inmunosupresión aquí se ajusta diferente y el pronóstico orgánico agudo es más benigno.",
    "keyPoints": [
      "Cuando veas: Paciente con Lupus Eritematoso Sistémico que hace edema generalizado masivo (Anasarca) + Proteinuria > 3.5 g/día con sedimento \"limpio/inactivo\" (Sin sangre, sin cilindros) + Creatinina y complementos normales.",
      "Debes pensar en: Nefritis Lúpica Clase V (Membranosa pura). (Contraste: Si el paciente hace falla renal aguda, hematuria activa y cilindros hemáticos con hipertensión, el diagnóstico es Clase IV Proliferativa Difusa).",
      "Tema: Glomerulopatías Lúpicas / Reumatología."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-98",
    "university": "UCC",
    "examArea": "PEDIATRÍA - CIRUGÍA / GASTROENTEROLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un escolar de 6 años, hijo de ascendencia asiática, es llevado a la consulta de pediatría por presentar dolor intermitente en el cuadrante superior derecho abdominal, el cual lleva aproximadamente tres meses. Los padres notaron en la última semana que el niño tiene un ligero tinte amarillento en la piel (ictericia escleral leve). Al examen físico, se palpa una masa de consistencia quística, redondeada y dolorosa en el hipocondrio derecho; el signo de Murphy es negativo. Las pruebas hepáticas muestran un patrón predominantemente obstructivo (elevación marcada de GGT y Fosfatasa Alcalina). Ante la presentación de la tríada clásica de esta entidad y la edad del paciente, ¿cuál es la anomalía de la vía biliar subyacente MÁS probable y por qué exige escisión quirúrgica total en lugar de drenaje de la lesión?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Atresia de Vías Biliares extrahepática; requiere cirugía de Kasai para restaurar el flujo biliar y prevenir cirrosis infantil.",
        "distractorProfile": "wrong_age_and_anatomy",
        "incorrectFeedback": "La atresia de vías biliares se presenta EXCLUSIVAMENTE en las primeras 4-8 semanas de vida del neonato con ictericia neonatal prolongada y acolia. Un niño de 6 años ya habría fallecido de cirrosis terminal si tuviera atresia, y esta patología no genera masas palpables dilatadas, sino conductos atrésicos fibrosos imperceptibles."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Colecistitis acalculosa pediátrica severa; exige colecistectomía para evitar perforación y peritonitis biliar secundaria.",
        "distractorProfile": "acute_inflammatory_overlap",
        "incorrectFeedback": "La colecistitis cursa con un dolor agudísimo con signo de Murphy positivo y signos de toxicidad sistémica en el contexto de sepsis o trauma mayor previo, no asumiendo el patrón indolente intermitente de tres meses de evolución y gran masa quística de la viñeta."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Quiste del Colédoco (Quiste biliar tipo I); exige resección completa total por el altísimo riesgo vitalicio de desarrollar colangiocarcinoma en el tejido residual."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Pseudoquiste Pancreático secundario a trauma cerrado; requiere derivación interna hacia el estómago (cistogastrostomía) para descomprimir el conducto.",
        "distractorProfile": "wrong_organ_cyst_trap",
        "incorrectFeedback": "El pseudoquiste ocurre meses después de un trauma abdominal (manubrio de bicicleta) o pancreatitis, causando una masa epigástrica central con niveles de amilasa muy altos; pero rara vez produce ictericia franca con patrón de obstrucción biliar predominante."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía pediátrica porque evalúa el quiste del colédoco y por qué se debe resecar por completo.\n\nLa clave no es drenar el quiste.\nLa clave es:\nNiño con dolor en el hipocondrio derecho, ictericia y masa palpable = quiste del colédoco: resección completa con hepaticoyeyunostomía por el riesgo de colangiocarcinoma.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Niño de 6 años de ascendencia asiática.\n- Dolor intermitente en el hipocondrio derecho por 3 meses.\n- Ictericia leve.\n- Masa quística palpable en el hipocondrio derecho.\n- Patrón colestásico (GGT y fosfatasa alcalina altas).\n\nEsto corresponde a:\nQuiste del colédoco (tipo I de Todani).\n\nRecordemos la enfermedad:\n• Es una dilatación congénita de la vía biliar.\n• Se asocia a una unión anómala del conducto pancreático y el colédoco: el jugo pancreático refluye hacia la vía biliar y la daña.\n• Es más frecuente en mujeres y en población asiática.\n• El tipo I (dilatación del colédoco) es el más común.\n• Complicaciones: colangitis, pancreatitis, cálculos y colangiocarcinoma.\n\nPor lo tanto:\nSe confirma con ecografía y colangiorresonancia, y se hace la resección completa del quiste con hepaticoyeyunostomía en Y de Roux. El drenaje o la derivación sin resección dejan la mucosa enferma, que puede volverse cancerosa.\n\n¿Por qué la opción C es la respuesta correcta?\nLa tríada de dolor, ictericia y masa en un niño indica un quiste del colédoco, y la resección completa elimina el epitelio con riesgo de colangiocarcinoma.\n\n¿Por qué fallan las otras opciones?\n- Opción A (atresia de vías biliares): se presenta en las primeras semanas de vida con ictericia y acolia, no a los 6 años con una masa.\n- Opción B (colecistitis acalculosa): produce dolor agudo con Murphy positivo en pacientes graves, no un cuadro de 3 meses con masa quística.\n- Opción D (seudoquiste pancreático): aparece tras una pancreatitis o un trauma, con masa en el epigastrio y amilasa alta, y rara vez produce ictericia.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Es un quiste benigno: basta con drenarlo.\"\nPero el examen exige priorizar:\nEl riesgo de cáncer del epitelio del quiste.\nEl dato decisivo es:\nTríada de dolor, ictericia y masa en el hipocondrio derecho.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar con la tríada clásica.\n2. Ecografía abdominal.\n3. Colangiorresonancia para clasificar.\n4. Resección completa con hepaticoyeyunostomía en Y de Roux.\n5. Seguimiento a largo plazo.\n\nPerlas de examen\n✅ Tríada: dolor, ictericia y masa (presente en una minoría).\n✅ Más frecuente en mujeres y en población asiática.\n✅ Tipo I de Todani: el más común.\n✅ Tratamiento: resección completa, no drenaje.\n✅ Riesgo principal a largo plazo: colangiocarcinoma.\n\nReferencias\n• Todani T, et al. Classification of congenital biliary cystic disease. Am J Surg (1977).\n• Japanese Study Group on Pancreaticobiliary Maljunction: Clinical practice guidelines (2017).\n• Holcomb y Ashcraft. Cirugía pediátrica.",
    "correctOptionId": "C",
    "explanation": "El niño presenta la tríada clásica y patognomónica del **Quiste del Colédoco**: 1) Dolor abdominal (en cuadrante superior derecho), 2) Ictericia obstructiva intermitente, y 3) Masa palpable en el abdomen derecho. Ocurre predominantemente en la infancia (a menudo en niñas o poblaciones asiáticas). La etiología más frecuente (Tipo I de la clasificación de Todani) es la dilatación quística fusiforme del conducto colédoco extrahepático, frecuentemente asociada a una unión anómala del conducto pancreatobiliar (el jugo pancreático refluye hacia el colédoco, debilitando sus paredes). La regla de oro en el tratamiento del quiste de colédoco no es solo drenarlo o hacerle un \"bypass\"; es **OBLIGATORIA la RESECCIÓN QUIRÚRGICA COMPLETA Y TOTAL** del quiste (seguida de una hepaticoyeyunostomía en Y de Roux). Si se deja tejido del quiste in situ, el paciente tiene un riesgo acumulativo astronómico (hasta el 30% a lo largo de su vida) de desarrollar un **Colangiocarcinoma** (cáncer maligno de vías biliares) altamente letal en la adultez joven.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un escenario muy rentable en los exámenes. La tríada (masa, ictericia, dolor) casi te regala el diagnóstico. ¿Cuál es el error conceptual que evalúan aquí? Que pienses que es un simple \"saco de agua\" que se puede perforar o drenar al intestino para que el paciente se cure. El tejido epitelial que recubre el quiste del colédoco es anormal y sufre inflamación crónica por el reflujo de jugo pancreático. Ese epitelio se displasia y hace un cáncer maligno y silente años después. Por eso, el cirujano pediatra tiene que \"sacar la tubería dañada desde la raíz\" (resecando el quiste por completo) y pegar un trozo nuevo de intestino (yeyuno) al hígado para que la bilis baje limpia.",
    "keyPoints": [
      "Cuando veas: Niño o escolar con dolor abdominal crónico/intermitente + Ictericia + MASA palpable en lado derecho + Ecografía con dilatación fusiforme de la vía biliar.",
      "Debes pensar en: Quiste del Colédoco (Quiste biliar). Cirugía de elección: Escisión o resección total del quiste para EVITAR el desarrollo futuro de Cáncer Biliar (Colangiocarcinoma). Nunca dejar el quiste allí.",
      "Tema: Cirugía Pediátrica / Patología Biliar."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-99",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - TOXICOLOGÍA / CUIDADO INTENSIVO",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un trabajador industrial de 35 años es rescatado por los bomberos de un almacén en llamas, donde se quemaban toneladas de plásticos, alfombras y poliuretano sintético. Ingresa a la sala de reanimación severamente obnubilado, con respiración jadeante (gasping) y convulsiones tonicoclónicas activas. Inmediatamente se asegura la vía aérea y se intuba al paciente, administrando O2 al 100%. Pese a ventilar de forma óptima y mantener una excelente presión arterial de oxígeno (PaO2 250 mmHg), el paciente persiste en estado de coma profundo y choque hemodinámico. Se toman gases **venosos** centrales, los cuales revelan asombrosamente que **la sangre venosa es de un color rojo brillante**, con una saturación venosa central de oxígeno (ScvO2) anormalmente altísima del 92%. El lactato arterial de ingreso está por los cielos (16 mmol/L). Se descarta quemadura de vía aérea mayor. Ante el tóxico asfixiante celular inhalado, ¿cuál es el antídoto INTRAVENOSO OBLIGATORIO que donará un ion de cobalto para capturar el veneno?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Tiosulfato de Sodio y Nitrito de Amilo como única terapia empírica.",
        "distractorProfile": "dangerous_historical_kit_in_smoke_inhalation",
        "incorrectFeedback": "El clásico \"Cyanide Antidote Kit\" de nitritos produce intencionadamente metahemoglobinemia para atrapar el cianuro. Sin embargo, en víctimas de incendios (que asocian intoxicación paralela por monóxido de carbono), causar metahemoglobinemia les arrebatará la poca hemoglobina funcional que les queda, garantizando una muerte por hipoxia anémica."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Azul de Metileno intravenoso a alta concentración para revertir la metahemoglobinemia por fuego.",
        "distractorProfile": "wrong_antidote_mechanism",
        "incorrectFeedback": "El azul de metileno es el antídoto específico de la Metahemoglobinemia (típicamente causada por dapsona, benzocaína o nitritos, donde la sangre luce \"achocolatada\" y el paciente cianótico); no revierte el bloqueo mitocondrial del gas de cianuro."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Hidroxocobalamina (Vitamina B12a) intravenosa administrada de urgencia."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Oxígeno en Cámara Hiperbárica exclusiva para el desplazamiento competitivo del tóxico.",
        "distractorProfile": "carbon_monoxide_overlap_trap",
        "incorrectFeedback": "El oxígeno al 100% y la terapia hiperbárica son los tratamientos de oro para la intoxicación por Monóxido de Carbono (al desplazar la competencia en la hemoglobina). En el cianuro, la hemoglobina transporta perfectamente el oxígeno, por lo que presurizar el ambiente es inútil si la mitocondria sigue inhibida."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa la intoxicación por cianuro.\n\nLa clave no es el azul de metileno.\nLa clave es:\nInhalación de humo de plásticos + coma + lactato muy alto + sangre venosa roja (saturación venosa alta) = cianuro: hidroxocobalamina IV.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Incendio con plásticos.\n- Coma y convulsiones.\n- Choque.\n- PaO2 alta.\n- Sangre venosa roja.\n- ScvO2 de 92 %.\n- Lactato de 16.\n\nEsto corresponde a:\nIntoxicación por cianuro.\n\nRecordemos el manejo:\n• Bloquea la citocromo oxidasa.\n• Las células no usan oxígeno.\n• Lactato mayor de 8 en incendio: sospechar.\n• Hidroxocobalamina: forma cianocobalamina.\n• Evitar nitritos si hay monóxido.\n\nPor lo tanto:\nHidroxocobalamina.\n\n¿Por qué la opción C es la respuesta correcta?\nCaptura el cianuro.\n\n¿Por qué fallan las otras opciones?\n- Opción A: los nitritos empeoran la oxigenación.\n- Opción B: no es metahemoglobina.\n- Opción D: no trata el cianuro.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Incendio = solo monóxido.\"\nPero el examen exige priorizar:\nEl cianuro.\nEl dato decisivo es:\nSangre venosa roja.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Oxígeno.\n2. Lactato.\n3. Hidroxocobalamina.\n4. Soporte.\n5. Vigilar.\n\nPerlas de examen\n✅ Plásticos.\n✅ Lactato.\n✅ Venosa roja.\n✅ Hidroxocobalamina.\n✅ Sin nitritos.\n\nReferencias\n• Goldfrank's Toxicologic Emergencies.\n• Hamad E, et al. Cyanide poisoning in smoke inhalation (2016).\n• Harrison. Principios de medicina interna.",
    "correctOptionId": "C",
    "explanation": "El paciente cursa con una letal **Intoxicación por Cianuro**. El gas de cianuro de hidrógeno (HCN) se libera durante la combustión de plásticos, poliuretano, lana y sedas sintéticas en incendios cerrados. El cianuro es un veneno de asfixia a nivel mitocondrial: bloquea directamente el Complejo IV de la cadena respiratoria (citocromo C oxidasa). Esto significa que **las células pierden la capacidad de utilizar el oxígeno que llega por la sangre**. Como el tejido no extrae oxígeno, la sangre venosa retorna al corazón completamente oxigenada, de ahí el hallazgo patognomónico: **una sangre venosa color \"rojo brillante\" y una Saturación Venosa Central (ScvO2) falsamente altísima (>90%)**, en un paciente que, irónicamente, se está asfixiando y generando ácido láctico masivo (16 mmol/L) por metabolismo anaerobio forzado. La intoxicación por cianuro NO RESPONDE al oxígeno al 100% (porque el problema no es el transporte de oxígeno de los pulmones a la sangre, sino el motor de las células). El antídoto de elección en emergencias es la **Hidroxocobalamina (Vitamina B12a)**, la cual contiene un ion central de cobalto que se une ávidamente al cianuro, formando cianocobalamina (Vitamina B12 inofensiva), la cual es excretada en color rojo intenso por la orina.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un diagnóstico de serie de televisión. A diferencia de la intoxicación por Monóxido de Carbono (que impide que el glóbulo rojo transporte oxígeno y sí responde bien al O2 hiperbárico de la Opción D), el Cianuro paraliza el pulmón de la propia célula (la mitocondria). El paciente respira bien, el oxígeno satura la sangre arterial bien, viaja por los capilares, pero la célula lo rechaza. Por eso la sangre venosa regresa \"sin usar\", dándole a las venas un aspecto de arterias de color rojo fuego vivo. Antiguamente se usaba el Nitrito de Amilo y Tiosulfato (Kit de Eli Lilly, Opción A), pero los nitritos inducen metahemoglobinemia severa, lo cual es fatal en un paciente de incendio que probablemente también haya inhalado monóxido de carbono; hoy en día se prefiere abrumadoramente la Hidroxocobalamina porque neutraliza al cianuro sin afectar la capacidad de transporte de la sangre.",
    "keyPoints": [
      "Cuando veas: Víctima de incendio de plásticos o materiales sintéticos en coma y con choque profundo + Acidosis láctica masiva (> 10 mmol/L) + Dato Pivote: Sangre VENOSA rojo brillante o ScvO2 exageradamente alta (>90%).",
      "Debes pensar en: Intoxicación por Cianuro. La mitocondria está paralizada y no absorbe el oxígeno. El antídoto de rescate vital de primera línea y menor toxicidad es la Hidroxocobalamina.",
      "Tema: Urgencias Toxicológicas / Intoxicación por Cianuro."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-100",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - ENDOCRINOLOGÍA / GASTROENTEROLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un paciente de 62 años es derivado por psiquiatría debido a cambios en el comportamiento y un diagnóstico reciente de pelagra (dermatitis fotosensible, diarrea intermitente y signos de demencia incipiente). Al interrogatorio dirigido en medicina interna, el paciente relata sufrir frecuentemente de episodios abrumadores de rubefacción facial intensa (\"flushing\") que duran minutos, dolor abdominal tipo cólico y sibilancias respiratorias sin antecedentes de asma. Al examen físico se ausculta un soplo pansistólico en el foco tricuspídeo que aumenta con la inspiración (Signo de Carvallo) secundario a insuficiencia de las valvas derechas. Se realiza una ecografía abdominal que confirma metástasis hepáticas múltiples. Con la altísima sospecha de un Tumor Neuroendocrino de íleon distal complicado, ¿cuál es el examen inicial de mayor sensibilidad y especificidad en orina para establecer el diagnóstico bioquímico de este síndrome hormonal?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Niveles de ácido homovanílico (HVA) y ácido vanililmandélico (VMA) en orina de 24 horas.",
        "distractorProfile": "pediatric_neuroendocrine_tumor_marker",
        "incorrectFeedback": "El HVA y el VMA son los metabolitos urinarios clásicos para el diagnóstico de tumores derivados de la cresta neural embrionaria, específicamente el Neuroblastoma en pediatría, no guardando relación metabólica con la vía de la serotonina (triptófano) del carcinoide del adulto."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Cuantificación urinaria de 5-hidroxiindolacético (5-HIAA) en orina de 24 horas."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Medición de metanefrinas fraccionadas libres en orina de 24 horas y catecolaminas totales.",
        "distractorProfile": "pheochromocytoma_marker_confusion",
        "incorrectFeedback": "Las metanefrinas fraccionadas son el gold standard para el diagnóstico bioquímico del Feocromocitoma (tumor secretor de adrenalina/noradrenalina). Un feocromocitoma produce HTA episódica severa, cefalea y diaforesis (\"tormenta simpática\"), careciendo por completo de los estigmas de daño valvular derecho (tricuspídeo) y pelagra del síndrome carcinoide."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Cuantificación de Cromogranina A sérica asociada a niveles altos de Gastrina plasmática.",
        "distractorProfile": "general_vs_specific_marker",
        "incorrectFeedback": "La Cromogranina A es un excelente marcador sérico *general* de carga tumoral para todos los tumores neuroendocrinos, pero es inespecífica (se eleva por inhibidores de bomba de protones, falla renal o atrofia gástrica) y no documenta bioquímicamente la vía metabólica secretora de serotonina patogénica del síndrome clínico actual, lo cual es exclusivo del 5-HIAA. Y la Gastrina alta apuntaría a un Síndrome de Zollinger-Ellison (úlceras pépticas intratables)."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa el síndrome carcinoide.\n\nLa clave no son las metanefrinas.\nLa clave es:\nRubor, diarrea, sibilancias, valvulopatía derecha, pelagra y metástasis hepáticas = síndrome carcinoide: ácido 5-hidroxiindolacético (5-HIAA) en orina de 24 horas.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Pelagra.\n- Rubor.\n- Dolor abdominal.\n- Sibilancias.\n- Insuficiencia tricuspídea.\n- Metástasis hepáticas.\n\nEsto corresponde a:\nSíndrome carcinoide.\n\nRecordemos la enfermedad:\n• Tumor de íleon.\n• Requiere metástasis hepáticas.\n• Serotonina.\n• Gasta triptófano: pelagra.\n• Válvulas derechas.\n• Octreotide.\n\nPor lo tanto:\n5-HIAA.\n\n¿Por qué la opción B es la respuesta correcta?\nEs el metabolito de la serotonina.\n\n¿Por qué fallan las otras opciones?\n- Opción A: es neuroblastoma.\n- Opción C: es feocromocitoma.\n- Opción D: no es específico.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Rubor = feocromocitoma.\"\nPero el examen exige priorizar:\nLa serotonina.\nEl dato decisivo es:\nPelagra.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. 5-HIAA.\n3. Imagen.\n4. Octreotide.\n5. Cirugía.\n\nPerlas de examen\n✅ Rubor.\n✅ Pelagra.\n✅ Válvulas derechas.\n✅ 5-HIAA.\n✅ Octreotide.\n\nReferencias\n• ENETS Consensus Guidelines for Neuroendocrine Tumors (2023).\n• NANETS Guidelines (2017).\n• Harrison. Principios de medicina interna.",
    "correctOptionId": "B",
    "explanation": "El paciente cursa con el inconfundible **Síndrome Carcinoide**, una tormenta hormonal inducida por tumores neuroendocrinos (frecuentemente del íleon terminal o apéndice) que han generado metástasis al hígado. Fisiopatológicamente, las sustancias vasoactivas del tumor (predominantemente la **Serotonina**) suelen ser inactivadas por el hígado sano (\"efecto de primer paso\"). Sin embargo, cuando el tumor \"hace metástasis en el hígado\", la serotonina y bradicininas se vierten directamente a la circulación sistémica. La serotonina genera el \"Flushing\" cutáneo, la diarrea y destruye progresivamente las válvulas del lado derecho del corazón (causando fibrosis retráctil e Insuficiencia Tricuspídea/Pulmonar). El hallazgo de Pelagra (Dermatitis, Diarrea, Demencia) ocurre porque el tumor maligno roba y secuestra masivamente las reservas de Triptófano del cuerpo para fabricar serotonina, agotando los niveles de niacina (Vitamina B3). El diagnóstico de oro innegable, con sensibilidad >90%, se hace recolectando la orina del paciente por 24 horas para medir el metabolito final de la serotonina: el **Ácido 5-Hidroxiindolacético (5-HIAA)**. (El tratamiento de los síntomas son los análogos de la somatostatina, como el Octreotide).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un remate con clase para tu examen. En medicina interna, los \"tumores que sudan hormonas\" se confirman buscando la \"ceniza en la orina\", no el fuego en la sangre. Como la serotonina oscila salvajemente a lo largo del día, medirla en un examen de sangre no sirve. Pones al paciente a orinar por un día entero y la acumulación del desecho metabólico del tumor (el Ácido 5-Hidroxiindolacético, 5-HIAA) estará astronómicamente alta (Opción B). Fíjate en los distractores para que no caigas en la trampa: Si midieras Ácido Homovanílico (HVA) o VMA (Opción A), estarías buscando un Neuroblastoma (común en pediatría). Si pidieras Metanefrinas en orina (Opción C), estarías buscando el peligroso Feocromocitoma (el cual produciría HTA maligna y diaforesis, no daño de la tricúspide ni pelagra). La Cromogranina A (Opción D) es el marcador sérico tumoral que te confirma un tumor neuroendocrino en general, pero NO te hace el diagnóstico específico del \"Síndrome\" secretor de serotonina ni mide el estado actual de la tormenta metabólica como lo hace el 5-HIAA. ¡Con esto cerramos con broche de oro!",
    "keyPoints": [
      "Cuando veas: Rubefacción facial (Flushing) + Diarrea + Sibilancias + Afectación de las válvulas DERECHAS del corazón (Tricúspide y Pulmonar) + Pelagra (Dermatitis/Demencia) por déficit de Triptófano/Niacina secundario al consumo tumoral.",
      "Debes pensar en: Síndrome Carcinoide. Ocurre casi exclusivamente cuando el tumor neuroendocrino primario de intestino hace metástasis al hígado. Diagnóstico bioquímico absoluto: 5-HIAA en orina de 24 horas.",
      "Tema: Urgencias Oncológicas / Tumores Neuroendocrinos."
    ]
  }
];
