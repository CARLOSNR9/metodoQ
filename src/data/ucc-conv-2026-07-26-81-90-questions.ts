import type { TrainingQuestion } from "@/lib/questions/types";

/**
 * Convocatoria UCC — Edición #4 (26 jul 2026) · Preguntas #81–#90.
 */
export const UCC_CONV_2026_07_26_81_90_QUESTIONS: TrainingQuestion[] = [
  {
    "id": "ucc-conv-2026-07-26-81",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - HEMATOLOGÍA / GASTROENTEROLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 32 años, previamente sano, ingresa a urgencias por un cuadro de dolor abdominal severo, distensión progresiva y aumento de perímetro abdominal en los últimos 4 días. Al interrogatorio dirigido, el paciente menciona que en los últimos meses ha notado que su primera orina de la mañana es de color \"café oscuro\" o rojizo, aclarándose durante el resto del día. Al examen físico: ictericia leve, ascitis a tensión y hepatomegalia dolorosa. Una ecografía Doppler hepatobiliar confirma trombosis aguda de las venas suprahepáticas (Síndrome de Budd-Chiari). Laboratorios: Hemoglobina 8.5 g/dL, Reticulocitos 12%, LDH 1.500 U/L, Haptoglobina indetectable. El Test de Coombs Directo es negativo. Se realiza citometría de flujo de sangre periférica que reporta ausencia severa de proteínas ancladas a glucosilfosfatidilinositol (GPI). ¿Cuál es la terapia biológica dirigida INMEDIATA que detendrá el mecanismo destructivo y protrombótico en este paciente?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Rituximab (Anti-CD20) para frenar la producción de autoanticuerpos fríos de tipo IgM.",
        "distractorProfile": "wrong_hemolytic_mechanism",
        "incorrectFeedback": "El Rituximab es útil en anemias hemolíticas por crioaglutininas o anticuerpos calientes refractarios, pero en la HPN la hemólisis no está mediada por anticuerpos (Coombs negativo), sino por falta de proteínas reguladoras de la membrana."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Eculizumab (Anti-C5) para bloquear la escisión del complemento terminal."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Alteplase (rt-PA) sistémico para lisar la trombosis venosa hepática aguda.",
        "distractorProfile": "symptomatic_vs_etiologic_therapy",
        "incorrectFeedback": "La trombólisis puede intentar recanalizar la vena, pero en la HPN la cascada trombótica es impulsada por la hemólisis intravascular continua. Sin bloquear el complemento (Eculizumab), el paciente retrombosará y morirá de falla hepática fulminante."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Trasplante de precursores hematopoyéticos de urgencia para sustituir el clon mutado.",
        "distractorProfile": "definitive_but_not_immediate",
        "incorrectFeedback": "El trasplante de médula ósea es la única cura definitiva para el defecto clonal, pero no es una terapia de rescate inmediato; requiere semanas de preparación y mieloablación, inútil para apagar la crisis hiperaguda actual."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa la hemoglobinuria paroxística nocturna.\n\nLa clave no es el rituximab.\nLa clave es:\nHemólisis Coombs negativa + orina oscura matutina + trombosis en sitio inusual (Budd-Chiari) + déficit de proteínas ancladas a GPI = hemoglobinuria paroxística nocturna: eculizumab (anti-C5).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 32 años.\n- Orina oscura en la mañana.\n- Budd-Chiari.\n- Hemólisis.\n- Coombs negativo.\n- Citometría: déficit de GPI.\n\nEsto corresponde a:\nHemoglobinuria paroxística nocturna.\n\nRecordemos la enfermedad:\n• Mutación PIGA.\n• Falta de CD55 y CD59.\n• Hemólisis por complemento.\n• Trombosis.\n• Eculizumab o ravulizumab.\n• Vacuna contra meningococo.\n\nPor lo tanto:\nEculizumab.\n\n¿Por qué la opción B es la respuesta correcta?\nBloquea el complemento.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no es autoinmune.\n- Opción C: no es la primera.\n- Opción D: no es inmediato.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hemólisis = autoinmune.\"\nPero el examen exige priorizar:\nEl complemento.\nEl dato decisivo es:\nDéficit de GPI.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Citometría.\n3. Vacunar contra meningococo.\n4. Eculizumab.\n5. Anticoagular.\n\nPerlas de examen\n✅ CD55 y CD59.\n✅ Budd-Chiari.\n✅ Eculizumab.\n✅ Meningococo.\n✅ Coombs negativo.\n\nReferencias\n• International PNH Interest Group Consensus (2021).\n• Hill A, et al. Paroxysmal nocturnal haemoglobinuria. Nat Rev Dis Primers (2017).\n• Williams. Hematología.",
    "correctOptionId": "B",
    "explanation": "El paciente cursa con **Hemoglobinuria Paroxística Nocturna (HPN)**, complicándose con una trombosis venosa de sitio inusual (Síndrome de Budd-Chiari), que es la principal causa de muerte en esta enfermedad. La HPN es un trastorno clonal adquirido donde las células sanguíneas pierden el anclaje GPI, dejando a los eritrocitos sin sus \"escudos\" protectores (CD55 y CD59) contra el propio sistema del complemento del cuerpo. Esto provoca una hemólisis intravascular mediada por complemento (orina oscura en la mañana por la concentración y acidosis nocturna que activa la vía alternativa), liberando hemoglobina libre que inactiva el óxido nítrico y genera un espasmo vascular y estado hipercoagulable brutal. El tratamiento biológico revolucionario de rescate es el **Eculizumab**, un anticuerpo monoclonal que bloquea el factor C5 del complemento, impidiendo la formación del Complejo de Ataque a la Membrana (MAC) y apagando instantáneamente la hemólisis intravascular y el riesgo trombótico.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un diagnóstico de internista puro. Las trombosis venosas abdominales (Budd-Chiari) en un paciente joven gritan \"trombofilia\" o \"Síndrome Mieloproliferativo\". Si la hemólisis da Coombs negativo, el cuerpo no está atacando con anticuerpos, sino que el glóbulo rojo está \"desnudo\" frente al complemento. Usar Trombolíticos (Opción C) en un Budd-Chiari por HPN es un abordaje ciego, porque la hemólisis masiva y la deficiencia de óxido nítrico seguirán formando nuevos coágulos instantáneamente. El Eculizumab apaga la cascada terminal del complemento; solo recuerda que, al bloquear el C5, el paciente queda indefenso contra bacterias encapsuladas, por lo que debes vacunarlo contra el meningococo obligatoriamente.",
    "keyPoints": [
      "Cuando veas: Paciente joven con Trombosis en sitios raros (Venas suprahepáticas, esplácnicas, senos cerebrales) + Hemólisis intravascular (LDH alta, haptoglobina cero) con Coombs NEGATIVO + Orina oscura por las mañanas.",
      "Debes pensar en: Hemoglobinuria Paroxística Nocturna (HPN). Se diagnostica por citometría de flujo (ausencia de CD55/CD59). Fármaco salvavidas: Eculizumab.",
      "Tema: Anemias Hemolíticas no Inmunes / HPN."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-82",
    "university": "UCC",
    "examArea": "PEDIATRÍA - REUMATOLOGÍA / NEUROLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Niña de 9 años es traída por sus padres debido a cambios severos en su comportamiento y motricidad en las últimas dos semanas. Refieren que la niña presenta movimientos espasmódicos, involuntarios e irregulares en la cara y ambas manos, y con frecuencia deja caer los objetos (\"parece torpe\"). Además, presenta labilidad emocional extrema, llorando sin motivo aparente. La madre recuerda que hace aproximadamente dos meses la niña padeció una amigdalitis severa con fiebre que fue tratada con \"remedios caseros\". Al examen físico: se documentan movimientos coreoatetósicos que desaparecen durante el sueño. Se solicita al paciente que apriete las manos del examinador, evidenciándose relajación y contracción rítmica alternante (Signo del ordeñador). A la auscultación cardíaca se detecta un soplo holosistólico apical grado II/VI. ¿Cuál es el manejo INICIAL más crítico y patogénico para frenar la progresión de la enfermedad de base, previo al control de los síntomas motores?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Administrar Ácido Valproico o Haloperidol para suprimir rápidamente los movimientos coreicos.",
        "distractorProfile": "premature_symptomatic_control",
        "incorrectFeedback": "El ácido valproico o los neurolépticos son el tratamiento sintomático de elección para la corea, pero no abordan la etiología de base; si no se erradica el estreptococo, el estímulo inmunológico cruzado continuará destruyendo las válvulas cardíacas."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Iniciar pulsos de Metilprednisolona por sospecha de Corea de Sydenham para desinflamar los ganglios basales.",
        "distractorProfile": "wrong_first_line_immunomodulator",
        "incorrectFeedback": "Los corticosteroides se reservan para la carditis severa con falla cardíaca o corea severa paralizante refractaria, pero nunca eximen del uso de penicilina para la erradicación del portador bacteriano faríngeo."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Administrar una dosis de Penicilina G Benzatínica intramuscular para erradicar el foco estreptocócico faríngeo."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Realizar un ecocardiograma y diferir medicamentos hasta descartar insuficiencia cardíaca descompensada.",
        "distractorProfile": "passive_diagnostic_delay",
        "incorrectFeedback": "El ecocardiograma es vital para estadificar la carditis, pero retrasar la inyección de penicilina benzatínica permite la exposición continua a antígenos estreptocócicos, lo cual es inaceptable en una enfermedad autoinmune post-infecciosa."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la corea de Sydenham.\n\nLa clave no es el haloperidol.\nLa clave es:\nCorea + labilidad emocional + signo del ordeñador + soplo mitral tras faringitis = fiebre reumática con corea de Sydenham: penicilina benzatínica para erradicar el estreptococo y luego profilaxis secundaria.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- 9 años.\n- Amigdalitis 2 meses antes.\n- Corea.\n- Labilidad emocional.\n- Signo del ordeñador.\n- Soplo de insuficiencia mitral.\n\nEsto corresponde a:\nFiebre reumática con corea y carditis.\n\nRecordemos la enfermedad:\n• Criterios de Jones.\n• Corea: tardía.\n• Penicilina benzatínica.\n• Profilaxis secundaria por años.\n• Corea grave: valproato o haloperidol.\n\nPor lo tanto:\nPenicilina benzatínica.\n\n¿Por qué la opción C es la respuesta correcta?\nFrena la enfermedad de base.\n\n¿Por qué fallan las otras opciones?\n- Opción A: trata el síntoma, no la causa.\n- Opción B: no es la primera línea.\n- Opción D: no se difiere la penicilina.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Corea = antipsicótico.\"\nPero el examen exige priorizar:\nLa causa.\nEl dato decisivo es:\nAmigdalitis previa.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Jones.\n2. Penicilina.\n3. Eco.\n4. Síntomas.\n5. Profilaxis secundaria.\n\nPerlas de examen\n✅ Sydenham.\n✅ Ordeñador.\n✅ Penicilina.\n✅ Profilaxis.\n✅ Jones.\n\nReferencias\n• AHA Scientific Statement: Revised Jones Criteria (2015).\n• WHO Guideline on Rheumatic Heart Disease (2024).\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "C",
    "explanation": "La paciente cursa con **Corea de Sydenham** (Mal de San Vito), un criterio mayor de la **Fiebre Reumática Aguda (FRA)**, confirmada por la historia de faringitis no tratada y el hallazgo de carditis subclínica (soplo mitral). La corea es una manifestación neurológica tardía (aparece 1 a 6 meses después de la infección por el Estreptococo del Grupo A - *S. pyogenes*). Fisiopatológicamente, los anticuerpos contra el estreptococo presentan reactividad cruzada con los ganglios basales del cerebro. Las guías de la AHA establecen que el paso OBLIGATORIO Y PRIMARIO ante cualquier diagnóstico de Fiebre Reumática (independientemente de si el cultivo faríngeo actual es negativo) es la **erradicación del patógeno con Penicilina G Benzatínica**. Esto detiene el estímulo antigénico continuo y es el inicio de la profilaxis secundaria. Solo después de la erradicación se instaura el manejo sintomático de la corea (que puede incluir Valproato, Haloperidol o esteroides si es severa).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., aquí te enfrentan a la prioridad terapéutica. El instinto te dice que a una niña con movimientos anormales severos debes darle un antiepiléptico o un neuroléptico (Opción A). Y sí, el Valproato controlará la corea. Pero si no eliminas el estreptococo que sigue escondido en las amígdalas, el sistema inmune seguirá produciendo anticuerpos que destrozarán las válvulas cardíacas de la niña. La erradicación antibiótica es innegociable y precede a la paliación sintomática. Un soplo apical en este contexto es una Insuficiencia Mitral reumática activa.",
    "keyPoints": [
      "Cuando veas: Escolar con movimientos involuntarios (corea), labilidad emocional y torpeza (Signo del ordeñador / cuchara) + Antecedente de amigdalitis hace semanas o meses + Presencia de un soplo nuevo.",
      "Debes pensar en: Fiebre Reumática Aguda (Corea de Sydenham). El paso número uno en todo paciente con FRA es erradicar el Estreptococo con Penicilina, incluso en ausencia de síntomas faríngeos actuales.",
      "Tema: Fiebre Reumática / Neurología Pediátrica."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-83",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - ENDOCRINOLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Mujer de 42 años es referida por hipertensión arterial resistente (requiriendo 4 fármacos antihipertensivos) y un episodio reciente de hipokalemia severa (2.6 mEq/L) que requirió hospitalización. Al examen físico: PA 165/100 mmHg, obesidad central (IMC 33), cara de luna llena, plétora facial, estrías violáceas anchas (>1 cm) en el abdomen y debilidad muscular proximal evidente al intentar levantarse de la silla. Ante la alta sospecha clínica de Síndrome de Cushing, ¿cuál es el abordaje de tamizaje (screening) bioquímico INICIAL MÁS apropiado y respaldado por las guías endocrinológicas actuales para establecer la presencia de hipercortisolismo endógeno?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Solicitar una medición de los niveles séricos basales de Hormona Adrenocorticotropa (ACTH) y Cortisol a las 8:00 a.m.",
        "distractorProfile": "wrong_chronological_step",
        "incorrectFeedback": "El cortisol matutino basal no sirve para tamizaje porque se solapa con valores normales y de estrés. La medición de ACTH es el paso número 2 del algoritmo, el cual se solicita ÚNICAMENTE después de haber confirmado bioquímicamente el hipercortisolismo con pruebas de supresión o depuración de 24 horas."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Realizar una Resonancia Magnética (RMN) de silla turca para descartar adenoma hipofisiario (Enfermedad de Cushing).",
        "distractorProfile": "premature_anatomical_imaging",
        "incorrectFeedback": "Realizar imágenes anatómicas antes de establecer la confirmación y la dependencia bioquímica (con ACTH) conduce a cirugías innecesarias de \"incidentalomas\" pituitarios benignos muy frecuentes en la población sana, obviando tumores adrenales o ectópicos reales."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Realizar el Test de Supresión Nocturna con 1 mg de Dexametasona (Test de Nugent) o medir el Cortisol libre en orina de 24 horas."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Prueba de estimulación con hormona liberadora de corticotropina (CRH) para diferenciar origen hipofisiario de adrenal.",
        "distractorProfile": "highly_specialized_late_step",
        "incorrectFeedback": "El test con CRH se utiliza en la Fase 3 del algoritmo, para diferenciar un Síndrome de Cushing dependiente de ACTH (Hipofisiario vs Ectópico oculto), pero no sirve como prueba de pesquisa inicial."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de endocrinología porque evalúa el orden correcto para diagnosticar el síndrome de Cushing.\n\nLa clave no es pedir ACTH o imágenes de entrada.\nLa clave es:\nSospecha de Cushing = primero confirmar el exceso de cortisol con pruebas de tamizaje (supresión con 1 mg de dexametasona, cortisol libre en orina de 24 horas o cortisol salival nocturno).\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Hipertensión resistente e hipopotasemia.\n- Obesidad central, cara de luna llena y plétora facial.\n- Estrías violáceas anchas.\n- Debilidad muscular proximal.\n\nEsto corresponde a:\nAlta sospecha de síndrome de Cushing.\n\nRecordemos el algoritmo:\n• Paso 1: confirmar el hipercortisolismo (dos pruebas anormales entre supresión con 1 mg de dexametasona, cortisol libre urinario o cortisol salival nocturno).\n• Paso 2: medir la ACTH para saber si depende o no de ella.\n• ACTH baja: origen suprarrenal; se hace TC de suprarrenales.\n• ACTH normal o alta: origen hipofisario o ectópico; resonancia de hipófisis y pruebas dinámicas (dexametasona en dosis alta, CRH, cateterismo de senos petrosos).\n\nPor lo tanto:\nSe inicia con la supresión nocturna con 1 mg de dexametasona (cortisol de la mañana siguiente mayor de 1,8 µg/dL es anormal) o el cortisol libre en orina de 24 horas. Solo cuando se confirma el hipercortisolismo se avanza a la ACTH y luego a las imágenes.\n\n¿Por qué la opción C es la respuesta correcta?\nSon las pruebas de tamizaje recomendadas por la Endocrine Society para demostrar que existe un exceso de cortisol.\n\n¿Por qué fallan las otras opciones?\n- Opción A (cortisol y ACTH basales): el cortisol de la mañana se solapa con los valores normales; la ACTH es el segundo paso.\n- Opción B (resonancia de hipófisis): sin confirmación bioquímica se encuentran incidentalomas que llevan a cirugías innecesarias.\n- Opción D (prueba con CRH): sirve para localizar el origen en el Cushing dependiente de ACTH, no para el tamizaje.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Cushing = tumor de hipófisis: pido la resonancia.\"\nPero el examen exige priorizar:\nEl orden del algoritmo diagnóstico.\nEl dato decisivo es:\nSospecha clínica sin confirmación bioquímica todavía.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Descartar corticoides exógenos.\n2. Tamizaje: supresión con 1 mg de dexametasona, cortisol urinario de 24 horas o cortisol salival nocturno.\n3. Confirmar con al menos dos pruebas anormales.\n4. Medir la ACTH.\n5. Imagen según el resultado de la ACTH.\n\nPerlas de examen\n✅ La causa más frecuente de Cushing es el uso de corticoides.\n✅ La causa endógena más frecuente es el adenoma de hipófisis (enfermedad de Cushing).\n✅ Estrías violáceas anchas y debilidad proximal son los signos más específicos.\n✅ Primero confirmar, después localizar.\n✅ Hipopotasemia marcada orienta a ACTH ectópica.\n\nReferencias\n• Endocrine Society: The Diagnosis of Cushing's Syndrome. Clinical Practice Guideline (2008) y consenso de 2021.\n• Fleseriu M, et al. Consensus on diagnosis and management of Cushing's disease. Lancet Diabetes Endocrinol (2021).\n• Williams. Tratado de endocrinología.",
    "correctOptionId": "C",
    "explanation": "La paciente presenta los signos clásicos de **Síndrome de Cushing** (estrías anchas violáceas, debilidad proximal, cara de luna llena, HTA y miopatía). El algoritmo diagnóstico del Síndrome de Cushing tiene reglas estrictas dictadas por la Endocrine Society. El primer paso (Fase 1) es DEMOSTRAR que existe exceso de cortisol. Jamás se debe medir el cortisol matutino o la ACTH en este punto, ya que el estrés o el ciclo circadiano los alteran masivamente. Las únicas tres pruebas validadas de primer nivel (screening) son: 1) **Test de Supresión con 1 mg de Dexametasona nocturna** (se da la pastilla a las 11 PM y se mide el cortisol a las 8 AM; en personas sanas el cortisol debe suprimirse < 1.8 mcg/dL), 2) **Cortisol libre en orina de 24 horas** (se necesitan 2 muestras elevadas), o 3) **Cortisol salival nocturno** (en la noche el cortisol debe ser indetectable). Solo después de confirmar el hipercortisolismo con al menos 2 de estas pruebas, se pasa a la Fase 2 (medir ACTH para saber si es dependiente o independiente de la hipófisis).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Este es el protocolo que más confunde a los estudiantes. Imagina el eje endocrino como una fábrica. Si sospechas que la fábrica produce en exceso (Cushing), primero debes probar que hay un exceso incontrolable del producto final (Cortisol) en momentos donde NO debería haberlo (en orina o tras darle un freno falso como la dexametasona). Pedir una ACTH de entrada (Opción A) es un error, porque la ACTH es pulsátil, y un valor normal no te descarta ni confirma nada si aún no sabes si hay hipercortisolismo. Y peor aún es pedir la Resonancia (Opción B) de entrada: hasta un 15% de la población general tiene microadenomas hipofisiarios \"incidentalomas\" que no hacen nada. Si ves una mancha en la RMN, asumirás erróneamente que es la causa, cuando el tumor real podría estar en la glándula suprarrenal.",
    "keyPoints": [
      "Cuando veas: Paciente con estigmas de Cushing (estrías violáceas >1 cm, giba dorsal, HTA resistente, debilidad proximal) + Necesidad de definir el PRIMER examen diagnóstico.",
      "Debes pensar en: Test de Supresión con 1 mg de Dexametasona, Cortisol urinario de 24h, o Cortisol salival nocturno. Prohibido pedir ACTH o Resonancia en el primer escalón.",
      "Tema: Endocrinología / Síndrome de Cushing."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-84",
    "university": "UCC",
    "examArea": "PEDIATRÍA - CARDIOLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un lactante masculino de 2 meses de edad, aparentemente sano y con adecuado incremento de peso hasta hace 2 semanas, es llevado a urgencias por su madre, quien refiere que el niño presenta \"ataques de llanto desconsolado, palidez extrema, sudoración fría y se agita mucho\" exclusivamente durante la lactancia, viéndose obligado a interrumpir la toma. Al examen físico: taquipneico (FR 65 rpm), diaforético, con ritmo de galope a la auscultación y hepatomegalia a 4 cm del reborde costal. No se auscultan soplos llamativos. El electrocardiograma de 12 derivaciones muestra **ondas Q anormalmente profundas y anchas en las derivaciones I, aVL y V5-V6**, asociadas a inversión de la onda T en la pared anterolateral. La radiografía de tórax revela cardiomegalia masiva. ¿Cuál es la malformación congénita subyacente responsable de este cuadro de \"angina del lactante\"?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Coartación de la Aorta preductal descompensada.",
        "distractorProfile": "heart_failure_mimic",
        "incorrectFeedback": "La coartación aórtica severa desencadena choque y falla cardíaca en neonatos (usualmente en las primeras 2 semanas al cerrarse el ductus), se acompaña clásicamente de pulsos femorales filiformes o ausentes y no produce ondas Q de necrosis lateral en el electrocardiograma."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Origen Anómalo de la Arteria Coronaria Izquierda desde la Arteria Pulmonar (ALCAPA o Síndrome de Bland-White-Garland)."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Transposición de Grandes Arterias (TGA) simple.",
        "distractorProfile": "cyanotic_neonate_trap",
        "incorrectFeedback": "La TGA debuta en las primeras horas de vida con cianosis profunda que no responde a oxígeno, no a los 2 meses con angina e isquemia lateral en el ECG, y cursa sin cardiomegalia masiva en la radiografía inicial (corazón en \"huevo\")."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Conducto Arterioso Permeable gigante con falla biventricular.",
        "distractorProfile": "left_to_right_shunt_overlap",
        "incorrectFeedback": "Un PDA gigante produce insuficiencia cardíaca hiperdinámica por hiperflujo pulmonar (sudoración, falla de medro), pero presenta casi ineludiblemente un soplo continuo en maquinaria en el borde esternal superior izquierdo y pulsos saltones periféricos (ausentes en el ALCAPA)."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa el ALCAPA.\n\nLa clave no es la coartación.\nLa clave es:\nLactante de 2 meses con \"angina\" al comer, falla cardíaca, cardiomegalia y ondas Q en I, aVL y V5-V6 = origen anómalo de la coronaria izquierda desde la pulmonar (ALCAPA).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 2 meses.\n- Llanto, palidez y sudor al comer.\n- Taquipnea.\n- Galope.\n- Hepatomegalia.\n- Q profundas laterales.\n- Cardiomegalia.\n\nEsto corresponde a:\nALCAPA.\n\nRecordemos la enfermedad:\n• Al bajar la presión pulmonar, cae el flujo coronario.\n• Isquemia lateral.\n• Insuficiencia mitral.\n• Cirugía.\n\nPor lo tanto:\nALCAPA.\n\n¿Por qué la opción B es la respuesta correcta?\nExplica la isquemia.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no da ondas Q.\n- Opción C: da cianosis al nacer.\n- Opción D: da soplo continuo.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Lactante en falla = cardiopatía con cortocircuito.\"\nPero el examen exige priorizar:\nEl ECG.\nEl dato decisivo es:\nOndas Q laterales.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. ECG.\n3. Eco.\n4. Estabilizar.\n5. Cirugía.\n\nPerlas de examen\n✅ Angina del lactante.\n✅ Q laterales.\n✅ Al comer.\n✅ Cirugía.\n✅ 2 meses.\n\nReferencias\n• AHA/ACC Guideline for Adults with Congenital Heart Disease (2018).\n• Park MK. Cardiología pediátrica.\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "B",
    "explanation": "El lactante cursa con **ALCAPA**, una de las cardiopatías congénitas más fascinantes y letales de la infancia temprana. Fisiopatológicamente, la arteria coronaria izquierda (que irriga la pared anterior y lateral del ventrículo izquierdo) nace de la arteria pulmonar en lugar de la aorta. Al nacimiento (cuando las resistencias pulmonares son altas), la sangre entra a la coronaria sin problemas. Pero a los 1-2 meses de vida, cuando las resistencias pulmonares caen bruscamente, la sangre desoxigenada \"roba\" el flujo coronario hacia la arteria pulmonar, dejando al ventrículo izquierdo completamente isquémico. El cuadro clínico es un **Infarto Agudo de Miocardio en un bebé**. La lactancia exige un alto consumo de oxígeno; el bebé sufre un dolor anginoso atroz (llanto inconsolable, palidez, diaforesis de \"sudor frío\"). El hallazgo patognomónico es el ECG: **ondas Q de necrosis profundas en las derivaciones laterales (I, aVL, V5-V6)**. El tratamiento es la cirugía correctiva urgente de reimplantación coronaria.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., en pediatría los infartos casi no existen, excepto por dos grandes entidades: el Síndrome de Kawasaki (que infarta a niños preescolares por trombosis de aneurismas) y el ALCAPA, que infarta a bebés lactantes menores por mala conexión de tuberías. El llanto al comer es el equivalente al \"dolor de pecho al subir escaleras\" del adulto. Si no reconoces las ondas Q en I y aVL como necrosis lateral en el ECG (como harías en un abuelo infartado), pensarás erróneamente en una bronquiolitis o cólicos del lactante. La Coartación (Opción A) causaría asimetría de pulsos, y el Ductus Arterioso (Opción D) cursaría con el inconfundible soplo continuo \"en maquinaria\", ambos ausentes en este bebé.",
    "keyPoints": [
      "Cuando veas: Lactante de 1 a 3 meses que llora desesperado, se pone pálido y suda frío SOLO cuando come + Signos de falla cardíaca grave sin un soplo claro + **ECG con Ondas Q de infarto** en derivaciones de pared lateral izquierda (I, aVL).",
      "Debes pensar en: ALCAPA (Origen anómalo de la coronaria izquierda). Es literalmente la \"angina de pecho del lactante\". Requiere diagnóstico ecocardiográfico urgente y cirugía.",
      "Tema: Cardiopatías Congénitas Raras / Cardiología Pediátrica."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-85",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - INFECTOLOGÍA / NEFROLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 38 años, trabajador agrícola del piedemonte costero de Nariño. Acude a urgencias por un cuadro de 6 días de fiebre alta (40°C), cefalea frontal intensa, escalofríos y un **dolor muscular extremo en las pantorrillas y los muslos**, el cual le dificulta caminar. Al examen físico: paciente en regular estado general, ictericia mucocutánea franca y se observa una **inyección conjuntival severa sin secreción purulenta** (sufusión conjuntival bilateral). En las últimas 24 horas, la producción de orina ha caído a 300 cc. Paraclínicos: Leucocitos 18,500/mm³, Plaquetas 45,000/mm³, Bilirrubina Total 14 mg/dL (Bilirrubina Directa 12 mg/dL), AST 110 U/L, ALT 95 U/L (leve elevación). BUN 85 mg/dL y Creatinina de 3.5 mg/dL. Se descarta paludismo mediante gota gruesa. ¿Cuál es el diagnóstico clínico más probable y la terapia antibiótica INMEDIATA requerida para este síndrome multisistémico?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Dengue Grave hemorrágico; no requiere antibióticos, el manejo es soporte agresivo con cristaloides.",
        "distractorProfile": "tropical_fever_overlap",
        "incorrectFeedback": "El dengue grave causa trombocitopenia y choque, pero la ictericia masiva (14 mg/dL) es una complicación hepática excepcional y tardía, y la falla renal primaria no es el órgano diana característico como sí lo es en el Síndrome de Weil."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Enfermedad de Weil (Leptospirosis severa); iniciar Penicilina G cristalina intravenosa o Ceftriaxona de forma inmediata."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Fiebre Amarilla complicada; iniciar Ribavirina intravenosa y aislamiento para vectores.",
        "distractorProfile": "wrong_viral_therapy_in_tropical_fever",
        "incorrectFeedback": "La fiebre amarilla es letal y da ictericia/falla renal, pero su tratamiento es de soporte vital puro; la ribavirina no tiene ninguna eficacia antiviral probada y no es un estándar de tratamiento."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Hepatitis Viral Aguda tipo B; manejo de soporte hepatológico exclusivo, los riñones fallan por síndrome hepatorrenal secundario.",
        "distractorProfile": "hepatic_biochemical_mismatch",
        "incorrectFeedback": "Las hepatitis virales agudas fulminantes que producen 14 mg/dL de bilirrubina cursarían obligatoriamente con transaminasas (ALT y AST) en rangos superiores a los 1,000 U/L. El paciente tiene transaminasas casi normales, descartando necrosis hepatocelular primaria masiva."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa la leptospirosis grave.\n\nLa clave no es el dengue.\nLa clave es:\nTrabajador agrícola con fiebre, mialgias intensas en pantorrillas, sufusión conjuntival, ictericia y falla renal = enfermedad de Weil (leptospirosis grave): penicilina G o ceftriaxona IV.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Agricultor.\n- Fiebre.\n- Mialgia en pantorrillas.\n- Sufusión conjuntival.\n- Ictericia.\n- Oliguria.\n- Plaquetas bajas.\n- Transaminasas poco elevadas.\n\nEsto corresponde a:\nEnfermedad de Weil.\n\nRecordemos la enfermedad:\n• Orina de ratas.\n• Agua contaminada.\n• Tríada: ictericia, falla renal, hemorragia.\n• Bilirrubina alta con transaminasas casi normales.\n• Penicilina o ceftriaxona.\n• Doxiciclina en casos leves.\n\nPor lo tanto:\nPenicilina o ceftriaxona.\n\n¿Por qué la opción B es la respuesta correcta?\nEncaja todo.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no da ictericia así.\n- Opción C: la fiebre amarilla tiene transaminasas muy altas.\n- Opción D: no da mialgias.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Fiebre tropical = dengue.\"\nPero el examen exige priorizar:\nLos músculos y los ojos.\nEl dato decisivo es:\nSufusión conjuntival.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Laboratorios.\n3. Antibiótico.\n4. Soporte renal.\n5. Notificar.\n\nPerlas de examen\n✅ Pantorrillas.\n✅ Sufusión.\n✅ Ictericia.\n✅ Falla renal.\n✅ Penicilina.\n\nReferencias\n• WHO Guidance on Human Leptospirosis (2003).\n• Guía INS Colombia: Leptospirosis.\n• Mandell, Douglas y Bennett. Enfermedades infecciosas.",
    "correctOptionId": "B",
    "explanation": "El paciente cursa con **Leptospirosis severa o Síndrome de Weil**. Es una zoonosis endémica en zonas rurales y tropicales, transmitida por el contacto con orina de roedores u otros animales (a través del agua estancada o lodo en agricultores). La fase inmunitaria (severa) presenta una tríada clásica e inconfundible: **Ictericia profunda + Insuficiencia Renal Aguda oligúrica + Hemorragias/Trombocitopenia**, acompañada del hallazgo físico patognomónico: la **sufusión conjuntival** (ojos intensamente rojos pero limpios de pus) y el dolor atroz en los músculos gemelos (pantorrillas). Un detalle de laboratorio pivote es la ictericia \"rubínica\": bilirrubinas altísimas pero con transaminasas (AST/ALT) apenas discretamente elevadas (a diferencia de la hepatitis viral donde estarían en miles). El tratamiento empírico de rescate para la leptospirosis grave debe instaurarse de inmediato con **Penicilina G intravenosa** o Ceftriaxona.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Enfrentarse a la fiebre del trópico requiere un ojo de lince. Si el paciente tiene fiebre, está amarillo y tiene plaquetas bajas, las opciones son Dengue, Malaria, Fiebre Amarilla o Leptospirosis. ¿Cómo descifras el enigma? La Malaria cae por la gota gruesa negativa. El Dengue grave (Opción A) no produce típicamente ictericia tan marcada como manifestación inicial, sino hemoconcentración profunda y choque por fuga capilar. La Leptospirosis te grita su nombre en la cara del paciente: la \"sufusión conjuntival\" (vasos dilatados en los ojos sin secreción) y el dolor en las pantorrillas que le impide caminar. Ponerle Penicilina le detiene el daño capilar sistémico. Ojo: al matar la leptospira masivamente con la penicilina, el paciente puede hacer una Reacción de Jarisch-Herxheimer (fiebre y taquicardia de rebote en las primeras 24 horas), lo cual es normal.",
    "keyPoints": [
      "Cuando veas: Agricultor o persona expuesta a aguas estancadas/lodo con fiebre alta y dolor masivo de pantorrillas + Ojos rojos sin lagañas (sufusión conjuntival) + Ictericia profunda + Falla Renal Aguda + Plaquetas bajas.",
      "Debes pensar en: Enfermedad de Weil (Leptospirosis icterohemorrágica). Tratamiento antibiótico de elección: Penicilina G intravenosa o Ceftriaxona. Las transaminasas solo suben levemente pese a la gran ictericia.",
      "Tema: Infectología Tropical / Leptospirosis."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-86",
    "university": "UCC",
    "examArea": "PEDIATRÍA - GASTROENTEROLOGÍA / RADIOLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un lactante masculino de 1 mes de vida es llevado al servicio de urgencias por vómitos repetitivos desde la noche anterior. La madre asegura que los vómitos son de color amarillo verdoso oscuro (biliosos). El paciente no ha presentado diarrea, pero está visiblemente letárgico, pálido y con signos de deshidratación moderada. Al examen físico: abdomen no distendido, suave, sin defensa muscular y ruidos hidroaéreos presentes. Los signos vitales son relativamente estables y no hay evidencia de choque franco. Ante el hallazgo ineludible de vómito bilioso en el neonato, se realiza una radiografía simple de abdomen que muestra el signo de la \"doble burbuja\", pero **con presencia de gas en el intestino distal (colon)**. Debido a la estabilidad del paciente y al hallazgo radiológico, ¿cuál es el examen contrastado de ORO e inmediato que debe definir la conducta quirúrgica?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Ecografía abdominal en tiempo real para evaluar el grosor del músculo pilórico.",
        "distractorProfile": "hypertrophic_pyloric_stenosis_trap",
        "incorrectFeedback": "La estenosis del píloro produce característicamente vómitos postprandiales progresivos y en proyectil, pero son estrictamente NO biliosos, dado que la obstrucción ocurre en la salida gástrica (pre-ampular)."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Colon por enema con bario para descartar tapón meconial o atresia ileal.",
        "distractorProfile": "lower_gi_investigation_in_upper_gi_obstruction",
        "incorrectFeedback": "El enema opaco diagnostica patología distal (Hirschsprung, atresias bajas, íleo meconial), pero el vómito bilioso de inicio súbito a las 4 semanas de vida es un signo de patología duodenal/yeyunal alta (vólvulo) y requiere evaluación del tracto superior."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Serie de vías digestivas altas (SEGD) con medio de contraste para evaluar la posición de la unión duodeno-yeyunal (Ángulo de Treitz)."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Tomografía Computarizada (TC) de abdomen con contraste intravenoso para buscar bandas obstructivas.",
        "distractorProfile": "unnecessary_radiation_and_delay",
        "incorrectFeedback": "La TC no tiene el dinamismo fluoroscópico necesario para evaluar en tiempo real el paso del contraste por la unión duodeno-yeyunal y expone al lactante a radiación masiva sin justificación sobre la fluoroscopia estándar."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa la malrotación intestinal.\n\nLa clave no es la ecografía del píloro.\nLa clave es:\nLactante con vómito bilioso y paciente estable = serie gastroduodenal (SEGD) para ver el ángulo de Treitz y descartar malrotación con vólvulo.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 1 mes.\n- Vómito bilioso.\n- Letargia.\n- Deshidratación.\n- Abdomen blando.\n- Doble burbuja con gas distal.\n\nEsto corresponde a:\nProbable malrotación con vólvulo.\n\nRecordemos la enfermedad:\n• Vómito bilioso = urgencia.\n• Vólvulo: isquemia rápida.\n• SEGD: Treitz a la derecha.\n• Inestable: cirugía directa.\n• Ladd.\n\nPor lo tanto:\nSEGD.\n\n¿Por qué la opción C es la respuesta correcta?\nEs el estudio de elección.\n\n¿Por qué fallan las otras opciones?\n- Opción A: el píloro no da vómito bilioso.\n- Opción B: no evalúa el duodeno.\n- Opción D: no es el estudio de elección.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Abdomen blando = no es grave.\"\nPero el examen exige priorizar:\nEl vómito bilioso.\nEl dato decisivo es:\nVerde.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Vómito bilioso.\n2. Estabilizar.\n3. SEGD.\n4. Ladd.\n5. Inestable: cirugía.\n\nPerlas de examen\n✅ Bilioso.\n✅ Treitz.\n✅ SEGD.\n✅ Vólvulo.\n✅ Ladd.\n\nReferencias\n• APSA Guideline on Malrotation.\n• Holcomb y Ashcraft. Cirugía pediátrica.\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "C",
    "explanation": "El paciente cursa con **vómito bilioso**, un signo de alerta roja que indica obstrucción intestinal post-ampular (usualmente una catástrofe quirúrgica inminente como el Vólvulo de intestino medio). La radiografía simple de abdomen mostró la \"doble burbuja\" (que clásicamente se asocia a Atresia Duodenal, pero en la atresia duodenal completa NO HAY gas distal en el intestino). Al haber gas distal, la obstrucción es incompleta y el diagnóstico número uno a descartar es la **Malrotación Intestinal con vólvulo incipiente**. Dado que el paciente está **estable** y sin signos de peritonitis o choque, el estándar de oro radiológico mandatorio es la **Serie de Vías Digestivas Altas (SEGD) con contraste hidrosoluble o bario**. Este examen permite visualizar la anatomía del duodeno: si el ligamento o Ángulo de Treitz NO cruza la línea media hacia la izquierda y el duodeno asume una forma de \"sacacorchos\" (corkscrew sign), se confirma la malrotación/vólvulo, dictando intervención quirúrgica urgente (Procedimiento de Ladd).\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Esta es la continuación natural del vólvulo intestinal. Si el bebé con vólvulo llega casi muerto, pálido y con peritonitis, no lo mandas a rayos X, el cirujano lo abre en quirófano. Pero este bebé está *estable*, tiene el abdomen blando y sus signos vitales aguantan. Meter a quirófano a todo bebé que vomita verde es un exceso; debes confirmar el diagnóstico anatómicamente. La SEGD es la reina del vómito verde. La Ecografía (Opción A) evalúa el Píloro (Estenosis Hipertrófica del Píloro), pero en la hipertrofia pilórica el vómito NUNCA es verde (bilioso), es vómito blanco alimentario porque la obstrucción está \"arriba\" de la salida de la bilis.",
    "keyPoints": [
      "Cuando veas: Neonato o lactante menor con VÓMITO BILIOSO + Paciente ESTABLE, sin choque, con abdomen blando + Rx simple: Puede ser normal o mostrar doble burbuja con aire distal.",
      "Debes pensar en: Descartar Malrotación Intestinal con Vólvulo. El estudio OBLIGATORIO en el niño estable es la **Serie de Vías Digestivas Altas (SEGD)**. Si estuviera chocado/peritonitis, iría a laparotomía directa.",
      "Tema: Cirugía Pediátrica / Malrotación Intestinal."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-87",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - NEUMOLOGÍA / NEFROLOGÍA",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Mujer de 35 años, de ascendencia afrodescendiente, consulta por tos seca persistente, fatiga y pérdida de 4 kg en los últimos 3 meses. Al interrogatorio, reporta además síntomas inespecíficos de sed excesiva y volumen urinario muy alto (poliuria). Examen físico: se palpan adenopatías cervicales bilaterales rodaderas, no dolorosas. Los paraclínicos destacan: Creatinina sérica 1.8 mg/dL (elevada), **Calcio sérico corregido 12.5 mg/dL (Hipercalcemia)** y Fósforo 3.5 mg/dL. El nivel de Hormona Paratiroidea intacta (PTHi) se encuentra suprimido (10 pg/mL) y el nivel de PTHrP es indetectable. El nivel de 25-hidroxivitamina D es normal, pero el nivel de **1,25-dihidroxivitamina D (Calcitriol) es exageradamente alto**. La radiografía de tórax revela francas adenopatías hiliares bilaterales y un infiltrado reticulonodular perihiliar. Ante el diagnóstico pulmonar e inmunológico de base, ¿cuál es el tratamiento farmacológico MÁS efectivo que atacará directamente la enzima aberrante causante de esta hipercalcemia renal y sistémica?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Bifosfonatos intravenosos (Pamidronato) para inhibir la resorción osteoclástica del hueso.",
        "distractorProfile": "oncology_treatment_overlap",
        "incorrectFeedback": "Los bifosfonatos son el pilar del tratamiento de la hipercalcemia osteolítica (mieloma, metástasis óseas) o humoral por PTHrP. En la sarcoidosis, el mecanismo principal es la hiperabsorción intestinal mediada por Vitamina D, por lo que los esteroides son inmensamente superiores y atacan la raíz del problema."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Glucocorticoides sistémicos (Prednisona oral) para apagar la actividad inflamatoria enzimática de los macrófagos."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Diuréticos de asa (Furosemida) a altas dosis para forzar una calciuresis sostenida en la nefrona distal.",
        "distractorProfile": "obsolete_renal_flush_therapy",
        "incorrectFeedback": "La furosemida aumenta la calciuresis, pero agrava la deshidratación y la lesión renal prerenal causada por el calcio. Solo se usa si hay franca sobrecarga de volumen cardíaco."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Suplementación con Cinacalcet para reactivar y sensibilizar los receptores sensores de calcio inactivos.",
        "distractorProfile": "wrong_hypercalcemia_mechanism",
        "incorrectFeedback": "El Cinacalcet (calcimimético) actúa exclusivamente \"engañando\" a las glándulas paratiroideas para que bajen su producción de PTH en hiperparatiroidismo. En esta paciente, la PTH ya está fisiológicamente suprimida a 10 pg/mL en un intento fallido del cuerpo de frenar el calcio, por lo que el fármaco no tiene blanco terapéutico."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa la hipercalcemia por enfermedades granulomatosas y su tratamiento específico.\n\nLa clave no es el bisfosfonato.\nLa clave es:\nHipercalcemia con PTH baja, PTHrP indetectable y calcitriol alto en un paciente con adenopatías hiliares = sarcoidosis: los corticoides frenan la producción de vitamina D activa por los macrófagos.\n\n¿Qué está ocurriendo realmente?\nLa paciente presenta:\n- Tos seca, fatiga y pérdida de peso.\n- Sed y poliuria.\n- Adenopatías cervicales e hiliares bilaterales con infiltrado reticulonodular.\n- Creatinina de 1,8 y calcio de 12,5.\n- PTH suprimida y PTHrP indetectable.\n- 25-OH vitamina D normal y 1,25-OH vitamina D muy alta.\n\nEsto corresponde a:\nHipercalcemia por sarcoidosis.\n\nRecordemos la fisiopatología:\n• Los macrófagos del granuloma producen la enzima 1-alfa-hidroxilasa sin control.\n• Convierten la vitamina D en su forma activa (calcitriol).\n• El calcitriol aumenta la absorción de calcio en el intestino.\n• La PTH se suprime como respuesta.\n• El exceso de calcio produce poliuria, deshidratación y daño renal.\n\nPor lo tanto:\nSe hidrata con solución salina y se inician corticoides (prednisona), que inhiben la 1-alfa-hidroxilasa de los macrófagos y controlan la inflamación granulomatosa. Se recomienda evitar los suplementos de vitamina D y calcio y la exposición solar excesiva.\n\n¿Por qué la opción B es la respuesta correcta?\nLos corticoides atacan la causa: apagan la enzima de los macrófagos que produce el calcitriol y normalizan el calcio en pocos días.\n\n¿Por qué fallan las otras opciones?\n- Opción A (bisfosfonatos): actúan sobre el hueso, pero aquí el calcio viene del intestino.\n- Opción C (furosemida en dosis altas): empeora la deshidratación y la lesión renal; solo sirve si hay sobrecarga de volumen.\n- Opción D (cinacalcet): baja la PTH, que ya está suprimida.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hipercalcemia = bisfosfonato.\"\nPero el examen exige priorizar:\nDe dónde viene el calcio.\nEl dato decisivo es:\nPTH baja con calcitriol alto.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Medir la PTH.\n2. PTH alta: hiperparatiroidismo.\n3. PTH baja: medir PTHrP y vitamina D.\n4. Calcitriol alto: enfermedad granulomatosa o linfoma; tratar con corticoides.\n5. Hidratación en todos los casos.\n\nPerlas de examen\n✅ Sarcoidosis: adenopatías hiliares bilaterales.\n✅ Granulomas producen calcitriol.\n✅ Tratamiento de la hipercalcemia granulomatosa: corticoides.\n✅ PTHrP alta: cáncer (escamoso, renal).\n✅ La ECA sérica puede estar elevada en la sarcoidosis.\n\nReferencias\n• ATS Clinical Practice Guideline: Diagnosis and Detection of Sarcoidosis (2020).\n• ERS: Clinical practice guidelines on treatment of sarcoidosis (2021).\n• Harrison. Principios de medicina interna.",
    "correctOptionId": "B",
    "explanation": "La paciente cursa con **Sarcoidosis** (una enfermedad granulomatosa sistémica), manifestada por tos seca, adenopatías hiliares bilaterales en la radiografía (\"Linfoma de Löfgren\" o estadios II radiológicos) y un compromiso renal/metabólico. Fisiopatológicamente, la hipercalcemia de las enfermedades granulomatosas (Sarcoidosis, Tuberculosis, Linfomas) es impulsada por los **macrófagos** activados dentro del granuloma. Estos macrófagos expresan la enzima **1-alfa-hidroxilasa** de manera autónoma, convirtiendo la 25-OH-Vitamina D circulante en la forma superactiva **1,25-(OH)2-Vitamina D (Calcitriol)**. Esto provoca una absorción masiva de calcio en el intestino (hipercalcemia y supresión secundaria de la PTH) y la posterior nefrocalcinosis (poliuria y falla renal). El tratamiento de elección de primera línea, mágico y fisiológicamente específico para esta hipercalcemia mediada por granulomas, son los **Glucocorticoides (Prednisona)**. Los esteroides inhiben rápidamente la actividad de la 1-alfa-hidroxilasa en el macrófago y apagan la inflamación sarcoidea, normalizando el calcio en pocos días.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Un escenario excelente para entender de dónde viene el calcio. Si la PTH está baja, el culpable no es la paratiroides. Si la PTHrP está indetectable, no es un cáncer escamoso que destruye el hueso. Si los macrófagos están produciendo Vitamina D activa en las sombras del pulmón, el calcio viene de los intestinos (porque la Vitamina D hace que el paciente absorba todo el calcio de la comida). Dar bisfosfonatos (Opción A) en este caso es de segunda línea y menos eficaz, porque los bisfosfonatos paralizan al hueso, pero el problema real es que el intestino está pasando kilos de calcio a la sangre impulsado por el calcitriol granulomatoso. Le das Prednisona y \"matas\" a los macrófagos rebeldes.",
    "keyPoints": [
      "Cuando veas: Paciente joven/mediana edad con adenopatías hiliares bilaterales en Rx Tórax + Hipercalcemia con PTH baja (suprimida) + 1,25-(OH)2-Vitamina D (Calcitriol) muy alta.",
      "Debes pensar en: Hipercalcemia granulomatosa por Sarcoidosis (o TBC). Fisiopatología: Macrófagos producen 1-alfa-hidroxilasa. Tratamiento mágico: Glucocorticoides (apagan la enzima).",
      "Tema: Neumología / Sarcoidosis / Trastornos del Calcio."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-88",
    "university": "UCC",
    "examArea": "PEDIATRÍA - NEUMOLOGÍA / OTORRINOLARINGOLOGÍA",
    "topic": "PEDIATRÍA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un lactante masculino de 6 meses de edad es evaluado por un cuadro de estridor inspiratorio y espiratorio (bifásico) persistente que ha estado presente desde el nacimiento y ha empeorado progresivamente. Los padres relatan que el estridor se vuelve extremadamente ruidoso cuando el niño es alimentado con biberón (tomas largas), acompañado ocasionalmente de episodios de cianosis y tos de ahogo (disfagia). Curiosamente, la madre descubrió que cuando le **extiende el cuello hacia atrás** al dormir, el estridor mejora de forma espectacular. Una laringoscopia directa realizada por otorrinolaringología reporta cuerdas vocales, glotis y epiglotis anatómicamente normales. Se realiza un tránsito esofágico con bario (Esofagograma) que documenta dos indentaciones (compresiones extrínsecas) severas, una en la cara anterior de la tráquea y otra profunda en la cara posterior del esófago. ¿Cuál es el diagnóstico malformativo más probable que exige corrección quirúrgica torácica precoz?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Anillo Vascular verdadero (ej. Doble Arco Aórtico)."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Laringomalacia severa con colapso supraglótico inspiratorio.",
        "distractorProfile": "common_benign_stridor_trap",
        "incorrectFeedback": "La laringomalacia produce estridor inspiratorio que empeora con el llanto y el supino, pero la laringoscopia reportada en la viñeta fue \"anatómicamente normal\", descartando de tajo esta alteración glótica flácida."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Fístula traqueoesofágica tipo H sin atresia aislada.",
        "distractorProfile": "wrong_dysphagia_mechanism",
        "incorrectFeedback": "La fístula en \"H\" produce accesos de tos con la alimentación (porque la leche se va directo a los pulmones), pero no genera estridor bifásico en reposo, y el esofagograma no mostraría compresiones extrínsecas sólidas de las paredes."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Arteria innominada anómala que comprime la cara anterior de la tráquea exclusivamente.",
        "distractorProfile": "incomplete_vascular_ring",
        "incorrectFeedback": "El \"Sling\" o asa de la arteria pulmonar o innominada produce compresión exclusivamente anterior (en la tráquea) y asfixia, pero NO causa compresión posterior en el esófago (por lo que el paciente rara vez tendría disfagia franca y el bario no mostraría compresión posterior)."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de pediatría porque evalúa los anillos vasculares.\n\nLa clave no es la laringomalacia.\nLa clave es:\nEstridor bifásico que mejora con extensión del cuello + disfagia + compresión anterior de la tráquea y posterior del esófago = anillo vascular (doble arco aórtico).\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 6 meses.\n- Estridor bifásico.\n- Empeora al comer.\n- Mejora con extensión del cuello.\n- Laringe normal.\n- Compresión anterior y posterior.\n\nEsto corresponde a:\nAnillo vascular.\n\nRecordemos la enfermedad:\n• Doble arco aórtico: el más frecuente.\n• Compresión del esófago y la tráquea.\n• Esofagograma.\n• Angio-TC.\n• Cirugía.\n\nPor lo tanto:\nDoble arco aórtico.\n\n¿Por qué la opción A es la respuesta correcta?\nExplica las dos compresiones.\n\n¿Por qué fallan las otras opciones?\n- Opción B: la laringe es normal.\n- Opción C: no da compresión.\n- Opción D: solo comprime la tráquea.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Estridor del lactante = laringomalacia.\"\nPero el examen exige priorizar:\nEl esofagograma.\nEl dato decisivo es:\nCompresión posterior del esófago.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Sospechar.\n2. Laringoscopia.\n3. Esofagograma.\n4. Angio-TC.\n5. Cirugía.\n\nPerlas de examen\n✅ Bifásico.\n✅ Extensión del cuello.\n✅ Disfagia.\n✅ Doble arco.\n✅ Cirugía.\n\nReferencias\n• AHA Scientific Statement: Vascular Rings (2023).\n• Holcomb y Ashcraft. Cirugía pediátrica.\n• Nelson. Tratado de pediatría.",
    "correctOptionId": "A",
    "explanation": "El paciente cursa con la presentación estelar de un **Anillo Vascular Congénito** (siendo el Doble Arco Aórtico el más frecuente y sintomático). En esta malformación embriológica de los arcos branquiales, la tráquea y el esófago quedan \"atrapados y ahorcados\" en un anillo cerrado de grandes vasos que salen del corazón. La clave clínica perfecta para el examen es un estridor que \"está desde el nacimiento\", tiene un **empeoramiento con la deglución** (al tragar leche, el esófago se infla, quitándole espacio a la tráquea dentro del anillo y causando asfixia) y la maniobra postural mágica: la **hiperextensión del cuello** \"estira\" la tráquea hacia arriba, aflojando temporalmente la soga vascular. La laringoscopia normal descarta patología laríngea. El esofagograma con bario sella el diagnóstico inicial al mostrar compresión **en ambos lados (anterior y posterior)** de la columna de contraste, diferenciándolo de las \"asas\" anómalas que solo comprimen de un lado.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., debes diferenciar el estridor benigno del estridor mortal. La Laringomalacia (Opción B) es la causa de estridor más común del mundo en bebés, PERO su estridor es puramente inspiratorio, mejora cuando pones al bebé boca abajo (prono) y la laringoscopia revela la típica epiglotis en \"forma de omega\" que se colapsa. Además, la laringomalacia rara vez causa disfagia o atragantamientos severos por la comida. El doble arco aórtico es un dogal alrededor de los dos tubos de la vida (esófago y tráquea); si el niño toma un biberón, el esófago se distiende y aplasta a la tráquea contra el arco aórtico anterior, ahogándolo en silencio. Si el niño no se opera (seccionar uno de los arcos vasculares), puede sufrir muerte súbita por compresión traqueal aguda.",
    "keyPoints": [
      "Cuando veas: Estridor crónico (desde semanas/meses) de tipo BIFÁSICO (no solo inspiratorio) + Disfagia o empeoramiento del estridor al comer (llorar al tragar o cianosis) + El bebé duerme con el cuello hiperextendido (para abrir la vía).",
      "Debes pensar en: Anillo Vascular (Doble Arco Aórtico). Requiere Esofagograma (compresión anterior y posterior) y Angio-Resonancia para planear la sección quirúrgica del anillo vascular.",
      "Tema: Malformaciones Torácicas / Anillos Vasculares."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-89",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - NEUROLOGÍA / URGENCIAS",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Hombre de 52 años, de condición de calle, con historial de trastorno por consumo severo de alcohol de 20 años de evolución, es traído al servicio de urgencias por la policía, quienes lo encontraron durmiendo en un parque bajo temperaturas congelantes. Al ingreso: el paciente está estuporoso, despierta al llamado fuerte, balbucea incoherencias y está sudoroso. Una glucometría capilar inmediata reporta **45 mg/dL** (Hipoglucemia profunda). El médico de triaje ordena la infusión de un bolo de Dextrosa al 50% (DAD 50%) IV. Justo antes de infundir la dextrosa, otro médico nota que los ojos del paciente presentan movimientos rápidos horizontales involuntarios (nistagmo bidireccional franco) y al intentar levantarlo de la camilla, el paciente muestra una incapacidad total para mantenerse de pie por una ataxia troncal muy severa. ¿Cuál es el fármaco de administración INMEDIATA Y PREVIA (o simultánea) al paso de la Dextrosa que es OBLIGATORIO para evitar un daño neurológico permanente y amnésico profundo?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Administrar Bicarbonato de Sodio intravenoso para corregir la acidosis láctica por hipotermia.",
        "distractorProfile": "wrong_metabolic_target",
        "incorrectFeedback": "La administración de bicarbonato no restaura la vía metabólica neuronal primaria bloqueada por la deficiencia de la vitamina y no previene la neurodegeneración del diencéfalo inducida por la carga aguda de carbohidratos."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Infusión rápida de Vitamina B1 (Tiamina) a dosis altas por vía intravenosa."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Inyección de Haloperidol intramuscular profundo para suprimir el nistagmo y agitación inminente.",
        "distractorProfile": "chemical_restraint_masking_etiology",
        "incorrectFeedback": "Tratar el nistagmo o la confusión como un síntoma psiquiátrico de abstinencia pura (delirium tremens) con antipsicóticos enmascara la necrosis cerebral en curso y no protege la viabilidad de las neuronas que requieren cofactores inmediatos."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Administrar Piridoxina (Vitamina B6) intravenosa como antídoto principal de la hepatotoxicidad.",
        "distractorProfile": "wrong_b_vitamin_deficiency",
        "incorrectFeedback": "La piridoxina (B6) es el tratamiento de rescate para la toxicidad por isoniazida (antituberculoso) y las convulsiones neonatales dependientes de B6, pero la oftalmoplejía y ataxia en alcohólicos son privativas de la falta del cofactor de la tiamina (B1)."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de urgencias porque evalúa la encefalopatía de Wernicke y el orden entre la tiamina y la glucosa.\n\nLa clave no es corregir la glucosa a toda costa primero.\nLa clave es:\nAlcohólico con confusión, nistagmo y ataxia = encefalopatía de Wernicke: tiamina IV en dosis altas antes o junto con la dextrosa.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- Alcoholismo crónico de 20 años y desnutrición.\n- Estupor con glucometría de 45 mg/dL.\n- Nistagmo horizontal.\n- Ataxia troncal grave.\n\nEsto corresponde a:\nEncefalopatía de Wernicke con hipoglucemia.\n\nRecordemos la fisiopatología:\n• La tiamina (vitamina B1) es un cofactor necesario para usar la glucosa en el cerebro.\n• En el alcohólico desnutrido hay déficit de tiamina.\n• Si se da glucosa sin tiamina, se consumen las reservas que quedan y se precipita o empeora el daño.\n• Se afectan los cuerpos mamilares, el tálamo y la zona alrededor del tercer ventrículo.\n• Sin tratamiento evoluciona al síndrome de Korsakoff: amnesia permanente y confabulación.\n\nPor lo tanto:\nSe administra tiamina IV en dosis altas (por ejemplo, 500 mg cada 8 horas por 2-3 días) antes o al mismo tiempo que la dextrosa; la hipoglucemia no se debe dejar sin corregir por esperar. Se reponen también el magnesio y los otros electrolitos.\n\n¿Por qué la opción B es la respuesta correcta?\nLa tiamina corrige el déficit que causa la lesión cerebral y evita que la dextrosa la empeore.\n\n¿Por qué fallan las otras opciones?\n- Opción A (bicarbonato): no corrige el déficit de tiamina ni previene el daño neurológico.\n- Opción C (haloperidol): no trata la causa, oculta el cuadro y puede bajar el umbral de convulsiones.\n- Opción D (piridoxina): es el antídoto de la isoniazida; no trata la encefalopatía de Wernicke.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Hipoglucemia = dextrosa y ya.\"\nPero el examen exige priorizar:\nEl paciente alcohólico con signos neurológicos.\nEl dato decisivo es:\nNistagmo y ataxia en un alcohólico.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Medir la glucosa en todo paciente con alteración de la conciencia.\n2. En alcohólicos o desnutridos: tiamina antes o junto con la glucosa.\n3. Tiamina IV en dosis altas.\n4. Reponer el magnesio.\n5. Vigilar la abstinencia alcohólica.\n\nPerlas de examen\n✅ Tríada de Wernicke: confusión, alteraciones de los movimientos oculares y ataxia.\n✅ La tríada completa aparece en una minoría de los pacientes.\n✅ Tiamina antes o junto con la glucosa.\n✅ Korsakoff: amnesia y confabulación.\n✅ Resonancia: lesiones en los cuerpos mamilares y el tálamo.\n\nReferencias\n• EFNS Guidelines for diagnosis, therapy and prevention of Wernicke encephalopathy (2010).\n• Royal College of Physicians: Alcohol-use disorders (NICE CG100).\n• Tintinalli. Medicina de urgencias.",
    "correctOptionId": "B",
    "explanation": "El paciente cursa con una hipoglucemia aguda en el contexto de un alcoholismo crónico con clara **Encefalopatía de Wernicke** en curso. La Encefalopatía de Wernicke es una emergencia neurológica fulminante causada por el déficit agudo o crónico severo de Vitamina B1 (Tiamina), la cual se caracteriza clásicamente por la tríada de: 1) Confusión global, 2) Anormalidades oculomotoras (nistagmo, oftalmoplejía del VI par) y 3) Ataxia troncular. La Tiamina es el cofactor esencial para el metabolismo mitocondrial de la glucosa (enzima piruvato deshidrogenasa). Si a un paciente alcohólico deplecionado de tiamina se le administra un bolo de glucosa pura (como la DAD 50% planeada), las vías metabólicas del cerebro se reactivarán bruscamente exigiendo tiamina. Al no encontrarla, el tejido periacueductal, los cuerpos mamilares y el tálamo medial sufrirán necrosis isquémica y hemorrágica irreversible en cuestión de minutos. Esto condena al paciente al **Síndrome de Korsakoff** (psicosis irreversible, amnesia anterógrada total y confabulación). La regla dorada y sagrada del ACLS/Urgencias es: en desnutridos/alcohólicos, la **Tiamina siempre va antes (o junto) a la glucosa**.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., aquí se decide si le arruinas la vida a un paciente con un suero dulce. El cerebro del alcohólico es una bomba de tiempo. Sin vitamina B1, las neuronas no pueden procesar azúcar, operan en un estado de inanición lenta. Si de repente le metes una carga de Dextrosa por la vena, las neuronas \"intentan\" arrancar todas sus maquinarias, pero la enzima se frena de golpe por la falta de B1; el resultado es una producción de ácido láctico intracelular instantáneo que fríe los cuerpos mamilares. El paciente entrará confuso y despertará con demencia permanente (se inventará historias y no podrá guardar un solo recuerdo nuevo en su vida: Korsakoff). Un ampolla de Tiamina endovenosa salva el tálamo antes de ponerle la dextrosa 50.",
    "keyPoints": [
      "Cuando veas: Paciente alcohólico crónico en urgencias con alteraciones del sensorio + Tríada: Confusión + Ataxia + Oftalmoplejía/Nistagmo + Intervención de rescate con Dextrosa inminente.",
      "Debes pensar en: Encefalopatía de Wernicke. Para prevenir la precipitación al daño irreversible de Korsakoff, la vitamina B1 (TIAMINA) debe ser infundida por vena antes o al mismo tiempo que los líquidos azucarados.",
      "Tema: Urgencias Toxicológicas y Neurológicas / Encefalopatía de Wernicke."
    ]
  },
  {
    "id": "ucc-conv-2026-07-26-90",
    "university": "UCC",
    "examArea": "MEDICINA INTERNA - CARDIOLOGÍA / URGENCIAS",
    "topic": "MEDICINA INTERNA",
    "difficulty": "hard",
    "tags": [
      "ucc",
      "convocatoria",
      "2026_07_26"
    ],
    "statement": "Un joven de 30 años, de ascendencia asiática, previamente sano, es llevado al servicio de urgencias por su esposa. Ella relata que lo encontró en medio de la noche inconsciente, emitiendo sonidos agónicos (respiración agónica o *gasping*) y con los ojos en blanco durante unos 45 segundos, despertando posteriormente asustado y desorientado. Al interrogatorio dirigido, el paciente menciona que hace dos años su hermano mayor falleció \"durmiendo\" sin causa clara a los 32 años. Al examen físico el paciente se encuentra alerta, normotenso y con examen cardíaco rigurosamente normal. Se realiza un electrocardiograma (ECG) de 12 derivaciones en reposo que evidencia: En derivaciones V1 y V2 se observa un **supradesnivel del segmento ST de 3 mm con un patrón \"en cúpula\" (coved-type), seguido directamente por una onda T negativa e invertida**. Las enzimas cardíacas tomadas al ingreso son normales. ¿Cuál es la conducta patogénica profiláctica ÚNICA capaz de prevenir una muerte súbita inminente en el próximo episodio arritmogénico de este paciente?",
    "options": [
      {
        "id": "A",
        "label": "A",
        "text": "Prescripción vitalicia de Betabloqueadores a altas dosis (Propranolol) para suprimir los focos arritmogénicos del ventrículo derecho.",
        "distractorProfile": "wrong_channelopathy_therapy",
        "incorrectFeedback": "Los betabloqueadores son la piedra angular para prevenir arritmias en el Síndrome de QT Largo congénito o en la TV catecolaminérgica, pero carecen de eficacia protectora demostrada para la fibrilación ventricular nocturna/vagal del Síndrome de Brugada."
      },
      {
        "id": "B",
        "label": "B",
        "text": "Implantación de un Cardiodesfibrilador Automático Implantable (CDI) a la mayor brevedad."
      },
      {
        "id": "C",
        "label": "C",
        "text": "Remisión a cateterismo para ablación por radiofrecuencia de la vía accesoria del nodo auriculoventricular.",
        "distractorProfile": "wpw_confusion",
        "incorrectFeedback": "La ablación de vías accesorias es el tratamiento curativo del Síndrome de Wolff-Parkinson-White (WPW), caracterizado por PR corto y onda Delta, no por la elevación del ST coved-type y muerte súbita nocturna del Brugada."
      },
      {
        "id": "D",
        "label": "D",
        "text": "Iniciar Flecainida o Propafenona oral para estabilizar los canales rápidos de sodio miocárdicos.",
        "distractorProfile": "lethal_pharmacological_error",
        "incorrectFeedback": "Dar antiarrítmicos del grupo IC (bloqueadores de canales de sodio) a un paciente con Brugada es una iatrogenia letal conocida como \"provocación farmacológica\", que cerrará los canales restantes y precipitará la fibrilación ventricular inmediata; de hecho, se usan en dosis controladas intravenosas (Test de Ajmalina/Flecainida) solo para desenmascarar el patrón ECG oculto."
      }
    ],
    "theoryContent": "EXPLICACIÓN DEL PROFE BY DR Q.\nEsta es una pregunta clásica de medicina interna porque evalúa el síndrome de Brugada.\n\nLa clave no es el betabloqueador.\nLa clave es:\nPatrón Brugada tipo 1 (ST elevado en cúpula en V1-V2 con T negativa) + síncope arrítmico nocturno + muerte súbita familiar = cardiodesfibrilador implantable.\n\n¿Qué está ocurriendo realmente?\nEl paciente presenta:\n- 30 años, asiático.\n- Respiración agónica nocturna.\n- Hermano muerto durmiendo a los 32.\n- Corazón estructuralmente normal.\n- ST en cúpula de 3 mm en V1-V2.\n- T negativa.\n\nEsto corresponde a:\nSíndrome de Brugada sintomático.\n\nRecordemos la enfermedad:\n• Canal de sodio (SCN5A).\n• Hombres jóvenes, sudeste asiático.\n• Arritmias en reposo o durante el sueño.\n• La fiebre lo desenmascara.\n• Evitar bloqueadores de sodio.\n• CDI si hay síncope o paro.\n• Quinidina como apoyo.\n\nPor lo tanto:\nCDI.\n\n¿Por qué la opción B es la respuesta correcta?\nEs lo único que previene la muerte súbita.\n\n¿Por qué fallan las otras opciones?\n- Opción A: no previene.\n- Opción C: no es una vía accesoria.\n- Opción D: la flecainida empeora el Brugada.\n\n¿Cuál es la trampa del examen?\nMuchos estudiantes piensan:\n\"Arritmia = antiarrítmico.\"\nPero el examen exige priorizar:\nEl desfibrilador.\nEl dato decisivo es:\nSíncope con patrón tipo 1.\n\nEntonces, ¿qué debe recordarse?\nLa secuencia correcta es:\n1. Reconocer el patrón.\n2. Síntomas.\n3. CDI.\n4. Evitar fármacos.\n5. Tratar la fiebre.\n\nPerlas de examen\n✅ Cúpula en V1-V2.\n✅ Sodio.\n✅ Nocturno.\n✅ CDI.\n✅ Sin flecainida.\n\nReferencias\n• ESC Guidelines for Ventricular Arrhythmias (2022).\n• Expert Consensus on Inherited Primary Arrhythmia Syndromes (HRS/EHRA/APHRS 2013).\n• Braunwald. Tratado de cardiología.",
    "correctOptionId": "B",
    "explanation": "El paciente presenta el diagnóstico impecable del **Síndrome de Brugada** (tipo 1). Es una canalopatía genética (enfermedad eléctrica pura del corazón sin daño estructural) que afecta los canales de sodio cardíacos, con altísima prevalencia en hombres jóvenes de origen asiático o sudeste asiático. La presentación letal se caracteriza por episodios de síncope severo o muerte súbita por Fibrilación Ventricular (FV) que ocurren patognomónicamente **durante el sueño o en reposo** (o en contextos de fiebre alta). El hallazgo diagnóstico es la imagen de V1-V2: elevación del ST mayor a 2 mm descendente que termina en una onda T invertida (Patrón Tipo 1 \"coved\"). Como el riesgo de recurrencia de Fibrilación Ventricular en pacientes que ya han hecho síncope o paro resucitado (como el de la viñeta, que hizo *gasping* por bajo gasto y despertó milagrosamente) es casi del 100%, los fármacos antiarrítmicos fallan miserablemente. La ÚNICA intervención con evidencia 1A que salva la vida es el \"ángel de la guarda eléctrico\": la **Implantación de un Cardiodesfibrilador Implantable (CDI)** para chocar el corazón desde adentro cuando vuelva a fibrilar.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:** Dr., aquí te engañan con la falsa seguridad del corazón joven. Un joven que convulsiona o jadea en la noche sin explicación tiene Brugada hasta que se demuestre lo contrario. El \"gasping\" que hizo fue porque su corazón se detuvo unos segundos en fibrilación ventricular y se revirtió espontáneamente; la próxima vez no despertará. El error farmacológico es la Opción D (dar Flecainida): el Síndrome de Brugada es precisamente una falla en los canales de sodio; si le das un bloqueador de canales de sodio como la Flecainida (o propafenona), provocarás inmediatamente la arritmia fatal, ¡se usa para desenmascararlo en el electro, no para curarlo! Y los betabloqueadores (Opción A) no previenen la fibrilación en este síndrome (sirven en el QT largo, no aquí). El único tratamiento es meterle un desfibrilador en el pecho para que lo reviva cuando se \"muera\" durmiendo.",
    "keyPoints": [
      "Cuando veas: Hombre joven (asiático, hispano) con síncope nocturno/reposo + Antecedente familiar de Muerte Súbita en hombres jóvenes (\"Maldición familiar\") + ECG: Supra ST en \"aleta de tiburón\" o \"tienda de campaña\" en V1, V2 y T invertida.",
      "Debes pensar en: Síndrome de Brugada Tipo 1. Tratamiento salvavidas tras síncope/paro: Cardiodesfibrilador Automático Implantable (CDI). Los bloqueadores de canales de sodio están contraindicados.",
      "Tema: Arritmología / Canalopatías."
    ]
  }
];
