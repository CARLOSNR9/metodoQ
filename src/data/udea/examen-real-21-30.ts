import { buildUdeaQuestion as q } from "./build-question";

/** Examen real de admisión UdeA · preguntas 21–30 (clave Método Q). */
export const UDEA_EXAMEN_REAL_21_30 = [
  q({
    id: "udea-real-21",
    examArea: "GINECOBSTETRICIA",
    topic: "DOLOR PÉLVICO CRÓNICO",
    difficulty: "hard",
    tags: ["examen-real", "dolor-cronico"],
    statement:
      "Mujer de 39 años consulta por dolor pélvico crónico de 2 años de evolución. El dolor es intermitente, de hasta 24 horas de duración, con intensidad 6/10, parcialmente aliviado por analgésicos. Refiere insomnio de conciliación, cansancio persistente, llanto fácil, y pensamientos negativos sobre su condición. Estos síntomas han afectado significativamente su calidad de vida ¿Cuál de las siguientes es la estrategia más adecuada para el manejo de esta paciente?",
    options: [
      [
        "Indicaciones de reposo en cama, suplementos vitamínicos y fármacos antiinflamatorios no esteroideos (AINES) asociado a acetaminofén como terapia multimodal",
        "El reposo empeora el dolor crónico y el desacondicionamiento; esta 'multimodal' ignora el componente afectivo.",
      ],
      [
        "Prescripción de gabapentina, ejercicios aeróbicos de intensidad moderada, técnicas de relajación según preferencia del paciente, y terapia cognitivo-conductual para abordar el catastrofismo",
        "La gabapentina no mostró beneficio frente a placebo en dolor pélvico crónico femenino (ensayo GaPP2, Lancet 2020) y no trata el insomnio ni el ánimo como la amitriptilina.",
      ],
      [
        "Prescripción de opioides a dosis bajas, evaluación psiquiátrica y psicológica, contraindicación de ejercicio físico",
        "Los opioides no son recomendados en dolor crónico no oncológico y el ejercicio es parte central del tratamiento.",
      ],
      [
        "Terapia conductiva-conductual asociado a educación sobre el dolor, amitriptilina, ejercicio físico o movimiento según preferencias, y técnicas de relajación y terapia somática para abordar el estrés",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de ginecología porque evalúa el dolor pélvico crónico con componente afectivo.\n\nLa clave no son los AINE ni los opioides.\nLa clave es:\nDolor pélvico de más de 6 meses con insomnio, cansancio, llanto fácil y pensamientos negativos = dolor crónico con sensibilización central y síntomas depresivos: manejo biopsicosocial con terapia cognitivo-conductual, educación en dolor, amitriptilina, ejercicio y técnicas de relajación.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 39 años.\n- 2 años de dolor pélvico.\n- Intermitente.\n- Intensidad de 6/10.\n- Insomnio.\n- Cansancio.\n- Llanto fácil.\n- Pensamientos negativos.\n- Afecta la calidad de vida.\n\nEsto corresponde a:\nDolor pélvico crónico con componente afectivo.\n\nRecordemos:\n• Dolor crónico: más de 6 meses.\n• Sensibilización central.\n• Abordaje biopsicosocial.\n• Antidepresivos tricíclicos: dolor, sueño y ánimo.\n• Ejercicio y terapia cognitivo-conductual.\n• Evitar opioides y reposo.\n\nPor lo tanto:\nManejo multimodal biopsicosocial.\n\n¿Por qué la opción D es la respuesta correcta?\nTrata a la vez el dolor, el sueño y el ánimo.\n\n¿Por qué fallan las otras opciones?\n- Opción A: el reposo en cama empeora el dolor crónico y no aborda el ánimo.\n- Opción B: la gabapentina no trata el insomnio ni el ánimo tan bien como la amitriptilina en este cuadro.\n- Opción C: los opioides no se recomiendan y prohibir el ejercicio empeora el dolor.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Dolor = analgésico más fuerte.\"\nPero el examen exige priorizar:\nEl enfoque biopsicosocial.\nEl dato decisivo es:\nInsomnio y llanto fácil.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Descartar causa orgánica.\n2. Educación en dolor.\n3. Terapia cognitivo-conductual.\n4. Amitriptilina.\n5. Ejercicio.\n\nPerlas de examen\n✅ Más de 6 meses.\n✅ Biopsicosocial.\n✅ Tricíclicos.\n✅ Sin opioides.\n✅ Movimiento.\n\nReferencias\n• ACOG Practice Bulletin No. 218: Chronic Pelvic Pain (2020).\n• EAU Guidelines on Chronic Pelvic Pain (2024).\n• Berek y Novak. Ginecología.",
    correct: "D",
    explanation:
      "Dolor pélvico crónico (>6 meses) con sensibilización central y comorbilidad afectiva (insomnio, fatiga, llanto, catastrofismo). El manejo es biopsicosocial e interdisciplinario:\n• Educación en neurociencia del dolor.\n• Terapia cognitivo-conductual.\n• Ejercicio/movimiento gradual según preferencia (no reposo).\n• Neuromodulador: amitriptilina (dolor + sueño + ánimo) o duloxetina.\n• Técnicas de relajación y terapias somáticas; fisioterapia de piso pélvico si hay disfunción.\nEvitar opioides.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, el dolor crónico se trata con educación, movimiento, mente y un neuromodulador. Reposo y opioides empeoran todo.\n\n*Clave elaborada por el equipo Método Q (el examen no trae respuestas).*",
    keyPoints: [
      "Dolor crónico = manejo biopsicosocial (educación, TCC, ejercicio).",
      "Amitriptilina: útil para dolor, insomnio y ánimo.",
      "Evitar reposo en cama y opioides.",
    ],
  }),
  q({
    id: "udea-real-22",
    examArea: "MEDICINA DEL DEPORTE",
    topic: "PRESCRIPCIÓN DEL EJERCICIO (METs)",
    difficulty: "medium",
    tags: ["examen-real", "actividad-fisica", "riesgo-cardiovascular"],
    statement:
      "Hombre de 44 años. Viene para prescripción de ejercicio. Antecedentes: sobrepeso, hipertensión arterial y dislipidemia; actualmente en tratamiento con losartán y atorvastatina. Peso: 82 Kg, talla: 175 cm. Se prescribió caminata, 40 minutos, 4 veces por semana a una intensidad moderada (5 METs) entre 125-135 latidos por minuto y fortalecimiento muscular dos veces por semana. Con relación al volumen de ejercicio aeróbico prescrito ¿Cuál de las siguientes afirmaciones es correcta?",
    options: [
      [
        "Fue de 11,4 METs hora por semana y es el recomendado para disminuir el riesgo de mortalidad cardiovascular",
        "Error de cálculo: 5 METs × 160 min = 800 MET·min, es decir, 13,3 MET·h, no 11,4.",
      ],
      ["Fue de 13,3 METs hora por semana y es el recomendado para disminuir el riesgo de mortalidad cardiovascular"],
      [
        "Fue de 19,7 METs hora por semana y es mayor del recomendado para disminuir el riesgo de mortalidad cardiovascular",
        "Sobreestima el volumen; además, superar la meta no sería 'excesivo' para el beneficio cardiovascular.",
      ],
      [
        "Fue de 8,2 METs hora por semana y es menor del recomendado para disminuir el riesgo de mortalidad cardiovascular",
        "Subestima el volumen: el cálculo correcto da 13,3 MET·h/semana.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina del deporte porque evalúa el cálculo del volumen de ejercicio.\n\nLa clave no es memorizar minutos.\nLa clave es:\nVolumen = METs × horas por semana: 5 METs × (40 min × 4 = 160 min = 2,67 horas) = 13,3 MET-hora por semana, dentro del rango recomendado (≈7,5-15) para reducir la mortalidad cardiovascular.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 44 años.\n- Sobrepeso.\n- HTA.\n- Dislipidemia.\n- Caminata de 40 minutos.\n- 4 veces por semana.\n- 5 METs.\n\nEsto corresponde a:\nPrescripción de ejercicio aeróbico moderado.\n\nRecordemos:\n• 1 MET: consumo en reposo.\n• Moderado: 3-5,9 METs.\n• Vigoroso: 6 METs o más.\n• Recomendación: 150-300 min moderado o 75-150 vigoroso.\n• 150 min × 5 METs = 12,5 MET-hora.\n\nPor lo tanto:\n13,3 MET-hora por semana.\n\n¿Por qué la opción B es la respuesta correcta?\nEl cálculo es correcto y cumple la recomendación.\n\n¿Por qué fallan las otras opciones?\n- Opción A: 11,4 no corresponde a 160 minutos a 5 METs.\n- Opción C: 19,7 sobreestima el volumen.\n- Opción D: 8,2 subestima el volumen.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Multiplicar minutos por METs.\"\nPero el examen exige priorizar:\nPasar a horas.\nEl dato decisivo es:\n160 minutos = 2,67 horas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Minutos por semana.\n2. Pasar a horas.\n3. Multiplicar por METs.\n4. Comparar con 7,5-15.\n5. Agregar fuerza 2 veces.\n\nPerlas de examen\n✅ MET-hora.\n✅ 150 minutos moderado.\n✅ 5 METs = moderado.\n✅ Fuerza 2 veces.\n✅ Dosis-respuesta.\n\nReferencias\n• OMS. Directrices sobre actividad física y hábitos sedentarios (2020).\n• ACSM's Guidelines for Exercise Testing and Prescription (11.ª ed.).\n• Physical Activity Guidelines for Americans (2018).",
    correct: "B",
    explanation:
      "Cálculo del volumen: intensidad × tiempo semanal.\n• Tiempo: 40 min × 4 = 160 min/semana = 2,67 h.\n• Volumen: 5 METs × 160 min = 800 MET·min/semana = 13,3 MET·h/semana.\n\nACSM/OMS: 150–300 min/semana de actividad moderada, equivalentes a ~500–1000 MET·min/semana (8,3–16,7 MET·h), es el rango asociado a la mayor reducción de mortalidad cardiovascular. 800 MET·min cae dentro de lo recomendado. Además, la frecuencia objetivo y el fortalecimiento 2 días/semana completan la prescripción FITT-VP.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, para medicina del deporte esta es TU pregunta: METs × minutos ÷ 60 = MET·hora. La meta es 500–1000 MET·min a la semana.",
    keyPoints: [
      "Volumen = METs × minutos/semana (÷ 60 para MET·h).",
      "Meta OMS/ACSM: 500–1000 MET·min/semana (150–300 min moderada).",
      "1 MET = 3,5 mL O₂/kg/min.",
    ],
  }),
  q({
    id: "udea-real-23",
    examArea: "NEUROLOGÍA",
    topic: "ACV ISQUÉMICO EN ANTICOAGULADO",
    difficulty: "hard",
    tags: ["examen-real", "acv", "urgencias"],
    statement:
      "Hombres de 58 años. Desde 4 horas previas a la consulta presenta hemiplejia derecha, afasia y asimetría facial. Antecedentes: hipertensión arterial y fibrilación auricular, anticoagulado con apixabán del cual tomó la última dosis 12 horas antes. Examen físico: Rankin modificado de 1 punto, presión arterial 182/104 mmHg, frecuencia cardiaca 78 lat/min, frecuencia respiratoria 16/min, saturación de oxígeno 93 % ambiente. Puntaje en la escala NIHSS de 15. Glucometría 118 mg/dL. Tomografía de cráneo simple sin evidencia de hemorragia intracerebral ni cambios isquémicos agudos. ¿Cuál de las siguientes es la conducta más adecuada para continuar la atención en este paciente?",
    options: [
      [
        "Indicar trombectomía mecánica",
        "La trombectomía requiere demostrar primero oclusión de un gran vaso; no se indica sin la angiografía.",
      ],
      [
        "Proceder con trombólisis intravenosa",
        "Contraindicada: tomó un anticoagulante directo hace menos de 48 horas (sin pruebas específicas de nivel normales).",
      ],
      ["Solicitar angiotomografía de cráneo y cuello"],
      [
        "Solicitar resonancia magnética con estudio de perfusión",
        "Dentro de las 6 horas no es necesaria la perfusión, y la RM retrasa la decisión; lo indicado es la angioTC inmediata.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neurología porque evalúa el ACV en paciente anticoagulado.\n\nLa clave no es la trombólisis.\nLa clave es:\nACV con NIHSS de 15 a las 4 horas, en paciente que tomó apixabán hace menos de 48 horas = la trombólisis está contraindicada; el siguiente paso es la angiotomografía para buscar oclusión de gran vaso y llevar a trombectomía.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 58 años.\n- 4 horas.\n- Hemiplejía derecha.\n- Afasia.\n- NIHSS de 15.\n- Apixabán hace 12 horas.\n- Rankin previo de 1.\n- TAC sin hemorragia.\n\nEsto corresponde a:\nACV isquémico grave en anticoagulado.\n\nRecordemos:\n• DOAC en las últimas 48 horas: no trombólisis.\n• NIHSS de 6 o más: sospechar gran vaso.\n• Angiotomografía.\n• Trombectomía hasta 24 horas.\n• La trombectomía sí es posible con anticoagulación.\n\nPor lo tanto:\nAngiotomografía.\n\n¿Por qué la opción C es la respuesta correcta?\nConfirma la oclusión que permite la trombectomía.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la trombectomía requiere demostrar primero la oclusión.\n- Opción B: el apixabán reciente contraindica la trombólisis.\n- Opción D: la RM con perfusión retrasa y no es necesaria antes de 6 horas.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Menos de 4,5 horas = trombolizar.\"\nPero el examen exige priorizar:\nLa anticoagulación.\nEl dato decisivo es:\nApixabán hace 12 horas.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. TAC.\n2. Revisar anticoagulantes.\n3. Angiotomografía.\n4. Trombectomía.\n5. Unidad de ACV.\n\nPerlas de examen\n✅ DOAC menos de 48 horas.\n✅ NIHSS alto.\n✅ AngioTAC.\n✅ Trombectomía.\n✅ Rankin previo.\n\nReferencias\n• AHA/ASA Guideline for Acute Ischemic Stroke (2019).\n• ESO Guidelines on Intravenous Thrombolysis (2021).\n• Adams y Victor. Principios de neurología.",
    correct: "C",
    explanation:
      "ACV isquémico de 4 horas, NIHSS 15 (déficit cortical: afasia + hemiplejía), en paciente anticoagulado con apixabán (última dosis hace 12 h). La trombólisis IV está contraindicada con DOAC en las últimas 48 h (salvo pruebas de actividad normales o reversión con idarucizumab en dabigatrán).\n\nEl paciente sí puede ser candidato a trombectomía mecánica (hasta 6 h, extensible a 24 h con selección por imagen), que no está contraindicada por la anticoagulación. Para indicarla se necesita demostrar oclusión de gran vaso: angiotomografía de cráneo y cuello inmediata.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, ¿anticoagulado y con ACV? Olvida el trombolítico y busca el trombo grande con angioTAC: el catéter sí le sirve.",
    keyPoints: [
      "DOAC <48 h = contraindicación para trombólisis IV.",
      "Trombectomía no está contraindicada por anticoagulación.",
      "Antes de trombectomía: angioTC para demostrar oclusión de gran vaso.",
    ],
  }),
  q({
    id: "udea-real-24",
    examArea: "URGENCIAS",
    topic: "TAQUICARDIA POR REENTRADA NODAL REFRACTARIA",
    difficulty: "medium",
    tags: ["examen-real", "arritmias", "cardiologia"],
    statement:
      "Mujer de 46 años. Ingresa al servicio de urgencias por palpitaciones y taquicardia persistente, sin dolor torácico ni dificultad respiratoria. Examen físico: presión arterial 122/80 mmHg, frecuencia cardiaca 160 lat/min, frecuencia respiratoria 23/min, saturación de oxígeno 94 % con fracción inspirada de oxígeno del 21%. EKG compatible con taquicardia por re-entrada nodal auriculoventricular. Se le realizaron maniobras vagales en supino tipo REVERT, en dos oportunidades, que no fueron efectivas luego, se realizó tratamiento secuencial de dosis adecuadas de adenosina y metoprolol intravenoso sin respuesta ¿Cuál de las siguientes es la conducta más adecuada a seguir?",
    options: [
      ["Cardioversión eléctrica sincronizada con 50 joules"],
      [
        "Reintentar maniobras vagales",
        "Ya fallaron dos veces con la técnica óptima (REVERT) y además fallaron fármacos.",
      ],
      [
        "Suministrar un bolo IV de 150 mg de amiodarona",
        "La amiodarona no es útil para terminar una reentrada nodal.",
      ],
      [
        "Suministrar un bolo IV de 50 mg de diltiazem 50 mg",
        "Dosis excesiva (lo usual es 0,25 mg/kg ≈ 15–20 mg) y combinar calcioantagonista IV tras betabloqueador IV aumenta el riesgo de hipotensión y bradicardia.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de urgencias porque evalúa la taquicardia supraventricular refractaria.\n\nLa clave no es la amiodarona.\nLa clave es:\nTRNAV estable que no responde a maniobras vagales, adenosina ni betabloqueador = cardioversión eléctrica sincronizada (50-100 J).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 46 años.\n- Palpitaciones.\n- FC de 160.\n- PA normal.\n- TRNAV.\n- Maniobras vagales sin éxito.\n- Adenosina sin éxito.\n- Metoprolol sin éxito.\n\nEsto corresponde a:\nTRNAV refractaria al manejo médico.\n\nRecordemos (AHA/ESC):\n• Maniobras vagales (REVERT).\n• Adenosina 6, luego 12 mg.\n• Betabloqueador o calcioantagonista.\n• Refractaria: cardioversión sincronizada.\n• Inestable: cardioversión de entrada.\n\nPor lo tanto:\nCardioversión.\n\n¿Por qué la opción A es la respuesta correcta?\nEs el paso indicado cuando fallan los fármacos.\n\n¿Por qué fallan las otras opciones?\n- Opción B: ya fallaron dos veces.\n- Opción C: la amiodarona no es de elección para TRNAV.\n- Opción D: combinar diltiazem tras metoprolol aumenta el riesgo de bradicardia e hipotensión, y 50 mg es una dosis excesiva.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Estable = solo fármacos.\"\nPero el examen exige priorizar:\nLa refractariedad.\nEl dato decisivo es:\nFallaron adenosina y metoprolol.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Maniobras vagales.\n2. Adenosina.\n3. Betabloqueador o calcioantagonista.\n4. Cardioversión.\n5. Ablación.\n\nPerlas de examen\n✅ REVERT.\n✅ Adenosina.\n✅ Refractaria = cardioversión.\n✅ 50-100 J.\n✅ Ablación definitiva.\n\nReferencias\n• ESC Guidelines for Supraventricular Tachycardia (2019).\n• ACC/AHA/HRS Guideline for SVT (2015).\n• Braunwald. Tratado de cardiología.",
    correct: "A",
    explanation:
      "Taquicardia supraventricular por reentrada nodal en paciente estable, refractaria a maniobras vagales (REVERT), adenosina y betabloqueador IV.\n\nESC 2019 / AHA: si fallan las maniobras vagales y los fármacos en paciente estable, el paso siguiente es la cardioversión eléctrica sincronizada (con sedación). Energía inicial para TSV de complejo estrecho regular: 50–100 J bifásico. A largo plazo: ablación por catéter (curativa en >95%).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, vagales → adenosina → betabloqueador o calcioantagonista → si nada funciona, electricidad sincronizada. No mezcles betabloqueador y diltiazem IV.",
    keyPoints: [
      "TSV estable refractaria a fármacos → cardioversión sincronizada.",
      "TSV estrecha regular: 50–100 J bifásico.",
      "Ablación: tratamiento definitivo de la reentrada nodal.",
    ],
  }),
  q({
    id: "udea-real-25",
    examArea: "URGENCIAS",
    topic: "PARO CARDÍACO EN FIBRILACIÓN VENTRICULAR",
    difficulty: "medium",
    tags: ["examen-real", "reanimacion", "aha-2020"],
    statement:
      "Hombre de 50 años, llega a un servicio de urgencias de un hospital por dolor intenso en el pecho, de 2 horas de evolución. Al llegar a triage colapsó súbitamente, dejó de responder, no respiraba y no se palpaba pulso. Se activó código azul y lo pasaron a la sala de reanimación. Le verificaron ritmo de paro, que es una fibrilación ventricular, y lo desfibrilaron con 200 J bifásico. Además de continuar el masaje cardiaco por dos minutos en una relación de 30 compresiones por dos ventilaciones y canalizar la vena ¿Cuál de los siguientes es el paso para seguir según la guía de reanimación de la AHA del 2020?",
    options: [
      [
        "Aplicar 1 ampolla de adrenalina y a los dos minutos verificar ritmo de paro",
        "En ritmo desfibrilable la adrenalina se administra después de la SEGUNDA descarga, no tras la primera.",
      ],
      [
        "Aplicar 1 ampolla de adrenalina, realizar intubación orotraqueal y a los dos minutos verificar ritmo de paro",
        "Además de adelantar la adrenalina, la intubación no es prioritaria si la ventilación con bolsa-máscara es efectiva.",
      ],
      ["Verificar ritmo de paro a los dos minutos"],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de urgencias porque evalúa el algoritmo del paro en FV.\n\nLa clave no es la adrenalina tras la primera descarga.\nLa clave es:\nFV/TV sin pulso: descarga, 2 minutos de RCP y verificar ritmo; la adrenalina se da después de la segunda descarga y la amiodarona tras la tercera.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 50 años.\n- Dolor torácico.\n- Colapso.\n- Sin pulso.\n- FV.\n- Primera descarga.\n\nEsto corresponde a:\nParo cardíaco en FV.\n\nRecordemos (AHA 2020):\n• Descarga → RCP 2 min → ritmo.\n• Segunda descarga → adrenalina.\n• Tercera descarga → amiodarona.\n• Ritmo no desfibrilable: adrenalina lo antes posible.\n• Vía aérea avanzada sin interrumpir compresiones.\n\nPor lo tanto:\nVerificar ritmo a los 2 minutos.\n\n¿Por qué la opción C es la respuesta correcta?\nSigue la secuencia del algoritmo de ritmos desfibrilables.\n\n¿Por qué fallan las otras opciones?\n- Opción A: en FV la adrenalina va después de la segunda descarga.\n- Opción B: además adelanta la adrenalina y prioriza intubar sobre las compresiones.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Paro = adrenalina ya.\"\nPero el examen exige priorizar:\nEl tipo de ritmo.\nEl dato decisivo es:\nFV tras primera descarga.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Descarga.\n2. RCP 2 minutos.\n3. Ritmo.\n4. Descarga + adrenalina.\n5. Descarga + amiodarona.\n\nPerlas de examen\n✅ Desfibrilable.\n✅ 2 minutos.\n✅ Adrenalina tras la 2.ª.\n✅ Amiodarona tras la 3.ª.\n✅ No interrumpir.\n\nReferencias\n• AHA Guidelines for CPR and ECC (2020).\n• ERC Guidelines (2021).\n• Tintinalli. Medicina de urgencias.",
    correct: "C",
    explanation:
      "Algoritmo AHA 2020 de paro con ritmo desfibrilable (FV/TV sin pulso):\n1. RCP + oxígeno + monitor → ritmo desfibrilable → DESCARGA.\n2. RCP 2 minutos + acceso IV/IO.\n3. Verificar ritmo → si sigue desfibrilable → DESCARGA.\n4. RCP 2 minutos + ADRENALINA 1 mg cada 3–5 min + considerar vía aérea avanzada.\n5. Verificar ritmo → DESCARGA → RCP + AMIODARONA 300 mg (o lidocaína).\nEn ritmos NO desfibrilables (AESP/asistolia) la adrenalina se da lo antes posible.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, en FV: choque, 2 minutos de RCP con vena, mirar ritmo. La adrenalina llega después del segundo choque y la amiodarona después del tercero.\n\n*En el material original solo se leen tres opciones.*",
    keyPoints: [
      "FV/TVSP: adrenalina tras la 2.ª descarga, amiodarona tras la 3.ª.",
      "Ciclos de 2 minutos de RCP entre verificaciones de ritmo.",
      "AESP/asistolia: adrenalina lo antes posible.",
    ],
  }),
  q({
    id: "udea-real-26",
    examArea: "URGENCIAS",
    topic: "FIBRILACIÓN AURICULAR INESTABLE",
    difficulty: "medium",
    tags: ["examen-real", "arritmias", "cardiologia"],
    statement:
      "Hombre de 60 años. Consulta por dos horas de palpitaciones y disnea. Examen físico: frecuencia cardiaca 184 lat/min, frecuencia respiratoria 28 /min, saturación periférica de oxígeno de 89 % al ambiente, presión arterial 108/70 mmHg, temperatura 36°C. Mal estado general, pálido, diaforético, somnoliento, con crépitos en ambos campos pulmonares, llenado capilar de cuatro segundos. Electrocardiograma: taquicardia, ritmo no sinusal, R-R irregular y complejos QRS menores a 120 ms alternantes en voltaje. ¿Cuál de las siguientes conductas terapéuticas es la más adecuada para este paciente?",
    options: [
      [
        "Amiodarona, 150 mg intravenosos en bolo y luego en infusión continua",
        "La amiodarona es para el paciente estable o como complemento; con signos de inestabilidad no se debe esperar su efecto.",
      ],
      [
        "Maniobra de Valsalva modificada con monitoreo electrocardiográfico continuo",
        "Las maniobras vagales no terminan una fibrilación auricular y retrasan el tratamiento del paciente inestable.",
      ],
      [
        "Metoprolol 5 mg intravenosos en bolo y tomar un electrocardiograma de control",
        "El betabloqueador IV en edema pulmonar e hipoperfusión puede precipitar choque cardiogénico.",
      ],
      ["Sedación y cardioversión eléctrica sincrónica emergente"],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de urgencias porque evalúa la fibrilación auricular inestable.\n\nLa clave no es la amiodarona.\nLa clave es:\nTaquiarritmia irregular (FA) a 184 con somnolencia, edema pulmonar, hipoxemia y mala perfusión = inestable: sedación y cardioversión eléctrica sincronizada emergente.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 60 años.\n- 2 horas.\n- FC de 184.\n- Saturación de 89 %.\n- Somnoliento.\n- Diaforético.\n- Crépitos.\n- Llenado de 4 segundos.\n- R-R irregular.\n\nEsto corresponde a:\nFA con inestabilidad.\n\nRecordemos los signos de inestabilidad:\n• Hipotensión.\n• Alteración de conciencia.\n• Choque.\n• Dolor isquémico.\n• Insuficiencia cardíaca aguda.\n• Cualquiera = cardioversión.\n\nPor lo tanto:\nCardioversión.\n\n¿Por qué la opción D es la respuesta correcta?\nRestaura el ritmo y la perfusión de inmediato.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la amiodarona tarda y puede empeorar la hipotensión.\n- Opción B: las maniobras vagales no sirven en FA.\n- Opción C: el betabloqueador empeora la falla cardíaca aguda.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"PA normal = estable.\"\nPero el examen exige priorizar:\nLa perfusión y la conciencia.\nEl dato decisivo es:\nSomnolencia y edema pulmonar.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Inestable o estable.\n2. Sedar.\n3. Cardioversión sincronizada.\n4. Anticoagular.\n5. Buscar causa.\n\nPerlas de examen\n✅ Inestabilidad no es solo hipotensión.\n✅ Sincronizada.\n✅ Sedación.\n✅ Sin vagales en FA.\n✅ Anticoagular.\n\nReferencias\n• ACC/AHA/ACCP/HRS Guideline for Atrial Fibrillation (2023).\n• AHA ACLS Guidelines (2020).\n• Braunwald. Tratado de cardiología.",
    correct: "D",
    explanation:
      "Taquicardia irregular de complejo estrecho = fibrilación auricular con respuesta ventricular rápida. El paciente está INESTABLE: alteración del estado de conciencia (somnoliento), edema pulmonar (crépitos, SatO₂ 89%), hipoperfusión (llenado capilar 4 s, diaforesis, palidez), aunque la presión aún no esté baja.\n\nTaquiarritmia inestable → cardioversión eléctrica sincronizada inmediata con sedación (FA: 120–200 J bifásico). La anticoagulación previa no debe retrasarla en la emergencia.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, inestabilidad no es solo hipotensión: confusión, edema pulmonar o mala perfusión bastan. Inestable = electricidad sincronizada.",
    keyPoints: [
      "Signos de inestabilidad: hipotensión, alteración mental, choque, dolor isquémico, falla cardíaca aguda.",
      "Taquiarritmia inestable → cardioversión sincronizada.",
      "FA: 120–200 J bifásico.",
    ],
  }),
  q({
    id: "udea-real-27",
    examArea: "MEDICINA INTERNA",
    topic: "POLIARTRITIS SERONEGATIVA",
    difficulty: "hard",
    tags: ["examen-real", "reumatologia"],
    statement:
      "Hombre de 52 años. Consulta por dolor articular de 3 meses de evolución en la segunda a quinta articulaciones metacarpofalángicas y en la tercera a quinta interfalángicas proximales de ambas manos. El dolor es de predominio matutino y se asocia a rigidez matinal de 60 minutos. Antecedentes personales: hipertensión arterial controlada con enalapril e hidroclorotiazida, obesidad. Antecedentes familiares: madre con artritis reumatoide. Examen físico: IMC 32 Kg/m², squeeze test bilateral positivo y evidencia de sinovitis en la cuarta y quinta interfalángicas proximales de la mano izquierda. Exámenes: hemograma normal, PCR 4 mg/dL (normal 0,4 a 1 mg/dL), VSG 45 mm/hora (normal hasta 10 mm/hora), ácido úrico 8,5 mg/dL (normal 3,1 a 7,8 mg/dL), factor reumatoide (FR) y anticuerpos contra el péptido citrulinado cíclico (anti CCP) negativos. ¿Cuál de las siguientes es la conducta más adecuada?",
    options: [
      [
        "Iniciar prednisolona 60 mg/día, leflunomida 20 mg/día y suplementar calcio con vitamina D puesto que tiene artritis reumatoide seronegativa con alta actividad",
        "Se adelanta al diagnóstico de exclusión, y 60 mg/día de prednisolona es una dosis excesiva para AR (se usan dosis bajas como puente).",
      ],
      [
        "Realizar radiografías comparativas de manos, caderas y rodillas para confirmar el diagnóstico más probable que es osteoartritis",
        "La osteoartritis no afecta las metacarpofalángicas, no da rigidez de 60 minutos ni eleva PCR y VSG.",
      ],
      [
        "Solicitar exámenes adicionales para evaluar la presencia de otras posibles causas de poliartritis crónica simétrica dada la negatividad del FR y anti-CCP",
      ],
      [
        "Suspender la hidroclorotiazida e iniciar alopurinol 300 mg/día más colchicina 0,5 mg/día ya que tiene una artritis gotosa crónica",
        "La hiperuricemia (por la tiazida) no es gota: la gota crónica no es simétrica de pequeñas articulaciones sin episodios agudos previos ni tofos.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de reumatología porque evalúa la poliartritis seronegativa.\n\nLa clave no es etiquetar artritis reumatoide de entrada.\nLa clave es:\nPoliartritis simétrica de pequeñas articulaciones con FR y anti-CCP negativos = antes de diagnosticar AR seronegativa hay que descartar otras causas (psoriásica, gota poliarticular, virus, LES, hemocromatosis, tiroides).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 52 años.\n- 3 meses.\n- MCF e IFP bilaterales.\n- Rigidez de 60 minutos.\n- Squeeze test positivo.\n- Sinovitis.\n- PCR y VSG altas.\n- Ácido úrico alto.\n- FR y anti-CCP negativos.\n- Hidroclorotiazida.\n\nEsto corresponde a:\nPoliartritis inflamatoria seronegativa.\n\nRecordemos el diagnóstico diferencial:\n• Artritis psoriásica.\n• Gota poliarticular.\n• Virus (hepatitis B y C, parvovirus, VIH).\n• LES (ANA).\n• Hemocromatosis.\n• Radiografías y ecografía articular.\n\nPor lo tanto:\nCompletar estudios.\n\n¿Por qué la opción C es la respuesta correcta?\nEvita tratar una enfermedad equivocada.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la dosis de prednisolona es excesiva y el diagnóstico no está confirmado.\n- Opción B: la osteoartritis no da rigidez de 60 minutos ni PCR elevada.\n- Opción D: la hiperuricemia no basta para diagnosticar gota sin cristales.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Madre con AR = AR.\"\nPero el examen exige priorizar:\nEl diagnóstico diferencial.\nEl dato decisivo es:\nSeronegativo.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Confirmar sinovitis.\n2. ANA y serologías.\n3. Radiografías.\n4. Artrocentesis si hay derrame.\n5. Tratar según diagnóstico.\n\nPerlas de examen\n✅ Squeeze test.\n✅ Seronegativo.\n✅ Diferencial amplio.\n✅ Ácido úrico no es gota.\n✅ Hidroclorotiazida.\n\nReferencias\n• ACR/EULAR Classification Criteria for RA (2010).\n• Kelley y Firestein. Tratado de reumatología.\n• Harrison. Principios de medicina interna.",
    correct: "C",
    explanation:
      "Poliartritis inflamatoria simétrica de pequeñas articulaciones (MCF e IFP), rigidez matinal >30 min, squeeze test positivo y reactantes elevados: el patrón es de artritis reumatoide, pero con FR y anti-CCP negativos.\n\nLa AR seronegativa es un diagnóstico de exclusión: antes de iniciar FARME hay que descartar otras poliartritis simétricas crónicas — virales (hepatitis B y C, parvovirus, VIH), artritis psoriásica, LES (ANA), gota/pseudogota (cristales, radiografías), hemocromatosis, sarcoidosis y paraneoplásicas. Una vez confirmada, el ancla es metotrexato (con glucocorticoide a dosis baja como puente).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, cuando el FR y el anti-CCP salen negativos, primero descarta los imitadores; luego metotrexato. Ácido úrico alto con tiazida no es gota.\n\n*Clave elaborada por el equipo Método Q (el examen no trae respuestas).*",
    keyPoints: [
      "AR seronegativa: diagnóstico de exclusión.",
      "Descartar virales, psoriásica, LES, cristales, hemocromatosis.",
      "FARME ancla: metotrexato; glucocorticoide en dosis baja como puente.",
    ],
  }),
  q({
    id: "udea-real-28",
    examArea: "MEDICINA INTERNA",
    topic: "ENFERMEDAD CORONARIA CRÓNICA",
    difficulty: "medium",
    tags: ["examen-real", "cardiologia"],
    statement:
      "Hombre de 65 años. Consulta por dolor torácico intermitente de 6 meses de evolución, que describe como opresivo y que aparece al caminar distancias largas y desaparece al descansar. Antecedentes: hipertensión arterial, dislipidemia y es fumador activo. Examen físico: no se encuentran hallazgos relevantes. Prueba de ecocardiografía de estrés con dobutamina positiva para isquemia miocárdica inducida por estrés en el territorio de la arteria circunfleja (hipocinesia en pared lateral); fracción de eyección normal. ¿Cuál de las siguientes es la conducta más adecuada en este paciente?",
    options: [
      [
        "Hospitalizar para realizar coronariografía y revascularizar según hallazgos",
        "La hospitalización es para síndrome coronario agudo; esta es angina estable.",
      ],
      ["Optimizar el tratamiento médico antes de considerar revascularización"],
      [
        "Realizar una coronariografía ambulatoria y revascularizar según hallazgos",
        "En angina estable sin criterios de alto riesgo, la estrategia invasiva inicial no reduce muerte ni infarto frente al tratamiento médico óptimo (ISCHEMIA).",
      ],
      [
        "Realizar una gammagrafía de perfusión miocárdica",
        "Ya hay una prueba de isquemia positiva; repetir otra prueba funcional no cambia la conducta.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de cardiología porque evalúa la enfermedad coronaria crónica.\n\nLa clave no es la coronariografía de entrada.\nLa clave es:\nAngina estable con isquemia en un territorio y FEVI normal = optimizar el tratamiento médico (antianginosos, estatina, antiagregante, dejar de fumar); revascularizar si persisten síntomas (estudio ISCHEMIA).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 65 años.\n- Angina de esfuerzo.\n- 6 meses.\n- HTA.\n- Dislipidemia.\n- Fumador.\n- Isquemia en circunfleja.\n- FEVI normal.\n\nEsto corresponde a:\nAngina estable.\n\nRecordemos:\n• Tratamiento médico: betabloqueador o calcioantagonista, nitratos, estatina, aspirina.\n• ISCHEMIA: revascularizar no reduce muerte en estables.\n• Revascularizar si: síntomas refractarios, tronco, FEVI baja, alto riesgo.\n\nPor lo tanto:\nTratamiento médico.\n\n¿Por qué la opción B es la respuesta correcta?\nMejora síntomas y pronóstico igual que la revascularización en este perfil.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no es un síndrome coronario agudo que requiera hospitalizar.\n- Opción C: la coronariografía se reserva para falla del tratamiento o alto riesgo.\n- Opción D: ya tiene prueba de isquemia positiva.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Isquemia = cateterismo.\"\nPero el examen exige priorizar:\nLa estabilidad.\nEl dato decisivo es:\nUn territorio y FEVI normal.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Prueba de isquemia.\n2. Tratamiento médico.\n3. Control de factores.\n4. Reevaluar.\n5. Revascularizar si falla.\n\nPerlas de examen\n✅ ISCHEMIA.\n✅ Tratamiento médico óptimo.\n✅ Dejar de fumar.\n✅ Tronco = revascularizar.\n✅ FEVI baja = revascularizar.\n\nReferencias\n• ESC Guidelines for Chronic Coronary Syndromes (2024).\n• Maron DJ, et al. ISCHEMIA. N Engl J Med (2020).\n• Braunwald. Tratado de cardiología.",
    correct: "B",
    explanation:
      "Angina estable (síndrome coronario crónico) con isquemia en un solo territorio (circunfleja), fracción de eyección normal y síntomas solo con esfuerzos grandes: no hay criterios de alto riesgo (tronco, enfermedad de 3 vasos, FEVI baja, isquemia extensa).\n\nESC 2019/2024 y estudio ISCHEMIA: el primer paso es el tratamiento médico óptimo — antiagregante (ASA), estatina de alta intensidad, antianginosos (betabloqueador o calcioantagonista, nitratos sublinguales), control de presión, y DEJAR DE FUMAR. Se considera coronariografía si los síntomas persisten pese al tratamiento o aparecen criterios de alto riesgo.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, angina estable de bajo riesgo: primero pastillas y cero cigarrillo. El cateterismo es para el que sigue con síntomas o tiene alto riesgo.",
    keyPoints: [
      "Síndrome coronario crónico de bajo riesgo → tratamiento médico óptimo.",
      "ISCHEMIA: invasivo inicial no reduce muerte/IAM en estables.",
      "Revascular si síntomas refractarios o anatomía/función de alto riesgo.",
    ],
  }),
  q({
    id: "udea-real-29",
    examArea: "MEDICINA INTERNA",
    topic: "EXACERBACIÓN DE EPOC",
    difficulty: "easy",
    tags: ["examen-real", "neumologia"],
    statement:
      "Hombre de 65 años. Acude al servicio de urgencias por una semana de aumento de la disnea, tos productiva y sibilancias. Antecedente: EPOC de larga evolución, sin antecedente de falla cardíaca. Examen físico: frecuencia respiratoria 26 /min, saturación de oxígeno del 88 % con mascarilla de oxígeno a 3 litros por minuto, uso de músculos accesorios. Gases arteriales: pH 7.32, PaCO₂ 52 mmHg, PaO₂ 58 mmHg. Creatinina: 0.9 mg/dL. ¿Cuál de las siguientes estrategias de tratamiento se le debe recomendar a este paciente para reducir el riesgo de muerte?",
    options: [
      [
        "Administrar broncodilatadores de corta acción a dosis alta y frecuente",
        "Son necesarios para los síntomas, pero no han demostrado reducir la mortalidad.",
      ],
      [
        "Administrar corticosteroides sistémicos",
        "Acortan la recuperación y reducen la falla del tratamiento, pero no la mortalidad.",
      ],
      [
        "Aumentar el flujo de oxígeno hasta lograr una saturación del 95 %",
        "En EPOC retenedor de CO₂ la meta es 88–92%; sobreoxigenar empeora la hipercapnia y la acidosis.",
      ],
      ["Iniciar ventilación mecánica no invasiva con presión positiva"],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neumología porque evalúa la exacerbación de EPOC.\n\nLa clave no es el corticoide.\nLa clave es:\nExacerbación de EPOC con acidosis respiratoria (pH 7,32, PaCO2 de 52) y trabajo respiratorio = la intervención que reduce la mortalidad es la ventilación no invasiva.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 65 años.\n- EPOC.\n- Más disnea.\n- Tos productiva.\n- FR de 26.\n- Músculos accesorios.\n- pH 7,32.\n- PaCO2 de 52.\n\nEsto corresponde a:\nExacerbación de EPOC con acidosis respiratoria.\n\nRecordemos:\n• VMNI: pH menor de 7,35 y PaCO2 mayor de 45.\n• Reduce intubación y mortalidad.\n• Broncodilatadores: síntomas.\n• Corticoides: recuperación y recaída.\n• Meta de saturación 88-92 %.\n\nPor lo tanto:\nVMNI.\n\n¿Por qué la opción D es la respuesta correcta?\nEs la única de las opciones con beneficio en mortalidad.\n\n¿Por qué fallan las otras opciones?\n- Opción A: los broncodilatadores mejoran síntomas, no la mortalidad.\n- Opción B: los corticoides aceleran la recuperación, pero no reducen la mortalidad.\n- Opción C: saturar al 95 % empeora la hipercapnia.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Todo sirve igual.\"\nPero el examen exige priorizar:\nLa mortalidad.\nEl dato decisivo es:\nAcidosis respiratoria.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Oxígeno 88-92 %.\n2. Broncodilatadores.\n3. Corticoide.\n4. Antibiótico.\n5. VMNI.\n\nPerlas de examen\n✅ pH menor de 7,35.\n✅ VMNI reduce muerte.\n✅ 88-92 %.\n✅ Prednisona 5 días.\n✅ Sin hiperoxia.\n\nReferencias\n• GOLD Report (2025).\n• ERS/ATS Guideline: Noninvasive Ventilation (2017).\n• Murray y Nadel. Tratado de medicina respiratoria.",
    correct: "D",
    explanation:
      "Exacerbación de EPOC con acidosis respiratoria hipercápnica (pH 7,32 <7,35; PaCO₂ 52 >45) y trabajo respiratorio aumentado. GOLD: indicación de ventilación no invasiva (VMNI, BiPAP), la única intervención en la exacerbación que ha demostrado REDUCIR LA MORTALIDAD y la necesidad de intubación.\n\nTodo paciente recibe además broncodilatadores de acción corta, corticoide sistémico (prednisona 40 mg × 5 días), antibiótico si el esputo es purulento, y oxígeno titulado a 88–92%.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, EPOC con pH <7,35 y CO₂ alto = BiPAP. Es lo único que te cambia la mortalidad.",
    keyPoints: [
      "pH <7,35 + PaCO₂ >45 en exacerbación → VMNI.",
      "VMNI reduce mortalidad e intubación.",
      "Meta de saturación en EPOC: 88–92%.",
    ],
  }),
  q({
    id: "udea-real-30",
    examArea: "MEDICINA INTERNA",
    topic: "ASMA LEVE EN ADULTOS",
    difficulty: "medium",
    tags: ["examen-real", "neumologia", "gina", "deporte"],
    statement:
      "Hombre de 20 años. En los últimos 3 meses presenta disnea y tos durante el día, en promedio 2 días a la semana, precipitado por el ejercicio y las bajas temperaturas ambientales. Sin síntomas nocturnos. Antecedentes: asma diagnosticada a los 15 años sin tratamiento farmacológico ni consultas recientes a urgencias; sin alergias. Examen físico: frecuencia respiratoria 18/min saturación de oxígeno 95 % al aire ambiente. Escasas sibilancias, sin signos de trabajo respiratorio. ¿Cuál de las siguientes es el mejor opción farmacológica para este paciente?",
    options: [
      [
        "Formoterol y budesonida en dosis diaria fija",
        "Para síntomas ≤2–3 días/semana no se necesita mantenimiento diario; el esquema preferido es a necesidad.",
      ],
      ["Formoterol y budesonida solo en caso de síntomas"],
      [
        "Salbutamol solo en caso de síntomas y beclometasona en dosis diaria fija",
        "Es una alternativa (ruta 2 de GINA), pero con menor reducción de crisis graves y peor adherencia que budesonida-formoterol a necesidad.",
      ],
      [
        "Salbutamol y beclometasona solo en caso de síntomas",
        "Es aceptable en GINA como alternativa, pero no es la opción preferida.",
      ],
    ],
    theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de neumología porque evalúa el asma leve en adultos.\n\nLa clave no es el salbutamol solo.\nLa clave es:\nAsma leve (síntomas 2 días por semana, sin despertares) = budesonida-formoterol a demanda (GINA paso 1-2, vía preferida), que reduce exacerbaciones graves frente a salbutamol solo.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 20 años.\n- Asma.\n- Síntomas 2 días por semana.\n- Ejercicio y frío.\n- Sin síntomas nocturnos.\n- Sin tratamiento.\n- Saturación de 95 %.\n\nEsto corresponde a:\nAsma leve.\n\nRecordemos GINA:\n• Paso 1-2: budesonida-formoterol a demanda.\n• Paso 3: dosis baja de mantenimiento y rescate.\n• Paso 4: dosis media.\n• Salbutamol solo: ya no se recomienda.\n\nPor lo tanto:\nBudesonida-formoterol a demanda.\n\n¿Por qué la opción B es la respuesta correcta?\nControla la inflamación cuando hay síntomas y reduce crisis graves.\n\n¿Por qué fallan las otras opciones?\n- Opción A: la dosis fija diaria es para pasos más altos.\n- Opción C: es válida, pero tiene menos adherencia que la opción preferida.\n- Opción D: la beclometasona a demanda separada no es el esquema recomendado.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Asma leve = salbutamol.\"\nPero el examen exige priorizar:\nEl corticoide inhalado siempre.\nEl dato decisivo es:\nSíntomas 2 días por semana.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Clasificar.\n2. Budesonida-formoterol a demanda.\n3. Educación.\n4. Técnica inhalatoria.\n5. Reevaluar.\n\nPerlas de examen\n✅ GINA.\n✅ Sin SABA solo.\n✅ MART.\n✅ Antiinflamatorio a demanda.\n✅ Menos crisis graves.\n\nReferencias\n• GINA Report (2024).\n• O'Byrne PM, et al. SYGMA 1. N Engl J Med (2018).\n• Murray y Nadel. Tratado de medicina respiratoria.",
    correct: "B",
    explanation:
      "Asma leve (síntomas 2 días/semana, sin despertares, sin crisis recientes) en adulto, con broncoespasmo inducido por ejercicio y frío.\n\nGINA (desde 2019) desaconseja el SABA solo. La ruta preferida (ruta 1) en pasos 1–2 es budesonida-formoterol a dosis baja A NECESIDAD (alivio antiinflamatorio, AIR), que reduce las exacerbaciones graves ~60% frente al salbutamol solo. También puede usarse antes del ejercicio. Si no está controlado, pasa a mantenimiento y rescate con el mismo inhalador (MART).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, para medicina del deporte: el atleta con asma leve usa budesonida-formoterol a necesidad y antes de entrenar. El salbutamol solo ya no se recomienda.",
    keyPoints: [
      "GINA: nunca SABA solo en adolescentes y adultos.",
      "Asma leve: budesonida-formoterol a necesidad (AIR).",
      "Broncoespasmo por ejercicio: budesonida-formoterol antes del esfuerzo, calentamiento.",
    ],
  }),
];
