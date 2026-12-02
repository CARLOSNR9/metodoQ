import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UMNG — Edición #1 (26 jul 2026) · Preguntas #61–#70.
 */
export const UMNG_CONV_2026_07_26_61_70_QUESTIONS: TrainingQuestion[] = [
  {
    id: "umng-conv-2026-07-26-61",
    university: "UMNG",
    examArea: "TRAUMA / CIRUGÍA GENERAL",
    topic: "CIRUGÍA GENERAL",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un hombre de 28 años es traído a urgencias tras sufrir una herida por arma blanca en el mesogastrio durante un asalto. A su ingreso, el paciente se encuentra alerta, quejándose de dolor. Signos vitales: PA 120/80 mmHg, FC 85 lpm, FR 18 rpm. Al retirar los apósitos prehospitalarios, usted observa un segmento de epiplón (omento mayor) de aproximadamente 5 cm protruyendo a través de la herida abdominal. El paciente está completamente ESTABLE hemodinámicamente y el abdomen no presenta signos de irritación peritoneal generalizada. Según las guías del ATLS (10a edición), ¿cuál es la conducta MÁS ADECUADA a seguir?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Reducir cuidadosamente el epiplón eviscerado hacia la cavidad, suturar la piel y observar por 24 horas.",
        distractorProfile: "fatal_contamination",
        incorrectFeedback: "Reintroducir tejido eviscerado en la sala de urgencias está absolutamente contraindicado. Empuja bacterias y contaminantes de la piel directamente a la cavidad peritoneal, garantizando una peritonitis letal."
      },
      {
        id: "B",
        label: "B",
        text: "Solicitar un FAST (Evaluación Ecosonográfica Focalizada para Trauma) para decidir si requiere cirugía.",
        distractorProfile: "delay_definitive_care",
        incorrectFeedback: "El FAST busca líquido libre en el paciente inestable. Un paciente eviscerado tiene indicación de cirugía inmediata; retrasarla por hacer una ecografía es innecesario y riesgoso."
      },
      {
        id: "C",
        label: "C",
        text: "Realizar Tomografía Computarizada (TC) de abdomen con triple contraste para evaluar lesión de víscera hueca.",
        distractorProfile: "unnecessary_imaging",
        incorrectFeedback: "El manejo selectivo no operatorio (que usa TAC) aplica para heridas penetrantes SIN evisceración."
      },
      {
        id: "D",
        label: "D",
        text: "Cubrir el tejido expuesto con gasas estériles húmedas y trasladar inmediatamente a quirófano para Laparotomía Exploratoria."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de trauma porque evalúa las indicaciones absolutas de laparotomía en el trauma abdominal penetrante.\n\nLa clave no es la estabilidad del paciente.\nLa clave es:\nLa evisceración es indicación de laparotomía inmediata aunque el paciente esté estable.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Herida por arma blanca en el mesogastrio.\n- Presión de 120/80 y frecuencia de 85 lpm: estable.\n- Sin irritación peritoneal generalizada.\n- Epiplón que protruye por la herida (evisceración).\n\nEsto corresponde a:\nTrauma abdominal penetrante con evisceración.\n\nRecordemos las indicaciones de laparotomía en el trauma penetrante:\n• Inestabilidad hemodinámica.\n• Peritonitis.\n• Evisceración.\n• Sangrado por la sonda nasogástrica o en el tacto rectal.\n• Herida por arma de fuego que atraviesa la cavidad peritoneal.\n• Las heridas por arma blanca sin estas indicaciones, en pacientes estables, pueden manejarse de forma selectiva (examen seriado, tomografía).\n\nPor lo tanto:\nSe cubre el tejido expuesto con gasas o compresas estériles húmedas y tibias, sin reintroducirlo, se dan antibióticos y profilaxis antitetánica, y se lleva al paciente a laparotomía exploratoria.\n\n¿Por qué la opción D es la respuesta correcta?\nCubrir el tejido eviscerado y llevar a quirófano es lo que indica el ATLS: la evisceración se asocia a lesión de órganos en una alta proporción de casos.\n\n¿Por qué fallan las otras opciones?\n- Opción A (reducir el epiplón y suturar): introduce contaminación a la cavidad y oculta una posible lesión; está contraindicado.\n- Opción B (FAST): no cambia la conducta en un paciente que ya tiene indicación de cirugía.\n- Opción C (tomografía): el manejo selectivo con imagen aplica a heridas sin evisceración en pacientes estables.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Está estable, entonces se puede estudiar con imagen.\"\nPero el examen exige priorizar:\nLas indicaciones absolutas de cirugía.\nEl dato decisivo es:\nEpiplón que protruye por la herida.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Evaluación primaria (ABCDE).\n2. Cubrir el tejido eviscerado con gasas estériles húmedas.\n3. No reintroducir el contenido.\n4. Antibióticos y profilaxis antitetánica.\n5. Laparotomía exploratoria.\n\nPerlas de examen\n✅ Indicaciones absolutas: inestabilidad, peritonitis y evisceración.\n✅ Nunca se reintroduce el contenido eviscerado en urgencias.\n✅ Cubrir con gasas húmedas y tibias.\n✅ Las heridas por arma de fuego en el abdomen suelen requerir laparotomía.\n✅ El manejo selectivo no operatorio es para heridas por arma blanca, en pacientes estables sin evisceración ni peritonitis.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición (American College of Surgeons).\n• Eastern Association for the Surgery of Trauma: Selective nonoperative management of penetrating abdominal trauma (2010).\n• Mattox. Trauma.",
    correctOptionId: "D",
    explanation: "Según el ATLS, en el trauma de abdomen penetrante existen 3 indicaciones absolutas para Laparotomía Exploratoria Inmediata, independientemente de si el paciente está estable: 1) Inestabilidad hemodinámica (Choque). 2) Peritonitis franca. 3) EVISCERACIÓN (protrusión de omento o asas). El peritoneo fue violado de manera amplia y la lesión de órganos internos es altísima. Se debe cubrir con compresas tibias y húmedas y llamar al cirujano.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., si la grasa del abdomen te está mirando desde afuera de la piel, ¡no hay nada que pensar! No la empujes con el dedo porque la infectas, no pidas TAC porque pierdes tiempo. Cúbrela con suero tibio para que no se seque y se isquemice, y sube al paciente a pabellón. El cirujano tiene que entrar, lavar todo, revisar los 6 metros de intestino delgado por si el cuchillo perforó un asa, y cerrar formalmente.",
    keyPoints: [
      "Cuando veas: Trauma abdominal penetrante + Evisceración (Omento o asas protruyendo).",
      "Debes pensar en: Indicación ABSOLUTA de Laparotomía Exploratoria Inmediata, sin importar la estabilidad hemodinámica.",
      "Tema: ATLS / Trauma de Abdomen."
    ]
  },
  {
    id: "umng-conv-2026-07-26-62",
    university: "UMNG",
    examArea: "PEDIATRÍA / CIRUGÍA PEDIÁTRICA",
    topic: "PEDIATRÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un lactante varón de 4 semanas de vida es traído por su madre debido a episodios de vómito. La madre refiere que el niño toma el biberón con mucha avidez (está hambriento), pero a los pocos minutos presenta vómito en proyectil, explosivo, de contenido puramente lácteo (no bilioso). Esto viene ocurriendo en los últimos 4 días. Al examen físico, se nota pérdida de peso, leve deshidratación y se palpa una masa firme del tamaño de una aceituna en el cuadrante superior derecho. Los gases arteriales reportan: pH 7.52, HCO3 32 mEq/L, PCO2 45 mmHg. Electrolitos: Na 133 mEq/L, K 2.8 mEq/L, Cl 88 mEq/L. Teniendo en cuenta la patología de base, ¿cuál es la conducta INMEDIATA MÁS IMPORTANTE antes del tratamiento definitivo?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Solicitar ecografía abdominal de urgencia y trasladar a quirófano en menos de 2 horas para Piloromiotomía de Ramstedt.",
        distractorProfile: "rushed_surgical_intervention",
        incorrectFeedback: "Meter a quirófano a un bebé con un potasio en 2.8 y un pH de 7.52 es condenarlo a una apnea postoperatoria o a sufrir una arritmia mortal inducida por la anestesia."
      },
      {
        id: "B",
        label: "B",
        text: "Iniciar reanimación hídrica agresiva y corrección de las alteraciones hidroelectrolíticas y ácido-base (Solución Salina + KCl)."
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar infusión de bloqueadores H2 o IBP intravenosos para disminuir la inflamación de la mucosa pilórica.",
        distractorProfile: "ineffective_medical_therapy",
        incorrectFeedback: "Los IBPs no curan la hipertrofia del músculo liso pilórico."
      },
      {
        id: "D",
        label: "D",
        text: "Pasar sonda nasogástrica, dejar en ayuno y administrar antibióticos profilácticos para peritonitis inminente.",
        distractorProfile: "misdiagnosis_of_surgical_abdomen",
        incorrectFeedback: "No hay riesgo de peritonitis en esta patología, es un engrosamiento muscular extrínseco. El problema inmediato es la alcalosis hipopotasémica."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía pediátrica porque evalúa la corrección antes de operar la estenosis del píloro.\n\nLa clave no es operar en 2 horas.\nLa clave es:\nEstenosis del píloro con alcalosis hipoclorémica e hipopotasémica = corregir líquidos y electrolitos antes de la piloromiotomía.\n\n¿Qué está ocurriendo realmente?\nEl lactante presenta:\n- 4 semanas.\n- Vómito en proyectil no bilioso.\n- Hambre después de vomitar.\n- Oliva palpable.\n- pH de 7,52 y bicarbonato de 32.\n- Potasio de 2,8 y cloro de 88.\n\nEsto corresponde a:\nEstenosis hipertrófica del píloro con alcalosis.\n\nRecordemos la enfermedad:\n• Pérdida de ácido y cloro por el vómito.\n• El riñón pierde potasio.\n• Operar con alcalosis: riesgo de apnea.\n• Corregir con salina y potasio.\n• Cirugía cuando se normalicen.\n\nPor lo tanto:\nSe corrige y luego se opera.\n\n¿Por qué la opción B es la respuesta correcta?\nHace segura la cirugía.\n\n¿Por qué fallan las otras opciones?\n- Opción A (cirugía en 2 horas): no es urgencia inmediata.\n- Opción C (IBP): no trata la causa.\n- Opción D (antibióticos): no hay peritonitis.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Diagnóstico quirúrgico = operar ya.\"\nPero el examen exige priorizar:\nEl metabolismo.\nEl dato decisivo es:\nAlcalosis con potasio de 2,8.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Ecografía.\n2. Gases.\n3. Corregir.\n4. Operar.\n5. Alimentar.\n\nPerlas de examen\n✅ Oliva.\n✅ Alcalosis hipoclorémica.\n✅ Potasio bajo.\n✅ Corregir primero.\n✅ Piloromiotomía.\n\nReferencias\n• Holcomb y Ashcraft. Cirugía pediátrica.\n• Nelson. Tratado de pediatría.\n• American Pediatric Surgical Association: Hypertrophic Pyloric Stenosis.",
    correctOptionId: "B",
    explanation: "El diagnóstico es Estenosis Hipertrófica del Píloro (EHP), la cual produce un vómito de ácido estomacal puro (pérdida de Hidrógeno y Cloro), generando la clásica Alcalosis Metabólica Hipoclorémica e Hipopotasémica. La EHP es una urgencia MÉDICA, no una urgencia quirúrgica. La conducta innegociable y salvavidas inicial es reponer el volumen intravascular, el Cloro y el Potasio. La cirugía (Piloromiotomía) sólo se hace cuando la química sanguínea esté normalizada (HCO3 < 30 y Cl > 100).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., grábate esto: 'Nadie se muere de un píloro cerrado, pero se mueren por la deshidratación y por los anestesiólogos'. Si tú le llevas este bebé al anestesiólogo pediatra con Cloro en 88 y Potasio en 2.8, te va a sacar a gritos del quirófano. La alcalosis severa suprime el centro respiratorio; si lo duermen, no volverá a respirar por sí solo. Tienes todo el tiempo del mundo para hidratarlo. Pásale suerito con potasio, tómale laboratorios mañana y, cuando esté perfecto, lo operas.",
    keyPoints: [
      "Cuando veas: Lactante con vómitos en proyectil no biliosos + Masa en oliva + Alcalosis metabólica hipoclorémica hipopotasémica.",
      "Debes pensar en: Estenosis Hipertrófica del Píloro. El 1er paso ES MÉDICO: Reanimación hídrica y electrolítica antes de la cirugía.",
      "Tema: Cirugía Pediátrica / EHP."
    ]
  },
  {
    id: "umng-conv-2026-07-26-63",
    university: "UMNG",
    examArea: "UROLOGÍA / ONCOLOGÍA",
    topic: "UROLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un hombre de 26 años acude a consulta por notar un \"bulto\" en su testículo derecho desde hace un mes. Refiere que la masa es completamente indolora, pero siente el testículo \"más pesado\". Al examen físico, se palpa una masa sólida, pétrea, dependiente del parénquima testicular derecho, que no transilumina. La ecografía escrotal revela una masa intratesticular hipoecoica vascularizada de 3 cm. Marcadores tumorales: Alfa-fetoproteína (AFP) y beta-hCG se encuentran marcadamente elevados. Ante la altísima sospecha de una neoplasia testicular de células germinales, ¿cuál es la conducta INMEDIATA de elección para establecer el diagnóstico histológico y terapéutico?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Biopsia por incisión transescrotal para confirmar el diagnóstico antes de extirpar el órgano.",
        distractorProfile: "fatal_oncologic_violation_incision",
        incorrectFeedback: "Cualquier incisión a través del escroto siembra células tumorales en los ganglios inguinales."
      },
      {
        id: "B",
        label: "B",
        text: "Biopsia por aspiración con aguja fina (BACAF) percutánea de la masa testicular.",
        distractorProfile: "fatal_oncologic_violation_fnac",
        incorrectFeedback: "Hacer BACAF del testículo está PROSCRITO en oncología, por el riesgo de diseminación a lo largo del trayecto de la aguja hacia el escroto."
      },
      {
        id: "C",
        label: "C",
        text: "Orquiectomía radical a través de un abordaje inguinal (incisión en región inguinal)."
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar quimioterapia empírica sistémica con esquema BEP para reducir la masa antes de operar.",
        distractorProfile: "chemo_without_tissue_diagnosis",
        incorrectFeedback: "La quimioterapia no se inicia sin el diagnóstico histopatológico definitivo que provee la pieza quirúrgica."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de urología oncológica porque evalúa cómo se diagnostica y trata la masa testicular sospechosa de cáncer.\n\nLa clave no es tomar una biopsia antes de operar.\nLa clave es:\nAnte sospecha de cáncer de testículo, se hace orquiectomía radical por vía inguinal; nunca se punciona ni se abre el escroto.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Hombre de 26 años.\n- Masa testicular derecha de 1 mes, indolora, dura y que no transilumina.\n- Sensación de peso en el testículo.\n- Ecografía: masa intratesticular hipoecoica vascularizada de 3 cm.\n- Alfa-fetoproteína y beta-hCG elevadas.\n\nEsto corresponde a:\nTumor de células germinales del testículo (con marcadores que sugieren un componente no seminomatoso).\n\nRecordemos el drenaje linfático del testículo:\n• El testículo se forma en el abdomen y baja al escroto: su drenaje linfático va a los ganglios retroperitoneales (paraaórticos).\n• La piel del escroto drena a los ganglios inguinales.\n• Abrir o puncionar el escroto puede sembrar el tumor en la piel y llevarlo a los ganglios inguinales, cambiando el estadio y el tratamiento.\n\nPor lo tanto:\nSe toman los marcadores (AFP, beta-hCG y LDH) antes de la cirugía y se hace orquiectomía radical inguinal con ligadura alta del cordón. La histología define el tipo, y con la estadificación (tomografía de tórax, abdomen y pelvis, y marcadores después de la cirugía) se decide la vigilancia, la quimioterapia o la radioterapia. Ofrecer banco de semen antes del tratamiento.\n\n¿Por qué la opción C es la respuesta correcta?\nLa orquiectomía radical inguinal es a la vez el diagnóstico histológico y el primer tratamiento, sin violar el escroto.\n\n¿Por qué fallan las otras opciones?\n- Opción A (biopsia transescrotal): puede sembrar el tumor en el escroto y alterar su drenaje linfático.\n- Opción B (aspiración con aguja fina): está proscrita por el mismo riesgo de diseminación por el trayecto de la aguja.\n- Opción D (quimioterapia empírica): no se inicia sin el diagnóstico histológico, salvo en situaciones excepcionales con enfermedad metastásica grave.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"No se puede quitar un órgano sin confirmar el diagnóstico con biopsia.\"\nPero el examen exige priorizar:\nLa orquiectomía como diagnóstico y tratamiento.\nEl dato decisivo es:\nMasa sólida intratesticular con marcadores elevados en un hombre joven.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Toda masa sólida intratesticular es cáncer hasta demostrar lo contrario.\n2. Ecografía escrotal.\n3. Marcadores tumorales (AFP, beta-hCG, LDH).\n4. Orquiectomía radical inguinal.\n5. Estadificación y tratamiento según la histología.\n\nPerlas de examen\n✅ Es el tumor sólido más frecuente en hombres de 15-35 años.\n✅ El seminoma puro no eleva la alfa-fetoproteína.\n✅ El abordaje es siempre inguinal, nunca escrotal.\n✅ La criptorquidia es el principal factor de riesgo.\n✅ Ofrecer banco de semen antes del tratamiento.\n\nReferencias\n• European Association of Urology: Guidelines on Testicular Cancer (2024).\n• NCCN Guidelines: Testicular Cancer.\n• Campbell-Walsh. Urología.",
    correctOptionId: "C",
    explanation: "Ante la alta sospecha clínica, ecográfica y bioquímica de cáncer de testículo, la regla de oro es realizar Orquiectomía Radical Inguinal. Realizar CUALQUIER tipo de punción, aspiración (BACAF) o incisión a través de la piel del escroto está absolutamente PROSCRITO, ya que el testículo normalmente drena a los ganglios retroperitoneales, pero violar el escroto siembra células tumorales en la pared escrotal, diseminando la enfermedad a los ganglios inguinales.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nSi alguna vez le metes una aguja a un cáncer de testículo a través de la bolsa escrotal, el oncólogo te va a querer demandar. Acabas de 'ensuciar' un campo linfático limpio. El testículo baja desde el abdomen cuando somos fetos y se lleva consigo sus propios vasos linfáticos hacia arriba. Se saca cortando en la ingle, jalando el 'cable' (cordón espermático) hacia arriba como si sacaras un pez con una caña de pescar. ¡El escroto ni se toca!",
    keyPoints: [
      "Cuando veas: Masa testicular sólida, pétrea, indolora en un varón joven.",
      "Debes pensar en: Cáncer Testicular. Diagnóstico y Terapia: Orquiectomía Radical Inguinal. ¡PROHIBIDO PUNCIONAR/BIOPSIAR EL ESCROTO!",
      "Tema: Urología Oncológica / Cáncer Testicular."
    ]
  },
  {
    id: "umng-conv-2026-07-26-64",
    university: "UMNG",
    examArea: "MEDICINA INTERNA / CARDIOLOGÍA",
    topic: "CARDIOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un hombre de 62 años, hipertenso no adherente al tratamiento, ingresa a urgencias refiriendo un dolor torácico retroesternal \"desgarrador\" de inicio súbito, irradiado hacia la región interescapular (espalda). El paciente se muestra angustiado y diaforético. Signos vitales: PA en brazo derecho 210/115 mmHg, PA en brazo izquierdo 150/90 mmHg, FC 110 lpm. A la auscultación cardiaca se ausculta un soplo diastólico nuevo en foco aórtico. Un electrocardiograma (ECG) descarta elevación del segmento ST. Mientras el equipo prepara al paciente para una Angio-TC de tórax, ¿cuál debe ser la intervención farmacológica de PRIMERA LÍNEA para el manejo agudo de esta crisis?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Infusión de Nitroprusiato de Sodio intravenoso de inmediato para bajar la presión sistólica < 120 mmHg.",
        distractorProfile: "fatal_reflex_tachycardia",
        incorrectFeedback: "Si inicias un vasodilatador puro sin bloquear el corazón primero, se produce una taquicardia refleja. El aumento de fuerza y frecuencia del latido aumenta el estrés de cizallamiento (dP/dt), desgarrando la aorta fatalmente."
      },
      {
        id: "B",
        label: "B",
        text: "Administrar Labetalol o Esmolol intravenoso seguido de un vasodilatador si es necesario."
      },
      {
        id: "C",
        label: "C",
        text: "Administrar Clopidogrel 300 mg y Heparina de bajo peso molecular por probable Síndrome Coronario Agudo.",
        distractorProfile: "fatal_anticoagulation_in_bleeding",
        incorrectFeedback: "Dar antiagregantes/anticoagulantes a una aorta disecada causará hemorragia masiva hacia el mediastino o pericardio."
      },
      {
        id: "D",
        label: "D",
        text: "Infusión de Noradrenalina para mantener la perfusión de órganos diana ante isquemia inminente.",
        distractorProfile: "worsening_hypertension",
        incorrectFeedback: "Los vasopresores elevarían aún más la presión, rompiendo la aorta."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cardiología y urgencias porque evalúa el orden correcto de los fármacos en la disección aórtica aguda.\n\nLa clave no es bajar la presión lo más rápido posible con cualquier fármaco.\nLa clave es:\nEn la disección aórtica se baja primero la frecuencia cardíaca con un betabloqueador IV y después, si hace falta, la presión con un vasodilatador.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Hipertenso no adherente.\n- Dolor torácico súbito, \"desgarrador\", irradiado a la espalda entre las escápulas.\n- Diferencia de presión entre los brazos (210/115 frente a 150/90).\n- Soplo diastólico nuevo en foco aórtico (insuficiencia aórtica).\n- ECG sin elevación del ST.\n\nEsto corresponde a:\nDisección aórtica aguda, probablemente tipo A (compromete la aorta ascendente).\n\nRecordemos la fisiopatología:\n• La sangre entra por un desgarro de la capa íntima y separa las capas de la pared aórtica.\n• Cada latido, con su fuerza de eyección (dP/dt), empuja la disección y puede extenderla o romper la aorta.\n• Si la disección llega a la válvula aórtica, produce insuficiencia aórtica; si llega a las coronarias, infarto; si llega al pericardio, taponamiento.\n• La clasificación de Stanford define el manejo: tipo A (ascendente) es quirúrgica; tipo B (solo descendente), en general médica.\n\nPor lo tanto:\nSe inicia un betabloqueador IV (esmolol o labetalol) con meta de frecuencia menor de 60 lpm, y después se agrega un vasodilatador (nitroprusiato o nicardipino) si la presión sistólica sigue por encima de 100-120 mmHg. Analgesia con opioides. Se confirma con angiotomografía y, si es tipo A, cirugía de emergencia.\n\n¿Por qué la opción B es la respuesta correcta?\nEl labetalol o el esmolol reducen la frecuencia y la fuerza del latido (dP/dt), lo que frena la propagación de la disección; el vasodilatador se agrega después.\n\n¿Por qué fallan las otras opciones?\n- Opción A (nitroprusiato primero): un vasodilatador sin betabloqueo previo produce taquicardia refleja, aumenta la fuerza de eyección y puede extender la disección.\n- Opción C (clopidogrel y heparina): tratar como síndrome coronario agudo a un paciente con disección favorece el sangrado y la ruptura.\n- Opción D (noradrenalina): sube aún más la presión y el estrés sobre la pared aórtica.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Dolor torácico = síndrome coronario: antiagregar y anticoagular.\"\nPero el examen exige priorizar:\nLos datos que sugieren disección antes de antiagregar.\nEl dato decisivo es:\nDolor desgarrador a la espalda con diferencia de presión entre los brazos y soplo de insuficiencia aórtica.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar disección ante dolor desgarrador con diferencia de pulsos o presión.\n2. Betabloqueador IV: frecuencia menor de 60 lpm.\n3. Vasodilatador si la presión sigue alta.\n4. Confirmar con angiotomografía (o ecocardiograma transesofágico si el paciente está inestable).\n5. Tipo A: cirugía de emergencia; tipo B no complicada: manejo médico.\n\nPerlas de examen\n✅ Primero betabloqueador, después vasodilatador.\n✅ Metas: frecuencia menor de 60 lpm y sistólica de 100-120 mmHg.\n✅ Diferencia de presión entre brazos mayor de 20 mmHg sugiere disección.\n✅ Nunca antiagregar ni trombolizar sin descartar la disección.\n✅ El factor de riesgo más frecuente es la hipertensión; en jóvenes, Marfan y cocaína.\n\nReferencias\n• ESC Guidelines on the diagnosis and treatment of aortic diseases (2014, actualización 2024).\n• ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease (2022).\n• Braunwald. Tratado de cardiología.",
    correctOptionId: "B",
    explanation: "El cuadro es un Síndrome Aórtico Agudo (Disección Aórtica tipo A). La regla de oro en su manejo farmacológico es BAJAR LA FRECUENCIA CARDÍACA PRIMERO y LUEGO LA PRESIÓN. El medicamento ideal es un betabloqueador puro de acción corta (Esmolol) o un alfa/beta mixto (Labetalol) IV. El objetivo es reducir la FC < 60 lpm y disminuir la fuerza de contracción del ventrículo izquierdo (disminuir el dP/dt), frenando la propagación del desgarro. Solo después del betabloqueo se añade un vasodilatador como Nitroprusiato.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nLa aorta de este paciente está pelándose por dentro como si fuera una cebolla. Cada latido a 110 por minuto actúa como un chorro de hidrolavadora empujando la pared. Si le das Nitroprusiato primero, la presión baja, pero el cerebro detecta eso y le dice al corazón: '¡Bombea más rápido!'. Ese latido fuerte reflejo termina de rasgar la aorta. Métele un freno de mano al corazón con Labetalol; cuando esté sedita a 55 latidos por minuto, relaja las arterias.",
    keyPoints: [
      "Cuando veas: Dolor desgarrador irradiado a espalda + Asimetría de PA en brazos + Soplo de IA.",
      "Debes pensar en: Disección Aórtica. Manejo Médico 1er paso: Betabloqueadores (Esmolol/Labetalol) ANTES que vasodilatadores.",
      "Tema: Cardiología / Urgencias Cardiovasculares."
    ]
  },
  {
    id: "umng-conv-2026-07-26-65",
    university: "UMNG",
    examArea: "PEDIATRÍA / NEONATOLOGÍA",
    topic: "NEONATOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Recién nacido de término (39 semanas), obtenido por parto vaginal de urgencia sin control prenatal. Inmediatamente al nacimiento, presenta dificultad respiratoria extrema, cianosis y retracciones torácicas severas. A la inspección, usted nota un abdomen marcadamente excavado (abdomen escafoide) y asimetría torácica. A la auscultación, no hay murmullo vesicular en el hemitórax izquierdo y se escuchan ruidos hidroaéreos en esa misma área. La frecuencia cardíaca cae rápidamente a 80 lpm. ¿Qué intervención de reanimación neonatal está ABSOLUTAMENTE CONTRAINDICADA en este paciente?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Intubación orotraqueal inmediata.",
        distractorProfile: "indicated_gold_standard",
        incorrectFeedback: "La intubación temprana es el estándar de oro en estos pacientes para oxigenarlos sin meter aire al tracto gastrointestinal."
      },
      {
        id: "B",
        label: "B",
        text: "Paso de una sonda orogástrica de grueso calibre.",
        distractorProfile: "indicated_decompression",
        incorrectFeedback: "El paso rápido de una sonda orogástrica es mandatorio para descomprimir el aire que el bebé ya tragó y evitar mayor colapso pulmonar."
      },
      {
        id: "C",
        label: "C",
        text: "Ventilación a presión positiva (VPP) con bolsa-mascarilla (ambú)."
      },
      {
        id: "D",
        label: "D",
        text: "Administración de surfactante pulmonar a través de tubo endotraqueal.",
        distractorProfile: "neutral_but_not_contraindicated_first_step",
        incorrectFeedback: "El surfactante no es la medida inicial en la hernia diafragmática (el problema es la hipoplasia pulmonar, no la falta de surfactante en un recién nacido a término), pero no está contraindicado. Lo contraindicado es la ventilación con bolsa-mascarilla, que infla el intestino dentro del tórax."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neonatología porque evalúa una de las pocas situaciones en que la ventilación con bolsa y mascarilla está contraindicada.\n\nLa clave no es ventilar como en cualquier recién nacido deprimido.\nLa clave es:\nEn la hernia diafragmática congénita no se ventila con bolsa y mascarilla: se intuba de inmediato y se coloca una sonda orogástrica.\n\n¿Qué está ocurriendo realmente?\nEl recién nacido presenta:\n- Dificultad respiratoria grave y cianosis desde el nacimiento.\n- Abdomen excavado (escafoide).\n- Asimetría torácica.\n- Ausencia de murmullo vesicular en el hemitórax izquierdo, con ruidos intestinales en esa zona.\n- Bradicardia progresiva.\n\nEsto corresponde a:\nHernia diafragmática congénita izquierda (de Bochdalek).\n\nRecordemos la fisiopatología:\n• Un defecto en el diafragma (casi siempre posterolateral izquierdo) permite que el intestino suba al tórax durante la vida fetal.\n• El pulmón de ese lado no se desarrolla (hipoplasia) y se asocia hipertensión pulmonar.\n• Al ventilar con mascarilla, el aire entra al estómago y al intestino que están en el tórax.\n• El intestino distendido comprime el pulmón y el corazón, y desplaza el mediastino: el niño se descompensa rápidamente.\n\nPor lo tanto:\nSe intuba de inmediato, se coloca una sonda orogástrica para descomprimir el intestino, se ventila con presiones bajas (ventilación gentil) y se traslada a una unidad neonatal con manejo de la hipertensión pulmonar. La corrección quirúrgica se hace cuando el niño está estable.\n\n¿Por qué la opción C es la respuesta correcta?\nRecuerde que la pregunta pide lo contraindicado: la ventilación con bolsa y mascarilla infla el intestino herniado dentro del tórax y empeora la compresión pulmonar y cardíaca.\n\n¿Por qué fallan las otras opciones?\nLas tres son medidas correctas o al menos no contraindicadas, por eso no son la respuesta:\n- Opción A (intubación inmediata): es justamente la forma correcta de ventilar a este niño.\n- Opción B (sonda orogástrica): es obligatoria para descomprimir el estómago y el intestino.\n- Opción D (surfactante): no es una medida inicial de rutina en la hernia diafragmática del recién nacido a término, pero no está contraindicado.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Recién nacido que no respira bien = ventilación con bolsa y mascarilla.\"\nPero el examen exige priorizar:\nEl diagnóstico que cambia el algoritmo.\nEl dato decisivo es:\nAbdomen escafoide con ruidos intestinales en el tórax.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar hernia diafragmática (abdomen excavado, ruidos intestinales en el tórax).\n2. No ventilar con bolsa y mascarilla.\n3. Intubación inmediata.\n4. Sonda orogástrica con aspiración.\n5. Ventilación gentil, manejo de la hipertensión pulmonar y cirugía diferida.\n\nPerlas de examen\n✅ La hernia de Bochdalek es posterolateral y casi siempre izquierda.\n✅ La hernia de Morgagni es anterior y más rara.\n✅ El problema principal es la hipoplasia pulmonar con hipertensión pulmonar.\n✅ La radiografía muestra asas intestinales en el tórax.\n✅ Muchas se diagnostican antes de nacer por ecografía.\n\nReferencias\n• American Academy of Pediatrics / American Heart Association: Textbook of Neonatal Resuscitation (NRP), 8.ª edición.\n• CDH EURO Consortium: Standardized postnatal management of infants with congenital diaphragmatic hernia (2019).\n• Avery. Enfermedades del recién nacido.",
    correctOptionId: "C",
    explanation: "El neonato cursa con una Hernia Diafragmática Congénita (HDC). Dar Ventilación a Presión Positiva (VPP) con bolsa-mascarilla está ESTRICTAMENTE CONTRAINDICADO. Cuando se ventila con mascarilla, el aire infla el estómago y los intestinos (que están anormalmente dentro del tórax). Estos se expanden, comprimen el corazón y colapsan el poco tejido pulmonar sano (hipoplasia), causando paro cardiaco obstructivo rápido. Se debe INTUBAR de inmediato y pasar Sonda Orogástrica de descompresión.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., si empiezas a darle ambú a este bebé en la cuna térmica, literalmente estás inflando su intestino dentro del pecho. El corazón se queda sin espacio para latir y el pulmón derecho se aplasta. La panza hundida (escafoide) te está gritando que el contenido abdominal está donde no debe. Agarra el laringoscopio de una, mete el tubo en la tráquea para que el aire vaya SOLO al pulmón, y ponle una sonda gástrica para desinflar 'la llanta' metida en el mediastino.",
    keyPoints: [
      "Cuando veas: Neonato con dificultad respiratoria grave + Abdomen escafoide + Ruidos intestinales en tórax.",
      "Debes pensar en: Hernia Diafragmática Congénita. Contraindicación: VPP con Bolsa-Mascarilla. Conducta: Intubar.",
      "Tema: Neonatología / Reanimación Neonatal Avanzada."
    ]
  },
  {
    id: "umng-conv-2026-07-26-66",
    university: "UMNG",
    examArea: "MEDICINA INTERNA / NEUROLOGÍA",
    topic: "NEUROLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un hombre de 65 años con antecedente de tabaquismo y fibrilación auricular es traído a urgencias por su esposa, quien refiere que hace 90 minutos notó que el paciente torció la comisura labial, dejó de mover el brazo derecho y perdió la capacidad de hablar de forma comprensible (afasia). A su ingreso, el TAC de cráneo simple es estrictamente normal (no hay hemorragia ni signos tempranos de isquemia). Signos vitales: PA 175/100 mmHg, FC 88 lpm, SatO2 96%. Su nivel de glucosa capilar es de 110 mg/dL. Teniendo en cuenta el tiempo de evolución y cumpliendo todos los criterios de inclusión, ¿cuál es el paso a seguir de manera INMEDIATA en el abordaje agudo?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Reducir la presión arterial con Labetalol intravenoso a valores < 140/90 mmHg antes de cualquier terapia.",
        distractorProfile: "excessive_bp_lowering",
        incorrectFeedback: "Bajar drásticamente la PA a <140/90 mmHg reducirá la presión de perfusión en la penumbra isquémica, expandiendo el infarto."
      },
      {
        id: "B",
        label: "B",
        text: "Administrar Alteplasa (rt-PA) intravenosa para trombólisis farmacológica del infarto isquémico agudo."
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar ASA 300 mg y Clopidogrel 300 mg, y observar durante 24 horas.",
        distractorProfile: "passive_management_in_window",
        incorrectFeedback: "Dar antiagregantes y observar es negarle la oportunidad de curación a un paciente candidato ideal a trombolisis."
      },
      {
        id: "D",
        label: "D",
        text: "Programar únicamente para Trombectomía mecánica urgente, ya que la terapia endovenosa está contraindicada por la hipertensión.",
        distractorProfile: "false_contraindication",
        incorrectFeedback: "La trombectomía mecánica no reemplaza la trombolisis IV. Además, la PA de 195 no es contraindicación absoluta, se puede bajar levemente en urgencias."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurología porque evalúa la trombólisis en el ACV.\n\nLa clave no es bajar la presión a 140/90.\nLa clave es:\nACV isquémico en menos de 4,5 horas + TC sin sangrado + presión menor de 185/110 + criterios cumplidos = alteplasa IV de inmediato.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 65 años con fibrilación auricular.\n- Afasia y hemiparesia de 90 minutos.\n- TC normal.\n- Presión de 175/100.\n- Glucosa de 110.\n\nEsto corresponde a:\nACV isquémico candidato a trombólisis.\n\nRecordemos los criterios:\n• Menos de 4,5 horas.\n• TC sin sangrado.\n• Presión menor de 185/110.\n• Glucosa mayor de 50.\n• Considerar trombectomía si hay oclusión de vaso grande.\n\nPor lo tanto:\nSe da alteplasa y se evalúa trombectomía.\n\n¿Por qué la opción B es la respuesta correcta?\nCumple todos los criterios.\n\n¿Por qué fallan las otras opciones?\n- Opción A (bajar a 140/90): reduce la perfusión.\n- Opción C (aspirina y clopidogrel): pierde la reperfusión.\n- Opción D (solo trombectomía): la presión no lo contraindica.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Presión alta = bajarla mucho.\"\nPero el examen exige priorizar:\nEl umbral.\nEl dato decisivo es:\n175/100.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. TC.\n2. Glucosa.\n3. Presión.\n4. Alteplasa.\n5. Trombectomía.\n\nPerlas de examen\n✅ Menos de 4,5 horas.\n✅ Menor de 185/110.\n✅ TC normal al inicio.\n✅ Glucosa.\n✅ Trombectomía.\n\nReferencias\n• AHA/ASA Guidelines for the Early Management of Patients With Acute Ischemic Stroke (2019).\n• ESO Guidelines on intravenous thrombolysis (2021).\n• Adams y Victor. Principios de neurología.",
    correctOptionId: "B",
    explanation: "El paciente presenta un ACV Isquémico Agudo dentro de la ventana terapéutica (90 min, límite 4.5 h) y TAC negativo para hemorragia. El tratamiento mandatorio es la Trombólisis con Alteplasa (rt-PA) intravenosa. El límite de Presión Arterial para aplicar Alteplasa es < 185/110 mmHg. Al tener 195/105, solo requiere una titulación leve con Labetalol o Nicardipina para cruzar el umbral y trombolizar INMEDIATAMENTE. (No se debe bajar la PA agresivamente).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., 'Tiempo es cerebro'. Este señor lleva 1 hora y media, tiene medio cerebro asfixiándose, pero salvable (penumbra). La presión alta que trae es su cuerpo intentando meter sangre por la arteria tapada. Bájasela suavecito un par de puntos hasta llegar justo debajo de 185, pásale el 'destapacañerías' (Alteplasa) y mira cómo vuelve a hablar en un par de horas.",
    keyPoints: [
      "Cuando veas: ACV Isquémico agudo, ventana < 4.5 hrs, TAC normal.",
      "Debes pensar en: Trombólisis IV (Alteplasa). Si la PA está ligeramente por encima del límite (185/110), titular PA suavemente a meta y aplicar el trombolítico.",
      "Tema: Neurología / ACV Isquémico."
    ]
  },
  {
    id: "umng-conv-2026-07-26-67",
    university: "UMNG",
    examArea: "TOXICOLOGÍA / PSIQUIATRÍA",
    topic: "TOXICOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Mujer de 32 años es traída a urgencias tras haber sido encontrada ingiriendo aproximadamente tres frascos de sus pastillas antidepresivas (Amitriptilina) en un intento suicida. Al examen físico: paciente profundamente comatosa, Glasgow 3. Presenta mucosas muy secas, midriasis paralítica y piel caliente y rubicunda. Signos vitales: PA 80/50 mmHg, FC 135 lpm. Se solicita un ECG de inmediato, el cual evidencia taquicardia sinusal, y el complejo QRS se encuentra francamente ensanchado, midiendo 160 milisegundos. ¿Cuál es el tratamiento específico salvavidas para evitar la inminente fibrilación ventricular por toxicidad cardíaca?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Flumazenil intravenoso.",
        distractorProfile: "fatal_seizure_induction",
        incorrectFeedback: "El Flumazenil precipitará un estatus epiléptico intratable en intoxicaciones por tricíclicos."
      },
      {
        id: "B",
        label: "B",
        text: "Sulfato de Magnesio intravenoso para el manejo de las arritmias.",
        distractorProfile: "wrong_arrhythmia_treatment",
        incorrectFeedback: "Indicado para Torsades de Pointes (QT prolongado), pero no es primario para el ensanchamiento del QRS por bloqueo de canales de sodio."
      },
      {
        id: "C",
        label: "C",
        text: "Fisostigmina intravenosa para revertir el síndrome anticolinérgico severo.",
        distractorProfile: "fatal_asystole_induction",
        incorrectFeedback: "La Fisostigmina está ESTRICTAMENTE CONTRAINDICADA en la intoxicación por Tricíclicos (causa asístole/paro)."
      },
      {
        id: "D",
        label: "D",
        text: "Bicarbonato de Sodio intravenoso en bolos rápidos."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa el antídoto de la cardiotoxicidad por antidepresivos tricíclicos.\n\nLa clave no es tratar el síndrome anticolinérgico.\nLa clave es:\nQRS ancho en una intoxicación por tricíclicos = bicarbonato de sodio IV en bolos.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Ingesta de gran cantidad de amitriptilina.\n- Coma (Glasgow 3).\n- Mucosas secas, midriasis y piel caliente y roja (síndrome anticolinérgico).\n- Hipotensión de 80/50 y taquicardia de 135 lpm.\n- QRS de 160 ms.\n\nEsto corresponde a:\nIntoxicación grave por antidepresivos tricíclicos con cardiotoxicidad.\n\nRecordemos los efectos de los tricíclicos:\n• Bloquean los canales de sodio del corazón: QRS ancho, arritmias ventriculares e hipotensión.\n• Efecto anticolinérgico: piel seca y caliente, midriasis, taquicardia, retención urinaria, delirio.\n• Bloqueo alfa: hipotensión.\n• Efectos en el sistema nervioso central: convulsiones y coma.\n• Un QRS mayor de 100 ms predice convulsiones; mayor de 160 ms, arritmias ventriculares.\n\nPor lo tanto:\nSe protege la vía aérea, se administra bicarbonato de sodio IV en bolos (1-2 mEq/kg), repetidos hasta que el QRS se estreche, con meta de pH arterial de 7,45-7,55. Se tratan las convulsiones con benzodiacepinas y la hipotensión con líquidos y norepinefrina. Carbón activado si la vía aérea está protegida y la ingesta es reciente.\n\n¿Por qué la opción D es la respuesta correcta?\nEl bicarbonato aporta sodio, que compite con el tóxico en el canal de sodio, y alcaliniza la sangre, lo que disminuye la unión del fármaco al canal. Estrecha el QRS y previene las arritmias.\n\n¿Por qué fallan las otras opciones?\n- Opción A (flumazenil): puede precipitar convulsiones resistentes en las intoxicaciones mixtas con tricíclicos.\n- Opción B (sulfato de magnesio): es útil en la torsade de pointes por QT largo, no en el QRS ancho por bloqueo de sodio.\n- Opción C (fisostigmina): está contraindicada en la intoxicación por tricíclicos por el riesgo de bradicardia, asistolia y convulsiones.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Síndrome anticolinérgico = fisostigmina.\"\nPero el examen exige priorizar:\nLa cardiotoxicidad, que es lo que mata.\nEl dato decisivo es:\nQRS ensanchado a 160 ms.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. ECG a toda intoxicación por tricíclicos.\n2. Proteger la vía aérea.\n3. QRS mayor de 100 ms: bicarbonato de sodio en bolos.\n4. Convulsiones: benzodiacepinas.\n5. Hipotensión: líquidos y norepinefrina; monitoreo en UCI.\n\nPerlas de examen\n✅ Tricíclicos: QRS ancho + síndrome anticolinérgico + convulsiones.\n✅ QRS mayor de 100 ms: riesgo de convulsiones; mayor de 160 ms: riesgo de arritmias.\n✅ Onda R terminal en aVR mayor de 3 mm sugiere toxicidad.\n✅ Bicarbonato con meta de pH de 7,45-7,55.\n✅ Fisostigmina y flumazenil están contraindicados.\n\nReferencias\n• Goldfrank's Toxicologic Emergencies.\n• American Heart Association: Guidelines on the management of patients with life-threatening toxicity due to poisoning (2023).\n• Instituto Nacional de Salud de Colombia: Guía para el manejo de emergencias toxicológicas.",
    correctOptionId: "D",
    explanation: "La paciente cursa con una Intoxicación Grave por Antidepresivos Tricíclicos (Amitriptilina), que presentan síndrome anticolinérgico (seca, roja, midriática) y Cardiotoxicidad. Bloquean los canales rápidos de sodio miocárdicos, ensanchando el QRS. Un QRS > 160 ms predice arritmias ventriculares letales inminentes. El antídoto salvavidas es el Bicarbonato de Sodio IV. Sobrecarga el torrente con Sodio (empujando al fármaco fuera del canal por competencia) y alcaliniza la sangre.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., los tricíclicos son veneno puro para el corazón. Tapan la puerta de entrada del sodio a la célula del miocardio. El corazón se vuelve lento para conducir (QRS ancho) y termina en taquicardia ventricular. El Bicarbonato de Sodio funciona a la fuerza bruta: lanza millones de iones de sodio contra el corazón, pateando a la Amitriptilina del canal y destapando la puerta. El QRS se angosta en segundos en el monitor.",
    keyPoints: [
      "Cuando veas: Intoxicación por Amitriptilina (Tricíclicos) + ECG con QRS Ancho (>100ms).",
      "Debes pensar en: Antídoto: Bicarbonato de Sodio IV en bolos. (CONTRAINDICADA la Fisostigmina).",
      "Tema: Toxicología / Antidepresivos Tricíclicos."
    ]
  },
  {
    id: "umng-conv-2026-07-26-68",
    university: "UMNG",
    examArea: "TOXICOLOGÍA",
    topic: "TOXICOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Una joven de 19 años es traída a urgencias por su padre a las 11:00 AM tras ingerir 30 tabletas de 500 mg de Acetaminofén (Paracetamol), equivalente a 15 gramos. Ella ingirió las pastillas a las 8:00 AM (hace 3 horas). Actualmente se encuentra asintomática, lúcida y con signos vitales normales. Usted no cuenta con disponibilidad del nivel sérico de paracetamol en su hospital primario por las próximas 24 horas. ¿Cuál es el paso terapéutico correcto para evitar la falla hepática fulminante?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Administrar Carbón Activado por sonda nasogástrica exclusivamente y vigilar pruebas de función hepática.",
        distractorProfile: "insufficient_therapy_alone",
        incorrectFeedback: "A las 3 horas, el carbón no basta. El tóxico ya está en el hígado produciendo NAPQI."
      },
      {
        id: "B",
        label: "B",
        text: "Esperar 1 hora más para que se cumplan las 4 horas desde la ingesta e iniciar la N-acetilcisteína si hay síntomas.",
        distractorProfile: "dangerous_delay_for_symptoms",
        incorrectFeedback: "El daño inicial del acetaminofén es ASINTOMÁTICO. Esperar síntomas de falla hepática es esperar a que sea irreversible."
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar el protocolo de antídoto con N-Acetilcisteína (NAC) de inmediato, sin esperar niveles ni síntomas."
      },
      {
        id: "D",
        label: "D",
        text: "Remitir urgentemente para diálisis extracorpórea, ya que la dosis letal supera los 10 gramos.",
        distractorProfile: "wrong_clearance_modality",
        incorrectFeedback: "El paracetamol no se maneja con diálisis. Su antídoto metabólico (NAC) es extremadamente efectivo."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa cuándo iniciar la N-acetilcisteína en la intoxicación por acetaminofén.\n\nLa clave no es esperar los síntomas ni el nivel sérico.\nLa clave es:\nIngesta tóxica comprobada y sin posibilidad de medir el nivel a tiempo = iniciar N-acetilcisteína de inmediato.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Ingesta de 15 g de acetaminofén hace 3 horas.\n- Está asintomática, lúcida y con signos vitales normales.\n- No hay nivel sérico disponible en las próximas 24 horas.\n\nEsto corresponde a:\nIntoxicación aguda por acetaminofén con dosis potencialmente hepatotóxica.\n\nRecordemos la fisiopatología:\n• En dosis normales, el acetaminofén se conjuga en el hígado; una pequeña parte forma un metabolito tóxico (NAPQI) que el glutatión neutraliza.\n• En sobredosis se agota el glutatión y el NAPQI destruye los hepatocitos.\n• La N-acetilcisteína repone el glutatión.\n• Las primeras 24 horas suelen ser asintomáticas o con náuseas leves; la falla hepática aparece entre 2 y 4 días después.\n• La N-acetilcisteína es casi 100 % eficaz si se inicia en las primeras 8 horas.\n\nPor lo tanto:\nSe inicia N-acetilcisteína IV (o el esquema oral) de inmediato, porque la dosis es tóxica (más de 7,5-10 g o más de 150 mg/kg) y no hay nivel disponible antes de las 8 horas. Se puede dar carbón activado si la ingesta fue en las últimas 1-2 horas. Se piden pruebas hepáticas, INR, función renal y glucosa.\n\n¿Por qué la opción C es la respuesta correcta?\nCon una ingesta tóxica comprobada y sin un nivel sérico que pueda guiar la decisión en las primeras 8 horas, la conducta es iniciar el antídoto de inmediato.\n\n¿Por qué fallan las otras opciones?\n- Opción A (solo carbón activado): a las 3 horas su beneficio es limitado y no reemplaza el antídoto.\n- Opción B (esperar síntomas): la fase inicial es asintomática; cuando aparecen los síntomas ya hay necrosis hepática.\n- Opción D (diálisis): no es el tratamiento de rutina; el antídoto es la N-acetilcisteína. La diálisis se reserva para casos excepcionales con niveles masivos y acidosis.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Está asintomática, no debe estar tan grave.\"\nPero el examen exige priorizar:\nLa dosis ingerida y el tiempo, no los síntomas.\nEl dato decisivo es:\n15 g ingeridos sin posibilidad de nivel sérico en las primeras 8 horas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Estimar la dosis ingerida y la hora.\n2. Medir el nivel a las 4 horas y ubicarlo en el nomograma de Rumack-Matthew, si está disponible.\n3. Si la dosis es tóxica y no hay nivel antes de las 8 horas: iniciar N-acetilcisteína.\n4. Pruebas hepáticas, INR, función renal y glucosa.\n5. Valoración por psiquiatría por el intento suicida.\n\nPerlas de examen\n✅ Dosis tóxica: más de 150 mg/kg o más de 7,5-10 g en el adulto.\n✅ El nomograma de Rumack-Matthew se usa desde las 4 horas y solo en ingesta aguda única.\n✅ La N-acetilcisteína es más eficaz en las primeras 8 horas, pero sirve incluso más tarde.\n✅ Las primeras 24 horas pueden ser asintomáticas.\n✅ Criterios del King's College para valorar trasplante hepático.\n\nReferencias\n• Goldfrank's Toxicologic Emergencies.\n• Instituto Nacional de Salud de Colombia: Guía para el manejo de emergencias toxicológicas.\n• Chiew AL, et al. Updated guidelines for the management of paracetamol poisoning in Australia and New Zealand (2020).",
    correctOptionId: "C",
    explanation: "La dosis tóxica del paracetamol aguda es >7.5 gramos. La paciente consumió 15 g. La ventana dorada para el antídoto (N-Acetilcisteína) es dentro de las primeras 8 horas post-ingesta (previene la necrosis 100%). Ante una ingesta comprobada masiva en un centro sin recursos para medir niveles (nomograma de Rumack-Matthew inútil por logística), la indicación internacional es iniciar el antídoto empírico INMEDIATAMENTE.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el Acetaminofén mata más hígados que el vodka. El metabolito NAPQI es como ácido para los hepatocitos. La chica se ve bien ahorita, pero si la dejas ir a casa, volverá en tres días amarilla como un taxi y necesitará un trasplante urgente. La N-Acetilcisteína repone el glutatión. Ponle su esquema y le salvarás el órgano.",
    keyPoints: [
      "Cuando veas: Sobredosis letal de Acetaminofén (>7.5g) con presentación temprana (< 8h) sin laboratorio rápido.",
      "Debes pensar en: Iniciar N-Acetilcisteína (NAC) empírica INMEDIATA. No esperar a que haya síntomas.",
      "Tema: Toxicología / Falla Hepática."
    ]
  },
  {
    id: "umng-conv-2026-07-26-69",
    university: "UMNG",
    examArea: "GINECOLOGÍA Y OBSTETRICIA",
    topic: "GINECOLOGÍA Y OBSTETRICIA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Gestante de 32 semanas ingresa a urgencias por presentar salida de líquido claro por vagina desde hace 48 horas. A su ingreso: PA 110/70 mmHg, Temperatura de 38.9°C, FC materna 118 lpm, FC Fetal sostenida en 175 lpm (taquicardia fetal). Al examen físico se observa salida de líquido amniótico por orificio cervical con un olor fétido característico, y dolor a la palpación uterina. Laboratorios: Leucocitosis 19.000. Usted diagnostica Corioamnionitis Clínica (Infección intraamniótica). Teniendo en cuenta la edad gestacional (32 semanas, pretérmino), ¿cuál es el manejo DEFINITIVO correcto para esta paciente?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Terapia antibiótica intravenosa, tocolíticos para frenar contracciones y corticoides para maduración pulmonar.",
        distractorProfile: "fatal_tocolysis_in_infection",
        incorrectFeedback: "Retener un feto dentro de un útero infectado con tocolíticos causará sepsis materna y fetal fulminante. Prohibidos en corioamnionitis."
      },
      {
        id: "B",
        label: "B",
        text: "Inducción inmediata del trabajo de parto por vía vaginal asociada a antibióticos de amplio espectro."
      },
      {
        id: "C",
        label: "C",
        text: "Cesárea de emergencia inmediata bajo anestesia general por indicación de infección intrauterina, para evitar sepsis neonatal.",
        distractorProfile: "unnecessary_c_section_spillage",
        incorrectFeedback: "La Corioamnionitis NO ES INDICACIÓN DE CESÁREA de entrada. Cortar el útero infectado derrama el pus a la cavidad abdominal provocando peritonitis materna severa."
      },
      {
        id: "D",
        label: "D",
        text: "Lavado amnioinfusional urgente con solución salina estéril más antibióticos intraamnióticos.",
        distractorProfile: "ineffective_local_therapy",
        incorrectFeedback: "La amnioinfusión se usa para oligohidramnios o compresiones de cordón (desaceleraciones variables), no cura una infección tisular placentaria."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa el manejo de la corioamnionitis en un embarazo pretérmino.\n\nLa clave no es prolongar el embarazo para que madure el feto.\nLa clave es:\nEn la corioamnionitis se dan antibióticos y se termina el embarazo, preferiblemente por vía vaginal, sin importar la edad gestacional.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Gestación de 32 semanas.\n- Ruptura de membranas de 48 horas.\n- Fiebre de 38,9 °C y taquicardia materna.\n- Taquicardia fetal de 175 lpm.\n- Líquido amniótico fétido y útero doloroso.\n- Leucocitosis de 19.000.\n\nEsto corresponde a:\nCorioamnionitis clínica (infección intraamniótica).\n\nRecordemos la enfermedad:\n• Es una infección del líquido amniótico, las membranas y la placenta, casi siempre por bacterias que ascienden desde la vagina.\n• El principal factor de riesgo es la ruptura prolongada de membranas.\n• El diagnóstico es clínico: fiebre más dos de los siguientes: taquicardia materna, taquicardia fetal, útero doloroso, líquido fétido o leucocitosis.\n• Pone en riesgo de sepsis a la madre y al recién nacido.\n\nPor lo tanto:\nSe inician antibióticos IV de amplio espectro (por ejemplo, ampicilina más gentamicina) y se termina el embarazo con inducción del trabajo de parto. La cesárea se hace solo por indicaciones obstétricas habituales. Se avisa al equipo de neonatología.\n\n¿Por qué la opción B es la respuesta correcta?\nLos antibióticos más la terminación del embarazo por vía vaginal tratan la infección y reducen las complicaciones maternas y neonatales.\n\n¿Por qué fallan las otras opciones?\n- Opción A (tocolíticos y conducta expectante): mantener al feto en un útero infectado aumenta el riesgo de sepsis materna y neonatal; la tocolisis está contraindicada.\n- Opción C (cesárea de rutina): la corioamnionitis no es por sí sola indicación de cesárea; la cesárea aumenta el riesgo de infección de la herida y de endometritis.\n- Opción D (amnioinfusión con antibióticos): no trata la infección; la amnioinfusión se usa en otros escenarios.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Es pretérmino, hay que frenar el parto y madurar el pulmón.\"\nPero el examen exige priorizar:\nLa infección: el útero infectado debe evacuarse.\nEl dato decisivo es:\nFiebre con taquicardia fetal y líquido fétido.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Diagnosticar la corioamnionitis por criterios clínicos.\n2. Antibióticos IV de amplio espectro de inmediato.\n3. Terminar el embarazo, preferiblemente por vía vaginal.\n4. Cesárea solo por indicación obstétrica.\n5. Avisar a neonatología y vigilar a la madre por endometritis.\n\nPerlas de examen\n✅ El principal factor de riesgo es la ruptura prolongada de membranas.\n✅ Tratamiento: antibióticos + terminación del embarazo.\n✅ La corioamnionitis no es indicación de cesárea por sí sola.\n✅ La tocolisis está contraindicada.\n✅ Esquema clásico: ampicilina + gentamicina (agregar clindamicina si hay cesárea).\n\nReferencias\n• ACOG Committee Opinion 712: Intrapartum Management of Intraamniotic Infection.\n• Ministerio de Salud de Colombia: Guía de práctica clínica de ruptura prematura de membranas.\n• Williams Obstetrics.",
    correctOptionId: "B",
    explanation: "El cuadro clínico corresponde a Corioamnionitis Clínica (Criterios de Gibbs: Fiebre, taquicardia fetal/materna, líquido fétido, útero doloroso, leucocitosis). La cura definitiva de la Corioamnionitis es siempre EVACUAR EL ÚTERO, independientemente de la edad gestacional. La vía de parto de elección es la VAGINAL (con inducción), asociada a antibióticos intravenosos. La cesárea profiláctica aumenta masivamente el riesgo de peritonitis y sepsis puerperal.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoctor, si un apéndice tiene pus, lo sacas. Si un útero tiene pus, sacas al bebé. Mantener a ese feto prematuro ahí adentro es cocinarlo en caldo de cultivo. Y ten cuidado: los residentes quieren meter a la paciente al quirófano a hacer cesárea. ¡Error! Cortar un útero purulento contamina toda la barriga de la mamá. Ponle oxitocina, antibióticos a chorro, y que nazca por el canal vaginal.",
    keyPoints: [
      "Cuando veas: RPM + Fiebre + Taquicardia Fetal + Líquido fétido/Útero doloroso.",
      "Debes pensar en: Corioamnionitis Clínica. Manejo: Antibióticos IV y Evacuación Uterina Inmediata (Inducción Vía Vaginal preferida).",
      "Tema: Obstetricia / Infecciones Perinatales."
    ]
  },
  {
    id: "umng-conv-2026-07-26-70",
    university: "UMNG",
    examArea: "TOXICOLOGÍA / INFECTOLOGÍA",
    topic: "TOXICOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un trabajador agrícola de 45 años es llevado a urgencias por sus familiares, quienes lo encontraron en el campo con una lesión necrótica en el muslo derecho. Él cuenta que hace 5 días sintió que un insecto lo picó de forma imperceptible (\"no dolió en el momento\"), pero a las pocas horas la zona se puso roja, luego azul-grisácea y ahora tiene un centro completamente negro, hundido y necrosado, con un borde eritematoso (Placa Livedoide). Hoy el paciente se torna severamente ictérico, y refiere estar orinando de color \"vino tinto oscuro\" (hemoglobinuria). Los laboratorios muestran Hematocrito del 22%, Reticulocitos elevados y Creatinina de 2.8 mg/dL. ¿Cuál es el diagnóstico clínico y el artrópodo responsable de esta catástrofe tóxico-hemolítica?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Accidente ofídico por Micrurus mipartitus (Coral) / Mordedura neurotóxica.",
        distractorProfile: "wrong_toxin_type_snake",
        incorrectFeedback: "El veneno de la Coral es puramente neurotóxico (parálisis flácida, ptosis). No produce necrosis ni hemólisis masiva."
      },
      {
        id: "B",
        label: "B",
        text: "Picadura por Loxosceles laeta (Araña parda / violinista) / Loxoscelismo Viscerocutáneo."
      },
      {
        id: "C",
        label: "C",
        text: "Picadura por Latrodectus mactans (Viuda negra) / Latrodectismo sistémico.",
        distractorProfile: "wrong_spider_toxin",
        incorrectFeedback: "La Viuda Negra produce un síndrome neurotóxico (Latrodectismo) con espasmos musculares dolorosos (abdomen en tabla), NO produce necrosis local ni hemólisis."
      },
      {
        id: "D",
        label: "D",
        text: "Infección cutánea por Bacillus anthracis (Ántrax) / Carbunco hemolítico.",
        distractorProfile: "infectious_eschar_mimic",
        incorrectFeedback: "El ántrax cutáneo produce una escara negra indolora, pero con gran edema y adenopatías, y no se caracteriza por crisis hemolíticas intravasculares severas."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa el loxoscelismo.\n\nLa clave no es pensar en viuda negra.\nLa clave es:\nPicadura indolora + placa livedoide que se necrosa + hemólisis con orina oscura y falla renal = loxoscelismo viscerocutáneo (araña violinista).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 45 años, agricultor.\n- Picadura indolora hace 5 días.\n- Lesión roja, luego azul y luego negra.\n- Ictericia.\n- Orina color vino tinto.\n- Hematocrito de 22 y creatinina de 2,8.\n\nEsto corresponde a:\nLoxoscelismo viscerocutáneo.\n\nRecordemos la enfermedad:\n• Veneno con esfingomielinasa D.\n• Necrosis de la piel.\n• Forma visceral: hemólisis, falla renal y CID.\n• Tratamiento: soporte, hidratación, suero antiloxosceles si está disponible.\n• Viuda negra: dolor y contracturas.\n\nPor lo tanto:\nSe hidrata, se transfunde si es necesario y se vigila el riñón.\n\n¿Por qué la opción B es la respuesta correcta?\nNombra el diagnóstico y la araña.\n\n¿Por qué fallan las otras opciones?\n- Opción A (coral): neurotóxico.\n- Opción C (viuda negra): neurotóxico.\n- Opción D (ántrax): no produce hemólisis.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Necrosis = infección.\"\nPero el examen exige priorizar:\nLa hemólisis.\nEl dato decisivo es:\nPlaca livedoide con hemoglobinuria.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer.\n2. Hidratar.\n3. Vigilar hemólisis.\n4. Suero si está disponible.\n5. Diálisis si es necesario.\n\nPerlas de examen\n✅ Placa livedoide.\n✅ Picadura indolora.\n✅ Hemólisis.\n✅ Falla renal.\n✅ Esfingomielinasa D.\n\nReferencias\n• Goldfrank's Toxicologic Emergencies.\n• Instituto Nacional de Salud de Colombia: Guía de manejo de accidentes por animales venenosos.\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
    correctOptionId: "B",
    explanation: "El cuadro es un clásico Loxoscelismo Viscerocutáneo. La araña Loxosceles (del rincón o violinista) posee un veneno rico en esfingomielinasa-D. Inicialmente indolora, genera una lesión necrótica isquémica (Placa Livedoide o Signo de la Bandera Francesa). En el 10-15% de casos, el veneno produce Hemólisis Intravascular masiva sistémica, evidenciada por ictericia, anemia aguda, orina oscura (hemoglobinuria) y posterior falla renal aguda secundaria al daño tubular por hemoglobina.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., esta arañita es tímida, te pica al ponerte un zapato o una chaqueta guardada. Como no duele, el paciente ni se entera. A los 3 días llega con un hueco negro en la piel. Pero cuando el veneno cruza a la sangre, disuelve los eritrocitos como si fueran globos de agua. El paciente empieza a orinar \"Coca-cola\" (hemoglobina libre). A estos pacientes hay que inundarlos de líquido intravenoso para que esa hemoglobina no se solidifique en los túbulos del riñón.",
    keyPoints: [
      "Cuando veas: Picadura indolora que evoluciona a Placa Necrótica Negra (Livedoide) + Complicada con Ictericia + Anemia + Orina Oscura (Hemólisis intravascular).",
      "Debes pensar en: Loxoscelismo Viscerocutáneo (Araña Loxosceles).",
      "Tema: Toxicología / Accidentes por Animales Ponzoñosos."
    ]
  }
];
