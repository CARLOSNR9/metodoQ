/**
 * «Semana de Bioestadística MIR»: reto de 7 días sobre Estadística y
 * epidemiología, la especialidad que más preguntas da en el MIR y en la que
 * más alumnos fallan. Cada día trae un tema, una cápsula con lo esencial y
 * un bloque de preguntas oficiales de ese tema (primero las que el alumno no
 * ha visto, luego las que falló). Un día nuevo se desbloquea cada día desde
 * que el alumno empieza el reto; los días pendientes se pueden recuperar.
 *
 * El progreso se guarda en `users/{uid}.mirChallenges["bioestadistica"]`.
 */
import { MIR_QUESTIONS } from "@/lib/training/mir-convocatoria";
import { getQuestionSpecialtyKeys, type MirPracticeHistory } from "@/lib/training/mir-practice";
import type { TrainingQuestion } from "@/lib/questions/types";

export const BIOSTAT_WEEK_ID = "bioestadistica";
export const BIOSTAT_SPECIALTY_KEY = "ESTADÍSTICA Y EPIDEMIOLOGÍA";
export const BIOSTAT_WEEK_DAYS = 7;
/** Preguntas por día; el último día es un repaso más largo. */
export const BIOSTAT_DAY_QUESTIONS = 10;
export const BIOSTAT_FINAL_DAY_QUESTIONS = 15;

export type BiostatDay = {
  day: number;
  title: string;
  /** Qué se trabaja ese día, en una frase. */
  focus: string;
  /** Lo esencial para repasar antes del bloque. */
  capsule: string[];
};

export const BIOSTAT_DAYS: BiostatDay[] = [
  {
    day: 1,
    title: "Medidas de frecuencia y causalidad",
    focus: "Incidencia, prevalencia, carga de enfermedad y criterios de causalidad.",
    capsule: [
      "Prevalencia = casos existentes / población en un momento dado. Prevalencia ≈ incidencia × duración media de la enfermedad.",
      "Incidencia acumulada = casos nuevos / población en riesgo al inicio. Es una proporción y estima el riesgo individual.",
      "Densidad de incidencia = casos nuevos / persona-tiempo en riesgo. Es una tasa (velocidad de aparición).",
      "Criterios de Bradford Hill: la temporalidad (la causa precede al efecto) es el único imprescindible.",
      "AVAD (DALY) = años de vida perdidos por muerte prematura + años vividos con discapacidad.",
    ],
  },
  {
    day: 2,
    title: "Pruebas diagnósticas y cribado",
    focus: "Sensibilidad, especificidad, valores predictivos, cocientes de probabilidad y curva ROC.",
    capsule: [
      "Sensibilidad = VP / (VP + FN). Especificidad = VN / (VN + FP). No dependen de la prevalencia.",
      "VPP = VP / (VP + FP). VPN = VN / (VN + FN). Al subir la prevalencia sube el VPP y baja el VPN.",
      "CP+ = S / (1 − E). CP− = (1 − S) / E. Un CP+ > 10 o un CP− < 0,1 cambian mucho la probabilidad posprueba.",
      "Curva ROC: sensibilidad frente a 1 − especificidad. La mejor prueba es la de mayor área bajo la curva.",
      "Cribado: primero una prueba muy sensible (pocos falsos negativos) y se confirma con una muy específica.",
    ],
  },
  {
    day: 3,
    title: "Medidas de asociación e impacto",
    focus: "Riesgo relativo, odds ratio, RAR, RRR, NNT y riesgo atribuible.",
    capsule: [
      "RR = incidencia en expuestos / incidencia en no expuestos (cohortes y ensayos).",
      "OR = (a·d) / (b·c) (casos y controles). Se parece al RR cuando la enfermedad es rara.",
      "RAR = riesgo control − riesgo tratados. RRR = RAR / riesgo control. NNT = 1 / RAR (se redondea hacia arriba).",
      "Riesgo atribuible en expuestos = Ie − Ino. Fracción atribuible en expuestos = (RR − 1) / RR.",
      "RR u OR = 1: no hay asociación. Si su IC 95 % incluye el 1, la asociación no es estadísticamente significativa.",
    ],
  },
  {
    day: 4,
    title: "Estudios observacionales",
    focus: "Cohortes, casos y controles, transversales, ecológicos y farmacovigilancia.",
    capsule: [
      "Cohortes: de la exposición al efecto. Miden incidencia y RR; buenos para exposiciones raras. Pueden ser prospectivos o históricos.",
      "Casos y controles: del efecto a la exposición. Miden OR; buenos para enfermedades raras o de latencia larga. Riesgo de sesgo de memoria.",
      "Transversal (de prevalencia): foto en un momento; no permite saber qué fue antes, la exposición o el efecto.",
      "Ecológico: la unidad de análisis son poblaciones, no personas; cuidado con la falacia ecológica.",
      "Efectos adversos raros o tardíos: notificación espontánea (farmacovigilancia) y casos y controles.",
    ],
  },
  {
    day: 5,
    title: "El ensayo clínico",
    focus: "Aleatorización, enmascaramiento, fases, no inferioridad y bioequivalencia.",
    capsule: [
      "La aleatorización reparte por igual los factores de confusión, conocidos y desconocidos.",
      "Fases: I seguridad y farmacocinética (voluntarios sanos); II eficacia y dosis; III eficacia frente al estándar (registro); IV poscomercialización.",
      "El enmascaramiento (simple, doble, triple ciego) evita sesgos de información; el placebo controla el efecto placebo.",
      "Eficacia: en condiciones ideales. Efectividad: en la práctica real. Eficiencia: resultados en relación con los costes.",
      "No inferioridad: margen Δ fijado de antemano. Bioequivalencia (genéricos): IC 90 % de AUC y Cmáx dentro de 80–125 %.",
    ],
  },
  {
    day: 6,
    title: "Sesgos e inferencia estadística",
    focus: "Sesgos, errores α y β, intervalos de confianza y elección de la prueba estadística.",
    capsule: [
      "Sesgos: de selección, de información (clasificación) y confusión. La mala clasificación no diferencial lleva el resultado hacia el nulo.",
      "Error α (tipo I): falso positivo; es el nivel de significación. Error β (tipo II): falso negativo. Potencia = 1 − β.",
      "Error estándar = desviación típica / √n. Con más tamaño muestral, el IC 95 % es más estrecho (más precisión).",
      "Chi cuadrado: variables cualitativas. t de Student: medias de 2 grupos; ANOVA: más de 2. Mann-Whitney: alternativa no paramétrica.",
      "Supervivencia: Kaplan-Meier para describirla, log-rank para comparar curvas, regresión de Cox para ajustar (hazard ratio).",
    ],
  },
  {
    day: 7,
    title: "Evidencia, metaanálisis y evaluación económica · repaso final",
    focus: "Forest plot, niveles de evidencia, GRADE, tipos de evaluación económica y repaso de tus fallos de la semana.",
    capsule: [
      "Forest plot: cada cuadrado es un estudio y el rombo es el estimador combinado. Si el rombo cruza la línea de no efecto, no es significativo.",
      "Jerarquía de la evidencia: metaanálisis de ensayos > ensayo clínico > cohortes > casos y controles > series de casos > opinión de expertos.",
      "GRADE: calidad de la evidencia alta, moderada, baja o muy baja; recomendaciones fuertes o débiles.",
      "Evaluación económica: minimización de costes (mismo resultado), coste-efectividad (unidades naturales), coste-utilidad (AVAC) y coste-beneficio (dinero).",
      "Hoy el bloque es más largo: mezcla lo que fallaste esta semana con preguntas nuevas de todos los temas.",
    ],
  },
];

