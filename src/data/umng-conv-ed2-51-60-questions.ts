import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UMNG — Edición #2 (Simulacro 2) · Preguntas #51–#60.
 */
export const UMNG_CONV_ED2_51_60_QUESTIONS: TrainingQuestion[] = [
  {
    id: "umng-conv-ed2-51",
    university: "UMNG",
    examArea: "TRAUMA",
    topic: "CIRUGÍA GENERAL",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un joven de 24 años ingresa a urgencias tras recibir una herida por arma blanca en el 6° espacio intercostal izquierdo, línea axilar anterior. A su ingreso, el paciente se encuentra hemodinámicamente ESTABLE (PA 120/80 mmHg, FC 85 lpm), sin dificultad respiratoria. A la auscultación, el murmullo vesicular es normal y simétrico. La radiografía de tórax es normal, sin hemoneumotórax. El FAST (Evaluación Ecosonográfica Focalizada) es negativo para líquido libre. Se le realiza exploración local de la herida en urgencias, comprobando que el arma penetró la aponeurosis muscular. Teniendo en cuenta la anatomía topográfica del \"área toracoabdominal\", ¿cuál es la conducta MÁS INDICADA en este paciente estable para evitar una complicación tardía letal?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Dar de alta con analgésicos y cita a control por consulta externa en 7 días, ya que el paciente y la radiografía están estables.",
        distractorProfile: "false_security_discharge",
        incorrectFeedback: "Si das de alta a este paciente sin mirar el diafragma, puede desarrollar una hernia diafragmática tardía complicada con estrangulación intestinal."
      },
      {
        id: "B",
        label: "B",
        text: "Realizar una Laparoscopia diagnóstica de urgencia."
      },
      {
        id: "C",
        label: "C",
        text: "Realizar Toracotomía de reanimación inmediata por riesgo de lesión cardíaca oculta.",
        distractorProfile: "over_resuscitation",
        incorrectFeedback: "La toracotomía de reanimación es exclusiva para pacientes in extremis (paro presenciado), no para alguien estable hemodinámicamente."
      },
      {
        id: "D",
        label: "D",
        text: "Instalar un tubo de tórax profiláctico y observar en piso.",
        distractorProfile: "prophylactic_chest_tube",
        incorrectFeedback: "Poner un tubo de tórax profiláctico a un pulmón sano no repara el diafragma roto y expone al paciente a infecciones."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía de trauma porque evalúa las heridas penetrantes en el área toracoabdominal.\n\nLa clave no es confiar en la radiografía y el FAST normales.\nLa clave es:\nHerida penetrante en el área toracoabdominal izquierda en un paciente estable = laparoscopia diagnóstica para descartar lesión del diafragma.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Herida por arma blanca en el 6.º espacio intercostal izquierdo, línea axilar anterior.\n- Hemodinámicamente estable.\n- Auscultación normal.\n- Radiografía de tórax normal y FAST negativo.\n- La herida penetra la aponeurosis.\n\nEsto corresponde a:\nTrauma penetrante toracoabdominal con posible lesión diafragmática.\n\nRecordemos el área toracoabdominal:\n• Va del 4.º espacio intercostal (línea de los pezones) hasta el reborde costal.\n• En espiración el diafragma sube hasta el 4.º-5.º espacio.\n• Una herida en esta zona puede lesionar el tórax, el diafragma y el abdomen.\n• Las lesiones pequeñas del diafragma no se ven en la radiografía ni en el FAST.\n• Del lado izquierdo, la presión del abdomen empuja las vísceras al tórax con el tiempo: hernia diafragmática tardía que se puede estrangular.\n• Del lado derecho el hígado protege más.\n\nPor lo tanto:\nEn el paciente estable se hace laparoscopia (o toracoscopia) diagnóstica, que permite ver y reparar el diafragma. Si el paciente está inestable o tiene peritonitis, se hace laparotomía.\n\n¿Por qué la opción B es la respuesta correcta?\nLa laparoscopia es el método más seguro para diagnosticar y reparar una lesión del diafragma que las imágenes no muestran.\n\n¿Por qué fallan las otras opciones?\n- Opción A (dar de alta): una lesión no diagnosticada puede producir una hernia diafragmática tardía con estrangulación.\n- Opción C (toracotomía de reanimación): es para pacientes en paro o casi en paro.\n- Opción D (tubo de tórax profiláctico): no repara el diafragma y no está indicado sin hemoneumotórax.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Paciente estable con imágenes normales = alta.\"\nPero el examen exige priorizar:\nLa localización de la herida.\nEl dato decisivo es:\nHerida penetrante en el 6.º espacio intercostal izquierdo.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. ABCDE del trauma.\n2. Inestable: laparotomía o toracotomía según los hallazgos.\n3. Estable con herida toracoabdominal: radiografía y FAST.\n4. Laparoscopia diagnóstica.\n5. Reparar el diafragma si está lesionado.\n\nPerlas de examen\n✅ Área toracoabdominal: del 4.º espacio intercostal al reborde costal.\n✅ Las lesiones del diafragma suelen pasar desapercibidas en las imágenes.\n✅ Lado izquierdo: mayor riesgo de hernia tardía.\n✅ Estable: laparoscopia diagnóstica.\n✅ Inestable: laparotomía.\n\nReferencias\n• Eastern Association for the Surgery of Trauma (EAST): Practice management guideline for penetrating thoracoabdominal trauma.\n• ATLS: Advanced Trauma Life Support, 10.ª edición.\n• Feliciano, Mattox y Moore. Trauma.",
    correctOptionId: "B",
    explanation: "El \"Área Toracoabdominal\" comprende entre el 4° espacio intercostal anterior y el reborde costal inferior. Una herida penetrante aquí obliga a descartar lesión diafragmática. En un paciente ESTABLE, el estándar de oro para descartar/reparar la lesión del diafragma izquierdo es la Laparoscopia Diagnóstica, ya que el FAST y la radiografía tienen baja sensibilidad para pequeños orificios diafragmáticos.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., un hueco de 1 cm en el diafragma izquierdo es una bomba de tiempo. El hígado tapa el lado derecho, pero el izquierdo está libre. El tórax succiona y el abdomen empuja. Ese tajo se agrandará y aspirará estómago e intestinos. Mete un laparoscopio por el ombligo, mira el techo del abdomen y si ves un hueco, dale puntos; salvaste a un hombre de morir estrangulado por sus propias vísceras en un mes.",
    keyPoints: [
      "Herida penetrante en Área Toracoabdominal + Paciente ESTABLE = Laparoscopia diagnóstica.",
      "Objetivo: Descartar o reparar Lesión Diafragmática Izquierda.",
      "Ni el FAST ni la Rx de tórax descartan una lesión diafragmática pequeña."
    ]
  },
  {
    id: "umng-conv-ed2-52",
    university: "UMNG",
    examArea: "GINECOLOGÍA Y OBSTETRICIA",
    topic: "INFECTOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Una gestante de 20 semanas asiste a su primer control prenatal. Los laboratorios de rutina reportan una prueba treponémica VDRL reactiva con títulos altos (1:32) y una prueba FTA-ABS positiva confirmatoria. Usted diagnostica Sífilis Gestacional. Al indagar sobre sus antecedentes, la paciente refiere enfáticamente ser severamente alérgica a la Penicilina, relatando que hace 5 años sufrió un choque anafiláctico documentado (broncoespasmo e hipotensión) tras una inyección de Penicilina Benzatínica. Teniendo en cuenta el alto riesgo de Sífilis Congénita para el feto, ¿cuál es el manejo OBLIGATORIO en esta gestante?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Tratar con Eritromicina vía oral durante 14 días.",
        distractorProfile: "macrolide_failure",
        incorrectFeedback: "La eritromicina cura a la madre pero NO cruza la barrera placentaria en niveles bactericidas, el feto continuará infectado."
      },
      {
        id: "B",
        label: "B",
        text: "Tratar con Ceftriaxona intramuscular (Cefalosporina de tercera generación) ya que el riesgo de reacción cruzada es bajo.",
        distractorProfile: "cephalosporin_cross_reactivity",
        incorrectFeedback: "En pacientes con anafilaxia confirmada a penicilina, el riesgo de choque cruzado con ceftriaxona sigue siendo inaceptable en un centro primario."
      },
      {
        id: "C",
        label: "C",
        text: "Ingresar a la paciente a UCI, realizar Desensibilización con Penicilina y luego administrar Penicilina G Benzatínica."
      },
      {
        id: "D",
        label: "D",
        text: "Tratar con Doxiciclina vía oral por 14 días, suspendiendo solo en el último trimestre.",
        distractorProfile: "teratogenic_antibiotic",
        incorrectFeedback: "La Doxiciclina es teratogénica (Categoría D), altera el esmalte dental y los huesos del feto. Está proscrita en el embarazo."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa la sífilis gestacional con alergia a la penicilina.\n\nLa clave no es la eritromicina.\nLa clave es:\nSífilis en el embarazo con alergia grave a la penicilina = desensibilización en un ambiente monitorizado y luego penicilina benzatínica.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 20 semanas.\n- VDRL de 1:32 y prueba treponémica positiva.\n- Anafilaxia previa a la penicilina.\n\nEsto corresponde a:\nSífilis gestacional con alergia grave.\n\nRecordemos el manejo:\n• Solo la penicilina trata al feto de forma confiable.\n• Eritromicina y azitromicina no cruzan bien la placenta.\n• Doxiciclina contraindicada en el embarazo.\n• Desensibilización en ambiente con monitoreo.\n• Tratar a la pareja.\n\nPor lo tanto:\nSe desensibiliza y se da penicilina benzatínica.\n\n¿Por qué la opción C es la respuesta correcta?\nEs el único manejo eficaz para el feto.\n\n¿Por qué fallan las otras opciones?\n- Opción A (eritromicina): no protege al feto.\n- Opción B (ceftriaxona): no es el estándar y hay riesgo.\n- Opción D (doxiciclina): contraindicada.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Alérgica = otro antibiótico.\"\nPero el examen exige priorizar:\nEl feto.\nEl dato decisivo es:\nEmbarazo con sífilis.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Confirmar.\n2. Desensibilizar.\n3. Penicilina.\n4. Tratar a la pareja.\n5. Seguimiento.\n\nPerlas de examen\n✅ Solo penicilina.\n✅ Desensibilización.\n✅ Tratar la pareja.\n✅ Sin doxiciclina.\n✅ Seguimiento con VDRL.\n\nReferencias\n• CDC: Sexually Transmitted Infections Treatment Guidelines (2021), Syphilis During Pregnancy.\n• Ministerio de Salud de Colombia: Guía de práctica clínica de sífilis gestacional y congénita.\n• Williams. Obstetricia.",
    correctOptionId: "C",
    explanation: "El único medicamento que cura la sífilis materna y cruza la placenta para curar al feto es la Penicilina G. Por directriz mundial, una gestante con sífilis y alergia grave a la penicilina DEBE SER DESENSIBILIZADA en UCI (dosis microscópicas crecientes para agotar mastocitos) y luego recibir la Penicilina G Benzatínica intramuscular.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., este es el único escenario donde darás a un paciente el veneno que casi lo mata. Si le das Eritromicina, la madre se cura, pero el Treponema en la placenta se ríe. El bebé nacerá con huesos cariados y dientes mellados. Mete a la paciente a UCI, prepara adrenalina y dale gotitas de penicilina diluida hasta que el cuerpo se rinda. Es agresivo, pero es por la vida del niño.",
    keyPoints: [
      "Gestante con Sífilis + Alergia severa a la Penicilina = DESENSIBILIZACIÓN a Penicilina.",
      "NUNCA dar Eritromicina (No cura al feto).",
      "NUNCA dar Doxiciclina (Es teratogénica)."
    ]
  },
  {
    id: "umng-conv-ed2-53",
    university: "UMNG",
    examArea: "MEDICINA INTERNA",
    topic: "NEFROLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un hombre de 68 años con hipertensión, dislipidemia e hipertrofia prostática benigna, fue sometido hace una semana a un cateterismo cardíaco (angioplastia con stent) por un infarto agudo de miocardio. Ingresa hoy a consulta quejándose de lesiones extrañas en la piel y dolor en las piernas. Al examen físico, usted observa una decoloración violácea en patrón de red (livedo reticularis) en ambas extremidades inferiores y los dedos de los pies presentan un color azulado y están fríos (síndrome del dedo azul), a pesar de que los pulsos pedio y tibial posterior están presentes y fuertes. Los laboratorios de control muestran una creatinina de 3.5 mg/dL (basal de 1.0 mg/dL hace 7 días) y un hemograma con eosinofilia marcada. ¿Cuál es el diagnóstico más probable de esta falla renal aguda aguda y cutánea?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Nefropatía inducida por medio de contraste.",
        distractorProfile: "contrast_nephropathy",
        incorrectFeedback: "La nefropatía por contraste ocurre en 24-48h, y no causa livedo reticularis, dedo azul ni eosinofilia."
      },
      {
        id: "B",
        label: "B",
        text: "Enfermedad Ateroembólica (Embolismo de cristales de colesterol)."
      },
      {
        id: "C",
        label: "C",
        text: "Falla renal obstructiva por retención urinaria aguda posquirúrgica.",
        distractorProfile: "obstructive_uropathy",
        incorrectFeedback: "La obstrucción prostática da falla postrenal, pero no causa lesiones violáceas purpúricas en las piernas ni eosinofilia."
      },
      {
        id: "D",
        label: "D",
        text: "Trombosis arterial aguda por catéter femoral.",
        distractorProfile: "arterial_thrombosis",
        incorrectFeedback: "La trombosis causaría una pierna fría y blanca SIN pulsos. Aquí los pulsos están presentes, la obstrucción es microvascular."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de nefrología porque evalúa la enfermedad ateroembólica después de un cateterismo.\n\nLa clave no es pensar solo en la nefropatía por contraste.\nLa clave es:\nCateterismo reciente + livedo reticularis + dedos azules con pulsos presentes + falla renal progresiva + eosinofilia = embolia de cristales de colesterol.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 68 años con aterosclerosis.\n- Angioplastia con stent hace una semana.\n- Livedo reticularis en las piernas.\n- Dedos azules y fríos con pulsos presentes.\n- Creatinina que sube de 1,0 a 3,5 en 7 días.\n- Eosinofilia.\n\nEsto corresponde a:\nEnfermedad ateroembólica (embolia de cristales de colesterol).\n\nRecordemos la fisiopatología:\n• El catéter roza las placas de la aorta y desprende cristales de colesterol.\n• Los cristales tapan arterias muy pequeñas de la piel, el riñón y el intestino.\n• Por eso los pulsos grandes están presentes.\n• Los cristales producen una reacción inflamatoria: eosinofilia, eosinofiluria y complemento bajo.\n• La falla renal aparece en días o semanas, no en 24-48 horas.\n• La biopsia muestra hendiduras con forma de aguja en las arteriolas.\n\nPor lo tanto:\nEl tratamiento es de soporte: estatinas, antiagregación, control de la presión, evitar nuevos procedimientos endovasculares y, si es posible, la anticoagulación. Se manejan las complicaciones renales (diálisis si se requiere) y la isquemia de los dedos.\n\n¿Por qué la opción B es la respuesta correcta?\nLos cristales de colesterol explican a la vez la piel, la falla renal progresiva y la eosinofilia tras el cateterismo.\n\n¿Por qué fallan las otras opciones?\n- Opción A (nefropatía por contraste): aparece en 24-48 horas y no produce lesiones en la piel ni eosinofilia.\n- Opción C (obstrucción urinaria): no produce livedo ni eosinofilia.\n- Opción D (trombosis arterial por el catéter): produce una pierna fría y sin pulsos.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Falla renal tras un cateterismo = nefropatía por contraste.\"\nPero el examen exige priorizar:\nEl tiempo de aparición y los hallazgos asociados.\nEl dato decisivo es:\nLivedo reticularis y dedo azul con pulsos presentes y eosinofilia.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar tras un procedimiento endovascular.\n2. Buscar livedo, dedo azul y eosinofilia.\n3. Confirmar con biopsia si hay duda (piel o riñón).\n4. Soporte: estatinas, control de la presión y evitar nuevos procedimientos.\n5. Diálisis si se requiere.\n\nPerlas de examen\n✅ Dedo azul con pulsos presentes.\n✅ Livedo reticularis.\n✅ Eosinofilia y complemento bajo.\n✅ Falla renal en días a semanas.\n✅ Biopsia: hendiduras de colesterol.\n\nReferencias\n• Scolari F, Ravani P. Atheroembolic renal disease. Lancet (2010).\n• Brenner y Rector. El riñón.\n• Harrison. Principios de medicina interna.",
    correctOptionId: "B",
    explanation: "El paso del catéter por la aorta desprende cristales de colesterol de placas ateroescleróticas. Estos cristales viajan y tapan arteriolas distales (livedo reticularis, \"dedo azul\") y renales (falla renal progresiva). Como el colesterol es un cuerpo extraño, induce inflamación y eosinofilia. El inicio suele ser subagudo (días a semanas post-cateterismo).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., meter un catéter por una aorta vieja es como pasar un cepillo de alambre por tubería oxidada. La costra de colesterol sale volando a piernas y riñones. Las arterias grandes tienen pulso, pero los deditos se tapan con diamantes de grasa dura. El pie se pone morado, se ve la red venosa y el riñón se atrofia. No hay destapacañerías, solo soporte.",
    keyPoints: [
      "Falla Renal a los 7-14 días post-cateterismo + Livedo Reticularis + Dedo Azul + Eosinofilia = Embolismo por Cristales de Colesterol.",
      "A diferencia de la nefropatía por contraste, que ocurre en 24-48 horas y no tiene signos cutáneos."
    ]
  },
  {
    id: "umng-conv-ed2-54",
    university: "UMNG",
    examArea: "PEDIATRÍA",
    topic: "CARDIOLOGÍA - REUMATOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Una mujer de 30 años con antecedente de Lupus Eritematoso Sistémico (LES) activo asiste a su ecografía de control fetal a las 24 semanas de gestación. El ginecólogo detecta un ritmo cardíaco fetal sostenido de 55 latidos por minuto y signos de hidropesía fetal incipiente. No se observan malformaciones estructurales en la anatomía del corazón del feto. Se sospecha un Bloqueo Auriculoventricular (AV) Completo Congénito. ¿Cuál es la prueba diagnóstica serológica en la sangre MATERNA que confirma el mecanismo fisiopatológico de esta condición letal en el feto?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Anticuerpos Anticardiolipina y Anticoagulante Lúpico positivos.",
        distractorProfile: "antiphospholipid_syndrome",
        incorrectFeedback: "Estos son del SAF, que causa trombosis placentaria y abortos o preeclampsia, pero no ataca el sistema eléctrico del corazón fetal."
      },
      {
        id: "B",
        label: "B",
        text: "Anticuerpos anti-Ro (SSA) y anti-La (SSB) positivos."
      },
      {
        id: "C",
        label: "C",
        text: "Anticuerpos anti-DNA de doble cadena positivos a títulos muy altos.",
        distractorProfile: "lupus_nephritis_marker",
        incorrectFeedback: "Los anti-DNA ds son específicos para el Lupus materno (nefritis), pero no cruzan la placenta para causar bloqueo cardíaco."
      },
      {
        id: "D",
        label: "D",
        text: "Anticuerpos Anti-Smith (Sm) y Anti-RNP positivos.",
        distractorProfile: "specific_lupus_marker",
        incorrectFeedback: "Los Anti-Sm son específicos para LES, pero no tienen asociación patogénica con la destrucción del tejido de conducción fetal."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de reumatología y obstetricia porque evalúa el lupus neonatal y el bloqueo cardíaco congénito.\n\nLa clave no es pensar en el anticoagulante lúpico.\nLa clave es:\nMadre con lupus + feto con bradicardia y bloqueo AV completo con corazón estructuralmente normal = anticuerpos maternos anti-Ro (SSA) y anti-La (SSB).\n\n¿Qué está ocurriendo realmente?\nEl feto presenta:\n- 24 semanas de gestación.\n- Frecuencia cardíaca de 55.\n- Hidropesía incipiente.\n- Corazón sin malformaciones.\n- Madre con lupus activo.\n\nEsto corresponde a:\nBloqueo AV completo congénito por lupus neonatal.\n\nRecordemos la fisiopatología:\n• Los anti-Ro y anti-La son IgG y cruzan la placenta.\n• Atacan el sistema de conducción del corazón fetal, sobre todo el nodo AV.\n• Producen inflamación y fibrosis entre las semanas 16 y 24.\n• El bloqueo completo suele ser irreversible.\n• Otras manifestaciones del lupus neonatal: lesiones en la piel, hepatitis y citopenias, que son transitorias.\n• La madre puede tener lupus, síndrome de Sjögren o no tener síntomas.\n\nPor lo tanto:\nSe confirma con anti-Ro y anti-La en la madre. Se vigila la frecuencia fetal con ecocardiografía seriada entre las semanas 16 y 26. La hidroxicloroquina disminuye el riesgo en embarazos siguientes. El bebé con bloqueo completo y bradicardia importante suele necesitar marcapasos.\n\n¿Por qué la opción B es la respuesta correcta?\nLos anti-Ro y anti-La son los anticuerpos que causan el daño del sistema de conducción fetal.\n\n¿Por qué fallan las otras opciones?\n- Opción A (anticardiolipina y anticoagulante lúpico): producen trombosis, abortos y preeclampsia.\n- Opción C (anti-DNA de doble cadena): se relacionan con la actividad del lupus y la nefritis.\n- Opción D (anti-Sm y anti-RNP): no causan bloqueo cardíaco fetal.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Lupus y complicación del embarazo = síndrome antifosfolípido.\"\nPero el examen exige priorizar:\nEl órgano fetal afectado.\nEl dato decisivo es:\nBloqueo AV completo con corazón estructuralmente normal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Medir anti-Ro y anti-La en toda gestante con lupus o Sjögren.\n2. Ecocardiografía fetal seriada entre las semanas 16 y 26.\n3. Hidroxicloroquina en las positivas.\n4. Bloqueo completo: seguimiento y parto planeado.\n5. Marcapasos en el recién nacido si se requiere.\n\nPerlas de examen\n✅ Anti-Ro y anti-La: lupus neonatal.\n✅ Bloqueo AV completo: irreversible.\n✅ Periodo crítico: semanas 16-24.\n✅ La hidroxicloroquina reduce el riesgo.\n✅ Lesiones de piel del lupus neonatal: transitorias.\n\nReferencias\n• EULAR recommendations for women's health and the management of family planning, pregnancy in SLE and/or APS (2017).\n• ACR Guideline for the Management of Reproductive Health in Rheumatic and Musculoskeletal Diseases (2020).\n• Kelley y Firestein. Tratado de reumatología.",
    correctOptionId: "B",
    explanation: "El Lupus Neonatal se produce cuando anticuerpos IgG maternos, específicamente los anti-Ro (SSA) y anti-La (SSB), cruzan la placenta. Tienen un tropismo exclusivo por el sistema de conducción cardiaca del feto. Inflaman y fibrosan el Nodo AV (semanas 16-24), causando Bloqueo AV de tercer grado (bradicardia extrema e hidrops fetal).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., la mamá puede estar asintomática, pero los Anti-Ro son asesinos que cruzan la placenta y bombardean el 'cableado eléctrico' del corazón de su hijo. Reemplazan el nervio del Nodo AV por tejido cicatricial inútil. El corazón cae a 50 lpm, se encharca (hidrops) y el feto fallece. A toda mujer embarazada con LES/Sjögren hay que medirle Ro/La y hacer ecocardiograma fetal cada semana entre la 16 y 26.",
    keyPoints: [
      "Madre con Lupus/Sjögren + Feto con Bradicardia (Bloqueo AV completo) = Lupus Neonatal.",
      "Anticuerpos causales: Anti-Ro (SSA) y Anti-La (SSB) que cruzan la placenta y fibrosan el nodo AV."
    ]
  },
  {
    id: "umng-conv-ed2-55",
    university: "UMNG",
    examArea: "INFECTOLOGÍA",
    topic: "NEUROLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un joven de 25 años, de oficio agricultor, procedente de una zona endémica rural, acude al puesto de salud tras presentar un episodio de crisis convulsiva tónico-clónica generalizada de novo. Él es previamente sano y niega consumo de sustancias. En urgencias se realiza una Tomografía Computarizada (TAC) de cráneo simple y contrastada que reporta \"múltiples lesiones quísticas dispersas en el parénquima cerebral; la mayoría de los quistes miden 1 cm y presentan en su interior una pequeña imagen nodular hiperdensa excéntrica (Signo del punto excéntrico). Además, se observan dos lesiones nodulares finamente calcificadas\". El paciente se encuentra estable y neurológicamente íntegro en este momento. Teniendo en cuenta el diagnóstico imagenológico inequívoco, ¿cuál es el esquema terapéutico médico de primera línea que debe instaurarse?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Anfotericina B Liposomal y derivación ventrículo-peritoneal urgente.",
        distractorProfile: "fungal_treatment",
        incorrectFeedback: "La Anfotericina B es para infecciones fúngicas profundas (ej. Criptococo), no tiene efecto en cestodos."
      },
      {
        id: "B",
        label: "B",
        text: "Antibioticoterapia empírica prolongada con Ceftriaxona y Metronidazol por ser abscesos incipientes.",
        distractorProfile: "brain_abscess_treatment",
        incorrectFeedback: "Los abscesos bacterianos dan clínica tóxica y realce en anillo, no el signo del 'punto excéntrico' que es patognomónico de parásito vivo."
      },
      {
        id: "C",
        label: "C",
        text: "Albendazol asociado a Dexametasona sistémica, junto con fármacos antiepilépticos."
      },
      {
        id: "D",
        label: "D",
        text: "Tratamiento exclusivamente con antiepilépticos (Fenitoína) y observación, ya que las drogas parasiticidas están contraindicadas si hay quistes calcificados.",
        distractorProfile: "partial_treatment",
        incorrectFeedback: "Si SÓLO hubieran quistes calcificados, no se da antiparasitario. Pero la viñeta describe quistes viables (con escólex/punto excéntrico) que exigen tratamiento con Albendazol."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurología porque evalúa la neurocisticercosis.\n\nLa clave no es la anfotericina.\nLa clave es:\nConvulsión + quistes con escólex (punto excéntrico) y calcificaciones = neurocisticercosis: albendazol con dexametasona y antiepilépticos.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 25 años, agricultor.\n- Convulsión nueva.\n- Múltiples quistes con punto excéntrico.\n- Calcificaciones.\n- Estable.\n\nEsto corresponde a:\nNeurocisticercosis.\n\nRecordemos la enfermedad:\n• Taenia solium.\n• Causa frecuente de epilepsia en zonas rurales.\n• Quistes viables: albendazol con corticoide.\n• Calcificados: solo antiepilépticos.\n• Hidrocefalia: tratar primero.\n\nPor lo tanto:\nSe da albendazol, dexametasona y antiepilépticos.\n\n¿Por qué la opción C es la respuesta correcta?\nEs el tratamiento de quistes viables.\n\n¿Por qué fallan las otras opciones?\n- Opción A (anfotericina): es para hongos.\n- Opción B (antibióticos): no son abscesos.\n- Opción D (solo antiepilépticos): hay quistes viables.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay calcificaciones = no tratar.\"\nPero el examen exige priorizar:\nLos quistes viables.\nEl dato decisivo es:\nQuistes con escólex.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Imagen.\n2. Antiepilépticos.\n3. Corticoide.\n4. Albendazol.\n5. Seguimiento.\n\nPerlas de examen\n✅ Escólex.\n✅ Albendazol.\n✅ Dexametasona.\n✅ Taenia solium.\n✅ Calcificados: no albendazol.\n\nReferencias\n• IDSA/ASTMH Clinical Practice Guidelines for the Diagnosis and Treatment of Neurocysticercosis (2017).\n• Garcia HH, et al. Taenia solium cysticercosis. Lancet (2014).\n• Adams y Victor. Principios de neurología.",
    correctOptionId: "C",
    explanation: "El \"signo del punto excéntrico\" en un quiste corresponde al escólex de la larva de *Taenia solium*, indicando Neurocisticercosis con quistes viables. El esquema absoluto requiere 1) Albendazol, 2) Dexametasona (para prevenir el edema masivo cerebral cuando el parásito muere), y 3) Antiepilépticos para las crisis. \n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., este agricultor tiene la cabeza llena de bolsitas de agua donde flotan cabezas de lombrices. Si das la pastilla de Albendazol sola, el veneno mata al parásito, la bolsita se pudre y el cerebro se inflama brutalmente. Si no pones Dexametasona para apagar el fuego, el edema causado por los gusanos muertos lo meterá en un estatus epiléptico letal. Nunca des Albendazol sin corticoides.",
    keyPoints: [
      "Convulsiones + TAC con quistes con \"punto excéntrico\" = Neurocisticercosis.",
      "Quistes viables exigen tratamiento antiparasitario (Albendazol).",
      "Siempre asociar Dexametasona para prevenir el edema cerebral secundario a la muerte del parásito."
    ]
  },
  {
    id: "umng-conv-ed2-56",
    university: "UMNG",
    examArea: "TOXICOLOGÍA",
    topic: "MEDICINA INTERNA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un paciente en situación de calle es traído en estado de embriaguez profunda, confuso y letárgico tras haber sido encontrado bebiendo un líquido viscoso verdoso de una botella en un taller mecánico (Anticongelante). En la evaluación inicial en urgencias: el paciente respira de forma rápida y profunda. Los gases arteriales muestran una acidosis metabólica severa (pH 7.15) con Anión Gap marcadamente elevado (35 mEq/L) y un Gap Osmolar también elevado. Unas horas más tarde, el paciente desarrolla retención de azoados progresiva, indicando Falla Renal Aguda oligúrica. Al examinar el sedimento urinario microscópico de urgencia, usted evidencia la abundante presencia de cristales translúcidos que tienen forma de \"sobre de carta\" o pirámides bifacetadas. ¿Cuál es el compuesto tóxico exacto que causó esta intoxicación y cuál es su antídoto?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Intoxicación por Etanol masiva / Hemodiálisis y Tiamina.",
        distractorProfile: "ethanol_poisoning",
        incorrectFeedback: "El etanol puro no causa este anión gap masivo inicial ni tapona el riñón con cristales."
      },
      {
        id: "B",
        label: "B",
        text: "Intoxicación por Isopropanol / Lavado gástrico y Benzodiacepinas.",
        distractorProfile: "isopropanol_poisoning",
        incorrectFeedback: "El isopropanol da cetosis SIN acidosis severa, y no daña el riñón con cristales."
      },
      {
        id: "C",
        label: "C",
        text: "Intoxicación por Etilenglicol / Fomepizol o Etanol intravenoso."
      },
      {
        id: "D",
        label: "D",
        text: "Intoxicación por Metanol / Fomepizol o Etanol intravenoso.",
        distractorProfile: "methanol_poisoning",
        incorrectFeedback: "El metanol da acidosis con anión gap alto, pero ataca la retina (ceguera) y no produce cristales de oxalato ni tapona el riñón."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa la intoxicación por etilenglicol y su antídoto.\n\nLa clave no es confundirlo con el metanol.\nLa clave es:\nIngestión de anticongelante + acidosis con brecha aniónica alta + brecha osmolar alta + falla renal + cristales en \"sobre de carta\" = etilenglicol: fomepizol o etanol IV.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Ingestión de anticongelante en un taller.\n- Aspecto de embriaguez, confusión y letargia.\n- Respiración rápida y profunda.\n- pH 7,15 con brecha aniónica de 35 y brecha osmolar alta.\n- Falla renal oligúrica.\n- Cristales de oxalato de calcio en la orina.\n\nEsto corresponde a:\nIntoxicación por etilenglicol.\n\nRecordemos la fisiopatología:\n• La alcohol deshidrogenasa transforma el etilenglicol en ácidos tóxicos (glicólico y oxálico).\n• El ácido glicólico produce acidosis.\n• El ácido oxálico se une al calcio: cristales que dañan los túbulos y producen hipocalcemia.\n• El metanol produce ácido fórmico, que daña la retina.\n• Bloquear la alcohol deshidrogenasa evita que se formen los metabolitos tóxicos.\n\nPor lo tanto:\nSe administra fomepizol (o etanol IV si no está disponible), bicarbonato para la acidosis grave, y se hace hemodiálisis por la acidosis y la falla renal. Se dan tiamina y piridoxina como cofactores.\n\n¿Por qué la opción C es la respuesta correcta?\nLos cristales de oxalato de calcio y la falla renal identifican al etilenglicol, y el fomepizol o el etanol bloquean su metabolismo tóxico.\n\n¿Por qué fallan las otras opciones?\n- Opción A (etanol): no produce esta acidosis ni cristales.\n- Opción B (isopropanol): produce cetosis sin acidosis grave.\n- Opción D (metanol): comparte el antídoto, pero daña la retina y no produce cristales de oxalato.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Alcohol tóxico con acidosis = metanol.\"\nPero el examen exige priorizar:\nEl órgano dañado y los cristales.\nEl dato decisivo es:\nCristales en forma de sobre de carta con falla renal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Calcular la brecha aniónica y la brecha osmolar.\n2. Buscar cristales en la orina y alteraciones visuales.\n3. Fomepizol o etanol.\n4. Bicarbonato y hemodiálisis.\n5. Tiamina y piridoxina.\n\nPerlas de examen\n✅ Etilenglicol: anticongelante, falla renal y oxalato de calcio.\n✅ Metanol: ceguera.\n✅ Isopropanol: cetosis sin acidosis.\n✅ Antídoto: fomepizol.\n✅ La hemodiálisis elimina el tóxico y sus metabolitos.\n\nReferencias\n• American Academy of Clinical Toxicology: Practice guidelines on the treatment of ethylene glycol poisoning.\n• EXTRIP Workgroup: Extracorporeal treatment for toxic alcohol poisoning.\n• Goldfrank's Toxicologic Emergencies.",
    correctOptionId: "C",
    explanation: "El Etilenglicol (anticongelante) es metabolizado por la Alcohol Deshidrogenasa (ADH) a ácido oxálico. Este ácido se une al calcio formando cristales de Oxalato de Calcio (\"sobre de carta\" al microscopio) que taponan los túbulos renales causando Falla Renal Aguda. El antídoto (Fomepizol o Etanol) inhibe competitivamente a la ADH.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el etilenglicol es dulce. En el hígado se convierte en miles de agujas de cristal de calcio que destrozan los filtros del riñón apagando la orina. La orina brilla bajo el microscopio con esos diamantes en forma de sobre. Tienes que emborrachar el hígado con Etanol (o Fomepizol) para que no fabrique más cristales, y pasarlo a hemodiálisis urgente.",
    keyPoints: [
      "Anticongelante + Acidosis Gap Alto + Cristales en \"Sobre de Carta\" = Intoxicación por Etilenglicol.",
      "Daño principal: Falla Renal Aguda por obstrucción por Oxalato de Calcio.",
      "Diferenciar de Metanol: Metanol causa ceguera; Etilenglicol daña el riñón."
    ]
  },
  {
    id: "umng-conv-ed2-57",
    university: "UMNG",
    examArea: "TRAUMA",
    topic: "ORTOPEDIA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un joven de 24 años consulta a urgencias quejándose de dolor en la mano derecha. Relata que hace unas horas, mientras patinaba, sufrió una caída apoyando todo el peso de su cuerpo sobre la palma de la mano derecha extendida (\"caída con hiperextensión de la muñeca\" o FOOSH). A la inspección no hay deformidad grosera, pero el paciente presenta dolor punzante en la cara lateral de la muñeca. Al examen físico, hay dolor exquisito a la palpación profunda en el fondo de la \"Tabaquera Anatómica\" (espacio triangular entre los tendones del extensor largo y corto del pulgar). Usted sospecha una fractura. Se solicitan 4 proyecciones radiológicas de la muñeca (incluyendo proyección específica para escafoides), pero el radiólogo le informa que los Rayos X son completamente normales y no hay trazo de fractura visible. ¿Cuál es el paso OBLIGATORIO en el manejo de este paciente en el box de urgencias?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Descartar fractura por la radiografía normal, inmovilizar con vendaje blando y dar de alta con diagnóstico de esguince de muñeca severo.",
        distractorProfile: "false_security_imaging",
        incorrectFeedback: "Hasta el 20% de fracturas de escafoides no se ven el primer día. Tratarlo como esguince dejará el hueso móvil y se necrosará."
      },
      {
        id: "B",
        label: "B",
        text: "Infiltrar la tabaquera anatómica con corticoides de depósito para mitigar la tendinitis aguda por impacto.",
        distractorProfile: "inappropriate_steroid",
        incorrectFeedback: "Infiltrar corticoides en trauma agudo está proscrito, inhibe la consolidación ósea."
      },
      {
        id: "C",
        label: "C",
        text: "Colocar una inmovilización rígida que incluya el pulgar (Férula en espica del pulgar) y citar para repetir la radiografía en 1 a 2 semanas."
      },
      {
        id: "D",
        label: "D",
        text: "Administrar analgésicos intravenosos y derivar a terapia física al día siguiente para recuperación funcional.",
        distractorProfile: "premature_rehab",
        incorrectFeedback: "La fisioterapia en un hueso fracturado sin inmovilizar causa seudoartrosis dolorosa crónica."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ortopedia porque evalúa la fractura de escafoides con radiografías normales.\n\nLa clave no es confiar en la radiografía inicial.\nLa clave es:\nCaída sobre la mano extendida + dolor en la tabaquera anatómica = fractura de escafoides hasta demostrar lo contrario: férula en espica del pulgar y nueva imagen en 1-2 semanas (o resonancia).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 24 años con caída sobre la mano extendida.\n- Dolor en el lado radial de la muñeca.\n- Dolor a la palpación de la tabaquera anatómica.\n- Radiografías de muñeca y de escafoides normales.\n\nEsto corresponde a:\nSospecha de fractura de escafoides oculta.\n\nRecordemos la anatomía:\n• El escafoides es el hueso del carpo que más se fractura.\n• Su irrigación entra por la parte distal y llega a la parte proximal de forma retrógrada.\n• Una fractura de la cintura o el polo proximal puede dejar sin sangre al fragmento proximal.\n• Complicaciones: necrosis avascular y seudoartrosis.\n• Hasta 20 % de las fracturas no se ven en la radiografía inicial.\n\nPor lo tanto:\nSe inmoviliza con férula que incluya el pulgar (espica) y se repite la radiografía en 10-14 días. Si se necesita confirmar antes, la resonancia es la prueba más sensible (la TC es una alternativa).\n\n¿Por qué la opción C es la respuesta correcta?\nInmovilizar evita el desplazamiento y las complicaciones mientras se confirma la fractura en el control.\n\n¿Por qué fallan las otras opciones?\n- Opción A (tratarlo como esguince): una fractura sin inmovilizar puede llevar a seudoartrosis y necrosis avascular.\n- Opción B (infiltrar corticoides): no tiene indicación en el trauma agudo y dificulta la consolidación.\n- Opción D (fisioterapia sin inmovilizar): mueve el hueso fracturado.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Radiografía normal = no hay fractura.\"\nPero el examen exige priorizar:\nEl hallazgo clínico.\nEl dato decisivo es:\nDolor en la tabaquera anatómica tras caída con la mano extendida.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar ante dolor en la tabaquera anatómica.\n2. Radiografías con proyección de escafoides.\n3. Si son normales: férula en espica del pulgar.\n4. Repetir la radiografía en 10-14 días o hacer resonancia.\n5. Fractura desplazada o proximal: cirugía.\n\nPerlas de examen\n✅ El hueso del carpo que más se fractura: escafoides.\n✅ Signo clave: dolor en la tabaquera anatómica.\n✅ Irrigación retrógrada: riesgo de necrosis del polo proximal.\n✅ Radiografía normal no descarta la fractura.\n✅ Prueba más sensible: resonancia.\n\nReferencias\n• American College of Radiology: ACR Appropriateness Criteria, Acute Hand and Wrist Trauma.\n• Campbell. Cirugía ortopédica.\n• Rockwood y Green. Fracturas en el adulto.",
    correctOptionId: "C",
    explanation: "El dogma ortopédico es: \"Dolor en tabaquera anatómica tras caída es fractura de escafoides hasta demostrar lo contrario\". Aún con Rayos X normales inicialmente, la conducta inamovible es colocar una férula en espica del pulgar e inmovilizar a ciegas. A los 10-14 días, la descalcificación hace visible la línea de fractura en una nueva Rx.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., la sangre le entra al escafoides \"al revés\" (desde arriba hacia abajo). Si se parte por la cintura y no lo inmovilizas, el polo proximal se queda sin irrigación y muere (necrosis avascular). La radiografía no ve la grieta el primer día porque los pedazos están apretados por la inflamación. Si no pones el yeso, el joven volverá en 6 meses con la muñeca crujiendo requiriendo injerto óseo. El dolor en tabaquera se enyesa; la máquina se equivoca, tu mano no.",
    keyPoints: [
      "Caída apoyando mano + Dolor Tabaquera Anatómica = Fractura de Escafoides presuntiva.",
      "Conducta inicial con Rx NORMAL = Férula Espica del Pulgar + Repetir Rx en 10-14 días.",
      "Complicación letal del escafoides: Necrosis avascular del polo proximal."
    ]
  },
  {
    id: "umng-conv-ed2-58",
    university: "UMNG",
    examArea: "CIRUGÍA GENERAL",
    topic: "UCI POSTQUIRÚRGICA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un hombre de 45 años, politraumatizado masivo tras un aplastamiento, fue llevado hace 24 horas a quirófano para una Laparotomía de Control de Daños debido a choque hemorrágico severo, requiriendo transfusión masiva de 15 unidades de glóbulos rojos y 10 litros de cristaloides. Actualmente está en la UCI sedado, relajado y conectado a ventilación mecánica. El intensivista nota un deterioro súbito: el paciente presenta oliguria extrema (10 cc/hora), la presión pico de la vía aérea en el ventilador se ha disparado a 45 cmH2O (requiriendo altísima presión para meter el aire), y la pared abdominal está dura y a tensión masiva. Usted solicita al personal de enfermería que mida la presión intravesical (Presión Intraabdominal - PIA) mediante la sonda Foley, reportando un valor sostenido de 30 mmHg (Normal 5-7 mmHg). ¿Cuál es el diagnóstico sindrómico confirmatorio y la única terapia de rescate definitiva recomendada en este momento?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Peritonitis química oculta post-operatoria / Iniciar Meropenem y observar 24 horas.",
        distractorProfile: "wrong_diagnosis_peritonitis",
        incorrectFeedback: "La peritonitis no causa una PIA de 30 mmHg de forma aislada sin edema visceral, y los antibióticos no resuelven la isquemia inminente."
      },
      {
        id: "B",
        label: "B",
        text: "Síndrome Compartimental Abdominal / Traslado INMEDIATO a quirófano para Laparotomía Descompresiva (Abrir el abdomen)."
      },
      {
        id: "C",
        label: "C",
        text: "Edema Agudo de Pulmón iatrogénico por sobrecarga hídrica / Infusión de Diuréticos y reprogramar el ventilador mecánico.",
        distractorProfile: "diuretic_mismanagement",
        incorrectFeedback: "Diuréticos empeoran el flujo renal asfixiado por presión hidrostática y no resuelven el problema mecánico que aplasta el diafragma."
      },
      {
        id: "D",
        label: "D",
        text: "Falla Renal Aguda prerenal por hipovolemia / Infundir un nuevo bolo de 2 litros de Solución Salina rápido.",
        distractorProfile: "dangerous_fluid_bolus",
        incorrectFeedback: "Infundir más líquidos en un compartimento que explotó de líquidos agrava brutalmente la hipertensión intraabdominal."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cuidado crítico porque evalúa el síndrome compartimental abdominal.\n\nLa clave no es dar más líquidos.\nLa clave es:\nPresión intraabdominal mayor de 20 mmHg + falla de órganos nueva (oliguria, presión de vía aérea alta) = síndrome compartimental abdominal: laparotomía descompresiva.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Control de daños con transfusión masiva.\n- 10 litros de cristaloides.\n- Oliguria.\n- Presión pico de 45.\n- Abdomen tenso.\n- Presión intraabdominal de 30.\n\nEsto corresponde a:\nSíndrome compartimental abdominal.\n\nRecordemos la enfermedad:\n• Factores: reanimación masiva, trauma y cirugía abdominal.\n• Medida: presión en la vejiga.\n• Mayor de 20 con falla de órganos.\n• Tratamiento: abrir el abdomen.\n\nPor lo tanto:\nSe lleva a laparotomía descompresiva.\n\n¿Por qué la opción B es la respuesta correcta?\nEs la terapia definitiva.\n\n¿Por qué fallan las otras opciones?\n- Opción A (antibióticos): no corresponde.\n- Opción C (diuréticos): no resuelve.\n- Opción D (más líquidos): empeora.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Oliguria = más líquidos.\"\nPero el examen exige priorizar:\nLa presión intraabdominal.\nEl dato decisivo es:\n30 mmHg con falla de órganos.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Medir.\n3. Descomprimir.\n4. Abdomen abierto.\n5. Cierre después.\n\nPerlas de examen\n✅ Más de 20 mmHg.\n✅ Falla de órganos.\n✅ Presión vesical.\n✅ Laparotomía.\n✅ Reanimación masiva.\n\nReferencias\n• WSACS Consensus Definitions and Clinical Practice Guidelines (2013).\n• ATLS: Advanced Trauma Life Support, 10.ª edición.\n• Feliciano, Mattox y Moore. Trauma.",
    correctOptionId: "B",
    explanation: "El exceso de líquidos por reanimación genera gran edema visceral (tercer espacio), elevando la Presión Intraabdominal (PIA > 20 mmHg) y causando el Síndrome Compartimental Abdominal (SCA) cuando hay disfunción de órganos: compresión de riñones (oliguria) y compresión del diafragma hacia el tórax (presión pico alta en el ventilador). La terapia única de rescate es mecánica: Laparotomía Descompresiva (Abdomen Abierto).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el abdomen es un cilindro rígido. Los intestinos hinchados empujan asfixiando riñones (cero orina) y aplastando pulmones (ventilador piteando). Si la PIA por sonda vesical marca más de 20 mmHg, no pierdas tiempo con pastillas. Busca el bisturí y corta los puntos para que los intestinos salgan (bolsa de Bogotá). En dos minutos, el riñón orinará a chorros.",
    keyPoints: [
      "Reanimación masiva + Oliguria + Dificultad ventilatoria + Abdomen a tensión = SCA.",
      "Diagnóstico: Presión Intravesical (PIA) > 20 mmHg con falla orgánica.",
      "Tratamiento salvavidas: Laparotomía Descompresiva (Abdomen abierto)."
    ]
  },
  {
    id: "umng-conv-ed2-59",
    university: "UMNG",
    examArea: "SALUD PÚBLICA",
    topic: "INFECTOLOGÍA OCUPACIONAL",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Un residente de primer año de Cirugía General sufre un accidente laboral al pincharse el dedo índice con una aguja hueca manchada de sangre mientras canalizaba a un paciente que ingresó por trauma cerrado. El paciente fuente (el accidentado) se encuentra en coma, pero entre sus pertenencias se encuentra una historia clínica que reporta positividad para Antígeno de Superficie de Hepatitis B (HBsAg POSITIVO) de hace dos semanas. El residente accidentado busca desesperadamente su propio carné de vacunación y se da cuenta de que NUNCA ha recibido ninguna dosis de la vacuna contra la Hepatitis B (Estado inmune negativo o no vacunado). De acuerdo a los protocolos ocupacionales internacionales, ¿cuál es la conducta de profilaxis Post-Exposición específica que debe instaurarse de INMEDIATO en el médico residente para este virus?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Administrar una dosis inicial de la Vacuna contra la Hepatitis B y repetir serología en 6 meses.",
        distractorProfile: "incomplete_passive_immunity",
        incorrectFeedback: "La vacuna tarda semanas en crear anticuerpos. Darla sola en exposición inminente es inútil, el virus invadirá el hígado antes."
      },
      {
        id: "B",
        label: "B",
        text: "Iniciar profilaxis con Tenofovir o Entecavir vía oral por 28 días.",
        distractorProfile: "hiv_pep_confusion",
        incorrectFeedback: "Esta es la profilaxis para el VIH, no se usan antivirales para prevenir Hepatitis B tras pinchazo ocupacional."
      },
      {
        id: "C",
        label: "C",
        text: "Administrar Inmunoglobulina Humana de Hepatitis B (HBIG) + Iniciar el esquema completo de la Vacuna contra Hepatitis B."
      },
      {
        id: "D",
        label: "D",
        text: "Lavar la herida con solución antiséptica, ya que el riesgo de transmisión de Hepatitis B por pinchazo es mínimo (<1%).",
        distractorProfile: "false_security_risk",
        incorrectFeedback: "Falso. El virus de Hepatitis B es altamente transmisible por pinchazo (~30%), cien veces más que el VIH."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de salud ocupacional porque evalúa la profilaxis después de una exposición a la hepatitis B en un trabajador no vacunado.\n\nLa clave no es dar solo la vacuna.\nLa clave es:\nPinchazo con sangre de una fuente HBsAg positiva en un trabajador no vacunado = inmunoglobulina contra la hepatitis B + iniciar el esquema completo de vacunación, idealmente en las primeras 24 horas.\n\n¿Qué está ocurriendo realmente?\nEl residente presenta:\n- Pinchazo con aguja hueca con sangre.\n- Paciente fuente HBsAg positivo.\n- Nunca ha sido vacunado contra la hepatitis B.\n\nEsto corresponde a:\nExposición ocupacional de alto riesgo a la hepatitis B en un trabajador susceptible.\n\nRecordemos el riesgo:\n• Hepatitis B: hasta 30 % si la fuente es HBeAg positiva.\n• Hepatitis C: cerca de 1,8 %.\n• VIH: cerca de 0,3 %.\n• La inmunoglobulina da anticuerpos inmediatos (inmunidad pasiva).\n• La vacuna genera anticuerpos propios en semanas (inmunidad activa).\n\nPor lo tanto:\nSe lava la herida, se notifica y se aplican la inmunoglobulina contra la hepatitis B (0,06 mL/kg IM) y la primera dosis de la vacuna en sitios distintos, idealmente en las primeras 24 horas (hasta 7 días), y se completa el esquema de vacunación. Se hace seguimiento serológico.\n\n¿Por qué la opción C es la respuesta correcta?\nLa combinación de inmunoglobulina y vacuna da protección inmediata y duradera en el trabajador no vacunado.\n\n¿Por qué fallan las otras opciones?\n- Opción A (solo la vacuna): tarda semanas en generar protección.\n- Opción B (antivirales por 28 días): no es la profilaxis estándar de la hepatitis B.\n- Opción D (solo lavar): el riesgo de transmisión de la hepatitis B es alto.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Vacuno y listo.\"\nPero el examen exige priorizar:\nEl estado de vacunación del expuesto.\nEl dato decisivo es:\nFuente HBsAg positiva y trabajador nunca vacunado.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Lavar la herida.\n2. Notificar.\n3. Revisar el estado de vacunación del trabajador.\n4. No vacunado: inmunoglobulina + vacuna.\n5. Vacunado con respuesta conocida: no requiere tratamiento.\n\nPerlas de examen\n✅ La hepatitis B es el virus que más se transmite por pinchazo.\n✅ No vacunado: inmunoglobulina + vacuna.\n✅ Idealmente en las primeras 24 horas.\n✅ Anti-HBs de 10 mUI/mL o más = protegido.\n✅ Hepatitis C: no hay profilaxis.\n\nReferencias\n• CDC: Guidance for Evaluating Health-Care Personnel for Hepatitis B Virus Protection and for Administering Postexposure Management (2013, actualización 2018).\n• OMS: Hepatitis B vaccines position paper.\n• Ministerio de Salud de Colombia: Lineamientos de accidentes de trabajo con riesgo biológico.",
    correctOptionId: "C",
    explanation: "El riesgo de transmisión de VHB por pinchazo de aguja de fuente positiva es alto (hasta 30%). A un paciente no vacunado con exposición a fuente confirmada se le debe otorgar inmunidad pasiva-activa. 1) Inmunoglobulina (HBIG): anticuerpos que atrapan el virus circulante de inmediato. 2) Vacuna simultánea (esquema 0, 1, 6 meses): para crear defensas a largo plazo.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., ser médico y no estar vacunado (con Anti-HBs > 10) para Hepatitis B es caminar por un campo minado descalzo. El VHB sobrevive semanas en sangre seca y es 100 veces más infeccioso que el VIH. La prevención aquí no es con pastillas. Tienes que inyectar los anticuerpos prefabricados (HBIG) como 'sicarios' para barrer el virus hoy, y vacunar la otra nalga para que tu cuerpo aprenda para la próxima.",
    keyPoints: [
      "Pinchazo aguja fuente VHB+ en Médico NO vacunado = Inmunoglobulina HBIG + Vacunación completa.",
      "El VHB es el virus de transmisión sanguínea ocupacional de mayor riesgo (~30% vs 0.3% del VIH)."
    ]
  },
  {
    id: "umng-conv-ed2-60",
    university: "UMNG",
    examArea: "ENDOCRINOLOGÍA",
    topic: "GINECOLOGÍA Y OBSTETRICIA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "ed2"],
    statement: "Una mujer de 29 años acude a consulta externa refiriendo astenia profunda, intolerancia al frío, pérdida de vello púbico y axilar, y amenorrea secundaria ininterrumpida desde hace 8 meses. Al indagar sobre su historia clínica, destaca que hace exactamente 8 meses dio a luz a su primer hijo mediante parto vaginal domiciliario. Durante dicho evento presentó un sangrado vaginal profuso que la llevó a la pérdida de conciencia, requiriendo traslado al hospital donde permaneció intubada y fue transfundida con 6 unidades de hemoderivados por choque hipovolémico grado IV severo. La paciente también refiere que, tras el alta hospitalaria de ese evento, nunca logró producir leche materna (agalactia). ¿Cuál es el diagnóstico sindrómico subyacente que unifica todo este cuadro clínico posparto?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Síndrome de Ovarios Poliquísticos con resistencia a la insulina oculta.",
        distractorProfile: "wrong_endocrine_disease",
        incorrectFeedback: "El SOP da hirsutismo (exceso de vello) no pérdida del mismo. Tampoco guarda relación etiológica con un choque hemorrágico."
      },
      {
        id: "B",
        label: "B",
        text: "Síndrome de Asherman secundario a sinequias intrauterinas por isquemia.",
        distractorProfile: "uterine_synechiae",
        incorrectFeedback: "Asherman causa amenorrea por cicatrices uterinas, pero la lactancia y el vello están intactos (el eje hormonal funciona bien)."
      },
      {
        id: "C",
        label: "C",
        text: "Síndrome de Sheehan (Necrosis isquémica hipofisiaria posparto)."
      },
      {
        id: "D",
        label: "D",
        text: "Tiroiditis de Hashimoto de inicio posparto agresiva.",
        distractorProfile: "autoimmune_thyroid",
        incorrectFeedback: "Causa frío y astenia, pero la tiroides no influye directamente en la pérdida de la lactancia, de la regla y del vello."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de endocrinología porque evalúa el síndrome de Sheehan.\n\nLa clave no es pensar en Asherman.\nLa clave es:\nHemorragia posparto grave + no produce leche + amenorrea + pérdida de vello + cansancio y frío = síndrome de Sheehan (necrosis de la hipófisis).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 29 años.\n- Hemorragia posparto con choque.\n- No produjo leche.\n- Amenorrea.\n- Pérdida de vello.\n- Cansancio e intolerancia al frío.\n\nEsto corresponde a:\nSíndrome de Sheehan.\n\nRecordemos la enfermedad:\n• La hipófisis crece en el embarazo y es sensible a la isquemia.\n• Primer signo: no hay leche.\n• Falta de varias hormonas.\n• Reemplazo: primero cortisol, luego tiroides.\n• Asherman: amenorrea sin otros síntomas.\n\nPor lo tanto:\nSe miden hormonas y se reemplazan, empezando por el cortisol.\n\n¿Por qué la opción C es la respuesta correcta?\nExplica todo el cuadro.\n\n¿Por qué fallan las otras opciones?\n- Opción A (ovarios poliquísticos): no corresponde.\n- Opción B (Asherman): no explica la falta de leche ni el frío.\n- Opción D (Hashimoto): no explica la falta de leche.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Amenorrea posparto = Asherman.\"\nPero el examen exige priorizar:\nLa falta de leche.\nEl dato decisivo es:\nHemorragia con choque y agalactia.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Hormonas.\n3. Cortisol primero.\n4. Tiroides después.\n5. Estrógenos.\n\nPerlas de examen\n✅ Agalactia.\n✅ Hemorragia posparto.\n✅ Cortisol primero.\n✅ Varias hormonas.\n✅ Asherman: solo amenorrea.\n\nReferencias\n• Karaca Z, et al. Sheehan syndrome. Nat Rev Dis Primers (2016).\n• Williams. Tratado de endocrinología.\n• Berek y Novak. Ginecología.",
    correctOptionId: "C",
    explanation: "El Síndrome de Sheehan es el infarto de la glándula pituitaria (hipófisis) por choque hipovolémico durante el parto. La hipófisis, que crece fisiológicamente en el embarazo, es muy sensible a la isquemia. La necrosis pituitaria causa panhipopituitarismo: pérdida de Prolactina (agalactia temprana patognomónica), de FSH/LH (amenorrea), de TSH (hipotiroidismo) y de ACTH (insuficiencia suprarrenal con pérdida de vello).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., cuando la mamá se choca desangrándose, su glándula pituitaria hipertrofiada paga el precio de no recibir oxígeno y se infarta. La alarma suena rápido: 'Doctor, no me sale ni gota de leche'. Es el anuncio de que esa mujer no menstruará más, y vivirá fría (sin TSH) y sin vello (sin ACTH) a menos que le recetes píldoras de reemplazo hormonal de por vida. Ojo con Asherman: ahí sí hay leche, porque el daño está en la matriz, no en el cerebro.",
    keyPoints: [
      "Hemorragia posparto (Choque) + Agalactia + Amenorrea + Caída de vello = Síndrome de Sheehan.",
      "Fisiopatología: Panhipopituitarismo por necrosis isquémica hipofisiaria.",
      "Diagnóstico diferencial con Asherman: En Asherman SÍ hay producción de leche materna."
    ]
  }
];
