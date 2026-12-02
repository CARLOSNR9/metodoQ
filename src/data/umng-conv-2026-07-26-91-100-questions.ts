import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UMNG — Edición #1 (26 jul 2026) · Preguntas #91–#100.
 */
export const UMNG_CONV_2026_07_26_91_100_QUESTIONS: TrainingQuestion[] = [
  {
    id: "umng-conv-2026-07-26-91",
    university: "UMNG",
    examArea: "TRAUMA / UROLOGÍA",
    topic: "UROLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un hombre de 35 años sufre un accidente de tránsito frontal tras haber salido de una fiesta, por lo que viajaba con la vejiga repleta. Llevaba puesto el cinturón de seguridad. Al ingreso a urgencias, el paciente está estable pero refiere dolor abdominal difuso y no ha podido orinar. A la exploración, presenta equimosis en el hipogastrio y dolor a la palpación profunda abdominal. Se le pasa una sonda uretral sin dificultad, obteniendo orina francamente hemática (hematuria macroscópica). Un TAC abdominopélvico con cistografía retrógrada revela la presencia de contraste extravasado que se dibuja delineando las asas intestinales en la cavidad abdominal superior. ¿Cuál es la conducta quirúrgica y terapéutica MANDATORIA en este paciente?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Retirar la sonda Foley inmediatamente y programar para cistoscopia diagnóstica en 48 horas.",
        distractorProfile: "fatal_urine_leak",
        incorrectFeedback: "Retirar la sonda provocará peritonitis urinosa masiva y uremia por reabsorción intraperitoneal."
      },
      {
        id: "B",
        label: "B",
        text: "Dejar la sonda Foley a permanencia por 14 a 21 días para permitir el cierre espontáneo de la herida, sin cirugía.",
        distractorProfile: "wrong_bladder_rupture_type",
        incorrectFeedback: "Esto es correcto para la ruptura EXTRAPERITONEAL, pero este paciente tiene ruptura INTRAPERITONEAL (contraste delineando asas)."
      },
      {
        id: "C",
        label: "C",
        text: "Trasladar a quirófano para Laparotomía exploratoria, cierre de la vejiga y lavado peritoneal."
      },
      {
        id: "D",
        label: "D",
        text: "Realizar un drenaje percutáneo guiado por TAC de la cavidad abdominal y administrar antibióticos.",
        distractorProfile: "ineffective_drainage",
        incorrectFeedback: "Un tubo no cerrará un estallido masivo de la cúpula vesical hacia el peritoneo."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de trauma urológico porque evalúa la diferencia de manejo entre la ruptura vesical intraperitoneal y la extraperitoneal.\n\nLa clave no es solo dejar la sonda.\nLa clave es:\nRuptura vesical intraperitoneal (contraste alrededor de las asas) = cirugía; ruptura extraperitoneal no complicada = sonda por 10-14 días.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Accidente frontal con la vejiga llena y cinturón de seguridad.\n- Dolor abdominal difuso e imposibilidad para orinar.\n- Equimosis en el hipogastrio.\n- Hematuria macroscópica al pasar la sonda.\n- Cistografía por tomografía: contraste que delinea las asas intestinales.\n\nEsto corresponde a:\nRuptura de vejiga intraperitoneal.\n\nRecordemos los dos tipos de ruptura vesical:\n• Intraperitoneal: golpe sobre una vejiga llena que estalla por la cúpula (la parte más débil, cubierta de peritoneo). El contraste se ve entre las asas. Tratamiento: cirugía.\n• Extraperitoneal: asociada a fracturas de pelvis (los fragmentos óseos la perforan). El contraste queda alrededor de la vejiga, en forma de \"llama\". Tratamiento: sonda vesical por 10-14 días, salvo complicaciones.\n\nPor lo tanto:\nSe lleva al paciente a laparotomía para cerrar la vejiga en dos planos, lavar la cavidad, revisar otras lesiones y dejar sonda vesical. Se dan antibióticos.\n\n¿Por qué la opción C es la respuesta correcta?\nLa ruptura intraperitoneal no cierra sola: la orina en el peritoneo produce peritonitis química e infecciosa y alteraciones metabólicas, por lo que requiere reparación quirúrgica.\n\n¿Por qué fallan las otras opciones?\n- Opción A (retirar la sonda): la orina seguiría saliendo al peritoneo y empeoraría la peritonitis.\n- Opción B (sonda por 14-21 días sin cirugía): es el manejo de la ruptura extraperitoneal no complicada, no de la intraperitoneal.\n- Opción D (drenaje percutáneo): no cierra el defecto de la cúpula vesical.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Las lesiones de vejiga se manejan con sonda.\"\nPero el examen exige priorizar:\nEl tipo de ruptura según la imagen.\nEl dato decisivo es:\nContraste que delinea las asas intestinales (intraperitoneal).\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar lesión vesical ante hematuria tras trauma abdominal o pélvico.\n2. Cistografía retrógrada (convencional o por tomografía).\n3. Intraperitoneal: cirugía.\n4. Extraperitoneal no complicada: sonda por 10-14 días.\n5. Cistografía de control antes de retirar la sonda.\n\nPerlas de examen\n✅ Intraperitoneal: vejiga llena + trauma directo, contraste entre las asas.\n✅ Extraperitoneal: fractura de pelvis, contraste en \"llama\" alrededor de la vejiga.\n✅ La cistografía debe hacerse con la vejiga bien llena.\n✅ Antes de pasar la sonda, descartar lesión de uretra si hay sangre en el meato.\n✅ La ruptura extraperitoneal con compromiso del cuello vesical o fragmentos óseos también se opera.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición (American College of Surgeons).\n• American Urological Association: Urotrauma Guideline (2020).\n• Campbell-Walsh. Urología.",
    correctOptionId: "C",
    explanation: "El paciente presenta Ruptura de Vejiga Intraperitoneal (estallido de vejiga llena por cinturón, contraste delineando asas intestinales). A diferencia de la extraperitoneal (que se maneja con sonda 14-21 días), la ruptura INTRAPERITONEAL es indicación quirúrgica ABSOLUTA. El defecto en la cúpula vesical es grande, no cicatriza solo y la orina produce peritonitis química. Requiere Laparotomía, sutura de la vejiga en dos planos, lavado de cavidad y sonda uretral.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., si este paciente se queda en urgencias con la pura sondita porque crees que 'urología no se opera agudo', esa orina irritará todo el peritoneo y morirá de un íleo paralítico por peritonitis urinosa. Reventar un globo lleno de agua dentro de la caja de los intestinos exige entrar, secar el charco y coser el globo.",
    keyPoints: [
      "Cuando veas: Trauma (Cinturón) + Hematuria + TAC: Contraste delineando asas intestinales.",
      "Debes pensar en: Ruptura Vesical Intraperitoneal. Conducta mandatoria: Laparotomía (Cirugía).",
      "Tema: Trauma / Urología."
    ]
  },
  {
    id: "umng-conv-2026-07-26-92",
    university: "UMNG",
    examArea: "MEDICINA TROPICAL / SALUD PÚBLICA",
    topic: "SALUD PÚBLICA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un soldado de 22 años, sin carné de vacunación, es evacuado del Putumayo tras 6 días de un cuadro febril severo de inicio súbito, cefalea, mialgias y postración. En su segundo día de hospitalización, el paciente presenta un deterioro fulminante: la temperatura es de 39.5°C, pero llamativamente su frecuencia cardíaca es de apenas 55 lpm (bradicardia). Al examen físico, usted nota ictericia marcada en piel y escleras, y el paciente presenta un episodio de vómito abundante de aspecto en \"cuncho de café\" (hematemesis). Los paraclínicos muestran AST en 3.500 U/L, ALT en 4.000 U/L, Creatinina de 3.5 mg/dL y un recuento de plaquetas de 30.000. ¿Cuál es el diagnóstico clínico más compatible con esta viñeta epidemiológica?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Malaria Severa por Plasmodium falciparum.",
        distractorProfile: "malaria_mimic_faget",
        incorrectFeedback: "La malaria da falla renal e ictericia, pero su fiebre se acompaña de taquicardia extrema, no de bradicardia (Signo de Faget)."
      },
      {
        id: "B",
        label: "B",
        text: "Fiebre Amarilla (Fase de intoxicación)."
      },
      {
        id: "C",
        label: "C",
        text: "Hepatitis B fulminante.",
        distractorProfile: "wrong_epidemiology_faget",
        incorrectFeedback: "No es una enfermedad de selva aguda, ni da bradicardia relativa ni falla renal aguda masiva simultánea."
      },
      {
        id: "D",
        label: "D",
        text: "Leptospirosis (Síndrome de Weil).",
        distractorProfile: "leptospirosis_mimic",
        incorrectFeedback: "Lepto da inyección conjuntival y dolor en pantorrillas, pero cursa con taquicardia, no Signo de Faget."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina tropical porque evalúa la fiebre amarilla.\n\nLa clave no es pensar en leptospirosis.\nLa clave es:\nNo vacunado en zona selvática + fiebre con bradicardia (signo de Faget) + ictericia + sangrado en cuncho de café + transaminasas muy altas + falla renal = fiebre amarilla en fase tóxica.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 22 años sin vacuna.\n- Putumayo.\n- Fiebre de 39,5 °C con frecuencia de 55.\n- Ictericia.\n- Hematemesis.\n- AST de 3.500 y ALT de 4.000.\n- Creatinina de 3,5 y plaquetas de 30.000.\n\nEsto corresponde a:\nFiebre amarilla grave.\n\nRecordemos la enfermedad:\n• Virus transmitido por mosquitos en zonas selváticas.\n• Fase de infección, remisión y fase tóxica.\n• Signo de Faget: fiebre sin taquicardia.\n• Transaminasas muy altas (más que en leptospirosis).\n• Sin antiviral; prevención con vacuna.\n\nPor lo tanto:\nSe da soporte en UCI y se notifica.\n\n¿Por qué la opción B es la respuesta correcta?\nExplica todos los hallazgos.\n\n¿Por qué fallan las otras opciones?\n- Opción A (malaria): no da transaminasas tan altas ni Faget.\n- Opción C (hepatitis B): no da fiebre alta con esta evolución.\n- Opción D (leptospirosis): transaminasas menos elevadas.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Ictericia con falla renal = leptospirosis.\"\nPero el examen exige priorizar:\nLas transaminasas y la bradicardia.\nEl dato decisivo es:\nTransaminasas de miles con Faget.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Soporte.\n3. Pruebas.\n4. Notificar.\n5. Vacunar contactos.\n\nPerlas de examen\n✅ Signo de Faget.\n✅ Vómito negro.\n✅ Transaminasas en miles.\n✅ Sin vacuna.\n✅ Notificación inmediata.\n\nReferencias\n• OMS: Yellow fever fact sheet y guías clínicas.\n• Instituto Nacional de Salud de Colombia: Protocolo de vigilancia de fiebre amarilla.\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
    correctOptionId: "B",
    explanation: "El cuadro de fiebre alta con bradicardia relativa (Signo de Faget) sumado a ictericia grave, transaminasas elevadísimas y hematemesis ('Vómito negro') en un paciente de zona selvática no vacunado, es patognomónico de Fiebre Amarilla en su fase tóxica. El virus destruye masivamente el hígado causando falla de coagulación fulminante.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nEn las selvas, la fiebre amarilla despacha a las tropas no vacunadas. El hígado se licúa por dentro; por eso no hay factores de coagulación. La sangre llega al estómago y el paciente la vomita negra. El Signo de Faget te debe saltar a los ojos en urgencias: no es fisiológico que un hombre con 40 grados de fiebre tenga el corazón a 55 latidos. Esa discordancia es el grito del virus en el nódulo sinusal.",
    keyPoints: [
      "Cuando veas: Selva + No vacunado + Signo de Faget (Fiebre + Bradicardia) + Ictericia + Vómito Negro.",
      "Debes pensar en: Fiebre Amarilla (Fase Tóxica).",
      "Tema: Medicina Tropical / Flavivirus."
    ]
  },
  {
    id: "umng-conv-2026-07-26-93",
    university: "UMNG",
    examArea: "ÉTICA MÉDICA / LEGISLACIÓN COLOMBIANA",
    topic: "ÉTICA MÉDICA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un niño de 6 años es traído a urgencias tras ser atropellado. Ingresa con choque hemorrágico severo clase IV por estallido esplénico. El cirujano general indica transfusión sanguínea masiva inmediata y Laparotomía exploratoria. Los padres del menor, ambos conscientes y legalmente capaces, se identifican como Testigos de Jehová y prohíben de forma rotunda e irrevocable la transfusión basándose en sus creencias religiosas, firmando un documento de disentimiento informado. Teniendo en cuenta la Constitución y la Jurisprudencia de Colombia frente a la ética médica de urgencias, ¿cuál es la conducta OBLIGATORIA a seguir por el médico de turno?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Acatar la decisión de los padres, ya que son los representantes legales del menor, y transfundir únicamente expansores plasmáticos o cristaloides.",
        distractorProfile: "fatal_respect_of_autonomy_minor",
        incorrectFeedback: "El derecho a la vida del niño prevalece sobre la patria potestad y la libertad de cultos de los padres."
      },
      {
        id: "B",
        label: "B",
        text: "Solicitar de inmediato la intervención de un Juez de la República para que decida, suspendiendo cualquier transfusión hasta obtener la orden judicial.",
        distractorProfile: "judicial_delay_in_emergency",
        incorrectFeedback: "En emergencia vital absoluta, el médico no puede esperar a un juez. Está protegido por el Estado de Necesidad."
      },
      {
        id: "C",
        label: "C",
        text: "Administrar la transfusión sanguínea de inmediato, pasando por encima de la voluntad de los padres para salvar la vida del niño."
      },
      {
        id: "D",
        label: "D",
        text: "Convocar al comité de ética del hospital de urgencia para mediar y llegar a un consenso con la familia antes de actuar.",
        distractorProfile: "ethics_committee_delay",
        incorrectFeedback: "El comité se usa para dilemas no vitales urgentes. El niño morirá mientras el comité se reúne."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ética médica en Colombia porque evalúa qué hacer cuando los padres rechazan una transfusión vital para un menor.\n\nLa clave no es la libertad de culto de los padres.\nLa clave es:\nEn una urgencia vital de un menor de edad, prevalece su derecho a la vida: se transfunde aunque los padres se nieguen.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Niño de 6 años atropellado.\n- Choque hemorrágico clase IV por ruptura del bazo.\n- Necesita transfusión masiva y laparotomía de inmediato.\n- Los padres, testigos de Jehová, rechazan la transfusión y firman un disentimiento.\n\nEsto corresponde a:\nUrgencia vital en un menor con rechazo de la transfusión por parte de sus representantes.\n\nRecordemos los principios en juego:\n• Un adulto capaz puede rechazar un tratamiento, incluso si eso le cuesta la vida (autonomía).\n• Los padres representan al menor, pero no pueden tomar decisiones que pongan en riesgo su vida.\n• La Corte Constitucional ha establecido que el derecho a la vida y a la salud del niño prevalece sobre la libertad religiosa de los padres.\n• En la urgencia vital, el médico actúa bajo el estado de necesidad y el principio de beneficencia.\n\nPor lo tanto:\nSe transfunde de inmediato y se lleva al niño a cirugía. Se informa a los padres, se documenta todo en la historia clínica (la urgencia, el rechazo y el fundamento de la decisión) y se notifica a las autoridades de protección (ICBF, comisaría de familia) según el protocolo institucional. Se usan estrategias para reducir la necesidad de sangre cuando sea posible, sin poner en riesgo la vida.\n\n¿Por qué la opción C es la respuesta correcta?\nEn una urgencia vital de un menor, el médico debe salvar la vida aunque los padres se nieguen; no hacerlo podría constituir una omisión con consecuencias legales.\n\n¿Por qué fallan las otras opciones?\n- Opción A (acatar a los padres): los cristaloides no reemplazan la sangre en un choque clase IV; el niño moriría. La patria potestad no permite decidir la muerte del hijo.\n- Opción B (esperar al juez): en una urgencia vital no se espera una orden judicial; la intervención judicial se reserva para tratamientos que no son urgentes.\n- Opción D (comité de ética): el comité orienta en dilemas no urgentes; en este caso el niño moriría mientras se reúne.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que respetar la autonomía y la religión de la familia.\"\nPero el examen exige priorizar:\nEl derecho a la vida del menor en una urgencia vital.\nEl dato decisivo es:\nMenor de edad en choque hemorrágico que morirá sin transfusión.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer la urgencia vital.\n2. Transfundir y operar sin demora.\n3. Informar a los padres con respeto.\n4. Documentar en la historia clínica.\n5. Notificar a las autoridades de protección según el protocolo.\n\nPerlas de examen\n✅ Adulto capaz: puede rechazar la transfusión.\n✅ Menor en urgencia vital: prevalece su derecho a la vida.\n✅ En situaciones no urgentes, se puede acudir al juez o al comité de ética.\n✅ El estado de necesidad ampara al médico en la urgencia.\n✅ La documentación cuidadosa protege al paciente y al médico.\n\nReferencias\n• Ley 23 de 1981 (Código de Ética Médica) y Decreto 3380 de 1981.\n• Corte Constitucional de Colombia: jurisprudencia sobre transfusión en menores (sentencias T-411 de 1994 y SU-337 de 1999, entre otras).\n• Ley 1098 de 2006 (Código de la Infancia y la Adolescencia).",
    correctOptionId: "C",
    explanation: "La jurisprudencia en Colombia (y en gran parte del mundo) es clara: el derecho fundamental a la vida del menor de edad prima sobre la libertad de culto (autonomía) de sus padres. Frente a una urgencia vital inminente (riesgo de muerte a corto plazo), el médico debe invocar el Principio de Beneficencia y el Estado de Necesidad para transfundir la sangre sin importar la negativa de los padres. No hacerlo y dejar morir al niño constituye homicidio culposo por omisión.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., ponte la armadura legal. Si este fuera un señor de 40 años, lo saludas y le respetas su autonomía hasta la muerte. Pero a los 6 años, el Estado no permite sacrificios religiosos. Así los padres te amenacen con demandarte o pongan abogados en la puerta, tú conectas esa bolsa de Glóbulos Rojos a la vena del niño. Frente a un juez penal, siempre estarás absuelto por proteger el bien superior de la vida infantil.",
    keyPoints: [
      "Cuando veas: Menor de edad + Urgencia Vital Inminente + Padres rechazan tratamiento (Testigos de Jehová).",
      "Debes pensar en: Actuar contra la voluntad de los padres (Principio de Beneficencia). Transfundir inmediatamente.",
      "Tema: Ética Médica / Legislación."
    ]
  },
  {
    id: "umng-conv-2026-07-26-94",
    university: "UMNG",
    examArea: "GINECOLOGÍA Y OBSTETRICIA",
    topic: "GINECOLOGÍA Y OBSTETRICIA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Gestante de 39 semanas, G3P2, en trabajo de parto activo (dilatación 7 cm, estación fetal -2). Presenta ruptura espontánea de membranas y de inmediato, el monitor fetal detecta una bradicardia fetal de 70 lpm que no se recupera. Al tacto vaginal, usted palpa una estructura pulsátil y similar a un cordón blando en la cavidad vaginal, por debajo de la cabeza fetal. Ante este hallazgo catastrófico, ¿cuál es la primera maniobra salvavidas que usted DEBE realizar en la sala de partos antes del traslado a quirófano?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Intentar reintroducir el cordón umbilical dentro de la cavidad uterina por encima de la cabeza fetal.",
        distractorProfile: "fatal_cord_manipulation",
        incorrectFeedback: "Reintroducir el cordón causa vasoespasmo umbilical masivo reflejo, asfixiando al feto de inmediato."
      },
      {
        id: "B",
        label: "B",
        text: "Administrar oxitocina a dosis altas para acelerar el expulsivo y realizar un parto vaginal rápido.",
        distractorProfile: "worsening_cord_compression",
        incorrectFeedback: "Aumentar contracciones con presentación en -2 solo aplastará aún más el cordón contra la pelvis."
      },
      {
        id: "C",
        label: "C",
        text: "Introducir la mano en la vagina y elevar manualmente la cabeza fetal (rechazo de la presentación) para descomprimir el cordón."
      },
      {
        id: "D",
        label: "D",
        text: "Extraer el cordón prolapsado, pinzarlo rápidamente y cortar para evitar la isquemia vagal refleja.",
        distractorProfile: "fatal_cord_cutting",
        incorrectFeedback: "Cortar el cordón con el bebé in utero es exanguinación/asfixia letal absoluta."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa la maniobra inmediata en el prolapso de cordón.\n\nLa clave no es intentar un parto rápido ni manipular el cordón.\nLa clave es:\nEn el prolapso de cordón se eleva la presentación con la mano para que deje de comprimir el cordón, mientras se prepara la cesárea de emergencia.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Gestación a término en trabajo de parto activo (7 cm, estación -2).\n- Ruptura espontánea de membranas.\n- Bradicardia fetal de 70 lpm que no se recupera.\n- Cordón palpable en la vagina, por delante de la cabeza fetal.\n\nEsto corresponde a:\nProlapso de cordón umbilical con compromiso fetal agudo.\n\nRecordemos la fisiopatología y los factores de riesgo:\n• El cordón baja por delante de la presentación y queda comprimido entre la cabeza fetal y la pelvis.\n• Se interrumpe la circulación del feto: bradicardia y asfixia en minutos.\n• Factores de riesgo: presentación no encajada, presentación podálica o de pie, polihidramnios, prematuridad, multiparidad y amniotomía con la cabeza alta.\n\nPor lo tanto:\nSe introduce la mano en la vagina y se eleva la presentación (sin tocar más el cordón), manteniéndola hasta la extracción. Se pone a la madre en posición genupectoral o de Trendelenburg, se puede llenar la vejiga con solución salina para elevar la cabeza, se suspende la oxitocina, se considera la tocolisis y se hace cesárea de emergencia.\n\n¿Por qué la opción C es la respuesta correcta?\nElevar la cabeza fetal descomprime el cordón y restablece la circulación del feto mientras se organiza la cesárea.\n\n¿Por qué fallan las otras opciones?\n- Opción A (reintroducir el cordón): la manipulación produce espasmo de los vasos umbilicales y empeora la hipoxia; no se recomienda.\n- Opción B (oxitocina para acelerar el parto): con estación -2 el parto no es inminente, y las contracciones comprimen más el cordón.\n- Opción D (pinzar y cortar el cordón): interrumpe por completo la circulación fetal con el feto todavía dentro del útero.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que devolver el cordón a su lugar.\"\nPero el examen exige priorizar:\nDescomprimir el cordón elevando la presentación.\nEl dato decisivo es:\nCordón palpable en la vagina con bradicardia fetal sostenida.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer el prolapso de cordón y pedir ayuda.\n2. Elevar manualmente la presentación y mantenerla.\n3. Posición genupectoral o Trendelenburg y suspender la oxitocina.\n4. Considerar el llenado vesical y la tocolisis.\n5. Cesárea de emergencia (parto vaginal instrumentado solo si la dilatación es completa y el parto es inminente).\n\nPerlas de examen\n✅ No manipular el cordón: produce vasoespasmo.\n✅ La mano que eleva la presentación no se retira hasta la extracción.\n✅ Si el cordón está fuera de la vagina, se cubre con compresas húmedas tibias.\n✅ La amniotomía con la presentación alta es un factor de riesgo prevenible.\n✅ Tiempo ideal hasta la extracción: menos de 30 minutos.\n\nReferencias\n• Royal College of Obstetricians and Gynaecologists: Green-top Guideline 50, Umbilical Cord Prolapse.\n• Williams Obstetrics.\n• Ministerio de Salud de Colombia: Guía de práctica clínica para la atención del parto.",
    correctOptionId: "C",
    explanation: "El cuadro clínico corresponde a un Prolapso (Procidencia) de Cordón Umbilical, una emergencia obstétrica extrema. La cabeza fetal está aplastando el cordón umbilical contra la pelvis ósea materna durante las contracciones. La maniobra salvavidas obligatoria es que el examinador introduzca la mano en la vagina y empuje manualmente (eleve) la presentación fetal hacia arriba (rechazo) para quitarle el peso al cordón y restablecer la circulación. Se debe mantener esta posición ininterrumpidamente durante el traslado urgente a Cesárea.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., te garantizo que vivir este momento quita años de vida. Haces el tacto, y en vez de sentir una cabecita dura, sientes un fideo gordo latiendo. ¡Es el salvavidas del niño! Mete los dedos en la vagina, agarra la frente del bebé y empújala duro hacia las costillas de la mamá. Que nadie te quite de ahí. Te vas subido en la camilla hacia quirófano aguantando el calambre de tus dedos hasta que saquen al bebé.",
    keyPoints: [
      "Cuando veas: RPM + Bradicardia Súbita + Cordón palpable en vagina.",
      "Debes pensar en: Prolapso de Cordón. Maniobra: Elevar manualmente la presentación por vía vaginal y Cesárea Urgente. (NUNCA intentar meter el cordón).",
      "Tema: Obstetricia / Urgencias Intraparto."
    ]
  },
  {
    id: "umng-conv-2026-07-26-95",
    university: "UMNG",
    examArea: "PEDIATRÍA / URGENCIAS",
    topic: "PEDIATRÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un niño de 2 años se encontraba comiendo maní cuando presenta acceso de tos, cianosis transitoria y estridor. Al llegar a urgencias, el niño tose con sonido metálico. A la auscultación, hipoventilación marcada en hemitórax DERECHO, con sibilancias inspiratorias focales en ese lado. El pulmón izquierdo es normal. La radiografía de tórax en inspiración y espiración muestra hiperinsuflación y atrapamiento de aire en el pulmón derecho. ¿Cuál es el procedimiento diagnóstico y terapéutico de elección que requiere realizarse de urgencia?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Realizar Maniobra de Heimlich de inmediato en la sala de urgencias.",
        distractorProfile: "fatal_heimlich_partial_obstruction",
        incorrectFeedback: "Heimlich es SOLO para obstrucción completa (niño no tose, no llora). Hacerlo aquí puede impactar el maní en la glotis y matarlo."
      },
      {
        id: "B",
        label: "B",
        text: "Administrar nebulizaciones de Adrenalina Racémica y Salbutamol para resolver el broncoespasmo reflejo.",
        distractorProfile: "wrong_medical_therapy_fb",
        incorrectFeedback: "Los broncodilatadores no evaporan un maní sólido."
      },
      {
        id: "C",
        label: "C",
        text: "Realizar Broncoscopia Rígida bajo anestesia general en el quirófano."
      },
      {
        id: "D",
        label: "D",
        text: "Iniciar antibióticos intravenosos empíricos y esperar la expulsión espontánea del maní.",
        distractorProfile: "expectant_management_fb",
        incorrectFeedback: "Cuerpos extraños orgánicos nunca se expulsan solos y causan neumonitis y abscesos masivos."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la aspiración de cuerpo extraño con obstrucción parcial.\n\nLa clave no es la maniobra de Heimlich.\nLa clave es:\nSi el niño tose y respira, la obstrucción es parcial: se lleva a broncoscopia rígida en quirófano, sin maniobras que puedan empeorarla.\n\n¿Qué está ocurriendo realmente?\nEl niño presenta:\n- 2 años, comiendo maní.\n- Episodio súbito de tos, cianosis y estridor.\n- Tos metálica.\n- Hipoventilación y sibilancias solo en el hemitórax derecho.\n- Radiografía en inspiración y espiración con atrapamiento de aire en el pulmón derecho.\n\nEsto corresponde a:\nAspiración de cuerpo extraño en el bronquio principal derecho, con obstrucción parcial.\n\nRecordemos por qué el cuerpo extraño va a la derecha:\n• El bronquio principal derecho es más ancho, más corto y más vertical.\n• El objeto actúa como una válvula: el aire entra pero no sale, y se atrapa en ese pulmón.\n• En la radiografía en espiración, el pulmón afectado no se desinfla.\n• Los objetos orgánicos (maní) se hinchan e inflaman la vía aérea, y producen neumonía si permanecen.\n\nPor lo tanto:\nSe mantiene al niño tranquilo, con oxígeno si lo necesita, en la posición que él escoja, y se lleva a broncoscopia rígida bajo anestesia general para extraer el cuerpo extraño. Solo si la obstrucción se vuelve completa (no tose, no habla, no respira) se hacen las maniobras de desobstrucción.\n\n¿Por qué la opción C es la respuesta correcta?\nLa broncoscopia rígida en el quirófano es el método de elección en el niño: confirma el diagnóstico y extrae el objeto de forma segura.\n\n¿Por qué fallan las otras opciones?\n- Opción A (Heimlich): está indicada en la obstrucción completa; en la parcial puede movilizar el objeto y convertirla en completa.\n- Opción B (adrenalina y salbutamol): no extraen el cuerpo extraño.\n- Opción D (antibióticos y esperar): los objetos orgánicos no se expulsan solos y causan neumonía, atelectasia y abscesos.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Atragantamiento = Heimlich.\"\nPero el examen exige priorizar:\nDiferenciar la obstrucción parcial de la completa.\nEl dato decisivo es:\nEl niño tose y respira.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Preguntar por el episodio de atragantamiento.\n2. Evaluar si la obstrucción es parcial o completa.\n3. Parcial: no intervenir en urgencias; dejar toser y mantener la calma.\n4. Radiografía en inspiración y espiración (puede ser normal).\n5. Broncoscopia rígida en quirófano.\n\nPerlas de examen\n✅ Edad típica: 1-3 años.\n✅ El maní y las nueces son los cuerpos extraños más frecuentes.\n✅ La mayoría van al bronquio derecho.\n✅ Una radiografía normal no descarta la aspiración.\n✅ Ante sospecha clínica fuerte, se hace broncoscopia aunque la imagen sea normal.\n\nReferencias\n• American Heart Association: PALS, obstrucción de la vía aérea por cuerpo extraño.\n• American Academy of Pediatrics: Prevention of Choking Among Children.\n• Nelson. Tratado de pediatría.",
    correctOptionId: "C",
    explanation: "El cuadro clínico (tos súbita comiendo, sibilancias unilaterales, hiperinsuflación derecha) es patognomónico de Aspiración de Cuerpo Extraño. Como el paciente tose y respira, la obstrucción es PARCIAL y la maniobra de Heimlich está contraindicada. El maní suele alojarse en el bronquio principal derecho (más ancho y vertical). El estándar de oro diagnóstico y terapéutico en PEDIATRÍA es la Broncoscopia RÍGIDA bajo anestesia general (a diferencia del adulto donde se usa flexible).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., esta es la causa número uno de demandas en pediatría. El niño tose feo, tú lo auscultas, oyes un pitido a la derecha, anotas 'Asma' y lo mandas a casa. A los 2 días, ese bronquio está necrosado por los aceites del maní. El asma rara vez 'pita' de un solo lado. Si oyes sibilancias focales en un niño de 2 años que estaba comiendo confites, ese pulmón tiene un intruso, y se necesita pinza y metal (broncoscopio rígido) para sacarlo.",
    keyPoints: [
      "Cuando veas: Niño + Tos súbita comiendo + Sibilancias focales (Unilaterales) + Atrapamiento aéreo (Rx).",
      "Debes pensar en: Aspiración de Cuerpo Extraño. Tratamiento Mandatorio: Broncoscopia Rígida.",
      "Tema: Pediatría / Vía Aérea."
    ]
  },
  {
    id: "umng-conv-2026-07-26-96",
    university: "UMNG",
    examArea: "TOXICOLOGÍA / PEDIATRÍA",
    topic: "TOXICOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Una niña de 3 años es traída tras masticar múltiples píldoras rojo brillante de vitaminas prenatales. Está letárgica y presenta vómito oscuro con hilos de sangre (hematemesis) y diarrea fétida sanguinolenta. PA 70/45 mmHg, FC 150 lpm. Una radiografía simple de abdomen (KUB) revela múltiples cuerpos redondos RADIOPACOS a nivel gástrico. Los gases arteriales muestran acidosis metabólica de anión gap elevado. ¿Cuál es el tratamiento tóxico ESPECÍFICO y el antídoto salvavidas?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Carbón activado a dosis repetidas para adsorber los metales pesados.",
        distractorProfile: "ineffective_charcoal_iron",
        incorrectFeedback: "El carbón activado NO adsorbe el hierro, litio ni alcoholes pesados. Es inútil."
      },
      {
        id: "B",
        label: "B",
        text: "Infusión endovenosa de Deferoxamina (Desferroxamina)."
      },
      {
        id: "C",
        label: "C",
        text: "Administrar Penicilamina intravenosa o EDTA.",
        distractorProfile: "wrong_chelator",
        incorrectFeedback: "Penicilamina es para cobre/plomo, EDTA para plomo severo."
      },
      {
        id: "D",
        label: "D",
        text: "Realizar exanguinotransfusión inmediata por toxicidad masiva en eritrocitos.",
        distractorProfile: "wrong_systemic_treatment",
        incorrectFeedback: "La toxicidad del hierro es mitocondrial celular, no lisis eritrocitaria masiva aislada."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa la intoxicación grave por hierro.\n\nLa clave no es el carbón activado.\nLa clave es:\nNiña con ingesta de vitaminas prenatales + vómito con sangre, diarrea, choque y acidosis + tabletas radiopacas = intoxicación grave por hierro: deferoxamina IV.\n\n¿Qué está ocurriendo realmente?\nLa niña presenta:\n- 3 años.\n- Ingesta de vitaminas prenatales.\n- Letargia.\n- Hematemesis y diarrea con sangre.\n- Choque.\n- Tabletas radiopacas en la radiografía.\n- Acidosis con anión gap alto.\n\nEsto corresponde a:\nIntoxicación grave por hierro.\n\nRecordemos el manejo:\n• El carbón no adsorbe el hierro.\n• Deferoxamina: quela el hierro libre.\n• Indicaciones: choque, acidosis, hierro mayor de 500 µg/dL.\n• Irrigación intestinal si hay tabletas.\n• Orina color vino con la deferoxamina.\n\nPor lo tanto:\nSe reanima y se da deferoxamina IV.\n\n¿Por qué la opción B es la respuesta correcta?\nEs el antídoto.\n\n¿Por qué fallan las otras opciones?\n- Opción A (carbón): no adsorbe el hierro.\n- Opción C (penicilamina o EDTA): no es el antídoto.\n- Opción D (exanguinotransfusión): no es la primera medida.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Intoxicación = carbón.\"\nPero el examen exige priorizar:\nEl tóxico.\nEl dato decisivo es:\nTabletas radiopacas de vitaminas prenatales.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reanimación.\n2. Radiografía.\n3. Hierro sérico.\n4. Deferoxamina.\n5. Irrigación.\n\nPerlas de examen\n✅ Radiopaco.\n✅ Sin carbón.\n✅ Deferoxamina.\n✅ Choque y acidosis.\n✅ Orina vino.\n\nReferencias\n• Goldfrank's Toxicologic Emergencies.\n• Ministerio de Salud de Colombia: Guías para el manejo de urgencias toxicológicas.\n• Nelson. Tratado de pediatría.",
    correctOptionId: "B",
    explanation: "El cuadro corresponde a Intoxicación Aguda por Hierro (Vitaminas prenatales, vómito/diarrea sanguinolenta, choque, acidosis). Un dato clave es que las tabletas de hierro son RADIOPACAS ('blancas' como monedas en la Rx). El carbón activado es completamente inútil para el hierro. El antídoto y quelante específico de primera línea es la Deferoxamina (Desferroxamina) IV, que atrapa el hierro circulante y lo excreta tiñendo clásicamente la orina de rojo (color 'vino tinto').\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., esta viñeta duele porque las pastillas de sulfato ferroso parecen dulces y las niñas se las tragan a puñados. El hierro en exceso es literalmente ácido corriendo por las venas. Perfora el estómago y luego apaga la respiración celular. Cuando veas las radiografías con 'moneditas' blancas adentro y la presión cayendo, saca las ampollas de Deferoxamina. Ese medicamento abrazará el hierro y lo mandará directo a la orina de la pequeña.",
    keyPoints: [
      "Cuando veas: Vómito sanguinolento + Pastillas Prenatales + Pastillas Radiopacas (Rx).",
      "Debes pensar en: Intoxicación por Hierro. Antídoto: Deferoxamina (Da orina color vino tinto).",
      "Tema: Toxicología / Metales Pesados."
    ]
  },
  {
    id: "umng-conv-2026-07-26-97",
    university: "UMNG",
    examArea: "TRAUMA / ORTOPEDIA",
    topic: "ORTOPEDIA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Mujer de 65 años llega con dolor en hombro derecho tras caída. El hombro presenta deformidad \"en charretera\" (aplanado). El brazo derecho está en ligera abducción y rotación externa rígida, imposible de aducir sin dolor. A la sensibilidad, la paciente no siente el roce en la cara lateral del hombro derecho (signo de la \"zona del parche militar\"). ¿Qué lesión nerviosa asociada, producto directo de esta dislocación articular, ha sufrido la paciente?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Lesión del nervio mediano.",
        distractorProfile: "wrong_nerve_arm",
        incorrectFeedback: "Viaja más medial, no se lesiona en esta luxación. Daña la pinza de los dedos."
      },
      {
        id: "B",
        label: "B",
        text: "Lesión del nervio axilar (circunflejo)."
      },
      {
        id: "C",
        label: "C",
        text: "Lesión del nervio musculocutáneo.",
        distractorProfile: "wrong_nerve_flexion",
        incorrectFeedback: "Afecta la flexión del codo."
      },
      {
        id: "D",
        label: "D",
        text: "Lesión del plexo braquial completo (lesión de Erb-Duchenne).",
        distractorProfile: "wrong_mechanism_erb",
        incorrectFeedback: "Requiere separar violentamente el cuello del hombro para arrancar el plexo (raíces C5-C6)."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ortopedia porque evalúa la luxación anterior de hombro.\n\nLa clave no es pensar en el nervio mediano.\nLa clave es:\nLuxación anterior de hombro (hombro en charretera, brazo en abducción y rotación externa) + pérdida de sensibilidad en la cara lateral del hombro = lesión del nervio axilar.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 65 años.\n- Caída.\n- Hombro aplanado.\n- Brazo en abducción y rotación externa.\n- Sin sensibilidad en la zona del parche militar.\n\nEsto corresponde a:\nLuxación anterior con lesión del nervio axilar.\n\nRecordemos la anatomía:\n• El nervio axilar rodea el cuello quirúrgico del húmero.\n• Inerva el deltoides y la piel lateral del hombro.\n• La luxación anterior lo estira.\n• Examinarlo antes y después de reducir.\n• En mayores de 40 años: buscar lesión del manguito rotador.\n\nPor lo tanto:\nSe documenta el nervio, se reduce y se reevalúa.\n\n¿Por qué la opción B es la respuesta correcta?\nNombra el nervio afectado.\n\n¿Por qué fallan las otras opciones?\n- Opción A (mediano): no corresponde a esa zona.\n- Opción C (musculocutáneo): antebrazo lateral.\n- Opción D (plexo completo): no corresponde.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Lesión del hombro = plexo braquial.\"\nPero el examen exige priorizar:\nLa zona de sensibilidad.\nEl dato decisivo es:\nZona del parche militar.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Examinar el nervio.\n2. Radiografía.\n3. Reducir.\n4. Reevaluar.\n5. Rehabilitar.\n\nPerlas de examen\n✅ Nervio axilar.\n✅ Parche militar.\n✅ Luxación anterior.\n✅ Examinar antes y después.\n✅ Manguito rotador en mayores.\n\nReferencias\n• Rockwood y Green. Fracturas en el adulto.\n• Campbell. Cirugía ortopédica.\n• Snell. Anatomía clínica.",
    correctOptionId: "B",
    explanation: "La deformidad en 'charretera' con el brazo en rotación externa fija es el sello clínico de la Luxación Anterior de Hombro. El nervio axilar (circunflejo) discurre directamente inferior a la articulación glenohumeral, por lo que es la estructura neurológica más frecuentemente dañada en esta luxación. Su lesión produce parálisis del músculo deltoides y anestesia de la piel suprayacente (la cara lateral del hombro, o 'zona del parche militar').\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el hombro es la articulación más fácil de zafar. Si se cayó apoyando la mano, la bola del hombro salió por la axila. Debajo del sobaco, el Nervio Axilar la estaba esperando y terminó aplastado. No le pidas a la señora que levante el brazo para evaluar el nervio, porque la matarás de dolor. Coge un alfiler y pínchale el 'botón del hombro' (la parte de afuera de la manga corta). Si no lo siente, el nervio está frito.",
    keyPoints: [
      "Cuando veas: Luxación Anterior Hombro (Rotación externa + Charretera) + Anestesia en cara lateral del hombro.",
      "Debes pensar en: Lesión del Nervio Axilar (Circunflejo).",
      "Tema: Ortopedia / Luxaciones Articulares."
    ]
  },
  {
    id: "umng-conv-2026-07-26-98",
    university: "UMNG",
    examArea: "GINECOLOGÍA Y OBSTETRICIA / URGENCIAS",
    topic: "GINECOLOGÍA Y OBSTETRICIA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Multípara de 35 años con amenorrea de 9 semanas y prueba de embarazo positiva. Consulta por sangrado vaginal abundante y cólico hipogástrico. Al examen: OCI (orificio cervical interno) PERMEABLEMENTE ABIERTO y sangrado activo. Ecografía transvaginal: \"útero aumentado, cavidad con escasos restos ecogénicos heterogéneos <10 mm, ausencia de saco o feto, ovarios normales\". De acuerdo a la clasificación clínica, ¿cuál es el diagnóstico preciso?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Amenaza de Aborto.",
        distractorProfile: "wrong_cervix_status",
        incorrectFeedback: "En la amenaza, el cérvix está CERRADO y el feto vivo íntegro in utero."
      },
      {
        id: "B",
        label: "B",
        text: "Aborto Inminente o en curso.",
        distractorProfile: "wrong_us_status",
        incorrectFeedback: "En el inminente, el cérvix está ABIERTO, pero el feto/saco sigue COMPLETO dentro de la cavidad."
      },
      {
        id: "C",
        label: "C",
        text: "Aborto Completo.",
        distractorProfile: "complete_abortion_mimic",
        incorrectFeedback: "En el completo, el cérvix vuelve a estar CERRADO y la ecografía muestra un endometrio lineal limpio sin restos."
      },
      {
        id: "D",
        label: "D",
        text: "Aborto Incompleto."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa la clasificación clínica del aborto según el cuello uterino y la ecografía.\n\nLa clave no es la cantidad de sangrado.\nLa clave es:\nCuello abierto + restos en la cavidad sin embrión = aborto incompleto.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Embarazo de 9 semanas.\n- Sangrado abundante y cólico.\n- Cuello uterino abierto.\n- Ecografía: útero con restos ecogénicos heterogéneos, sin saco ni embrión.\n\nEsto corresponde a:\nAborto incompleto.\n\nRecordemos la clasificación clínica del aborto:\n• Amenaza de aborto: sangrado, cuello cerrado, embrión vivo.\n• Aborto inevitable (en curso): cuello abierto con el saco todavía dentro del útero.\n• Aborto incompleto: cuello abierto, salió parte del contenido, quedan restos.\n• Aborto completo: cuello cerrado, útero vacío y endometrio delgado.\n• Aborto retenido (diferido): embrión sin vida, cuello cerrado, sin expulsión.\n\nPor lo tanto:\nSe evalúa la estabilidad hemodinámica y la hemoglobina, se tipifica (inmunoglobulina anti-D si es Rh negativo) y se evacúa el útero con misoprostol o con aspiración manual endouterina (AMEU), que es preferible al legrado cortante. Si hay sangrado abundante o inestabilidad, evacuación inmediata.\n\n¿Por qué la opción D es la respuesta correcta?\nHay expulsión parcial del contenido (no hay embrión ni saco), quedan restos y el cuello está abierto: eso define el aborto incompleto.\n\n¿Por qué fallan las otras opciones?\n- Opción A (amenaza): el cuello está cerrado y el embarazo sigue en curso.\n- Opción B (inevitable o en curso): el cuello está abierto, pero el saco o el embrión todavía están dentro del útero.\n- Opción C (completo): el cuello se cierra y el útero queda sin restos.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Si ya no hay embrión, el aborto está completo.\"\nPero el examen exige priorizar:\nLa presencia de restos y el estado del cuello.\nEl dato decisivo es:\nCuello abierto con restos en la cavidad.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Evaluar la estabilidad hemodinámica.\n2. Examinar el cuello uterino (abierto o cerrado).\n3. Ecografía: embrión, saco o restos.\n4. Clasificar el tipo de aborto.\n5. Incompleto: misoprostol o AMEU, más anti-D si es Rh negativo.\n\nPerlas de examen\n✅ El cuello abierto diferencia el aborto inevitable e incompleto de la amenaza.\n✅ La AMEU es el método preferido de evacuación en el primer trimestre.\n✅ Inmunoglobulina anti-D a toda mujer Rh negativo.\n✅ Fiebre con restos sugiere aborto séptico: antibióticos y evacuación.\n✅ El aborto completo no requiere evacuación.\n\nReferencias\n• Organización Mundial de la Salud: Abortion care guideline (2022).\n• Ministerio de Salud de Colombia: Protocolo de atención integral de la interrupción voluntaria del embarazo y del aborto incompleto.\n• Williams Obstetrics.",
    correctOptionId: "D",
    explanation: "El diagnóstico clínico-ecográfico se basa en dos pilares: Estado del cuello uterino y contenido ecográfico. En el Aborto Incompleto, la paciente ha expulsado la mayor parte del producto gestacional (ausencia de feto), pero quedan residuos placentarios o deciduas atrapados ('restos heterogéneos ecogénicos'). Debido a estos restos, el útero no puede contraerse del todo, manteniendo el cuello uterino ABIERTO y el sangrado persistente. Requiere manejo con Misoprostol o Legrado/AMEU para limpiar la cavidad.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el útero es un músculo: si hay algo que no sirve, hará contracciones y abrirá la puerta (cérvix dilatado) hasta escupirlo completo. Esta paciente expulsó el embrión en casa, pero se le quedó un pedazo de placenta del tamaño de un fríjol atrapado. Como quedó eso atrapado, el útero no se puede cerrar. Llévala a sala, hazle un AMEU, bota ese frijolito y en 10 minutos su útero se contraerá y dejará de sangrar.",
    keyPoints: [
      "Cuando veas: Sangrado + Cérvix ABIERTO + Eco con 'restos ecogénicos' (sin feto completo).",
      "Debes pensar en: Aborto Incompleto. Tratamiento: Limpieza uterina (Misoprostol / AMEU).",
      "Tema: Obstetricia / Hemorragias del Primer Trimestre."
    ]
  },
  {
    id: "umng-conv-2026-07-26-99",
    university: "UMNG",
    examArea: "NEUROLOGÍA / URGENCIAS",
    topic: "NEUROLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Hombre de 25 años acude por debilidad de inicio insidioso en extremidades inferiores desde hace 4 días. El cuadro progresó de forma \"ascendente\" (pies, rodillas, muslos). Es incapaz de caminar. Refiere diarrea severa hace 3 semanas de la cual se recuperó. Al examen: Fuerza muscular 2/5 en MMII y 4/5 en MMSS (simétrica). Reflejos patelares y aquilianos ABSOLUTAMENTE AUSENTES (arreflexia bilateral). Sin compromiso de esfínteres. ¿Qué hallazgo patognomónico espera encontrar al analizar el líquido cefalorraquídeo (LCR) obtenido en la segunda semana de evolución?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Presencia de bandas oligoclonales de inmunoglobulinas clase IgG exclusivas del LCR.",
        distractorProfile: "ms_mimic",
        incorrectFeedback: "Este es el hallazgo de Esclerosis Múltiple (da debilidad asimétrica e hiperreflexia, por ser de vía piramidal central)."
      },
      {
        id: "B",
        label: "B",
        text: "Disociación albúmino-citológica (Niveles altos de proteínas en LCR sin aumento celular o leucocitos normales)."
      },
      {
        id: "C",
        label: "C",
        text: "Disminución severa de la glucosa (hipoglucorraquia) asociada a predominio mononuclear masivo.",
        distractorProfile: "meningitis_mimic",
        incorrectFeedback: "Perfil de Meningitis Tuberculosa o micótica, no de neuropatía desmielinizante inmunomediada."
      },
      {
        id: "D",
        label: "D",
        text: "LCR francamente sanguinolento en los 3 tubos de recolección de muestra.",
        distractorProfile: "sah_mimic",
        incorrectFeedback: "Sello de la Hemorragia Subaracnoidea."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurología porque evalúa el hallazgo característico del LCR en el síndrome de Guillain-Barré.\n\nLa clave no es buscar una infección en el LCR.\nLa clave es:\nParálisis ascendente simétrica y arrefléxica tras una diarrea = Guillain-Barré; en el LCR, proteínas altas con células normales (disociación albúmino-citológica).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 25 años.\n- Diarrea hace 3 semanas.\n- Debilidad ascendente y simétrica de 4 días.\n- Mayor debilidad en las piernas que en los brazos.\n- Arreflexia.\n- Sin compromiso de esfínteres.\n\nEsto corresponde a:\nSíndrome de Guillain-Barré (polirradiculoneuropatía desmielinizante inflamatoria aguda).\n\nRecordemos la fisiopatología:\n• Una infección previa (Campylobacter jejuni, citomegalovirus, Zika, influenza) desencadena anticuerpos que atacan los nervios periféricos (mimetismo molecular).\n• Se daña la mielina o el axón de las raíces y los nervios.\n• La inflamación de las raíces aumenta las proteínas del LCR, sin aumento de las células.\n• Las proteínas suben a partir de la primera semana; al inicio el LCR puede ser normal.\n\nPor lo tanto:\nSe confirma con LCR (disociación albúmino-citológica) y estudios de conducción nerviosa. Se vigila la función respiratoria (capacidad vital) y la disautonomía, y se trata con inmunoglobulina IV o plasmaféresis en las primeras 2 semanas. Los corticoides no se usan.\n\n¿Por qué la opción B es la respuesta correcta?\nLa disociación albúmino-citológica (proteínas elevadas con leucocitos normales) es el hallazgo característico del Guillain-Barré en el LCR.\n\n¿Por qué fallan las otras opciones?\n- Opción A (bandas oligoclonales): son típicas de la esclerosis múltiple, que es una enfermedad del sistema nervioso central con hiperreflexia.\n- Opción C (glucosa baja con mononucleares): sugiere meningitis tuberculosa o por hongos.\n- Opción D (LCR con sangre en los tres tubos): sugiere hemorragia subaracnoidea.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Si el LCR es normal en la primera semana, no es Guillain-Barré.\"\nPero el examen exige priorizar:\nEl momento en que se toma el LCR.\nEl dato decisivo es:\nLCR tomado en la segunda semana, cuando las proteínas ya están elevadas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar Guillain-Barré ante debilidad ascendente, simétrica y arrefléxica.\n2. Medir la capacidad vital y vigilar la disautonomía.\n3. Punción lumbar: disociación albúmino-citológica.\n4. Electromiografía y velocidades de conducción.\n5. Inmunoglobulina IV o plasmaféresis.\n\nPerlas de examen\n✅ El antecedente infeccioso más clásico es Campylobacter jejuni.\n✅ LCR: proteínas altas con menos de 10 células.\n✅ Capacidad vital menor de 20 mL/kg: considerar intubación.\n✅ Los corticoides no sirven en el Guillain-Barré.\n✅ Síndrome de Miller Fisher: oftalmoplejía, ataxia y arreflexia (anticuerpos anti-GQ1b).\n\nReferencias\n• Leonhard SE, et al. Diagnosis and management of Guillain-Barré syndrome in ten steps. Nat Rev Neurol (2019).\n• European Academy of Neurology / Peripheral Nerve Society: Guideline on Guillain-Barré syndrome (2023).\n• Adams y Victor. Principios de neurología.",
    correctOptionId: "B",
    explanation: "El cuadro de parálisis simétrica ascendente arrefléxica posterior a una infección gastrointestinal (Campylobacter jejuni) es el sello de presentación del Síndrome de Guillain-Barré. El ataque inmunomediado destruye la mielina periférica. El diagnóstico confirmatorio en el LCR (generalmente evidente tras la primera semana) es la Disociación Albúmino-Citológica: debido al daño de barrera y la inflamación de raíces, las PROTEÍNAS están muy elevadas, pero al no ser un proceso puramente infeccioso del LCR, las CÉLULAS son escasas o normales (< 5 cel/mm3).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., los anticuerpos que fabricó para matar la bacteria de la diarrea, se confundieron de objetivo. Como la bacteria se parece a la mielina de sus nervios (Mimetismo molecular), se están comiendo el cableado de sus piernas. La parálisis sube. Si no lo paras, el diafragma fallará y se asfixiará. Requiere Inmunoglobulina IV (IGIV) o plasmaféresis urgente.",
    keyPoints: [
      "Cuando veas: Parálisis Flácida Ascendente + Arreflexia + Infección GI/Viral previa.",
      "Debes pensar en: Síndrome Guillain-Barré. LCR: Disociación Albúmino-Citológica (Proteínas Altas / Células Normales).",
      "Tema: Neurología / Trastornos Desmielinizantes Periféricos."
    ]
  },
  {
    id: "umng-conv-2026-07-26-100",
    university: "UMNG",
    examArea: "CARDIOLOGÍA / URGENCIAS",
    topic: "CARDIOLOGÍA",
    difficulty: "hard",
    tags: ["umng", "convocatoria", "2026_07_26"],
    statement: "Un paciente de 55 años, tabaquista pesado, llega a urgencias de primer nivel en zona rural por dolor opresivo retroesternal asfixiante de 45 MINUTOS de evolución. El ECG inicial muestra un supradesnivel del ST de 4 mm en V1, V2, V3 y V4. Usted NO cuenta con laboratorio de hemodinámica (cateterismo), y el hospital terciario más cercano con capacidad de Angioplastia se encuentra a 4 HORAS de viaje por carretera. Ante este escenario logístico, ¿cuál es el manejo terapéutico farmacológico INMEDIATO e imperativo según las guías mundiales de reperfusión?",
    options: [
      {
        id: "A",
        label: "A",
        text: "Iniciar Aspirina, Clopidogrel, Heparina y despachar la ambulancia INMEDIATAMENTE hacia el hospital de tercer nivel para que realicen la angioplastia allí.",
        distractorProfile: "fatal_transfer_delay",
        incorrectFeedback: "Si la angioplastia tomará MÁS de 120 minutos en realizarse, trasladar sin trombolizar condenará al miocardio a necrosis total irreversible."
      },
      {
        id: "B",
        label: "B",
        text: "Administrar Fibrinolíticos sistémicos (Trombólisis con Alteplasa o Tenecteplasa) inmediatamente en la sala de urgencias rurales."
      },
      {
        id: "C",
        label: "C",
        text: "Iniciar morfina y oxígeno a alto flujo y esperar a que el dolor ceda antes de someterlo a un viaje de 4 horas.",
        distractorProfile: "fatal_expectant_management",
        incorrectFeedback: "Dar analgésicos para un infarto STEMI sin abrir la arteria ocluida garantiza insuficiencia cardiaca severa o muerte por arritmia."
      },
      {
        id: "D",
        label: "D",
        text: "Realizar monitorización Holter por 24 horas e iniciar betabloqueadores agresivos para estabilizar la placa.",
        distractorProfile: "wrong_preventive_focus",
        incorrectFeedback: "Los betabloqueadores no lisan un trombo agudo 100% oclusivo."
      }
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cardiología porque evalúa la fibrinólisis en zonas rurales.\n\nLa clave no es el traslado sin reperfusión.\nLa clave es:\nInfarto con elevación del ST de 45 minutos sin angioplastia en menos de 120 minutos (traslado de 4 horas) = fibrinólisis inmediata en el sitio.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 55 años, fumador.\n- Dolor de 45 minutos.\n- ST elevado de V1 a V4.\n- Hospital rural sin hemodinamia.\n- Traslado de 4 horas.\n\nEsto corresponde a:\nInfarto anterior con indicación de fibrinólisis.\n\nRecordemos la estrategia:\n• Angioplastia si es posible en menos de 120 minutos.\n• Si no: fibrinólisis en menos de 10 minutos.\n• Mayor beneficio en las primeras horas.\n• Luego traslado para angiografía.\n\nPor lo tanto:\nSe da fibrinólisis con antiagregación y anticoagulación y se traslada.\n\n¿Por qué la opción B es la respuesta correcta?\nReperfunde a tiempo.\n\n¿Por qué fallan las otras opciones?\n- Opción A (traslado sin fibrinólisis): retrasa la reperfusión 4 horas.\n- Opción C (esperar): pierde miocardio.\n- Opción D (Holter): no corresponde.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"La angioplastia es mejor.\"\nPero el examen exige priorizar:\nEl tiempo.\nEl dato decisivo es:\n4 horas de traslado.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. ECG.\n2. Calcular tiempo.\n3. Fibrinólisis.\n4. Traslado.\n5. Angiografía.\n\nPerlas de examen\n✅ Más de 120 minutos: fibrinólisis.\n✅ Puerta-aguja de 10 minutos.\n✅ Primeras horas: más beneficio.\n✅ Traslado después.\n✅ Rescate si falla.\n\nReferencias\n• ESC Guidelines for the management of acute coronary syndromes (2023).\n• ACC/AHA Guideline for the Management of STEMI (2013).\n• Braunwald. Tratado de cardiología.",
    correctOptionId: "B",
    explanation: "El paciente cursa con un Infarto Agudo de Miocardio con Elevación del ST (IAMCEST) Anterior extenso. Las guías de Reperfusión (AHA/ESC) son matemáticas: Si el tiempo previsto desde el primer contacto médico hasta pasar la guía de angioplastia primaria es MENOR a 120 minutos, se traslada a cateterismo. Si es MAYOR A 120 MINUTOS (aquí son 4 horas), la terapia OBLIGATORIA e inmediata es la TROMBÓLISIS (Fibrinolíticos: Tenecteplasa, Alteplasa) en el hospital de origen (Tiempo Puerta-Aguja < 30 min). Luego de lisar el coágulo químicamente, sí se remite al paciente para estrategia fármaco-invasiva.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., ¡llegaste al final! Imagina esa pared anterior del corazón clamando por oxígeno porque un coágulo tapó la 'viuda roja' (Descendente Anterior). Todo el mundo cree que el Stent es el Rey, pero el TIEMPO ES MÚSCULO. Una trombólisis hecha rápido es infinitamente superior a una angioplastia hecha 4 horas tarde cuando ya hay tejido muerto. Si pasas Alteplasa IV, el medicamento viaja como camión de demolición directo a la coronaria. En 15 min el dolor cede y el ST baja. ¡Felicidades! Acabas de salvar tu primer corazón y ganaste la plaza UMNG.",
    keyPoints: [
      "Cuando veas: IAM con Elevación del ST + Traslado a Angioplastia > 120 Minutos.",
      "Debes pensar en: Trombólisis endovenosa (Fibrinolíticos) INMEDIATA en el hospital de origen. Nunca retrasar la reperfusión por un viaje largo.",
      "Tema: Cardiología / Síndrome Coronario Agudo."
    ]
  }
];
