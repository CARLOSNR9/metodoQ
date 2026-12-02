import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UMNG — Edición #3 (Simulacro 3) · Preguntas #31–#40.
 */
export const UMNG_CONV_ED3_31_40_QUESTIONS: TrainingQuestion[] = [
  {
    "id": "umng-conv-ed3-31",
    "university": "UMNG",
    "examArea": "PEDIATRÍA",
    "topic": "INFECTOLOGÍA NEONATAL",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un recién nacido de 3 semanas de vida es traído a consulta por su madre biológica, una paciente habitante de calle sin controles prenatales documentados. La madre refiere que el niño \"llora de dolor cuando le cambio el pañal y no mueve el bracito derecho\". Al examen físico, usted encuentra a un neonato con una secreción nasal serosanguinolenta abundante (\"coriza o rinitis terca\"), descamación severa y lesiones maculopapulares en las palmas de las manos y las plantas de los pies. Al evaluar las extremidades, el niño evita mover el brazo derecho (Pseudoparálisis de Parrot) debido al dolor exquisito a la palpación ósea. La radiografía de huesos largos evidencia periostitis y osteocondritis. ¿Cuál es el diagnóstico clínico evidente y el tratamiento intravenoso MANDATORIO para este recién nacido?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Citomegalovirus congénito / Ganciclovir intravenoso.",
        "incorrectFeedback": "El CMV congénito da microcefalia, calcificaciones periventriculares, hepatoesplenomegalia y petequias (Blueberry muffin baby). No produce lesiones descamativas palmoplantares ni periostitis ósea aguda."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Sífilis congénita temprana / Penicilina G Acuosa intravenosa por 10 a 14 días."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Rubéola congénita / Aislamiento de contacto y soporte nutricional exclusivo.",
        "incorrectFeedback": "La Rubéola causa la tríada de Gregg: Cataratas, Sordera neurosensorial y Cardiopatía (Persistencia del Conducto Arterioso), sin osteocondritis dolorosa focal aguda."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Infección por el Virus del Zika / Fisioterapia para artrogriposis y manejo de soporte.",
        "incorrectFeedback": "El Zika causa Microcefalia severa y artrogriposis (articulaciones rígidas por defecto neurológico, no por dolor óseo inflamatorio)."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neonatología porque evalúa la sífilis congénita temprana y su tratamiento.\n\nLa clave no es pensar en otra infección TORCH.\nLa clave es:\nNeonato con rinitis serosanguinolenta + lesiones descamativas en palmas y plantas + seudoparálisis de Parrot + periostitis = sífilis congénita: penicilina G cristalina IV por 10 días.\n\n¿Qué está ocurriendo realmente?\nEl neonato presenta:\n- 3 semanas de vida.\n- Madre sin controles prenatales.\n- Llanto al cambiarle el pañal y no mueve el brazo derecho.\n- Rinitis serosanguinolenta abundante.\n- Lesiones descamativas en palmas y plantas.\n- Periostitis y osteocondritis en la radiografía.\n\nEsto corresponde a:\nSífilis congénita temprana.\n\nRecordemos las infecciones TORCH:\n• Sífilis: rinitis, lesiones en palmas y plantas, hepatoesplenomegalia, lesiones óseas.\n• Citomegalovirus: microcefalia, calcificaciones periventriculares, sordera, petequias.\n• Rubéola: cataratas, sordera y cardiopatía (ductus).\n• Toxoplasmosis: hidrocefalia, calcificaciones difusas y coriorretinitis.\n• Zika: microcefalia grave y artrogriposis.\n\nPor lo tanto:\nSe administra penicilina G cristalina 50.000 U/kg IV cada 12 horas la primera semana y cada 8 horas después, por 10 días. Se hace punción lumbar, hemograma y evaluación de ojos y audición. Se trata a la madre y a su pareja y se notifica.\n\n¿Por qué la opción B es la respuesta correcta?\nEl cuadro es típico de la sífilis congénita temprana, y la penicilina cristalina IV trata todos los tejidos, incluido el sistema nervioso.\n\n¿Por qué fallan las otras opciones?\n- Opción A (citomegalovirus): no produce lesiones en palmas y plantas ni periostitis.\n- Opción C (rubéola): produce cataratas, sordera y cardiopatía.\n- Opción D (Zika): produce microcefalia y articulaciones rígidas sin dolor óseo inflamatorio.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"No mueve el brazo = lesión del plexo braquial.\"\nPero el examen exige priorizar:\nEl dolor óseo con lesiones de piel y rinitis.\nEl dato decisivo es:\nSeudoparálisis con rinitis y lesiones en palmas y plantas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Tamizaje de sífilis en toda gestante.\n2. Reconocer los signos de sífilis congénita.\n3. Penicilina cristalina IV por 10 días.\n4. Punción lumbar y estudios complementarios.\n5. Tratar a la madre y su pareja; notificar.\n\nPerlas de examen\n✅ Rinitis serosanguinolenta.\n✅ Lesiones en palmas y plantas.\n✅ Seudoparálisis de Parrot.\n✅ Tratamiento: penicilina cristalina IV.\n✅ Notificación obligatoria.\n\nReferencias\n• CDC: Sexually Transmitted Infections Treatment Guidelines, Congenital Syphilis (2021).\n• Ministerio de Salud de Colombia: Guía de práctica clínica de sífilis gestacional y congénita.\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Sífilis Congénita (Fase Temprana: < 2 años).\n\nDato decisivo: Rinitis serosanguinolenta + Erupción maculopapular en palmas y plantas + Osteocondritis dolorosa (Pseudoparálisis de Parrot) en hijo de madre sin control prenatal.\n\nPrincipio clínico evaluado: El reconocimiento del fenotipo agudo del Treponema pallidum en el neonato y el esquema absoluto de erradicación neurosífilica infantil.\n\nLa Sífilis Congénita Temprana es una tragedia de salud pública. Las espiroquetas invaden al feto causando una inflamación masiva. Los signos patognomónicos en las primeras semanas de vida son: la \"coriza sifilítica\" (un moqueo incesante con estrías de sangre, altamente contagioso), la descamación e infiltración de las palmas y las plantas (pénfigo sifilítico) y la dolorosa inflamación del periostio de los huesos largos. El bebé siente tanto dolor en el hueso que se niega a mover la extremidad (Pseudoparálisis de Parrot). La droga salvavidas, innegociable e insustituible es la Penicilina G Acuosa o Procaínica intravenosa durante 10 a 14 días (asegurando el cruce de la barrera hematoencefálica para evitar la neurosífilis tardía).\n\n**Trampa del examen:** Asumir maltrato infantil: Bebé de 3 semanas que llora al mover el brazo y madre habitante de calle. El estudiante impulsivo marca \"Fractura por Maltrato / Síndrome de Niño Sacudido\". La trampa se desactiva mirando la descamación de las manos y la nariz mocosa: eso es infección sistémica treponémica.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., este bebé se está pudriendo por dentro por culpa de una bacteria en espiral. Los huesos se le están descalcificando en los extremos, causándole una agonía brutal cada vez que la mamá le levanta el brazo para vestirle. Y esa rinitis que tiene no es una gripa; el moco está atestado de miles de millones de Treponemas. Si no le cuelgas la Penicilina Acuosa hoy mismo, en un par de años ese niño tendrá la frente hundida, la nariz en silla de montar, los dientes deformes (Dientes de Hutchinson) y se quedará sordo por la sífilis tardía.",
    "keyPoints": [
      "Tríada de Sífilis Congénita Temprana:",
      "Rinitis serosanguinolenta.",
      "Lesiones maculopapulares en Palmas y Plantas.",
      "Pseudoparálisis de Parrot (No mueve el miembro por dolor óseo de osteocondritis).",
      "Tratamiento: Penicilina G IV por 10-14 días."
    ]
  },
  {
    "id": "umng-conv-ed3-32",
    "university": "UMNG",
    "examArea": "GINECOLOGÍA Y OBSTETRICIA",
    "topic": "URGENCIAS QUIRÚRGICAS",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Una mujer de 25 años acude a urgencias quejándose de dolor pélvico en fosa ilíaca derecha de inicio agudo, súbito y lancinante, que la despertó durante la madrugada. Se asocia a náuseas y dos episodios de vómito. La paciente niega fiebre, y su prueba de embarazo en sangre (Beta-hCG) es NEGATIVA. Al examen físico, hay dolor a la palpación profunda en el anexo derecho sin clara irritación peritoneal generalizada. Se le realiza una ecografía pélvica transvaginal Doppler, la cual revela un quiste ovárico derecho de 6 cm de diámetro. El reporte radiológico indica: \"Presencia de flujo venoso ausente en el pedículo ovárico derecho, sin embargo, el flujo arterial periférico del ovario se encuentra PRESERVADO\". Ante este reporte ecográfico, ¿cuál es la conducta MÁS ADECUADA a seguir?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Observación estricta y analgesia, ya que la presencia de flujo arterial descarta isquemia y torsión.",
        "incorrectFeedback": "EL ERROR MÁS DEMANDADO EN GINECOLOGÍA. En una torsión ovárica, el pedículo gira. Como las venas tienen paredes delgadas y baja presión, son las primeras en cerrarse. La arteria (que tiene pared gruesa muscular y alta presión) sigue metiendo sangre al ovario un buen tiempo. Por lo tanto, el ovario se congestiona masivamente, pero EL ECO DOPPLER ARTERIAL PUEDE SER NORMAL HASTA EN UN 60% DE LAS TORSIONES COMPROBADAS. Descartar una torsión solo porque \"el radiólogo vio flujo arterial\" le costará el "
      },
      {
        "id": "B",
        "label": "B",
        "text": "Laparoscopia diagnóstica de urgencia y destorsión del ovario, intentando preservarlo a pesar de su aspecto."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Laparotomía inmediata para ooforectomía derecha (extirpación del ovario), ya que el quiste de 6 cm es maligno.",
        "incorrectFeedback": "Hacer una ooforectomía radical de entrada en una mujer en edad fértil, sin intentar destorcerlo primero, es una mala praxis contemporánea. Tampoco es maligno necesariamente; los quistes dermoideos (teratomas) son los que más se tuercen."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Alta médica con anticonceptivos orales para frenar el crecimiento del quiste folicular.",
        "incorrectFeedback": "Dar de alta a un abdomen agudo ginecológico resulta en peritonitis pélvica por necrosis del anexo."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ginecología porque evalúa la torsión ovárica.\n\nLa clave no es confiar en el flujo arterial.\nLa clave es:\nDolor pélvico súbito con náuseas + quiste ovárico grande + flujo venoso ausente = torsión ovárica aunque haya flujo arterial: laparoscopia urgente con destorsión.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 25 años.\n- Dolor súbito en fosa ilíaca derecha.\n- Náuseas y vómito.\n- β-hCG negativa.\n- Quiste de 6 cm.\n- Sin flujo venoso, con flujo arterial.\n\nEsto corresponde a:\nTorsión ovárica.\n\nRecordemos la enfermedad:\n• Factor de riesgo: quiste o masa de más de 5 cm.\n• Primero se ocluyen las venas, luego las arterias.\n• Un Doppler con flujo arterial no descarta torsión.\n• El diagnóstico definitivo es quirúrgico.\n• Destorsión y conservar el ovario aunque se vea oscuro.\n\nPor lo tanto:\nSe hace laparoscopia urgente con destorsión.\n\n¿Por qué la opción B es la respuesta correcta?\nSalva el ovario.\n\n¿Por qué fallan las otras opciones?\n- Opción A (observar): el flujo arterial no descarta torsión.\n- Opción C (ooforectomía): no es la primera opción.\n- Opción D (alta): es peligroso.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay flujo = no hay torsión.\"\nPero el examen exige priorizar:\nLa clínica.\nEl dato decisivo es:\nDolor súbito con quiste y sin flujo venoso.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. β-hCG.\n2. Ecografía.\n3. Laparoscopia.\n4. Destorsión.\n5. Conservar el ovario.\n\nPerlas de examen\n✅ Flujo arterial no descarta.\n✅ Quiste de más de 5 cm.\n✅ Laparoscopia.\n✅ Conservar el ovario.\n✅ Dolor súbito.\n\nReferencias\n• ACOG Committee Opinion No. 783: Adnexal Torsion in Adolescents (2019).\n• Berek y Novak. Ginecología.\n• Sabiston. Tratado de cirugía.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Torsión Ovárica aguda.\n\nDato decisivo: Dolor súbito unilateral + Masa anexial > 5 cm + Prueba de embarazo negativa (Descarta ectópico) + Paradoja del Doppler: Flujo venoso ausente pero arterial presente.\n\nPrincipio clínico evaluado: La fisiopatología progresiva de la torsión (primero se ocluye la vena, luego la arteria) y la alta tasa de falsos negativos del Doppler arterial.\n\nEl dolor agudo súbito con una masa quística (> 5 cm, que actúa como un péndulo) es una Torsión Ovárica hasta que se demuestre lo contrario por visualización directa. La conducta inmediata es llevar a la paciente a Laparoscopia de Urgencia. El dogma actual dicta que, sin importar si el ovario se ve negro o morado al meter la cámara, se debe realizar la destorsión conservadora (desenrollarlo) y esperar. ¡El 80-90% de los ovarios isquémicos se recuperan asombrosamente y vuelven a ser rosados, preservando la fertilidad de la mujer joven! (A menos que esté francamente podrido/necrótico de días).\n\n**Trampa del examen:** Falso confort ecográfico: El radiólogo pone en mayúsculas \"FLUJO ARTERIAL PRESERVADO\". La trampa mental es hacerte creer que sin isquemia arterial no hay torsión. La torsión ocluye la vena primero. El dolor es por congestión, no por infarto (en su primera fase). ¡Si duele de súbito, se opera!\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., imagínate una manguera de bombero (la arteria) y una manguera de jardín barata (la vena) envueltas juntas. Si le das una vuelta al paquete, la manguera barata se aplasta y no deja salir el agua, pero la de bombero tiene tanta presión que sigue metiendo agua a la fuerza. El ovario de la chica se está inflando de sangre como un globo a punto de estallar. Aún está vivo, pero aullando de dolor por la presión de la cápsula. Entra con una camarita por el ombligo, dale una vueltecita con las pinzas para desenredarlo y salva su oportunidad de ser madre en el futuro.",
    "keyPoints": [
      "Masa anexial > 5 cm + Dolor súbito unilateral con vómitos = Torsión Ovárica.",
      "Paradoja Ecográfica: Un Doppler ARTERIAL NORMAL NO descarta la torsión. (Las venas colapsan primero).",
      "Tratamiento: Laparoscopia de urgencia + Destorsión conservadora. ¡Tratar de salvar el ovario siempre!"
    ]
  },
  {
    "id": "umng-conv-ed3-33",
    "university": "UMNG",
    "examArea": "MEDICINA INTERNA",
    "topic": "INFECTOLOGÍA Y TOXICOLOGÍA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un lactante masculino de 6 meses es traído a urgencias porque en los últimos 3 días ha presentado estreñimiento severo, succión débil, y la madre nota que el bebé \"está como un muñeco de trapo\" (hipotonía generalizada severa). Al examen físico, el niño presenta una mirada inexpresiva, debilidad en el llanto, ptosis palpebral bilateral (párpados caídos) y ausencia total de control cefálico. El bebé está afebril y no ha recibido antibióticos recientemente. Al interrogar a la abuela, ella menciona que, para \"calmarle los cólicos de gases\", le estuvo untando miel de abejas cruda en el chupón (chupo) durante la última semana. ¿Cuál es el mecanismo fisiopatológico del veneno responsable de esta parálisis fulminante infantil?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Inhibición de la liberación del neurotransmisor excitatorio (Acetilcolina) en la terminal nerviosa periférica presináptica."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Bloqueo competitivo de los receptores nicotínicos postsinápticos en la placa motora.",
        "incorrectFeedback": "Este es el mecanismo del Curare, las serpientes Elapídicas (Coral) y de los anticuerpos en la Miastenia Gravis (ataque al receptor POST-sináptico). La toxina botulínica ataca la zona PRE-sináptica (donde se libera la sustancia)."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Destrucción de la mielina de los nervios periféricos por una respuesta autoinmune cruzada (Síndrome de Guillain-Barré).",
        "incorrectFeedback": "El Guillain-Barré da parálisis flácida, pero es característicamente ASCENDENTE (de los pies hacia arriba) y no tiene el pródromo clásico del estreñimiento ni la miel."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Bloqueo de la liberación de neurotransmisores inhibitorios (GABA y Glicina) en el sistema nervioso central.",
        "incorrectFeedback": "Como vimos en lotes anteriores, este es el mecanismo del Tétanos (que causa parálisis espástica y opistótonos, no flacidez)."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría y toxicología porque evalúa el botulismo del lactante y el mecanismo de la toxina.\n\nLa clave no es pensar en Guillain-Barré.\nLa clave es:\nLactante con estreñimiento + succión débil + hipotonía + ptosis + llanto débil + consumo de miel = botulismo del lactante: la toxina impide la liberación de acetilcolina en la terminal presináptica.\n\n¿Qué está ocurriendo realmente?\nEl lactante presenta:\n- 6 meses de edad.\n- Estreñimiento, succión débil e hipotonía (\"muñeco de trapo\").\n- Mirada inexpresiva, llanto débil y ptosis bilateral.\n- Sin control de la cabeza.\n- Afebril.\n- Miel cruda en el chupo.\n\nEsto corresponde a:\nBotulismo del lactante.\n\nRecordemos la fisiopatología:\n• La miel puede contener esporas de Clostridium botulinum.\n• En el intestino inmaduro del lactante las esporas germinan y producen toxina.\n• La toxina corta las proteínas SNARE de la terminal nerviosa.\n• Sin estas proteínas no se libera la acetilcolina: parálisis flácida.\n• La parálisis es descendente: empieza en los pares craneales.\n• El primer síntoma suele ser el estreñimiento.\n\nPor lo tanto:\nSe hospitaliza, se vigila la respiración y la deglución, se da soporte (ventilación si se requiere, alimentación por sonda) y se administra inmunoglobulina botulínica humana. No se dan antibióticos de rutina (los aminoglucósidos empeoran la debilidad).\n\n¿Por qué la opción A es la respuesta correcta?\nLa toxina botulínica bloquea la liberación de acetilcolina en la terminal presináptica.\n\n¿Por qué fallan las otras opciones?\n- Opción B (bloqueo de receptores postsinápticos): es el mecanismo del curare, la coral y la miastenia.\n- Opción C (desmielinización autoinmune): es el Guillain-Barré, que es ascendente.\n- Opción D (bloqueo de GABA y glicina): es el tétanos, que produce espasticidad.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Debilidad flácida = Guillain-Barré.\"\nPero el examen exige priorizar:\nLa dirección de la parálisis y el antecedente de miel.\nEl dato decisivo es:\nEstreñimiento, ptosis e hipotonía tras miel en un lactante.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar ante lactante con estreñimiento e hipotonía.\n2. Preguntar por miel.\n3. Hospitalizar y vigilar la respiración.\n4. Inmunoglobulina botulínica.\n5. Notificar.\n\nPerlas de examen\n✅ No dar miel a menores de 1 año.\n✅ Primer síntoma: estreñimiento.\n✅ Parálisis descendente.\n✅ Mecanismo: bloqueo presináptico de acetilcolina.\n✅ Tratamiento: inmunoglobulina botulínica humana.\n\nReferencias\n• American Academy of Pediatrics: Red Book, Botulism and Infant Botulism.\n• CDC: Botulism clinical guidelines (2021).\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "A",
    "explanation": "Enfermedad sospechada: Botulismo Infantil.\n\nDato decisivo: Lactante < 1 año + Consumo de Miel cruda + Estreñimiento agudo progresando a Parálisis Flácida Descendente (Ptosis -> pérdida de control cefálico -> hipotonía global \"Floppy baby\").\n\nPrincipio clínico evaluado: La fisiopatología exacta de la Toxina Botulínica.\n\nLas esporas de Clostridium botulinum están naturalmente en el polvo y en la miel de abejas cruda. El intestino del bebé menor de 1 año no tiene la acidez ni la flora suficiente para destruirlas. Las esporas germinan en el intestino del bebé y producen la Toxina Botulínica in situ. Esta toxina viaja a los nervios y destruye las proteínas SNARE en la terminal presináptica. Esto impide permanentemente que el nervio libere Acetilcolina (el neurotransmisor que le dice al músculo que se contraiga). Como no hay acetilcolina, el músculo se relaja para siempre: el intestino se paraliza (Estreñimiento, el primer síntoma), luego los ojos (Ptosis), luego el cuello (hipotonía) y finalmente el diafragma (paro respiratorio). El niño requiere Inmunoglobulina Botulínica Intravenosa (BIG-IV) urgente.\n\n**Trampa del examen:** Miel en adultos vs Miel en bebés: A los adultos no les da botulismo por comer miel porque el ácido clorhídrico de nuestro estómago frito a las esporas. En el bebé, el estómago es inmaduro, permitiendo la colonización. Las preguntas de botulismo en adultos se asocian a comidas enlatadas caseras vencidas (donde la toxina ya viene pre-fabricada en la lata).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., este pobre bebé se comió un remedio casero mortal. La toxina del botulismo literalmente corta las tijeras químicas (SNARE) que necesita la neurona para lanzar sus bolsas de acetilcolina al músculo. Sin ese químico excitador, todos los músculos de su cuerpo se vuelven gelatina. Empieza en la barriga (estreñimiento), sigue en los ojos (párpados caídos) y termina en el tórax. Si no intubas a este niño a tiempo y no pides la Inmunoglobulina Humana Antibotulínica de inmediato, su diafragma se detendrá y morirá asfixiado pero totalmente consciente. Por eso está prohibida la miel en menores de un año.",
    "keyPoints": [
      "Lactante (<1 año) + Consumo de Miel + Estreñimiento seguido de Parálisis Flácida y Ptosis = Botulismo Infantil (\"Floppy baby\").",
      "Fisiopatología: Toxina Botulínica inhibe la liberación de Acetilcolina presináptica."
    ]
  },
  {
    "id": "umng-conv-ed3-34",
    "university": "UMNG",
    "examArea": "TRAUMA",
    "topic": "ORTOPEDIA Y MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un joven de 25 años ingresa a ortopedia tras un accidente de motocicleta donde sufrió una fractura cerrada y desplazada de la diáfisis del fémur derecho. Fue estabilizado con tracción esquelética en urgencias a la espera de cirugía. Aproximadamente 36 horas después de su ingreso, la enfermera lo llama de urgencia a piso: el paciente se encuentra súbitamente confuso, muy agitado, desorientado, y con disnea severa. Signos vitales: PA 110/70 mmHg, FC 125 lpm, SatO2 84% con cánula nasal. Al examinarlo, usted nota la presencia de múltiples lesiones puntiformes rojizas (petequias) diseminadas en el pliegue axilar, el cuello y la conjuntiva ocular. La radiografía de tórax muestra infiltrados algodonosos difusos bilaterales que no estaban presentes al ingreso. ¿Cuál es el diagnóstico clínico más probable y la terapia indicada?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Tromboembolismo Pulmonar Agudo por TVP / Anticoagulación con Heparina de Bajo Peso Molecular de urgencia.",
        "incorrectFeedback": "El TEP y la embolia grasa se parecen mucho en la hipoxia y taquicardia. Sin embargo, el TEP no produce petequias axilares diseminadas (signo de microembolización lipídica en los capilares dérmicos) ni tiene por qué causar un infiltrado difuso bilateral de \"tormenta de nieve\" en la radiografía (el TEP suele tener Rx normal). Además, dar heparina plena en FES no tiene evidencia clínica sólida."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Síndrome de Embolia Grasa / Soporte orgánico con Oxígeno a alta presión (Intubación o VMNI) e inmovilización ósea temprana."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Sepsis fulminante por Meningococo intrahospitalaria / Ceftriaxona y Vancomicina.",
        "incorrectFeedback": "El meningococo da petequias y confusión, pero en el contexto del fémur roto y la hipoxia severa, la probabilidad matemática apunta a la grasa."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Coagulación Intravascular Diseminada post-trauma / Transfusión de Crioprecipitados y Plaquetas.",
        "incorrectFeedback": "La CID da sangrado por todos lados, no unas petequias localizadas aisladas en cuello, y no es el patrón principal radiológico agudo."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ortopedia y trauma porque evalúa el síndrome de embolia grasa.\n\nLa clave no es pensar en tromboembolismo pulmonar.\nLa clave es:\nFractura de huesos largos + 24-72 horas después: hipoxemia, confusión y petequias en axilas, cuello y conjuntiva = síndrome de embolia grasa: soporte respiratorio y fijación temprana de la fractura.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 25 años con fractura de diáfisis de fémur en tracción.\n- 36 horas después: confusión, agitación y disnea grave.\n- Frecuencia de 125 y saturación de 84 %.\n- Petequias en axilas, cuello y conjuntiva.\n- Infiltrados difusos bilaterales nuevos.\n\nEsto corresponde a:\nSíndrome de embolia grasa.\n\nRecordemos la fisiopatología:\n• La grasa de la médula ósea entra a la circulación por la fractura.\n• Las gotas de grasa tapan los capilares del pulmón, el cerebro y la piel.\n• Se liberan ácidos grasos que inflaman los tejidos.\n• Tríada: insuficiencia respiratoria, alteración neurológica y petequias.\n• Aparece 24-72 horas después de la fractura.\n• Factores de riesgo: fracturas de fémur y pelvis, y fijación tardía.\n\nPor lo tanto:\nSe da oxígeno y soporte ventilatorio (ventilación no invasiva o intubación con estrategia protectora), líquidos con cuidado y fijación temprana de la fractura. No hay tratamiento específico; los corticoides no se recomiendan de rutina.\n\n¿Por qué la opción B es la respuesta correcta?\nLa tríada clásica tras una fractura de fémur corresponde a la embolia grasa, cuyo tratamiento es de soporte con fijación temprana.\n\n¿Por qué fallan las otras opciones?\n- Opción A (tromboembolismo pulmonar): no produce petequias ni infiltrados algodonosos difusos.\n- Opción C (meningococemia): no encaja con el contexto de fractura e hipoxemia grave.\n- Opción D (CID): produciría sangrado generalizado.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Disnea en un paciente inmovilizado = tromboembolismo.\"\nPero el examen exige priorizar:\nLas petequias y el tiempo desde la fractura.\nEl dato decisivo es:\nPetequias en axilas y conjuntiva 36 horas después de una fractura de fémur.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar 24-72 horas tras una fractura de hueso largo.\n2. Buscar la tríada.\n3. Oxígeno y soporte ventilatorio.\n4. Fijación temprana de la fractura.\n5. Vigilancia en UCI.\n\nPerlas de examen\n✅ Tríada: hipoxemia, confusión y petequias.\n✅ Petequias en axilas, cuello y conjuntiva.\n✅ Aparece a las 24-72 horas.\n✅ Tratamiento: soporte.\n✅ Prevención: fijación temprana.\n\nReferencias\n• Kosova E, et al. Fat embolism syndrome. Circulation (2015).\n• ATLS: Advanced Trauma Life Support, 10.ª edición.\n• Rockwood y Green. Fracturas en el adulto.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Síndrome de Embolia Grasa (FES).\n\nDato decisivo: La TRÍADA CLÁSICA: Hipoxemia aguda (Disnea/infiltrados Rx) + Deterioro Neurológico (Confusión) + Petequias en tórax/axilas, instaurada a las 24-72 horas de una fractura de hueso largo (fémur).\n\nPrincipio clínico evaluado: El reconocimiento del FES como una complicación química y mecánica de los huesos largos rotos sin inmovilizar adecuadamente (Fijación tardía).\n\nEl Síndrome de Embolia Grasa ocurre cuando las gotas de grasa de la médula amarilla del hueso roto (fémur, tibia o pelvis) se escapan a las venas rasgadas. Estas gotas viajan a los pulmones y el cerebro. Parte del daño es mecánico (tapan capilares), pero el daño letal es QUÍMICO: las gotas de grasa se hidrolizan a Ácidos Grasos Libres, que son ácidos puros que queman y destruyen el endotelio del pulmón, causando un Síndrome de Distrés Respiratorio Agudo (SDRA químico). Las microgotitas escapan a la piel de las axilas y cuello rompiendo capilares (Petequias patognomónicas). NO HAY UN ANTÍDOTO O FÁRMACO CURATIVO. El tratamiento se basa exclusivamente en mantener vivo al paciente dándole Soporte Ventilatorio (VMNI, u O2, o Intubación temprana) mientras el pulmón se cura solo. La prevención fundamental es fijar los huesos rotos con clavos intramedulares en las primeras 24 horas del trauma.\n\n**Trampa del examen:** Tratamientos mitológicos: Las opciones te pondrán usar \"Heparina para disolver la grasa\" o \"Megadosis de esteroides\". Las guías ATLS y de cuidado intensivo han tumbado estos mitos: ni la heparina disuelve la grasa ni los corticoides han demostrado salvar vidas en FES instaurado. La respuesta correcta siempre es \"Medidas de soporte y Oxígeno\".\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., los huesos largos están huecos y llenos de manteca (médula ósea amarilla). Cuando un hueso se parte en dos y las puntas se frotan entre sí porque la pierna está colgando en tracción, esa manteca se mete a las venas como aceite en el agua. El aceite viaja a los pulmones y el cerebro. Los pulmones se inflaman tanto intentando destruir la grasa que se llenan de líquido inflamatorio, ahogando al paciente (SDRA). Tú no puedes \"disolver\" ese aceite con medicinas. Tu único trabajo es intubarlo para empujar oxígeno a presión a la sangre y llevarlo rápido a quirófano para que el ortopedista le clave una barra de titanio en el centro del hueso, sellando la fuga de manteca para siempre.",
    "keyPoints": [
      "Tríada del Síndrome de Embolia Grasa (24-72h post-fractura de fémur/pelvis):",
      "Insuficiencia respiratoria (Hipoxemia).",
      "Alteración Neurológica (Confusión/Coma).",
      "Rash Petequial (Cuello, Axilas, Conjuntivas).",
      "Manejo: Soporte ventilatorio (Oxígeno/Ventilación Mecánica)."
    ]
  },
  {
    "id": "umng-conv-ed3-35",
    "university": "UMNG",
    "examArea": "CARDIOLOGÍA",
    "topic": "URGENCIAS METABÓLICAS",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un paciente de 60 años con Enfermedad Renal Crónica en diálisis faltó a sus tres últimas sesiones. Es traído a urgencias severamente asténico. Usted toma un Electrocardiograma (ECG) de 12 derivaciones de manera inmediata y observa: Desaparición total de la onda P, ensanchamiento aberrante y monstruoso del complejo QRS, y ondas T picudas y en tienda de campaña que se fusionan con el QRS formando un patrón sinusoidal (\"onda sinusoidal\"). El paciente está perdiendo el estado de conciencia y su presión es de 70/40 mmHg. Sabiendo que se encuentra al borde de la fibrilación ventricular por una Hiperkalemia extrema (>8.0 mEq/L), ¿cuál de los siguientes medicamentos está ESTRICTAMENTE CONTRAINDICADO administrar a través de la vía venosa periférica, por el riesgo de necrosis tisular grave si se extravasa?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Gluconato de Calcio intravenoso en bolo directo.",
        "incorrectFeedback": "El gluconato de calcio no está contraindicado por vía periférica: es justamente la sal de calcio de elección para una vena periférica, porque irrita mucho menos que el cloruro. Es el tratamiento que protege el corazón de este paciente, por eso no es la respuesta."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Cloruro de Calcio intravenoso administrado por una vía periférica pequeña."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Insulina regular intravenosa más Dextrosa al 50%.",
        "incorrectFeedback": "La terapia polarizante (Insulina + Dextrosa) es el pilar para meter el potasio a la célula a los 15 minutos, y es segura y necesaria tras el calcio."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Salbutamol nebulizado a dosis altas repetidas.",
        "incorrectFeedback": "El Salbutamol a dosis altas (10-20 mg nebulizados) estimula los receptores Beta-2, activando la bomba Na/K ATPasa y bajando el potasio eficazmente en 30 minutos."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de nefrología porque evalúa el calcio en la hiperpotasemia.\n\nLa clave no es el gluconato de calcio.\nLa clave es:\nCloruro de calcio = 3 veces más calcio, pero muy irritante: por vía periférica puede causar necrosis si se extravasa; se prefiere vía central.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 60 años en diálisis.\n- Faltó a 3 sesiones.\n- ECG con onda sinusoidal.\n- Presión de 70/40.\n- Potasio mayor de 8.\n\nEsto corresponde a:\nHiperpotasemia grave.\n\nRecordemos el manejo:\n• Calcio: estabiliza el corazón.\n• Gluconato: periférico, seguro.\n• Cloruro: más potente, vía central.\n• Insulina con dextrosa y salbutamol: meten potasio a las células.\n• Diálisis: elimina el potasio.\n\nPor lo tanto:\nSe da gluconato de calcio periférico, insulina con dextrosa y diálisis.\n\n¿Por qué la opción B es la respuesta correcta?\nEs la vía contraindicada.\n\n¿Por qué fallan las otras opciones?\n- Opción A (gluconato): seguro periférico.\n- Opción C (insulina): indicada.\n- Opción D (salbutamol): indicado.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Todo calcio es igual.\"\nPero el examen exige priorizar:\nLa sal.\nEl dato decisivo es:\nVía periférica pequeña.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Calcio.\n2. Insulina con dextrosa.\n3. Salbutamol.\n4. Diálisis.\n5. Vigilar ECG.\n\nPerlas de examen\n✅ Gluconato: periférico.\n✅ Cloruro: central.\n✅ Onda sinusoidal.\n✅ Diálisis.\n✅ Insulina con dextrosa.\n\nReferencias\n• UK Kidney Association: Treatment of Acute Hyperkalaemia in Adults (2020).\n• AHA: Advanced Cardiovascular Life Support (2020).\n• Brenner y Rector. El riñón.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Hiperkalemia severa inminente de Paro Cardíaco (Onda Sinusoidal).\n\nDato decisivo: Un ECG pre-mortem con un potasio altísimo. La necesidad del uso del Calcio como estabilizador de membrana.\n\nPrincipio clínico evaluado: La diferencia farmacológica y de seguridad tisular entre las dos sales de calcio (Gluconato vs Cloruro).\n\nEl Cloruro de Calcio tiene 3 veces más calcio elemental que el Gluconato. Es poderosísimo, SÍ. PERO, el Cloruro de Calcio es EXTREMADAMENTE CÁUSTICO y vesicante para las venas. Si lo inyectas por una vía periférica delgada (una vena del dorso de la mano o el brazo) y se extravasa (se sale a la piel), provocará una necrosis de licuefacción masiva del tejido, pudriendo el brazo del paciente hasta el hueso y requiriendo injertos o amputación. El Cloruro de Calcio SOLO se debe administrar por un CATÉTER VENOSO CENTRAL (vía gruesa al corazón) o en el contexto de un Paro Cardíaco sin pulso (donde la vena quemada ya no importa frente a la muerte). En un paciente con pulso y vía periférica, usar Cloruro de Calcio está proscrito; siempre se debe usar Gluconato de Calcio.\n\n**Trampa del examen:** Sal de calcio es sal de calcio: El estudiante inexperto sabe que \"para el potasio alto se da calcio\". El internista duro sabe que la sal importada (Gluconato vs Cloruro) dicta la vía de administración. Gluconato para venas de los brazos; Cloruro para venas del cuello/centro.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el corazón de este paciente está flotando en un mar de potasio y su electricidad se volvió una montaña rusa ondulante. Está a segundos de detenerse para siempre. Tienes que levantarle un escudo al corazón urgente. Si le inyectas Cloruro de Calcio por la venita azul de la muñeca y te equivocas un milímetro, el químico derretirá los tendones y músculos de su brazo en un infierno de dolor y necrosis química negra. Pídele a enfermería las ampollas grandes de plástico de Gluconato de Calcio, son amables con la vena y le devolverán la onda P al electrocardiograma casi por arte de magia mientras lo preparas para llevarlo a la máquina de diálisis a limpiarle la sangre.",
    "keyPoints": [
      "Antídoto Cardíaco de la Hiperkalemia: Calcio Intravenoso.",
      "Gluconato de Calcio: Seguro para vías Periféricas. (Elección en urgencias).",
      "Cloruro de Calcio (3x más potente): Causa necrosis tisular grave. SOLO usar por vía Central o en Código de Paro."
    ]
  },
  {
    "id": "umng-conv-ed3-36",
    "university": "UMNG",
    "examArea": "CARDIOLOGÍA",
    "topic": "URGENCIAS",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un hombre de 80 años ingresa a la sala de reanimación con pérdida súbita del conocimiento. A su ingreso no hay pulsos palpables (ni carotídeos ni femorales) y el paciente se encuentra en apnea (paro cardiorrespiratorio). Se inician inmediatamente las compresiones torácicas de alta calidad. Al conectar los parches del desfibrilador/monitor cardíaco, la pantalla muestra una Fibrilación Ventricular (FV) de ondas gruesas. Siguiendo el algoritmo universal del Soporte Vital Cardiovascular Avanzado (ACLS) de la American Heart Association (AHA), ¿cuál es el paso INMEDIATO de máxima prioridad a ejecutar en los siguientes 10 segundos?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Administrar 1 mg de Adrenalina por vía intravenosa o intraósea para aumentar la presión de perfusión coronaria.",
        "incorrectFeedback": "Trampa mortal. La Adrenalina se debe administrar PRONTO, sí, pero NUNCA ANTES de la primera descarga si el ritmo ya se comprobó desfibrilable. De hecho, el algoritmo actual dice que en FV/TV sin pulso, la adrenalina se administra después de la segunda descarga fallida. Ponerte a buscar una vena o inyectar medicamentos mientras el corazón fibrila solo retrasa el rayo salvavidas."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Suspender compresiones para intubar al paciente con tubo orotraqueal e iniciar capnografía.",
        "incorrectFeedback": "Las compresiones son sagradas. La intubación se puede posponer y ventilar con bolsa-mascarilla. Jamás se retrasan las compresiones o la descarga por un tubo."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Cargar el desfibrilador y administrar una Descarga Eléctrica Asincrónica (Desfibrilación)."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Administrar 300 mg de Amiodarona IV seguida de una descarga sincronizada.",
        "incorrectFeedback": "La Amiodarona es el antiarrítmico de elección en paro, PERO se administra solo si el paciente persiste en Fibrilación Ventricular DESPUÉS de la tercera descarga eléctrica. Además, los ritmos de paro se tratan con descargas Asincrónicas (no sincronizadas)."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de reanimación porque evalúa el manejo de la fibrilación ventricular en el paro.\n\nLa clave no es dar primero adrenalina o amiodarona.\nLa clave es:\nParo cardíaco con fibrilación ventricular = desfibrilación inmediata (descarga no sincronizada) y reanudar las compresiones de inmediato.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 80 años con pérdida súbita de la conciencia.\n- Sin pulso y en apnea.\n- Compresiones iniciadas.\n- Monitor: fibrilación ventricular gruesa.\n\nEsto corresponde a:\nParo cardíaco con ritmo desfibrilable.\n\nRecordemos el algoritmo:\n• Ritmos desfibrilables: fibrilación ventricular y taquicardia ventricular sin pulso.\n• Ritmos no desfibrilables: asistolia y actividad eléctrica sin pulso.\n• En los desfibrilables lo que más mejora la supervivencia es la descarga temprana.\n• Tras cada descarga, 2 minutos de compresiones antes de revisar el ritmo.\n• Adrenalina después de la segunda descarga; amiodarona después de la tercera.\n• Las compresiones no se interrumpen por más de 10 segundos.\n\nPor lo tanto:\nSe carga el desfibrilador mientras continúan las compresiones, se da la descarga (bifásico 120-200 J, monofásico 360 J) y se reanudan de inmediato las compresiones por 2 minutos. Se continúa con adrenalina y amiodarona según el algoritmo y se buscan las causas reversibles.\n\n¿Por qué la opción C es la respuesta correcta?\nEn la fibrilación ventricular, la desfibrilación temprana es la intervención que más aumenta la supervivencia.\n\n¿Por qué fallan las otras opciones?\n- Opción A (adrenalina primero): en el ritmo desfibrilable va después de la segunda descarga.\n- Opción B (detener las compresiones para intubar): interrumpe las compresiones y retrasa la descarga.\n- Opción D (amiodarona y descarga sincronizada): la amiodarona va tras la tercera descarga y en el paro la descarga no es sincronizada.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Paro = adrenalina.\"\nPero el examen exige priorizar:\nEl tipo de ritmo.\nEl dato decisivo es:\nFibrilación ventricular en el monitor.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Compresiones de alta calidad.\n2. Identificar el ritmo.\n3. Desfibrilable: descarga inmediata.\n4. 2 minutos de compresiones.\n5. Adrenalina tras la segunda descarga y amiodarona tras la tercera.\n\nPerlas de examen\n✅ Desfibrilables: fibrilación ventricular y taquicardia ventricular sin pulso.\n✅ Descarga lo antes posible.\n✅ 2 minutos de compresiones tras cada descarga.\n✅ Amiodarona: 300 mg y luego 150 mg.\n✅ Adrenalina: 1 mg cada 3-5 minutos.\n\nReferencias\n• AHA: Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care (2020, actualización 2025).\n• European Resuscitation Council Guidelines (2021).\n• Tintinalli. Medicina de urgencias.",
    "correctOptionId": "C",
    "explanation": "Enfermedad sospechada: Paro Cardiorrespiratorio por ritmo desfibrilable (Fibrilación Ventricular).\n\nDato decisivo: Paciente sin pulso + Monitor mostrando Fibrilación Ventricular (FV).\n\nPrincipio clínico evaluado: El eslabón más crítico de la cadena de supervivencia en los ritmos de paro desfibrilables: el tiempo transcurrido hasta la primera descarga.\n\nLa Fibrilación Ventricular (y la Taquicardia Ventricular Sin Pulso) son los únicos dos \"Ritmos Desfibrilables\". El corazón está temblando eléctricamente, sin bombear sangre. El único tratamiento definitivo en el universo que \"reinicia\" (resetea) el sistema eléctrico del corazón es el choque de energía (Desfibrilación). Según la AHA, tan pronto como los parches se peguen y el monitor lea FV, se apartan las manos del paciente y se da la descarga Asincrónica a 120-200 Joules (bifásico). Cada minuto de retraso en la descarga disminuye la supervivencia en un 10%. Inmediatamente después del choque, se reanudan las compresiones torácicas sin mirar el monitor.\n\n**Trampa del examen:** Adrenalina de película: En las películas, el paciente se muere y el doctor grita \"¡Un miligramo de adrenalina directo al corazón!\". La AHA te suspende la licencia. Si es FV, la prioridad uno, dos y tres es el RAYO ELÉCTRICO. Las medicinas van después.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en una Fibrilación Ventricular el corazón es una bolsa de gusanos retorciéndose; gasta oxígeno a una velocidad aterradora pero no bombea ni una gota de sangre al cerebro. Tu masaje cardíaco le da migajas de vida al cerebro, pero el corrientazo de la máquina es lo único que puede borrar todos esos impulsos locos y darle la oportunidad al marcapasos natural de encenderse de nuevo con orden. No mires los catéteres, no mires las jeringas de epinefrina. ¡Si la máquina dice FV, aprietas el botón de choque a 200 Joules y lo sacudes de inmediato!",
    "keyPoints": [
      "Paro Cardíaco con FV o TV sin pulso:",
      "Paso 1: DESFIBRILAR INMEDIATAMENTE (Choque).",
      "Paso 2: Compresiones por 2 min + Acceso IV.",
      "Paso 3: Segundo choque + Adrenalina.",
      "Paso 4: Tercer choque + Amiodarona (300 mg)."
    ]
  },
  {
    "id": "umng-conv-ed3-37",
    "university": "UMNG",
    "examArea": "LEGISLACIÓN Y BIOÉTICA EN COLOMBIA",
    "topic": "LEGISLACIÓN Y BIOÉTICA EN COLOMBIA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Una adolescente de 16 años acude a su consulta de medicina general en un centro de salud rural acompañada de su novio de 18 años. La paciente se encuentra cursando un embarazo no deseado de 18 semanas de gestación (confirmado por ecografía). Ella le manifiesta de manera firme y consciente que desea acceder a la Interrupción Voluntaria del Embarazo (IVE), ya que no se siente preparada psicológica, económica ni físicamente para ser madre, y este embarazo truncaría su proyecto de vida. Aclara que no fue producto de violencia sexual y que no hay malformaciones fetales conocidas. Teniendo en cuenta la Jurisprudencia de la Corte Constitucional de Colombia y la Sentencia C-055 de 2022, ¿cuál es su deber y conducta clínico-legal frente a esta solicitud?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Negar la solicitud y derivarla a control prenatal, ya que al tener 18 semanas de gestación, el aborto es un delito tipificado en Colombia salvo en casos de violación o peligro de muerte materna (las tres causales de 2006).",
        "incorrectFeedback": "Las \"3 causales\" (Sentencia C-355 de 2006) quedaron como regla SÓLO para embarazos de más de 24 semanas. La Sentencia C-055 de 2022 despenalizó el aborto en Colombia por libre elección, sin importar el motivo, hasta la SEMANA 24 de gestación (inclusive 24 semanas y 0 días). Como tiene 18 semanas, está completamente protegida por la ley para abortar simplemente porque así lo desea (modelo de plazos)."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Solicitar de manera obligatoria la presencia y firma del consentimiento informado de ambos padres biológicos de la menor (por tener 16 años) antes de iniciar cualquier protocolo de interrupción.",
        "incorrectFeedback": "La Resolución 3280 y los lineamientos del Minsalud son muy estrictos: Los menores de edad entre 14 y 18 años tienen PLENA CAPACIDAD LEGAL (autonomía) para tomar decisiones sobre sus derechos sexuales y reproductivos. No requieren el consentimiento ni la firma ni la presencia de sus padres o acudientes para solicitar y realizarse una IVE. Exigir la firma de los papás es imponer barreras de acceso ilegales."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Aceptar y remitir la solicitud de Interrupción Voluntaria del Embarazo inmediatamente, respetando la autonomía de la menor, sin requerir permiso de sus padres ni invocar causales adicionales."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Convocar al Comité de Ética del Hospital, el cual tiene un plazo de 15 días hábiles para decidir si se autoriza el procedimiento de interrupción tardía.",
        "incorrectFeedback": "Pasar el caso a comités éticos o juntas médicas \"revisoras\" fue prohibido expresamente por la Corte Constitucional como una táctica ilegal de dilatación (barrera de acceso). No se requiere permiso de nadie, se opera o medica bajo protocolo."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de legislación en salud porque evalúa la interrupción voluntaria del embarazo en Colombia.\n\nLa clave no es aplicar las tres causales de 2006.\nLa clave es:\nDesde la Sentencia C-055 de 2022, la interrupción voluntaria del embarazo es libre hasta la semana 24; una adolescente de 14 años o más puede decidir sin autorización de los padres.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 16 años con embarazo no deseado de 18 semanas.\n- Solicita de forma libre y consciente la interrupción.\n- No hay violencia sexual ni malformaciones.\n\nEsto corresponde a:\nSolicitud de interrupción voluntaria del embarazo dentro del plazo de libre decisión.\n\nRecordemos el marco legal:\n• Sentencia C-355 de 2006: tres causales (riesgo para la vida o la salud de la mujer, malformación incompatible con la vida, violencia sexual).\n• Sentencia C-055 de 2022: libre decisión hasta la semana 24; después, solo por las tres causales.\n• Resolución 051 de 2023: reglamenta la atención.\n• Las adolescentes de 14 a 18 años pueden dar su consentimiento sin necesidad de los padres.\n• Están prohibidas las barreras: juntas médicas, comités que demoran, exigir requisitos adicionales.\n• La objeción de conciencia es individual y obliga a remitir de inmediato.\n\nPor lo tanto:\nSe informa a la paciente, se respeta su decisión, se obtiene su consentimiento informado y se garantiza la atención o la remisión inmediata, sin barreras. Se ofrece asesoría y anticoncepción después del procedimiento.\n\n¿Por qué la opción C es la respuesta correcta?\nA las 18 semanas la interrupción es de libre decisión y la adolescente tiene capacidad para consentir.\n\n¿Por qué fallan las otras opciones?\n- Opción A (negar por estar fuera de causales): las causales solo aplican después de la semana 24.\n- Opción B (exigir la firma de los padres): no se requiere desde los 14 años.\n- Opción D (comité de ética con plazo de 15 días): es una barrera de acceso prohibida.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"El aborto en Colombia solo se permite por tres causales.\"\nPero el examen exige priorizar:\nLa norma vigente.\nEl dato decisivo es:\nEmbarazo de 18 semanas en una adolescente de 16 años que lo solicita.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Verificar la edad gestacional.\n2. Hasta la semana 24: libre decisión.\n3. Después de 24: tres causales.\n4. Consentimiento de la paciente desde los 14 años.\n5. Garantizar la atención sin barreras.\n\nPerlas de examen\n✅ Sentencia C-055 de 2022: libre hasta la semana 24.\n✅ Sentencia C-355 de 2006: tres causales.\n✅ Consentimiento propio desde los 14 años.\n✅ Objeción de conciencia: individual, con remisión.\n✅ No se permiten juntas o comités que demoren.\n\nReferencias\n• Corte Constitucional de Colombia: Sentencia C-055 de 2022.\n• Corte Constitucional de Colombia: Sentencia C-355 de 2006.\n• Ministerio de Salud de Colombia: Resolución 051 de 2023.",
    "correctOptionId": "C",
    "explanation": "Contexto legal: Interrupción Voluntaria del Embarazo (IVE) en Colombia.\n\nDato decisivo: Paciente de 16 años + 18 semanas de gestación + Petición por libre elección.\n\nPrincipio clínico evaluado: El fallo histórico de la Sentencia C-055 de 2022 de la Corte Constitucional que despenalizó el aborto hasta la semana 24, y la presunción de capacidad y autonomía de las menores de edad en salud sexual.\n\nAl tener 18 semanas (dentro del límite libre de las 24 semanas) y tener 16 años (capaz de consentir según la jurisprudencia de menores adultos), tu único trabajo legal como médico es activar la ruta integral de la IVE sin barreras, demoras, ni exigencias de ecografías extra o juicios morales. Todo retraso injustificado es sujeto de sanciones por la Superintendencia de Salud.\n\n**Trampa del examen:** Leyes Viejas vs Leyes Nuevas: Todos los médicos mayores de 35 años estudiaron y trabajaron con las 3 causales de 2006. El examen UMNG de este año evaluará la C-055/2022. Debes tener tatuado: Límite libre hasta la SEMANA 24. Después de la 24, rigen las 3 causales (Salud, Violación, Malformación).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., las sentencias constitucionales en Colombia no son sugerencias, son la ley, y si te interpones entre un derecho fundamental y la paciente, terminarás pagando multas millonarias y sin tarjeta profesional. Olvídate de tus creencias morales en la consulta. La paciente tiene menos de 24 semanas y tiene más de 14 años. Tú tomas una hoja de papel, escribes el código CIE-10 (Asesoría para Interrupción del Embarazo Z303), le das la ruta, la orientas sobre los métodos (medicamentos como Mifepristona/Misoprostol o quirúrgico), y se acabó la consulta. Pedirle que llame a la mamá para firmar un papel es someterla a maltrato familiar. Su cuerpo, su decisión, y la ley la blinda de lado a lado.",
    "keyPoints": [
      "IVE en Colombia (Actualizado):",
      "Hasta la Semana 24 (inclusive): LIBRE DECISIÓN. Sin causales, sin excusas.",
      "Consentimiento: Menores >14 años deciden por sí mismas. NO se requiere firma de los padres.",
      "Prohibido: Exigir autorizaciones de terceros, comités, juntas o imponer periodos de \"reflexión\" obligatorios. (El médico sí puede invocar Objeción de Conciencia individual previa, pero está OBLIGADO a remitir a la paciente inmediatamente a un colega no objetor)."
    ]
  },
  {
    "id": "umng-conv-ed3-38",
    "university": "UMNG",
    "examArea": "PEDIATRÍA",
    "topic": "CIRUGÍA PEDIÁTRICA - GASTROENTEROLOGÍA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un recién nacido varón, en su primer día de vida, es evaluado en la Unidad Neonatal porque, además de presentar características fenotípicas sugestivas de Síndrome de Down (Trisomía 21), acaba de presentar dos episodios de vómito profuso de contenido bilioso verde claro. El neonato se encuentra hidratado y estable, pero su abdomen se observa extrañamente \"excavado\" o plano en el examen físico. Usted solicita una radiografía simple de abdomen de pie y AP. El radiólogo reporta una imagen clásica y patognomónica: \"Presencia de dos grandes burbujas de gas en el hemiabdomen superior, separadas por el píloro, y una AUSENCIA TOTAL de gas en el resto del intestino distal inferior\". Teniendo en cuenta la fuerte asociación sindrómica y el hallazgo radiológico, ¿cuál es el diagnóstico definitivo?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Vólvulo de intestino medio por malrotación.",
        "incorrectFeedback": "El vólvulo de intestino medio (malrotación) también da vómito bilioso de inicio súbito en el neonato, PERO radiológicamente habría una mínima cantidad de gas distal (porque se torció tarde, no de nacimiento) y la imagen no es en doble burbuja simétrica absoluta (da el \"pico de pájaro\" o \"sacacorchos\" con contraste)."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Enfermedad de Hirschsprung de segmento ultra-largo.",
        "incorrectFeedback": "El Hirschsprung (Aganglionosis) es una obstrucción BAJA (en el colon y recto). El abdomen del niño se distendería como un globo gigante, no estaría excavado, y la radiografía mostraría cientos de burbujas en todos los intestinos, no ausencia de gas distal. (Asociación genética del Hirschsprung: a veces Trisomía 21, pero la clínica no cuadra)."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Atresia Esofágica sin fístula.",
        "incorrectFeedback": "En la atresia esofágica, el bebé no vomita bilis, babea saliva profusamente, y la doble burbuja no existiría (veríamos una sola burbuja gástrica si hay fístula, o cero si no la hay)."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Atresia Duodenal."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía pediátrica porque evalúa la atresia duodenal.\n\nLa clave no es el vólvulo.\nLa clave es:\nNeonato con síndrome de Down + vómito bilioso desde el primer día + doble burbuja sin gas distal = atresia duodenal.\n\n¿Qué está ocurriendo realmente?\nEl neonato presenta:\n- Primer día de vida.\n- Síndrome de Down.\n- Vómito bilioso.\n- Abdomen plano.\n- Doble burbuja sin gas distal.\n\nEsto corresponde a:\nAtresia duodenal.\n\nRecordemos la enfermedad:\n• Asociada a síndrome de Down.\n• Polihidramnios en el embarazo.\n• Vómito bilioso si la atresia está debajo de la ampolla.\n• Doble burbuja.\n• Tratamiento: duodenoduodenostomía.\n• Gas distal presente: pensar en vólvulo.\n\nPor lo tanto:\nSe coloca sonda, líquidos y cirugía.\n\n¿Por qué la opción D es la respuesta correcta?\nExplica todo el cuadro.\n\n¿Por qué fallan las otras opciones?\n- Opción A (vólvulo): suele tener gas distal y no se asocia a Down.\n- Opción B (Hirschsprung): distensión.\n- Opción C (atresia esofágica): no hay aire en el estómago.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Vómito bilioso = vólvulo.\"\nPero el examen exige priorizar:\nLa radiografía.\nEl dato decisivo es:\nDoble burbuja sin gas distal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sonda.\n2. Líquidos.\n3. Radiografía.\n4. Cirugía.\n5. Ecocardiograma.\n\nPerlas de examen\n✅ Doble burbuja.\n✅ Down.\n✅ Polihidramnios.\n✅ Abdomen plano.\n✅ Duodenoduodenostomía.\n\nReferencias\n• Holcomb y Ashcraft. Cirugía pediátrica.\n• Nelson. Tratado de pediatría.\n• Cloherty. Manual de neonatología.",
    "correctOptionId": "D",
    "explanation": "Enfermedad sospechada: Atresia Duodenal congénita.\n\nDato decisivo: Vómito Bilioso + Fenotipo Síndrome de Down + Signo Radiológico de la \"Doble Burbuja\" con abdomen sin gas distal.\n\nPrincipio clínico evaluado: Reconocimiento de las asociaciones genético-quirúrgicas clásicas en neonatología y sus manifestaciones obstructivas altas.\n\nLa Atresia Duodenal es un defecto en la recanalización del duodeno durante el desarrollo fetal. Como el \"tubo\" nace sellado, el bebé tiene una obstrucción intestinal total y alta (después de la Ampolla de Vater, por eso el jugo biliar se regresa y vomita verde). En la radiografía, el aire que traga el bebé infla el estómago (Primera burbuja) y la primera porción del duodeno (Segunda burbuja). Como ahí está el sello, ¡NO PASA NI UNA GOTA DE AIRE hacia el resto del intestino! Por eso el resto del abdomen en la Rx es totalmente blanco y la barriga del bebé está hundida (excavada). El 30% de los niños con Atresia Duodenal tienen Síndrome de Down (Trisomía 21), una de las asociaciones clínicas más altas y evaluadas en medicina. El manejo es SNG a derivación, líquidos y cirugía programada (Duodeno-duodenostomía).\n\n**Trampa del examen:** Asociaciones directas en pediatría: Los exámenes médicos aman preguntar \"la pareja de baile\" de las enfermedades congénitas.\n\nAtresia Duodenal baila con Síndrome de Down.\n\nÍleo meconial baila con Fibrosis Quística.\n\nAusencia de meconio/Explosión al tacto rectal baila con Enfermedad de Hirschsprung.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., imagínate un reloj de arena de cristal. La arena se queda arriba en los dos bulbos del reloj y no cae a la base. El estómago de este bebito es la burbuja de la izquierda, y el inicio de su duodeno dilatado es la burbuja de la derecha. El aire de su llanto se queda atrapado en esos dos globos y no baja. Toda la bilis rebota contra el muro ciego y sale verde por la boca de regreso. Es una obstrucción de fábrica. Ponle una sonda gástrica abierta a una bolsa para que no se ahogue con sus jugos y envíalo estable y sin afanes extremos a cirugía pediátrica. Y prepárate para explicarles con tacto y empatía a los papás el diagnóstico genético de la Trisomía 21 que le espera a su hijito.",
    "keyPoints": [
      "Vómito Bilioso día 1 + Signo de Doble Burbuja (Sin gas distal) = Atresia Duodenal.",
      "Asociación Genética Fuerte: Trisomía 21 (Sd. de Down) en 30% de los casos."
    ]
  },
  {
    "id": "umng-conv-ed3-39",
    "university": "UMNG",
    "examArea": "NEUROLOGÍA Y NEUROCIRUGÍA",
    "topic": "NEUROLOGÍA Y NEUROCIRUGÍA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un trabajador de bodega de 45 años se encontraba levantando unas cajas extremadamente pesadas cuando presentó un \"tirón\" severo y chasquido en la zona lumbar baja. Acude a urgencias por referir un dolor lumbar lacerante insoportable que se irradia como \"corrientazos\" eléctricos por la cara posterior de AMBAS piernas hasta los talones (ciática bilateral severa). Al interrogatorio dirigido, el paciente, notablemente avergonzado, le confiesa que desde que sintió el \"tirón\" no ha podido retener la orina (se orinó encima en los pantalones varias veces por rebosamiento) y siente sus genitales \"dormidos\". Al examen neurológico en la camilla, el paciente presenta debilidad flácida en los pies (no puede ponerse en puntillas), pérdida del reflejo aquiliano bilateral, y usted documenta anestesia perineal táctil que abarca las nalgas, el perineo y los muslos internos superiores (Anestesia en \"Silla de Montar\"). Usted solicita una Resonancia Magnética Lumbar URGENTE. ¿Cuál es el diagnóstico sindrómico neurológico que representa una emergencia quirúrgica espinal inmediata en las primeras 48 horas?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Síndrome del Cono Medular / Lesión pura de motoneurona superior.",
        "incorrectFeedback": "El Cono Medular es el final real de la médula espinal pura (a nivel de L1). Si la hernia aplasta el Cono, el daño tiene signos de Motoneurona Superior (ej. Hiperreflexia en piernas, espasticidad, signo de Babinski) más que flacidez total. Sus síntomas urinarios son igual de bruscos, pero el patrón asimétrico flácido del paciente orienta abajo."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Hernia de Disco Lumbar Simple (Radiculopatía L5-S1) / Manejo médico y fisioterapia.",
        "incorrectFeedback": "Una hernia discal simple da ciática de UNA sola pierna (unilateral), y NUNCA, jamás da anestesia en silla de montar ni el paciente se orina encima por parálisis de vejiga. Tratar con analgésicos a un paciente que se orina lo dejará en silla de ruedas permanente."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Síndrome de Cola de Caballo (Cauda Equina) / Compresión polirradicular de nervios periféricos inferiores."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Mielopatía Cervical Espondilótica severa / Compresión radicular alta con repercusión simpática.",
        "incorrectFeedback": "Un problema cervical no daría este cuadro pélvico flácido focal asilado y sin signos piramidales en las manos."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurocirugía porque evalúa el síndrome de cola de caballo.\n\nLa clave no es pensar en una hernia discal simple.\nLa clave es:\nDolor lumbar con ciática bilateral + retención urinaria con rebosamiento + anestesia en silla de montar + debilidad y arreflexia = síndrome de cola de caballo: resonancia y descompresión quirúrgica urgente.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 45 años con \"tirón\" lumbar al levantar cajas.\n- Dolor lumbar con ciática en ambas piernas.\n- Incontinencia urinaria por rebosamiento.\n- Genitales \"dormidos\" y anestesia en silla de montar.\n- Debilidad de los pies y arreflexia aquiliana bilateral.\n\nEsto corresponde a:\nSíndrome de cola de caballo por hernia discal masiva.\n\nRecordemos la anatomía:\n• La médula termina en el cono medular a nivel de L1-L2.\n• Por debajo están las raíces nerviosas (cola de caballo), que son nervios periféricos.\n• Su compresión produce signos de neurona motora inferior: flacidez y arreflexia.\n• Afecta la vejiga, el intestino y la sensibilidad del periné.\n• El cono medular produce signos más simétricos, con menos dolor, y puede tener signos de neurona motora superior.\n\nPor lo tanto:\nSe hace resonancia lumbar urgente y descompresión quirúrgica (discectomía) lo antes posible, idealmente en las primeras 48 horas, para preservar la función de la vejiga y de los esfínteres.\n\n¿Por qué la opción C es la respuesta correcta?\nLa compresión de varias raíces explica la ciática bilateral, la retención urinaria y la anestesia en silla de montar.\n\n¿Por qué fallan las otras opciones?\n- Opción A (cono medular): tendría signos más simétricos y de neurona motora superior.\n- Opción B (hernia discal simple): produce dolor de una sola pierna sin síntomas de esfínteres.\n- Opción D (mielopatía cervical): produciría signos en los brazos y espasticidad.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Ciática = manejo médico y fisioterapia.\"\nPero el examen exige priorizar:\nLos signos de alarma.\nEl dato decisivo es:\nRetención urinaria y anestesia en silla de montar.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Preguntar siempre por la vejiga y la sensibilidad perineal.\n2. Signos de alarma: resonancia urgente.\n3. Valoración por neurocirugía.\n4. Descompresión urgente.\n5. Rehabilitación.\n\nPerlas de examen\n✅ Anestesia en silla de montar.\n✅ Retención urinaria por rebosamiento.\n✅ Ciática bilateral.\n✅ Signos de neurona motora inferior.\n✅ Cirugía en las primeras 48 horas.\n\nReferencias\n• NICE: Low back pain and sciatica in over 16s (NG59), red flags.\n• Greenberg. Manual de neurocirugía.\n• Adams y Victor. Principios de neurología.",
    "correctOptionId": "C",
    "explanation": "Enfermedad sospechada: Síndrome de Cola de Caballo (Cauda Equina).\n\nDato decisivo: Dolor lumbar post-esfuerzo masivo + Ciática bilateral + Anestesia en silla de montar + Retención/Incontinencia urinaria (por rebosamiento) + Debilidad asimétrica o bilateral FLÁCIDA (Arreflexia aquiliana).\n\nPrincipio clínico evaluado: El reconocimiento del \"Abdomen Agudo\" de la columna vertebral. La diferenciación vital entre Cono Medular (motoneurona superior mixta) y Cola de Caballo (motoneurona inferior pura).\n\nLa médula espinal termina en L1-L2. De ahí hacia abajo, lo que cuelga son solo las \"raíces\" o cables de los nervios nadando en el líquido, parecido a la cola de un caballo. El paciente hizo un esfuerzo tan rudo que rompió un anillo discal gigante (Hernia discal masiva central extruida). Todo ese disco voló hacia atrás y apachurró TODAS las raíces nerviosas lumbosacras de golpe. Los síntomas son de Motoneurona Inferior (periférica): Parálisis Flácida, Reflejos ausentes (Arreflexia), dolor exquisito asimétrico, la \"anestesia en donde te toca la silla de montar un caballo\" (S2-S5) y la vejiga neurogénica flácida (el globo vesical crece hasta que la orina gotea por fuera por rebosamiento). Esto es una EMERGENCIA QUIRÚRGICA ABSOLUTA. El neurocirujano tiene máximo 48 horas (ideal <24h) para hacer una Laminectomía Descompresiva. Si pasas de esa hora, los nervios del control de la vejiga y del intestino morirán, condenándolo a sondas y pañales de por vida.\n\n**Trampa del examen:** Cono vs Cola: Clásico debate.\n\nCono Medular: Daño de la punta de la médula. Babinski (+), Hiperreflexia (Espástico), inicio súbito bilateral.\n\nCola de Caballo: Daño de las raíces periféricas. Babinski (-), Arreflexia (Flácido), dolor radicular severo asimétrico. Las esfínteres y la silla de montar gritan CAUDA EQUINA urgente.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., este es el \"código rojo\" del ortopedista de columna. Cuando un hombre joven levanta un bulto del suelo con la columna doblada en vez de flexionar las rodillas, el cartílago que separa las vértebras explota hacia el centro de la espalda como la crema de una galleta Oreo apretada. Esa masa gelatinosa se traga todos los nervios que bajan hacia la vejiga, el ano y los genitales. Pregúntale a todo paciente con lumbago si puede hacer \"pis\" o \"popó\" normalmente. Si te dicen \"doctor, la entrepierna la tengo como si me hubieran puesto anestesia del dentista y goteo orina\", llama a emergencias neurológicas. No le des solo Tramadol, que se quedará impotente y con pañal el resto de sus días en un juzgado peleando tu licencia.",
    "keyPoints": [
      "Lumbalgia + Anestesia en \"Silla de Montar\" (perineo/nalgas) + Incontinencia Urinaria/Fecal nueva = SÍNDROME DE CAUDA EQUINA (Cola de Caballo).",
      "Manejo Innegociable: Resonancia Lumbar Urgente y Cirugía Descompresiva en < 48 horas."
    ]
  },
  {
    "id": "umng-conv-ed3-40",
    "university": "UMNG",
    "examArea": "MEDICINA PREVENTIVA Y TOXICOLOGÍA",
    "topic": "EFECTOS SECUNDARIOS",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Una mujer de 55 años, con antecedente de cáncer de mama luminal tratado con lumpectomía, radioterapia y actualmente en remisión, acude a su chequeo general de rutina. Ha estado tomando Tamoxifeno 20 mg diarios durante los últimos 3 años como terapia endocrina adyuvante. La paciente se siente bien, sin embargo, refiere que ocasionalmente ha notado un leve manchado vaginal oscuro en las últimas semanas (sangrado posmenopáusico). Teniendo en cuenta la farmacodinamia tisular específica del Tamoxifeno (Modulador Selectivo de los Receptores de Estrógenos - SERM), ¿cuál es el cáncer secundario para el cual esta paciente tiene un aumento significativo del riesgo clínico, convirtiendo ese \"manchado\" en una alarma roja que obliga a realizar biopsia urgente y ecografía transvaginal?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Cáncer de Ovario epitelial.",
        "incorrectFeedback": "El Tamoxifeno no se asocia significativamente a cáncer de ovario; de hecho, algunos estudios le dan perfiles protectores tenues en la línea germinal/epitelial."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Carcinoma Cérvico-Uterino (VPH relacionado).",
        "incorrectFeedback": "El cáncer cervicouterino está ligado exclusivamente a la infección persistente por el Virus del Papiloma Humano (VPH) y alteraciones en las zonas de transformación del cuello; las hormonas sistémicas no son su motor primario."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Cáncer Endometrial (Carcinoma de Endometrio)."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Cáncer de Mama contralateral.",
        "incorrectFeedback": "Todo lo contrario. El Tamoxifeno en la mama sana actúa como antagonista, previniendo o disminuyendo drásticamente el riesgo de cáncer de mama nuevo o contralateral."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de oncología porque evalúa el tamoxifeno y el endometrio.\n\nLa clave no es el cáncer de ovario.\nLa clave es:\nTamoxifeno + sangrado posmenopáusico = sospechar cáncer de endometrio: ecografía transvaginal y biopsia.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 55 años.\n- Cáncer de mama tratado.\n- Tamoxifeno por 3 años.\n- Manchado posmenopáusico.\n\nEsto corresponde a:\nRiesgo de cáncer de endometrio.\n\nRecordemos el fármaco:\n• Bloquea el estrógeno en la mama.\n• Estimula el endometrio y el hueso.\n• Riesgos: cáncer de endometrio y trombosis.\n• Sangrado posmenopáusico: siempre estudiar.\n• Inhibidores de aromatasa: sin efecto en el endometrio.\n\nPor lo tanto:\nSe hace ecografía y biopsia.\n\n¿Por qué la opción C es la respuesta correcta?\nEs el riesgo principal.\n\n¿Por qué fallan las otras opciones?\n- Opción A (ovario): no aumenta.\n- Opción B (cuello uterino): no se relaciona.\n- Opción D (mama contralateral): disminuye.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"El tamoxifeno protege de todo.\"\nPero el examen exige priorizar:\nEl efecto en el útero.\nEl dato decisivo es:\nSangrado posmenopáusico.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Ecografía.\n2. Biopsia.\n3. Histeroscopia si es necesario.\n4. Tratar.\n5. Vigilar.\n\nPerlas de examen\n✅ Endometrio.\n✅ Trombosis.\n✅ Sangrado posmenopáusico.\n✅ Biopsia.\n✅ Mama: disminuye riesgo.\n\nReferencias\n• ACOG Committee Opinion No. 601: Tamoxifen and Uterine Cancer (2014).\n• NCCN Guidelines: Uterine Neoplasms (2024).\n• Berek y Novak. Ginecología.",
    "correctOptionId": "C",
    "explanation": "Enfermedad sospechada: Cáncer de Endometrio inducido por SERMs (Tamoxifeno).\n\nDato decisivo: Uso crónico de Tamoxifeno (>2-3 años) + Sangrado Posmenopáusico.\n\nPrincipio clínico evaluado: El mecanismo agonista/antagonista \"mixto\" (tejido-específico) de los Moduladores Selectivos del Receptor de Estrógenos.\n\nEl Tamoxifeno es una droga milagrosa y traicionera. Se llama \"Modulador Selectivo\" porque actúa diferente según la zona del cuerpo:\n\n**Trampa del examen:** La paradoja oncológica: Es raro para el estudiante asimilar que \"la medicina que cura el cáncer, causa otro cáncer\". La UMNG adora preguntar mecanismos de los SERMs. Recuerda: Mamá = Enemigo, Útero = Amigo (proliferativo).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el Tamoxifeno tiene dos caras. Le salva la vida a millones de mujeres porque le pone un tapabocas a los receptores de estrógeno en los senos, impidiendo que el tumor mamario regrese a la vida. Pero la molécula es boba al cruzar el útero: al llegar al endometrio de esta señora, la llave encaja distinto y le dice a las células: \"¡Divídanse, crezcan!\". Y claro, de tanto crecer, alguna célula muta y se vuelve maligna. Si la abuela de 55 años te dice \"Doctor, me manché la pantaleta de sangre ayer, como si me volviera la regla de joven\", no la felicites. Es el cáncer de endometrio asomándose. Ordena una eco vaginal y llama al ginecólogo para que raspe ese tejido y lo mande a biopsia urgente.",
    "keyPoints": [
      "Droga: TAMOXIFENO (Para Cáncer de Mama Hormonodependiente).",
      "Mecanismo de doble filo:",
      "Mama: Antagonista (Protege).",
      "Endometrio: Agonista (Estimula y causa Hiperplasia/Cáncer).",
      "Hueso: Agonista (Protege contra la osteoporosis menopáusica).",
      "Alarma clínica: Sangrado posmenopáusico exige biopsia Endometrial."
    ]
  }
];
