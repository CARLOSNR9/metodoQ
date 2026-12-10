/**
 * Cobertura del banco de preguntas: cuánto del banco ha visto cada alumno,
 * a qué ritmo avanza y cuándo se quedará sin preguntas nuevas.
 *
 * El entrenamiento no repite preguntas hasta completar el banco (ver
 * `question-cycle.ts`): cuando un alumno lo termina, su lista de vistas se
 * reinicia y `questionCycleCount` sube en 1. Desde ese momento empieza a ver
 * preguntas repetidas, así que «ciclo ≥ 2» significa que ya agotó el banco.
 */

/** Días que se miran hacia atrás para calcular el ritmo de estudio. */
export const COVERAGE_PACE_WINDOW_DAYS = 14;

/** A partir de qué parte del banco visto se avisa. */
export const COVERAGE_WARNING_PERCENT = 70;
export const COVERAGE_CRITICAL_PERCENT = 90;

/** Días restantes por debajo de los cuales se avisa. */
export const COVERAGE_WARNING_DAYS = 21;
export const COVERAGE_CRITICAL_DAYS = 7;

export type CoverageLevel =
  /** No ha visto ninguna pregunta del banco. */
  | "sin_datos"
  | "ok"
  /** Se acerca al final del banco. */
  | "atencion"
  /** Está a punto de agotarlo. */
  | "critico"
  /** Ya lo terminó al menos una vez y está viendo preguntas repetidas. */
  | "repitiendo";

export type BankCoverage = {
  bankSize: number;
  /** Preguntas del banco vistas en el ciclo actual. */
  seen: number;
  remaining: number;
  /** 0-100, entero. */
  percent: number;
  /** Vuelta al banco en la que va (1 = la primera). */
  cycle: number;
  /** Preguntas al día de media en la ventana de ritmo. */
  dailyPace: number;
  /** Días hasta agotar el banco al ritmo actual (null si no hay ritmo). */
  daysLeft: number | null;
  level: CoverageLevel;
};

export function countSeenIn(seenIds: Iterable<string>, bankIds: ReadonlySet<string>): number {
  let count = 0;
  for (const id of seenIds) {
    if (bankIds.has(id)) count += 1;
  }
  return count;
}

export function computeBankCoverage(options: {
  seenIds: Iterable<string>;
  bankIds: ReadonlySet<string>;
  /** Preguntas respondidas en la ventana de ritmo. */
  recentAnswered: number;
  /** `users.questionCycleCount`: veces que ya terminó el banco. */
  completedCycles?: number;
  paceWindowDays?: number;
}): BankCoverage {
  const bankSize = options.bankIds.size;
  const seen = Math.min(countSeenIn(options.seenIds, options.bankIds), bankSize);
  const remaining = Math.max(bankSize - seen, 0);
  const percent = bankSize > 0 ? Math.round((seen / bankSize) * 100) : 0;
  const completedCycles = Math.max(0, Math.floor(options.completedCycles ?? 0));
  const windowDays = options.paceWindowDays ?? COVERAGE_PACE_WINDOW_DAYS;
  const dailyPace = windowDays > 0 ? Math.max(options.recentAnswered, 0) / windowDays : 0;
  const daysLeft = dailyPace > 0 ? Math.ceil(remaining / dailyPace) : null;

  return {
    bankSize,
    seen,
    remaining,
    percent,
    cycle: completedCycles + 1,
    dailyPace: Math.round(dailyPace * 10) / 10,
    daysLeft,
    level: resolveCoverageLevel({ seen, percent, daysLeft, completedCycles }),
  };
}

function resolveCoverageLevel(options: {
  seen: number;
  percent: number;
  daysLeft: number | null;
  completedCycles: number;
}): CoverageLevel {
  if (options.completedCycles > 0) return "repitiendo";
  if (options.seen === 0) return "sin_datos";
  const { percent, daysLeft } = options;
  if (percent >= COVERAGE_CRITICAL_PERCENT || (daysLeft !== null && daysLeft <= COVERAGE_CRITICAL_DAYS)) {
    return "critico";
  }
  if (percent >= COVERAGE_WARNING_PERCENT || (daysLeft !== null && daysLeft <= COVERAGE_WARNING_DAYS)) {
    return "atencion";
  }
  return "ok";
}

/** Más urgente primero (para ordenar listas de alumnos). */
export const COVERAGE_LEVEL_ORDER: Record<CoverageLevel, number> = {
  repitiendo: 0,
  critico: 1,
  atencion: 2,
  ok: 3,
  sin_datos: 4,
};

export function getCoverageLevelLabel(level: CoverageLevel): string {
  switch (level) {
    case "repitiendo":
      return "Banco agotado";
    case "critico":
      return "Casi agotado";
    case "atencion":
      return "Atención";
    case "ok":
      return "Con margen";
    case "sin_datos":
      return "Sin empezar";
  }
}

