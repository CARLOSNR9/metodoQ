import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UMNG — Edición #2 (Simulacro 2) · Preguntas #41–#50.
 */
export const UMNG_CONV_ED2_41_50_QUESTIONS: TrainingQuestion[] = [
  {
    id: "umng-conv-ed2-41",
    university: "UMNG",
    examArea: "GINECOLOGÍA Y OBSTETRICIA",
    topic: "URGENCIAS",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Usted se encuentra realizando su año rural. Una gestante de 37 semanas, sin controles prenatales, es traída por familiares porque refería dolor de cabeza severo y visión borrosa. En la sala de espera, la paciente súbitamente pierde el conocimiento y comienza a presentar una crisis convulsiva tónico-clónica generalizada activa. Su enfermera jefe le grita que no ha podido canalizarle una vía venosa periférica debido a los movimientos violentos de la paciente. ¿Cuál es el medicamento de PRIMERA LÍNEA y la vía de administración inmediata que usted debe ordenar para abortar esta crisis convulsiva específica?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Diazepam 10 mg por vía intramuscular (IM) en el glúteo.",
        distractorProfile: "standard_seizure_treatment_but_wrong_here",
        incorrectFeedback: "Las benzodiacepinas son el gold standard para el estatus epiléptico neurológico, pero en la Eclampsia el Sulfato de Magnesio es superior. El Diazepam IM tiene absorción errática y deprime al feto severamente."
      },
      {
        id: "B",
        label: "B",
        text: "Fenitoína 15 mg/kg por vía intraósea o intramuscular.",
        distractorProfile: "second_line_wrong_route",
        incorrectFeedback: "La Fenitoína es de segunda línea y no tiene absorción intramuscular útil (causa necrosis estéril cristalizada en el músculo)."
      },
      {
        id: "C",
        label: "C",
        text: "Sulfato de Magnesio 10 gramos por vía intramuscular profunda (5 g en cada glúteo)."
      },
      {
        id: "D",
        label: "D",
        text: "Midazolam 5 mg por vía intranasal o bucal, seguido de remisión inmediata.",
        distractorProfile: "pediatric_seizure_protocol",
        incorrectFeedback: "El midazolam intranasal es útil en niños con estatus epiléptico, pero en la eclampsia el magnesio es irremplazable por su efecto estabilizador endotelial."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa el manejo de la eclampsia cuando no hay acceso venoso.\n\nLa clave no es usar benzodiacepinas.\nLa clave es:\nEclampsia = sulfato de magnesio; si no hay vía venosa, 10 g IM profundo (5 g en cada glúteo).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Gestante de 37 semanas sin controles.\n- Cefalea intensa y visión borrosa.\n- Convulsión tónico-clónica generalizada.\n- No se ha podido canalizar una vena.\n\nEsto corresponde a:\nEclampsia.\n\nRecordemos la enfermedad:\n• La preeclampsia es hipertensión después de las 20 semanas con proteinuria o daño de órganos.\n• La eclampsia es la aparición de convulsiones en ese contexto.\n• Síntomas de alarma previos: cefalea, alteraciones visuales y dolor en epigastrio.\n• El sulfato de magnesio previene y trata las convulsiones mejor que el diazepam y la fenitoína (estudio Collaborative Eclampsia Trial, MAGPIE).\n\nPor lo tanto:\nSe protege a la paciente de golpes, se pone de lado y se da oxígeno. Se administra sulfato de magnesio: 4-6 g IV en 20 minutos y luego infusión de 1-2 g/hora, o, sin vía venosa, 10 g IM (esquema de Pritchard) y luego 5 g IM cada 4 horas. Se controla la presión y se planea el parto tras estabilizar. Se vigilan la diuresis, los reflejos y la respiración; el antídoto de la toxicidad es el gluconato de calcio.\n\n¿Por qué la opción C es la respuesta correcta?\nEl sulfato de magnesio es el fármaco de elección en la eclampsia, y la vía IM permite darlo sin acceso venoso.\n\n¿Por qué fallan las otras opciones?\n- Opción A (diazepam IM): es inferior al magnesio y se absorbe mal por vía IM.\n- Opción B (fenitoína): es inferior al magnesio y no se absorbe bien por vía IM.\n- Opción D (midazolam intranasal): puede ayudar a cortar una convulsión, pero no reemplaza al magnesio.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Convulsión sin vena = benzodiacepina por otra vía.\"\nPero el examen exige priorizar:\nEl tratamiento específico de la eclampsia.\nEl dato decisivo es:\nGestante con cefalea y visión borrosa que convulsiona.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Proteger a la paciente y la vía aérea.\n2. Sulfato de magnesio (IV o IM).\n3. Controlar la presión arterial.\n4. Vigilar la toxicidad del magnesio.\n5. Finalizar el embarazo tras estabilizar.\n\nPerlas de examen\n✅ Eclampsia: convulsión en el contexto de preeclampsia.\n✅ Fármaco de elección: sulfato de magnesio.\n✅ Sin vena: 10 g IM (5 g en cada glúteo).\n✅ Toxicidad: se pierden primero los reflejos.\n✅ Antídoto: gluconato de calcio.\n\nReferencias\n• OMS: Recommendations for prevention and treatment of pre-eclampsia and eclampsia (2011, actualización 2018).\n• Ministerio de Salud de Colombia: Guía de práctica clínica de complicaciones hipertensivas del embarazo.\n• The Magpie Trial Collaborative Group. Lancet (2002).",
    correctOptionId: "C",
    explanation: "La droga salvavidas innegociable de la eclampsia es el Sulfato de Magnesio (estudio MAGPIE). Si no tienes una vena canalizada y la paciente se sacude violentamente, las guías de la OMS para Código Rojo en primer nivel dictan el esquema IM de rescate: Inyectar 10 gramos de Sulfato de Magnesio IM profundo, divididos en 5 g en cada glúteo (usualmente con lidocaína por el dolor). Esto detiene la convulsión, previene recurrencia y te da tiempo para canalizar la vena con calma y prepararla para la cesárea.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., la convulsión de la eclampsia no es eléctrica pura, es por vasoespasmo y edema cerebral (encefalopatía hipertensiva). Si le das Diazepam, la vas a dormir a ella y al bebé, pero sus vasos cerebrales seguirán con isquemia. El Magnesio relaja los vasos cerebrales y bloquea los receptores NMDA. En un rural sin venas, clávale las dos jeringas gigantes de magnesio en las nalgas. Le dolerá muchísimo cuando despierte, pero despertará viva y con su cerebro intacto.",
    keyPoints: [
      "Convulsión en Gestante >20 semanas = ECLAMPSIA.",
      "Tratamiento Absoluto: Sulfato de Magnesio.",
      "Si NO hay acceso IV: Esquema IM (10 gramos IM profundo, 5g/glúteo)."
    ]
  },
  {
    id: "umng-conv-ed2-42",
    university: "UMNG",
    examArea: "PEDIATRÍA",
    topic: "NEONATOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un recién nacido a término (39 semanas), hijo de una madre que cursó con polihidramnios severo durante el embarazo, es evaluado en la sala de adaptación. A los pocos minutos de nacer, el neonato presenta salivación excesiva, expulsando secreciones espumosas por la boca y la nariz constantemente. Al intentar la primera toma al seno materno, el bebé presenta un episodio agudo de tos, cianosis y ahogamiento. Usted intenta el paso de una sonda orogástrica para descartar patología obstructiva, pero la sonda se detiene bruscamente a los 10 cm de la arcada dentaria. Una radiografía toracoabdominal muestra la sonda enrollada en la porción superior del tórax y se observa abundante presencia de aire en la cámara gástrica y las asas intestinales. ¿Cuál es la variante anatómica exacta de esta patología congénita?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Atresia esofágica aislada sin fístula traqueoesofágica (Tipo A).",
        distractorProfile: "similar_presentation_wrong_type",
        incorrectFeedback: "En la atresia aislada, el esófago inferior también es ciego. Al no haber fístula con la vía aérea, el aire nunca llega al estómago. La radiografía mostraría un abdomen completamente BLANCO (sin gas)."
      },
      {
        id: "B",
        label: "B",
        text: "Atresia esofágica con fístula traqueoesofágica distal (Tipo C)."
      },
      {
        id: "C",
        label: "C",
        text: "Fístula traqueoesofágica aislada en 'H', sin atresia esofágica (Tipo E).",
        distractorProfile: "wrong_type_no_atresia",
        incorrectFeedback: "En la fístula tipo H, NO hay atresia. La sonda orogástrica pasaría perfectamente hasta el estómago."
      },
      {
        id: "D",
        label: "D",
        text: "Atresia duodenal con páncreas anular.",
        distractorProfile: "different_obstruction",
        incorrectFeedback: "En atresia duodenal, la sonda pasa al estómago y se ve el 'Signo de la Doble Burbuja', no una sonda enrollada en el cuello."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neonatología porque evalúa la atresia de esófago y cómo identificar su tipo con la radiografía.\n\nLa clave no es solo saber que la sonda no pasa.\nLa clave es:\nSonda enrollada en el esófago superior + aire en el estómago y el intestino = atresia de esófago con fístula traqueoesofágica distal (tipo C), la más frecuente.\n\n¿Qué está ocurriendo realmente?\nEl neonato presenta:\n- Madre con polihidramnios.\n- Salivación excesiva y espumosa.\n- Tos, cianosis y ahogamiento con la primera toma.\n- Sonda que se detiene a los 10 cm.\n- Radiografía: sonda enrollada en el tórax superior con aire en el estómago y el intestino.\n\nEsto corresponde a:\nAtresia de esófago con fístula traqueoesofágica distal (tipo C de Gross).\n\nRecordemos los tipos:\n• Tipo A: atresia sin fístula; abdomen sin gas.\n• Tipo B: fístula proximal; abdomen sin gas.\n• Tipo C: atresia con fístula distal (cerca del 85 %); abdomen con gas.\n• Tipo D: fístula proximal y distal.\n• Tipo E (en H): fístula sin atresia; la sonda pasa.\n• El polihidramnios se debe a que el feto no puede tragar el líquido amniótico.\n• Se asocia a la asociación VACTERL.\n\nPor lo tanto:\nSe suspende la vía oral, se coloca una sonda de aspiración continua en el saco superior, se pone al neonato con la cabecera elevada para evitar la aspiración, se buscan malformaciones asociadas (ecocardiograma) y se hace la reparación quirúrgica (cierre de la fístula y unión de los extremos del esófago).\n\n¿Por qué la opción B es la respuesta correcta?\nEl aire en el abdomen indica que la tráquea comunica con el esófago distal, lo que define el tipo C.\n\n¿Por qué fallan las otras opciones?\n- Opción A (atresia sin fístula): el abdomen no tendría gas.\n- Opción C (fístula en H): no hay atresia y la sonda pasaría al estómago.\n- Opción D (atresia duodenal): la sonda pasa al estómago y se ve la doble burbuja.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"La sonda no pasa = atresia sin fístula.\"\nPero el examen exige priorizar:\nLa presencia de aire en el abdomen.\nEl dato decisivo es:\nSonda enrollada con gas en el estómago y el intestino.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar con polihidramnios y salivación excesiva.\n2. Intentar pasar una sonda.\n3. Radiografía: ubicación de la sonda y gas abdominal.\n4. Aspiración del saco superior y cabecera elevada.\n5. Buscar VACTERL y operar.\n\nPerlas de examen\n✅ Tipo más frecuente: C (fístula distal).\n✅ Gas en el abdomen: hay fístula distal.\n✅ Abdomen sin gas: tipo A o B.\n✅ Polihidramnios en el embarazo.\n✅ Asociación VACTERL.\n\nReferencias\n• Holcomb y Ashcraft. Cirugía pediátrica.\n• ERNICA/ESPGHAN: Guidelines on the management of esophageal atresia (2019).\n• Nelson. Tratado de pediatría.",
    correctOptionId: "B",
    explanation: "Esta es la variante más común (85% de los casos, Tipo C). El esófago superior termina en un saco ciego (donde se enrolló tu sonda y se acumula la saliva espumosa). El esófago inferior nace directamente de la tráquea o bronquio (fístula distal) y baja al estómago. Cada vez que el niño respira, el aire pasa de los pulmones al estómago a través de la fístula, llenando la barriga de gas, como se ve en la radiografía. Es quirúrgica de emergencia.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., si este niño traga leche, choca con la pared ciega de la garganta y se devuelve a los pulmones ahogándolo. Pero el gran peligro es la fístula distal: el jugo gástrico y los ácidos pueden subir por ese túnel equivocado hacia los pulmones, quemándolos químicamente. Pon al niño semi-sentado (a 45 grados) para que la gravedad deje el ácido gástrico abajo, y pon una sonda succionando la garganta para aspirarle la baba.",
    keyPoints: [
      "Polihidramnios + Babeo espumoso + Ahogo + Sonda que no pasa = Atresia Esofágica.",
      "Sonda enrollada + AIRE en el estómago = Atresia con Fístula Distal (Tipo C, la más común).",
      "Sonda enrollada + SIN aire en estómago = Atresia Pura (Tipo A)."
    ]
  },
  {
    id: "umng-conv-ed2-43",
    university: "UMNG",
    examArea: "TRAUMA",
    topic: "NEUROLOGÍA Y ORTOPEDIA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un hombre de 28 años es apuñalado por la espalda durante una riña. El cuchillo penetra a nivel de la vértebra torácica T8 en el lado derecho de la línea media de la columna. El paciente ingresa estable hemodinámicamente. Al realizar la exploración neurológica minuciosa de las extremidades inferiores, usted documenta los siguientes hallazgos: en la pierna DERECHA, el paciente tiene parálisis espástica (fuerza 0/5) y no es capaz de sentir la vibración de un diapasón ni reconocer en qué posición está su dedo (pérdida de la propiocepción). En la pierna IZQUIERDA, el paciente tiene fuerza normal (5/5), pero es totalmente incapaz de sentir el pinchazo de una aguja o un tubo de ensayo con agua caliente (pérdida de sensibilidad termoalgésica). ¿A qué síndrome medular incompleto corresponde esta presentación clínica cruzada?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Síndrome Medular Central.",
        distractorProfile: "wrong_syndrome",
        incorrectFeedback: "Afecta desproporcionadamente brazos más que piernas, típico de ancianos con latigazo cervical."
      },
      {
        id: "B",
        label: "B",
        text: "Síndrome de la Arteria Espinal Anterior.",
        distractorProfile: "similar_but_symmetric",
        incorrectFeedback: "Paraliza ambas piernas (paraplejía bilateral) y quita el dolor bilateral, pero CONSERVA la propiocepción y vibración intactas."
      },
      {
        id: "C",
        label: "C",
        text: "Síndrome de Brown-Séquard."
      },
      {
        id: "D",
        label: "D",
        text: "Síndrome Medular Posterior.",
        distractorProfile: "pure_sensory",
        incorrectFeedback: "Da pérdida propioceptiva pura bilateral con marcha atáxica (Tabes dorsal/déficit B12), sin parálisis motora."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurología porque evalúa el síndrome de Brown-Séquard.\n\nLa clave no es el síndrome central.\nLa clave es:\nParálisis y pérdida de vibración del mismo lado + pérdida de dolor y temperatura del lado contrario = Brown-Séquard.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Puñalada en T8 derecha.\n- Pierna derecha: parálisis y pérdida de vibración y posición.\n- Pierna izquierda: sin dolor ni temperatura.\n\nEsto corresponde a:\nSíndrome de Brown-Séquard derecho.\n\nRecordemos las vías:\n• Motora: cruza en el bulbo.\n• Vibración y posición: cruzan en el bulbo.\n• Dolor y temperatura: cruzan en la médula.\n• Arma blanca: causa típica.\n• Mejor pronóstico.\n\nPor lo tanto:\nSe estudia y se rehabilita.\n\n¿Por qué la opción C es la respuesta correcta?\nExplica el patrón cruzado.\n\n¿Por qué fallan las otras opciones?\n- Opción A (central): brazos más afectados.\n- Opción B (espinal anterior): vibración conservada.\n- Opción D (posterior): solo vibración.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Lado sin dolor = lado lesionado.\"\nPero el examen exige priorizar:\nLas vías.\nEl dato decisivo es:\nPatrón cruzado.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Examen.\n2. Imagen.\n3. Herida.\n4. Rehabilitación.\n5. Seguimiento.\n\nPerlas de examen\n✅ Patrón cruzado.\n✅ Arma blanca.\n✅ Mejor pronóstico.\n✅ Dolor contralateral.\n✅ Motor del mismo lado.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición.\n• Adams y Victor. Principios de neurología.\n• Snell. Neuroanatomía clínica.",
    correctOptionId: "C",
    explanation: "El cuchillo cortó la mitad derecha de la médula espinal (hemisección derecha). 1) Cortó la vía motora piramidal derecha (causando Parálisis IPSILATERAL en la pierna derecha). 2) Cortó las columnas dorsales derechas (pérdida de propiocepción IPSILATERAL). 3) Cortó el haz espinotalámico derecho. Este haz transporta el dolor y temperatura de la pierna IZQUIERDA, porque dichas fibras cruzan al lado opuesto apenas entran a la médula abajo. Al cortarlo a la derecha, causa pérdida termoalgésica CONTRALATERAL. Este patrón cruzado patognomónico es el Brown-Séquard.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., imagínate la médula como una autopista. Los cables del movimiento y vibración viajan rectos hacia abajo por el mismo carril. Por eso la pierna derecha está muerta motrizmente y sin propiocepción. Pero los cables del dolor y la temperatura apenas entran por la pierna izquierda, cruzan el peaje hacia el carril derecho para subir al cerebro. El cuchillazo a la derecha cortó los cables de dolor que venían desde la izquierda. Es pura ingeniería eléctrica. Motor y vibración se dañan del MISMO lado de la herida; dolor y temperatura se dañan del lado OPUESTO.",
    keyPoints: [
      "Síndrome de Brown-Séquard (Hemisección medular).",
      "Lado ipsilateral (herida): Parálisis motora + Pérdida de propiocepción/vibración.",
      "Lado contralateral (sano): Pérdida de termoalgesia (dolor y temperatura)."
    ]
  },
  {
    id: "umng-conv-ed2-44",
    university: "UMNG",
    examArea: "TOXICOLOGÍA",
    topic: "MEDICINA TROPICAL",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un trabajador cacaotero de 45 años es traído a urgencias desde la selva chocoana tras ser mordido en la pierna derecha por una serpiente enorme ('con púas como un erizo') hace 6 horas. Al examen físico, el paciente impresiona gravemente enfermo. Presenta un edema masivo en la extremidad derecha con flictenas hemorrágicas severas y sangrado por las encías (gingivorragia). Sin embargo, lo que domina el cuadro clínico y lo tiene al borde de la muerte es una hipotensión profunda (PA 60/40 mmHg), bradicardia extrema de 40 lpm, sudoración fría profusa, dolor abdominal tipo cólico insoportable y evacuaciones diarreicas continuas. Los tiempos de coagulación son infinitos. ¿Qué serpiente es la causante MÁS PROBABLE de este cuadro y cuál es el antiveneno indicado?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Crotalus durissus (Cascabel) / Suero anticrotálico para contrarrestar la rhabdomiolisis.",
        distractorProfile: "wrong_snake_toxin",
        incorrectFeedback: "La Cascabel da fascies miasténica, ceguera y rhabdomiolisis (mioglobinuria), pero no destruye la pierna con edema masivo ni da este síndrome vagal diarreico."
      },
      {
        id: "B",
        label: "B",
        text: "Micrurus sp. (Coral) / Suero anticoral polivalente para la neurotoxicidad.",
        distractorProfile: "wrong_snake_toxin",
        incorrectFeedback: "La coral es neurotóxica pura (asfixia flácida) sin edema ni sangrado local."
      },
      {
        id: "C",
        label: "C",
        text: "Lachesis muta (Verrugosa / Surucucú) / Suero antilachésico o polivalente que la incluya, debido al síndrome de excitación vagal masivo."
      },
      {
        id: "D",
        label: "D",
        text: "Bothrops atrox (Mapaná) / Suero antibothrópico monovalente, causante exclusivo del sangrado y cólico.",
        distractorProfile: "similar_but_lacks_vagal",
        incorrectFeedback: "El Bothrops da toda la destrucción local y la coagulopatía, pero carece de la enzima que causa la descarga vagal severa parasimpaticomimética (bradicardia/diarrea)."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología colombiana porque evalúa el accidente lachésico y su síndrome vagal característico.\n\nLa clave no es pensar solo en Bothrops.\nLa clave es:\nMordedura en selva húmeda con edema, sangrado y coagulopatía + bradicardia, hipotensión, diarrea y dolor abdominal = Lachesis muta (verrugosa): antiveneno que cubra Lachesis.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Trabajador del Chocó mordido por una serpiente muy grande con escamas ásperas.\n- Edema masivo con flictenas hemorrágicas.\n- Gingivorragia y coagulación incoagulable.\n- Hipotensión de 60/40 y bradicardia de 40.\n- Sudoración, dolor abdominal tipo cólico y diarrea.\n\nEsto corresponde a:\nAccidente lachésico grave.\n\nRecordemos los venenos de las serpientes en Colombia:\n• Bothrops (mapaná, equis): edema, necrosis y coagulopatía; es el más frecuente.\n• Lachesis (verrugosa): igual que Bothrops más un síndrome vagal (bradicardia, hipotensión, diarrea, vómito).\n• Crotalus (cascabel): neurotoxicidad (ptosis, visión borrosa) y rabdomiólisis, con poco efecto local.\n• Micrurus (coral): neurotoxicidad con parálisis flácida, sin efecto local.\n\nPor lo tanto:\nSe administra antiveneno que cubra Lachesis (antilachésico o polivalente antibothrópico-antilachésico) en dosis según la gravedad, con soporte: líquidos, atropina para la bradicardia si es necesaria, vigilancia de la coagulación y la función renal, y manejo de la herida. Se notifica al sistema de vigilancia.\n\n¿Por qué la opción C es la respuesta correcta?\nLa combinación de daño local y coagulopatía con un síndrome vagal grave es característica del veneno de Lachesis.\n\n¿Por qué fallan las otras opciones?\n- Opción A (cascabel): produce neurotoxicidad y rabdomiólisis, con poco edema.\n- Opción B (coral): produce parálisis, sin edema ni sangrado.\n- Opción D (Bothrops con suero monovalente): explica el daño local y la coagulopatía, pero no el síndrome vagal.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Edema y sangrado = Bothrops.\"\nPero el examen exige priorizar:\nLos síntomas que no produce Bothrops.\nEl dato decisivo es:\nBradicardia, hipotensión y diarrea.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Identificar el síndrome según los síntomas.\n2. Clasificar la gravedad.\n3. Antiveneno específico.\n4. Soporte hemodinámico.\n5. Vigilancia de la coagulación, el riñón y la herida.\n\nPerlas de examen\n✅ Lachesis: la víbora más grande de América.\n✅ Síndrome vagal: bradicardia, hipotensión y diarrea.\n✅ Bothrops: la causa más frecuente de accidentes en Colombia.\n✅ Crotalus: facies neurotóxica y orina oscura.\n✅ Micrurus: parálisis sin efecto local.\n\nReferencias\n• Instituto Nacional de Salud de Colombia: Protocolo de vigilancia de accidente ofídico.\n• Ministerio de Salud de Colombia: Guía para el manejo de emergencias toxicológicas.\n• Otero-Patiño R. Epidemiological, clinical and therapeutic aspects of Bothrops asper bites. Toxicon (2009).",
    correctOptionId: "C",
    explanation: "La Lachesis muta (Verrugosa o Mapaná de río) es la víbora venenosa más grande de América. Su veneno comparte las toxinas necróticas y coagulantes del Bothrops (pierna destruida y sangrante). PERO la Lachesis tiene una enzima exclusiva que desata un Síndrome Vagal o Autonómico masivo. El paciente se choca, la frecuencia cardiaca se desploma, suda a mares y tiene diarrea profusa y cólicos. Este sello clínico separa a la Lachesis de la Mapaná común. Requiere Suero Antiofídico polivalente antilachésico.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., una mordedura de Verrugosa es un Bothrops 'con esteroides'. La toxina le pudre la pierna y le consume los factores de coagulación en minutos, pero además le hace un 'hackeo' al nervio vago. El corazón se apaga, las tripas se le sueltan en diarrea y la presión colapsa. Si a este señor no le cuelgas 10 frascos de suero polivalente por la vena inmediatamente y no le pones atropina para el choque vagal, se muere en urgencias antes de que le laves la herida. Vómito, diarrea y bradicardia = Lachesis.",
    keyPoints: [
      "Mionecrosis + Sangrado (Coagulopatía) = Bothrops o Lachesis.",
      "Diferenciador clave: Bradicardia + Hipotensión + Diarrea/Sudoración (Descarga Vagal) = Lachesis (Verrugosa).",
      "Antiveneno: Polivalente con cobertura Antilachésica."
    ]
  },
  {
    id: "umng-conv-ed2-45",
    university: "UMNG",
    examArea: "TOXICOLOGÍA",
    topic: "MEDICINA LABORAL Y PEDIATRÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un niño de 4 años, habitante de una casa colonial en proceso de restauración y con pintura desgastada, es traído por su madre por cursar desde hace semanas con dolor abdominal tipo cólico persistente, estreñimiento, fatiga marcada e irritabilidad inusual. Al examen físico, llama la atención una línea oscura azul-grisácea a lo largo del margen de las encías. La evaluación neurológica evidencia dificultad del niño para extender la muñeca derecha (ligera 'mano caída') o marcha en estepaje. El hemograma reporta una anemia microcítica hipocrómica severa. En el frotis de sangre periférica, el patólogo reporta la presencia de 'punteado basófilo' en el interior de los glóbulos rojos. Teniendo en cuenta la exposición tóxica crónica que sufre este paciente, ¿cuál es el antídoto quelante de elección para su manejo farmacológico?",
    options: [
      {
        id: "A",
        label: "A",
        text: "N-Acetilcisteína.",
        distractorProfile: "wrong_antidote",
        incorrectFeedback: "Repone glutatión en toxicidad por Acetaminofén, no quela metales."
      },
      {
        id: "B",
        label: "B",
        text: "Azul de Prusia.",
        distractorProfile: "wrong_antidote",
        incorrectFeedback: "Antídoto específico para radiación por Cesio o intoxicación por Talio."
      },
      {
        id: "C",
        label: "C",
        text: "Dimercaprol (BAL), Succímero o EDTA cálcico disódico."
      },
      {
        id: "D",
        label: "D",
        text: "Deferoxamina intravenosa.",
        distractorProfile: "wrong_metal_antidote",
        incorrectFeedback: "La Deferoxamina es el quelante específico y exclusivo para la intoxicación por Hierro, no para plomo."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa la intoxicación crónica por plomo y su tratamiento.\n\nLa clave no es confundir los quelantes.\nLa clave es:\nNiño en casa vieja con pintura desgastada + cólico, estreñimiento + línea de Burton en las encías + neuropatía motora + anemia microcítica con punteado basófilo = plumbismo: quelantes (succímero, EDTA cálcico disódico o dimercaprol).\n\n¿Qué está ocurriendo realmente?\nEl niño presenta:\n- Casa colonial en restauración con pintura desgastada.\n- Cólico abdominal, estreñimiento, fatiga e irritabilidad.\n- Línea azul-grisácea en las encías.\n- Debilidad para extender la muñeca.\n- Anemia microcítica con punteado basófilo.\n\nEsto corresponde a:\nIntoxicación por plomo (plumbismo).\n\nRecordemos la fisiopatología:\n• El plomo inhibe enzimas de la síntesis del hemo (ALA deshidratasa y ferroquelatasa).\n• Se produce anemia microcítica y punteado basófilo.\n• Daña los nervios periféricos (neuropatía motora: mano o pie caído).\n• En los niños afecta el desarrollo cognitivo y puede producir encefalopatía.\n• Se diagnostica con el nivel de plomo en sangre.\n\nPor lo tanto:\nLo primero es retirar al niño de la fuente. Según el nivel de plomo: con 45 µg/dL o más se usa succímero oral; con encefalopatía o 70 µg/dL o más se usa dimercaprol seguido de EDTA cálcico disódico. Se corrige el déficit de hierro y se hace seguimiento del desarrollo.\n\n¿Por qué la opción C es la respuesta correcta?\nSon los quelantes que se unen al plomo y permiten eliminarlo por la orina.\n\n¿Por qué fallan las otras opciones?\n- Opción A (N-acetilcisteína): es el antídoto del acetaminofén.\n- Opción B (azul de Prusia): se usa en la intoxicación por talio y cesio radiactivo.\n- Opción D (deferoxamina): es el quelante del hierro.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Anemia microcítica = déficit de hierro.\"\nPero el examen exige priorizar:\nEl punteado basófilo y la exposición.\nEl dato decisivo es:\nPintura vieja, línea en las encías y neuropatía motora.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar ante anemia microcítica con punteado basófilo y exposición.\n2. Medir el plomo en sangre.\n3. Retirar de la fuente.\n4. Quelación según el nivel y los síntomas.\n5. Corregir el hierro y vigilar el desarrollo.\n\nPerlas de examen\n✅ Punteado basófilo en los glóbulos rojos.\n✅ Línea de Burton en las encías.\n✅ Neuropatía motora: mano caída.\n✅ Quelante oral: succímero.\n✅ Encefalopatía: dimercaprol + EDTA cálcico disódico.\n\nReferencias\n• CDC: Recommended actions based on blood lead level (2021).\n• American Academy of Pediatrics: Prevention of Childhood Lead Toxicity (2016).\n• Goldfrank's Toxicologic Emergencies.",
    correctOptionId: "C",
    explanation: "El diagnóstico es Plumbismo (Intoxicación por Plomo). El plomo inhibe enzimas de la síntesis del hemo, causando anemia microcítica con acumulación de ARN residual (Punteado basófilo en glóbulos rojos). El metal se deposita en nervios periféricos (mano caída por parálisis del nervio radial) y encías (Línea de Burton azul-grisácea). El cólico abdominal saturnino es clásico. El tratamiento absoluto son quelantes: Succímero oral para casos leves/moderados, o Dimercaprol (BAL) + EDTA IV para encefalopatía o casos severos.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el plomo vuelve brutos a los niños y paraliza sus nervios (mano caída). El cuerpo lo confunde con Calcio y lo deposita en huesos y cerebro. La sangre intenta fabricar hemoglobina, pero el plomo daña la fábrica, y los glóbulos rojos salen llenos de 'basura' de ARN, esos son los puntos azules (punteado basófilo) del frotis. Si ves a un niño pálido con cólico crónico y punteado basófilo, no le des sulfato ferroso creyendo que es desnutrición. Inicia el Succímero para que el químico abrace al plomo y el niño lo orine.",
    keyPoints: [
      "Intoxicación por Plomo (Pintura vieja) = Cólico abdominal + Línea de Burton (encías) + Neuropatía motora (Mano caída).",
      "Hallazgo de Laboratorio: Anemia microcítica con PUNTEADO BASÓFILO.",
      "Antídotos: Succímero (DMSA), EDTA cálcico disódico, Dimercaprol (BAL)."
    ]
  },
  {
    id: "umng-conv-ed2-46",
    university: "UMNG",
    examArea: "CIRUGÍA GENERAL",
    topic: "GASTROENTEROLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un hombre de 45 años, con antecedente de consumo abusivo de alcohol, ingresó a la UCI hace dos semanas con un cuadro de Pancreatitis Aguda Severa (Balthazar E). Durante los últimos 14 días se mantuvo estable con soporte nutricional y hídrico. Sin embargo, en las últimas 48 horas presenta deterioro clínico: fiebre de 39.5°C, leucocitosis de 25.000 y sepsis progresiva. Se solicita una Tomografía Computarizada (TAC) de abdomen contrastada que revela un área de necrosis que compromete el 60% del parénquima pancreático y, de suma importancia, se observa la presencia de múltiples burbujas de gas en el interior del tejido necrótico pancreático y peri-pancreático. Dada la evolución y el hallazgo imagenológico actual, ¿cuál es la conducta médico-quirúrgica avalada por las guías internacionales (Atlanta/Step-up approach)?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Mantener manejo expectante con nutrición parenteral exclusiva, ya que la necrosis pancreática NUNCA se opera.",
        distractorProfile: "dangerous_inaction",
        incorrectFeedback: "La necrosis estéril no se opera. PERO si hay gas (bacterias anaerobias), es necrosis infectada y requiere drenaje mandatorio o morirá de sepsis."
      },
      {
        id: "B",
        label: "B",
        text: "Iniciar antibióticos de amplio espectro (ej. Carbapenémicos) y programar terapia escalonada (drenaje percutáneo o endoscópico seguido de necrosectomía si no mejora)."
      },
      {
        id: "C",
        label: "C",
        text: "Llevar a quirófano inmediatamente para Pancreatectomía total abierta y lavado de la cavidad.",
        distractorProfile: "obsolete_aggressive_surgery",
        incorrectFeedback: "La pancreatectomía total abierta en el paciente séptico agudo tiene mortalidad prohibitiva (>50%). Ya no se recomienda."
      },
      {
        id: "D",
        label: "D",
        text: "Realizar Colangiopancreatografía Retrógrada Endoscópica (CPRE) urgente para lavar el conducto de Wirsung.",
        distractorProfile: "wrong_indication",
        incorrectFeedback: "La CPRE está indicada en pancreatitis AGUDA BILIAR temprana, no en necrosis infectada por pancreatitis alcohólica tardía."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía porque evalúa la necrosis pancreática infectada.\n\nLa clave no es la pancreatectomía.\nLa clave es:\nNecrosis pancreática con gas y sepsis = necrosis infectada: antibióticos (carbapenémico) y abordaje escalonado (drenaje percutáneo o endoscópico, luego necrosectomía).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 45 años con pancreatitis grave.\n- 2 semanas en UCI.\n- Fiebre y sepsis.\n- Necrosis del 60 %.\n- Gas en la necrosis.\n\nEsto corresponde a:\nNecrosis pancreática infectada.\n\nRecordemos el manejo:\n• Gas en la necrosis: infección.\n• Antibióticos que penetran el páncreas.\n• Retrasar la intervención hasta que la necrosis se encapsule (ideal 4 semanas).\n• Abordaje escalonado: menos muertes que la cirugía abierta.\n\nPor lo tanto:\nSe dan antibióticos y se hace drenaje escalonado.\n\n¿Por qué la opción B es la respuesta correcta?\nEs el abordaje recomendado.\n\n¿Por qué fallan las otras opciones?\n- Opción A (nunca se opera): es falso.\n- Opción C (pancreatectomía): mortalidad alta.\n- Opción D (CPRE): no corresponde.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Infección = cirugía abierta.\"\nPero el examen exige priorizar:\nEl abordaje escalonado.\nEl dato decisivo es:\nGas en la necrosis.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Antibióticos.\n2. Esperar encapsulación.\n3. Drenaje.\n4. Necrosectomía.\n5. Nutrición.\n\nPerlas de examen\n✅ Gas: infección.\n✅ Carbapenémicos.\n✅ Escalonado.\n✅ Esperar 4 semanas.\n✅ Evitar cirugía abierta temprana.\n\nReferencias\n• van Santvoort HC, et al. A step-up approach or open necrosectomy for necrotizing pancreatitis (PANTER). N Engl J Med (2010).\n• IAP/APA Evidence-based guidelines for the management of acute pancreatitis (2013).\n• ACG Guideline: Management of Acute Pancreatitis (2024).",
    correctOptionId: "B",
    explanation: "La presencia de gas en el tejido necrótico pancreático en un TAC a las 2-3 semanas es PATOGNOMÓNICA de Necrosis Pancreática Infectada. Las guías exigen iniciar antibióticos que penetren páncreas (Carbapenémicos) y usar el abordaje 'Step-up' (Escalonado). Primero: drenaje percutáneo o endoscópico. Si no mejora: Necrosectomía mínimamente invasiva (VARD) o abierta como último recurso.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el páncreas necrótico es una esponja de carne muerta en la barriga. Las primeras 2 semanas es estéril; si la operas y abres, el paciente muere. Pero si en la tercera semana el paciente hace fiebre y ves burbujitas de gas en el TAC, significa que las bacterias del colon llegaron a podrir la esponja. Ese es el pase de abordaje. Inunda sus venas de Meropenem y llama al radiólogo intervencionista para que le clave un tubo y saque el pus. El bisturí de abdomen abierto de entrada quedó en los años 90.",
    keyPoints: [
      "Pancreatitis severa > 2 semanas + Sepsis + GAS en necrosis (TAC) = Necrosis Infectada.",
      "Manejo de elección: Antibióticos (Carbapenémicos) + Abordaje Step-up.",
      "Step-up: Drenaje Percutáneo/Endoscópico inicial, y solo necrosectomía si falla el tubo."
    ]
  },
  {
    id: "umng-conv-ed2-47",
    university: "UMNG",
    examArea: "ONCOLOGÍA",
    topic: "CARDIOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Una mujer de 55 años, con antecedente de cáncer de mama avanzado en tratamiento paliativo, es llevada a urgencias por referir disnea severa progresiva desde hace una semana, que hoy empeora en reposo. Al examen físico, usted la encuentra pálida, sudorosa y confusa. PA 80/50 mmHg, FC 125 lpm, FR 28 rpm. Destaca una franca ingurgitación yugular bilateral, pero a la auscultación pulmonar los campos están limpios (no hay estertores ni sibilancias). Usted le solicita un Electrocardiograma (ECG) de 12 derivaciones, donde llama profundamente la atención que la amplitud (altura) de los complejos QRS cambia continuamente latido tras latido, siendo un QRS muy alto, seguido de uno muy pequeño, y así sucesivamente en un patrón repetitivo. ¿Cuál es el nombre de este signo electrocardiográfico y a qué patología obedece en este escenario clínico?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Patrón de Torsades de Pointes / Intoxicación por doxorrubicina o antraciclinas.",
        distractorProfile: "wrong_ecg_pattern",
        incorrectFeedback: "Torsades es un QRS ancho que se tuerce. Las antraciclinas causan miocardiopatía dilatada, no alternancia eléctrica."
      },
      {
        id: "B",
        label: "B",
        text: "Alternancia Eléctrica / Taponamiento cardíaco maligno."
      },
      {
        id: "C",
        label: "C",
        text: "Variabilidad de la onda T (T wave alternans) / Isquemia miocárdica silenciosa.",
        distractorProfile: "subtle_finding",
        incorrectFeedback: "No explica el cambio masivo de voltaje de todo el QRS ni el choque obstructivo."
      },
      {
        id: "D",
        label: "D",
        text: "Complejos prematuros ventriculares acoplados en bigeminismo / Miocarditis tumoral.",
        distractorProfile: "arrhythmia_not_effusion",
        incorrectFeedback: "El bigeminismo alterna con extrasístoles anchas amorfas, no es un QRS estrecho que solo cambia de altura."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cardiología porque evalúa el taponamiento cardíaco y su signo en el electrocardiograma.\n\nLa clave no es pensar en una arritmia.\nLa clave es:\nCáncer + hipotensión + ingurgitación yugular + pulmones limpios + QRS que cambia de altura latido a latido = alternancia eléctrica por taponamiento cardíaco.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Cáncer de mama avanzado.\n- Disnea progresiva de una semana.\n- Presión de 80/50, frecuencia de 125.\n- Ingurgitación yugular con pulmones limpios.\n- ECG con QRS que alterna entre alto y bajo.\n\nEsto corresponde a:\nTaponamiento cardíaco por derrame pericárdico maligno.\n\nRecordemos la fisiopatología:\n• El líquido en el pericardio comprime el corazón y no lo deja llenarse.\n• Baja el gasto cardíaco: choque obstructivo.\n• La sangre se acumula en las venas: ingurgitación yugular.\n• En un derrame grande el corazón \"se balancea\" dentro del líquido: el QRS cambia de altura (alternancia eléctrica).\n• Tríada de Beck: hipotensión, ingurgitación yugular y ruidos cardíacos apagados.\n• Pulso paradójico: la presión cae más de 10 mmHg con la inspiración.\n\nPor lo tanto:\nSe confirma con ecocardiograma (colapso de las cavidades derechas) y se hace pericardiocentesis urgente. Mientras tanto se dan líquidos IV y se evitan los diuréticos, los vasodilatadores y la ventilación con presión positiva si es posible. En el derrame maligno se considera después una ventana pericárdica.\n\n¿Por qué la opción B es la respuesta correcta?\nLa alternancia eléctrica es el signo del ECG del derrame pericárdico grande con taponamiento.\n\n¿Por qué fallan las otras opciones?\n- Opción A (torsades de pointes): es una taquicardia ventricular de QRS ancho que gira alrededor de la línea de base.\n- Opción C (alternancia de la onda T): no cambia todo el voltaje del QRS ni explica el choque.\n- Opción D (bigeminismo): alterna latidos normales con extrasístoles anchas.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Disnea con yugulares ingurgitadas = falla cardíaca.\"\nPero el examen exige priorizar:\nLos pulmones limpios con choque.\nEl dato decisivo es:\nAlternancia del QRS en una paciente con cáncer.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar taponamiento ante choque con yugulares ingurgitadas y pulmones limpios.\n2. ECG: bajo voltaje y alternancia eléctrica.\n3. Ecocardiograma.\n4. Líquidos IV mientras se prepara el drenaje.\n5. Pericardiocentesis urgente.\n\nPerlas de examen\n✅ Tríada de Beck: hipotensión, yugulares ingurgitadas, ruidos apagados.\n✅ Pulso paradójico.\n✅ ECG: bajo voltaje y alternancia eléctrica.\n✅ Tratamiento: pericardiocentesis.\n✅ Causas malignas frecuentes: pulmón y mama.\n\nReferencias\n• ESC Guidelines for the diagnosis and management of pericardial diseases (2015) y ESC 2025.\n• Spodick DH. Acute cardiac tamponade. N Engl J Med (2003).\n• Braunwald. Tratado de cardiología.",
    correctOptionId: "B",
    explanation: "El cáncer de mama y pulmón frecuentemente hace metástasis al pericardio produciendo un derrame masivo. El corazón se ahoga (Taponamiento Cardíaco), causando choque obstructivo con yugulares ingurgitadas pero pulmones limpios. El hallazgo patognomónico en ECG es la Alternancia Eléctrica: el corazón se balancea libremente dentro del líquido; cuando se acerca a la pared torácica el electrodo capta un QRS alto, y cuando se aleja hacia atrás capta un QRS pequeño. Requiere pericardiocentesis urgente.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., imagínate una manzana flotando en un balde de agua. Esa manzana es el corazón de la paciente. El cáncer llenó el pericardio de líquido. El corazón literalmente 'baila y se mece' con cada contracción adentro de su saco de agua. Ese balanceo acerca y aleja el corazón a los electrodos del pecho, dibujando picos altos y bajos (grande, chiquito, grande) en el electro. Es una imagen hermosa pero mortal; saca esa aguja y púnzale el pericardio subxifoideo o morirá en minutos.",
    keyPoints: [
      "Cáncer avanzado + Choque + Yugulares Ingurgitadas (Pulmón limpio) = Taponamiento Cardíaco Maligno.",
      "Signo clásico en ECG: Alternancia Eléctrica (QRS de altura oscilante latido a latido).",
      "Signo vital clásico: Pulso Paradójico."
    ]
  },
  {
    id: "umng-conv-ed2-48",
    university: "UMNG",
    examArea: "NEUROLOGÍA",
    topic: "NEUROCIRUGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Una mujer de 55 años, previamente sana, sufre un episodio de ruptura de aneurisma de la arteria comunicante anterior, desarrollando una Hemorragia Subaracnoidea (HSA) grado III de Fisher. Es llevada a quirófano y el aneurisma es exitosamente embolizado (coiling) sin complicaciones. La paciente cursa una evolución neurológica favorable en la UCI. Sin embargo, en la mañana del séptimo (7°) día post-ruptura, la paciente presenta un deterioro neurológico súbito: de estar conversando, pasa a la afasia de expresión (no puede hablar) y desarrolla una hemiparesia derecha franca. Un TAC de cráneo simple urgente no evidencia ningún re-sangrado, aumento del tamaño ventricular ni nuevas lesiones isquémicas consolidadas. ¿Cuál es el diagnóstico más probable de esta complicación retardada y cuál es la terapia preventiva/curativa específica de la patología subyacente?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Hidrocefalia comunicante aguda / Derivación ventrículo-peritoneal.",
        distractorProfile: "wrong_timing_and_symptoms",
        incorrectFeedback: "Ocurre típicamente en los primeros 3 días y causa deterioro global por hipertensión endocraneana, no una focalización cortical pura (hemiparesia). Además, el TAC la habría mostrado."
      },
      {
        id: "B",
        label: "B",
        text: "Resangrado aneurismático microscópico / Nueva intervención angiográfica.",
        distractorProfile: "wrong_timing",
        incorrectFeedback: "El pico de resangrado es en las primeras 24-48h. El aneurisma está asegurado y el TAC no muestra nueva sangre."
      },
      {
        id: "C",
        label: "C",
        text: "Vasoespasmo cerebral sintomático (Isquemia cerebral tardía) / Nimodipino y terapia de hipertensión inducida."
      },
      {
        id: "D",
        label: "D",
        text: "Convulsiones parciales complejas no motoras / Fenitoína o Levetiracetam IV.",
        distractorProfile: "possible_but_not_primary",
        incorrectFeedback: "El protocolo exige descartar y tratar el vasoespasmo en el día 7 antes de asumir epilepsia silente con déficit de Todd."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurocirugía porque evalúa las complicaciones de la hemorragia subaracnoidea según el día en que aparecen.\n\nLa clave no es pensar en resangrado.\nLa clave es:\nHemorragia subaracnoidea con déficit focal nuevo entre los días 4 y 14, sin sangrado nuevo en la TC = vasoespasmo (isquemia cerebral tardía): nimodipino y elevar la presión arterial.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Hemorragia subaracnoidea por aneurisma de la comunicante anterior, Fisher III.\n- Aneurisma embolizado sin complicaciones.\n- Al séptimo día: afasia y hemiparesia derecha súbitas.\n- TC sin sangrado nuevo, sin hidrocefalia ni infartos establecidos.\n\nEsto corresponde a:\nVasoespasmo cerebral sintomático (isquemia cerebral tardía).\n\nRecordemos las complicaciones según el tiempo:\n• Resangrado: primeras 24-72 horas (el mayor riesgo en las primeras 6 horas).\n• Hidrocefalia: aguda en los primeros días.\n• Vasoespasmo: días 4 a 14, con pico hacia el día 7.\n• Hiponatremia (pérdida cerebral de sal o secreción inadecuada de ADH): primera y segunda semana.\n• Más riesgo de vasoespasmo con más sangre en la TC (Fisher alto).\n\nPor lo tanto:\nSe mantiene nimodipino oral por 21 días (desde el diagnóstico), se asegura la euvolemia y, ante el vasoespasmo sintomático, se induce hipertensión. Si no hay mejoría, se hace angiografía con vasodilatadores intraarteriales o angioplastia.\n\n¿Por qué la opción C es la respuesta correcta?\nEl día de aparición, el déficit focal y la TC sin cambios corresponden al vasoespasmo, que se trata con nimodipino e hipertensión inducida.\n\n¿Por qué fallan las otras opciones?\n- Opción A (hidrocefalia): suele aparecer en los primeros días, produce deterioro global y se vería en la TC.\n- Opción B (resangrado): el aneurisma ya está tratado y la TC no muestra sangre nueva.\n- Opción D (convulsiones no motoras): primero se debe descartar y tratar el vasoespasmo.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Deterioro tras hemorragia subaracnoidea = resangrado.\"\nPero el examen exige priorizar:\nEl día de la complicación.\nEl dato decisivo es:\nDéficit focal al día 7 con aneurisma tratado y TC sin sangre nueva.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Asegurar el aneurisma.\n2. Nimodipino por 21 días.\n3. Vigilar el examen neurológico (Doppler transcraneal).\n4. Déficit nuevo: TC y descartar otras causas.\n5. Vasoespasmo: hipertensión inducida y angiografía.\n\nPerlas de examen\n✅ Vasoespasmo: días 4-14.\n✅ Nimodipino: mejora el pronóstico.\n✅ Mantener euvolemia, no hipovolemia.\n✅ Resangrado: primeras 24-72 horas.\n✅ Fisher alto: más riesgo de vasoespasmo.\n\nReferencias\n• AHA/ASA Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage (2023).\n• Neurocritical Care Society: Consensus on the management of aneurysmal subarachnoid hemorrhage.\n• Greenberg. Manual de neurocirugía.",
    correctOptionId: "C",
    explanation: "La sangre (productos de degradación eritrocitaria) irrita las arterias del polígono de Willis causando un vasoespasmo severo que tiene su pico patognomónico entre los días 4 a 14 post-HSA. Al cerrarse la arteria (ej. cerebral media), la paciente sufre isquemia focal (afasia/hemiparesia). Para prevenirlo, todos reciben Nimodipino oral por 21 días. Si ya se instauró el déficit, la terapia médica es inducir Hipertensión (con vasopresores) para forzar la sangre por el tubo estrecho.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., sobrevivir a un aneurisma roto el primer día no garantiza nada. La sangre que quedó nadando en la base del cerebro se vuelve tóxica a la semana. El hierro irrita tanto a las arterias que estas sufren un calambre y se estrangulan a sí mismas. Si no subes la presión arterial con Noradrenalina para empujar la sangre a la fuerza a través de esa cañería apretada, el territorio isquémico morirá por completo, dejándola hemipléjica para siempre. ¡Ojo siempre en los días 4 al 14 de la UCI neurológica!",
    keyPoints: [
      "Cronología de complicaciones post-HSA:",
      "1. Resangrado (Primeras 24-48 horas).",
      "2. Vasoespasmo e isquemia tardía (Días 4 al 14). PREVENCIÓN: Nimodipino.",
      "3. Hidrocefalia (Aguda o tardía)."
    ]
  },
  {
    id: "umng-conv-ed2-49",
    university: "UMNG",
    examArea: "PSIQUIATRÍA",
    topic: "TOXICOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un joven de 24 años con diagnóstico de Trastorno Depresivo Mayor ha estado en tratamiento con Sertralina (un ISRS) 100 mg diarios durante 6 meses con buena adherencia. El fin de semana sufrió una lesión deportiva, por lo que un médico general en urgencias le prescribió Tramadol 50 mg cada 8 horas para el dolor, el cual ha estado tomando desde hace 48 horas. Hoy el paciente es traído por sus padres por presentar intensa agitación, sudoración profusa y fiebre (39.0°C). Al examen neurológico, usted documenta la presencia de clonus inducible y espontáneo masivo en ambas extremidades inferiores (temblor rítmico oscilante), hiperreflexia generalizada (++++/++++) y temblor muscular. El paciente está rígido, pero no en 'tubo de plomo'. ¿Cuál es el diagnóstico sindrómico exacto y el antídoto farmacológico específico de rescate para casos refractarios a las benzodiacepinas?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Síndrome Neuroléptico Maligno / Dantroleno intravenoso.",
        distractorProfile: "classic_confusion",
        incorrectFeedback: "El SNM (por bloqueadores de dopamina) da fiebre y alteración mental, PERO cursa con RIGIDEZ en Tubo de Plomo e HIPORREFLEXIA, jamás con Clonus y temblor."
      },
      {
        id: "B",
        label: "B",
        text: "Síndrome Serotoninérgico / Ciproheptadina oral o por sonda nasogástrica."
      },
      {
        id: "C",
        label: "C",
        text: "Tormenta Tiroidea oculta inducida por estrés / Propranolol y PTU.",
        distractorProfile: "endocrine_mimic",
        incorrectFeedback: "Da taquicardia y fiebre, pero el clonus masivo y el antecedente farmacológico descartan esto."
      },
      {
        id: "D",
        label: "D",
        text: "Abstinencia de Benzodiacepinas cruzada con opiáceos / Flumazenil IV.",
        distractorProfile: "wrong_antidote",
        incorrectFeedback: "Dar Flumazenil aquí disminuiría el umbral convulsivo, provocando status epilepticus letal."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa el síndrome serotoninérgico.\n\nLa clave no es el dantroleno.\nLa clave es:\nISRS + tramadol + agitación, fiebre, sudoración, clonus e hiperreflexia = síndrome serotoninérgico: benzodiacepinas y ciproheptadina.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 24 años con sertralina.\n- Tramadol hace 48 horas.\n- Agitación y sudoración.\n- Fiebre.\n- Clonus e hiperreflexia.\n\nEsto corresponde a:\nSíndrome serotoninérgico.\n\nRecordemos la enfermedad:\n• Exceso de serotonina por combinación de fármacos.\n• Inicio en horas.\n• Criterios de Hunter: clonus, agitación, sudoración, temblor, hiperreflexia.\n• Tratamiento: suspender, benzodiacepinas, ciproheptadina.\n• Neuroléptico maligno: rigidez en tubo de plomo, sin clonus.\n\nPor lo tanto:\nSe suspenden los fármacos, se dan benzodiacepinas y ciproheptadina.\n\n¿Por qué la opción B es la respuesta correcta?\nNombra el síndrome y el antídoto.\n\n¿Por qué fallan las otras opciones?\n- Opción A (neuroléptico maligno): sin clonus.\n- Opción C (tormenta tiroidea): no explica el clonus.\n- Opción D (abstinencia): no corresponde.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Fiebre y rigidez = neuroléptico.\"\nPero el examen exige priorizar:\nEl clonus.\nEl dato decisivo es:\nISRS con tramadol.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Suspender.\n2. Benzodiacepinas.\n3. Ciproheptadina.\n4. Enfriar.\n5. Vigilar.\n\nPerlas de examen\n✅ Clonus.\n✅ Tramadol + ISRS.\n✅ Ciproheptadina.\n✅ Hunter.\n✅ Inicio rápido.\n\nReferencias\n• Boyer EW, Shannon M. The serotonin syndrome. N Engl J Med (2005).\n• Dunkley EJ, et al. The Hunter Serotonin Toxicity Criteria. QJM (2003).\n• Goldfrank's Toxicologic Emergencies.",
    correctOptionId: "B",
    explanation: "El Síndrome Serotoninérgico ocurre al combinar pro-serotoninérgicos (ISRS + Tramadol/Linezolid/IMAO). Clínicamente da fiebre, agitación y un pilar neuromuscular excitatorio: HIPERREFLEXIA exagerada y CLONUS espontáneo. El antídoto específico es la Ciproheptadina (bloqueador 5-HT2A).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el Tramadol engaña: es un opioide que además inhibe la recaptación de serotonina. Mezclarlo con Sertralina es una bomba atómica cerebral. Tienes que buscar clonus patelar a todo paciente agitado con fiebre en urgencias. Si el pie zapatea como ametralladora (clonus), su cerebro está reventado de serotonina. El Neuroléptico Maligno hace lo contrario: los pone tiesos como madera (tubo de plomo) y sin reflejos. Dales Lorazepam a montones y busca las píldoras de Ciproheptadina antes de que se calcine por dentro.",
    keyPoints: [
      "Síndrome Serotoninérgico: Fiebre + Agitación + HIPERREFLEXIA/CLONUS. Antídoto: Ciproheptadina.",
      "Síndrome Neuroléptico Maligno: Fiebre + Mutismo + RIGIDEZ/ARREFLEXIA (Tubo de plomo). Antídoto: Dantroleno.",
      "Tramadol + ISRS = Riesgo letal de S. Serotoninérgico."
    ]
  },
  {
    id: "umng-conv-ed2-50",
    university: "UMNG",
    examArea: "SALUD PÚBLICA Y ÉTICA",
    topic: "INFECTOLOGÍA LABORAL",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Usted es el residente de cirugía de primer año y se encuentra en plena cirugía de urgencia (laparotomía) operando a un paciente de 40 años que es portador conocido del Virus de la Inmunodeficiencia Humana (VIH) con mala adherencia al tratamiento antirretroviral (carga viral alta desconocida). En un momento de descuido durante el cierre de la pared abdominal, usted sufre un pinchazo profundo accidental en el dedo índice derecho con la aguja de sutura previamente impregnada con la sangre del paciente. Hay sangrado evidente en su guante. Después de lavar la herida con abundante agua y jabón y notificar a salud ocupacional, ¿qué conducta de Profilaxis Post-Exposición (PEP) ocupacional sistémica DEBE INICIARSE obligatoriamente según las guías mundiales y del Ministerio de Salud?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Realizar prueba rápida de VIH en el médico y, si sale negativa, observar durante 6 meses repitiendo la prueba, sin iniciar drogas tóxicas profilácticas.",
        distractorProfile: "passive_observation_dangerous",
        incorrectFeedback: "Esperar síntomas o positividad significa que te infectaste permanentemente. La profilaxis debe iniciar inmediatamente para matar el virus antes de que llegue a los ganglios."
      },
      {
        id: "B",
        label: "B",
        text: "Iniciar biterapia antirretroviral (Zidovudina/Lamivudina) durante 7 días y continuar solo si hay síntomas de primoinfección.",
        distractorProfile: "obsolete_inadequate_protocol",
        incorrectFeedback: "La PEP moderna no usa biterapia por resistencia. Siempre es triterapia y dura 28 días, no 7."
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar Terapia Antirretroviral Triple (ej. Tenofovir + Emtricitabine + Raltegravir/Dolutegravir) lo más pronto posible (idealmente en < 2 horas, máximo en < 72h) y mantenerla durante 28 días continuos."
      },
      {
        id: "D",
        label: "D",
        text: "Administrar Inmunoglobulina Humana hiperinmune anti-VIH intramuscular dosis única y realizar lavados antisépticos con cloro u óxido de etileno en la herida.",
        distractorProfile: "fake_treatment",
        incorrectFeedback: "No existe inmunoglobulina 'anti-VIH'. El cloro empeora la isquemia tisular y favorece la entrada del virus."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de salud ocupacional porque evalúa la profilaxis después de una exposición al VIH.\n\nLa clave no es esperar el resultado de la prueba.\nLa clave es:\nPinchazo con sangre de un paciente con VIH = triple terapia antirretroviral lo antes posible (idealmente en 2 horas, máximo 72) durante 28 días.\n\n¿Qué está ocurriendo realmente?\nEl residente presenta:\n- Pinchazo profundo con aguja de sutura con sangre.\n- Paciente fuente con VIH y mala adherencia (carga viral probablemente alta).\n- Sangrado evidente.\n\nEsto corresponde a:\nExposición ocupacional percutánea de alto riesgo al VIH.\n\nRecordemos el riesgo:\n• Riesgo de transmisión por pinchazo: cerca de 0,3 %.\n• Por mucosas: cerca de 0,09 %.\n• Más riesgo con aguja hueca, herida profunda, sangre visible y carga viral alta.\n• La profilaxis busca impedir que el virus se establezca en los ganglios linfáticos.\n\nPor lo tanto:\nSe lava con agua y jabón, se notifica, se toman pruebas basales al trabajador (VIH, hepatitis B y C) y se inicia lo antes posible un esquema de tres fármacos, por ejemplo tenofovir/emtricitabina + dolutegravir o raltegravir, durante 28 días. Se repiten las pruebas a las 6 y 12 semanas (o según el tipo de prueba).\n\n¿Por qué la opción C es la respuesta correcta?\nLa triple terapia iniciada pronto y mantenida 28 días es la profilaxis recomendada tras una exposición de riesgo.\n\n¿Por qué fallan las otras opciones?\n- Opción A (solo observar): pierde la oportunidad de prevenir la infección.\n- Opción B (biterapia por 7 días): el esquema actual es triple por 28 días.\n- Opción D (inmunoglobulina anti-VIH y cloro): no existe esa inmunoglobulina y los antisépticos agresivos dañan el tejido.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"El riesgo es bajo, mejor esperar la prueba.\"\nPero el examen exige priorizar:\nEl tiempo de inicio de la profilaxis.\nEl dato decisivo es:\nPinchazo profundo con sangre de una fuente con VIH no controlado.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Lavar con agua y jabón.\n2. Notificar a salud ocupacional.\n3. Evaluar el riesgo de la exposición y la fuente.\n4. Triple terapia lo antes posible por 28 días.\n5. Seguimiento serológico.\n\nPerlas de examen\n✅ Iniciar idealmente en 2 horas; máximo 72 horas.\n✅ Triple terapia por 28 días.\n✅ Riesgo por pinchazo: 0,3 %.\n✅ Hepatitis B: el riesgo es mucho mayor.\n✅ No exprimir ni usar antisépticos agresivos.\n\nReferencias\n• CDC/USPHS: Guidelines for the Management of Occupational Exposures to HIV (2013, actualización 2018).\n• OMS: Guidelines on post-exposure prophylaxis for HIV (2024).\n• Ministerio de Salud de Colombia: Guía de práctica clínica de VIH, profilaxis posexposición.",
    correctOptionId: "C",
    explanation: "El riesgo de transmisión percutánea es 0.3%. La regla de oro es iniciar PEP con un esquema de 3 antirretrovirales (Terapia Triple: típicamente Tenofovir + Emtricitabina + inhibidor de integrasa como Dolutegravir) DENTRO DE LAS PRIMERAS 2 HORAS y jamás después de 72 horas. La pastilla salvavidas debe ser tomada por 28 días completos.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el miedo al pincharse el guante y ver la sangre te paraliza. Lávate la mano en el chorro de agua con jabón normal, NO te exprimas el dedo (haces presión negativa y succionas el virus), y corre a urgencias laborales. Tienes un 'reloj dorado' de 2 horas para tomarte esa primera pastilla. Te dará náuseas, pesadillas y dolor de cabeza todo el mes, pero son los 28 días de pastillas que garantizan que el resto de tu vida sigas siendo VIH negativo.",
    keyPoints: [
      "Accidente percutáneo de alto riesgo VIH+.",
      "Esquema PEP: Triterapia (ej. Tenofovir/Emtricitabina/Dolutegravir).",
      "Tiempo de inicio: Ideal < 2 horas, máximo 72 horas.",
      "Duración: 28 días continuos."
    ]
  }
];