/**
 * Tema (día) de una pregunta según su enunciado temático. Las reglas van de
 * la más específica a la más general: «Análisis de sensibilidad en
 * farmacoeconomía» es economía (día 7), no pruebas diagnósticas.
 */
const THEME_RULES: { day: number; pattern: RegExp }[] = [
  { day: 7, pattern: /COSTE|ECON[ÓO]MIC|FARMACOECONOM|CALIDAD DE VIDA|METAAN[ÁA]LISIS|FOREST|BOSQUE|REVISI[ÓO]N SISTEM|GRADE|NIVELES DE EVIDENCIA|GU[ÍI]AS? DE PR[ÁA]CTICA/ },
  { day: 6, pattern: /SESGO|ERROR|INTERVALO DE CONFIANZA|TAMA[ÑN]O MUESTRAL|MUESTREO|CHI CUADRADO|MANN|VARIANZA|REGRESI[ÓO]N|SUPERVIVENCIA|SUBGRUPOS/ },
  { day: 2, pattern: /DIAGN[ÓO]STIC|ESPECIFICIDAD|SENSIBILIDAD|VALOR(ES)? PREDICTIVO|COCIENTES? DE PROBABILIDAD|ROC|CRIBADO|PATOGNOM/ },
  { day: 3, pattern: /RIESGO RELATIVO|ODDS|NNT|N[ÚU]MERO NECESARIO|MEDIDAS DE IMPACTO|RIESGO ATRIBUIBLE/ },
  { day: 4, pattern: /COHORTE|CASOS Y CONTROLES|ECOL[ÓO]GICO|TRANSVERSAL|ESTUDIO DE PREVALENCIA|DESCRIPTIVO|REACCIONES ADVERSAS|POSTAUTORIZACI|FARMACOVIGILANCIA/ },
  { day: 5, pattern: /ENSAYO|FASES?|ALEATORIZ|PLACEBO|INFERIORIDAD|BIOEQUIVALENCIA|GEN[ÉE]RICOS|PROTOCOLO|PICO|EFICACIA/ },
  { day: 1, pattern: /INCIDENCIA|PREVALENCIA|CAUSALIDAD|CARGA|AVAD/ },
];