/** «≈ 12 días», «Hoy», «—». */
export function formatDaysLeft(daysLeft: number | null): string {
  if (daysLeft === null) return "—";
  if (daysLeft <= 0) return "Hoy";
  if (daysLeft === 1) return "≈ 1 día";
  if (daysLeft > 365) return "> 1 año";
  return `≈ ${daysLeft} días`;
}

function stripAccents(value: string): string {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

/**
 * Materia de una pregunta del banco de entrenamiento, a partir de su `topic`:
 * «DERMATOLOGÍA - PSORIASIS» y «Dermatología» caen en la misma materia.
 */
export function getSubjectKey(topic: string | null | undefined): string {
  const head = (topic ?? "").split(" - ")[0] ?? "";
  const key = stripAccents(head).trim().toLowerCase().replace(/\s+/g, " ");
  return key || "general";
}

/** «GINECOLOGÍA Y OBSTETRICIA» → «Ginecología y obstetricia». */
export function formatSubjectLabel(topic: string | null | undefined): string {
  const head = ((topic ?? "").split(" - ")[0] ?? "").trim().replace(/\s+/g, " ");
  if (!head) return "General";
  const lower = head.toLocaleLowerCase("es");
  return lower.charAt(0).toLocaleUpperCase("es") + lower.slice(1);
}

/**
 * Materias con menos preguntas que esto van al final de la lista: el banco
 * tiene muchos temas sueltos de 1-2 preguntas que se «agotan» enseguida y no
 * dicen qué contenido crear.
 */
export const MIN_SUBJECT_QUESTIONS = 5;

export type CoverageStudent = {
  uid: string;
  name: string;
  seenIds: ReadonlySet<string>;
};

export type SubjectCoverageRow = {
  key: string;
  label: string;
  /** Preguntas del banco en esta materia. */
  questionCount: number;
  /** Alumnos que ya vieron todas las preguntas de la materia (en el ciclo actual). */
  exhaustedCount: number;
  /** Alumnos que ya vieron al menos el 70 % de la materia. */
  nearlyExhaustedCount: number;
  /** Media de lo visto entre los alumnos considerados (0-100). */
  averagePercent: number;
  /** Lo visto por el alumno más avanzado (0-100). */
  maxPercent: number;
  /** Nombre del alumno más avanzado (null si nadie ha visto nada). */
  leaderName: string | null;
};

/**
 * Cobertura por materia: cuántas preguntas tiene cada materia y cuánto han
 * avanzado los alumnos en ella. Ordenado de la materia más «gastada» a la
 * menos, para saber qué contenido crear primero.
 */
export function buildSubjectCoverage<Q extends { id: string }>(options: {
  bank: readonly Q[];
  subjectOf: (question: Q) => { key: string; label: string } | null;
  students: readonly CoverageStudent[];
}): SubjectCoverageRow[] {
  const subjects = new Map<string, { label: string; ids: string[] }>();
  for (const question of options.bank) {
    const subject = options.subjectOf(question);
    if (!subject) continue;
    const entry = subjects.get(subject.key) ?? { label: subject.label, ids: [] };
    entry.ids.push(question.id);
    subjects.set(subject.key, entry);
  }

  const rows: SubjectCoverageRow[] = [];
  for (const [key, { label, ids }] of subjects) {
    let exhaustedCount = 0;
    let nearlyExhaustedCount = 0;
    let percentSum = 0;
    let maxPercent = 0;
    let leaderName: string | null = null;

    for (const student of options.students) {
      let seen = 0;
      for (const id of ids) {
        if (student.seenIds.has(id)) seen += 1;
      }
      const percent = Math.round((seen / ids.length) * 100);
      percentSum += percent;
      if (seen >= ids.length) exhaustedCount += 1;
      if (percent >= COVERAGE_WARNING_PERCENT) nearlyExhaustedCount += 1;
      if (seen > 0 && percent > maxPercent) {
        maxPercent = percent;
        leaderName = student.name;
      }
    }

    rows.push({
      key,
      label,
      questionCount: ids.length,
      exhaustedCount,
      nearlyExhaustedCount,
      averagePercent:
        options.students.length > 0 ? Math.round(percentSum / options.students.length) : 0,
      maxPercent,
      leaderName,
    });
  }

  const isSmall = (row: SubjectCoverageRow) => (row.questionCount < MIN_SUBJECT_QUESTIONS ? 1 : 0);
  return rows.sort(
    (a, b) =>
      isSmall(a) - isSmall(b) ||
      b.exhaustedCount - a.exhaustedCount ||
      b.nearlyExhaustedCount - a.nearlyExhaustedCount ||
      b.maxPercent - a.maxPercent ||
      a.questionCount - b.questionCount ||
      a.label.localeCompare(b.label, "es"),
  );
}
