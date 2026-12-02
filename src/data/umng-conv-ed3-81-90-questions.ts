import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UMNG — Edición #3 (Simulacro 3) · Preguntas #81–#90.
 */
export const UMNG_CONV_ED3_81_90_QUESTIONS: TrainingQuestion[] = [
  {
    "id": "umng-conv-ed3-81",
    "university": "UMNG",
    "examArea": "PEDIATRÍA",
    "topic": "CARDIOLOGÍA - URGENCIAS",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un lactante masculino de 14 días de vida es traído a urgencias en brazos de su madre, quien refiere que el niño dejó de comer ayer y hoy \"no despierta y está muy pálido\". El neonato había sido dado de alta a los 2 días de nacido sin aparentes complicaciones. Al ingreso a reanimación: el niño luce grisáceo, cenizo, con cianosis distal, letárgico, con respiración jadeante (gasping). FC 180 lpm. Llama poderosamente la atención que los pulsos braquiales y radiales se palpan saltones (fuertes), pero los pulsos femorales y pedios son ABSOLUTAMENTE INAUDIBLES Y NO PALPABLES. El llenado capilar en extremidades inferiores es > 5 segundos y las piernas están frías como el hielo. Los gases arteriales reportan un pH de 7.05, HCO3 de 8 mEq/L (Acidosis metabólica láctica extrema). ¿Cuál es la entidad anatómica responsable de este choque cardiogénico súbito al cerrarse el conducto arterioso y cuál es la infusión salvavidas?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Tetralogía de Fallot / Betabloqueadores y posición genupectoral.",
        "incorrectFeedback": "El Fallot da crisis de cianosis (tet spells) al llorar, pero los pulsos son simétricos en los 4 miembros porque no hay un obstáculo mecánico en el arco aórtico."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Coartación de la Aorta severa (ductus-dependiente) / Infusión de Prostaglandina E1 (Alprostadil)."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Transposición de las Grandes Arterias / Oxígeno al 100% y cierre del ductus con Indometacina.",
        "incorrectFeedback": "En la Transposición de Grandes Arterias (visto antes), la Prostaglandina también salva la vida, PERO la clínica es cianosis profunda generalizada desde las primeras horas de vida sin disociación de pulsos arriba/abajo."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Sepsis neonatal tardía por Streptococcus agalactiae / Ampicilina y Cefotaxima inmediatas.",
        "incorrectFeedback": "Una sepsis neonatal causaría choque distributivo con pulsos débiles generalizados o saltones en todo el cuerpo, pero no una \"amputación\" de pulsos exclusivamente de la cintura para abajo."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cardiología pediátrica porque evalúa la coartación de aorta que depende del ductus.\n\nLa clave no es pensar en una sepsis.\nLa clave es:\nNeonato de 1-3 semanas en choque + pulsos fuertes en los brazos y ausentes en las piernas + acidosis grave = coartación de aorta crítica al cerrarse el ductus: prostaglandina E1 (alprostadil) de inmediato.\n\n¿Qué está ocurriendo realmente?\nEl neonato presenta:\n- 14 días de vida, alta a los 2 días sin problemas.\n- Dejó de comer y hoy está letárgico y pálido.\n- Piel gris, cianosis distal y respiración jadeante.\n- Frecuencia de 180.\n- Pulsos fuertes en los brazos y ausentes en las piernas.\n- Piernas frías con llenado capilar de más de 5 segundos.\n- pH 7,05 y bicarbonato de 8.\n\nEsto corresponde a:\nCoartación de aorta crítica con cierre del ductus.\n\nRecordemos la fisiopatología:\n• En la coartación la aorta está estrecha después de la salida de la subclavia izquierda.\n• En el recién nacido, el ductus arterioso lleva sangre a la parte baja del cuerpo.\n• Al cerrarse el ductus (días a semanas), las piernas y los órganos del abdomen quedan sin sangre.\n• Aparecen choque, acidosis láctica y falla de órganos.\n• La prostaglandina E1 mantiene abierto el ductus.\n\nPor lo tanto:\nSe inicia prostaglandina E1 en infusión de inmediato, se da soporte (ventilación si hay apnea, inotrópicos, corrección de la acidosis) y se lleva a cirugía cardiovascular para reparar la coartación. Se vigila la apnea, un efecto adverso de la prostaglandina.\n\n¿Por qué la opción B es la respuesta correcta?\nLa diferencia de pulsos entre brazos y piernas con choque al cerrarse el ductus indica coartación crítica, y la prostaglandina reabre el ductus.\n\n¿Por qué fallan las otras opciones?\n- Opción A (tetralogía de Fallot): produce cianosis con pulsos simétricos.\n- Opción C (transposición de grandes arterias): produce cianosis grave desde el nacimiento, y la indometacina cerraría el ductus.\n- Opción D (sepsis): produciría pulsos débiles en todo el cuerpo.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Neonato en choque = sepsis.\"\nPero el examen exige priorizar:\nLa diferencia de pulsos.\nEl dato decisivo es:\nPulsos fuertes en los brazos y ausentes en las piernas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Palpar los pulsos de los cuatro miembros en todo neonato.\n2. Diferencia de pulsos con choque: sospechar coartación.\n3. Prostaglandina E1 de inmediato.\n4. Soporte y vigilancia de apnea.\n5. Ecocardiograma y cirugía.\n\nPerlas de examen\n✅ Pulsos femorales ausentes o débiles.\n✅ Choque al cerrarse el ductus (1-3 semanas).\n✅ Tratamiento inicial: prostaglandina E1.\n✅ Efecto adverso: apnea.\n✅ Asociación: síndrome de Turner y válvula aórtica bicúspide.\n\nReferencias\n• AHA Scientific Statement: Neonatal Cardiac Emergencies.\n• Park. Cardiología pediátrica.\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Coartación Aórtica Crítica (Circulación sistémica ductus-dependiente).\r\n\r\nDato decisivo: Neonato sano que se choca súbitamente en la segunda semana de vida + Disociación de pulsos (Pulsos fuertes arriba, ausentes abajo) + Miembros inferiores isquémicos/fríos + Acidosis láctica profunda.\r\n\r\nPrincipio clínico evaluado: El comportamiento hemodinámico de las cardiopatías congénitas cuando se cierra fisiológicamente el Conducto Arterioso.\n\nEn la Coartación de la Aorta Severa, hay un \"ahorcamiento\" u oclusión casi total de la aorta torácica descendente (justo donde se inserta el conducto arterioso). Mientras el bebé estuvo en la barriga y en sus primeros días de vida, el Conducto Arterioso (Ductus) estaba ABIERTO. La sangre pasaba de la arteria pulmonar hacia la aorta descendente a través de este ductus, saltándose el estrangulamiento de la aorta y nutriendo perfectamente las piernas y el abdomen. El niño es dado de alta viéndose sano. Pero hacia el día 10-14, el ductus se cierra naturalmente. Al cerrarse la única puerta de desvío, la sangre choca contra el muro de la aorta coartada. Ni una gota de sangre pasa a la mitad inferior del cuerpo. Los riñones, el intestino y las piernas mueren por isquemia (por eso la acidosis láctica brutal y la falta de pulsos femorales). La única forma de revivirlo es reabrir la puerta de desvío de emergencia: Infusión intravenosa de Prostaglandina E1 (Alprostadil). Esto dilata y abre el conducto arterioso en minutos, devolviendo el flujo de sangre a los riñones y salvando su vida hasta que pueda ir a cirugía cardiovascular.\n\n**Trampa del examen:** El fantasma de la Sepsis: Llega un niño gris, frío y acidótico. Todo el mundo asume \"Sepsis fulminante\" y pide antibióticos a gritos (Opción D). En neonatología, el choque que aparece exactamente en la segunda semana de vida (cuando el ductus se cierra anatómicamente) ES UNA CARDIOPATÍA DUCTUS-DEPENDIENTE hasta demostrar lo contrario. Toca siempre los pulsos femorales.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., este bebé se fue hermoso a la casa porque su corazón tenía una tubería de escape instalada de fábrica (el ductus). Por desgracia, la naturaleza ordenó que esa tubería de escape se cerrara a los 10 días de nacido para volverlo un \"niño normal\". Al cerrarse la tubería, la sangre se estrelló contra una pared de ladrillos en su aorta. El cerebro y los brazos del niño reciben sangre a tanta presión que los pulsos del brazo casi te rebotan el dedo. Pero de la cintura para abajo, el niño está muerto. Sus riñones se asfixiaron, su intestino se paralizó y sus piernas están frías como mármol. El ácido láctico está friendo sus células. Prepara una bomba de Prostaglandina a la velocidad de la luz; la tubería se aflojará, el ductus se abrirá, y la vida volverá a las piernas del bebé.",
    "keyPoints": [
      "Lactante (2 semanas de vida) + Choque súbito + Pulsos Femorales AUSENTES + Pulsos Radiales presentes = Coartación Aórtica Crítica.",
      "Manejo Médico Salvavidas: PROSTAGLANDINA E1 (PGE1) para reabrir el Conducto Arterioso."
    ]
  },
  {
    "id": "umng-conv-ed3-82",
    "university": "UMNG",
    "examArea": "TRAUMA",
    "topic": "MEDICINA TRANSFUSIONAL - UCI",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un hombre de 30 años ingresa en estado de choque hemorrágico grado IV tras sufrir un accidente por mina antipersonal en zona de conflicto, sufriendo amputación traumática de ambas extremidades inferiores. En urgencias y quirófano se activa el Protocolo de Transfusión Masiva (PTM). A lo largo de las siguientes 4 horas, el paciente recibe un total de 12 unidades de Glóbulos Rojos Empaquetados, 12 unidades de Plasma Fresco Congelado y 2 pools de Plaquetas. A su llegada a la UCI, el paciente se encuentra intubado, pero el monitor cardíaco empieza a mostrar una marcada prolongación del intervalo QT. Simultáneamente, la presión arterial, que se había estabilizado, cae bruscamente a 70/40 mmHg y el paciente desarrolla fasciculaciones musculares finas seguidas de tetania carpopedal (visible en las manos) y un episodio de laringoespasmo. ¿Cuál es el trastorno metabólico iatrogénico letal más probable desencadenado por el PTM y cuál es el tratamiento específico?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Hiperpotasemia por lisis de glóbulos rojos viejos / Insulina más Dextrosa.",
        "incorrectFeedback": "La hiperkalemia SÍ ocurre en transfusiones masivas (los glóbulos rojos guardados botan potasio), PERO daría ondas T picudas, QRS ancho y parálisis flácida/arritmias, no tetania muscular (calambres), laringoespasmo ni QT prolongado (la hiperkalemia acorta el QT)."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Toxicidad por citrato que genera Hipocalcemia Ionizada severa / Gluconato o Cloruro de Calcio intravenoso."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Hipomagnesemia por dilución masiva / Sulfato de Magnesio intravenoso.",
        "incorrectFeedback": "La hipomagnesemia puede coexistir, pero la clínica clásica de espasmo laringeo, tetania pos-transfusional y choque cardiogénico apunta directamente al secuestro cálcico agudo."
      },
      {
        "id": "D",
        "label": "D",
        "text": "TRALI (Lesión pulmonar aguda producida por transfusión) / PEEP alto en el ventilador y diuréticos.",
        "incorrectFeedback": "El TRALI es un edema pulmonar no cardiogénico causado por anticuerpos en el plasma donado. Daría hipoxia pura (\"pulmón blanco\") con presión normal o baja, pero NO explica el QT prolongado en el monitor ni las manos retorcidas en tetania."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de trauma y medicina transfusional porque evalúa la hipocalcemia por citrato en la transfusión masiva.\n\nLa clave no es pensar en hiperpotasemia.\nLa clave es:\nTransfusión masiva + QT prolongado + hipotensión + tetania y laringoespasmo = hipocalcemia por el citrato de los hemoderivados: gluconato o cloruro de calcio IV.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 30 años con amputación traumática de ambas piernas por mina.\n- Choque hemorrágico grado IV.\n- 12 unidades de glóbulos rojos, 12 de plasma y 2 de plaquetas en 4 horas.\n- QT prolongado en el monitor.\n- Caída de la presión a 70/40.\n- Fasciculaciones, tetania en las manos y laringoespasmo.\n\nEsto corresponde a:\nHipocalcemia ionizada grave por toxicidad del citrato.\n\nRecordemos la fisiopatología:\n• Los hemoderivados contienen citrato como anticoagulante.\n• El citrato se une al calcio de la sangre.\n• Normalmente el hígado lo metaboliza rápido, pero en el choque y con grandes volúmenes se acumula.\n• El calcio bajo produce QT prolongado, hipotensión, depresión del corazón, tetania y laringoespasmo.\n• El calcio también es necesario para la coagulación.\n• Es parte del \"diamante letal\" del trauma: hipotermia, acidosis, coagulopatía e hipocalcemia.\n\nPor lo tanto:\nSe administra cloruro de calcio (por vía central) o gluconato de calcio IV, se mide el calcio ionizado con frecuencia durante la transfusión masiva y se corrigen la hipotermia, la acidosis y la coagulopatía.\n\n¿Por qué la opción B es la respuesta correcta?\nEl citrato de la transfusión masiva disminuye el calcio ionizado, lo que explica el QT largo, la hipotensión y la tetania.\n\n¿Por qué fallan las otras opciones?\n- Opción A (hiperpotasemia): produciría ondas T picudas y QRS ancho, no tetania.\n- Opción C (hipomagnesemia): puede coexistir, pero no explica todo el cuadro.\n- Opción D (TRALI): produce hipoxemia con infiltrados, no tetania.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Transfusión masiva = hiperpotasemia.\"\nPero el examen exige priorizar:\nLos signos de hipocalcemia.\nEl dato decisivo es:\nTetania, laringoespasmo y QT prolongado tras 12 unidades.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Activar el protocolo de transfusión masiva.\n2. Medir el calcio ionizado con frecuencia.\n3. Reponer el calcio IV.\n4. Corregir hipotermia y acidosis.\n5. Controlar la fuente del sangrado.\n\nPerlas de examen\n✅ Citrato: se une al calcio.\n✅ Hipocalcemia: QT largo, hipotensión y tetania.\n✅ Tratamiento: cloruro o gluconato de calcio.\n✅ Diamante letal: hipotermia, acidosis, coagulopatía e hipocalcemia.\n✅ Relación de transfusión 1:1:1.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición.\n• European guideline on management of major bleeding and coagulopathy following trauma (2023).\n• AABB: Technical Manual.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Hipocalcemia severa por Toxicidad por Citrato (Complicación de Transfusión Masiva).\r\n\r\nDato decisivo: Antecedente de > 10 unidades de sangre/plasma en corto tiempo + Prolongación del QT + Hipotensión y Tetania (Espasmos musculares/laringoespasmo).\r\n\r\nPrincipio clínico evaluado: El metabolismo hepático del citrato y su propiedad quelante del calcio ionizado en reanimaciones hemorrágicas exanguinantes.\n\nPara que la sangre donada no se coagule dentro de la bolsa plástica de donación, los bancos de sangre le añaden Citrato. El citrato actúa atrapando (quelando) el calcio de la sangre en la bolsa. Cuando tú le transfundes 1 o 2 bolsas a un paciente, su hígado metaboliza ese citrato en 5 minutos sin problema. Pero si tú le metes 12 a 24 bolsas de sangre y plasma de golpe, el hígado se \"atora\" y se rinde (y peor aún, si el paciente está en choque e hipotérmico, el hígado no funciona). Ese exceso masivo de Citrato se riega por la sangre del paciente y literalmente secuestra y atrapa todo el Calcio Ionizado libre que tenía el paciente en sus venas. Resultado: Hipocalcemia Aguda Fulminante. El corazón se queda sin fuerza (choque hipotensivo) y el QT se alarga peligrosamente. Los nervios se enloquecen (tetania, espasmo carpopedal, laringoespasmo). El tratamiento preventivo y curativo obligatorio en protocolos de transfusión masiva es la infusión reglamentada de Calcio Intravenoso (Gluconato o Cloruro de Calcio) por cada cierta cantidad de bolsas transfundidas.\n\n**Trampa del examen:** Olvidar los químicos de la bolsa de sangre: Sangre no es solo sangre; es sangre mezclada con conservantes. La triada letal fisiológica de la transfusión masiva es: Hipotermia (sangre fría), Hiperkalemia (sangre vieja) y Hipocalcemia (citrato).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., le metiste 24 bolsas de líquidos fríos a un soldado con las piernas destrozadas. Le curaste la anemia y le repusiste los factores de coagulación, ¡Bravo! Pero con cada bolsa de sangre, le inyectaste una dosis enorme de ácido cítrico diseñado para secuestrar calcio. El hígado del soldado está paralizado por el choque, así que el citrato nadó libremente y se \"comió\" todo el Calcio Ionizado (el calcio útil) de su cuerpo. Sin calcio, el ventrículo del corazón no tiene fuerza para contraerse y los músculos se acalambran hasta ahogarlo. A este paciente no le falta adrenalina, le falta el mineral básico de la vida. Ponle dos ampollas de Calcio por su catéter central y verás cómo el QT del monitor se acorta y la presión sube solita.",
    "keyPoints": [
      "Transfusión Masiva (> 10 unidades en 24h) + Prolongación de QT + Hipotensión/Tetania = Hipocalcemia por Toxicidad por Citrato.",
      "Tratamiento/Profilaxis: Gluconato o Cloruro de Calcio IV."
    ]
  },
  {
    "id": "umng-conv-ed3-83",
    "university": "UMNG",
    "examArea": "GINECOLOGÍA",
    "topic": "ENFERMEDADES INFECCIOSAS",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Una joven de 22 años asiste a urgencias ginecológicas quejándose de dolor en el cuadrante superior derecho del abdomen (hipocondrio derecho), tipo pleurítico (empeora al respirar profundo). Refiere además dolor pélvico sordo bilateral, fiebre de 38.3°C y flujo vaginal amarillento desde hace una semana. Al examen físico, usted encuentra dolor a la movilización del cérvix y anexos dolorosos. Usted sospecha una enfermedad pélvica inflamatoria (EPI). A la exploración abdominal, el signo de Murphy es negativo, y una ecografía de hígado y vías biliares reporta que \"la vesícula biliar está normal, de paredes finas y sin cálculos\", pero el radiólogo menciona la presencia de líquido libre escaso perihepático. Si a esta paciente se le realizara una laparoscopia diagnóstica en este momento, ¿qué hallazgo anatómico patognomónico confirmaría el síndrome específico que padece?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Lesiones en \"quemadura de pólvora\" o achocolatadas diseminadas en el peritoneo visceral y fondo de saco de Douglas.",
        "incorrectFeedback": "Las lesiones \"en quemadura de pólvora\" (implantes oscuros) son la firma visual laparoscópica de la Endometriosis pélvica, que da dolor pélvico crónico (dismenorrea severa) e infertilidad, no un cuadro febril agudo purulento con dolor subcostal derecho."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Presencia de adherencias fibrosas delgadas, descritas como \"cuerdas de violín\", entre la cápsula anterior del hígado y el peritoneo parietal diafragmático."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Múltiples granulomas blanquecinos caseificantes salpicando la cápsula de Glisson y el peritoneo pélvico.",
        "incorrectFeedback": "Los granulomas en la cápsula hepática y peritoneo son típicos de la Tuberculosis Peritoneal (\"siembra de mijo\"), una patología crónica de pérdida de peso con ascitis ascítica linfocitaria, no un cuadro de EPI aguda de 7 días."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Absceso tubo-ovárico gigante roto en la fosa ilíaca derecha con pus franco.",
        "incorrectFeedback": "Un absceso tubo-ovárico roto es el peor escenario de una EPI y causaría un abdomen agudo severo (peritonitis franca purulenta con choque séptico), pero no explica por qué el dolor agudo e inicial principal es el hipocondrio derecho imitando colecistitis (perihepatitis)."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ginecología porque evalúa el síndrome de Fitz-Hugh-Curtis.\n\nLa clave no es pensar en endometriosis.\nLa clave es:\nEnfermedad pélvica inflamatoria + dolor en el hipocondrio derecho con vesícula normal = perihepatitis (Fitz-Hugh-Curtis): adherencias en cuerda de violín entre el hígado y el diafragma.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 22 años.\n- Dolor pélvico y fiebre.\n- Flujo amarillento.\n- Dolor cervical.\n- Dolor pleurítico en el hipocondrio derecho.\n- Vesícula normal.\n\nEsto corresponde a:\nSíndrome de Fitz-Hugh-Curtis.\n\nRecordemos la enfermedad:\n• Complicación de la enfermedad pélvica inflamatoria.\n• Gérmenes: clamidia y gonococo.\n• Inflamación de la cápsula del hígado.\n• Adherencias en cuerda de violín.\n• Tratamiento: el de la enfermedad pélvica.\n\nPor lo tanto:\nSe trata la enfermedad pélvica inflamatoria.\n\n¿Por qué la opción B es la respuesta correcta?\nEs el hallazgo característico.\n\n¿Por qué fallan las otras opciones?\n- Opción A (quemadura de pólvora): endometriosis.\n- Opción C (granulomas): tuberculosis.\n- Opción D (absceso roto): no corresponde.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Dolor en hipocondrio = vesícula.\"\nPero el examen exige priorizar:\nEl contexto ginecológico.\nEl dato decisivo es:\nVesícula normal con enfermedad pélvica.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer.\n2. Descartar vesícula.\n3. Tratar la enfermedad pélvica.\n4. Tratar a la pareja.\n5. Seguimiento.\n\nPerlas de examen\n✅ Cuerdas de violín.\n✅ Clamidia.\n✅ Perihepatitis.\n✅ Vesícula normal.\n✅ Tratar la pareja.\n\nReferencias\n• CDC: Sexually Transmitted Infections Treatment Guidelines (2021), Pelvic Inflammatory Disease.\n• Berek y Novak. Ginecología.\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Síndrome de Fitz-Hugh-Curtis (Perihepatitis gonocócica/clamidial).\r\n\r\nDato decisivo: Paciente joven con Enfermedad Pélvica Inflamatoria (EPI: dolor pélvico, fiebre, flujo) + Dolor pleurítico en HIPOCONDRIO DERECHO + Ecografía de vesícula estrictamente NORMAL.\r\n\r\nPrincipio clínico evaluado: La migración anatómica de la infección de transmisión sexual desde las trompas de Falopio hacia la cápsula del hígado (Síndrome de Fitz-Hugh-Curtis).\n\nLas bacterias causantes de la EPI (clásicamente Chlamydia trachomatis y Neisseria gonorrhoeae) no siempre se quedan en la pelvis. Frecuentemente, el exudado purulento de las trompas gotea por el lado derecho del abdomen (corredera parietocólica derecha) y viaja hacia arriba hasta llegar a la cápsula externa del hígado (Cápsula de Glisson). Esta infección inflama el \"techo\" del hígado y el diafragma (Perihepatitis). Al cicatrizar y formarse fibrina, se crean puentes delgados de cicatrización que unen la cápsula del hígado con la pared del abdomen anterior. Cuando metes la cámara de laparoscopia, ves literalmente unas bandas de tejido blanco tensionadas que parecen las \"cuerdas de un violín\" (Violin string adhesions). Esto causa un dolor que simula a la perfección un cólico biliar (y muchos terminan sacando vesículas sanas por error). Es el famoso Síndrome de Fitz-Hugh-Curtis.\n\n**Trampa del examen:** Manejo de colecistitis falso: El examinador adora la trampa anatómica: mujer fértil + dolor en hipocondrio derecho + fiebre. Si marcas \"Manejo con Colecistectomía\" te crucifican. La clave es el dolor a la movilización del cuello uterino (signo del candelabro positivo) que dicta que la matriz está infectada y la bacteria subió.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., los ginecólogos saben que la infección de la pelvis no respeta fronteras. Las Trompas de Falopio abiertas riegan pus cargado de Clamidia directo al peritoneo. Esa sopa tóxica viaja por los surcos del abdomen hacia arriba buscando el diafragma y termina bañando al hígado por fuera. El hígado, al defenderse, lanza hilos de fibrina hacia el peritoneo creando telarañas gruesas. Cuando la joven respira profundo, el pulmón empuja al diafragma, estas \"cuerdas de violín\" se estiran y le jalan la cápsula del hígado, causándole un dolor punzante terrible. Dale Ceftriaxona intramuscular y Doxiciclina por 14 días. Las bacterias morirán y le salvarás de una cirugía de vesícula inútil.",
    "keyPoints": [
      "Mujer joven con Enfermedad Pélvica Inflamatoria (EPI) + Dolor en Hipocondrio Derecho = Síndrome de Fitz-Hugh-Curtis (Perihepatitis por Chlamydia o Gonorrea).",
      "Vesícula Biliar: Sana (Eco Normal).",
      "Hallazgo patognomónico laparoscópico: Adherencias en \"Cuerdas de Violín\" entre el hígado y el diafragma."
    ]
  },
  {
    "id": "umng-conv-ed3-84",
    "university": "UMNG",
    "examArea": "PEDIATRÍA",
    "topic": "NEUROLOGÍA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un lactante de 6 meses de edad es traído a la consulta de neurología pediátrica por sus padres, quienes están aterrados porque han notado que el bebé presenta episodios diarios extraños, especialmente justo después de despertarse. Los padres describen que el niño bruscamente \"flexiona la cabeza hacia el pecho, encoge los brazos hacia adelante como si fuera a dar un abrazo y dobla las piernas sobre la barriga\". Este movimiento brusco en contracción dura apenas 1 a 2 segundos, pero se repite en racimos (clústeres) de 10 a 20 veces seguidas. Además, comentan que en los últimos dos meses el bebé \"dejó de sonreír y ya no sostiene la cabeza como antes\" (regresión del desarrollo psicomotor). Usted solicita un Electroencefalograma (EEG). ¿Cuál es el nombre de este síndrome epiléptico, el hallazgo patognomónico que espera ver en el EEG, y el tratamiento de primera línea avalado?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Ausencias infantiles / Complejos de punta-onda a 3 Hz / Etosuximida oral.",
        "incorrectFeedback": "Las ausencias (Pequeño mal) inician en la edad escolar (4 a 10 años). El niño se queda \"mirando al vacío\" por 10 segundos y luego sigue su actividad normal, sin regresión mental severa ni espasmos en flexión. Su EEG típico es la espiga-onda lenta a 3 Hz."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Síndrome de West (Espasmos infantiles) / Hipsarritmia / Hormona Adrenocorticotropa (ACTH) o Vigabatrina."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Síndrome de Dravet / Actividad paroxística rápida generalizada / Ácido Valproico.",
        "incorrectFeedback": "El Síndrome de Dravet es una epilepsia mioclónica severa de la infancia (gen SCN1A), inicia en el primer año de vida, pero se caracteriza clásicamente por convulsiones focales o generalizadas inducidas por FIEBRE muy prolongadas, progresando a múltiples tipos de crisis, pero el patrón clásico de EEG no es la hipsarritmia."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Convulsiones febriles complejas / Lentificación difusa generalizada / Diazepam rectal.",
        "incorrectFeedback": "Las convulsiones febriles se asocian a picos de temperatura, son generalizadas simples en el 90% de los casos y el niño no sufre regresión mental."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurología pediátrica porque evalúa el síndrome de West.\n\nLa clave no es pensar en ausencias ni en convulsiones febriles.\nLa clave es:\nLactante de 3-12 meses con espasmos en flexión en racimos al despertar + regresión del desarrollo + hipsarritmia en el EEG = síndrome de West: ACTH o vigabatrina.\n\n¿Qué está ocurriendo realmente?\nEl lactante presenta:\n- 6 meses de edad.\n- Episodios diarios al despertar.\n- Flexión brusca de la cabeza, los brazos y las piernas de 1-2 segundos.\n- Episodios en racimos de 10-20.\n- Dejó de sonreír y perdió el control de la cabeza.\n\nEsto corresponde a:\nSíndrome de West (espasmos infantiles).\n\nRecordemos el síndrome:\n• Tríada: espasmos infantiles, regresión del desarrollo e hipsarritmia.\n• Hipsarritmia: EEG desorganizado con ondas lentas de gran amplitud y puntas múltiples.\n• Edad típica: 3 a 12 meses.\n• Causas: esclerosis tuberosa, malformaciones, lesiones perinatales, alteraciones genéticas.\n• Mientras más rápido se trata, mejor el pronóstico del desarrollo.\n\nPor lo tanto:\nSe inicia ACTH o corticoides orales en dosis altas, o vigabatrina (de elección en la esclerosis tuberosa). Se buscan la causa con resonancia, examen de la piel con lámpara de Wood y estudios genéticos y metabólicos.\n\n¿Por qué la opción B es la respuesta correcta?\nLos espasmos en racimos con regresión del desarrollo y la hipsarritmia definen el síndrome de West, que se trata con ACTH o vigabatrina.\n\n¿Por qué fallan las otras opciones?\n- Opción A (ausencias): aparecen en la edad escolar con punta-onda de 3 Hz.\n- Opción C (Dravet): produce convulsiones prolongadas con fiebre.\n- Opción D (convulsiones febriles): se asocian a fiebre y no producen regresión.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Movimientos bruscos en un bebé = cólicos o reflejo de Moro.\"\nPero el examen exige priorizar:\nLos racimos y la regresión del desarrollo.\nEl dato decisivo es:\nEspasmos en racimos al despertar con pérdida de logros.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer los espasmos en racimos.\n2. EEG urgente.\n3. Hipsarritmia: iniciar tratamiento rápido.\n4. ACTH, corticoides o vigabatrina.\n5. Buscar la causa.\n\nPerlas de examen\n✅ Tríada: espasmos, regresión e hipsarritmia.\n✅ Edad: 3 a 12 meses.\n✅ Tratamiento: ACTH o vigabatrina.\n✅ Esclerosis tuberosa: vigabatrina.\n✅ Tratamiento temprano: mejor desarrollo.\n\nReferencias\n• ILAE: Classification and definition of epilepsy syndromes with onset in neonates and infants (2022).\n• American Academy of Neurology/Child Neurology Society: Evidence-based guideline update on medical treatment of infantile spasms (2012).\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Síndrome de West (Espasmos Infantiles).\r\n\r\nDato decisivo: Tríada del Síndrome de West: Espasmos infantiles en clúster (típicamente al despertar, en \"navaja de bolsillo\" o \"abrazo\") + Regresión del Desarrollo Psicomotor (deja de sonreír/sostener cabeza) + Edad clásica (alrededor de los 6 meses).\r\n\r\nPrincipio clínico evaluado: El síndrome epiléptico infantil más devastador y su hallazgo electroencefalográfico caótico único que exige un tratamiento agresivo rápido.\n\nEl Síndrome de West es una emergencia neurológica catastrófica de la lactancia. El cerebro entra en una \"tormenta eléctrica constante\" que borra todo el aprendizaje previo del bebé. Los espasmos en flexión (como si el niño se encogiera por un dolor de estómago o quisiera abrazar algo) ocurren en ráfagas. Si le pones los electrodos en la cabeza al bebé (EEG), en lugar de ver olas ordenadas, verás una maraña caótica, gigante, desordenada y monstruosa de picos lentos y altos en todas las direcciones que carece de cualquier patrón. Esto se llama HIPSARRITMIA (\"arritmia de montaña\"). Es la firma del Síndrome de West. El tratamiento no es con anticonvulsivantes comunes. Debes \"resetear\" el cerebro inyectándole ACTH (Hormona Adrenocorticotropa) o Corticoides a altísimas dosis, o en su defecto Vigabatrina (Especialmente de elección si el niño tiene Esclerosis Tuberosa asociada).\n\n**Trampa del examen:** Mimetismo con el cólico del lactante: El niño encoge las piernas hacia el abdomen llorando y la madre cree que es \"dolor de estómago o gases\". El interno receta Simeticona. La trampa del examinador se burla de esto al mencionar la regresión del desarrollo: un cólico no hace que tu hijo olvide cómo sonreír.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., ver la cabeza de un niño con Hipsarritmia en el monitor es como ver un televisor sin señal que muestra estática y hace cortocircuitos cada tres segundos. Esa tormenta eléctrica borra la memoria del bebé. Lo que el bebé había aprendido (sostener la cabeza, sonreír a mamá), el cerebro lo \"quema\" en esa tormenta. Por eso, además de los espasmos de flexión donde parece que el niño asustado se encoge de un golpe rápido, los padres notan que su hijo \"se apagó por dentro\". Si no le clavas las inyecciones de ACTH para que el cuerpo inunde el cerebro con sus propios corticoides antiinflamatorios y \"resetees\" la red neuronal en pocas semanas, el niño quedará con un retardo mental profundo e intratable (Síndrome de Lennox-Gastaut) para toda su vida.",
    "keyPoints": [
      "Tríada del Síndrome de West (Espasmos Infantiles) en el primer año de vida:",
      "Espasmos en flexión en racimos (navaja de bolsillo).",
      "Detención/Regresión del Desarrollo Psicomotor.",
      "EEG con HIPSARRITMIA (Caos eléctrico).",
      "Tratamiento: ACTH (Hormona Adrenocorticotropa) o Vigabatrina."
    ]
  },
  {
    "id": "umng-conv-ed3-85",
    "university": "UMNG",
    "examArea": "GASTROENTEROLOGÍA",
    "topic": "SEROLOGÍA INFECTOLÓGICA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Una enfermera de 28 años sufre un accidente laboral por pinchazo de aguja con un paciente usuario de drogas intravenosas, pero omite reportarlo al hospital por miedo. Seis semanas después, acude a urgencias por presentar ictericia franca, astenia extrema, coluria y dolor en el hipocondrio derecho. Usted sospecha fuertemente una Hepatitis B Aguda en curso. Para confirmar el diagnóstico y saber exactamente en qué fase inmunológica de la infección se encuentra la paciente en el día de hoy, usted le solicita un panel serológico completo de Hepatitis B. Los resultados del laboratorio informan:\r\nAntígeno de Superficie (HBsAg): NEGATIVO.\r\nAnticuerpo de Superficie (Anti-HBs): NEGATIVO.\r\nAnticuerpo contra el Core tipo IgM (Anti-HBc IgM): POSITIVO.\r\nDada esta extraña configuración de laboratorio (Ag de superficie negativo con Anticuerpo de superficie negativo), ¿cuál es el diagnóstico serológico exacto de esta paciente?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "La paciente nunca fue infectada y es susceptible de recibir la vacuna; el anticuerpo core es un falso positivo.",
        "incorrectFeedback": "En un paciente virgen/sano no vacunado (susceptible), absolutamente TODOS los marcadores (Antígeno y los dos anticuerpos) estarían NEGATIVOS."
      },
      {
        "id": "B",
        "label": "B",
        "text": "La paciente padeció la enfermedad en el pasado, se ha curado espontáneamente y tiene inmunidad natural protectora de por vida.",
        "incorrectFeedback": "Si la paciente hubiera tenido la enfermedad en el pasado y se hubiera curado de forma natural (Inmunidad natural pasada), tendría el anticuerpo de cura Anti-HBs POSITIVO, y el anticuerpo de contacto total Anti-HBc total sería positivo pero TIPO IgG, jamás IgM (que indica fase aguda)."
      },
      {
        "id": "C",
        "label": "C",
        "text": "La paciente está cursando la \"Fase de Ventana\" de una Infección Aguda por el Virus de la Hepatitis B."
      },
      {
        "id": "D",
        "label": "D",
        "text": "La paciente presenta una Infección Crónica Activa altamente replicativa y requiere antivirales (Tenofovir) de por vida.",
        "incorrectFeedback": "En la infección Crónica, el paciente NO pudo eliminar al virus. Por lo tanto, el Antígeno de superficie (HBsAg) se queda pegado de forma POSITIVA por más de 6 meses, y el anticuerpo Anti-HBc se vuelve IgG."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de infectología porque evalúa la interpretación de la serología de la hepatitis B.\n\nLa clave no es pensar que la paciente nunca se infectó.\nLa clave es:\nHBsAg negativo + anti-HBs negativo + anti-HBc IgM positivo = periodo de ventana de una hepatitis B aguda.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 28 años, enfermera, con pinchazo con aguja de un usuario de drogas IV.\n- Seis semanas después: ictericia, astenia, coluria y dolor en el hipocondrio derecho.\n- HBsAg negativo.\n- Anti-HBs negativo.\n- Anti-HBc IgM positivo.\n\nEsto corresponde a:\nHepatitis B aguda en periodo de ventana.\n\nRecordemos los marcadores:\n• HBsAg: hay virus (infección aguda o crónica).\n• Anti-HBs: inmunidad (por vacuna o por curación).\n• Anti-HBc IgM: infección aguda o reciente.\n• Anti-HBc IgG: infección pasada o crónica.\n• HBeAg: replicación activa y alta contagiosidad.\n• Ventana: el HBsAg ya desapareció y el anti-HBs todavía no aparece; solo el anti-HBc IgM está positivo.\n• Vacunado: solo anti-HBs positivo.\n\nPor lo tanto:\nSe da soporte, se vigila la función hepática (INR, bilirrubina) y se repite la serología para documentar la aparición del anti-HBs. Se estudian VIH y hepatitis C, y se refuerza la importancia de reportar los accidentes laborales.\n\n¿Por qué la opción C es la respuesta correcta?\nEl anti-HBc IgM positivo con HBsAg y anti-HBs negativos es el patrón del periodo de ventana de la hepatitis B aguda.\n\n¿Por qué fallan las otras opciones?\n- Opción A (nunca infectada): todos los marcadores serían negativos.\n- Opción B (infección pasada curada): tendría anti-HBs y anti-HBc IgG positivos.\n- Opción D (infección crónica): tendría HBsAg positivo por más de 6 meses.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"HBsAg negativo = no hay hepatitis B.\"\nPero el examen exige priorizar:\nEl anti-HBc IgM.\nEl dato decisivo es:\nAnti-HBc IgM positivo con los otros marcadores negativos.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Pedir HBsAg, anti-HBs y anti-HBc (IgM e IgG).\n2. Interpretar el patrón.\n3. Ventana: solo anti-HBc IgM positivo.\n4. Soporte y vigilancia hepática.\n5. Repetir la serología.\n\nPerlas de examen\n✅ HBsAg: hay virus.\n✅ Anti-HBs: inmunidad.\n✅ Anti-HBc IgM: infección aguda.\n✅ Ventana: solo anti-HBc IgM.\n✅ Vacunado: solo anti-HBs.\n\nReferencias\n• AASLD: Update on Prevention, Diagnosis, and Treatment of Chronic Hepatitis B (2018).\n• CDC: Interpretation of Hepatitis B Serologic Test Results.\n• Harrison. Principios de medicina interna.",
    "correctOptionId": "C",
    "explanation": "Enfermedad sospechada: Infección Aguda por el Virus de la Hepatitis B (VHB).\r\n\r\nDato decisivo: Perfil serológico específico: HBsAg (-) y Anti-HBs (-) pero con Anti-HBc IgM (+).\r\n\r\nPrincipio clínico evaluado: La dinámica serológica y las curvas inmunológicas del VHB, y el entendimiento profundo del temido \"Periodo Ventana\".\n\nEsta es la pesadilla serológica de los estudiantes. Expliquemos el Periodo de Ventana:\n\n**Trampa del examen:** Leer a medias la serología: El médico inexperto mira los primeros dos renglones (HBsAg negativo y Anti-HBs negativo) y asume automáticamente \"Pacientes susceptibles, ¡pónganle la vacuna!\". Ignorar el Anti-HBc es el error más grave de virología en urgencias.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., la serología de Hepatitis B es como leer una novela de detectives. El Antígeno (HBsAg) es el asesino. El Anticuerpo de Superficie (Anti-HBs) es el superhéroe con armadura que cura. Y el Anticuerpo Core IgM (Anti-HBc IgM) es el testigo que siempre grita cuando ocurre el crimen en tiempo real. En la \"Fase de Ventana\", el asesino y el superhéroe se agarraron a golpes y cayeron muertos abrazados. La máquina del laboratorio no detecta a ninguno de los dos (están negativos). Si tú mandas a la casa a esa enfermera diciendo \"estás limpia\", te vas a estrellar. El único que está vivo en la sangre gritando \"¡Aquí está pasando un crimen agudo!\" es el testigo, el Anti-HBc IgM. Siempre mira a los testigos.",
    "keyPoints": [
      "Serología Hepatitis B: \"Periodo VENTANA\".",
      "HBsAg: NEGATIVO (El antígeno bajó).",
      "Anti-HBs: NEGATIVO (El anticuerpo \"salvador\" aún no sube lo suficiente).",
      "Anti-HBc IgM: POSITIVO (La prueba de fuego que demuestra INFECCIÓN AGUDA).",
      "(En un paciente VACUNADO: SOLO el Anti-HBs es positivo; todos los demás son negativos porque la vacuna no tiene el \"Core\")."
    ]
  },
  {
    "id": "umng-conv-ed3-86",
    "university": "UMNG",
    "examArea": "OFTALMOLOGÍA",
    "topic": "URGENCIAS",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un hombre de 65 años, hipertenso, diabético y con arritmia documentada (Fibrilación Auricular permanente en mal control), llega a la consulta de urgencias apoyándose en su hijo, desesperado y en estado de pánico. Refiere que mientras leía el periódico en el sofá, presentó de manera súbita e instantánea (\"como si me hubieran apagado un interruptor de la luz\") una pérdida total y completa de la visión en su ojo derecho. Lo más llamativo de su relato es que la pérdida de la visión fue ABSOLUTAMENTE INDOLORA. No hay enrojecimiento ocular ni secreciones. Al examen pupilar, usted detecta un Defecto Pupilar Aferente Relativo (Pupila de Marcus Gunn) franco en el ojo derecho (la pupila derecha se dilata cuando se ilumina con la linterna al pasarla desde el ojo sano). A la fundoscopia (fondo de ojo) rápida, usted observa que toda la retina está pálida y blanquecina (isquémica), y en el centro exacto de la mácula se evidencia una mancha roja y brillante (\"mancha en rojo cereza\"). Ante este diagnóstico innegable, ¿qué entidad fisiopatológica vascular ocurrió en este paciente?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Desprendimiento de Retina Regmatógeno.",
        "incorrectFeedback": "El desprendimiento de retina también es súbito e indoloro, PERO clásicamente el paciente ve \"luces brillantes intermitentes (fotopsias)\" y \"moscas voladoras (miodesopsias)\", seguidas de una sombra negra que cae como una \"cortina o telón\" sobre el campo visual. No produce la mancha rojo cereza ni la palidez difusa del fondo de ojo."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Oclusión de la Vena Central de la Retina (OVCR).",
        "incorrectFeedback": "La oclusión de la Vena central de la retina también es súbita e indolora (y más común), pero la vena se tapona. Si la vena se tapona, la sangre entra al ojo pero no puede salir. El fondo de ojo se ve horrible: docenas de hemorragias masivas en llama por todos lados y exudados, con aspecto de \"retina en tomate estripado o pizza de peperoni\" (Fondo en Tormenta o Blood and Thunder), no pálido."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Oclusión de la Arteria Central de la Retina (OACR)."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Neuritis Óptica Retrobulbar Isquémica Anterior.",
        "incorrectFeedback": "La neuritis óptica isquémica no produce el edema retiniano blanco con mancha rojo cereza clásico. La neuritis óptica de la Esclerosis Múltiple, por su parte, causa dolor al mover el ojo."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de oftalmología porque evalúa la oclusión de la arteria central de la retina.\n\nLa clave no es la vena.\nLa clave es:\nPérdida súbita e indolora de la visión de un ojo + retina pálida con mancha rojo cereza + fibrilación auricular = oclusión de la arteria central de la retina.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 65 años con fibrilación auricular.\n- Pérdida súbita e indolora de la visión.\n- Defecto pupilar aferente.\n- Retina pálida.\n- Mancha rojo cereza.\n\nEsto corresponde a:\nOclusión de la arteria central de la retina.\n\nRecordemos la diferencia:\n• Arteria: retina pálida y mancha rojo cereza.\n• Vena: hemorragias en \"salsa de tomate\".\n• Desprendimiento: cortina y luces.\n• Es un \"ACV del ojo\": estudiar fuente embólica.\n• En mayores de 50: descartar arteritis de células gigantes.\n\nPor lo tanto:\nSe remite urgente y se estudia la fuente embólica.\n\n¿Por qué la opción C es la respuesta correcta?\nExplica el cuadro.\n\n¿Por qué fallan las otras opciones?\n- Opción A (desprendimiento): no da mancha rojo cereza.\n- Opción B (vena): hemorragias.\n- Opción D (neuritis): no da mancha rojo cereza.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Pérdida de visión = desprendimiento.\"\nPero el examen exige priorizar:\nEl fondo de ojo.\nEl dato decisivo es:\nMancha rojo cereza.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Fondo de ojo.\n2. Remitir.\n3. VSG y PCR.\n4. Estudio embólico.\n5. Anticoagular si hay fibrilación.\n\nPerlas de examen\n✅ Mancha rojo cereza.\n✅ Indolora.\n✅ Fibrilación auricular.\n✅ ACV del ojo.\n✅ Arteritis de células gigantes.\n\nReferencias\n• AHA Scientific Statement: Management of Central Retinal Artery Occlusion (2021).\n• Kanski. Oftalmología clínica.\n• American Academy of Ophthalmology: Retinal and Ophthalmic Artery Occlusions PPP (2019).",
    "correctOptionId": "C",
    "explanation": "Enfermedad sospechada: Oclusión de la Arteria Central de la Retina (OACR) por émbolo cardiogénico.\r\n\r\nDato decisivo: Pérdida súbita y TOTAL de la visión + TOTALMENTE INDOLORA + Paciente con fibrilación auricular (riesgo embólico) + Fondo de ojo: Retina pálida y \"Mancha rojo cereza\" en la mácula.\r\n\r\nPrincipio clínico evaluado: El ACV (infarto isquémico) que afecta al ojo, y el reconocimiento de su signo fondoscópico universal más famoso en medicina.\n\nEl paciente, debido a su Fibrilación Auricular no controlada, generó un coágulo (émbolo) en su corazón. Ese coágulo viajó a la carótida interna, subió a la arteria oftálmica y se metió en la minúscula Arteria Central de la Retina, tapándola por completo. El ojo derecho se quedó literalmente sin sangre (infarto retiniano isquémico o ACV ocular). La pérdida de visión es de un segundo para otro, oscura y SIN DOLOR. Como la retina no recibe sangre, se hincha, hace edema y se ve de un color blanco pálido fantasmal. Sin embargo, la parte central (la fovéola de la mácula) es tan delgadita que deja traslucir el color rojo brillante de la coroides (la capa vascular que está por debajo y tiene irrigación separada). Ese contraste entre la retina muerta blanca y el centro traslúcido rojo se llama \"Mancha en Rojo Cereza\" (Cherry Red Spot). Es una emergencia devastadora; el masaje ocular, intentar bajar la presión intraocular y llamar al oftalmólogo de inmediato son las escasas medidas de rescate.\n\n**Trampa del examen:** Mnemotecnia oftalmológica clásica:\r\n\r\nFondo \"Rojo Cereza\" sobre fondo Blanco pálido = Arteria tapada (No hay sangre).\r\n\r\nFondo en \"Tomate destripado\" (Sangre esparcida por todo el ojo) = Vena tapada (La sangre entra pero no sale).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., tu paciente acaba de sufrir un derrame cerebral, pero la arteria que se taponó resultó ser la que alimenta el \"cable de video\" de su ojo. El coágulo cortó la energía de todo el tejido retiniano en un microsegundo. Al no recibir oxígeno, la retina se vuelve como un cartón lechoso muerto y blanco. Todo es pálido excepto el mero centro de la visión (la mácula), que no tiene ese tejido encima y deja ver las venas sanas de atrás. Esa sola pepita roja brillante en el centro de un desierto blanco muerto, que tú vas a ver con el oftalmoscopio asomándote por la pupila dilatada del abuelo, es la confirmación de que un coágulo de su corazón le robó la vista derecha para siempre si no logras fragmentar ese trombo en las próximas dos horas.",
    "keyPoints": [
      "Pérdida de visión UNILATERAL + Súbita + INDOLORA + Paciente añoso con fibrilación/placas = Oclusión de Arteria Central de la Retina.",
      "Fondo de Ojo inconfundible: Retina pálida/blanquecina + Mancha \"Rojo Cereza\" en la Mácula."
    ]
  },
  {
    "id": "umng-conv-ed3-87",
    "university": "UMNG",
    "examArea": "TOXICOLOGÍA",
    "topic": "MEDICINA PREVENTIVA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un hombre de 35 años acude a urgencias quejándose de enrojecimiento intenso (rubor generalizado) en la cara, cuello y parte superior del tórax, asociado a una cefalea pulsátil brutal, palpitaciones rápidas (130 lpm), sudoración, náuseas, vómitos, cólicos abdominales y una diarrea acuosa masiva. Usted, preocupado, sospecha de un choque anafiláctico (alergia severa) y se prepara para administrar epinefrina intramuscular. Al interrogar sobre la exposición a alérgenos (maní, mariscos, picaduras), la esposa, que está asintomática, relata que hace exactamente 15 minutos estaban almorzando en un restaurante costero un pescado de carne oscura (Mahi-Mahi/Atún). La esposa añade un dato muy peculiar: \"Doctor, mi esposo comentó que el pescado tenía un sabor muy extraño, como si le hubieran echado demasiada pimienta o como si la carne del pescado estuviera picante y le ardía la lengua\". Al escuchar esto, usted detiene la jeringa de epinefrina. ¿Cuál es el diagnóstico toxicológico MÁS PRECISO que simula la anafilaxia en este caso, pero que responde mágicamente a un grupo farmacológico diferente?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Intoxicación paralítica por Mariscos (Toxina Saxitoxina) de marea roja.",
        "incorrectFeedback": "Las toxinas de los mariscos por marea roja (saxitoxina) bloquean los canales de sodio causando un síndrome NEUROLÓGICO puramente paralítico y parestesias masivas (se le duerme la boca y deja de respirar), no este cuadro rojizo febril y diarreico con sabor a pimienta."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Escombroidosis (Intoxicación por Histamina ingerida) debida a descomposición bacteriana del pescado."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Intoxicación por Ciguatera (Ciguatoxina) por ingestión de peces de arrecife.",
        "incorrectFeedback": "La Ciguatera (de comer pargos/barracudas/peces de arrecife gigantes) causa vómito y diarrea, pero su firma dorada universal para exámenes es que produce Reversión Térmica: el paciente toca un vaso de agua helada y siente que lo quema vivo (ardor profundo) y si toca el agua hirviendo siente que está congelada. Y puede dar dolor de dientes flojos. No da un rash \"alérgico\" rojo picante como el escombroide."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Reacción alérgica mediada por IgE (Anafilaxia verdadera) a los exoesqueletos de los pescados.",
        "incorrectFeedback": "Sería anafilaxia pura si el paciente fuera alérgico conocido y el pescado supiera normal. El sabor a pimienta es la trampa tóxica."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa la escombroidosis, que imita una alergia.\n\nLa clave no es tratarlo como anafilaxia con epinefrina de entrada.\nLa clave es:\nRubor, cefalea, palpitaciones y síntomas digestivos minutos después de comer pescado oscuro (atún, dorado) con sabor \"picante\" = escombroidosis (histamina en el pescado mal conservado): antihistamínicos H1 y H2.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 35 años.\n- Rubor en la cara, el cuello y el tórax.\n- Cefalea pulsátil, palpitaciones y sudoración.\n- Náuseas, vómito, cólicos y diarrea.\n- 15 minutos después de comer dorado o atún.\n- El pescado sabía \"picante\" o a pimienta.\n\nEsto corresponde a:\nEscombroidosis (intoxicación por histamina del pescado).\n\nRecordemos la fisiopatología:\n• En los peces de carne oscura (atún, dorado, caballa) hay mucha histidina.\n• Si el pescado no se refrigera bien, las bacterias convierten la histidina en histamina.\n• La histamina no se destruye al cocinar.\n• Produce síntomas parecidos a una alergia, pero no es mediada por IgE.\n• Puede afectar a varias personas que comieron el mismo pescado.\n• El sabor picante o metálico es una pista.\n\nPor lo tanto:\nSe dan antihistamínicos H1 (difenhidramina) y H2 (ranitidina o famotidina), líquidos y soporte. Si hay broncoespasmo o hipotensión grave, se tratan como en la anafilaxia. Suele resolverse en horas.\n\n¿Por qué la opción B es la respuesta correcta?\nLos síntomas son causados por la histamina del pescado mal conservado y responden a los antihistamínicos.\n\n¿Por qué fallan las otras opciones?\n- Opción A (saxitoxina): produce parálisis y parestesias.\n- Opción C (ciguatera): produce síntomas digestivos y la inversión de la sensación de frío y calor.\n- Opción D (anafilaxia verdadera): la pista del sabor picante y la ausencia de alergia previa orientan a escombroidosis.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Rubor y síntomas tras comer = alergia.\"\nPero el examen exige priorizar:\nEl tipo de pescado y el sabor.\nEl dato decisivo es:\nPescado de carne oscura con sabor a pimienta.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Preguntar qué se comió y cómo sabía.\n2. Evaluar la vía aérea y la hemodinamia.\n3. Antihistamínicos H1 y H2.\n4. Tratar como anafilaxia si hay broncoespasmo o choque.\n5. Notificar si hay varios casos.\n\nPerlas de examen\n✅ Peces: atún, dorado, caballa.\n✅ Toxina: histamina.\n✅ Sabor picante o metálico.\n✅ Tratamiento: antihistamínicos H1 y H2.\n✅ Ciguatera: inversión frío-calor.\n\nReferencias\n• Goldfrank's Toxicologic Emergencies.\n• CDC: Scombroid fish poisoning.\n• Tintinalli. Medicina de urgencias.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Intoxicación por Pescado Escómbrido (Escombroidosis / Histamine Fish Poisoning).\r\n\r\nDato decisivo: Paciente comiendo atún/mahi-mahi + Sabor a \"pimienta\" o picante en el pescado + Clínica IDÉNTICA a una reacción alérgica masiva (rubor, diarrea, cefalea, palpitaciones) a los 10 a 30 minutos de la ingesta.\r\n\r\nPrincipio clínico evaluado: La fisiopatología del \"Falso choque alérgico\" causado por histamina ingerida directamente en grandes cantidades (Pseudoanafilaxia), y su manejo dirigido con bloqueadores H1 y H2.\n\nLa Escombroidosis es un error de refrigeración. Cuando los peces de carne oscura (como el Atún, Bonito, Caballa, Mahi-mahi) se dejan al sol o se daña la cadena de frío tras la captura, las bacterias normales del pescado empiezan a degradar el aminoácido histidina (propio de la carne del pez) y lo transforman químicamente en cantidades titánicas de HISTAMINA. Esta histamina no se destruye ni hirviendo ni asando el pescado. Cuando el hombre se come el filete cocinado, percibe que la carne tiene un \"sabor a pimienta\", \"picante\" o amargo metálico (la firma oral de la histamina pura). En 15 minutos, absorbe gramos de histamina al torrente sanguíneo. Su cuerpo reacciona exactamente como si tuviera una alergia extrema anafiláctica (porque el mediador es el mismo, la histamina), por lo que se pone rojo brillante, le duele la cabeza, el corazón se acelera y vomita. Pero NO ES una alergia (no involucra a su sistema inmunitario o IgE), simplemente se tomó la histamina. No requiere Adrenalina de entrada (a menos que haga broncoespasmo letal). El manejo salva-vidas de rescate es un cóctel de Antihistamínicos intravenosos bloqueadores H1 y H2 simultáneos (Ej. Difenhidramina + Famotidina/Ranitidina). El cuadro cede espectacularmente rápido.\n\n**Trampa del examen:** Ciguatera vs Scombroide: Las dos intoxicaciones pesqueras por excelencia.\r\n\r\nSabor a pimienta + Parece alergia roja de piel = Escombroide (Atún). Se da Antihistamínicos.\r\n\r\nAlteración térmica caliente/frio + Pargo/Mero gigante = Ciguatera. Se da soporte (Manitol en neurotoxicidad aguda en algunos protocolos).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., este joven no es alérgico al mar, el pobre fue víctima de un restaurante sucio que dejó descongelar el atún en la cocina antes de cocinarlo. Todo el filete que se comió era como una esponja bañada en Histamina de bacterias. Si el cuerpo de un paciente alérgico suelta histamina para asfixiarlo por una nuez, imagínate el desastre cuando el paciente traga medio litro de histamina en forma de ceviche. Su piel va a brillar como un faro rojo y se retorcerá de cólicos. Guarda esa adrenalina peligrosa. Tírale Difenhidramina y un bloqueador H2 por la vena para sellar todos los receptores de su cuerpo y los síntomas del \"picante mortal\" se apagarán en 15 minutos.",
    "keyPoints": [
      "Pescado (Atún) que sabe \"Picante / A Pimienta\" + Paciente se pone Rojo (Flushing), con dolor de cabeza, náuseas y asustado = Escombroidosis (Intoxicación por Histamina).",
      "Simula una alergia grave pero NO lo es.",
      "Tratamiento: Antihistamínicos (H1 y H2)."
    ]
  },
  {
    "id": "umng-conv-ed3-88",
    "university": "UMNG",
    "examArea": "OBSTETRICIA",
    "topic": "ANESTESIOLOGÍA Y URGENCIAS",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Usted está asistiendo en un parto vaginal instrumentado. El ginecobstetra decide realizar un Bloqueo de los Nervios Pudendos de forma bilateral antes del expulsivo para disminuir el dolor perineal de la gestante. Procede a inyectar Bupivacaína al 0.5% (un anestésico local tipo amida). Tres minutos después de inyectar el lado derecho, la paciente, que estaba consciente y colaboradora, interrumpe el pujo y le dice a usted: \"Doctor, me sabe la boca a metal puro, se me durmieron los labios y me está silbando el oído durísimo\". Inmediatamente después de esta frase, la paciente desvía la mirada, sufre una contracción tónica severa y entra en convulsiones generalizadas masivas, seguidas de un paro cardíaco súbito con asistolia en el monitor. Ante este escenario letal, que no tiene relación directa con el embarazo en sí, ¿cuál es el diagnóstico fisiopatológico de la catástrofe y el único ANTÍDOTO intravenoso capaz de reanimar su corazón?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Intoxicación hídrica (Hiponatremia dilucional posparto) / Bolo rápido de Solución Salina al 3%.",
        "incorrectFeedback": "La intoxicación hídrica (por exceso de oxitocina a altísimas dosis con líquidos hipotónicos) causa hiponatremia y convulsiones, pero es paulatina (en horas), no es súbita en 3 minutos y no tiene el sabor metálico."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Embolia de líquido amniótico fulminante / Iniciar infusión de factor VIIa recombinante y RCP convencional.",
        "incorrectFeedback": "La embolia de líquido amniótico da choque, cianosis, CID (sangrado incontrolable) y es un infierno respiratorio, pero NO causa el \"sabor a metal\" ni \"oídos pitando\" de manera premonitoria en la paciente alerta."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Eclampsia fulminante oculta de inicio agudo / Administrar 10 gramos de Sulfato de Magnesio Intravenoso directo.",
        "incorrectFeedback": "El distractor número uno en embarazadas. Convulsión en embarazada = Eclampsia. PERO una mujer sana que no estaba preeclámptica antes y que colapsa 3 minutos después de que le inyectaron la pelvis de anestesia local a gran volumen, fue envenenada por el ginecólogo. Eclampsia no se avisa con sabor metálico en la boca ni con anestesia dental en los labios."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Toxicidad Sistémica por Anestésicos Locales (LAST) / Administrar infusión rápida de Emulsión Lipídica Intravenosa al 20% (Intralipid)."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de anestesiología porque evalúa la toxicidad sistémica por anestésicos locales.\n\nLa clave no es pensar en eclampsia.\nLa clave es:\nInyección de anestésico local (bupivacaína) + sabor metálico, labios dormidos y zumbido de oídos + convulsiones y paro = toxicidad sistémica por anestésicos locales: emulsión lipídica IV al 20 %.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Bloqueo de los nervios pudendos con bupivacaína al 0,5 %.\n- 3 minutos después: sabor metálico, labios dormidos y zumbido de oídos.\n- Convulsión tónica generalizada.\n- Paro cardíaco en asistolia.\n\nEsto corresponde a:\nToxicidad sistémica por anestésicos locales (LAST).\n\nRecordemos la fisiopatología:\n• El anestésico pasa a la sangre (inyección intravascular o dosis alta).\n• Bloquea los canales de sodio del cerebro y del corazón.\n• Primero síntomas neurológicos: sabor metálico, parestesias peribucales, tinitus, agitación y convulsiones.\n• Luego síntomas cardíacos: arritmias, bradicardia, asistolia.\n• La bupivacaína es la más cardiotóxica.\n• La emulsión lipídica \"atrapa\" el anestésico y lo aleja del corazón.\n\nPor lo tanto:\nSe suspende la inyección, se pide ayuda, se maneja la vía aérea, se tratan las convulsiones con benzodiacepinas, se inicia RCP y se administra emulsión lipídica al 20 %: bolo de 1,5 mL/kg seguido de infusión. Se usa adrenalina en dosis bajas y se evitan la lidocaína, los calcioantagonistas y los betabloqueadores. En la embarazada se considera la cesárea perimortem.\n\n¿Por qué la opción D es la respuesta correcta?\nLos síntomas iniciales y el colapso inmediatamente después de la inyección son típicos de la toxicidad por anestésicos locales, y la emulsión lipídica es el antídoto.\n\n¿Por qué fallan las otras opciones?\n- Opción A (intoxicación hídrica): se desarrolla en horas, no en minutos tras una inyección.\n- Opción B (embolia de líquido amniótico): no produce sabor metálico ni zumbido de oídos.\n- Opción C (eclampsia): no hay preeclampsia previa y el cuadro aparece tras el anestésico.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Convulsión en una embarazada = eclampsia.\"\nPero el examen exige priorizar:\nLa relación temporal con el anestésico.\nEl dato decisivo es:\nSabor metálico y zumbido de oídos tras inyectar bupivacaína.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer los síntomas iniciales.\n2. Suspender el anestésico.\n3. Vía aérea y benzodiacepinas.\n4. Emulsión lipídica al 20 %.\n5. RCP con adrenalina en dosis bajas.\n\nPerlas de examen\n✅ Primeros síntomas: sabor metálico, labios dormidos y tinitus.\n✅ Bupivacaína: la más cardiotóxica.\n✅ Antídoto: emulsión lipídica al 20 %.\n✅ Bolo de 1,5 mL/kg.\n✅ Siempre aspirar antes de inyectar.\n\nReferencias\n• American Society of Regional Anesthesia (ASRA): Checklist for Treatment of Local Anesthetic Systemic Toxicity (2020).\n• Association of Anaesthetists: Management of severe local anaesthetic toxicity (2010).\n• Miller. Anestesia.",
    "correctOptionId": "D",
    "explanation": "Enfermedad sospechada: Toxicidad Sistémica por Anestésicos Locales (LAST, por sus siglas en inglés).\r\n\r\nDato decisivo: Inyección de grandes dosis de Anestésico Local (Bupivacaína) seguido de la innegable Clínica Prodrómica Neurológica (Sabor metálico, adormecimiento perioral, tinnitus o pitido en los oídos) que progresa a Convulsiones y colapso cardiovascular refractario.\r\n\r\nPrincipio clínico evaluado: El envenenamiento iatrogénico de los canales de sodio cardíacos y cerebrales por anestesia extravasada al torrente sanguíneo y la terapia de rescate lipídica.\n\nEl médico, al hacer el bloqueo pudendo o epidural, por accidente no aspiró bien la jeringa y metió toda la dosis de la aguja directamente dentro de una gran vena pélvica. La Bupivacaína (uno de los anestésicos locales más potentes y cardiotóxicos del mundo) viajó en segundos al cerebro y al corazón, bloqueando todos los canales de Sodio a su paso. El pródomo de las \"C's\" de la intoxicación local es clásico: Circumoral numbness (labios dormidos), Metallic taste (sabor a metal en boca de la nada), Tinnitus (zumbido de oídos), seguido de Convulsiones. Inmediatamente el anestésico bloquea el corazón causando paro por Asistolia o arritmias ventriculares refractarias al RCP. La RCP normal (masaje y adrenalina) no funciona porque la molécula es altamente afín a la grasa del corazón. El único milagro que salva esta vida es inyectarle por la vena EMULSIÓN LIPÍDICA AL 20% (Intralipid), que son grasas puras. La grasa inyectada viaja por la sangre y crea una \"esponja lipídica\" (Sink hypothesis). Extrae toda la Bupivacaína del corazón, la atrapa en la sangre y el corazón de la señora vuelve a latir solo en dos minutos.\n\n**Trampa del examen:** Mimetismo con Eclampsia: Embarazada que convulsiona y hace paro. Marcarás Magnesio si no lees con calma. La mujer te está gritando los síntomas de \"adormecimiento de la boca\" que te da el odontólogo. El veneno está en sus venas. (Esta viñeta te salva en la vida real, colega).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., nunca desprecies a la Lidocaína o a la Bupivacaína como \"agüita para el dolor\". Son armas de destrucción masiva si caen al torrente venoso por error. El ginecólogo clavó la aguja ciegamente cerca de la pelvis y le atinó a un lago venoso. Todo el veneno adormecedor viajó directo al tallo cerebral y al nódulo del corazón de la muchacha de 22 años. Apagó todo el sistema eléctrico del miocardio de un solo tajo. Cuando escuches a un paciente balbucear que \"su lengua sabe a hierro\" a los 2 minutos de que le pusiste un bloqueo anestésico, tira todo al piso y empieza a gritarle a la jefe de cirugía que te pase la botella de Lípidos Blanca de la nevera. Empújale esa grasa por la vena a la carrera, porque la señora va a convulsionar en los próximos 10 segundos y su corazón se va a detener de forma plana y refractaria a la adrenalina y al masaje que tú mismo le darás.",
    "keyPoints": [
      "Aplicación de Anestésico Local (Bupivacaína, Lidocaína, Ropivacaína) + Sabor a metal en boca / Hormigueo en la boca / Tinnitus = Preámbulo letal de Toxicidad Sistémica por Anestésicos Locales (LAST).",
      "Progresión a: Convulsiones -> Colapso Cardíaco refractario.",
      "Antídoto de Oro Salvador: Emulsión Lipídica al 20% (Intralipid) intravenosa (para secuestrar el anestésico liposoluble de la sangre)."
    ]
  },
  {
    "id": "umng-conv-ed3-89",
    "university": "UMNG",
    "examArea": "GINECOLOGÍA",
    "topic": "ENFERMEDADES DE TRANSMISIÓN SEXUAL",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Mujer de 25 años acude a urgencias por presentar un cuadro de tres días de dolor abdominal intenso en hipocondrio derecho (debajo de las costillas) irradiado a la escápula, que se exacerba con la inspiración profunda. Refiere que la semana pasada consultó por flujo vaginal maloliente, fiebre leve y dolor pélvico (EPI) por lo cual le formularon tratamiento. Al examen físico, usted encuentra dolor a la palpación en hipocondrio derecho. Se realiza una ecografía hepatobiliar que reporta la vesícula normal sin cálculos, pero se observa la presencia de una colección laminar de líquido libre alrededor del hígado. Ante este cuadro que simula un cólico biliar agudo, usted decide realizar una laparoscopia diagnóstica, y durante la inspección de la cúpula hepática, usted visualiza unas \"finas adherencias fibrosas de color blanquecino, tensas y elásticas, que unen firmemente la cápsula anterior del hígado con la cara inferior del diafragma y la pared abdominal anterior\". ¿Cuál es el nombre del síndrome inflamatorio subyacente y cuál es la bacteria más frecuentemente responsable de estas adherencias?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Síndrome de Mirizzi secundario a fístula por Escherichia coli.",
        "incorrectFeedback": "El Síndrome de Mirizzi es compresión extrínseca biliar por cálculo impactado, no adherencias perihepáticas por EPI."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Perihepatitis o Síndrome de Fitz-Hugh-Curtis causado principalmente por Chlamydia trachomatis o Neisseria gonorrhoeae."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Peritonitis Tuberculosa primaria causada por Mycobacterium tuberculosis.",
        "incorrectFeedback": "La peritonitis tuberculosa da granulomas caseificantes, no cuerdas de violín agudas post-EPI."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Síndrome de Bouveret asociado a colecistitis crónica por Salmonella typhi.",
        "incorrectFeedback": "Bouveret es íleo biliar por fístula vesícula-duodeno, no perihepatitis."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ginecología porque evalúa el síndrome de Fitz-Hugh-Curtis.\n\nLa clave no es el síndrome de Mirizzi.\nLa clave es:\nEnfermedad pélvica inflamatoria reciente + dolor pleurítico en el hipocondrio derecho con vesícula normal + adherencias en cuerda de violín entre el hígado y el diafragma = Fitz-Hugh-Curtis por clamidia o gonococo.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 25 años.\n- Enfermedad pélvica la semana pasada.\n- Dolor en el hipocondrio derecho que aumenta al respirar.\n- Vesícula normal.\n- Líquido perihepático.\n- Adherencias entre el hígado y el diafragma.\n\nEsto corresponde a:\nPerihepatitis (Fitz-Hugh-Curtis).\n\nRecordemos la enfermedad:\n• Complicación de la enfermedad pélvica inflamatoria.\n• La infección sube a la cápsula del hígado.\n• Clamidia: la causa más frecuente.\n• Adherencias en cuerda de violín.\n• Tratamiento: antibióticos de la enfermedad pélvica.\n\nPor lo tanto:\nSe tratan la enfermedad pélvica y a la pareja.\n\n¿Por qué la opción B es la respuesta correcta?\nNombra el síndrome y los gérmenes.\n\n¿Por qué fallan las otras opciones?\n- Opción A (Mirizzi): cálculo que comprime el conducto hepático.\n- Opción C (tuberculosis): granulomas.\n- Opción D (Bouveret): cálculo que obstruye el duodeno.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Dolor en hipocondrio = vesícula.\"\nPero el examen exige priorizar:\nLa enfermedad pélvica previa.\nEl dato decisivo es:\nAdherencias en cuerda de violín.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Descartar vesícula.\n2. Sospechar.\n3. Antibióticos.\n4. Tratar la pareja.\n5. Seguimiento.\n\nPerlas de examen\n✅ Cuerdas de violín.\n✅ Clamidia.\n✅ Gonococo.\n✅ Vesícula normal.\n✅ Dolor pleurítico.\n\nReferencias\n• CDC: Sexually Transmitted Infections Treatment Guidelines (2021), Pelvic Inflammatory Disease.\n• Berek y Novak. Ginecología.\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Síndrome de Fitz-Hugh-Curtis.\r\n\r\nDato decisivo: Antecedente de EPI reciente + Dolor hipocondrio derecho pleurítico + Eco biliar normal + Hallazgo visual clásico en quirófano de \"Cuerdas de violín\" entre hígado y diafragma.\r\n\r\nPrincipio clínico evaluado: La ascensión de la infección pélvica bacteriana de transmisión sexual que causa perihepatitis sin hepatitis química (transaminasas normales). La reina de esto es Chlamydia.\n\nChlamydia trachomatis y Neisseria gonorrhoeae son los agentes clásicos del Síndrome de Fitz-Hugh-Curtis. Las adherencias en \"cuerdas de violín\" confirman perihepatitis.\n\n**Trampa del examen:** Repetición conceptual de la Q83: El examinador evalúa si recuerdas el agente microbiológico cuando ya dominas el hallazgo laparoscópico.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., esta es la misma historia de la joven con EPI que subió la infección hasta el hígado. Las cuerdas de violín no mienten: es Fitz-Hugh-Curtis. Trátala con Ceftriaxona más Doxiciclina y evita una colecistectomía innecesaria.",
    "keyPoints": [
      "EPI + Dolor hipocondrio derecho + Vesícula sana + Cuerdas de violín = Fitz-Hugh-Curtis.",
      "Agentes: Chlamydia trachomatis y Neisseria gonorrhoeae."
    ]
  },
  {
    "id": "umng-conv-ed3-90",
    "university": "UMNG",
    "examArea": "MEDICINA INTERNA",
    "topic": "NEFROLOGÍA - ACIDOBÁSICO",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Una mujer de 35 años, conocida por padecer una Enfermedad Autoinmune Crónica de larga data que le produce sequedad severa de ojos y boca (Síndrome de Sjögren primario severo), es llevada a urgencias por presentar episodios de debilidad muscular tan extrema en las piernas que le impidió levantarse de la cama el día de hoy (parálisis flácida aguda). Los exámenes de sangre tomados de urgencia revelan un hallazgo electrolítico amenazante para la vida: un Potasio (K+) sérico de 1.8 mEq/L (Hipopotasemia profunda) y un Sodio normal. Usted solicita unos gases arteriales y venosos, los cuales evidencian una franca Acidosis Metabólica con un Anión Gap Sérico NORMAL (Hiperclorémica). Usted analiza la orina de la paciente y encuentra que, a pesar de estar severamente acidótica en la sangre, el pH de su orina está en 6.5 (Inapropiadamente básica o alcalina para alguien ácido). ¿Cuál es el trastorno tubular patológico específico, asociado a su enfermedad autoinmune, que está causando esta eliminación masiva de potasio y retención de ácido?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Acidosis Tubular Renal Tipo 4 (ATR tipo 4 - Hipoaldosteronismo).",
        "incorrectFeedback": "La ATR tipo 4 (falla por hipoaldosteronismo o resistencia típica de la diabetes) da Acidosis de Anión Gap Normal, SÍ. PERO se caracteriza como la ÚNICA ATR QUE DA HIPERKALEMIA (POTASIO ALTO). Nuestra paciente tiene una hipokalemia masiva. Y en la tipo 4, el riñón sí puede bajar el pH urinario a < 5.5."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Acidosis Tubular Renal Tipo 1 (ATR Distal)."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Acidosis Tubular Renal Tipo 2 (ATR Proximal - Síndrome de Fanconi).",
        "incorrectFeedback": "La ATR tipo 2 (Proximal) es por falla en recuperar el bicarbonato en el túbulo proximal. Da acidosis y potasio bajo, PERO, curiosamente, como el túbulo distal sí funciona, sí pueden orinar ácido al final del día (su pH de la orina en acidosis profunda logra bajar a < 5.5). Se asocia al Mieloma Múltiple y a Fanconi (glucosuria y fosfaturia con glucosa normal)."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Cetoacidosis tubular por nefritis intersticial crónica.",
        "incorrectFeedback": "La nefritis tubulointersticial crónica causa falla renal genérica, no este síndrome clásico disociativo ácido/potásico puro asociado al Sjögren."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de nefrología porque evalúa las acidosis tubulares renales.\n\nLa clave no es pensar en la acidosis tubular tipo 4.\nLa clave es:\nAcidosis metabólica con brecha aniónica normal + hipopotasemia + pH urinario mayor de 5,5 en una paciente con Sjögren = acidosis tubular renal tipo 1 (distal).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 35 años con síndrome de Sjögren primario grave.\n- Debilidad muscular extrema que le impide levantarse.\n- Potasio de 1,8.\n- Acidosis metabólica con brecha aniónica normal.\n- pH urinario de 6,5 a pesar de la acidosis.\n\nEsto corresponde a:\nAcidosis tubular renal tipo 1 (distal).\n\nRecordemos las acidosis tubulares:\n• Tipo 1 (distal): no se excreta hidrógeno; pH urinario mayor de 5,5; potasio bajo; cálculos y nefrocalcinosis. Causas: Sjögren, lupus, anfotericina.\n• Tipo 2 (proximal): no se reabsorbe bicarbonato; pH urinario puede bajar a menos de 5,5; potasio bajo; Fanconi, mieloma, acetazolamida.\n• Tipo 4: hipoaldosteronismo; potasio ALTO; diabetes, IECA, espironolactona.\n• Todas producen acidosis con brecha aniónica normal (hiperclorémica).\n\nPor lo tanto:\nSe repone el potasio de inmediato (antes de corregir la acidosis, para no empeorar la hipopotasemia), se da álcali (citrato de potasio o bicarbonato), se vigila el ritmo cardíaco y se trata la enfermedad de base.\n\n¿Por qué la opción B es la respuesta correcta?\nLa hipopotasemia con pH urinario alto en un Sjögren es característica de la acidosis tubular distal.\n\n¿Por qué fallan las otras opciones?\n- Opción A (tipo 4): tiene el potasio alto.\n- Opción C (tipo 2): el pH urinario puede bajar a menos de 5,5 y se asocia a Fanconi.\n- Opción D (nefritis intersticial genérica): no explica este patrón específico.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Todas las acidosis tubulares son iguales.\"\nPero el examen exige priorizar:\nEl potasio y el pH urinario.\nEl dato decisivo es:\nPotasio de 1,8 con pH urinario de 6,5.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Acidosis con brecha aniónica normal.\n2. Medir el potasio y el pH urinario.\n3. Potasio bajo con pH urinario alto: tipo 1.\n4. Potasio alto: tipo 4.\n5. Reponer potasio y álcali.\n\nPerlas de examen\n✅ Tipo 1: pH urinario mayor de 5,5 y potasio bajo.\n✅ Tipo 1: cálculos y nefrocalcinosis.\n✅ Tipo 2: Fanconi.\n✅ Tipo 4: potasio alto.\n✅ Sjögren: tipo 1.\n\nReferencias\n• Brenner y Rector. El riñón.\n• Rodríguez Soriano J. Renal tubular acidosis: the clinical entity. J Am Soc Nephrol (2002).\n• Harrison. Principios de medicina interna.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Acidosis Tubular Renal (ATR) Tipo 1 o Distal.\r\n\r\nDato decisivo: Paciente con Síndrome de Sjögren + Debilidad flácida por Hipokalemia profunda (1.8) + Acidosis Metabólica con Anión Gap NORMAL + pH de la orina > 5.5 (Alcalina).\r\n\r\nPrincipio clínico evaluado: La fisiopatología molecular del túbulo renal para secretar ácido hacia la orina y su diferenciación según la pérdida de potasio y la capacidad de acidificación.\n\nEl Síndrome de Sjögren tiene una asociación brutal y fortísima con la Acidosis Tubular Renal Tipo 1 (Distal). En esta enfermedad, las células intercaladas tipo Alfa del túbulo distal del riñón se rompen. La función de estas células era \"botar los hidrogeniones (Ácido H+) hacia la orina\" para limpiar el cuerpo de acidez. Como la máquina se daña, el paciente retiene todo el ácido en el cuerpo (Acidosis Metabólica Severa en sangre). Al mismo tiempo, como no pueden botar ácido por la orina, la orina nunca se pone ácida y siempre se queda \"dulce\" (pH urinario > 5.5, a menudo entre 6.0 y 7.0, a pesar de que el paciente está muriendo de acidosis). Para tratar de compensar las cargas eléctricas que el ácido (H+) no está botando, la célula tubular entra en pánico y empieza a \"botar\" todo el Potasio (K+) a cambio del sodio de la orina. La orina arrastra el potasio al inodoro. El resultado final: Paciente profundamente Ácido en sangre, Orina alcalina, y un Potasio tan bajo (1.8) que los músculos de las piernas se paralizan por hiperpolarización. (Además, forman piedras de calcio en los riñones). El tratamiento es dar Bicarbonato y Citrato de Potasio a chorros.\n\n**Trampa del examen:** Sopa de números de la ATR: Siempre hay un truco nemotécnico.\r\n\r\n¿Potasio ALTO? = ATR Tipo 4.\r\n\r\n¿Potasio BAJO y pH de la orina siempre ALTO (>5.5)? = ATR Tipo 1 (Distal). Se asocia a piedras en el riñón y Síndrome de Sjögren o Lupus.\r\n\r\n¿Potasio BAJO pero pH de orina BAJO (<5.5)? = ATR Tipo 2 (Proximal).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., esta mujer con Sjögren tiene el sistema inmune destrozándole no solo las lágrimas y la saliva, sino las \"bombas expulsoras de ácido\" de sus riñones. Toda la \"basura\" ácida de lo que come se le acumula en la sangre porque su riñón olvidó cómo tirarla al inodoro. Esa es la razón de que su orina no marque ácido en tu tira reactiva. Pero el cuerpo trata de sobrevivir la electronegatividad; si no bota ácido, decide botar Potasio en su lugar. Así que el riñón drena las reservas de potasio del cuerpo hacia el pañal de la cama de urgencias. Los músculos de las piernas, al quedarse sin potasio, se hiperpolarizan (es decir, el interruptor para moverlos se vuelve tan \"pesado\" que el cerebro no tiene fuerza para activarlos). La señora se quedó literalmente paralítica de las piernas. Si el potasio baja a 1.5, el corazón también se paralizará en diástole. Conéctale una bomba de potasio por vena central que queme, y dáselo todo mezclado con tabletas de Bicarbonato oral.",
    "keyPoints": [
      "Acidosis Metabólica + Anión Gap Normal (Cloro alto):",
      "Si Potasio está muy BAJO y la orina NO SE ACIDIFICA (pH > 5.5) = Acidosis Tubular Renal TIPO 1 (Distal).",
      "Enfermedad reumatológica que más la causa: Síndrome de Sjögren primario.",
      "Complicación severa: Parálisis flácida (Hipokalemia) y Cálculos renales de calcio (Nefrocalcinosis)."
    ]
  }
];