export function getBiostatQuestionDay(question: Pick<TrainingQuestion, "topic">): number {
  const topic = (question.topic ?? "").toLocaleUpperCase("es");
  return THEME_RULES.find((rule) => rule.pattern.test(topic))?.day ?? BIOSTAT_WEEK_DAYS;
}

export function isBiostatQuestion(question: TrainingQuestion): boolean {
  return getQuestionSpecialtyKeys(question)[0] === BIOSTAT_SPECIALTY_KEY && !question.tags?.includes("anulada");
}

export function getBiostatPool(questions: TrainingQuestion[] = MIR_QUESTIONS): TrainingQuestion[] {
  return questions.filter(isBiostatQuestion);
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Preguntas del bloque de un día: primero las no vistas del tema, luego las
 * falladas del tema y, si no llegan, no vistas de otros temas. El último día
 * empieza por las falladas de cualquier tema (repaso) y completa con no vistas.
 */
export function pickBiostatDayQuestions(
  day: number,
  history: MirPracticeHistory,
  options: { pool?: TrainingQuestion[]; random?: () => number } = {},
): TrainingQuestion[] {
  const pool = options.pool ?? getBiostatPool();
  const random = options.random ?? Math.random;
  const count = day === BIOSTAT_WEEK_DAYS ? BIOSTAT_FINAL_DAY_QUESTIONS : BIOSTAT_DAY_QUESTIONS;

  const inTheme = pool.filter((question) => getBiostatQuestionDay(question) === day);
  const unseen = (list: TrainingQuestion[]) => shuffle(list.filter((q) => !history.seen.has(q.id)), random);
  const wrong = (list: TrainingQuestion[]) => shuffle(list.filter((q) => history.wrong.has(q.id)), random);
  const rest = (list: TrainingQuestion[]) =>
    shuffle(list.filter((q) => history.seen.has(q.id) && !history.wrong.has(q.id)), random);

  const ordered =
    day === BIOSTAT_WEEK_DAYS
      ? [...wrong(pool), ...unseen(inTheme), ...unseen(pool), ...rest(pool)]
      : [...unseen(inTheme), ...wrong(inTheme), ...unseen(pool), ...wrong(pool), ...rest(inTheme), ...rest(pool)];

  const picked: TrainingQuestion[] = [];
  const ids = new Set<string>();
  for (const question of ordered) {
    if (ids.has(question.id)) continue;
    ids.add(question.id);
    picked.push(question);
    if (picked.length >= count) break;
  }
  return picked;
}

// ---------------------------------------------------------------------------
// Progreso
// ---------------------------------------------------------------------------

export type BiostatDayResult = { correct: number; total: number; completedAt: string };

export type BiostatWeekProgress = {
  /** Fecha local (YYYY-MM-DD) en que empezó el reto; null si no lo ha empezado. */
  startedOn: string | null;
  days: Record<number, BiostatDayResult>;
};

export const EMPTY_BIOSTAT_PROGRESS: BiostatWeekProgress = { startedOn: null, days: {} };

export function parseBiostatProgress(raw: unknown): BiostatWeekProgress {
  if (!raw || typeof raw !== "object") return EMPTY_BIOSTAT_PROGRESS;
  const data = raw as { startedOn?: unknown; days?: unknown };
  const days: Record<number, BiostatDayResult> = {};
  if (data.days && typeof data.days === "object") {
    for (const [key, value] of Object.entries(data.days as Record<string, Partial<BiostatDayResult>>)) {
      const day = Number(key);
      if (!Number.isInteger(day) || day < 1 || day > BIOSTAT_WEEK_DAYS || !value) continue;
      days[day] = {
        correct: Number(value.correct ?? 0),
        total: Number(value.total ?? 0),
        completedAt: String(value.completedAt ?? ""),
      };
    }
  }
  return { startedOn: typeof data.startedOn === "string" ? data.startedOn : null, days };
}

function dateKeyToUtc(key: string): number {
  const [year, month, day] = key.split("-").map(Number);
  return Date.UTC(year, (month ?? 1) - 1, day ?? 1);
}

/** Último día desbloqueado: el 1 al empezar y uno más cada día, hasta el 7. */
export function getUnlockedBiostatDay(startedOn: string | null, todayKey: string): number {
  if (!startedOn) return 1;
  const elapsed = Math.floor((dateKeyToUtc(todayKey) - dateKeyToUtc(startedOn)) / 86_400_000);
  return Math.min(BIOSTAT_WEEK_DAYS, Math.max(1, elapsed + 1));
}

export function summarizeBiostatProgress(progress: BiostatWeekProgress) {
  const results = Object.values(progress.days);
  const correct = results.reduce((sum, result) => sum + result.correct, 0);
  const total = results.reduce((sum, result) => sum + result.total, 0);
  return {
    completedDays: results.length,
    correct,
    total,
    percent: total > 0 ? Math.round((correct / total) * 100) : null,
  };
}
