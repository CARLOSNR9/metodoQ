import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UMNG — Edición #3 (Simulacro 3) · Preguntas #21–#30.
 */
export const UMNG_CONV_ED3_21_30_QUESTIONS: TrainingQuestion[] = [
  {
    "id": "umng-conv-ed3-21",
    "university": "UMNG",
    "examArea": "GINECOLOGÍA Y OBSTETRICIA",
    "topic": "INFECTOLOGÍA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Una mujer de 28 años se encuentra en su séptimo día de postoperatorio de una cesárea de urgencia. Ingresó hace 4 días por un cuadro de fiebre y loquios fétidos, diagnosticándose Endometritis Puerperal. Se inició tratamiento con Clindamicina y Gentamicina intravenosas. A pesar de llevar 96 horas de antibiótico adecuado a dosis plenas, la paciente persiste con \"picos\" febriles diarios en aguja que alcanzan los 39.5°C, intercalados con periodos de apirexia. Al examen físico actual, el útero ya está involucionado y no es doloroso a la palpación, los loquios no huelen mal y la paciente luce sorprendentemente bien entre los picos de fiebre. El urocultivo es negativo y la herida quirúrgica está sana. ¿Cuál es la complicación que explica esta fiebre refractaria y cuál es la terapia farmacológica a añadir?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Absceso pélvico profundo / Cambiar el antibiótico a Meropenem + Vancomicina.",
        "incorrectFeedback": "Un absceso pélvico no resuelto mantendría a la paciente con dolor severo continuo, tacto vaginal exquisitamente doloroso y aspecto tóxico, no \"luciendo bien\" entre los picos de fiebre. Cambiar a carbapenémicos a ciegas es un error de proa a popa."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Tromboflebitis pélvica séptica / Adicionar Heparina de Bajo Peso Molecular (Anticoagulación)."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Fiebre medicamentosa por Clindamicina / Suspender antibióticos y observar.",
        "incorrectFeedback": "La fiebre medicamentosa es un diagnóstico de exclusión extrema, no la primera sospecha en una puérpera con antecedente de infección franca."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Retención de restos placentarios focales / Legrado instrumental bajo anestesia.",
        "incorrectFeedback": "Si hubiera restos placentarios, el útero seguiría grande, subinvolucionado, sangrando y doliendo (no habría mejoría semiológica uterina)."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa la fiebre que no responde a los antibióticos después de una cesárea.\n\nLa clave no es cambiar el antibiótico.\nLa clave es:\nPuérpera con endometritis tratada + fiebre en picos que persiste más de 72 horas + útero sano y buen estado entre los picos = tromboflebitis pélvica séptica: añadir anticoagulación.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 7 días después de una cesárea de urgencia.\n- Endometritis tratada con clindamicina y gentamicina.\n- 96 horas de antibiótico con picos de fiebre de 39,5 °C.\n- Útero involucionado y no doloroso.\n- Loquios normales.\n- Buen estado entre los picos.\n- Urocultivo y herida sin problemas.\n\nEsto corresponde a:\nTromboflebitis pélvica séptica.\n\nRecordemos la fisiopatología:\n• El embarazo y el posparto aumentan la coagulación.\n• La infección del útero inflama las venas pélvicas (sobre todo la ovárica).\n• Se forman trombos infectados.\n• La fiebre persiste a pesar del antibiótico.\n• Es un diagnóstico de exclusión.\n• La TC o la resonancia pueden mostrar el trombo, pero a veces son normales.\n\nPor lo tanto:\nSe continúan los antibióticos y se añade anticoagulación (heparina de bajo peso molecular o no fraccionada). La fiebre suele ceder en 48-72 horas. Se descarta un absceso con imagen.\n\n¿Por qué la opción B es la respuesta correcta?\nLa fiebre en picos con útero sano a pesar del antibiótico es típica de la tromboflebitis pélvica séptica, que responde a la anticoagulación.\n\n¿Por qué fallan las otras opciones?\n- Opción A (absceso pélvico): habría dolor y aspecto tóxico.\n- Opción C (fiebre por medicamentos): es un diagnóstico de exclusión remoto.\n- Opción D (restos placentarios): el útero estaría grande, doloroso y sangrando.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Fiebre que persiste = antibiótico más fuerte.\"\nPero el examen exige priorizar:\nEl buen estado entre los picos y el útero sano.\nEl dato decisivo es:\nFiebre en picos tras 96 horas de antibiótico adecuado.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Fiebre posparto que persiste: buscar absceso, herida, orina y mamas.\n2. Imagen pélvica.\n3. Sin otra causa: tromboflebitis pélvica séptica.\n4. Añadir anticoagulación.\n5. Mantener los antibióticos.\n\nPerlas de examen\n✅ Fiebre en picos con buen estado general.\n✅ Vena más afectada: ovárica (más la derecha).\n✅ Diagnóstico de exclusión.\n✅ Tratamiento: anticoagulación + antibióticos.\n✅ Más frecuente tras cesárea.\n\nReferencias\n• ACOG: Clinical guidance on postpartum infections.\n• Williams. Obstetricia.\n• Ministerio de Salud de Colombia: Guía de práctica clínica de infecciones del puerperio.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Tromboflebitis Pélvica Séptica.\n\nDato decisivo: Fiebre \"en agujas\" persistente a pesar de >72 horas de antibiótico óptimo (Clindamicina/Gentamicina) + Examen físico normalizado (el útero ya no duele ni huele) + Paciente que luce \"muy bien\" a pesar de la fiebre altísima.\n\nPrincipio clínico evaluado: La fisiopatología de la tríada de Virchow en el puerperio: infección + estasis venoso pélvico, generando un trombo infectado.\n\nLa Tromboflebitis Pélvica Séptica ocurre cuando la infección de la endometritis migra hacia las venas pélvicas (típicamente la vena ovárica), formando un coágulo (trombo) infectado con bacterias. Los antibióticos no logran penetrar la masa del coágulo, por lo que las bacterias siguen lanzando toxinas a la sangre (picos febriles en aguja). La paciente luce bien porque la endometritis en sí ya se curó, pero el trombo sigue ahí. El diagnóstico es clínico (o por TAC pélvico/Resonancia si es la vena ovárica, aunque frecuentemente no se ve). El tratamiento empírico OBLIGATORIO es mantener los antibióticos y AGREGAR Anticoagulación Plena (Heparina). La heparina disuelve el coágulo, permitiendo que el antibiótico extermine las bacterias. La fiebre cae mágicamente en 24-48 horas tras iniciar la heparina.\n\n**Trampa del examen:** La escalada ansiosa de antibióticos: El residente asustado ve que la fiebre no cede al 4to día y cree que es una \"superbacteria mutante\". Decide escalar a Piperacilina-Tazobactam o Meropenem. La UMNG te evaluará esto: el problema no es que la bacteria sea resistente, el problema es que el antibiótico no llega al centro del coágulo.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., este es el clásico caso de la paciente que te frustra en la revista de hospitalización. Le pones la artillería pesada de antibióticos, la barriga ya no le duele, pero todas las tardes a las 5:00 PM te hace una fiebre de 39.5°C temblando, y a las 8:00 PM está cenando tranquila. Ese es el \"pulso\" de un coágulo escondido en las venas de sus ovarios soltando lluvias de bacterias. No te asustes ni llames al infectólogo para pedir antibióticos de millón de pesos. Cuelga una infusión de Heparina. La heparina \"derrite\" la armadura del coágulo y el antibiótico que ya le tienes puesto hace el resto del trabajo.",
    "keyPoints": [
      "Puérpera tratada por Endometritis + Fiebre que NO CEDE a las 72h de antibióticos + Útero NO doloroso = Tromboflebitis Pélvica Séptica.",
      "Tratamiento innegociable: Antibiótico + HEPARINA (Anticoagulación)."
    ]
  },
  {
    "id": "umng-conv-ed3-22",
    "university": "UMNG",
    "examArea": "PEDIATRÍA",
    "topic": "NEFROLOGÍA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un niño de 4 años es llevado a la consulta externa por su madre, quien refiere que hace dos semanas notó que el niño amanecía con los \"párpados hinchados\", pero hoy el niño está severamente inflamado en todo el cuerpo, con edema en abdomen (ascitis) y escroto. Al examen físico, PA 90/60 mmHg (Normotenso). El niño no ha presentado hematuria visible y no tiene antecedentes de faringitis. En los laboratorios urgentes: Albúmina sérica de 1.8 g/dL (muy baja), Colesterol total de 350 mg/dL. El parcial de orina reporta Proteinuria masiva (++++ o > 40 mg/m2/h), sin eritrocitos. ¿Cuál es el paso conductual de elección para este niño según los protocolos de nefrología pediátrica?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Solicitar Biopsia Renal percutánea urgente para confirmar el diagnóstico histológico antes de iniciar tratamiento.",
        "incorrectFeedback": "En ADULTOS, todo síndrome nefrótico nuevo se biopsia. En NIÑOS (de 1 a 10 años) con presentación clásica, está PROHIBIDO hacer biopsia de entrada. La probabilidad de que sea Enfermedad de Cambios Mínimos es superior al 85%. Someter a un niño al riesgo de un sangrado renal por aguja sin haberle dado la oportunidad del tratamiento empírico es mala praxis. (La biopsia SÓLO se hace si es menor de 1 año, mayor de 10, si hay hematuria/hipertensión marcada, o si NO responde a los esteroides después de "
      },
      {
        "id": "B",
        "label": "B",
        "text": "Iniciar Corticosteroides sistémicos (Prednisolona o Prednisona oral) de forma empírica por 4 a 6 semanas."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Administrar Furosemida intravenosa a altas dosis y restringir las proteínas en la dieta al mínimo.",
        "incorrectFeedback": "El uso de diuréticos de asa (Furosemida) debe ser extremadamente cauteloso. A pesar de estar hinchado (anasarca), el niño tiene depleción de volumen intravascular porque el agua se salió a los tejidos al no haber albúmina (Presión oncótica baja). Si le das Furosemida fuerte a ciegas, puedes chocar al niño y causarle una Falla Renal Aguda o precipitar una trombosis."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Iniciar tratamiento con Ciclofosfamida o Tacrolimus debido a la severidad del anasarca.",
        "incorrectFeedback": "Los inmunosupresores fuertes son de segunda línea, reservados para niños \"Corticodependientes\" o \"Corticorresistentes\"."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de nefrología pediátrica porque evalúa el síndrome nefrótico en niños.\n\nLa clave no es la biopsia de entrada.\nLa clave es:\nNiño de 1 a 10 años con síndrome nefrótico típico (edema, proteinuria masiva, albúmina baja, sin hematuria ni hipertensión) = enfermedad de cambios mínimos: corticoides empíricos sin biopsia.\n\n¿Qué está ocurriendo realmente?\nEl niño presenta:\n- 4 años con edema de párpados que avanza a anasarca.\n- Ascitis y edema escrotal.\n- Presión normal.\n- Sin hematuria ni faringitis previa.\n- Albúmina de 1,8 y colesterol de 350.\n- Proteinuria masiva sin glóbulos rojos.\n\nEsto corresponde a:\nSíndrome nefrótico idiopático, probablemente enfermedad de cambios mínimos.\n\nRecordemos la enfermedad:\n• Síndrome nefrótico: proteinuria masiva, albúmina baja, edema e hiperlipidemia.\n• En niños, la causa más frecuente es la enfermedad de cambios mínimos.\n• Responde a corticoides en la gran mayoría.\n• La biopsia se reserva para casos atípicos: menor de 1 año o mayor de 10-12, hematuria, hipertensión, falla renal, complemento bajo o falta de respuesta a corticoides.\n• Complicaciones: infecciones (peritonitis por neumococo) y trombosis.\n\nPor lo tanto:\nSe inicia prednisolona 60 mg/m² al día por 4-6 semanas y luego en días alternos con reducción. Se restringe la sal, se vigila el volumen y se usan diuréticos con cuidado. Se vigilan las infecciones y la trombosis.\n\n¿Por qué la opción B es la respuesta correcta?\nEn el niño con presentación típica, la respuesta a los corticoides confirma el diagnóstico y evita una biopsia innecesaria.\n\n¿Por qué fallan las otras opciones?\n- Opción A (biopsia urgente): no está indicada en la presentación típica del niño.\n- Opción C (furosemida en dosis altas y restricción de proteínas): el niño puede tener hipovolemia y la restricción de proteínas no está indicada.\n- Opción D (ciclofosfamida o tacrolimus): son de segunda línea.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Síndrome nefrótico = biopsia renal.\"\nPero el examen exige priorizar:\nLa edad y la presentación típica.\nEl dato decisivo es:\nNiño de 4 años con nefrótico puro sin hematuria ni hipertensión.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Confirmar el síndrome nefrótico.\n2. Buscar datos atípicos.\n3. Típico: corticoides empíricos.\n4. Vigilar respuesta, infecciones y trombosis.\n5. Biopsia si no responde.\n\nPerlas de examen\n✅ Niños: enfermedad de cambios mínimos.\n✅ Tratamiento: prednisolona.\n✅ No biopsiar de entrada en el niño típico.\n✅ Adultos: biopsia siempre.\n✅ Riesgo de peritonitis por neumococo.\n\nReferencias\n• KDIGO Clinical Practice Guideline for the Management of Glomerular Diseases (2021).\n• IPNA Clinical Practice Recommendations for the Diagnosis and Management of Children with Steroid-Sensitive Nephrotic Syndrome (2022).\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Síndrome Nefrótico Idiopático (casi con seguridad por Enfermedad de Cambios Mínimos).\n\nDato decisivo: Niño entre 2 y 8 años + Edema masivo (anasarca) + Proteinuria nefrótica + Albúmina baja + Normotensión y Sin Hematuria (esto descarta un síndrome nefrítico).\n\nPrincipio clínico evaluado: El dogma pediátrico: La Enfermedad de Cambios Mínimos es la causa en >80% de los niños, y su tratamiento es empírico, sin necesidad de invadir al paciente.\n\nEl tratamiento estándar de ORO es iniciar de inmediato Corticosteroides (Prednisolona a 2 mg/kg/día o 60 mg/m2/día). La enfermedad de Cambios Mínimos es exquisitamente sensible a los esteroides (el 90% de los niños \"apaga\" la fuga de proteínas y orina todo el edema en 2 a 3 semanas). Se mantiene por 4 a 6 semanas diarios y luego se desmonta lentamente.\n\n**Trampa del examen:** La tiranía de la biopsia: Volvemos a la trampa oncológica/nefrológica de los adultos. El que atiende adultos quiere biopsiar todo. El pediatra no. Niño hinchado que bota espuma por la orina = Cambios Mínimos = Esteroides directos.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., los podocitos de este niño (los tentáculos del filtro del riñón) se retrajeron por culpa de unas citoquinas que su sistema inmune está botando. El filtro perdió la barrera de carga eléctrica y la albúmina se está escapando por la orina como si no hubiera un mañana. Al quedarse sin albúmina, el agua se le salió de las venas y se le fue al escroto, a los párpados y al abdomen. No lo pinches con una aguja de biopsia; no vas a ver nada en el microscopio de luz (por eso se llama \"Cambios Mínimos\"). Solo la microscopía electrónica vería el defecto. Pégale un frenazo al sistema inmune con una dosis alta de Prednisona y verás cómo el niño hace \"pis\" como una manguera en la segunda semana, desinflándose por completo.",
    "keyPoints": [
      "Síndrome Nefrótico en NIÑO (2 a 10 años) = Enfermedad de Cambios Mínimos.",
      "Tratamiento inicial: Corticosteroides empíricos (Prednisolona).",
      "NO HACER BIOPSIA RENAL a menos que sea Corticorresistente, atípico, o la edad no encaje (<1 o >10 años)."
    ]
  },
  {
    "id": "umng-conv-ed3-23",
    "university": "UMNG",
    "examArea": "TRAUMA",
    "topic": "CIRUGÍA DE TÓRAX",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un paciente de 35 años ingresa con un trauma cerrado de tórax severo tras ser aplastado por el chasis de un automóvil. Al ingreso, el paciente cursa con enfisema subcutáneo masivo que se extiende desde el cuello hasta el abdomen. Presenta gran dificultad respiratoria, por lo que se procede a la intubación orotraqueal. La radiografía de tórax revela un neumotórax derecho gigante y un neumomediastino. El médico de turno inserta un tubo de tórax derecho conectado a trampa de agua (Pleurovac). Inmediatamente, se observa un burbujeo masivo, continuo y a borbotones en la cámara de agua, pero a pesar del tubo y de aplicar succión de -20 cmH2O, el pulmón derecho NO logra re-expandirse en absoluto en la placa de control, y el paciente ventila muy pobremente. ¿Cuál es el diagnóstico más probable que explica esta fuga aérea masiva y refractaria?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Ruptura esofágica traumática (Síndrome de Boerhaave).",
        "incorrectFeedback": "La ruptura de esófago daría neumomediastino y derrame pleural (líquido alimentario/ácido en el tórax), pero no un escape de aire bronquial masivo inagotable que impida la expansión mecánica del pulmón al succionar."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Laceración de la arteria pulmonar principal.",
        "incorrectFeedback": "La ruptura de la arteria pulmonar daría un Hemotórax masivo (sangre, mucha sangre) y choque hipovolémico exanguinante instantáneo, no un burbujeo masivo de aire puro."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Lesión o Ruptura Traqueobronquial (Desgarro de bronquio principal)."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Neumotórax a tensión bilateral oculto.",
        "incorrectFeedback": "Un neumotórax contralateral no impediría que el pulmón ipsilateral se expanda si la pleura derecha ya está drenada, y no genera el burbujeo continuo masivo."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de trauma porque evalúa la ruptura traqueobronquial.\n\nLa clave no es pensar en esófago.\nLa clave es:\nNeumotórax con fuga de aire masiva y pulmón que no se expande a pesar del tubo = lesión traqueobronquial: broncoscopia y cirugía.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Aplastamiento del tórax.\n- Enfisema subcutáneo masivo.\n- Neumotórax derecho y neumomediastino.\n- Burbujeo continuo.\n- Pulmón que no se expande.\n\nEsto corresponde a:\nRuptura de un bronquio principal.\n\nRecordemos la enfermedad:\n• El aire sale por el bronquio roto.\n• El tubo no puede reexpandir el pulmón.\n• Diagnóstico: broncoscopia.\n• Puede requerir un segundo tubo e intubación selectiva.\n• Tratamiento: reparación quirúrgica.\n\nPor lo tanto:\nSe hace broncoscopia y cirugía.\n\n¿Por qué la opción C es la respuesta correcta?\nExplica la fuga refractaria.\n\n¿Por qué fallan las otras opciones?\n- Opción A (esófago): mediastinitis.\n- Opción B (arteria pulmonar): sangrado.\n- Opción D (bilateral): no explica.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Tubo puesto = problema resuelto.\"\nPero el examen exige priorizar:\nLa fuga persistente.\nEl dato decisivo es:\nPulmón que no se expande.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Tubo.\n2. Sospechar.\n3. Broncoscopia.\n4. Intubación selectiva.\n5. Cirugía.\n\nPerlas de examen\n✅ Fuga masiva.\n✅ Pulmón no se expande.\n✅ Broncoscopia.\n✅ Enfisema.\n✅ Cirugía.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición.\n• Feliciano, Mattox y Moore. Trauma.\n• Sabiston. Tratado de cirugía.",
    "correctOptionId": "C",
    "explanation": "Enfermedad sospechada: Trauma de vía aérea mayor (Lesión Traqueobronquial).\n\nDato decisivo: Neumotórax + Tubo de tórax que burbujea masivamente y de forma constante + Falla en la reexpansión del pulmón a pesar de la succión.\n\nPrincipio clínico evaluado: La fisiología de los gradientes de presión pleurales. Un tubo no puede inflar el pulmón si el aire que mete el ventilador se escapa instantáneamente por un hueco gigante en el bronquio directamente hacia la pleura.\n\nLas fuerzas de cizallamiento aplastantes (tórax comprimido contra la columna con la glotis cerrada) rompen los bronquios principales, típicamente a 2 cm de la Carina. Al romperse el tubo principal que lleva el aire, todo el aire que la máquina de anestesia inyecta se va derecho a la cavidad pleural y al tejido subcutáneo. Al poner el tubo de tórax, el aire simplemente entra por el tubo endotraqueal, sale por el roto del bronquio y se va directo al frasco del Pleurovac (Fístula broncopleural de alto débito). El pulmón nunca se infla porque el aire no llega a los alvéolos; \"toma un atajo\". El diagnóstico se confirma con Broncoscopia urgente y el tratamiento es Toracotomía inmediata para suturar el bronquio, y a veces avanzar el tubo endotraqueal selectivamente al pulmón sano para ventilar un solo lado mientras se repara.\n\n**Trampa del examen:** Poner otro tubo: Ante un pulmón que no se expande y burbujea, el interno novato asume: \"el tubo quedó mal puesto o quedó pequeño, pongámosle un segundo tubo\". Trampa letal. Un burbujeo continuo que no expande el pulmón es grito de vía aérea rota. Un segundo tubo no lo solucionará.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., imagina que tratas de inflar un globo, pero la boquilla de entrada tiene un tajo gigante en el medio. Todo el aire que soplas se escapa por la abertura antes de llegar al globo. Esa es la fisiopatología. Tu ventilador le mete 500 cc de aire al paciente, y los mismos 500 cc salen haciendo burbujas gigantes en la trampa de agua del piso, sin haber tocado un solo alvéolo. El paciente se va a morir asfixiado aunque esté intubado. Tienes que bajar la fibra óptica (Broncoscopio), mirar el hueco en el bronquio, avanzar el tubo más allá del hueco para ventilar el otro pulmón y llevarlo corriendo para que el cirujano de tórax suture la grieta.",
    "keyPoints": [
      "Tubo de tórax que burbujea incesantemente + Pulmón que NO SE EXPANDE (o cae en atelectasia recurrente) = Ruptura Traqueobronquial (Desgarro de bronquio principal).",
      "Herramienta diagnóstica de Oro: Broncoscopia flexible/rígida."
    ]
  },
  {
    "id": "umng-conv-ed3-24",
    "university": "UMNG",
    "examArea": "HEMATOLOGÍA",
    "topic": "MEDICINA INTENSIVA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un paciente de 65 años se encuentra en su sexto día de hospitalización en la UCI tras una compleja cirugía de revascularización coronaria. Desde su ingreso, ha estado recibiendo Heparina No Fraccionada en infusión continua para prevención y manejo profiláctico. Hoy, la enfermera nota que la pierna derecha del paciente está fría, pálida y sin pulsos (isquemia arterial aguda nueva). Usted revisa los laboratorios de hoy y nota un descenso dramático en el recuento de plaquetas: pasaron de 250.000 (basal al ingreso) a 45.000 cél/mm³ en la mañana de hoy. No hay signos de sangrado por ningún sitio. Ante el diagnóstico de Trombocitopenia Inducida por Heparina (TIH) tipo 2, ¿cuál es la conducta INMEDIATA de tratamiento obligatoria?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Suspender la heparina y transfundir de urgencia un pool de plaquetas para revertir la trombocitopenia profunda.",
        "incorrectFeedback": "ERROR MORTAL 1. La TIH tipo 2 no es un problema de sangrado (el paciente no sangra), es un problema de TROMBOSIS. Los anticuerpos activan salvajemente a las plaquetas, las cuales se pegan unas con otras y forman coágulos en todos los vasos del cuerpo (por eso hay isquemia, y por eso las plaquetas bajan en la sangre periférica, porque están gastadas haciendo coágulos). Si le transfundes plaquetas frescas, le estás dando \"leña al fuego\"; los anticuerpos activarán estas nuevas plaquetas y el pacien"
      },
      {
        "id": "B",
        "label": "B",
        "text": "Suspender la heparina e iniciar anticoagulación inmediatamente con Warfarina oral a dosis plenas.",
        "incorrectFeedback": "ERROR MORTAL 2. Iniciar Warfarina sola en fase aguda de TIH causa un colapso de la Proteína C en sangre, lo que induce un estado procoagulante masivo focalizado en la piel y extremidades llamado \"Gangrena Venosa de los Miembros\". La Warfarina no se usa hasta que las plaquetas superen las 150.000 con otro agente."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Suspender la heparina e iniciar un inhibidor directo de la trombina (ej. Argatroban o Bivalirudina) o Fondaparinux."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Mantener la heparina, ya que es una reacción benigna (TIH tipo 1), y añadir Aspirina.",
        "incorrectFeedback": "La TIH tipo 1 es benigna, temprana (1-2 días) y no baja de 100k plaquetas. La caída de >50% al día 6 con trombosis es Tipo 2 severa mediada por IgG."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de hematología porque evalúa la trombocitopenia inducida por heparina con trombosis arterial.\n\nLa clave no es transfundir plaquetas.\nLa clave es:\nCaída de las plaquetas de más de 50 % al día 5-10 de heparina + trombosis nueva = trombocitopenia inducida por heparina tipo 2: suspender la heparina e iniciar un anticoagulante no heparínico.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 65 años, día 6 tras cirugía de revascularización coronaria.\n- Heparina no fraccionada en infusión.\n- Pierna derecha fría, pálida y sin pulsos.\n- Plaquetas de 250.000 a 45.000.\n- Sin sangrado.\n\nEsto corresponde a:\nTrombocitopenia inducida por heparina tipo 2 con trombosis arterial.\n\nRecordemos la fisiopatología:\n• Se forman anticuerpos contra el complejo heparina-PF4.\n• Los anticuerpos activan las plaquetas, que se consumen y forman trombos.\n• Las trombosis pueden ser venosas o arteriales.\n• Tipo 1: leve, temprana y benigna; tipo 2: inmune, días 5-10, trombótica.\n• La cirugía cardíaca es un contexto de alto riesgo.\n\nPor lo tanto:\nSe suspende toda heparina, se inicia argatrobán o bivalirudina (o fondaparinux), se confirma con anticuerpos anti-PF4 y se evalúa la revascularización de la pierna. La warfarina se inicia solo cuando las plaquetas se recuperan.\n\n¿Por qué la opción C es la respuesta correcta?\nAnticoagular sin heparina detiene la formación de trombos sin estimular los anticuerpos.\n\n¿Por qué fallan las otras opciones?\n- Opción A (transfundir plaquetas): aumenta la trombosis.\n- Opción B (warfarina inmediata): produce gangrena venosa por caída de la proteína C.\n- Opción D (mantener la heparina): es una trombocitopenia tipo 2 con trombosis.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Plaquetas bajas = transfundir.\"\nPero el examen exige priorizar:\nEl riesgo de trombosis.\nEl dato decisivo es:\nIsquemia arterial con caída de plaquetas al sexto día de heparina.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Puntuación de las 4T.\n2. Suspender toda heparina.\n3. Argatrobán, bivalirudina o fondaparinux.\n4. Confirmar con anti-PF4.\n5. Warfarina solo con plaquetas recuperadas.\n\nPerlas de examen\n✅ Días 5 a 10 de heparina.\n✅ Caída de plaquetas de más de 50 %.\n✅ Enfermedad trombótica.\n✅ No transfundir plaquetas.\n✅ Warfarina solo después.\n\nReferencias\n• American Society of Hematology: Guidelines for heparin-induced thrombocytopenia (2018).\n• American College of Chest Physicians: Treatment and Prevention of Heparin-Induced Thrombocytopenia.\n• Williams. Hematología.",
    "correctOptionId": "C",
    "explanation": "Enfermedad sospechada: Trombocitopenia Inducida por Heparina (TIH) Tipo 2 (\"Síndrome del coágulo blanco\").\n\nDato decisivo: Caída de las plaquetas a >50% del valor basal entre los días 5 a 10 de uso de heparina, asociado paradójicamente a una TROMBOSIS nueva (isquemia de pierna).\n\nPrincipio clínico evaluado: El manejo del estado protrombótico inmunitario extremo del HIT y las dos contraindicaciones absolutas en este síndrome.\n\nEl paciente desarrolló anticuerpos IgG contra el complejo Heparina-Factor Plaquetario 4 (FP4). Debes suspender cualquier forma de heparina (incluyendo heparinas de bajo peso molecular y hasta los lavados de catéter). Pero como el paciente es una \"bomba de coágulos\" andante (isquemia activa de pierna), requiere anticoagulación inmediata con un fármaco que no tenga reacción cruzada. Los Inhibidores Directos de la Trombina (Argatroban, Bivalirudina) o los inhibidores del Factor Xa que no cruzan inmunológicamente (Fondaparinux) son los únicos salvavidas permitidos.\n\n**Trampa del examen:** Tratar el número del laboratorio en vez de la patología: Ves \"Plaquetas 45.000\", la mano se va hacia el banco de sangre para transfundir. En hematología de urgencias, si las plaquetas bajan por Trombosis Inmune (HIT, PTT), ¡jamás las transfundas o acelerarás la tormenta!\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., tu paciente acaba de hacer una alergia mortal a la heparina. Pero en vez de hacerle ronchas en la piel, sus defensas obligaron a sus plaquetas a actuar como pegamento en todas las arterias. Su pierna está blanca porque tiene una pared de plaquetas en la arteria femoral. Si cometes el error de inyectarle la bolsita de plaquetas frescas donadas, los anticuerpos del paciente dirán: \"Genial, más ladrillos para tapar el otro pulmón\". Detén todo goteo que diga la palabra \"Heparina\" (hasta los viales minúsculos de lavado de catéter) y llama corriendo a la farmacia buscando Argatroban o Fondaparinux. Ese es el único anticoagulante que los anticuerpos de este paciente no reconocen.",
    "keyPoints": [
      "Trombocitopenia Inducida por Heparina (TIH) Tipo 2: Plaquetas caen >50% entre los días 5-10 + TROMBOSIS nueva (No hay sangrado).",
      "PASO 1: Suspender la Heparina INMEDIATO.",
      "PASO 2: Iniciar Argatroban o Fondaparinux.",
      "PROHIBIDO: Transfundir plaquetas.",
      "PROHIBIDO: Iniciar Warfarina aguda (Gangrena)."
    ]
  },
  {
    "id": "umng-conv-ed3-25",
    "university": "UMNG",
    "examArea": "TOXICOLOGÍA",
    "topic": "ANESTESIOLOGÍA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un joven de 24 años acude a realizarse una endoscopia digestiva alta en una clínica ambulatoria. El anestesiólogo administra un anestésico tópico en spray a base de Benzocaína a dosis altas en la orofaringe para inhibir el reflejo nauseoso. A los 15 minutos de iniciado el procedimiento, el paciente se torna ansioso, confuso, con disnea y presenta cianosis profunda en labios, orejas y dedos (tono azul-grisáceo o apizarrado). Se instala oxígeno al 100% por mascarilla de no reinhalación, pero el paciente persiste severamente cianótico y el oxímetro de pulso marca estáticamente 85%. Sin embargo, los gases arteriales muestran una PaO2 de 105 mmHg (completamente normal) y la sangre extraída de la jeringa arterial llama profundamente la atención por tener un color marrón oscuro o \"achocolatado\", que no se pone roja al contacto con el aire. ¿Cuál es la terapia antidótica OBLIGATORIA a instaurar para esta emergencia química?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Administrar Hidroxocobalamina a altas dosis por sospecha de cianuro.",
        "incorrectFeedback": "La Hidroxocobalamina cura el cianuro (humo de plásticos). El cianuro bloquea la mitocondria y da sangre venosa \"rojo brillante\" porque nadie usa el oxígeno. En cambio, aquí el oxígeno ni siquiera puede ser transportado, dando sangre color chocolate."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Infusión de Tiosulfato de Sodio y Nitrito de Amilo en dosis escalonadas.",
        "incorrectFeedback": "Los nitritos, irónicamente, son medicamentos oxidados que CAUSAN metahemoglobinemia (se usaban antiguamente para curar el cianuro, ¡induciendo intencionalmente metahemoglobinemia!). Darlos aquí es matar al paciente."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Administrar Azul de Metileno al 1% intravenoso lento (1 a 2 mg/kg)."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Proceder a Intubación Orotraqueal y aumentar la presión al final de la espiración (PEEP) masiva.",
        "incorrectFeedback": "Meterle un tubo a la tráquea no sirve de nada porque el problema no está en los pulmones, sino en la molécula de la sangre que no \"engancha\" el oxígeno."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa la metahemoglobinemia por anestésicos locales.\n\nLa clave no es pensar en cianuro.\nLa clave es:\nBenzocaína + cianosis que no mejora con oxígeno + saturación fija cerca de 85 % + PaO2 normal + sangre color chocolate = metahemoglobinemia: azul de metileno IV.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 24 años con benzocaína tópica en dosis altas para una endoscopia.\n- Ansiedad, confusión y disnea.\n- Cianosis gris azulada que no mejora con oxígeno al 100 %.\n- Saturación fija en 85 %.\n- PaO2 de 105 (normal).\n- Sangre arterial de color chocolate.\n\nEsto corresponde a:\nMetahemoglobinemia adquirida por benzocaína.\n\nRecordemos la fisiopatología:\n• El hierro de la hemoglobina pasa de ferroso a férrico.\n• La metahemoglobina no transporta oxígeno.\n• La PaO2 es normal porque el pulmón funciona bien.\n• El pulsioxímetro marca cerca de 85 % sin importar el oxígeno.\n• Se confirma con cooximetría.\n• Causas: benzocaína, dapsona, nitritos, nitratos y algunos antipalúdicos.\n\nPor lo tanto:\nSe suspende el agente, se da oxígeno y se administra azul de metileno 1-2 mg/kg IV en 5 minutos si la metahemoglobina es mayor de 20 % o hay síntomas. Está contraindicado en el déficit de G6PD (se usa ácido ascórbico o exanguinotransfusión).\n\n¿Por qué la opción C es la respuesta correcta?\nEl azul de metileno acelera la conversión de la metahemoglobina en hemoglobina normal.\n\n¿Por qué fallan las otras opciones?\n- Opción A (hidroxocobalamina): es el antídoto del cianuro.\n- Opción B (nitritos y tiosulfato): los nitritos producen metahemoglobinemia.\n- Opción D (intubación y PEEP alta): el problema no está en el pulmón.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Saturación baja = problema respiratorio.\"\nPero el examen exige priorizar:\nLa discordancia entre la saturación y la PaO2.\nEl dato decisivo es:\nSangre color chocolate con PaO2 normal tras benzocaína.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar ante cianosis que no mejora con oxígeno.\n2. Cooximetría.\n3. Suspender el agente.\n4. Azul de metileno.\n5. Descartar déficit de G6PD.\n\nPerlas de examen\n✅ Sangre color chocolate.\n✅ Saturación fija cerca de 85 %.\n✅ PaO2 normal.\n✅ Antídoto: azul de metileno.\n✅ Contraindicado en déficit de G6PD.\n\nReferencias\n• Goldfrank's Toxicologic Emergencies.\n• FDA Drug Safety Communication: Benzocaine and methemoglobinemia (2018).\n• Instituto Nacional de Salud de Colombia: Guía para el manejo de emergencias toxicológicas.",
    "correctOptionId": "C",
    "explanation": "Enfermedad sospechada: Metahemoglobinemia adquirida.\n\nDato decisivo: Uso de Benzocaína (anestésico local spray) + Cianosis refractaria al O2 + SatO2 pegada en 85% con PaO2 NORMAL + Sangre color chocolate.\n\nPrincipio clínico evaluado: La oxidación química del hierro de la hemoglobina y su terapia reductora específica de rescate.\n\nCiertos fármacos oxidantes (como los sprays de Benzocaína, los nitratos, la Dapsona, antimaláricos o anestésicos como prilocaína) oxidan el Hierro de la hemoglobina de estado Ferroso (Fe+2) a estado Férrico (Fe+3). Esta nueva hemoglobina se llama Metahemoglobina. El hierro férrico no puede cargar oxígeno, y el poco oxígeno que sí logran cargar las otras hemoglobinas sanas, no se puede soltar a los tejidos (desvío a la izquierda de la curva). El paciente está asfixiándose a nivel celular. Como el oxígeno libre está bien, el PaO2 sale normal. Como la metahemoglobina absorbe luz distinta, el oxímetro se \"confunde\" y siempre lee un valor entre 82% y 85%, pase lo que pase. La sangre oxidada se ve marrón chocolate. El antídoto absoluto es el Azul de Metileno al 1% IV, que actúa reduciendo de nuevo el hierro Férrico (Fe+3) a su estado útil Ferroso (Fe+2) a través de la vía de la NADPH metahemoglobina reductasa. (Atención: prohibido dar Azul de Metileno a pacientes con deficiencia de G6PD, usar ácido ascórbico en ellos).\n\n**Trampa del examen:** Intubar al cianótico: Todo paciente que se pone morado oscuro (pitufo) asusta al equipo y le clavan un tubo endotraqueal. El examinador te deja claro que el gas arterial (PaO2) está en 105; el pulmón está metiendo el aire perfectamente. Es la sangre la que está descompuesta.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el oxígeno que tú respiras solo se sube al tren si los asientos son de Hierro Ferroso (+2). La benzocaína en el fondo de la garganta del paciente actuó como un óxido instantáneo que pudrió todos los asientos volviéndolos Hierro Férrico (+3). Aunque le conectes un tanque militar de oxígeno puro, el oxígeno pasará de largo porque no tiene de dónde agarrarse en la sangre. Ver la jeringa de sangre oscura color Nutella asusta, pero la cura es magia de química de secundaria. Pide Azul de Metileno. Al inyectarlo, este tinte le \"dona\" el electrón robado al hierro. En menos de 20 minutos, la sangre recupera su color rojo escarlata y el paciente deja de ser un pitufo asfixiado.",
    "keyPoints": [
      "Anestésico local (Spray de garganta/Benzocaína) o Dapsona + Cianosis + Sangre Chocolate + O2 no funciona = Metahemoglobinemia.",
      "Paradoja vital: Oxímetro (SatO2) pegado en 85%, pero Gases (PaO2) normales.",
      "Antídoto de oro: Azul de Metileno IV."
    ]
  },
  {
    "id": "umng-conv-ed3-26",
    "university": "UMNG",
    "examArea": "GINECOLOGÍA Y OBSTETRICIA",
    "topic": "GASTROENTEROLOGÍA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Una gestante de 34 semanas (G1P0) consulta a urgencias quejándose de insomnio desesperante en las últimas dos semanas debido a un prurito (rasquiña) intenso y generalizado, el cual refiere que es mucho más insoportable en las palmas de las manos y las plantas de los pies, empeorando drásticamente en la noche. Al examen físico, la paciente NO presenta ictericia franca y NO se observan ronchas, habones, estrías ni ninguna lesión dermatológica primaria (solo excoriaciones por rascado). PA de 115/75 mmHg. Los laboratorios revelan transaminasas levemente elevadas y un nivel sérico de Ácidos Biliares Totales de 50 micromol/L (muy elevados). Teniendo en cuenta la patología diagnosticada, ¿cuál es el tratamiento médico OBLIGATORIO de elección y la complicación fetal que se busca evitar a toda costa?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Corticoides tópicos de alta potencia y antihistamínicos / Evitar parto prematuro.",
        "incorrectFeedback": "Los corticoides y antihistamínicos casi no le hacen cosquillas a la rasquiña de los ácidos biliares y no atacan el tóxico circulante que está matando al feto."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Ácido Ursodesoxicólico (Ursodiol) oral / Evitar Muerte Fetal Intrauterina Súbita (Óbito)."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Inmunoglobulina específica materna / Evitar el paso transplacentario de bilirrubinas neurotóxicas (Kernicterus in utero).",
        "incorrectFeedback": "Las bilirrubinas no son las neurotóxicas en esta patología materna, son las sales biliares. Y no requiere inmunoglobulinas."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Clorfeniramina y loción de calamina exclusiva / No hay riesgo fetal, es una patología puramente dérmica materna.",
        "incorrectFeedback": "La calamina refresca, pero afirmar que \"no hay riesgo fetal\" es la causa principal de demandas por fetos muertos en esta entidad."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa la colestasis intrahepática del embarazo.\n\nLa clave no son los antihistamínicos.\nLa clave es:\nPrurito intenso en palmas y plantas, peor de noche, sin lesiones + ácidos biliares altos = colestasis del embarazo: ácido ursodesoxicólico y vigilancia por riesgo de muerte fetal.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 34 semanas.\n- Prurito intenso de palmas y plantas.\n- Peor de noche.\n- Sin lesiones de la piel.\n- Transaminasas levemente altas.\n- Ácidos biliares de 50.\n\nEsto corresponde a:\nColestasis intrahepática del embarazo.\n\nRecordemos la enfermedad:\n• Aparece en el tercer trimestre.\n• Riesgo fetal: muerte súbita, prematurez y meconio.\n• Mayor riesgo con ácidos biliares de 100 o más.\n• Ursodiol: mejora el prurito.\n• Parto entre 36 y 39 semanas según los ácidos biliares.\n\nPor lo tanto:\nSe da ursodiol y se programa el parto.\n\n¿Por qué la opción B es la respuesta correcta?\nNombra el tratamiento y el riesgo.\n\n¿Por qué fallan las otras opciones?\n- Opción A (corticoides tópicos): no corresponde.\n- Opción C (inmunoglobulina): no corresponde.\n- Opción D (sin riesgo fetal): es falso.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Prurito = problema de piel.\"\nPero el examen exige priorizar:\nLos ácidos biliares.\nEl dato decisivo es:\nÁcidos biliares de 50.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Ácidos biliares.\n2. Ursodiol.\n3. Vigilancia fetal.\n4. Parto programado.\n5. Seguimiento.\n\nPerlas de examen\n✅ Palmas y plantas.\n✅ Ácidos biliares.\n✅ Ursodiol.\n✅ Muerte fetal.\n✅ Parto 36-39 semanas.\n\nReferencias\n• SMFM Consult Series #53: Intrahepatic cholestasis of pregnancy (2021).\n• RCOG Green-top Guideline No. 43: Intrahepatic Cholestasis of Pregnancy (2022).\n• Williams. Obstetricia.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Colestasis Intrahepática del Embarazo (CIE).\n\nDato decisivo: Prurito materno masivo de predominio nocturno en palmas y plantas, en el 3er trimestre, SIN sarpullido/rash primario, asociado a ácidos biliares elevados (> 10 umol/L).\n\nPrincipio clínico evaluado: El riesgo letal oculto para el feto en una enfermedad que en la madre solo parece \"una alergia molesta\".\n\nLa Colestasis Intrahepática del Embarazo es la hepatopatía más común del embarazo. Las hormonas paralizan los transportadores de bilis del hígado de la madre. Los ácidos biliares no pueden ir al intestino y se riegan en la sangre, depositándose en la piel (causando el insoportable prurito palmo-plantar nocturno). El inmenso peligro es que los ácidos biliares cruzan la placenta y son altamente TÓXICOS para el corazón fetal, causando arritmias súbitas, vasoconstricción placentaria masiva y Muerte Fetal Intrauterina (Óbito repentino). (El riesgo vuela si los ácidos biliares superan los 40 micromol/L, ¡ella tiene 50!). La droga que salva al bebé y le quita la picazón a la madre es el Ácido Ursodesoxicólico (Ursodiol), que mejora el flujo de bilis y protege a las células de la toxicidad. Además, toda paciente con CIE requiere vigilancia estricta y frecuentemente la terminación electiva del embarazo entre la semana 36 y 37 para evitar el óbito del último mes.\n\n**Trampa del examen:** Desestimar la \"rasquiñita\": El interno cansado escucha a una embarazada quejarse de picazón a las 3 AM. Le mira la barriga, no ve ronchas, y le receta Cetirizina. El bebé muere tres días después por arritmia biliar fetal. Prurito sin ronchas en palmas y plantas de una embarazada NO ES alergia, es su hígado gritando.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., esta enfermedad es engañosa porque la mamá no se ve amarilla ni enferma, solo tiene los brazos llenos de arañazos por la desesperación. Las sales biliares se acumulan como ácido de batería debajo de su piel. Pero mientras la mamá sufre de rasquiña, el bebé está en un caldo tóxico. Los ácidos biliares entran a los cardiomiocitos del bebé y causan bloqueos eléctricos masivos. A veces, las mamás entran en trabajo de parto en la semana 38 y cuando le pones el doppler... no hay latido. El Ursodiol limpia la sangre, y el obstetra tiene la orden de no dejar madurar mucho esa barriga: a la semana 36 o 37 se acaba el embarazo con inducción programada, sacar al bebé es la única cura absoluta.",
    "keyPoints": [
      "Prurito en embarazo tardío en Palmas y Plantas que empeora de Noche SIN RASH = Colestasis Intrahepática.",
      "Estudio clave: Ácidos Biliares Totales en suero.",
      "Tratamiento: Ácido Ursodesoxicólico.",
      "Riesgo crítico oculto: Muerte Súbita Fetal. (Inducir parto a las 37 semanas)."
    ]
  },
  {
    "id": "umng-conv-ed3-27",
    "university": "UMNG",
    "examArea": "ORTOPEDIA INFANTIL",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un niño de 13 años con claro exceso de peso (IMC por encima del percentil 95) es traído a consulta porque la madre nota que \"arrastra la pierna derecha al caminar\" (claudicación) desde hace un mes. El adolescente se queja de un dolor sordo y constante en la rodilla derecha y la cara anteromedial del muslo. No refiere antecedentes de golpes, caídas recientes ni fiebre. A la inspección en la camilla, usted nota que la pierna derecha del niño asume una postura de rotación EXTERNA natural al reposar. Usted solicita inmediatamente una radiografía simple de la rodilla derecha, la cual es reportada por el radiólogo como completamente NORMAL. Teniendo en cuenta la presentación fenotípica y semiológica del adolescente, ¿cuál es el diagnóstico ortopédico oculto y qué radiografía debe solicitar ahora mismo para confirmarlo antes del manejo quirúrgico?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Enfermedad de Osgood-Schlatter / Radiografía lateral de rodilla focalizada.",
        "incorrectFeedback": "El Osgood-Schlatter da dolor focal en la tuberosidad tibial anterior (debajo de la rodilla) en adolescentes deportistas, no en obesos cojeando con la pierna rota hacia afuera. Y se vería el defecto en la Rx lateral."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Epifisiólisis de la Cabeza Femoral (Deslizamiento epifisiario capital femoral) / Radiografía de la pelvis en proyecciones AP y \"posición de rana\"."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Enfermedad de Legg-Calvé-Perthes (Necrosis avascular idiopática) / Gammagrafía ósea de tres fases.",
        "incorrectFeedback": "El Perthes (Necrosis idiopática) también da dolor referido a rodilla y cojera, PERO ocurre en niños más pequeños (Pico de 4 a 8 años) y clásicamente son niños delgados y activos, no púberes obesos."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Osteosarcoma de fémur distal / Resonancia Magnética de rodilla derecha.",
        "incorrectFeedback": "El osteosarcoma se vería en la radiografía de rodilla inicial como reacción perióstica en Sol Naciente o Triángulo de Codman."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ortopedia pediátrica porque evalúa la epifisiólisis de la cabeza femoral.\n\nLa clave no es la rodilla.\nLa clave es:\nAdolescente obeso con cojera y dolor en la rodilla o el muslo + pierna en rotación externa + radiografía de rodilla normal = epifisiólisis de la cabeza femoral: radiografía de pelvis AP y en posición de rana.\n\n¿Qué está ocurriendo realmente?\nEl adolescente presenta:\n- 13 años con obesidad (IMC mayor del percentil 95).\n- Cojera de un mes.\n- Dolor en la rodilla y la cara anteromedial del muslo.\n- Sin trauma ni fiebre.\n- Pierna en rotación externa en reposo.\n- Radiografía de rodilla normal.\n\nEsto corresponde a:\nEpifisiólisis de la cabeza femoral.\n\nRecordemos la enfermedad:\n• La cabeza del fémur se desliza hacia atrás sobre el cuello a través de la placa de crecimiento.\n• Factores: adolescencia (crecimiento rápido), obesidad y alteraciones hormonales (hipotiroidismo).\n• El dolor de cadera se refiere a la rodilla por el nervio obturador.\n• Al flexionar la cadera, el muslo rota hacia afuera.\n• Puede ser bilateral.\n• Complicación grave: necrosis avascular de la cabeza femoral.\n\nPor lo tanto:\nSe suspende el apoyo, se toma radiografía de pelvis AP y en rana (línea de Klein) y se fija in situ con un tornillo. No se intenta reducir el deslizamiento. Se vigila la cadera contralateral.\n\n¿Por qué la opción B es la respuesta correcta?\nEl dolor de rodilla en un adolescente obeso con rotación externa es una epifisiólisis hasta demostrar lo contrario, y la radiografía de pelvis la confirma.\n\n¿Por qué fallan las otras opciones?\n- Opción A (Osgood-Schlatter): produce dolor en la tuberosidad tibial.\n- Opción C (Perthes): ocurre en niños de 4-8 años, delgados.\n- Opción D (osteosarcoma): se vería en la radiografía de rodilla.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Dolor de rodilla = problema de la rodilla.\"\nPero el examen exige priorizar:\nEl dolor referido desde la cadera.\nEl dato decisivo es:\nAdolescente obeso con rotación externa y radiografía de rodilla normal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Dolor de rodilla en un niño: examinar la cadera.\n2. Radiografía de pelvis AP y en rana.\n3. Suspender el apoyo.\n4. Fijación in situ.\n5. Vigilar la otra cadera.\n\nPerlas de examen\n✅ Adolescente obeso con cojera.\n✅ Dolor referido a la rodilla.\n✅ Rotación externa al flexionar la cadera (signo de Drehmann).\n✅ Radiografía en rana y línea de Klein.\n✅ Tratamiento: fijación in situ.\n\nReferencias\n• AAOS: Slipped Capital Femoral Epiphysis clinical overview.\n• Tachdjian. Ortopedia pediátrica.\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Deslizamiento Epifisiario Capital Femoral (Epifisiólisis de la cabeza femoral o SCFE por sus siglas en inglés).\n\nDato decisivo: Adolescente varón de 13 años + OBESIDAD + Dolor referido a la RODILLA derecha (con Rx de rodilla normal) + Claudicación y pierna en Rotación Externa.\n\nPrincipio clínico evaluado: El fenómeno del \"dolor referido\" de la cadera hacia la rodilla a través del nervio obturador en un paciente con fenotipo clásico.\n\nLa Epifisiólisis (SCFE) ocurre cuando la \"cabeza\" del fémur (la epífisis) se resbala o desliza hacia atrás y hacia abajo fuera del cuello del fémur, por debilidad del cartílago de crecimiento. Esto es TÍPICO de varones afrodescendientes o latinos, entrando en la pubertad (11-14 años), que tienen Obesidad. El peso literalmente empuja la cabeza fuera de su lugar. El gran engaño: ¡el paciente siente el dolor en el muslo y la rodilla! (Esto pasa porque el nervio obturador inerva la cápsula de la cadera y la cara interna de la rodilla). Todo adolescente gordito que cojea y le duele la rodilla TIENE UN PROBLEMA DE CADERA hasta que se demuestre lo contrario. La radiografía mandatoria es una Placa de Cadera (Pelvis) en AP y en posición de Rana (Frog-leg lateral), donde se verá la cabeza del fémur caída \"como el helado resbalándose del cono\". Su tratamiento es inmovilizarlo en el acto (no dejarlo apoyar el pie) y fijación quirúrgica con un tornillo (Pinning in situ).\n\n**Trampa del examen:** Mirar donde le duele al paciente: El paciente te jura y te perjura que el problema lo tiene en la rodilla. Tú le sacas una placa a la rodilla y está divina. Lo mandas a la casa con naproxeno. Pésima medicina. El examinador pone la \"Rx de rodilla normal\" para que mires más arriba: a la cadera gorda del muchacho.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., imagínate una bola de helado montada en un cono de galleta. Si hace mucho calor y el helado pesa mucho, la bola se empieza a resbalar hacia atrás y hacia abajo. Eso es la cadera de este muchacho. Su cartílago de crecimiento está blando por las hormonas del estirón de la adolescencia y su sobrepeso lo aplasta cada vez que pisa. El muchacho se queja de la rodilla porque el nervio que recoge el dolor de la articulación de la cadera también pasa por la rodilla, confundiéndolo. Ponlo en una silla de ruedas al instante. Si lo dejas irse caminando al paradero de buses, la cabeza del fémur puede \"caerse\" por completo en el asfalto (deslizamiento inestable) y le habrás cortado los vasos de irrigación, condenándolo a prótesis de titanio a los 13 años de edad.",
    "keyPoints": [
      "Adolescente (11-15 años) + OBESIDAD + Dolor en muslo/Rodilla (Cojera) + Pierna Rotada hacia afuera = Deslizamiento de la Epífisis de la Cabeza Femoral (SCFE).",
      "Radiografía a pedir: Rx Pelvis en posición de Rana (Frog-leg).",
      "Dato vital: El dolor viaja de la cadera a la rodilla por el Nervio Obturador."
    ]
  },
  {
    "id": "umng-conv-ed3-28",
    "university": "UMNG",
    "examArea": "CIRUGÍA GENERAL",
    "topic": "GASTROENTEROLOGÍA HEPATOBILIAR",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Una mujer de 55 años, con antecedente conocido de colelitiasis asintomática (piedras en la vesícula), acude a consulta por referir ictericia progresiva en piel y escleras desde hace una semana, acompañada de coluria y episodios intermitentes de fiebre leve y dolor sordo en el hipocondrio derecho. Al examen físico, PA 120/70 mmHg, luce ictérica pero con buen estado general. Usted solicita laboratorios que muestran un patrón obstructivo franco (Bilirrubina Directa 6.0 mg/dL, FA 450). Se realiza una Ecografía Abdominal que reporta el siguiente hallazgo crítico: \"Presencia de litiasis vesicular múltiple con un cálculo de 2.5 cm impactado y enclavado en la bolsa de Hartmann (cuello de la vesícula). Las vías biliares INTRAhepáticas se observan marcadamente dilatadas, sin embargo, el Colédoco distal tiene un diámetro NORMAL (4 mm) y no hay coledocolitiasis\". ¿Cuál es la entidad patológica específica que genera esta compresión extrínseca y que el cirujano debe tener presente para no cometer un error iatrogénico grave?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Síndrome de Bouveret.",
        "incorrectFeedback": "El Síndrome de Bouveret es una variante muy alta de íleo biliar, donde una piedra gigante de la vesícula erosiona y se traba en el duodeno bulbar, causando Vómitos de retención gástrica y obstrucción gástrica total, no ictericia progresiva pura de vías."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Síndrome de Lemmel.",
        "incorrectFeedback": "El Síndrome de Lemmel es ictericia obstructiva causada por la compresión del colédoco terminal por un Divertículo Duodenal Periampular, no por una piedra de la propia vesícula."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Síndrome de Mirizzi."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Colangiocarcinoma del hilio hepático (Tumor de Klatskin).",
        "incorrectFeedback": "El tumor de Klatskin da exactamente la misma ecografía (intrahepática dilatada con colédoco normal), pero es un cáncer en la horqueta biliar de pacientes añosos con pérdida de peso, sin el cálculo impactado en la vesícula reportado en la eco."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cirugía hepatobiliar porque evalúa el síndrome de Mirizzi.\n\nLa clave no es pensar en un cálculo en el colédoco.\nLa clave es:\nIctericia obstructiva + cálculo impactado en el cuello de la vesícula + vías intrahepáticas dilatadas con colédoco distal normal = síndrome de Mirizzi: compresión extrínseca del conducto hepático común.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 55 años con colelitiasis.\n- Ictericia, coluria, fiebre leve y dolor en el hipocondrio derecho.\n- Patrón obstructivo.\n- Cálculo de 2,5 cm en la bolsa de Hartmann.\n- Vías intrahepáticas dilatadas.\n- Colédoco distal normal sin cálculos.\n\nEsto corresponde a:\nSíndrome de Mirizzi.\n\nRecordemos la enfermedad:\n• Un cálculo grande en el cuello de la vesícula o en el cístico comprime el conducto hepático común.\n• La obstrucción produce ictericia con dilatación de las vías por encima.\n• El colédoco por debajo de la compresión es normal.\n• Puede formarse una fístula entre la vesícula y la vía biliar (clasificación de Csendes).\n• La inflamación deforma la anatomía y aumenta el riesgo de lesionar la vía biliar en la cirugía.\n\nPor lo tanto:\nSe confirma con colangiorresonancia o CPRE (que permite poner un stent). La cirugía la hace un equipo con experiencia: colecistectomía (a veces subtotal) y, si hay fístula, reparación de la vía biliar o hepaticoyeyunostomía.\n\n¿Por qué la opción C es la respuesta correcta?\nEl cálculo impactado que comprime el hepático común con colédoco distal normal es la definición del síndrome de Mirizzi.\n\n¿Por qué fallan las otras opciones?\n- Opción A (Bouveret): es un cálculo que obstruye el duodeno.\n- Opción B (Lemmel): es la compresión por un divertículo duodenal.\n- Opción D (tumor de Klatskin): no tiene el cálculo impactado y se asocia a pérdida de peso.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Ictericia con cálculos = coledocolitiasis.\"\nPero el examen exige priorizar:\nDónde está el cálculo y qué parte de la vía está dilatada.\nEl dato decisivo es:\nCálculo en la bolsa de Hartmann con colédoco distal normal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar ante ictericia con cálculo en el cuello de la vesícula.\n2. Colangiorresonancia o CPRE.\n3. Identificar si hay fístula.\n4. Cirugía por un equipo con experiencia.\n5. Evitar lesionar la vía biliar.\n\nPerlas de examen\n✅ Mirizzi: compresión del hepático común por un cálculo.\n✅ Colédoco distal normal.\n✅ Riesgo de lesión de la vía biliar en la cirugía.\n✅ Clasificación de Csendes.\n✅ CPRE: diagnóstica y terapéutica.\n\nReferencias\n• Csendes A, et al. Mirizzi syndrome and cholecystobiliary fistula. Br J Surg (1989).\n• Sabiston. Tratado de cirugía.\n• Blumgart. Cirugía del hígado, vías biliares y páncreas.",
    "correctOptionId": "C",
    "explanation": "Enfermedad sospechada: Síndrome de Mirizzi.\n\nDato decisivo: Ictericia obstructiva con fiebre + Cálculo atorado en el CUELLO de la vesícula (infundíbulo) + Dilatación de la vía biliar DE ARRIBA (Intrahepática) + Vía biliar DE ABAJO NORMAL (Colédoco de calibre normal sin piedras adentro).\n\nPrincipio clínico evaluado: La fisiopatología anatómica de la compresión biliar extrínseca benigna y su altísimo riesgo de lesión de la vía biliar principal durante la colecistectomía laparoscópica.\n\nEl Síndrome de Mirizzi ocurre cuando un paciente tiene un conducto cístico (la salida de la vesícula) muy paralelo o pegado al conducto hepático común. Cuando una piedra grande se atora en el cuello de la vesícula, produce tanta inflamación y presión que aplasta físicamente \"desde afuera\" al Conducto Hepático Común. Como la tubería de paso está aplastada arriba, la bilis se estanca hacia el hígado (dilatación de vías INTRAhepáticas), pero la tubería de abajo que va al intestino (Colédoco) está vacía y sana (calibre normal). Si no hay CPRE disponible, el tratamiento quirúrgico es la colecistectomía parcial, subtotal o abordaje especializado. El peligro inmenso es que el cirujano, al tratar de despegar la vesícula, puede arrancar un pedazo de la vía biliar principal que estaba fusionada y crear una fístula destructiva.\n\n**Trampa del examen:** Asumir que la ictericia = Piedra en el colédoco (Coledocolitiasis): En la coledocolitiasis, el colédoco mide 10 o 12 mm de diámetro por el atasco, y se ve la piedra metida allí. El examinador especifica que el colédoco mide 4 mm (NORMAL). Si el tubo abajo de la vesícula está normal, pero el tubo por arriba está hinchado, alguien le puso un pie encima a la manguera a la mitad del trayecto (Mirizzi).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., imagínate dos mangueras de jardín que caminan juntas. Una viene de la vesícula, la otra viene del hígado principal. La piedra gigante se trabó en la manguerita de la vesícula. Está tan gorda y tan inflamada, que su bulto aplasta a la manguera del hígado que pasa por el lado, cerrándole el paso. No hay piedra en el conducto grande, es solo la presión del vecino de al lado lo que trabó la bilis. Esto es una alerta roja para los cirujanos. Si se meten a la carrera con el laparoscopio a cortar y poner clips, es seguro que van a amputar el conducto hepático principal del paciente porque el proceso inflamatorio fusionó todos los tubos en un solo mazacote. Si sospechas esto por la ecografía, interconsulta a un cirujano de vías biliares que no esté de afán.",
    "keyPoints": [
      "Ictericia obstructiva + Eco: Cálculo impactado en Cuello/Cístico + Vías INTRAhepáticas Dilatadas + Colédoco Normal.",
      "Diagnóstico Patognomónico: Síndrome de Mirizzi (Compresión extrínseca del Conducto Hepático Común)."
    ]
  },
  {
    "id": "umng-conv-ed3-29",
    "university": "UMNG",
    "examArea": "NEUROLOGÍA Y ORTOPEDIA",
    "topic": "TRAUMA RAQUIMEDULAR",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un hombre de 75 años, con antecedentes conocidos de osteoartritis cervical severa (espondilosis cervical y canal estrecho), sufre un accidente de tránsito por alcance posterior (lo chocan por detrás). Su cabeza sufre un violento mecanismo de latigazo en hiperextensión aguda. El paciente llega a urgencias despierto, caminando con muchísima dificultad. Al realizar el examen neurológico completo, el paciente presenta un patrón motor disociado: las piernas las mueve con dificultad y debilidad leve (fuerza 4/5), pero las extremidades superiores (los brazos y las manos) están paralizados casi por completo (fuerza 1/5), estando incapaz de levantar los brazos. A nivel sensitivo, hay una pérdida \"en capa\" sobre los hombros y tórax superior para la sensibilidad termoalgésica. ¿Qué síndrome medular específico corresponde a esta anatomía de lesión paradójica del adulto mayor?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Síndrome de Médula Anterior por luxación de la apófisis odontoides.",
        "incorrectFeedback": "El Síndrome de la Médula Anterior afecta los dos tercios anteriores del tejido (afecta tanto a brazos como piernas, causando paraplejía completa simétrica o cuadriplejía y pérdida total de dolor bilateral). No tiene la debilidad \"paradojal\" exclusiva de los brazos."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Síndrome Cordonal Posterior.",
        "incorrectFeedback": "El Síndrome Cordonal Posterior afecta las columnas traseras (pérdida exclusiva de vibración y propiocepción), el paciente no sabría dónde están sus pies con los ojos cerrados, pero tendría FUERZA perfecta."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Síndrome de Cola de Caballo traumático.",
        "incorrectFeedback": "La Cola de Caballo está en la zona lumbar (L2 para abajo); un trauma cervical por latigazo no la afecta. Sus síntomas son retención urinaria masiva y anestesia en silla de montar."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Síndrome Medular Central (Síndrome de Schneider)."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de trauma porque evalúa el síndrome medular central.\n\nLa clave no es la cola de caballo.\nLa clave es:\nAnciano con espondilosis cervical + hiperextensión + debilidad mayor en los brazos que en las piernas = síndrome medular central.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 75 años con espondilosis.\n- Hiperextensión del cuello.\n- Brazos casi paralizados.\n- Piernas con debilidad leve.\n- Pérdida de sensibilidad en capa.\n\nEsto corresponde a:\nSíndrome medular central.\n\nRecordemos la enfermedad:\n• El síndrome medular incompleto más frecuente.\n• Las fibras de los brazos están más al centro.\n• Mecanismo: hiperextensión en canal estrecho.\n• Buen pronóstico para las piernas.\n• Las manos se recuperan peor.\n\nPor lo tanto:\nSe inmoviliza, se pide resonancia y se rehabilita.\n\n¿Por qué la opción D es la respuesta correcta?\nExplica el patrón.\n\n¿Por qué fallan las otras opciones?\n- Opción A (anterior): afecta piernas y brazos por igual.\n- Opción B (posterior): solo vibración.\n- Opción C (cola de caballo): es lumbar.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Las piernas siempre se afectan más.\"\nPero el examen exige priorizar:\nLa anatomía.\nEl dato decisivo es:\nBrazos más débiles que piernas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Inmovilizar.\n2. Resonancia.\n3. Presión adecuada.\n4. Cirugía si hay compresión.\n5. Rehabilitar.\n\nPerlas de examen\n✅ Brazos más que piernas.\n✅ Hiperextensión.\n✅ Ancianos.\n✅ El más frecuente.\n✅ Sensibilidad en capa.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición.\n• AANS/CNS Guidelines for the Management of Acute Cervical Spine and Spinal Cord Injuries (2013).\n• Adams y Victor. Principios de neurología.",
    "correctOptionId": "D",
    "explanation": "Enfermedad sospechada: Síndrome Medular Central.\n\nDato decisivo: Mecanismo de Hiperextensión cervical en paciente anciano + Debilidad desproporcionadamente MAYOR en brazos y manos que en las piernas (Disociación motora).\n\nPrincipio clínico evaluado: La citoarquitectura de la médula espinal. Las fibras motoras del tracto corticoespinal tienen disposición somatotópica: las cervicales (brazos) van por el CENTRO, y las lumbosacras (piernas) van por la PERIFERIA externa de la médula.\n\nEl Síndrome Medular Central es casi exclusivo de ancianos con el canal vertebral apretado (espondilosis). Cuando sufren un accidente por detrás y su cabeza se va hacia atrás con fuerza (Hiperextensión), la médula es \"pellizcada\" entre los osteofitos del disco anterior y el ligamento amarillo grueso de atrás. Este pellizco magulla el CENTRO EXACTO de la médula espinal (sustancia gris y tractos centrales). Como los cables nerviosos de las manos y brazos viajan por el centro exacto, mientras que los de las piernas viajan por los bordes externos, el daño paraliza a los brazos pero perdona a las piernas. La persona \"puede caminar hacia la sala de urgencias, pero no puede usar sus manos para abrir la puerta\". (Adicionalmente, se pierde la temperatura en los hombros porque afecta la comisura blanca anterior).\n\n**Trampa del examen:** Lógica invertida: Uno asume que un golpe al cuello tumba primero a las piernas y deja a los brazos un poco mejor. El Síndrome Central es contraintuitivo: el paciente se pasea cojeando por tu cubículo, pero sus brazos le cuelgan inertes a los lados como fideos.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., imagina un cable coaxial inmenso de televisión. Los cables de cobre más finos y delicados (que controlan los dedos de la mano y los brazos) van por todo el centro interno del tubo. Los cables gruesos que van hasta las piernas viajan por el revestimiento de afuera. Si a ese cable grueso le pegas un martillazo por los dos lados, la presión viajará al centro, machacando los hilos finos del medio, pero dejando casi sanos los hilos del borde. El viejito sufrió esto en su cuello. Su médula se hinchó desde adentro hacia afuera. Podrá mover los pies y cojear, pero sus brazos están apagados. Su tratamiento inicial no suele ser operar, sino poner corticoides y esperar que baje la hinchazón; muchos recuperan sus manos meses después con fisioterapia brutal.",
    "keyPoints": [
      "Accidente en Anciano (Chocan el carro por detrás/Hiperextensión) + Espondilosis.",
      "Debilidad/Parálisis en Miembros SUPERIORES mucho más severa que en Miembros INFERIORES.",
      "Diagnóstico: Síndrome Medular Central."
    ]
  },
  {
    "id": "umng-conv-ed3-30",
    "university": "UMNG",
    "examArea": "OFTALMOLOGÍA",
    "topic": "URGENCIAS",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Una mujer de 62 años, hipermétrope, acude a la sala de cine un domingo por la tarde. Relata que a los 20 minutos de estar en la oscuridad de la sala de cine, experimentó el inicio repentino de un dolor taladrante en su ojo derecho, que se irradió a la mitad derecha de la cabeza, seguido rápidamente por náuseas y dos episodios de vómito. En urgencias, usted la encuentra tapándose el ojo y quejándose amargamente del dolor y de ver \"halos de colores alrededor de las lámparas\". Al examen oftalmológico, el ojo derecho presenta inyección ciliar masiva (ojo rojo en anillo), la córnea luce opaca o \"nublada\" (edema corneal) y la pupila derecha está en midriasis media y fija (no reacciona a la luz). La presión intraocular a la palpación bidigital revela que el ojo derecho se siente \"duro como una piedra\" comparado con el izquierdo. Antes de la revisión oftalmológica definitiva (Iridotomía láser), ¿qué intervención farmacológica sistémica o tópica de rescate inicial es INMEDIATAMENTE requerida, y cuál está ESTRICTAMENTE CONTRAINDICADA?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Dar antieméticos / Contraindicado usar diuréticos (Acetazolamida).",
        "incorrectFeedback": "La Acetazolamida (inhibidor de la anhidrasa carbónica) no está contraindicada; de hecho, es la droga fundamental por vía oral o intravenosa para disminuir la producción del humor acuoso y bajar la presión del ojo de golpe."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Dar Timolol, Pilocarpina tópica y Acetazolamida sistémica / Contraindicado usar Atropina tópica o Midriáticos."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Dar Atropina tópica para relajar el esfínter del iris / Contraindicado el uso de Manitol sistémico.",
        "incorrectFeedback": "La Atropina agravará el ataque al máximo nivel. El Manitol se debe usar en casos severos, no está contraindicado (salvo falla renal/cardiaca severa obvia)."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Dar Ketorolaco oftálmico y Ciprofloxacina tópica / Contraindicada la oclusión del ojo con parche.",
        "incorrectFeedback": "Esa es una terapia para conjuntivitis bacteriana o queratitis, inútil para la catástrofe de hipertensión interna del globo ocular."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de oftalmología y urgencias porque evalúa el glaucoma agudo de ángulo cerrado.\n\nLa clave no es dilatar la pupila.\nLa clave es:\nHipermétrope mayor + oscuridad + dolor ocular intenso con cefalea, náuseas y halos + ojo rojo, córnea turbia, pupila en midriasis media fija y ojo duro = glaucoma agudo de ángulo cerrado: timolol, pilocarpina y acetazolamida; los midriáticos están contraindicados.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 62 años hipermétrope.\n- Inicio en la oscuridad del cine.\n- Dolor ocular taladrante con cefalea, náuseas y vómito.\n- Halos de colores alrededor de las luces.\n- Inyección ciliar, córnea turbia y pupila en midriasis media fija.\n- Ojo \"duro como una piedra\".\n\nEsto corresponde a:\nGlaucoma agudo de ángulo cerrado.\n\nRecordemos la fisiopatología:\n• El humor acuoso sale por el ángulo entre el iris y la córnea.\n• Los hipermétropes tienen ojos pequeños con ángulo estrecho.\n• En la oscuridad la pupila se dilata y el iris tapa el ángulo.\n• El líquido no sale y la presión sube mucho.\n• La presión alta daña el nervio óptico en horas.\n• Los midriáticos (atropina) empeoran el cierre del ángulo.\n\nPor lo tanto:\nSe baja la presión de inmediato: timolol y un agonista alfa tópicos, acetazolamida oral o IV, pilocarpina tópica cuando baje un poco la presión, y manitol IV en casos graves. El tratamiento definitivo es la iridotomía láser, también en el otro ojo como prevención.\n\n¿Por qué la opción B es la respuesta correcta?\nEstos fármacos bajan la producción de humor acuoso y abren el ángulo, y la atropina lo cerraría más.\n\n¿Por qué fallan las otras opciones?\n- Opción A (contraindicar la acetazolamida): es un fármaco clave para bajar la presión.\n- Opción C (atropina): empeora el ataque.\n- Opción D (ketorolaco y ciprofloxacina): son para otras enfermedades del ojo.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Dolor de cabeza con vómito = migraña.\"\nPero el examen exige priorizar:\nEl examen del ojo.\nEl dato decisivo es:\nPupila en midriasis media fija con ojo duro tras estar en la oscuridad.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer el ojo rojo doloroso con pupila fija.\n2. Bajar la presión con tópicos y acetazolamida.\n3. Pilocarpina.\n4. Manitol en casos graves.\n5. Iridotomía láser en ambos ojos.\n\nPerlas de examen\n✅ Factores: hipermetropía, edad y oscuridad.\n✅ Halos alrededor de las luces.\n✅ Pupila en midriasis media fija.\n✅ Contraindicados: midriáticos.\n✅ Tratamiento definitivo: iridotomía láser.\n\nReferencias\n• American Academy of Ophthalmology: Primary Angle-Closure Disease Preferred Practice Pattern (2020).\n• European Glaucoma Society: Terminology and Guidelines for Glaucoma (2021).\n• Kanski. Oftalmología clínica.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Glaucoma Agudo de Ángulo Estrecho (Cierre Angular).\n\nDato decisivo: Situación de penumbra (cine) que causó dilatación pupilar inicial + Ojo rojo con dolor severo, cefalea y vómitos + Cornea nublada, Pupila en midriasis media fija, y Globo Ocular \"pétreo\".\n\nPrincipio clínico evaluado: El manejo de la emergencia hipertensiva ocular más grave y la iatrogenia letal de los fármacos anticolinérgicos.\n\nEl Glaucoma Agudo se produce porque el borde del iris bloquea la red trabecular de drenaje del ojo. El líquido que nutre al ojo (Humor acuoso) se sigue produciendo, pero no tiene por dónde salir. La presión dentro del ojo sube de lo normal (15 mmHg) a valores destructivos (> 60 mmHg). Si no se baja la presión en horas, el nervio óptico se asfixia y la paciente queda irremediablemente CIEGA de ese ojo. El tratamiento de urgencias médico antes del láser (iridotomía) es un coctel agresivo para bajar la presión:\n\n**Trampa del examen:** Confundirlo con Migraña Neurológica: Mujer con dolor de la mitad de la cabeza, fotofobia visual (halos) y vómitos. Muchos médicos le inyectan Metoclopramida, la acuestan en un cuarto oscuro y le dicen que duerma la migraña. Si haces eso, el ojo estará a oscuras, se dilatará al máximo y amanecerá ciega. El ojo nublado y duro te avisa que no es migraña.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., este ojo se volvió una bomba a presión. Las mujeres ancianas, chiquitas de estatura y con miopía o hipermetropía severa, tienen los ojos anatómicamente pequeños y apretados. Cuando se fue a la sala de cine oscura, la orden de su cerebro fue \"abran las pupilas para ver mejor en la penumbra\". Al abrirse (dilatarse) la pupila, la persiana del iris se amontonó en los bordes y bloqueó el desagüe natural del ojo. Entra agua pero no sale. Si le tocas el ojo enfermo con los dos dedos pulgares y lo comparas con el ojo sano, el enfermo se sentirá como una canica de vidrio. No pierdas tiempo. Exígele a farmacia todas las gotas para bajar presión (Timolol, Brimonidina, Pilocarpina para contraerle la pupila) y pásale una pastilla de Acetazolamida, si salva el nervio hoy, el oftalmólogo con su láser le hará un segundo \"desagüe\" definitivo mañana.",
    "keyPoints": [
      "Disparador clásico: Ocurre en Lugares Oscuros (Cine, Teatro) porque la pupila se dilata.",
      "Tríada de Glaucoma Agudo: 1. Dolor Extremo (con vómito), 2. Pupila Midriática no reactiva, 3. Córnea nublada (Edema).",
      "Tratamiento: Acetazolamida, Timolol, Pilocarpina.",
      "Tratamiento Quirúrgico Curativo: Iridotomía Periférica con Láser YAG."
    ]
  }
];
