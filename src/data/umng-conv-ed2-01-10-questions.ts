import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UMNG — Edición #2 (Simulacro 2) · Preguntas #01–#10.
 */
export const UMNG_CONV_ED2_01_10_QUESTIONS: TrainingQuestion[] = [
  {
    id: "umng-conv-ed2-01",
    university: "UMNG",
    examArea: "MEDICINA INTERNA",
    topic: "CARDIOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un hombre de 24 años, con antecedente de episodios esporádicos de taquicardia desde la adolescencia, ingresa a urgencias por palpitaciones de inicio brusco y mareo. Signos vitales: PA 110/70 mmHg, FC 210 lpm. El electrocardiograma (ECG) evidencia una taquicardia de complejos anchos (QRS > 0.12 s) de morfología variable, con un ritmo irregularmente irregular, y frecuencias auriculares que alcanzan los 300 lpm. El paciente se encuentra hemodinámicamente estable, conversando. Usted diagnostica una Fibrilación Auricular preexcitada (Síndrome de Wolff-Parkinson-White con FA). ¿Cuál de los siguientes medicamentos está ESTRICTAMENTE CONTRAINDICADO por riesgo de precipitar Fibrilación Ventricular y muerte súbita?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Procainamida intravenosa.",
        distractorProfile: "correct_but_different",
        incorrectFeedback: "La Procainamida (antiarrítmico de clase Ia) es el fármaco de elección en pacientes ESTABLES con FA preexcitada. Disminuye la conducción a través de la vía accesoria sin bloquear el nodo AV."
      },
      {
        id: "B",
        label: "B",
        text: "Amiodarona intravenosa."
      },
      {
        id: "C",
        label: "C",
        text: "Ibutilida intravenosa.",
        distractorProfile: "acceptable_alternative",
        incorrectFeedback: "La Ibutilida (clase III) es una alternativa aceptada en guías para revertir esta arritmia específica si no hay Procainamida."
      },
      {
        id: "D",
        label: "D",
        text: "Cardioversión eléctrica sincronizada.",
        distractorProfile: "rescue_treatment",
        incorrectFeedback: "Si el paciente se inestabiliza (o si hay duda diagnóstica), la cardioversión eléctrica es el tratamiento de rescate primario y más seguro."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cardiología porque evalúa qué fármacos están prohibidos en la fibrilación auricular preexcitada (Wolff-Parkinson-White).\n\nLa clave no es frenar el nodo AV.\nLa clave es:\nFibrilación auricular con QRS ancho, irregular y de morfología variable en un joven = FA preexcitada: están contraindicados los frenadores del nodo AV (adenosina, betabloqueadores, calcioantagonistas, digoxina y amiodarona IV).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 24 años con episodios previos de taquicardia.\n- Frecuencia de 210 lpm.\n- QRS ancho, ritmo irregularmente irregular y morfología variable.\n- Hemodinámicamente estable.\n\nEsto corresponde a:\nFibrilación auricular preexcitada por una vía accesoria (síndrome de Wolff-Parkinson-White).\n\nRecordemos la fisiopatología:\n• Normalmente el nodo AV frena los impulsos de la aurícula y protege al ventrículo.\n• La vía accesoria no tiene ese freno.\n• Si se bloquea el nodo AV, todos los impulsos pasan por la vía accesoria.\n• El ventrículo puede llegar a frecuencias tan altas que degenera en fibrilación ventricular.\n\nPor lo tanto:\nSi el paciente está inestable se hace cardioversión eléctrica sincronizada. Si está estable se usa procainamida o ibutilida IV (o cardioversión eléctrica). Después se remite a electrofisiología para ablación de la vía accesoria.\n\n¿Por qué la opción B es la respuesta correcta?\nLa amiodarona IV frena el nodo AV y puede acelerar la conducción por la vía accesoria; las guías la consideran potencialmente dañina en la FA preexcitada.\n\n¿Por qué fallan las otras opciones?\n- Opción A (procainamida): es un fármaco de elección en la FA preexcitada estable.\n- Opción C (ibutilida): es una alternativa aceptada.\n- Opción D (cardioversión eléctrica): es segura y es el tratamiento si hay inestabilidad.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"La amiodarona sirve para todas las arritmias.\"\nPero el examen exige priorizar:\nLa presencia de una vía accesoria.\nEl dato decisivo es:\nFA con QRS ancho e irregular de morfología variable.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer la FA preexcitada en el ECG.\n2. Inestable: cardioversión eléctrica sincronizada.\n3. Estable: procainamida o ibutilida.\n4. Evitar adenosina, betabloqueadores, calcioantagonistas, digoxina y amiodarona IV.\n5. Ablación de la vía accesoria.\n\nPerlas de examen\n✅ WPW en ritmo sinusal: PR corto, onda delta y QRS ancho.\n✅ FA preexcitada: QRS ancho, irregular y cambiante.\n✅ Fármacos prohibidos: \"ABCD\" (adenosina, betabloqueadores, calcioantagonistas, digoxina) y amiodarona IV.\n✅ De elección si está estable: procainamida.\n✅ Tratamiento definitivo: ablación.\n\nReferencias\n• ACC/AHA/HRS Guideline for the Management of Adult Patients With Supraventricular Tachycardia (2015).\n• ESC Guidelines for the management of patients with supraventricular tachycardia (2019).\n• Braunwald. Tratado de cardiología.",
    correctOptionId: "B",
    explanation: "La Amiodarona, así como los betabloqueadores, los calcioantagonistas (Verapamilo/Diltiazem) y la Digoxina, son fármacos frenadores del nodo AV (Fármacos \"ABCD\"). Si bloqueas el nodo AV en un paciente con WPW, toda la tormenta eléctrica de la aurícula (300 lpm) se irá por la única vía que queda libre: el haz accesorio. El ventrículo recibirá 300 latidos por minuto, colapsando instantáneamente en Fibrilación Ventricular letal. Curiosamente, la Amiodarona se usaba antes, pero las guías modernas la contraindican formalmente en FA preexcitada por reportes de aceleración de la respuesta ventricular.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., este es el clásico error de pase de turno. Llega el muchacho con el corazón a mil, ves el monitor marcando 200 y dices \"¡Pónganle una ampolla de Amiodarona!\". A los 5 minutos, el paciente hace los ojos hacia atrás y el monitor hace una línea en serrucho (Fibrilación Ventricular). El nodo AV es el \"policía\" que frena los latidos locos de la aurícula. Si tú le disparas al policía con Amiodarona, los latidos se escapan por la vía de escape de los ladrones (el Haz de Kent) y te destruyen el ventrículo. Pasa electricidad o Procainamida.",
    keyPoints: [
      "Taquicardia Irregular + QRS Ancho en joven = FA con WPW (Preexcitada).",
      "Prohibidos los fármacos \"ABCD\" (Amiodarona, Betabloqueadores, Calcioantagonistas, Digoxina).",
      "Tratamiento: Estable = Procainamida. Inestable = Cardioversión Eléctrica."
    ]
  },
  {
    id: "umng-conv-ed2-02",
    university: "UMNG",
    examArea: "PEDIATRÍA",
    topic: "INFECTOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un niño de 4 años, cuyos padres son activistas antivacunas, es traído a urgencias por presentar 4 días de fiebre alta (40°C), tos intensa, rinorrea profusa y conjuntivitis bilateral con fotofobia. El día de hoy inició una erupción cutánea maculopapular eritematosa que comenzó en la línea de implantación del cabello y el rostro, y se está extendiendo hacia el tronco. Al examinar la cavidad oral, usted observa pequeñas lesiones puntiformes blancas rodeadas de un halo rojo en la mucosa de los carrillos, a la altura de los molares inferiores. Además del soporte hídrico y control térmico, ¿qué intervención farmacológica ESPECÍFICA ha demostrado reducir la morbimortalidad en esta enfermedad, particularmente previniendo secuelas oculares y respiratorias?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Administración de Aciclovir intravenoso por 14 días.",
        distractorProfile: "wrong_disease_treatment",
        incorrectFeedback: "El Aciclovir es el tratamiento para la infección por el virus del Herpes Simple o Varicela Zóster grave. El Sarampión es causado por un Paramyxovirus que no responde al aciclovir."
      },
      {
        id: "B",
        label: "B",
        text: "Administración de altas dosis de Vitamina A (Retinol) en dos días consecutivos."
      },
      {
        id: "C",
        label: "C",
        text: "Inicio empírico de Ribavirina y Palivizumab.",
        distractorProfile: "experimental_or_wrong_virus",
        incorrectFeedback: "La Ribavirina se ha usado experimentalmente in vitro, y el Palivizumab es un anticuerpo monoclonal específico profiláctico para el Virus Sincitial Respiratorio (VSR) en prematuros. No tienen rol aquí."
      },
      {
        id: "D",
        label: "D",
        text: "Prescripción de Inmunoglobulina Humana Intravenosa (IGIV) de urgencia.",
        distractorProfile: "different_exanthem",
        incorrectFeedback: "La IGIV es el tratamiento de elección para la Enfermedad de Kawasaki (que da fiebre, ojo rojo, pero sin secreción, y lengua en fresa, no manchas de Koplik)."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría e infectología porque evalúa el sarampión y el único tratamiento que reduce su mortalidad.\n\nLa clave no es un antiviral.\nLa clave es:\nFiebre + tos, coriza y conjuntivitis + manchas de Koplik + exantema que baja desde la cara = sarampión: vitamina A en dosis altas por 2 días.\n\n¿Qué está ocurriendo realmente?\nEl niño presenta:\n- 4 años, no vacunado.\n- Fiebre alta con tos, rinorrea y conjuntivitis con fotofobia.\n- Exantema maculopapular que empieza en la línea del cabello y baja al tronco.\n- Puntos blancos con halo rojo en la mucosa de los carrillos (manchas de Koplik).\n\nEsto corresponde a:\nSarampión.\n\nRecordemos la enfermedad:\n• Lo causa un paramixovirus muy contagioso.\n• Pródromo: fiebre con las \"3 C\" (tos, coriza y conjuntivitis).\n• Las manchas de Koplik aparecen antes del exantema.\n• El sarampión agota la vitamina A, y su déficit daña la córnea y los epitelios respiratorios.\n• Complicaciones: neumonía (la principal causa de muerte), otitis, diarrea, encefalitis y ceguera.\n\nPor lo tanto:\nSe da soporte (líquidos, control de la fiebre) y vitamina A oral: 200.000 UI en mayores de 12 meses, 100.000 UI entre 6 y 12 meses y 50.000 UI en menores de 6 meses, un día y repetida al día siguiente. Se aísla al paciente y se notifica de inmediato al sistema de vigilancia.\n\n¿Por qué la opción B es la respuesta correcta?\nLa vitamina A reduce la mortalidad, la neumonía y las complicaciones oculares del sarampión, por eso la OMS la recomienda en todos los niños con la enfermedad.\n\n¿Por qué fallan las otras opciones?\n- Opción A (aciclovir): sirve para herpes y varicela, no para el sarampión.\n- Opción C (ribavirina y palivizumab): el palivizumab previene el virus sincitial respiratorio; la ribavirina no es el tratamiento estándar.\n- Opción D (inmunoglobulina IV): es el tratamiento de la enfermedad de Kawasaki.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Es un virus, no hay tratamiento específico.\"\nPero el examen exige priorizar:\nLa intervención que reduce la mortalidad.\nEl dato decisivo es:\nManchas de Koplik en un niño no vacunado.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer el sarampión.\n2. Aislamiento respiratorio.\n3. Vitamina A por 2 días.\n4. Soporte y vigilancia de complicaciones.\n5. Notificación inmediata y vacunación de los contactos.\n\nPerlas de examen\n✅ Pródromo: tos, coriza y conjuntivitis.\n✅ Manchas de Koplik: signo característico.\n✅ El exantema baja de la cabeza a los pies.\n✅ Tratamiento que reduce la mortalidad: vitamina A.\n✅ Causa más frecuente de muerte: neumonía.\n\nReferencias\n• OMS: Measles vaccines: WHO position paper y recomendaciones de vitamina A en el sarampión.\n• American Academy of Pediatrics: Red Book, Measles.\n• Ministerio de Salud de Colombia e INS: Protocolo de vigilancia de sarampión y rubéola.",
    correctOptionId: "B",
    explanation: "La OMS y la Academia Americana de Pediatría recomiendan enfáticamente la administración de Vitamina A a todos los niños con Sarampión agudo (independientemente de su estado nutricional previo). El sarampión agota drásticamente las reservas de vitamina A, provocando daño masivo en los epitelios (cornea y mucosa respiratoria). Dar 200.000 UI (en niños > 1 año) por dos días reduce significativamente el riesgo de ceguera (xeroftalmía), neumonía, diarrea severa y la mortalidad global en un 50%.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., los \"punticos blancos como granos de sal sobre fondo rojo\" adentro de los cachetes son las manchas de Koplik. Si las ves, no hay duda diagnóstica. El sarampión no mata por la fiebre; mata porque desnuda el epitelio de los pulmones dejando entrar neumococos, y destruye la córnea dejando ciego al niño. La Vitamina A funciona como un escudo regenerador exprés para estas mucosas. Denuncie epidemiológicamente el caso, aísle al paciente, y dele sus perlas de retinol.",
    keyPoints: [
      "Fiebre + Tos, Coriza, Conjuntivitis + Manchas de Koplik = Sarampión.",
      "Tratamiento que reduce la mortalidad y previene la ceguera/neumonía = Vitamina A a dosis altas."
    ]
  },
  {
    id: "umng-conv-ed2-03",
    university: "UMNG",
    examArea: "GINECOLOGÍA Y OBSTETRICIA",
    topic: "ENDOCRINOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Mujer de 21 años, primigestante con edad gestacional calculada por FUM de 10 semanas, acude a urgencias por hiperemesis gravídica severa y sangrado vaginal escaso. Al examen físico, llama la atención una paciente agitada, sudorosa, con temblor fino distal y una frecuencia cardíaca de 135 lpm (taquicardia sinusal). Al tacto bimanual, el fondo uterino se palpa a nivel de la cicatriz umbilical (tamaño uterino discordante, mayor a la edad gestacional esperada). Se realiza ecografía transvaginal que no evidencia saco gestacional ni feto, sino una cavidad uterina ocupada por una masa hiperecogénica con múltiples áreas quísticas (patrón en \"tormenta de nieve\"). Laboratorios: beta-hCG cuantitativa > 500.000 UI/L. ¿Cuál es el mecanismo fisiopatológico que explica la taquicardia, la agitación y el temblor en esta paciente?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Reacción simpaticomimética secundaria al estrés de la hiperemesis y la deshidratación aguda.",
        distractorProfile: "partial_truth",
        incorrectFeedback: "Aunque la deshidratación causa taquicardia, no explica el temblor fino, la sudoración profusa y la agitación neurológica de manera tan focal en ausencia de choque grave."
      },
      {
        id: "B",
        label: "B",
        text: "Metástasis pulmonares y cerebrales subclínicas derivadas de la proliferación trofoblástica.",
        distractorProfile: "rare_complication",
        incorrectFeedback: "El Coriocarcinoma (malignidad) puede hacer metástasis a pulmón y cerebro, pero este cuadro clínico agudo en una mola intacta de 10 semanas se explica por la endocrinología cruzada, no por metástasis."
      },
      {
        id: "C",
        label: "C",
        text: "Hipertiroidismo secundario a la homología estructural entre la hCG y la TSH (comparten la subunidad alfa y sus subunidades beta son similares), que permite a la hCG estimular el receptor de TSH."
      },
      {
        id: "D",
        label: "D",
        text: "Síndrome de respuesta inflamatoria sistémica desencadenada por infección intraamniótica subclínica.",
        distractorProfile: "unrelated_pathology",
        incorrectFeedback: "No hay fiebre ni signos locales de infección (líquido fétido), y no concuerda con la ecografía de degeneración hidrópica de las vellosidades."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ginecología porque evalúa el hipertiroidismo en la mola hidatiforme.\n\nLa clave no es el estrés.\nLa clave es:\nMola completa con hCG muy alta + taquicardia, temblor y agitación = hipertiroidismo porque la hCG estimula el receptor de TSH (son moléculas parecidas).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 21 años, 10 semanas.\n- Hiperemesis y sangrado.\n- Taquicardia, temblor y agitación.\n- Útero más grande de lo esperado.\n- Imagen en tormenta de nieve.\n- β-hCG mayor de 500.000.\n\nEsto corresponde a:\nMola hidatiforme completa con hipertiroidismo.\n\nRecordemos la enfermedad:\n• hCG y TSH comparten la subunidad alfa y sus subunidades beta se parecen.\n• Con hCG muy alta, estimula el receptor de TSH.\n• Otros hallazgos: hiperemesis, preeclampsia temprana y quistes tecaluteínicos.\n• Tratamiento: aspiración y seguimiento con hCG.\n\nPor lo tanto:\nSe controla el hipertiroidismo (betabloqueador), se evacúa la mola y se sigue la hCG.\n\n¿Por qué la opción C es la respuesta correcta?\nExplica el mecanismo.\n\n¿Por qué fallan las otras opciones?\n- Opción A (estrés): no explica todo.\n- Opción B (metástasis): no causa estos síntomas.\n- Opción D (infección): no hay feto ni amnios.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Taquicardia = deshidratación.\"\nPero el examen exige priorizar:\nLa hCG.\nEl dato decisivo es:\nhCG mayor de 500.000.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Ecografía.\n2. hCG.\n3. Función tiroidea.\n4. Aspiración.\n5. Seguimiento.\n\nPerlas de examen\n✅ Tormenta de nieve.\n✅ hCG muy alta.\n✅ Hipertiroidismo.\n✅ Útero grande.\n✅ Seguimiento con hCG.\n\nReferencias\n• ACOG Practice Bulletin No. 53: Diagnosis and Treatment of Gestational Trophoblastic Disease (2004, reafirmado).\n• FIGO Cancer Report: Gestational trophoblastic disease (2021).\n• Williams. Obstetricia.",
    correctOptionId: "C",
    explanation: "Las hormonas glucoproteicas TSH, FSH, LH y hCG comparten exactamente la misma subunidad alfa. Cuando la hCG se eleva a niveles astronómicos (como ocurre en la Mola Hidatidiforme Completa, frecuentemente > 100.000 o 500.000 UI/L), el cuerpo se confunde. La hCG masiva se une a los receptores de TSH en la glándula tiroides, sobreestimulándola y produciendo un Hipertiroidismo clínico severo (tirotoxicosis). Por esto, antes de evacuar una mola con estos síntomas (Legrado), es obligatorio estabilizar a la paciente con betabloqueadores (Propranolol) para evitar una tormenta tiroidea letal en el quirófano.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el cuerpo de la mujer no sabe distinguir entre TSH y hCG cuando hay demasiada cantidad. Esa matriz llena de racimos de uvas (la mola) está produciendo tanta hormona del embarazo que la glándula tiroides en el cuello recibe la señal de \"¡Trabaja, trabaja, trabaja!\". La paciente empieza a sudar, tiembla y el corazón se le sale del pecho como si tuviera la enfermedad de Graves. Antes de llamar al anestesiólogo para rasparle el útero (AMEU), bájale las revoluciones con Propranolol.",
    keyPoints: [
      "Mola Hidatidiforme (\"tormenta de nieve\") -> Cursa con hCG altísima.",
      "Como la hCG es prima gemela de la TSH (misma subunidad alfa), la mola puede causar Hipertiroidismo Severo.",
      "Siempre revisar tiroides y frenar con Propranolol antes del Legrado por Aspiración."
    ]
  },
  {
    id: "umng-conv-ed2-04",
    university: "UMNG",
    examArea: "CIRUGÍA GENERAL",
    topic: "GASTROENTEROLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Mujer de 76 años, con historia de episodios recurrentes de cólico biliar que nunca fueron operados, asiste a urgencias por un cuadro de 4 días de dolor abdominal tipo cólico difuso, distensión severa, vómitos fecaloideos y ausencia de deposiciones. Al examen físico, el abdomen es globoso, doloroso, con ruidos intestinales metálicos y de lucha. Se solicita una radiografía simple de abdomen en bipedestación. Usted observa dilatación severa de asas de intestino delgado con niveles hidroaéreos múltiples. Llama la atención la presencia de aire en la vía biliar (aerobilia) en el hipocondrio derecho y una imagen radiopaca ovalada calcificada aislada en la fosa ilíaca derecha. ¿Cuál es el diagnóstico más probable que explica esta tríada radiológica?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Colangitis aguda grave por bacterias productoras de gas.",
        distractorProfile: "wrong_clinical_picture",
        incorrectFeedback: "La colangitis aguda daría fiebre de 40°C, ictericia y choque (Tríada de Charcot), pero no produce una obstrucción intestinal mecánica franca ni un cálculo calcificado flotando en la fosa ilíaca derecha."
      },
      {
        id: "B",
        label: "B",
        text: "Perforación diverticular con neumoperitoneo secundario.",
        distractorProfile: "misinterpretation",
        incorrectFeedback: "La perforación diverticular da aire libre subdiafragmático (neumoperitoneo), no aerobilia, y el cuadro suele acompañarse de peritonitis marcada, no de obstrucción simple de intestino delgado."
      },
      {
        id: "C",
        label: "C",
        text: "Íleo biliar (tríada de Rigler)."
      },
      {
        id: "D",
        label: "D",
        text: "Isquemia mesentérica con neumatosis portal.",
        distractorProfile: "different_finding",
        incorrectFeedback: "El gas en la isquemia mesentérica se ve en la pared del intestino (neumatosis) y viaja a la vena porta periférica del hígado, no dibuja el árbol biliar central. Y cursa con acidosis láctica letal, no un cólico obstructivo indolente de 4 días."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía porque evalúa el íleo biliar y su imagen radiológica característica.\n\nLa clave no es pensar en una colangitis.\nLa clave es:\nAnciana con historia biliar + obstrucción intestinal + aerobilia + cálculo en la fosa ilíaca derecha = íleo biliar (tríada de Rigler).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 76 años con cólicos biliares nunca operados.\n- Dolor tipo cólico, distensión, vómito fecaloide y ausencia de deposiciones.\n- Ruidos intestinales metálicos.\n- Radiografía: asas de delgado dilatadas, aire en la vía biliar y una imagen calcificada en la fosa ilíaca derecha.\n\nEsto corresponde a:\nÍleo biliar.\n\nRecordemos la fisiopatología:\n• La inflamación repetida pega la vesícula al duodeno.\n• Se forma una fístula entre la vesícula y el duodeno.\n• Un cálculo grande (más de 2,5 cm) pasa al intestino.\n• Se atasca en el íleon terminal, la parte más estrecha.\n• El aire del intestino entra a la vía biliar por la fístula: aerobilia.\n• El síndrome de Bouveret es la variante en que el cálculo obstruye la salida del estómago o el duodeno.\n\nPor lo tanto:\nSe reanima con líquidos y descompresión con sonda nasogástrica, y se hace laparotomía o laparoscopia con enterolitotomía (extraer el cálculo por una incisión en el intestino, por encima de la obstrucción). La fístula y la vesícula se manejan después, en un segundo tiempo, en la mayoría de los ancianos.\n\n¿Por qué la opción C es la respuesta correcta?\nLa combinación de obstrucción intestinal, aerobilia y cálculo ectópico es la tríada de Rigler, característica del íleo biliar.\n\n¿Por qué fallan las otras opciones?\n- Opción A (colangitis por bacterias productoras de gas): produce fiebre, ictericia y dolor, pero no una obstrucción intestinal con un cálculo en la fosa ilíaca.\n- Opción B (perforación diverticular): produce aire libre bajo el diafragma y peritonitis, no aerobilia.\n- Opción D (isquemia mesentérica con gas portal): el gas está en la pared intestinal y en la periferia del hígado, y hay acidosis láctica grave.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Aire en la vía biliar = infección o manipulación endoscópica.\"\nPero el examen exige priorizar:\nLa combinación con obstrucción intestinal.\nEl dato decisivo es:\nAerobilia + obstrucción de delgado + cálculo en la fosa ilíaca derecha.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar en el anciano con obstrucción intestinal e historia biliar.\n2. Buscar la tríada de Rigler (la TC la muestra mejor).\n3. Reanimación y descompresión.\n4. Enterolitotomía.\n5. Manejo de la fístula en un segundo tiempo si es necesario.\n\nPerlas de examen\n✅ Tríada de Rigler: obstrucción intestinal, aerobilia y cálculo ectópico.\n✅ Sitio más frecuente de impactación: íleon terminal.\n✅ Fístula más frecuente: colecistoduodenal.\n✅ Bouveret: obstrucción a la salida del estómago.\n✅ Más frecuente en mujeres ancianas.\n\nReferencias\n• Sabiston. Tratado de cirugía.\n• Schwartz. Principios de cirugía.\n• Ploneda-Valencia CF, et al. Gallstone ileus: an overview of the literature. Rev Gastroenterol Mex (2017).",
    correctOptionId: "C",
    explanation: "Tras múltiples episodios de colecistitis crónica, la vesícula inflamada se pega al duodeno y se perfora hacia él, creando una fístula (fístula colecistoduodenal). Al existir esta fístula, un cálculo gigante (> 2.5 cm) cae al duodeno y viaja por el intestino hasta que se atasca en el punto más estrecho: la válvula ileocecal en fosa ilíaca derecha. La presencia de la fístula permite que el gas del intestino suba a la vía biliar (Aerobilia). Esto configura la clásica Tríada de Rigler. El tratamiento es la laparotomía con enterolitotomía (cortar el intestino, sacar la piedra y cerrar).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el cuerpo humano es increíblemente ingenioso. Si una vesícula está llena de rocas y su salida natural está tapada, la vesícula simplemente \"derrite\" el duodeno que tiene al lado y escupe la roca hacia el intestino para vaciarse. El problema es que esa roca viaja por todo el yeyuno hasta llegar a la \"puerta de salida\" (la válvula ileocecal) y ahí se traba, causando una obstrucción mecánica total. Como quedó un túnel abierto entre el intestino y la vesícula, el aire de los pedos se sube directo al hígado (aerobilia). Mete a la abuela al quirófano, hazle un tajo al íleon, saca la piedra y listo. (La vesícula ni la toques en esa urgencia, ya quedó fistulizada y tranquila).",
    keyPoints: [
      "Tríada de Rigler radiológica: 1. Obstrucción Intestinal + 2. Aerobilia + 3. Cálculo en fosa ilíaca derecha.",
      "Diagnóstico: Íleo Biliar.",
      "El cálculo pasó al intestino a través de una fístula colecistoduodenal."
    ]
  },
  {
    id: "umng-conv-ed2-05",
    university: "UMNG",
    examArea: "NEUROLOGÍA",
    topic: "URGENCIAS",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un hombre de 45 años, previamente sano y sin factores de riesgo cardiovascular, es llevado a urgencias por su esposa. Refiere que mientras levantaba unas cajas pesadas, presentó de manera súbita y explosiva el \"peor dolor de cabeza de toda su vida\" (cefalea en trueno), asociado a fotofobia y vómito. Al ingreso, el paciente se encuentra con Glasgow 15, alerta, quejándose intensamente del dolor y con leve rigidez de nuca a la exploración. Dado que ha transcurrido un lapso de 14 horas desde el inicio del dolor, usted solicita un TAC de cráneo simple de urgencia. El radiólogo reporta que el TAC es completamente NORMAL, sin evidencia de sangrado hiperdenso. Teniendo en cuenta la altísima sospecha clínica, ¿cuál es el paso de protocolo OBLIGATORIO a seguir antes de descartar el cuadro?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Solicitar una Resonancia Magnética Cerebral con gadolinio para detectar microsangrados.",
        distractorProfile: "over_investigation",
        incorrectFeedback: "La Resonancia Magnética no es de primera línea en la urgencia aguda por tiempo y poca superioridad sobre la PL en buscar productos de degradación sanguínea a las 14 horas de evolución."
      },
      {
        id: "B",
        label: "B",
        text: "Dar de alta con AINEs potentes, diagnosticando Migraña aguda refractaria.",
        distractorProfile: "lethal_error",
        incorrectFeedback: "El error más demandado en urgencias neurológicas. Dar de alta a un paciente con \"la peor cefalea de su vida\" solo porque el TAC es normal es firmar su sentencia de muerte. Hará un resangrado aneurismático en los próximos días que será fatal."
      },
      {
        id: "C",
        label: "C",
        text: "Realizar una Punción Lumbar en busca de eritrocitos y xantocromía en el LCR."
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar Nimodipino oral e interconsultar a neurocirugía de manera preventiva.",
        distractorProfile: "premature_treatment",
        incorrectFeedback: "El Nimodipino es excelente para evitar el vasoespasmo post-HSA, pero no se inicia sin haber confirmado el diagnóstico previamente."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de urgencias y neurología porque evalúa cómo descartar una hemorragia subaracnoidea cuando la TC sale normal.\n\nLa clave no es confiar en una TC normal.\nLa clave es:\nCefalea en trueno con TC normal tomada después de 6 horas = punción lumbar para buscar glóbulos rojos y xantocromía.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 45 años con cefalea súbita y explosiva durante un esfuerzo (\"la peor de su vida\").\n- Fotofobia, vómito y leve rigidez de nuca.\n- Glasgow 15.\n- TC simple normal a las 14 horas del inicio.\n\nEsto corresponde a:\nSospecha alta de hemorragia subaracnoidea aneurismática con TC negativa.\n\nRecordemos la sensibilidad de la TC:\n• En las primeras 6 horas, la TC de buena calidad detecta casi el 100 % de las hemorragias.\n• Con el paso de las horas la sangre se diluye y la sensibilidad baja.\n• La xantocromía (color amarillo del LCR por la degradación de la hemoglobina) aparece desde unas 12 horas después.\n• Un sangrado no diagnosticado puede repetirse, y el resangrado tiene una mortalidad muy alta.\n\nPor lo tanto:\nSe hace la punción lumbar. Si muestra glóbulos rojos que no disminuyen en los tubos sucesivos o xantocromía, se confirma la hemorragia y se hace angio-TC para buscar el aneurisma, con manejo por neurocirugía (nimodipino, control de la presión y tratamiento del aneurisma).\n\n¿Por qué la opción C es la respuesta correcta?\nLa punción lumbar detecta la sangre o sus productos de degradación cuando la TC ya no es suficientemente sensible.\n\n¿Por qué fallan las otras opciones?\n- Opción A (resonancia con gadolinio): no es el estudio estándar en urgencias para descartar la hemorragia.\n- Opción B (dar de alta como migraña): deja sin diagnóstico un aneurisma roto con riesgo de resangrado mortal.\n- Opción D (nimodipino sin diagnóstico): se inicia cuando se confirma la hemorragia, no antes.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"TC normal = no hay sangrado.\"\nPero el examen exige priorizar:\nEl tiempo transcurrido desde el inicio del dolor.\nEl dato decisivo es:\nTC normal tomada 14 horas después de una cefalea en trueno.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Cefalea en trueno: TC simple urgente.\n2. TC positiva: angio-TC y neurocirugía.\n3. TC negativa después de 6 horas: punción lumbar.\n4. Punción positiva: angio-TC.\n5. Nimodipino y tratamiento del aneurisma.\n\nPerlas de examen\n✅ \"La peor cefalea de mi vida\" = hemorragia subaracnoidea hasta demostrar lo contrario.\n✅ Causa más frecuente no traumática: aneurisma roto.\n✅ Xantocromía: sangrado de más de 12 horas.\n✅ Nimodipino: previene el daño por vasoespasmo.\n✅ Complicaciones: resangrado, vasoespasmo, hidrocefalia e hiponatremia.\n\nReferencias\n• AHA/ASA Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage (2023).\n• Perry JJ, et al. Sensitivity of computed tomography performed within six hours of onset of headache. BMJ (2011).\n• Adams y Victor. Principios de neurología.",
    correctOptionId: "C",
    explanation: "El TAC de cráneo tiene una sensibilidad cercana al 98% si se toma en las primeras 6 horas de la ruptura del aneurisma. Sin embargo, a medida que pasan las horas (el paciente lleva 14), la sangre en el espacio subaracnoideo se \"lava\" o se isodensa con el parénquima, haciendo que el TAC pueda salir falsamente normal. Las guías son estrictas: Si hay clínica clásica de HSA y el TAC es NEGATIVO, es OBLIGATORIO realizar una Punción Lumbar. Se busca un LCR sanguinolento que no aclare entre los tubos, o la presencia de Xantocromía (coloración amarillenta del LCR dada por la degradación de la hemoglobina a bilirrubina, la cual tarda al menos 12 horas en aparecer, por lo que es perfecta para este paciente).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., si este señor tosió o hizo fuerza y sintió que alguien le pegaba un batazo en la base del cráneo, una arteria del polígono de Willis se acaba de romper (Aneurisma). La sangre irrita las meninges y da esa rigidez de nuca. Si pasaron 14 horas, los macrófagos del líquido cefalorraquídeo ya se comieron los glóbulos rojos, por lo que el TAC no verá la sangre blanca brillante. Pero si le metes la aguja en la columna lumbar, el líquido saldrá amarillo como aceite viejo (Xantocromía). Ese es el \"cadáver\" de los glóbulos rojos. Búscalo, pide la panangiografía y llámale al neurocirujano.",
    keyPoints: [
      "\"Peor dolor de cabeza de su vida\" súbito = Hemorragia Subaracnoidea.",
      "Paso 1: TAC Cráneo Simple.",
      "Paso 2 (Si el TAC es Normal pero la clínica persiste): Punción Lumbar buscando Xantocromía o sangre."
    ]
  },
  {
    id: "umng-conv-ed2-06",
    university: "UMNG",
    examArea: "PEDIATRÍA",
    topic: "NEONATOLOGÍA - CIRUGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Inmediatamente tras un parto vaginal fortuito en el hogar atendido por parteras, una ambulancia trae a urgencias a un neonato masculino a término de 30 minutos de vida. Al desnudar al bebé en la cuna térmica, usted evidencia una malformación severa de la pared abdominal: hay asas de intestino delgado y grueso completamente evisceradas (expuestas al aire libre), a través de un defecto ubicado justo a la derecha del cordón umbilical. Las asas se ven engrosadas, edematosas, sin ninguna membrana protectora o saco que las cubra, y el cordón umbilical está insertado normalmente a la izquierda del defecto. El neonato se encuentra vigoroso, llorando y sonrosado. ¿Cuál es el cuidado médico prequirúrgico PRIORITARIO e INMEDIATO en la sala de partos/urgencias para este defecto específico?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Reducir manualmente las asas intestinales al interior del abdomen para prevenir isquemia masiva.",
        distractorProfile: "lethal_action",
        incorrectFeedback: "Reducir las asas a la fuerza en la sala de urgencias es criminal. El abdomen del bebé no está \"acostumbrado\" a tener los intestinos adentro (perdieron su derecho a domicilio). Empujarlos a la fuerza causará Síndrome Compartimental Abdominal agudo: elevación del diafragma (asfixia) y colapso de la vena cava (choque obstructivo y muerte)."
      },
      {
        id: "B",
        label: "B",
        text: "Envolver de inmediato las asas expuestas en un plástico estéril o apósitos húmedos estériles e iniciar líquidos intravenosos a altos flujos."
      },
      {
        id: "C",
        label: "C",
        text: "Administrar antibióticos profilácticos y esperar el cierre espontáneo con maduración epitelial tópica.",
        distractorProfile: "ineffective_treatment",
        incorrectFeedback: "Esto no cierra espontáneamente; requiere reducción paulatina quirúrgica o cierre primario si cabe."
      },
      {
        id: "D",
        label: "D",
        text: "Pasar una sonda orogástrica y presionar el abdomen con vendajes de compresión fuerte.",
        distractorProfile: "harmful_intervention",
        incorrectFeedback: "La compresión fuerte matará al intestino por estrangulación isquémica."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía pediátrica porque evalúa el manejo inicial de la gastrosquisis.\n\nLa clave no es meter las asas.\nLa clave es:\nGastrosquisis = cubrir las asas con plástico estéril o apósitos húmedos estériles y dar líquidos IV.\n\n¿Qué está ocurriendo realmente?\nEl neonato presenta:\n- 30 minutos de vida.\n- Asas expuestas sin saco.\n- Defecto a la derecha del cordón.\n- Asas engrosadas.\n- Vigoroso.\n\nEsto corresponde a:\nGastrosquisis.\n\nRecordemos el manejo:\n• Las asas pierden calor y agua.\n• Cubrir con plástico estéril.\n• Colocar de lado para no torcer los vasos.\n• Sonda gástrica.\n• Líquidos y antibióticos.\n• Cirugía pediátrica.\n\nPor lo tanto:\nSe cubren las asas, se dan líquidos y se remite.\n\n¿Por qué la opción B es la respuesta correcta?\nProtege las asas.\n\n¿Por qué fallan las otras opciones?\n- Opción A (reducir): puede lesionar.\n- Opción C (esperar): no cierra.\n- Opción D (compresión): daña las asas.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que meter las asas.\"\nPero el examen exige priorizar:\nProteger.\nEl dato decisivo es:\nAsas expuestas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Cubrir.\n2. Temperatura.\n3. Sonda.\n4. Líquidos.\n5. Cirugía.\n\nPerlas de examen\n✅ Sin saco.\n✅ A la derecha.\n✅ Plástico estéril.\n✅ Líquidos.\n✅ Cirugía.\n\nReferencias\n• Holcomb y Ashcraft. Cirugía pediátrica.\n• Nelson. Tratado de pediatría.\n• Cloherty. Manual de neonatología.",
    correctOptionId: "B",
    explanation: "Al no tener saco amniótico que los cubra (Gastrosquisis), los intestinos están expuestos al aire acondicionado del hospital. La pérdida de calor (hipotermia severa) y la evaporación de agua (deshidratación fulminante) es inmensa. La conducta primaria es envolver las vísceras en una bolsa de plástico estéril (Silo bag) (o gasas empapadas en suero tibio y envueltas en plástico) para mantenerlas húmedas y calientes, canalizar una vía para reanimación hídrica agresiva (doble de lo normal) y colocar sonda orogástrica para que los intestinos no se inflen con aire. Posteriormente, cirugía pediátrica las irá introduciendo lentamente en varios días usando el silo colgado sobre la cuna.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., este bebé nació con sus tripas por fuera y nadaron 9 meses en el líquido amniótico, por eso se ven engrosadas y rígidas (peritonitis química). Si las dejas expuestas a la luz de la camilla, el calor del bebé se va a evaporar por el intestino en 15 minutos. Cúbrelas rápido con una bolsa plástica estéril, ponlas \"hacia arriba\" sostenidas para que las venas mesentéricas no se ahorquen, y mándale el doble de líquidos por la vena. ¡El cirujano pediatra se encargará de hacerle \"campo\" en la panza poco a poco!",
    keyPoints: [
      "Neonato con intestino expuesto SIN saco protector = Gastrosquisis.",
      "Peligro principal inmediato: Hipotermia y Deshidratación masiva.",
      "Acción 1: Envolver en bolsa estéril (Silo) + Líquidos IV altos flujos + Sonda orogástrica a derivación."
    ]
  },
  {
    id: "umng-conv-ed2-07",
    university: "UMNG",
    examArea: "NEFROLOGÍA",
    topic: "MEDICINA INTERNA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un hombre de 50 años, con diagnóstico reciente de Síndrome Nefrótico secundario a una Nefropatía Membranosa (proteinuria de 8 gramos/24h, albúmina sérica de 2.1 g/dL, edema bimaléolar masivo), asiste de urgencia refiriendo un inicio súbito y desgarrador de dolor en fosa lumbar izquierda que se irradia hacia el flanco. Adicionalmente, el paciente nota la aparición aguda de unas venas dilatadas en su escroto izquierdo (varicocele de novo) y la orina se tornó de color rojo intenso (hematuria macroscópica). Se descarta litiasis por ecografía. ¿Cuál es el evento fisiopatológico MÁS PROBABLE que explica esta complicación catastrófica y súbita en el contexto de su patología de base?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Ruptura de quistes renales bilaterales ocultos.",
        distractorProfile: "partial_symptoms",
        incorrectFeedback: "La poliquistosis renal da dolor y hematuria, pero no produce un varicocele de novo como rasgo distintivo, ni es la complicación temida principal del síndrome nefrótico."
      },
      {
        id: "B",
        label: "B",
        text: "Trombosis Aguda de la Vena Renal izquierda por estado de hipercoagulabilidad."
      },
      {
        id: "C",
        label: "C",
        text: "Hemorragia subcapsular renal masiva por biopsia previa inadvertida.",
        distractorProfile: "wrong_etiology",
        incorrectFeedback: "Aunque la biopsia tiene riesgo de sangrado, la aparición del varicocele y el contexto sistémico hipercoagulable orientan a la oclusión vascular."
      },
      {
        id: "D",
        label: "D",
        text: "Disección aguda de la arteria renal secundaria a placas ateroscleróticas masivas por dislipidemia nefrótica.",
        distractorProfile: "arterial_vs_venous",
        incorrectFeedback: "La disección arterial renal causaría dolor isquémico agudo e hipertensión refractaria (vía renina), pero no da hematuria macroscópica franca como síntoma principal ni obstruye el retorno venoso escrotal."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de nefrología porque evalúa una complicación trombótica del síndrome nefrótico.\n\nLa clave no es pensar en un cálculo renal.\nLa clave es:\nSíndrome nefrótico (sobre todo membranoso) + dolor lumbar súbito + hematuria + varicocele izquierdo nuevo = trombosis de la vena renal izquierda.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Síndrome nefrótico por nefropatía membranosa con albúmina de 2,1 g/dL.\n- Dolor lumbar izquierdo súbito.\n- Hematuria macroscópica.\n- Varicocele izquierdo de aparición reciente.\n- Ecografía sin cálculos.\n\nEsto corresponde a:\nTrombosis aguda de la vena renal izquierda.\n\nRecordemos la fisiopatología:\n• En el síndrome nefrótico se pierden por la orina anticoagulantes naturales como la antitrombina III.\n• El hígado produce más fibrinógeno y factores de coagulación.\n• Se genera un estado de hipercoagulabilidad.\n• La nefropatía membranosa es la que más se asocia a trombosis de la vena renal.\n• La vena testicular izquierda drena en la vena renal izquierda: si esta se tapa, aparece el varicocele.\n\nPor lo tanto:\nSe confirma con angio-TC, resonancia o ecografía Doppler y se inicia anticoagulación (heparina y luego anticoagulante oral) mientras persista el síndrome nefrótico. La trombólisis o trombectomía se reserva para casos graves con falla renal aguda o extensión a la cava.\n\n¿Por qué la opción B es la respuesta correcta?\nLa trombosis de la vena renal izquierda explica el dolor lumbar, la hematuria y el varicocele izquierdo nuevo en un paciente hipercoagulable.\n\n¿Por qué fallan las otras opciones?\n- Opción A (ruptura de quistes renales): no produce varicocele ni es una complicación del síndrome nefrótico.\n- Opción C (hemorragia subcapsular por biopsia): no explica el varicocele ni hay antecedente claro.\n- Opción D (disección de la arteria renal): produce dolor e hipertensión, pero no obstruye el drenaje venoso del testículo.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Dolor lumbar con hematuria = cálculo renal.\"\nPero el examen exige priorizar:\nEl estado de hipercoagulabilidad del síndrome nefrótico.\nEl dato decisivo es:\nVaricocele izquierdo de aparición reciente.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar trombosis en el síndrome nefrótico con dolor lumbar o hematuria.\n2. Confirmar con imagen vascular.\n3. Anticoagular.\n4. Mantener la anticoagulación mientras persista el síndrome nefrótico.\n5. Considerar anticoagulación profiláctica en nefropatía membranosa con albúmina muy baja.\n\nPerlas de examen\n✅ La nefropatía membranosa es la que más se asocia a trombosis.\n✅ Se pierde antitrombina III en la orina.\n✅ La vena testicular izquierda drena en la vena renal izquierda.\n✅ Albúmina menor de 2,0-2,5 g/dL aumenta el riesgo de trombosis.\n✅ Tratamiento: anticoagulación.\n\nReferencias\n• KDIGO Clinical Practice Guideline for the Management of Glomerular Diseases (2021).\n• Brenner y Rector. El riñón.\n• Harrison. Principios de medicina interna.",
    correctOptionId: "B",
    explanation: "El Síndrome Nefrótico provoca la pérdida masiva de proteínas por la orina. Junto con la albúmina, el riñón pierde Antitrombina III y proteínas C y S (anticoagulantes naturales), mientras que el hígado sobreproduce fibrinógeno. Esto genera un estado Hipercoagulable. La complicación clásica vascular es la formación de un coágulo en la Vena Renal. Esta complicación es más frecuente en la Nefropatía Membranosa. ¿Por qué el varicocele izquierdo? Por anatomía básica: la vena gonadal (testicular) izquierda drena en ángulo recto directamente en la Vena Renal Izquierda. Al taparse la vena renal por el coágulo, la sangre se estanca y la presión dilata la vena del testículo izquierdo. (La vena gonadal derecha drena directo a la vena cava inferior, por lo que no se afecta).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el riñón del paciente nefrótico es como un colador roto. Se le están yendo los frenos de la coagulación por la orina (Antitrombina III). La sangre se le vuelve espesa como mermelada y forma un coágulo gigantesco en la vena que sale del riñón. Si es el lado izquierdo, recuerda tus clases de anatomía de primer semestre: la vena del testículo izquierdo viaja hacia arriba y choca contra la vena renal. Si la vena renal está tapada por el trombo, la sangre se devuelve hacia el testículo hinchando las venas (Varicocele). Pide Angio-TC y anticoagula a ese riñón.",
    keyPoints: [
      "Síndrome Nefrótico severo (Especialmente Nefropatía Membranosa) = Alto riesgo de Trombosis de Vena Renal (Por pérdida urinaria de Antitrombina III).",
      "Clínica clásica: Dolor lumbar agudo + Hematuria + Varicocele IZQUIERDO de instauración aguda.",
      "Tratamiento: Anticoagulación sistémica."
    ]
  },
  {
    id: "umng-conv-ed2-08",
    university: "UMNG",
    examArea: "TOXICOLOGÍA",
    topic: "MEDICINA INTERNA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Una paciente de 75 años con antecedente de Falla Cardíaca con FEVI reducida y Fibrilación Auricular crónica acude a urgencias quejándose de náuseas intratables, vómito constante, dolor abdominal y una extraña alteración visual (ve \"halos amarillos\" alrededor de las luces, xantopsia). Al examen físico, luce deshidratada. El monitor cardíaco muestra múltiples extrasístoles ventriculares y un bloqueo AV de segundo grado. Usted revisa sus medicamentos de casa y encuentra que toma Enalapril, Furosemida, Espironolactona y Digoxina. El panel de electrolitos reporta un nivel de Potasio sérico de 6.8 mEq/L. Confirmada la intoxicación farmacológica subyacente, ¿cuál es el antídoto o tratamiento DEFINITIVO y de primera línea?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Administración de Gluconato de Calcio IV al 10% inmediato para proteger el miocardio de la hiperkalemia severa.",
        distractorProfile: "lethal_trap",
        incorrectFeedback: "LA TRAMPA MORTAL. En cualquier otra hiperkalemia severa (K=6.8), el paso número 1 es el Gluconato de Calcio. EXCEPTO EN LA INTOXICACIÓN POR DIGOXINA. La digoxina bloquea la bomba Na/K ATPasa, lo que indirectamente satura la célula de Calcio intracelular (mecanismo inotrópico). Si le pones más Calcio intravenoso a un corazón lleno de digoxina, produces una sobrecarga citoplasmática de calcio que causa el \"Corazón de Piedra\" o \"Stone Heart\": una contracción tetánica irreversible y muerte fulminante. (Nota: algunas literaturas recientes dicen que el riesgo está sobrevalorado, pero en exámenes médicos, administrar Calcio en toxicidad por Digoxina es incorrecto)."
      },
      {
        id: "B",
        label: "B",
        text: "Infusión de Insulina y Dextrosa al 50% con diuresis forzada de Furosemida.",
        distractorProfile: "treats_symptom_not_cause",
        incorrectFeedback: "Bajar el potasio está indicado, pero la hiperkalemia en toxicidad por digoxina no es la causa de muerte per se, sino un MARCADOR de qué tan envenenada está la bomba celular. Atacar solo el potasio no neutraliza la droga del corazón."
      },
      {
        id: "C",
        label: "C",
        text: "Administración de Fragmentos Fab Inmunes Específicos (Anticuerpos Anti-Digoxina)."
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar atropina intravenosa y Hemodiálisis de urgencia inmediata para extraer el medicamento.",
        distractorProfile: "ineffective_treatment",
        incorrectFeedback: "La digoxina tiene un volumen de distribución gigantesco (está metida en los tejidos profundos), por lo cual NO es dializable. La hemodiálisis no sirve."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa la intoxicación por digoxina y su antídoto.\n\nLa clave no es tratar solo el potasio.\nLa clave es:\nDigoxina + síntomas digestivos + visión amarilla + arritmias + hiperpotasemia = intoxicación digitálica: anticuerpos Fab antidigoxina.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 75 años con falla cardíaca y fibrilación auricular.\n- Toma digoxina, furosemida, espironolactona y enalapril.\n- Náuseas, vómito, dolor abdominal y halos amarillos (xantopsia).\n- Extrasístoles ventriculares y bloqueo AV de segundo grado.\n- Potasio de 6,8 mEq/L.\n\nEsto corresponde a:\nIntoxicación digitálica grave.\n\nRecordemos la fisiopatología:\n• La digoxina bloquea la bomba sodio-potasio de las células.\n• El potasio no entra a las células y sube en la sangre.\n• Dentro de la célula aumenta el calcio, lo que produce arritmias.\n• En la intoxicación aguda, la hiperpotasemia indica gravedad.\n• Factores que la precipitan: insuficiencia renal, deshidratación, vejez y fármacos que suben los niveles.\n\nPor lo tanto:\nSe suspende la digoxina, se monitoriza y se administran fragmentos Fab antidigoxina, que atrapan la digoxina y la retiran del corazón. Está indicado con arritmias graves, hiperpotasemia mayor de 5 mEq/L o compromiso de órganos. La hiperpotasemia se corrige sola al neutralizar el fármaco.\n\n¿Por qué la opción C es la respuesta correcta?\nLos anticuerpos Fab neutralizan la digoxina y revierten a la vez las arritmias y la hiperpotasemia.\n\n¿Por qué fallan las otras opciones?\n- Opción A (gluconato de calcio): en el examen se considera contraindicado por la teoría del \"corazón de piedra\"; además no trata la causa.\n- Opción B (insulina, dextrosa y furosemida): baja el potasio, pero no neutraliza la digoxina.\n- Opción D (atropina y hemodiálisis): la digoxina tiene un volumen de distribución muy grande y no se elimina por diálisis.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Potasio de 6,8 = calcio de inmediato.\"\nPero el examen exige priorizar:\nLa causa de la hiperpotasemia.\nEl dato decisivo es:\nPaciente con digoxina, xantopsia y bloqueo AV.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar la intoxicación en todo paciente con digoxina y síntomas digestivos o visuales.\n2. Suspender la digoxina y medir el nivel y los electrolitos.\n3. Monitoreo cardíaco.\n4. Fab antidigoxina si hay arritmias graves o potasio mayor de 5.\n5. Corregir la causa precipitante (función renal, deshidratación).\n\nPerlas de examen\n✅ Visión amarilla (xantopsia): signo clásico.\n✅ Arritmia típica: taquicardia auricular con bloqueo y bigeminismo ventricular.\n✅ La hiperpotasemia indica gravedad.\n✅ Antídoto: fragmentos Fab antidigoxina.\n✅ La digoxina no se dializa.\n\nReferencias\n• Goldfrank's Toxicologic Emergencies.\n• Instituto Nacional de Salud de Colombia: Guía para el manejo de emergencias toxicológicas.\n• AHA: Guidelines for CPR and ECC, Part 10: special circumstances (toxicology).",
    correctOptionId: "C",
    explanation: "El único tratamiento definitivo y salvavidas para la intoxicación digitálica sintomática con hiperkalemia o arritmias amenazantes de la vida, son los Anticuerpos Específicos Fab Anti-Digoxina (Digibind). Estos anticuerpos viajan por la sangre, atrapan la molécula de digoxina, la \"arrancan\" del corazón y se eliminan en la orina. El potasio y las arritmias se corrigen solos en horas.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., la digoxina es como un exprimidor de limones para el corazón cansado: lo hace latir más fuerte atrapando calcio adentro. Pero si el abuelo se intoxica (porque se deshidrató con la Furosemida), la máquina se traba. El potasio se sale a la sangre y se acumula (Hiperkalemia) y el paciente ve todo amarillo como si trajera gafas polarizadas. Si tú asustado le pones Calcio intravenoso para \"proteger\" el corazón del potasio, vas a causar que el músculo cardíaco se acalambre para siempre. Literalmente el corazón se vuelve una piedra dura y se detiene. ¡Pide los anticuerpos Fab y desconecta el veneno!",
    keyPoints: [
      "Náuseas + Halos visuales amarillos + Arritmia + Toma Digoxina = Intoxicación por Digitálicos.",
      "Marcador de gravedad extrema: Hiperkalemia.",
      "Antídoto absoluto: Fragmentos Fab Anti-Digoxina.",
      "ESTRICTAMENTE CONTRAINDICADO: Dar Calcio IV (Corazón de piedra)."
    ]
  },
  {
    id: "umng-conv-ed2-09",
    university: "UMNG",
    examArea: "TRAUMA",
    topic: "CIRUGÍA DE TÓRAX Y ABDOMEN",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un hombre de 28 años es traído a urgencias tras sufrir un accidente automovilístico a alta velocidad. Viajaba como conductor sin cinturón de seguridad y su tórax inferior/abdomen superior impactó violentamente contra el volante. A su ingreso, el paciente se queja de dolor severo en hombro izquierdo y severa dificultad para respirar. Signos vitales: PA 90/60 mmHg, FC 115 lpm, FR 28 rpm. A la auscultación torácica, se evidencia ausencia total de murmullo vesicular en el tercio inferior y medio del hemitórax IZQUIERDO; sin embargo, en esta misma área, usted escucha ruidos hidroaéreos audibles a la auscultación. El hemitórax derecho ventila normal. Al pasar una Sonda Nasogástrica para descompresión, la radiografía de tórax portátil muestra la sonda enrollada en la porción inferior del tórax izquierdo, desplazando el mediastino levemente hacia la derecha. ¿Cuál es el diagnóstico clínico y la vía de abordaje quirúrgico inmediata?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Neumotórax a tensión izquierdo / Toracotomía de emergencia.",
        distractorProfile: "similar_presentation",
        incorrectFeedback: "El neumotórax a tensión no presenta ruidos intestinales ni subiría el estómago (sonda) a la cavidad pleural. Además, la toracotomía no es la respuesta inicial del neumotórax (es la aguja y tubo)."
      },
      {
        id: "B",
        label: "B",
        text: "Hernia Diafragmática Traumática / Laparotomía exploratoria para reducción visceral y cierre del defecto."
      },
      {
        id: "C",
        label: "C",
        text: "Taponamiento cardíaco por ruptura pericárdica / Pericardiocentesis subxifoidea inmediata.",
        distractorProfile: "wrong_diagnosis",
        incorrectFeedback: "No hay tríada de Beck, hay asimetría ventilatoria y vísceras ectópicas."
      },
      {
        id: "D",
        label: "D",
        text: "Perforación esofágica traumática / Toracoscopia y reparación primaria.",
        distractorProfile: "different_trauma",
        incorrectFeedback: "La perforación de esófago (Sx de Boerhaave) da neumomediastino, crepitación subcutánea y derrame, pero no sube los intestinos ni da ruidos hidroaéreos en el pulmón."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de trauma porque evalúa la hernia diafragmática traumática.\n\nLa clave no es pensar en neumotórax.\nLa clave es:\nTrauma toracoabdominal + ruidos intestinales en el tórax izquierdo + sonda gástrica enrollada en el tórax = hernia diafragmática traumática: laparotomía.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 28 años.\n- Golpe contra el volante.\n- Dolor en el hombro izquierdo.\n- Sin murmullo en el tórax izquierdo inferior.\n- Ruidos intestinales en el tórax.\n- Sonda en el tórax.\n\nEsto corresponde a:\nHernia diafragmática traumática izquierda.\n\nRecordemos la enfermedad:\n• El lado izquierdo es más frecuente.\n• Trauma cerrado: rupturas grandes.\n• Sonda en el tórax: confirma.\n• Fase aguda: laparotomía.\n• Revisar lesiones abdominales.\n\nPor lo tanto:\nSe hace laparotomía.\n\n¿Por qué la opción B es la respuesta correcta?\nNombra el diagnóstico y el abordaje.\n\n¿Por qué fallan las otras opciones?\n- Opción A (neumotórax): no explica ruidos intestinales.\n- Opción C (taponamiento): no corresponde.\n- Opción D (esófago): no corresponde.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sin murmullo = neumotórax.\"\nPero el examen exige priorizar:\nLos ruidos intestinales.\nEl dato decisivo es:\nSonda en el tórax.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Radiografía con sonda.\n2. Laparotomía.\n3. Reducir.\n4. Cerrar.\n5. Revisar lesiones.\n\nPerlas de examen\n✅ Izquierdo.\n✅ Sonda en el tórax.\n✅ Laparotomía.\n✅ Dolor en el hombro.\n✅ Ruidos intestinales.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición.\n• Feliciano, Mattox y Moore. Trauma.\n• Sabiston. Tratado de cirugía.",
    correctOptionId: "B",
    explanation: "El estallido del diafragma por trauma cerrado (efecto de \"bolsa de papel\" aplastada) ocurre predominantemente en el lado IZQUIERDO en más del 80% de los casos, porque en el lado derecho el gran lóbulo del hígado absorbe el impacto y protege el músculo. El estómago, el bazo y el colon son succionados hacia el tórax izquierdo debido a la presión negativa torácica. La clínica de ruidos intestinales en el tórax y la sonda doblada arriba confirman que el estómago subió. La vía de abordaje AGUDA (trauma reciente) es la Laparotomía Exploratoria (abordaje por el abdomen) porque es más fácil tirar de las vísceras hacia abajo para regresarlas, y además permite revisar otras lesiones abdominales asociadas (bazo, intestino). (Nota experta: si la hernia se descubre meses o años después de forma crónica, el abordaje preferido es por el tórax -toracotomía- por las adherencias pulmonares).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., imagínate una llanta de auto vieja que choca contra un andén. La presión revienta la pared más débil de la cámara interna. Cuando el hombre se golpeó contra el volante a 80 km/h, la presión de su vientre subió tanto que el diafragma izquierdo se rasgó como un papel. Cada vez que él respira, succiona más intestino hacia el pecho. El estómago le aplasta el pulmón. ¡Si le metes un tubo de tórax al ciego perforas su colon! Mete la sonda nasogástrica, pide la placa; si ves el \"lazo\" de la manguera asomando cerca del corazón, llévatelo al quirófano, abre la barriga, jala el estómago hacia su sitio y cose el diafragma con hilo grueso.",
    keyPoints: [
      "Trauma cerrado de abdomen/tórax inferior + Ruidos intestinales en tórax IZQUIERDO = Ruptura Diafragmática.",
      "La radiografía muestra la Sonda Gástrica torcida en el hemitórax.",
      "Manejo Agudo: LAPAROTOMÍA exploratoria (jalar vísceras hacia el abdomen y suturar el diafragma)."
    ]
  },
  {
    id: "umng-conv-ed2-10",
    university: "UMNG",
    examArea: "MEDICINA TROPICAL",
    topic: "INFECTOLOGÍA URGENCIAS",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un paciente masculino de 5 años es llevado de madrugada al puesto de salud en zona rural del departamento del Tolima. La madre relata que el niño se despertó llorando tras sentir un \"chuzón agudo\" en el pie al ponerse un zapato en el suelo de tierra. A la media hora del evento, el niño ingresa con agitación severa, sialorrea masiva (babeando excesivamente), lagrimeo, fasciculaciones musculares y vómitos repetidos. Al examen físico: PA 140/90 mmHg, FC 160 lpm, y el hallazgo más llamativo es que presenta movimientos oculares caóticos, erráticos e involuntarios en todas direcciones (Nistagmo rotatorio/horizontal o \"roving eye\"). Mientras usted prepara al paciente para el traslado, él comienza a referir un fuerte dolor abdominal punzante en banda. ¿Cuál es el animal responsable de este envenenamiento y cuál es la complicación visceral que causa el dolor en faja?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Picadura por abeja africana (Apis mellifera) / Choque anafiláctico secundario y colitis isquémica.",
        distractorProfile: "allergic_reaction",
        incorrectFeedback: "Las abejas causan anafilaxia severa (hipotensión, broncoespasmo, edema de glotis, ronchas), pero no causan nistagmo rotatorio ni estimulación autonómica parasimpática de este tipo."
      },
      {
        id: "B",
        label: "B",
        text: "Accidente por oruga Lonomia (Gusano de fuego) / Falla renal aguda y hemorragia adrenal.",
        distractorProfile: "hemorrhagic_venom",
        incorrectFeedback: "El contacto con orugas del género Lonomia da un síndrome hemorrágico fulminante (sangrado por todas las mucosas y heridas, con fibrinógeno indetectable) que causa falla renal por la hemoglobina libre y sangrados internos cerebrales. No da nistagmo ni dolor abdominal en faja."
      },
      {
        id: "C",
        label: "C",
        text: "Mordedura por serpiente Bothrops asper / Coagulación intravascular diseminada con sangrado digestivo.",
        distractorProfile: "wrong_snake",
        incorrectFeedback: "El veneno de Bothrops da un edema monstruoso en la extremidad con necrosis, flictenas y sangrado de encías, no la descarga neurológica caótica descrita aquí sin daño local extenso."
      },
      {
        id: "D",
        label: "D",
        text: "Picadura por Escorpión (Tityus sp.) / Tormenta autonómica y Pancreatitis Aguda severa."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología colombiana porque evalúa el accidente escorpiónico y su complicación abdominal.\n\nLa clave no es pensar en una serpiente o una abeja.\nLa clave es:\nNiño en zona cálida con picadura en el pie + tormenta autonómica (sialorrea, vómito, taquicardia, hipertensión) + movimientos oculares erráticos + dolor abdominal en banda = picadura de escorpión Tityus con pancreatitis.\n\n¿Qué está ocurriendo realmente?\nEl niño presenta:\n- 5 años, zona rural del Tolima.\n- \"Chuzón\" agudo al ponerse un zapato.\n- Agitación, sialorrea, lagrimeo, fasciculaciones y vómitos.\n- Presión de 140/90 y frecuencia de 160.\n- Movimientos oculares caóticos.\n- Dolor abdominal en banda.\n\nEsto corresponde a:\nAccidente escorpiónico grave por Tityus, con pancreatitis aguda.\n\nRecordemos la fisiopatología:\n• La toxina mantiene abiertos los canales de sodio de los nervios.\n• Se liberan en forma masiva acetilcolina y catecolaminas.\n• Aparecen signos colinérgicos (sialorrea, vómito, lagrimeo) y adrenérgicos (taquicardia, hipertensión).\n• La estimulación del páncreas produce pancreatitis.\n• Complicaciones graves: edema pulmonar, falla cardíaca y choque; los niños son los más afectados.\n\nPor lo tanto:\nSe clasifica la gravedad, se da analgesia, soporte y vigilancia, y en los casos moderados y graves se administra el antiveneno antiescorpiónico. Se vigilan el corazón, el pulmón y el páncreas (amilasa y lipasa).\n\n¿Por qué la opción D es la respuesta correcta?\nLa picadura de Tityus produce una tormenta autonómica con alteraciones oculares, y la estimulación pancreática explica el dolor en banda.\n\n¿Por qué fallan las otras opciones?\n- Opción A (abeja africana): produce anafilaxia con urticaria, broncoespasmo e hipotensión, no nistagmo.\n- Opción B (oruga Lonomia): produce sangrado generalizado por consumo del fibrinógeno.\n- Opción C (Bothrops asper): produce edema local intenso, necrosis y sangrado, no una tormenta autonómica.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Sialorrea y fasciculaciones = organofosforados.\"\nPero el examen exige priorizar:\nEl antecedente de la picadura y la mezcla de signos colinérgicos y adrenérgicos.\nEl dato decisivo es:\nPicadura en el pie con nistagmo y dolor abdominal en banda.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Identificar el accidente escorpiónico.\n2. Clasificar la gravedad (leve, moderada, grave).\n3. Analgesia y soporte.\n4. Antiveneno en casos moderados y graves.\n5. Vigilar el corazón, el pulmón y el páncreas.\n\nPerlas de examen\n✅ Tityus: el escorpión de importancia médica en Colombia.\n✅ Toxina que abre los canales de sodio.\n✅ Mezcla de signos colinérgicos y adrenérgicos.\n✅ Complicaciones: pancreatitis, edema pulmonar y miocarditis.\n✅ Los niños tienen los cuadros más graves.\n\nReferencias\n• Instituto Nacional de Salud de Colombia: Protocolo de vigilancia de accidente por animales venenosos.\n• Ministerio de Salud de Colombia: Guía para el manejo de emergencias toxicológicas.\n• Isbister GK, Bawaskar HS. Scorpion envenomation. N Engl J Med (2014).",
    correctOptionId: "D",
    explanation: "Los alacranes (escorpiones) del género Tityus abundan en los valles del Tolima y Huila. Su toxina abre los canales de sodio de forma persistente, causando una liberación MASIVA y caótica de Acetilcolina (Parasimpático) y Catecolaminas (Simpático) simultáneamente. Por eso el niño llora, babea, hace vómito y tiene crisis hipertensiva al mismo tiempo. El Nistagmo errático es el signo visual más clásico. La perla máxima de este veneno es que la sobreestimulación secretora destruye el páncreas, causando Pancreatitis Aguda (el dolor abdominal severo). El manejo absoluto es la aplicación rápida del Suero Antiescorpiónico específico (Alacramyn).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., un niño picado por un alacrán tóxico parece un paciente poseído. Los ojos se le mueven como si estuvieran locos (nistagmo), bota espuma por la boca, la presión arterial se le sube por las nubes y vomita. Es un cóctel molotov de adrenalina y acetilcolina al mismo tiempo. A este pobre pelado el veneno le hizo exprimir el páncreas de golpe, y los jugos pancreáticos lo están quemando por dentro (Pancreatitis aguda escopiónica). Hidrátalo, dale su analgésico y pásale las ampollas de antiveneno escorpiónico, o hará un paro cardiaco por miocarditis fulminante.",
    keyPoints: [
      "Picadura intensa + Nistagmo errático + Sialorrea (Baba) + Fiebre/Taquicardia = Escorpionismo (Tityus).",
      "Complicaciones letales: Falla cardiaca izquierda (Miocarditis/Edema pulmonar) y Pancreatitis Aguda.",
      "Antídoto: Suero Antiescorpiónico inmediato."
    ]
  }
];
