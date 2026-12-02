import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UMNG — Edición #3 (Simulacro 3) · Preguntas #41–#50.
 */
export const UMNG_CONV_ED3_41_50_QUESTIONS: TrainingQuestion[] = [
  {
    "id": "umng-conv-ed3-41",
    "university": "UMNG",
    "examArea": "MEDICINA TROPICAL",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un niño de 4 años, procedente de un área rural del departamento de Sucre, es traído por su madre por un cuadro de 2 meses de evolución de fiebre prolongada, pérdida de peso severa (caquexia), palidez y un crecimiento abdominal desproporcionado. Al examen físico, el niño luce desnutrido, con PA 90/50 mmHg, FC 120 lpm. El abdomen es globoso y se palpa una esplenomegalia masiva que cruza la línea media y llega hasta la fosa ilíaca derecha, asociada a hepatomegalia. Los laboratorios muestran Pancitopenia severa (Hb 6.0 g/dL, Leucocitos 1.500, Plaquetas 40.000) y una hipergammaglobulinemia policlonal masiva. El frotis de sangre periférica para malaria es negativo. ¿Cuál es la prueba de oro (Gold Standard) para confirmar el diagnóstico y cuál es el tratamiento de primera línea avalado por la OMS y el Ministerio de Salud para este niño?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Aspirado de médula ósea evidenciando amastigotes intracelulares / Anfotericina B Liposomal."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Biopsia de ganglio linfático evidenciando células de Reed-Sternberg / Quimioterapia (Esquema ABVD).",
        "incorrectFeedback": "El Linfoma de Hodgkin da síntomas B (fiebre, pérdida de peso) y adenopatías, pero la esplenomegalia masiva cruzando la línea media y la pancitopenia tan agresiva apuntan a invasión medular parasitaria directa en el trópico."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Gota gruesa seriada evidenciando esquizontes / Artesunato intravenoso.",
        "incorrectFeedback": "La malaria crónica (Síndrome de Esplenomegalia Tropical) se descarta por la gota gruesa negativa y el cuadro crónico tan específico con hipergammaglobulinemia masiva."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Coprológico evidenciando huevos con espina lateral / Praziquantel.",
        "incorrectFeedback": "El Schistosoma mansoni da esplenomegalia y fibrosis periportal, pero no produce pancitopenia primaria por invasión medular, además de ser endémico en África/Brasil, pero muy raro en Colombia."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina tropical porque evalúa la leishmaniasis visceral en niños de Colombia.\n\nLa clave no es pensar en un linfoma o en malaria.\nLa clave es:\nNiño de zona endémica (Sucre, Córdoba, Bolívar, Tolima) con fiebre prolongada + pérdida de peso + esplenomegalia masiva + pancitopenia + hipergammaglobulinemia = leishmaniasis visceral: aspirado de médula ósea y anfotericina B liposomal.\n\n¿Qué está ocurriendo realmente?\nEl niño presenta:\n- 4 años del área rural de Sucre.\n- Fiebre prolongada de 2 meses.\n- Pérdida de peso, caquexia y palidez.\n- Esplenomegalia masiva y hepatomegalia.\n- Pancitopenia grave.\n- Hipergammaglobulinemia policlonal.\n- Gota gruesa negativa.\n\nEsto corresponde a:\nLeishmaniasis visceral (kala-azar).\n\nRecordemos la enfermedad:\n• La causa Leishmania infantum (chagasi), transmitida por la picadura de Lutzomyia.\n• El perro es el principal reservorio.\n• El parásito infecta los macrófagos del bazo, el hígado y la médula ósea.\n• Produce esplenomegalia masiva, pancitopenia e hipergammaglobulinemia.\n• En Colombia es más frecuente en niños de la Costa Caribe y el valle del Magdalena.\n• Sin tratamiento es mortal.\n\nPor lo tanto:\nSe confirma con aspirado de médula ósea (amastigotes dentro de los macrófagos) o serología (rK39). Se trata con anfotericina B liposomal (alternativa: antimoniales pentavalentes) y se da soporte nutricional, transfusiones y tratamiento de las infecciones. Se notifica el caso.\n\n¿Por qué la opción A es la respuesta correcta?\nEl aspirado de médula muestra los amastigotes, y la anfotericina B liposomal es el tratamiento de primera línea.\n\n¿Por qué fallan las otras opciones?\n- Opción B (linfoma de Hodgkin): produce adenopatías y no esta pancitopenia con hipergammaglobulinemia.\n- Opción C (malaria): la gota gruesa es negativa.\n- Opción D (esquistosomiasis): no es endémica en Colombia y no produce pancitopenia por invasión de la médula.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Esplenomegalia con pancitopenia en un niño = leucemia o linfoma.\"\nPero el examen exige priorizar:\nLa procedencia y la hipergammaglobulinemia.\nEl dato decisivo es:\nNiño de Sucre con fiebre prolongada y esplenomegalia masiva.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar en zona endémica.\n2. Serología rK39 y aspirado de médula ósea.\n3. Anfotericina B liposomal.\n4. Soporte nutricional y transfusiones.\n5. Notificar y controlar los perros.\n\nPerlas de examen\n✅ Agente: Leishmania infantum.\n✅ Vector: Lutzomyia; reservorio: el perro.\n✅ Esplenomegalia masiva, pancitopenia e hipergammaglobulinemia.\n✅ Diagnóstico: aspirado de médula ósea.\n✅ Tratamiento: anfotericina B liposomal.\n\nReferencias\n• OPS: Manual de procedimientos para vigilancia y control de las leishmaniasis en las Américas (2019).\n• Ministerio de Salud de Colombia: Guía de atención clínica integral del paciente con leishmaniasis.\n• Instituto Nacional de Salud de Colombia: Protocolo de vigilancia de leishmaniasis.",
    "correctOptionId": "A",
    "explanation": "Enfermedad sospechada: Leishmaniasis Visceral (Kala-Azar), causada por Leishmania infantum / chagasi.\n\nDato decisivo: Tríada clásica infantil en zona endémica (Costa Atlántica colombiana): Fiebre prolongada + Esplenomegalia masiva + Pancitopenia.\n\nPrincipio clínico evaluado: Diferenciación entre malaria y leishmaniasis visceral, y el uso de un fármaco nefrotóxico optimizado (Liposomal) en pediatría.\n\nLa Leishmaniasis Visceral (Kala-Azar) es transmitida por el mosquito Lutzomyia (pito de tierra). El parásito invade el sistema reticuloendotelial (médula ósea, bazo, hígado). Al invadir la médula ósea, causa una falla en la producción de todas las líneas celulares (Pancitopenia). El bazo trabaja tanto tratando de destruir al parásito que crece de forma monstruosa (Esplenomegalia gigante). La prueba diagnóstica de elección es el Aspirado de Médula Ósea (o punción esplénica, pero es muy riesgosa por sangrado), donde se observan los macrófagos llenos de parásitos sin flagelo (amastigotes). El tratamiento de primera línea, especialmente en niños, embarazadas y pacientes graves, es la Anfotericina B Liposomal, ya que es altamente fungicida/parasiticida y su envoltura lipídica protege al riñón del niño de la nefrotoxicidad.\n\n**Trampa del examen:** El desvío hacia la Leucemia: Un niño pálido, sangrando (plaquetas bajas) y con el bazo gigante hace que cualquier pediatra en Bogotá piense en Leucemia Linfoblástica Aguda. El examinador te pone la procedencia (Sucre/Córdoba/Trópico) para que antes de llamar al oncólogo, busques al parásito.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., a este pobre niño el parásito se le metió literalmente hasta los tuétanos. Sus huesos ya no fabrican glóbulos rojos porque la médula ósea es un nido de Leishmania. Su barriga parece la de una embarazada porque el bazo le llega hasta la pelvis intentando filtrar la sangre infectada. Si le metes una aguja en el hueso de la cadera, verás en el microscopio a los macrófagos a punto de reventar llenos de punticos (los amastigotes). Sálvale la vida colgando Anfotericina B Liposomal. Cuesta muchísimo dinero, sí, pero es la única que matará al bicho sin freírle los riñones al niño en el intento.",
    "keyPoints": [
      "Tríada de Kala-Azar (Leishmaniasis Visceral): Fiebre + Pancitopenia + Esplenomegalia Gigante.",
      "Diagnóstico: Amastigotes en Aspirado de Médula Ósea.",
      "Tratamiento de elección: Anfotericina B Liposomal (Glucantime es segunda línea o para la cutánea)."
    ]
  },
  {
    "id": "umng-conv-ed3-42",
    "university": "UMNG",
    "examArea": "GINECOLOGÍA Y OBSTETRICIA",
    "topic": "MEDICINA PREVENTIVA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Una mujer de 32 años (G2P1) asiste a su control prenatal en la semana 12 de gestación. Usted revisa su historia clínica y nota que en su primer embarazo, hace 3 años, la paciente presentó un cuadro grave de Preeclampsia Severa que requirió desembarazarla de urgencia a la semana 32. Actualmente, la paciente es obesa (IMC 32), su presión arterial en la consulta es normal (110/70 mmHg) y no hay proteinuria. Con base en la medicina basada en la evidencia (Guías ACOG/FIGO) para la prevención primaria de trastornos hipertensivos del embarazo, ¿cuál es la intervención farmacológica OBLIGATORIA que debe instaurarse en esta paciente en este preciso momento (entre las 12 y 16 semanas)?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Iniciar Labetalol oral a dosis bajas para mantener la presión arterial controlada preventivamente.",
        "incorrectFeedback": "Los antihipertensivos (Labetalol, Nifedipino) se usan para TRATAR la hipertensión arterial ya instaurada, NO previenen la aparición de preeclampsia ni mejoran la remodelación placentaria defectuosa temprana."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Iniciar Ácido Acetilsalicílico (Aspirina) a dosis de 100-150 mg diarios por vía oral, administrada por la noche."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Prescribir Sulfato de Magnesio en tabletas orales como suplemento diario hasta el parto.",
        "incorrectFeedback": "El magnesio oral no previene la preeclampsia. El sulfato de magnesio intravenoso se da DURANTE la preeclampsia severa instaurada para prevenir convulsiones (eclampsia)."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Recomendar reposo absoluto en cama y restricción estricta de sal en la dieta.",
        "incorrectFeedback": "El reposo en cama y la restricción de sal son mitos obsoletos de la obstetricia. No previenen la preeclampsia y sí aumentan el riesgo de trombosis venosa profunda materna."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de obstetricia porque evalúa la prevención de la preeclampsia.\n\nLa clave no es iniciar antihipertensivos.\nLa clave es:\nGestante con preeclampsia previa (factor de alto riesgo) = aspirina en dosis bajas (100-150 mg en la noche) desde las 12-16 semanas hasta las 36 semanas.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 32 años, G2P1, con 12 semanas de embarazo.\n- Preeclampsia grave en el embarazo anterior con parto a las 32 semanas.\n- Obesidad (IMC 32).\n- Presión normal y sin proteinuria.\n\nEsto corresponde a:\nGestante con alto riesgo de preeclampsia.\n\nRecordemos la prevención:\n• Factores de alto riesgo: preeclampsia previa, embarazo múltiple, hipertensión crónica, diabetes, enfermedad renal y enfermedades autoinmunes.\n• Factores moderados: primer embarazo, obesidad, edad de 35 años o más, antecedentes familiares.\n• La aspirina mejora la formación de la placenta y disminuye el riesgo de preeclampsia.\n• Debe iniciarse antes de las 16 semanas.\n• En poblaciones con baja ingesta de calcio también se recomienda el calcio.\n\nPor lo tanto:\nSe inicia aspirina 100-150 mg al día en la noche desde las 12-16 semanas hasta las 36 semanas, se suplementa calcio si la ingesta es baja, se controla la presión en cada visita y se vigilan el crecimiento fetal y los signos de preeclampsia.\n\n¿Por qué la opción B es la respuesta correcta?\nLa aspirina en dosis bajas iniciada antes de las 16 semanas reduce el riesgo de preeclampsia en mujeres de alto riesgo.\n\n¿Por qué fallan las otras opciones?\n- Opción A (labetalol): trata la hipertensión ya establecida, no previene la preeclampsia.\n- Opción C (magnesio oral): no previene la preeclampsia.\n- Opción D (reposo y restricción de sal): no previenen la preeclampsia.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Presión normal = no requiere tratamiento.\"\nPero el examen exige priorizar:\nEl antecedente de preeclampsia.\nEl dato decisivo es:\nPreeclampsia grave en el embarazo anterior.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Clasificar el riesgo en la primera consulta.\n2. Alto riesgo: aspirina desde las 12-16 semanas.\n3. Calcio si la ingesta es baja.\n4. Control de la presión.\n5. Suspender la aspirina hacia las 36 semanas.\n\nPerlas de examen\n✅ Aspirina: 100-150 mg en la noche.\n✅ Iniciar antes de las 16 semanas.\n✅ Suspender a las 36 semanas.\n✅ Preeclampsia previa: alto riesgo.\n✅ Calcio en poblaciones con baja ingesta.\n\nReferencias\n• Rolnik DL, et al. Aspirin versus placebo in pregnancies at high risk for preterm preeclampsia (ASPRE). N Engl J Med (2017).\n• ACOG Committee Opinion 743: Low-Dose Aspirin Use During Pregnancy (2018).\n• Ministerio de Salud de Colombia: Guía de práctica clínica de complicaciones hipertensivas del embarazo.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Profilaxis de Preeclampsia en paciente de Alto Riesgo.\n\nDato decisivo: Antecedente de Preeclampsia en embarazo anterior que requirió parto pretérmino + Obesidad + Semana 12 de gestación.\n\nPrincipio clínico evaluado: La fisiopatología de la placentación anómala y el uso de antiagregantes para prevenir el desequilibrio entre tromboxano y prostaciclina.\n\nLa paciente tiene un factor de ALTO RIESGO (Preeclampsia previa pretérmino). La fisiopatología de la preeclampsia ocurre en el primer trimestre, cuando las arterias espirales del útero no se remodelan bien, causando isquemia placentaria y liberación de factores tóxicos que dañan el endotelio de la madre. El estudio ASPRE demostró de forma abrumadora que dar Aspirina (Ácido Acetilsalicílico) a dosis bajas (100 a 150 mg/día) a partir de las 12 a 16 semanas de gestación (antes de que termine la invasión trofoblástica) y administrarla preferiblemente por la noche, reduce el riesgo de preeclampsia severa temprana en un >60%. Actúa inhibiendo la producción de Tromboxano A2 en las plaquetas, favoreciendo la vasodilatación y previniendo microtrombos en la placenta.\n\n**Trampa del examen:** Miedo a los AINEs en el embarazo: Todo estudiante sabe que el Ibuprofeno o la Aspirina en el tercer trimestre cierran el conducto arterioso del feto y dan oligohidramnios. La trampa es no saber que la \"dosis baja\" de Aspirina (100 mg) no tiene ese efecto teratogénico/vascular fetal adverso y es el único pilar preventivo avalado mundialmente.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., la preeclampsia no es una enfermedad de la presión, es una enfermedad de una placenta defectuosa. Si tú esperas a que a esta señora se le suba la presión a las 30 semanas para darle pastillas, ya perdiste la guerra. Tienes que intervenir la placenta AHORA, cuando se está construyendo (semana 12). La \"Aspirineta\" todas las noches vuelve la sangre un poquito más delgada y evita que las venitas minúsculas de la placenta se tapen de coágulos, permitiendo que crezca sana. Es una pastilla de 100 pesitos que le salvará la vida a la madre y le evitará a ese bebé nacer de 6 meses directo a una incubadora.",
    "keyPoints": [
      "Factor de ALTO Riesgo para Preeclampsia (Preeclampsia previa, DM tipo 1/2, HTA crónica, SAF, Lupus, Gemelar) =",
      "Profilaxis OBLIGATORIA: Aspirina 100-150 mg/día.",
      "Momento de inicio: Entre la semana 12 y 16.",
      "(Si se inicia después de la semana 20, su efectividad cae drásticamente)."
    ]
  },
  {
    "id": "umng-conv-ed3-43",
    "university": "UMNG",
    "examArea": "TRAUMA",
    "topic": "NEUROLOGÍA Y NEUROCIRUGÍA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un hombre de 25 años ingresa a urgencias de un hospital de trauma tras haber sufrido una zambullida (clavado) en una piscina de baja profundidad, impactando la parte frontal de su cabeza contra el fondo. El paciente sufrió un mecanismo de hiperflexión cervical severa. Al recuperar la conciencia, se encuentra hemodinámicamente estable, pero no puede mover las extremidades inferiores (paraplejía 0/5) ni superiores (0/5). Al examen sensitivo, el paciente es absolutamente incapaz de sentir el dolor de un pinchazo de aguja ni la temperatura en ambas piernas y el tronco, desde el cuello hacia abajo. Sin embargo, al aplicarle un diapasón en los maléolos y moverle los pulgares de los pies, el paciente siente perfectamente la vibración y puede describir la posición exacta de sus dedos en el espacio (propiocepción intacta). ¿Qué síndrome medular específico presenta este paciente y qué arteria está lesionada/comprimida?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Síndrome de Brown-Séquard / Arteria espinal posterior derecha.",
        "incorrectFeedback": "El Brown-Séquard da un patrón cruzado (parálisis de un lado y pérdida de dolor del OTRO lado). Este paciente tiene pérdida bilateral y simétrica."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Síndrome Cordonal Posterior / Arterias espinales posteriores.",
        "incorrectFeedback": "Es lo opuesto. El síndrome posterior (Tabes dorsal) pierde la vibración/posición y conserva la fuerza y el dolor."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Síndrome de Médula Central / Arterias radiculares segmentarias.",
        "incorrectFeedback": "Como vimos, el síndrome central (típico de hiperextensión en ancianos) daña los brazos mucho más que las piernas. Este paciente no mueve ni siente los brazos ni las piernas por igual."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Síndrome de la Médula Anterior / Arteria Espinal Anterior."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurología porque evalúa el síndrome medular anterior.\n\nLa clave no es el síndrome central.\nLa clave es:\nParálisis y pérdida de dolor y temperatura bilaterales con vibración y posición conservadas = síndrome medular anterior (arteria espinal anterior).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 25 años.\n- Clavado en piscina con hiperflexión.\n- Parálisis de brazos y piernas.\n- Sin dolor ni temperatura.\n- Vibración y posición conservadas.\n\nEsto corresponde a:\nSíndrome medular anterior.\n\nRecordemos la anatomía:\n• La arteria espinal anterior irriga los dos tercios anteriores.\n• Afecta vías motoras y de dolor.\n• Respeta los cordones posteriores.\n• Mecanismo: flexión o isquemia.\n• Peor pronóstico.\n\nPor lo tanto:\nSe inmoviliza, se estudia y se rehabilita.\n\n¿Por qué la opción D es la respuesta correcta?\nNombra el síndrome y la arteria.\n\n¿Por qué fallan las otras opciones?\n- Opción A (Brown-Séquard): patrón cruzado.\n- Opción B (posterior): pierde vibración.\n- Opción C (central): brazos más afectados.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Cuadriplejía = sección completa.\"\nPero el examen exige priorizar:\nLa vibración.\nEl dato decisivo es:\nVibración conservada.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Inmovilizar.\n2. Imagen.\n3. Presión adecuada.\n4. Cirugía si hay compresión.\n5. Rehabilitar.\n\nPerlas de examen\n✅ Vibración conservada.\n✅ Arteria espinal anterior.\n✅ Peor pronóstico.\n✅ Flexión.\n✅ Bilateral.\n\nReferencias\n• ATLS: Advanced Trauma Life Support, 10.ª edición.\n• Adams y Victor. Principios de neurología.\n• Snell. Neuroanatomía clínica.",
    "correctOptionId": "D",
    "explanation": "Enfermedad sospechada: Síndrome de la Médula Anterior.\n\nDato decisivo: Mecanismo de flexión aguda + Pérdida motora total bilateral + Pérdida de Dolor/Temperatura bilateral + PRESERVACIÓN total de Vibración y Propiocepción (Tacto fino).\n\nPrincipio clínico evaluado: La irrigación vascular de la médula espinal. La arteria espinal anterior nutre los 2/3 anteriores; las dos arterias espinales posteriores nutren el 1/3 posterior (columnas dorsales).\n\nAl lanzarse a la piscina y chocar la frente, el cuello se dobló bruscamente hacia adelante (hiperflexión). Las vértebras cervicales aplastaron la porción anterior de la médula espinal y/o ocluyeron la única arteria que baja por el frente: la Arteria Espinal Anterior. Al morir los dos tercios anteriores de la médula, se mueren las vías motoras (Tracto Corticoespinal) causando cuadriplejia/paraplejía, y se mueren las vías del dolor (Tracto Espinotalámico), causando analgesia. ¿Por qué siente la vibración? Porque el cable que lleva el tacto fino y la vibración va pegado a la espalda (Columnas Dorsales de Goll y Burdach) y se alimenta de las dos arterias espinales posteriores, las cuales no sufrieron daño. El paciente siente la vibración perfecta en un cuerpo que no puede mover ni sentir dolor. Es el síndrome medular de peor pronóstico neurológico funcional.\n\n**Trampa del examen:** Mecanismo exacto:\n\nExtensión brusca (Latigazo trasero en carro) = Síndrome Central.\n\nFlexión brusca (Zambullida en piscina) = Síndrome Anterior.\n\nHerida por puñalada lateral = Brown-Séquard.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., saltar en una piscina que no conoces es la causa número uno de paraplejías en jóvenes de 20 años. Al chocar su cabeza contra la cerámica del fondo, la barbilla se le incrustó en el pecho doblando su cuello y aplastando la parte delantera de su médula. Esa parte \"de adelante\" es el motor y la alarma de incendios (movimiento y dolor). La parte \"de atrás\" de la médula es el radar de parqueo (vibración y posición). Como la parte de atrás no se golpeó, el paciente te puede decir si le tienes el dedo gordo del pie doblado hacia arriba o hacia abajo, pero si le clavas una aguja en ese mismo dedo, te jurará que no sintió nada. Es una de las disociaciones más crueles de la neurología.",
    "keyPoints": [
      "Trauma en Flexión + Parálisis motora + Anestesia de Dolor/Temperatura, PERO Conserva Vibración y Propiocepción = Síndrome de la Médula ANTERIOR.",
      "(Isquemia de los 2/3 anteriores de la médula)."
    ]
  },
  {
    "id": "umng-conv-ed3-44",
    "university": "UMNG",
    "examArea": "TOXICOLOGÍA",
    "topic": "MEDICINA DE URGENCIAS",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un joven de 19 años es llevado a urgencias por sus amigos a las 3:00 AM, directamente desde una fiesta electrónica (rave). Los amigos relatan que el paciente estuvo bailando intensamente por 6 horas, sudando profusamente, y que para \"no deshidratarse\", tomó aproximadamente 4 litros de agua pura. Además, confiesan que tomó dos pastillas de \"Éxtasis\" (MDMA) a medianoche. Al ingreso, el paciente ingresa convulsionando (crisis tónico-clónica). En el momento de controlarlo con Diazepam, se toman exámenes de urgencia que revelan un nivel de Sodio (Na+) de 116 mEq/L. ¿Cuál es el mecanismo fisiopatológico principal inducido por esta droga de diseño que desencadenó esta complicación neurológica letal, combinada con la polidipsia?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Destrucción tubular renal aguda con pérdida tubular masiva de sodio por cristales de mioglobina.",
        "incorrectFeedback": "Aunque el MDMA y el baile extremo causan rhabdomiólisis (y falla renal), la caída fulminante del sodio no se explica por la falla renal aguda en 4 horas, sino por un mecanismo de dilución acuosa cerebral."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Secreción Inadecuada de Hormona Antidiurética (SIADH) inducida directamente por el MDMA."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Falla suprarrenal aguda por agotamiento de catecolaminas.",
        "incorrectFeedback": "La adrenalina alta no causa hiponatremia masiva."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Hiperglicemia osmótica que arrastra el sodio diluyéndolo (Falsa hiponatremia).",
        "incorrectFeedback": "El éxtasis no causa hiperglicemias de 800 mg/dL como para arrastrar sodio. El sodio bajó porque el cuerpo se llenó de agua libre retenida."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de toxicología porque evalúa la hiponatremia por éxtasis (MDMA).\n\nLa clave no es pensar en daño renal.\nLa clave es:\nConsumo de MDMA + mucha agua + convulsiones con sodio muy bajo = hiponatremia por secreción inadecuada de ADH inducida por el MDMA y empeorada por la ingesta de agua.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 19 años en una fiesta electrónica.\n- 6 horas bailando y sudando.\n- 4 litros de agua.\n- Dos pastillas de éxtasis.\n- Convulsión tónico-clónica.\n- Sodio de 116.\n\nEsto corresponde a:\nHiponatremia aguda grave por MDMA.\n\nRecordemos la fisiopatología:\n• El MDMA libera serotonina, que estimula la secreción de ADH.\n• La ADH hace que el riñón retenga agua.\n• Si además se toma mucha agua, el sodio se diluye rápidamente.\n• El cerebro se edematiza: cefalea, vómito, confusión y convulsiones.\n• Las mujeres jóvenes tienen mayor riesgo.\n• Otras complicaciones del MDMA: hipertermia, rabdomiólisis y síndrome serotoninérgico.\n\nPor lo tanto:\nSe trata como hiponatremia sintomática grave: bolo de solución salina hipertónica al 3 % (100-150 mL en 10-20 minutos, repetible) para subir el sodio 4-6 mEq/L, controlar las convulsiones y luego corregir lentamente (sin pasar de 8-10 mEq/L en 24 horas). Se restringe el agua y se vigilan la temperatura y la CPK.\n\n¿Por qué la opción B es la respuesta correcta?\nEl MDMA aumenta la secreción de ADH, y junto con la ingesta de agua produce una hiponatremia rápida y grave.\n\n¿Por qué fallan las otras opciones?\n- Opción A (necrosis tubular): no explica una caída tan rápida del sodio.\n- Opción C (falla suprarrenal): no es el mecanismo.\n- Opción D (seudohiponatremia por glucosa): el MDMA no produce hiperglucemia tan alta.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Convulsión con drogas = efecto estimulante directo.\"\nPero el examen exige priorizar:\nEl sodio.\nEl dato decisivo es:\nSodio de 116 tras MDMA y mucha agua.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Medir el sodio en todo consumidor de MDMA con síntomas neurológicos.\n2. Hiponatremia sintomática: salina al 3 % en bolo.\n3. Controlar las convulsiones.\n4. Corregir lentamente.\n5. Vigilar temperatura, CPK y síndrome serotoninérgico.\n\nPerlas de examen\n✅ MDMA aumenta la ADH.\n✅ Hiponatremia con convulsiones: salina al 3 %.\n✅ Más riesgo en mujeres jóvenes.\n✅ Otras complicaciones: hipertermia y rabdomiólisis.\n✅ No corregir más de 8-10 mEq/L en 24 horas.\n\nReferencias\n• Spasovski G, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol (2014).\n• Goldfrank's Toxicologic Emergencies.\n• Tintinalli. Medicina de urgencias.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Intoxicación por MDMA (Éxtasis) complicada con Hiponatremia Severa aguda.\n\nDato decisivo: Joven en fiesta electrónica + Ingesta masiva de agua + Convulsiones + Sodio de 116 mEq/L.\n\nPrincipio clínico evaluado: El efecto endocrino oculto de las anfetaminas de diseño, causando un Síndrome de Secreción Inadecuada de ADH agudo.\n\nEl MDMA (Éxtasis), un derivado anfetamínico, además de aumentar la serotonina y dopamina (causando hipertermia y euforia), tiene un efecto directo y potente sobre el hipotálamo: estimula una secreción masiva e inapropiada de Hormona Antidiurética (SIADH agudo). El riñón del joven recibe la orden de NO orinar ni una gota de agua. Simultáneamente, por el calor, el sudor y la boca seca que da la droga, el paciente bebe compulsivamente litros y litros de agua pura. Esta agua no puede salir del cuerpo porque la ADH cerró los riñones. Toda esa agua diluye la sangre, causando una Intoxicación por agua (Hiponatremia dilucional aguda masiva). El sodio baja de 140 a 116, el agua entra por osmosis al cerebro, el cerebro se hincha (Edema cerebral) y el paciente convulsiona o hace herniación de amígdalas cerebelosas y muerte súbita. El manejo urgente es Solución Salina Hipertónica al 3%.\n\n**Trampa del examen:** Culpar solo al sudor: El sentido común dice: \"Bailó mucho, sudó toda la sal, por eso bajó el sodio\". Falso. El sudor es hipotónico (bota más agua que sal). El verdadero veneno fue que el éxtasis \"apagó el riñón\" con la ADH, y toda el agua que se tomó se le fue al cerebro.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en urgencias esto se conoce como \"el ahogamiento de discoteca\". La pastilla de éxtasis le ordenó a la glándula del cerebro de este joven sellar las compuertas de la orina. Como bailó por 6 horas y tenía la boca seca por la anfetamina, se tomó 4 botellas de agua. Esa agua no encontró salida. Viajó por su sangre y se metió directo a sus neuronas para equilibrar la física osmótica. Su cerebro literalmente se encharcó y estalló en un corto circuito (convulsión). Pásale diazepam para que no se muerda la lengua, y métele bolos de Sodio al 3% para sacar el agua de sus neuronas y ponerla de vuelta en las venas.",
    "keyPoints": [
      "Fiesta Electrónica (Éxtasis / MDMA) + Beber mucha agua + Coma/Convulsiones = Hiponatremia Aguda por SIADH inducido por drogas.",
      "Fisiopatología: MDMA dispara la ADH + Exceso de ingesta de agua pura.",
      "Manejo de la convulsión: Solución Salina Hipertónica al 3% en bolos."
    ]
  },
  {
    "id": "umng-conv-ed3-45",
    "university": "UMNG",
    "examArea": "UROLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "En la revisión sistemática de niño sano de un lactante masculino de 6 meses de edad, usted evalúa los genitales externos y palpa el testículo izquierdo en la bolsa escrotal con normalidad. Sin embargo, la bolsa escrotal DERECHA se encuentra vacía. Al realizar la maniobra de palpación desde el canal inguinal hacia el pubis, usted no logra descender ni palpar el testículo derecho (Criptorquidia unilateral no palpable). Usted le explica a los padres el diagnóstico y la necesidad de remisión a Urología Pediátrica para una Orquidopexia (cirugía para descender y fijar el testículo). La madre, muy angustiada, le pregunta: \"¿Por qué hay que operarlo ahora y si con la cirugía el riesgo de que le dé cáncer de testículo en el futuro desaparece por completo?\". ¿Cuál debe ser su respuesta basada en la evidencia científica actual?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "\"Se debe operar ahora para que el testículo no muera por el calor del cuerpo. La cirugía eliminará al 100% el riesgo de desarrollar cáncer en la adultez\".",
        "incorrectFeedback": "La primera parte de la frase es correcta (el calor del abdomen fríe a los espermatozoides y causa infertilidad). Pero la segunda parte es la trampa mortal. La cirugía NO elimina el riesgo de cáncer. El testículo que no descendió tiene un defecto propio del tejido; operarlo antes de la pubertad reduce el riesgo, pero sigue siendo mayor que en la población general (unas 2 a 3 veces) aunque se fije en el escroto."
      },
      {
        "id": "B",
        "label": "B",
        "text": "\"La cirugía se hace entre los 6 y 18 meses para preservar la fertilidad. Sin embargo, la cirugía NO elimina el riesgo de cáncer, solo permite palpar el testículo para detectarlo a tiempo\"."
      },
      {
        "id": "C",
        "label": "C",
        "text": "\"Podemos esperar hasta que cumpla 5 años a ver si desciende solo con medicamentos hormonales; si no baja, lo operamos y así evitamos el cáncer\".",
        "incorrectFeedback": "Esperar a los 5 años es condenar a ese testículo a la atrofia total y esterilidad permanente. Las terapias hormonales (HCG) están obsoletas por bajo éxito."
      },
      {
        "id": "D",
        "label": "D",
        "text": "\"Se debe extirpar el testículo oculto inmediatamente porque a esta edad ya es maligno y la fertilidad la aporta el testículo izquierdo sano\".",
        "incorrectFeedback": "El testículo a los 6 meses NO es maligno, es inmaduro. La extirpación (Orquiectomía) solo se hace si el niño llega a consultar de adulto o si el testículo está totalmente atrófico e insalvable (streak gonad)."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de urología pediátrica porque evalúa la criptorquidia y sus riesgos.\n\nLa clave no es creer que la cirugía elimina el riesgo de cáncer.\nLa clave es:\nCriptorquidia = orquidopexia entre los 6 y 18 meses para preservar la fertilidad; la cirugía reduce pero no elimina el riesgo de cáncer, y permite palpar el testículo para detectarlo a tiempo.\n\n¿Qué está ocurriendo realmente?\nEl lactante presenta:\n- 6 meses de edad.\n- Testículo izquierdo normal en el escroto.\n- Escroto derecho vacío.\n- Testículo derecho no palpable.\n\nEsto corresponde a:\nCriptorquidia unilateral con testículo no palpable.\n\nRecordemos la enfermedad:\n• El descenso espontáneo es raro después de los 6 meses.\n• La temperatura del abdomen daña las células que producen espermatozoides.\n• Riesgos: infertilidad, cáncer de testículo, torsión y hernia inguinal.\n• El testículo no descendido tiene un defecto propio del tejido.\n• Operar antes de la pubertad reduce el riesgo de cáncer, pero no lo iguala al de la población general.\n• Los testículos no palpables se evalúan con laparoscopia, no con ecografía.\n\nPor lo tanto:\nSe remite a urología pediátrica para orquidopexia entre los 6 y 18 meses (laparoscopia si no es palpable). Se enseña la autoexploración testicular desde la adolescencia. El tratamiento hormonal no se recomienda.\n\n¿Por qué la opción B es la respuesta correcta?\nOperar temprano protege la fertilidad y deja el testículo donde se puede palpar, aunque el riesgo de cáncer no desaparece.\n\n¿Por qué fallan las otras opciones?\n- Opción A (elimina el 100 % del riesgo de cáncer): la cirugía reduce el riesgo, pero no lo elimina.\n- Opción C (esperar a los 5 años): aumenta el daño del testículo; los hormonales tienen poco éxito.\n- Opción D (extirpar el testículo de inmediato): no es maligno a esta edad.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Operado = sin riesgo de cáncer.\"\nPero el examen exige priorizar:\nEl defecto propio del testículo.\nEl dato decisivo es:\nLa pregunta de la madre sobre el cáncer.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Examinar los testículos en cada control.\n2. No descendido a los 6 meses: remitir.\n3. No palpable: laparoscopia.\n4. Orquidopexia entre los 6 y 18 meses.\n5. Autoexploración testicular en la vida adulta.\n\nPerlas de examen\n✅ Cirugía entre 6 y 18 meses.\n✅ Protege la fertilidad.\n✅ Reduce, pero no elimina, el riesgo de cáncer.\n✅ No palpable: laparoscopia.\n✅ No usar tratamiento hormonal de rutina.\n\nReferencias\n• American Urological Association: Evaluation and Treatment of Cryptorchidism Guideline (2014, revisión 2018).\n• European Association of Urology: Paediatric Urology Guidelines (2024).\n• Pettersson A, et al. Age at surgery for undescended testis and risk of testicular cancer. N Engl J Med (2007).",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Criptorquidia (Testículo no descendido).\n\nDato decisivo: Lactante de 6 meses (edad límite para descenso espontáneo) + Información a la madre sobre el momento de cirugía (Orquidopexia) y el riesgo de malignidad a futuro.\n\nPrincipio clínico evaluado: La fisiopatología térmica del desarrollo gonadal y la naturaleza genética intrínseca del riesgo de neoplasia de células germinales (Seminomas) en el testículo criptorquídico.\n\nLos testículos tienen hasta los 6 meses de edad para descender solos. Si a los 6 meses no bajó, ya no va a bajar. La ventana quirúrgica ideal de la Orquidopexia es entre los 6 y los 18 meses de vida. Bajar el testículo a esta edad lo salva del infierno térmico del abdomen (los espermatozoides necesitan estar a 34°C en el escroto, no a 37°C en el abdomen), preservando así la fertilidad. PERO, la gran verdad médica que hay que decirle a los padres es que el riesgo de Cáncer de Testículo (Seminoma) en su vida de joven-adulto se mantiene. ¿Entonces para qué bajarlo? Porque si un testículo oculto en el abdomen se vuelve canceroso a los 25 años, el paciente solo se dará cuenta cuando haga metástasis gigantes o dolor retroperitoneal; en cambio, si se bajó al escroto, el joven se palpará la masita dura en la ducha y se salvará a tiempo.\n\n**Trampa del examen:** Mitos de consultorio: El paciente suele pensar \"Si lo operaron, ya está curado de todo\". En criptorquidia, bajar el testículo arregla la máquina de los espermatozoides, pero no le quita la semilla del cáncer. Ojo con prometer curas absolutas.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., los testículos cuelgan por fuera del cuerpo del hombre por una razón: odian el calor. El cuerpo está a 37 grados, los espermatozoides necesitan estar \"fresquitos\" a 34 grados en el escroto para no morir. Si este bebé deja su testículo arriba en el calor de la barriga por dos años, la glándula se sancocha y queda estéril. Bájalo a la bolsa antes del año y medio de vida. Pero sé honesto con esa mamá: ese testículo es defectuoso de fábrica. Cuando el niño tenga 20 años y vaya a la universidad, recuérdale que tiene que tocarse los testículos en la ducha cada mes, porque la probabilidad de que desarrolle un tumor es alta. Bajárselo al escroto solo le garantizó poder palpar al enemigo temprano.",
    "keyPoints": [
      "Criptorquidia no descendida a los 6 meses: Indicación de Orquidopexia (Ideal entre 6 a 18 meses).",
      "Meta #1 de la cirugía: Preservar Fertilidad.",
      "Meta #2 de la cirugía: Poder examinar el testículo, ya que la cirugía NO elimina el riesgo aumentado de Cáncer Testicular."
    ]
  },
  {
    "id": "umng-conv-ed3-46",
    "university": "UMNG",
    "examArea": "MEDICINA INTERNA",
    "topic": "GASTROENTEROLOGÍA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un hombre de 55 años, con antecedente conocido de Cirrosis Hepática de etiología enólica, acude a urgencias traído por su hija. Ella relata que desde ayer lo nota muy somnoliento, diciendo incoherencias y con alteración del ciclo sueño-vigilia (duerme de día, camina en la noche). Al examen físico: escleras ictéricas, abdomen con red venosa colateral y ascitis leve. El paciente no obedece órdenes adecuadamente, y al pedirle que extienda los brazos y las manos frente a él, se observa un temblor distal caracterizado por flexo-extensiones rápidas, arrítmicas e involuntarias de las muñecas (\"aleteo\" o asterixis). Usted solicita un panel metabólico urgencias que reporta: Creatinina 0.9 mg/dL, Sodio 135 mEq/L, y Potasio (K+) de 2.7 mEq/L (Hipokalemia). Signos vitales normales y no hay fiebre. Considerando que el cuadro es una Encefalopatía Hepática, ¿cuál es el tratamiento combinado indispensable para revertir la toxicidad neurológica en este paciente específico?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Rifaximina oral + Lactulosa + Reposición intravenosa de Cloruro de Potasio."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Infusión de Glucosa al 50% + Flumazenil intravenoso.",
        "incorrectFeedback": "Aunque los receptores GABA-benzodiacepínicos están implicados en el cerebro del cirrótico, el Flumazenil no es una terapia avalada de rescate estándar frente a los fijadores de amonio entérico."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Administrar Haloperidol o Lorazepam para el delirio + Restricción estricta de agua.",
        "incorrectFeedback": "Darle Diazepam o sedantes a un cirrótico en encefalopatía es empujarlo al Coma Hepático letal, pues sus hígados no metabolizan la droga."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Hemodiálisis de urgencia para lavar el amonio en sangre.",
        "incorrectFeedback": "La hemodiálisis limpia la urea/creatinina y otros tóxicos, pero la terapia oral entérica y corregir el potasio son eficaces y suficientes para limpiar el amonio; la diálisis es un recurso extremo inútil para la fisiología hepática crónica aislada."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de gastroenterología porque evalúa la encefalopatía hepática con hipopotasemia.\n\nLa clave no es el flumazenil.\nLa clave es:\nEncefalopatía hepática con potasio bajo = lactulosa + rifaximina + reponer potasio (el potasio bajo aumenta la producción de amonio).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 55 años con cirrosis.\n- Somnolencia y confusión.\n- Inversión del sueño.\n- Asterixis.\n- Potasio de 2,7.\n\nEsto corresponde a:\nEncefalopatía hepática con desencadenante metabólico.\n\nRecordemos la enfermedad:\n• Desencadenantes: infección, sangrado, estreñimiento, potasio bajo, sedantes.\n• Potasio bajo: el riñón produce más amonio.\n• Lactulosa y rifaximina.\n• Corregir el potasio.\n\nPor lo tanto:\nSe dan lactulosa, rifaximina y potasio IV.\n\n¿Por qué la opción A es la respuesta correcta?\nTrata la encefalopatía y su desencadenante.\n\n¿Por qué fallan las otras opciones?\n- Opción B (flumazenil): no corresponde.\n- Opción C (haloperidol o lorazepam): empeoran.\n- Opción D (hemodiálisis): no es la primera opción.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Solo lactulosa.\"\nPero el examen exige priorizar:\nEl desencadenante.\nEl dato decisivo es:\nPotasio de 2,7.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Desencadenantes.\n2. Corregir potasio.\n3. Lactulosa.\n4. Rifaximina.\n5. Vigilar.\n\nPerlas de examen\n✅ Potasio bajo: más amonio.\n✅ Lactulosa.\n✅ Rifaximina.\n✅ Evitar sedantes.\n✅ Asterixis.\n\nReferencias\n• AASLD/EASL Practice Guideline: Hepatic Encephalopathy in Chronic Liver Disease (2014).\n• Sleisenger y Fordtran. Enfermedades gastrointestinales y hepáticas.\n• Harrison. Principios de medicina interna.",
    "correctOptionId": "A",
    "explanation": "Enfermedad sospechada: Encefalopatía Hepática precipitada por alteraciones metabólicas (Hipokalemia).\n\nDato decisivo: Paciente cirrótico + Alteración del sueño/confusión + Asterixis (Flapping tremor) + Laboratorios revelan Hipokalemia profunda (K 2.7).\n\nPrincipio clínico evaluado: Los desencadenantes de la encefalopatía hepática. La falla hepática no tolera la falta de potasio porque el riñón hipokalémico produce toneladas de amonio para compensar.\n\nLa Encefalopatía Hepática es causada por la acumulación de neurotoxinas, principalmente Amonio (NH3), que el hígado cirrótico ya no puede filtrar, por lo que pasan directo al cerebro. El sello semiológico maestro es la Asterixis o Flapping tremor (las manos aletean como si el paciente estuviera despidiéndose). Para tratarla se requieren dos pilares:\n\n**Trampa del examen:** Tratamiento incompleto: La UMNG ama poner opciones atractivas pero incompletas. Una opción diría solo \"Dar Lactulosa\". Otra diría \"Lactulosa + Corregir Potasio\". Si tú solo le das el jarabe para hacer popó y no le corriges el Potasio de 2.7 mEq/L, el riñón seguirá disparando amonio directo al cerebro por la espalda y el señor no despertará del coma. Tienes que corregir el \"Gatillo\".\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., cuando un hígado se vuelve una piedra cicatrizada por el alcohol, el filtro de la sangre desaparece. La basura química de los alimentos y las bacterias del colon (el amonio) pasa derecho, sube a la cabeza e intoxica al cerebro, durmiéndolo. Ese temblor de \"aleteo de pájaro\" en las manos es la electricidad del cerebro haciendo corto circuito. ¡Pero ojo! Los abuelos cirróticos casi siempre desencadenan esto porque alguien les dio furosemida (diurético) de más, orinaron todo su potasio y se taponaron (estreñimiento). Dale Lactulosa para que el señor vaya al baño 3 veces al día botando todo el veneno, e infúndele cloruro de potasio en la vena para apagar la máquina de amonio del riñón.",
    "keyPoints": [
      "Cirrótico + Confuso + Asterixis = Encefalopatía Hepática.",
      "Tratamiento farmacológico: Lactulosa (atrapa amonio) + Rifaximina (Mata bacterias productoras).",
      "BUSCAR EL GATILLO: Si hay Hipokalemia, reponer potasio urgente, ya que la falta de K+ estimula la síntesis renal de Amonio."
    ]
  },
  {
    "id": "umng-conv-ed3-47",
    "university": "UMNG",
    "examArea": "NEFROLOGÍA",
    "topic": "REUMATOLOGÍA",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un hombre de 30 años, previamente sano y sin hábito tabáquico, consulta a urgencias quejándose de tos constante con pintas de sangre roja rutilante (hemoptisis alveolar) desde hace 48 horas. Refiere que, además, esta mañana al orinar, el líquido era de un color \"rojo oscuro como el té\" (hematuria macroscópica). Al examen físico: PA 150/90 mmHg, auscultación con crepitantes finos bilaterales. Se solicita un uroanálisis que reporta: Proteínas ++, 50-100 eritrocitos por campo y la presencia de cilindros hemáticos (eritrocitarios). La función renal está severamente alterada con Creatinina en 3.8 mg/dL. La Inmunofluorescencia Directa de una biopsia renal urgente evidencia un depósito lineal y continuo de inmunoglobulina G (IgG) a lo largo de la Membrana Basal Glomerular. ¿Cuál es el diagnóstico clínico y el mecanismo fisiopatológico letal de este síndrome Pulmón-Riñón?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Granulomatosis con Poliangeítis (Wegener) / Anticuerpos c-ANCA que atacan los capilares formando granulomas.",
        "incorrectFeedback": "La Granulomatosis de Wegener TAMBIÉN es un síndrome Pulmón-Riñón (y es el gran distractor). Daña pulmones (cavidades, nódulos y hemoptisis) y riñón (glomerulonefritis). PERO, el Wegener es una vasculitis \"pauci-inmune\". Eso significa que en la biopsia del riñón casi NO SE VE NADA brillando en la inmunofluorescencia, y sus anticuerpos marcadores en sangre son los c-ANCA (PR3). No da un patrón lineal perfecto."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Síndrome de Goodpasture / Anticuerpos dirigidos contra la cadena alfa-3 del colágeno tipo IV de la membrana basal."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Nefropatía por IgA (Enfermedad de Berger) / Depósito mesangial granular tras infección respiratoria.",
        "incorrectFeedback": "La enfermedad de Berger (IgA) da hematuria a los dos días de una gripa (faringitis), pero NO da hemorragia pulmonar letal (hemoptisis), y su depósito en la biopsia es GRANULAR y está en el mesangio (centro del glomérulo), no lineal en las membranas."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Lupus Eritematoso Sistémico (Nefritis Lúpica Clase IV) / Depósitos granulares de inmunocomplejos circulantes (\"lumpy-bumpy\").",
        "incorrectFeedback": "El Lupus también da depósito \"granular\" asimétrico e irregular (\"Lumpy-bumpy\" o patrón estrellado) por inmunocomplejos flotantes que se estrellan ahí, no tienen un ataque anti-membrana directo y organizado en forma de línea fina de pintura."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de reumatología y nefrología porque evalúa los síndromes pulmón-riñón.\n\nLa clave no es pensar en Wegener.\nLa clave es:\nHemoptisis + glomerulonefritis rápidamente progresiva + depósito lineal de IgG en la membrana basal = síndrome de Goodpasture: anticuerpos contra la cadena alfa-3 del colágeno tipo IV.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 30 años, sin tabaquismo.\n- Hemoptisis por 48 horas.\n- Orina oscura.\n- Hipertensión y crepitantes bilaterales.\n- Proteinuria, hematuria y cilindros hemáticos.\n- Creatinina de 3,8.\n- Biopsia: depósito lineal de IgG en la membrana basal.\n\nEsto corresponde a:\nEnfermedad por anticuerpos antimembrana basal glomerular (síndrome de Goodpasture).\n\nRecordemos los patrones de la inmunofluorescencia:\n• Lineal: anticuerpos antimembrana basal (Goodpasture).\n• Granular: complejos inmunes (lupus, postestreptocócica, IgA en el mesangio).\n• Pauciinmune (sin depósitos): vasculitis ANCA (granulomatosis con poliangeítis, poliangeítis microscópica).\n• Los anticuerpos atacan el colágeno IV de los glomérulos y de los alvéolos.\n• El tabaquismo y los solventes favorecen la hemorragia pulmonar.\n\nPor lo tanto:\nSe inicia plasmaféresis para retirar los anticuerpos, junto con corticoides en dosis altas y ciclofosfamida. Se da soporte con diálisis si es necesario y se vigila la hemorragia pulmonar.\n\n¿Por qué la opción B es la respuesta correcta?\nEl depósito lineal de IgG es característico de los anticuerpos contra el colágeno tipo IV de la membrana basal.\n\n¿Por qué fallan las otras opciones?\n- Opción A (granulomatosis con poliangeítis): es pauciinmune, sin depósitos.\n- Opción C (nefropatía por IgA): depósito granular mesangial y sin hemorragia pulmonar.\n- Opción D (lupus): depósito granular de complejos inmunes.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Pulmón-riñón = Wegener.\"\nPero el examen exige priorizar:\nEl patrón de la inmunofluorescencia.\nEl dato decisivo es:\nDepósito lineal de IgG.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar ante hemoptisis con glomerulonefritis.\n2. Anticuerpos antimembrana basal y ANCA.\n3. Biopsia renal urgente.\n4. Plasmaféresis, corticoides y ciclofosfamida.\n5. Diálisis si es necesario.\n\nPerlas de examen\n✅ Goodpasture: depósito lineal de IgG.\n✅ Antígeno: cadena alfa-3 del colágeno IV.\n✅ Tratamiento: plasmaféresis + corticoides + ciclofosfamida.\n✅ Vasculitis ANCA: pauciinmune.\n✅ Lupus: granular.\n\nReferencias\n• KDIGO Clinical Practice Guideline for the Management of Glomerular Diseases (2021).\n• Brenner y Rector. El riñón.\n• Harrison. Principios de medicina interna.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Síndrome de Goodpasture (Enfermedad por Anticuerpos Anti-Membrana Basal Glomerular).\n\nDato decisivo: Joven con Síndrome Pulmón-Riñón (Hemoptisis + Hematuria con cilindros hemáticos) + El sello del patólogo: Inmunofluorescencia LINEAL de IgG a lo largo de los capilares.\n\nPrincipio clínico evaluado: El diagnóstico diferencial serológico y patológico de las vasculitis y enfermedades autoinmunes que atacan los dos filtros capilares más finos del cuerpo (pulmones y glomérulos).\n\nEl Síndrome de Goodpasture es mediado por \"francotiradores\" perfectos: anticuerpos IgG creados por el cuerpo que atacan exclusivamente al Colágeno tipo IV (cadena alfa-3). ¿Dónde está ese colágeno específico? Solo en la membrana basal de los riñones y de los alvéolos pulmonares. Los anticuerpos destruyen la barrera, el paciente tose sangre de los pulmones (hemorragia alveolar) y orina sangre con \"moldes de glóbulos rojos\" (cilindros hemáticos, signo innegable de sangrado desde el glomérulo). Cuando el patólogo pinta la biopsia renal con pintura fluorescente, esos anticuerpos pegados a la membrana brillan formando una línea continua y lisa perfecta (\"Depósito Lineal de IgG\"). Es una emergencia que requiere Plasmaféresis (para lavar los anticuerpos de la sangre) y Corticoides/Ciclofosfamida urgentes para salvar sus riñones de la máquina de diálisis.\n\n**Trampa del examen:** El dúo Pulmón-Riñón:\n\nSangra por pulmón y orina + Biopsia Lineal y Anti-MBG positivos = Goodpasture.\n\nSangra por pulmón y orina + Biopsia \"en blanco\" (Pauciinmune) y ANCA positivos = Wegener (Granulomatosis) o Poliangeítis Microscópica (PAM).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., imagínate que el sistema inmune de este muchacho se volvió loco y decidió odiar un tipo específico de ladrillo de su propio cuerpo (el colágeno tipo IV). Ese tipo de ladrillo solo existe en las paredes finitas de los alvéolos y en el colador de los riñones. Los anticuerpos caen sobre esas paredes y las ametrallan, como si le pintaran una raya recta de daño sobre ellas. Al romperse, la sangre de las arterias se inunda en el aire que respira (tose sangre) y se derrama en su orina arrastrando pedazos del filtro (Cilindros hemáticos). Mándale a hacer un recambio plasmático (plasmaféresis) de forma urgente para filtrar y botar todos esos anticuerpos locos de su sangre, o en dos días no tendrá pulmones para oxigenar ni riñones para orinar.",
    "keyPoints": [
      "Síndrome de Goodpasture: Hemoptisis (Pulmón) + Hematuria/Falla Renal aguda (Riñón).",
      "Fisiopatología: Anticuerpos Anti-Membrana Basal Glomerular (Atacan Colágeno tipo IV).",
      "Sello de Biopsia Inmunofluorescente: Patrón LINEAL y continuo de IgG.",
      "Manejo Agudo: Plasmaféresis urgente + Esteroides."
    ]
  },
  {
    "id": "umng-conv-ed3-48",
    "university": "UMNG",
    "examArea": "CARDIOLOGÍA",
    "topic": "MEDICINA DEL DEPORTE",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un joven de 19 años, jugador titular del equipo de fútbol universitario y completamente asintomático en su vida diaria, súbitamente colapsa (síncope) mientras corría a máxima velocidad por la cancha durante el segundo tiempo de un partido caluroso. Recupera la conciencia en un minuto sin déficit. En la valoración en urgencias, PA 115/70 mmHg, FC 60 lpm. Usted realiza un examen físico minucioso y ausculta un soplo sistólico rudo y áspero en el borde esternal izquierdo inferior. Para confirmar su sospecha, usted le pide al paciente que se ponga en cuclillas (squatting) y note que el soplo DISMINUYE casi por completo. Luego, le pide que se ponga de pie rápidamente y puje como si fuera al baño (Maniobra de Valsalva), y usted escucha que el soplo AUMENTA brutalmente de intensidad. ¿Cuál es el diagnóstico clínico que explica la fisiopatología mecánica de este soplo y su síncope de esfuerzo?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Estenosis Valvular Aórtica severa de origen congénito (Válvula bicúspide).",
        "incorrectFeedback": "La estenosis aórtica clásica hace EXACTAMENTE LO CONTRARIO. En la estenosis aórtica, si metes más sangre al corazón (poniéndolo en cuclillas), pasará más sangre a presión por la válvula dura, y el soplo aumentará. En nuestro caso, disminuye."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Miocardiopatía Hipertrófica Obstructiva (MCH)."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Prolapso de la Válvula Mitral severo.",
        "incorrectFeedback": "El prolapso de la válvula mitral sí tiene una dinámica similar con valsalva, pero cursa con un \"clic mesosistólico\", ocurre más en mujeres jóvenes delgadas y rara vez causa un síncope de esfuerzo maligno amenazante de vida en plena carrera."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Comunicación Interventricular (CIV) no diagnosticada.",
        "incorrectFeedback": "El soplo de la CIV no cambia drásticamente de esta forma paradojal con precarga/postcarga."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cardiología porque evalúa la miocardiopatía hipertrófica y las maniobras que cambian su soplo.\n\nLa clave no es pensar en estenosis aórtica.\nLa clave es:\nJoven deportista con síncope de esfuerzo + soplo sistólico que aumenta con Valsalva y de pie, y disminuye en cuclillas = miocardiopatía hipertrófica obstructiva.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 19 años, futbolista.\n- Síncope durante un esfuerzo máximo.\n- Soplo sistólico rudo en el borde esternal izquierdo inferior.\n- El soplo disminuye en cuclillas.\n- El soplo aumenta con Valsalva y al ponerse de pie.\n\nEsto corresponde a:\nMiocardiopatía hipertrófica obstructiva.\n\nRecordemos la fisiopatología:\n• El tabique del ventrículo izquierdo está engrosado.\n• En la sístole, el tabique y la válvula mitral obstruyen la salida de la sangre.\n• Menos sangre en el ventrículo (Valsalva, ponerse de pie): más obstrucción, más soplo.\n• Más sangre en el ventrículo (cuclillas, levantar las piernas): menos obstrucción, menos soplo.\n• En la estenosis aórtica ocurre lo contrario.\n• Es la causa más frecuente de muerte súbita en atletas jóvenes.\n\nPor lo tanto:\nSe confirma con ecocardiograma, se suspende el deporte competitivo, se dan betabloqueadores o verapamilo, se evalúa el riesgo de muerte súbita para un desfibrilador implantable y se estudia a la familia. En la obstrucción grave se considera el mavacamten, la miectomía o la ablación septal con alcohol.\n\n¿Por qué la opción B es la respuesta correcta?\nLa respuesta del soplo a las maniobras es característica de la obstrucción dinámica de la miocardiopatía hipertrófica.\n\n¿Por qué fallan las otras opciones?\n- Opción A (estenosis aórtica): el soplo disminuye con Valsalva y aumenta en cuclillas.\n- Opción C (prolapso mitral): tiene un clic mesosistólico y rara vez causa síncope de esfuerzo.\n- Opción D (comunicación interventricular): su soplo no cambia de esta forma.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Soplo sistólico con síncope de esfuerzo = estenosis aórtica.\"\nPero el examen exige priorizar:\nLa respuesta del soplo a las maniobras.\nEl dato decisivo es:\nSoplo que aumenta con Valsalva y disminuye en cuclillas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Síncope de esfuerzo en un joven: evaluar el corazón.\n2. Maniobras de auscultación.\n3. Ecocardiograma.\n4. Suspender el deporte competitivo y dar betabloqueadores.\n5. Evaluar el desfibrilador y estudiar a la familia.\n\nPerlas de examen\n✅ Valsalva y ponerse de pie: aumentan el soplo.\n✅ Cuclillas: disminuyen el soplo.\n✅ Muerte súbita en atletas jóvenes.\n✅ Herencia autosómica dominante.\n✅ Evitar diuréticos y vasodilatadores.\n\nReferencias\n• AHA/ACC Guideline for the Management of Hypertrophic Cardiomyopathy (2024).\n• ESC Guidelines for the management of cardiomyopathies (2023).\n• Braunwald. Tratado de cardiología.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Miocardiopatía Hipertrófica Obstructiva.\n\nDato decisivo: Síncope en joven atleta + Soplo Sistólico que AUMENTA con Valsalva y DISMINUYE con cuclillas.\n\nPrincipio clínico evaluado: La dinámica de fluidos y la maniobra semiológica rey de la cardiología. El tamaño de la cavidad ventricular dictamina qué tan fuerte suena el obstáculo.\n\nEn la Miocardiopatía Hipertrófica, hay un defecto genético que hace que el tabique (septum) que divide los dos ventrículos sea gigantesco y grueso como una pared de concreto. Ese bulto enorme obstruye el \"Tracto de salida del Ventrículo Izquierdo\". Cuando el muchacho corre y suda (pierde líquidos, se deshidrata), su corazón tiene menos sangre adentro. Un ventrículo con poca sangre tiene la pared del tabique gigante rozando con la válvula mitral, bloqueando la salida de sangre por completo. El cerebro se queda sin riego en pleno esfuerzo y ¡Síncope!\n\n**Trampa del examen:** Soplos opuestos: Siempre intentan confundirte entre Estenosis Aórtica e Hipertrófica Obstructiva porque ambas dan síncope al correr y ambas soplan en sístole. La regla inquebrantable de los exámenes médicos (USMLE, UMNG, Nacional) es que el Valsalva (pujar) AUMENTA a la Hipertrófica y DISMINUYE al resto de soplos cardiacos normales.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., este es el clásico caso trágico del futbolista de 19 años que cae muerto en la final del torneo en televisión nacional. Su corazón tiene una pared del medio tan gruesa y mamadísima que actúa como la puerta de una represa de agua. Si la represa tiene poquita agua (deshidratación/esfuerzo/pujar), la puerta se traba de la presión muscular y el agua no puede llegar a la aorta ni al cerebro; ¡plop! El paciente cae desmayado. Si le dices al joven que haga fuerza como para ir al baño (Valsalva), la sangre no entra al corazón, la cavidad se achica, y la puerta se cierra tanto que la poca sangre que escapa silba y sopla como una olla pitadora (soplo durísimo). Recétale Metoprolol para que ese corazón lata suavecito y se llene de mucha sangre antes de bombear. Y tristemente, prohíbele el deporte competitivo de por vida, o necesitará un desfibrilador implantable para que no haga muerte súbita en el próximo partido.",
    "keyPoints": [
      "Joven deportista + Síncope corriendo = Miocardiopatía Hipertrófica (Muerte súbita del atleta).",
      "Soplo Sistólico que AUMENTA con Valsalva (Al reducir el volumen ventricular) y DISMINUYE al estar en Cuclillas (Al aumentar el volumen).",
      "Tratamiento farmacológico de elección: Betabloqueadores (o Calcioantagonistas no dihidropiridínicos). Evitar diuréticos."
    ]
  },
  {
    "id": "umng-conv-ed3-49",
    "university": "UMNG",
    "examArea": "UROLOGÍA",
    "topic": "URGENCIAS",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Un hombre de 40 años, con antecedente de rasgo de células falciformes (anemia drepanocítica heterocigota), acude a urgencias a las 8:00 AM caminando encorvado y tapándose la región genital con una toalla. Relata que, durante un encuentro íntimo a la 1:00 AM (hace 7 horas), presentó una erección espontánea que no ha descendido (no ha logrado flacidez) a pesar de no existir ningún estímulo sexual. Se ha aplicado hielo y ha caminado, sin éxito. Al examen físico en urgencias, el pene presenta una erección totalmente rígida, los cuerpos cavernosos están tensos y dolorosos al tacto extremo, pero el glande y el cuerpo esponjoso se palpan blandos. Se realiza una punción y gasometría de sangre de los cuerpos cavernosos, arrojando: pH 7.10, pO2 25 mmHg (muy baja), pCO2 70 mmHg, y sangre color oscuro \"negruzco\". Ante esta URGENCIA crítica tiempo-dependiente, ¿cuál es el paso de intervención intracavernoso INMEDIATO en urgencias para evitar la impotencia irreversible?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Aspirar sangre de los cuerpos cavernosos e inyectar un agonista Alfa-adrenérgico (ej. Fenilefrina o Adrenalina diluida) intracavernoso."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Derivación quirúrgica inmediata (Shunt caverno-espongioso) en el quirófano.",
        "incorrectFeedback": "Los Shunts quirúrgicos (fístulas creadas a cuchillo en quirófano entre los cuerpos cavernosos y el glande para drenar la sangre) son terapias heroicas de Segunda Línea. Solo se usan si la aspiración/Fenilefrina fracasan después de varios intentos en urgencias, o si el paciente lleva ya un día entero así."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Aplicar hielo local masivo, administrar analgésicos opioides sistémicos y esperar la resolución del espasmo isquémico.",
        "incorrectFeedback": "Esperar es condenar el pene a la gangrena o impotencia química, el tejido está asfixiado."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Aspirar sangre de los cuerpos cavernosos e inyectar un vaso-relajante de músculo liso como Papaverina o Fentolamina.",
        "incorrectFeedback": "Las drogas como Papaverina/Alprostadil RELAJAN los vasos (son la cura para la impotencia). Si se las inyectas a un paciente con priapismo isquémico, dilatarás más las arterias, empeorando el atrapamiento de sangre o perpetuando la erección."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de urología porque evalúa el priapismo isquémico.\n\nLa clave no es la papaverina.\nLa clave es:\nErección de 7 horas con cuerpos duros y glande blando + sangre oscura con acidosis = priapismo isquémico: aspiración y fenilefrina intracavernosa.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 40 años con rasgo falciforme.\n- Erección de 7 horas.\n- Dolor.\n- Glande blando.\n- Sangre oscura con pH de 7,10.\n\nEsto corresponde a:\nPriapismo isquémico.\n\nRecordemos el manejo:\n• Urgencia: más de 4 horas.\n• Aspiración y lavado.\n• Fenilefrina intracavernosa.\n• Derivación quirúrgica si falla.\n• Enfermedad falciforme: factor de riesgo.\n\nPor lo tanto:\nSe aspira y se inyecta fenilefrina.\n\n¿Por qué la opción A es la respuesta correcta?\nEs el primer paso.\n\n¿Por qué fallan las otras opciones?\n- Opción B (derivación): si falla lo anterior.\n- Opción C (hielo y esperar): retrasa.\n- Opción D (papaverina): produce erección.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hay que relajar el músculo.\"\nPero el examen exige priorizar:\nLa vasoconstricción.\nEl dato decisivo es:\nSangre oscura y ácida.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Gases.\n2. Aspiración.\n3. Fenilefrina.\n4. Repetir.\n5. Cirugía si falla.\n\nPerlas de examen\n✅ Más de 4 horas.\n✅ Fenilefrina.\n✅ Sangre oscura.\n✅ Falciforme.\n✅ Derivación si falla.\n\nReferencias\n• AUA/SMSNA Guideline: Acute Ischemic Priapism (2022).\n• EAU Guidelines on Sexual and Reproductive Health (2024).\n• Campbell-Walsh. Urología.",
    "correctOptionId": "A",
    "explanation": "Enfermedad sospechada: Priapismo Isquémico (Priapismo de bajo flujo veno-oclusivo).\n\nDato decisivo: Erección dolorosa y rígida > 4-6 horas + Paciente con Células Falciformes + Gasometría Cavernosa Hipóxica y Acidótica (Sangre negra).\n\nPrincipio clínico evaluado: El manejo escalonado del priapismo por síndrome de atrapamiento isquémico de bajo flujo en las primeras horas críticas.\n\nEl Priapismo Isquémico ocurre cuando la sangre venosa no puede escapar de los cuerpos cavernosos del pene (los sinusoides están atascados, muy comúnmente por los glóbulos rojos deformes de la anemia falciforme, o por iatrogenia de Sildenafil/viagra mezclada, o drogas). Esa sangre se estanca, se queda sin oxígeno (pO2 25, sangre negra) y se pudre en ácido (pH 7.10). Si no resuelves esto antes de 4 a 6 horas, las células cavernosas se necrosan y mueren, y el tejido elástico se convierte en una cicatriz de piedra, dejando al paciente con DESTRUCCIÓN TOTAL E IRREVERSIBLE DE LA FUNCIÓN ERÉCTIL (Impotencia permanente). El primer paso urológico de rescate en el box de urgencias es poner anestesia local en la base, agarrar agujas gruesas (mariposa), pinchar los lados del pene, aspirar unos 20-30 cc de esa sangre tóxica negra, e irrigar (lavar) inyectando un Agonista Alfa-1 Adrenérgico potente (Fenilefrina en microdosis). Este químico contrae agresivamente las arterias lisas del pene, obligando a las venas a abrirse y botar la sangre atascada (\"exprimiendo\" la erección).\n\n**Trampa del examen:** Isquémico vs No Isquémico: El priapismo No isquémico (Alto flujo) ocurre por un trauma/golpe en la pelvis que rompe una arteria. El pene está a \"medio parar\", NO duele, y la gasometría de la sangre sacada del pene sería roja brillante y con oxígeno alto (arterial). Ese solo se observa. El priapismo que duele a gritos y saca sangre negra es isquémico y se ataca de una con aguja.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., esto duele con solo leerlo. Los glóbulos rojos de este joven tienen forma de \"media luna\" (anemia falciforme). Durante la excitación sexual de anoche, la sangre entró al miembro y los glóbulos perdieron el poco oxígeno que tenían; al quedarse sin oxígeno se volvieron duros como ganchos y se amontonaron bloqueando la puerta de salida venosa. La sangre se atascó ahí por 7 horas cocinándose en ácido láctico. Ese tejido esponjoso que da la erección se está muriendo, y la cicatrización será de fibrosis pura si no actúas rápido. Coge una jeringa de 50 cc, métela en la carne lateral con anestesia, y sácale esa sangre que parece aceite de motor quemado. Luego empújale el medicamento Alfa (Fenilefrina) para obligar a las venas a abrirse y botar lo que queda. Has salvado su hombría.",
    "keyPoints": [
      "Erección > 4 horas + Duele a gritos + Anemia Falciforme / Inyecciones intracavernosas = Priapismo Isquémico (Emergencia).",
      "Gasometría cavernosa: pO2 < 30 mmHg, pH < 7.25 (Sangre negra ácida).",
      "Tratamiento secuencial inmediato: Aspiración e Irrigación con FENILEFRINA (Agonista Alfa-1). Si falla: Derivación Quirúrgica (Shunt)."
    ]
  },
  {
    "id": "umng-conv-ed3-50",
    "university": "UMNG",
    "examArea": "SALUD PÚBLICA",
    "topic": "URGENCIAS Y DESASTRES",
    "difficulty": "hard",
    "tags": [
      "umng",
      "convocatoria",
      "ed3"
    ],
    "statement": "Usted es el médico líder en la escena de un accidente masivo de tránsito, donde un bus intermunicipal volcó por un abismo dejando a 25 víctimas regadas por el suelo. Llega la primera ambulancia con capacidad para trasladar únicamente a dos pacientes críticos. Usted debe aplicar el protocolo de Triaje prehospitalario START (Simple Triage and Rapid Treatment). Al evaluar a cuatro de las víctimas más complejas, encuentra lo siguiente:\n\nVíctima 1: Adulto mayor, inconsciente, no respira de forma espontánea. Al alinear y abrir manualmente la vía aérea elevando el mentón, el paciente sigue en apnea total sin esfuerzo respiratorio.\n\nVíctima 2: Joven varón, inconsciente, no responde a órdenes. Su Frecuencia Respiratoria es de 35 respiraciones por minuto.\n\nVíctima 3: Mujer embarazada, consciente pero obnubilada. Su FR es de 20 rpm, pero no se le palpa pulso radial y el llenado capilar es mayor a 3 segundos.\n\nVíctima 4: Hombre de 40 años que grita de dolor con una fractura expuesta de fémur. FR de 22 rpm, pulso radial fuerte, llenado capilar de 1 segundo y obedece a todas las órdenes motoras (ej. mueve los brazos cuando usted se lo pide), pero no puede caminar.\nDe acuerdo con las tarjetas del algoritmo START, ¿qué paciente(s) debe usted etiquetar con tarjeta ROJA (Inmediato) y subir a esa primera ambulancia?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "La Víctima 1 y la Víctima 4, porque el paro respiratorio y el dolor extremo son la mayor prioridad.",
        "incorrectFeedback": "En START, la víctima 1 sigue en apnea tras abrir la vía aérea: recibe tarjeta negra. La víctima 4 respira bien, tiene buena perfusión y obedece órdenes: es amarilla, aunque grite de dolor."
      },
      {
        "id": "B",
        "label": "B",
        "text": "La Víctima 2 y la Víctima 3, porque presentan alteraciones letales inmediatas pero reversibles del patrón ventilatorio y circulatorio."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Las cuatro víctimas deben ser tarjeta ROJA por estar postradas, por lo que el traslado se decide por orden de llegada.",
        "incorrectFeedback": "No todas son rojas: START clasifica por respiración, perfusión y estado mental. La víctima 1 es negra (apnea tras abrir la vía aérea) y la víctima 4 es amarilla."
      },
      {
        "id": "D",
        "label": "D",
        "text": "La Víctima 4 exclusivamente, porque la fractura de fémur es una emergencia de exanguinación de la A a la C.",
        "incorrectFeedback": "La víctima 4 tiene respiración menor de 30, pulso radial y llenado capilar normal y obedece órdenes: en START es amarilla (diferida). El dolor y la fractura no la hacen roja si no hay alteración de esos parámetros."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de atención de desastres porque evalúa el triaje START.\n\nLa clave no es el dolor ni la gravedad aparente.\nLa clave es:\nEn START: no respira tras abrir la vía aérea = negro; respiración mayor de 30, llenado capilar mayor de 2 segundos o sin pulso radial, o no obedece órdenes = rojo; obedece y tiene buena respiración y perfusión pero no camina = amarillo.\n\n¿Qué está ocurriendo realmente?\nEn la escena hay:\n- Víctima 1: no respira tras abrir la vía aérea.\n- Víctima 2: inconsciente con frecuencia respiratoria de 35.\n- Víctima 3: frecuencia de 20, sin pulso radial y llenado capilar mayor de 3 segundos.\n- Víctima 4: fractura expuesta con buena respiración y perfusión, obedece órdenes y no camina.\n\nEsto corresponde a:\nTriaje START en un incidente con múltiples víctimas.\n\nRecordemos el algoritmo START:\n• ¿Camina? Sí: verde (leve).\n• ¿Respira? No: abrir la vía aérea; si sigue sin respirar: negro.\n• Frecuencia respiratoria mayor de 30: rojo.\n• Perfusión: sin pulso radial o llenado capilar mayor de 2 segundos: rojo.\n• Estado mental: no obedece órdenes simples: rojo.\n• Si pasa todo: amarillo.\n\nPor lo tanto:\nLa víctima 2 (frecuencia de 35) y la 3 (mala perfusión) son rojas y suben a la primera ambulancia. La 4 es amarilla y la 1 es negra. Se reevalúa a todos de forma periódica.\n\n¿Por qué la opción B es la respuesta correcta?\nLas víctimas 2 y 3 tienen alteraciones graves pero potencialmente reversibles de la respiración y la circulación.\n\n¿Por qué fallan las otras opciones?\n- Opción A (víctimas 1 y 4): la 1 es negra y la 4 es amarilla.\n- Opción C (todas rojas): START clasifica por respiración, perfusión y estado mental.\n- Opción D (solo la víctima 4): está estable y es amarilla.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"El que más grita y tiene la lesión más llamativa es el más grave.\"\nPero el examen exige priorizar:\nLa respiración, la perfusión y el estado mental.\nEl dato decisivo es:\nFrecuencia respiratoria de 35 y ausencia de pulso radial.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Separar a los que caminan (verde).\n2. Evaluar la respiración y abrir la vía aérea.\n3. Evaluar la frecuencia respiratoria.\n4. Evaluar la perfusión.\n5. Evaluar el estado mental.\n\nPerlas de examen\n✅ Verde: camina.\n✅ Negro: no respira tras abrir la vía aérea.\n✅ Rojo: frecuencia respiratoria mayor de 30.\n✅ Rojo: llenado capilar mayor de 2 segundos o sin pulso radial.\n✅ Rojo: no obedece órdenes.\n\nReferencias\n• Benson M, et al. Disaster triage: START, then SAVE. Prehosp Disaster Med (1996).\n• Ministerio de Salud de Colombia: Guía para el manejo de urgencias, atención prehospitalaria.\n• PHTLS: Soporte vital de trauma prehospitalario.",
    "correctOptionId": "B",
    "explanation": "Enfermedad sospechada: Escenario de Múltiples Víctimas (MCI - Mass Casualty Incident).\n\nDato decisivo: La aplicación en menos de 60 segundos del algoritmo de colores START. Evalúa RPM (Respiración, Perfusión/Pulso, Mental).\n\nPrincipio clínico evaluado: El triage de desastres sacrifica al irrecuperable en favor del que puede salvarse de inmediato si se sube a la ambulancia ahora. La tarjeta NEGRA (muerto/expectante) vs la tarjeta ROJA (prioridad 1).\n\n**Trampa del examen:** El instinto del buen samaritano frente al paro: El médico educado en clínicas quiere hacerle RCP a la Víctima 1. El examen START evalúa la medicina de desastre, fría y calculadora. Si está en apnea tras alinear el cuello, es tarjeta Negra. Llora luego, salva al del lado.\n\nEl grito de dolor: La víctima 4 está aullando por su hueso roto. El humano va a ayudar al que más grita. El que grita fuerte tiene aire en los pulmones, pulso para quejarse y cerebro activo (Está mejor que todos). ¡Déjalo ahí amarillo!\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., en la calle, con un bus destrozado rodeado de aceite de motor y llanto, no tienes tomógrafos ni exámenes de sangre. Tienes 30 segundos por persona y un marcador Sharpie para pintarles la frente. El abuelo de la víctima 1 es doloroso, pero si gastas los únicos dos paramédicos dándole masaje cardíaco, los dos pacientes con Tarjeta Roja se desangrarán o se ahogarán. Salvas al que tiene arreglo rápido. Al señor que está gritando de dolor por su fémur roto no lo mires; alégrate de que tenga pulmones fuertes para gritar. Toma a la embarazada pálida que no le sientes pulso, ponle un torniquete en la vena sangrante y métela junto al muchacho que hiperventila a 35 a la ambulancia, ciérrales las puertas y diles que aceleren hacia el hospital. Acabas de dominar la medicina de guerra.",
    "keyPoints": [
      "Mnemotecnia START (30 - 2 - PUEDE HACERLO):",
      "R (Respiración): ¿No respira tras abrir la vía? = NEGRO. ¿Respira > 30 rpm? = ROJO.",
      "P (Perfusión): ¿Llenado Capilar > 2 seg o no hay pulso radial? = ROJO.",
      "M (Mental): ¿No sigue órdenes simples o coma? = ROJO.",
      "Si todas estas son buenas y no camina = AMARILLO. Si camina solo = VERDE."
    ]
  }
];
