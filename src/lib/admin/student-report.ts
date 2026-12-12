/**
 * Informes en texto (Markdown) para copiar y pegar en un asistente de IA y
 * analizar con él la actividad de un alumno o de todo el grupo: cuánto banco
 * le queda, dónde falla, qué simulacros lleva y qué contenido crearle.
 *
 * No incluye correos ni datos de contacto: no hacen falta para el análisis.
 */
import {
  MIN_SUBJECT_QUESTIONS,
  formatDaysLeft,
  getCoverageLevelLabel,
  type BankCoverage,
  type SubjectCoverageRow,
} from "@/lib/training/bank-coverage";
import type { DailyHabitDay } from "@/lib/training/daily-activity";

export type ReportSubjectProgress = {
  label: string;
  questionCount: number;
  seen: number;
};

export type ReportAreaStat = {
  area: string;
  correct: number;
  wrong: number;
};

export type ReportSimulacro = {
  label: string;
  completed: boolean;
  scorePercentage: number | null;
  completedAt: string | null;
};

export type ReportSession = {
  fechaIso: string | null;
  sessionLabel: string;
  scorePercentage: number;
  correctAnswers: number;
  wrongAnswers: number;
};

export type MirHabit = {
  /** Racha MIR vigente (0 si el último día con actividad no fue hoy ni ayer). */
  streakCount: number;
  /** Últimos 14 días, del más antiguo a hoy: ¿hubo actividad MIR? */
  activeDays: boolean[];
  answersLast7: number;
  answersLast14: number;
  /** Aciertos en los últimos 14 días (null si no hay registro de aciertos). */
  correctLast14: number | null;
  /** Respuestas MIR registradas en total (incluye repeticiones). */
  totalAnswered: number;
};

export type MirChallengeSummary = {
  title: string;
  completedDays: number;
  totalDays: number;
  correct: number;
  total: number;
  percent: number | null;
  startedOn: string | null;
};

export type StudentReportInput = {
  generatedAt: string;
  name: string;
  university: string | null;
  specialty: string | null;
  /** Nombre visible del plan («Pro», «Gratis»…). */
  plan: string;
  isPaid: boolean;
  planStartedAt: string | null;
  planExpiresAt: string | null;
  createdAt: string | null;
  lastActiveAt: string | null;
  activityLabel: string;
  streakCount: number;
  studiedDaysLast30: number;
  questionsLast7Days: number;
  totalQuestionsAnswered: number;
  cumulativeScore: number | null;
  avgResponseTime: number;
  habitDays: DailyHabitDay[];
  /** Respuestas que no llegaron a guardarse porque la sesión no se terminó. */
  unfinished?: UnfinishedSessions | null;
  coverage: BankCoverage;
  subjects: ReportSubjectProgress[];
  areaStats: ReportAreaStat[];
  strengths: string[];
  weaknesses: string[];
  simulacros: { track: string; items: ReportSimulacro[] } | null;
  recentSessions: ReportSession[];
  mir: {
    coverage: BankCoverage;
    specialties: ReportAreaStat[];
    habit: MirHabit;
    simulacros: ReportSimulacro[];
    challenges: MirChallengeSummary[];
  } | null;
};

/** Mínimo de respuestas en un área para que su acierto cuente en el informe. */
const MIN_AREA_ANSWERS = 3;

function formatDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("es-CO", { day: "numeric", month: "short", year: "numeric" });
}

function daysBetween(fromIso: string, toIso: string | null): number | null {
  if (!toIso) return null;
  const from = new Date(fromIso).getTime();
  const to = new Date(toIso).getTime();
  if (Number.isNaN(from) || Number.isNaN(to)) return null;
  return Math.ceil((to - from) / (24 * 60 * 60 * 1000));
}

function percent(part: number, total: number): number {
  return total > 0 ? Math.round((part / total) * 100) : 0;
}

/** Escapa barras verticales para no romper las tablas Markdown. */
function cell(value: string | number): string {
  return String(value).replace(/\|/g, "/").replace(/\s+/g, " ").trim();
}

function table(headers: string[], rows: (string | number)[][]): string {
  return [
    `| ${headers.map(cell).join(" | ")} |`,
    `| ${headers.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.map(cell).join(" | ")} |`),
  ].join("\n");
}

function describeCoverage(coverage: BankCoverage): string[] {
  const lines = [
    `- Preguntas vistas: ${coverage.seen} de ${coverage.bankSize} (${coverage.percent} %)`,
    `- Preguntas nuevas que le quedan: ${coverage.remaining}`,
    `- Ritmo (últimos 14 días): ${coverage.dailyPace > 0 ? `${coverage.dailyPace} preguntas/día` : "sin actividad reciente"}`,
  ];
  if (coverage.cycle > 1) {
    lines.push(
      `- Ya terminó el banco completo ${coverage.cycle - 1} ${coverage.cycle - 1 === 1 ? "vez" : "veces"}; ahora va por la vuelta ${coverage.cycle} y está viendo preguntas repetidas`,
    );
  } else {
    lines.push(`- Proyección: ${coverage.daysLeft === null ? "sin ritmo para proyectar" : `se queda sin preguntas nuevas en ${formatDaysLeft(coverage.daysLeft)}`}`);
  }
  lines.push(`- Estado: ${getCoverageLevelLabel(coverage.level)}`);
  return lines;
}

function areaRows(stats: ReportAreaStat[]): (string | number)[][] {
  return stats
    .filter((stat) => stat.correct + stat.wrong >= MIN_AREA_ANSWERS)
    .map((stat) => ({ ...stat, total: stat.correct + stat.wrong }))
    .sort((a, b) => a.correct / a.total - b.correct / b.total || b.total - a.total)
    .map((stat) => [stat.area, stat.total, stat.correct, stat.wrong, `${percent(stat.correct, stat.total)} %`]);
}

function pluralDays(count: number): string {
  return `${count} ${count === 1 ? "día" : "días"}`;
}

function habitLine(days: DailyHabitDay[]): string {
  const symbol = (day: DailyHabitDay) => {
    switch (day.status) {
      case "studied":
        return "✓";
      case "partial":
        return "½";
      case "missed":
        return "✗";
      case "today_pending":
        return day.questionsCount > 0 ? "½" : "·";
      default:
        return "–";
    }
  };
  return days.map(symbol).join(" ");
}

export type UnfinishedSessions = {
  /** Respondidas en sesiones que no se terminaron (aprox.); null si el banco ya se reinició. */
  unsavedAnswers: number | null;
  /** Fecha de la última respuesta, si es posterior a la última sesión guardada. */
  lastUnfinishedAt: string | null;
};

/** Margen entre la última respuesta y el guardado de esa misma sesión. */
const UNFINISHED_MARGIN_MS = 2 * 60 * 1000;

/**
 * Detecta sesiones dejadas a medias. Cada pregunta de entrenamiento, simulacro
 * o convocatoria se marca como vista al responderla, pero la sesión solo se
 * guarda al terminarla: lo visto que no aparece en ninguna sesión guardada se
 * respondió en sesiones abandonadas. El diagnóstico, la píldora diaria y el
 * repaso no marcan preguntas como vistas, así que no cuentan aquí.
 */
export function estimateUnfinishedSessions(input: {
  seenCount: number;
  savedTrackedAnswers: number;
  completedCycles: number;
  lastAnsweredAt: number | null;
  lastSavedAt: number | null;
}): UnfinishedSessions | null {
  // Tras reiniciar el banco la lista de vistas se vacía y la resta deja de tener sentido.
  const unsavedAnswers =
    input.completedCycles === 0 ? Math.max(0, input.seenCount - input.savedTrackedAnswers) : null;
  const lastUnfinishedAt =
    input.lastAnsweredAt !== null &&
    (input.lastSavedAt === null || input.lastAnsweredAt > input.lastSavedAt + UNFINISHED_MARGIN_MS)
      ? new Date(input.lastAnsweredAt).toISOString()
      : null;
  if (!unsavedAnswers && !lastUnfinishedAt) return null;
  return { unsavedAnswers, lastUnfinishedAt };
}

/** ¿Usa el entrenamiento general? (los alumnos solo MIR no lo usan). */
function usesGeneralTraining(input: StudentReportInput): boolean {
  return (
    input.totalQuestionsAnswered > 0 ||
    input.coverage.seen > 0 ||
    Boolean(input.unfinished) ||
    input.coverage.cycle > 1 ||
    input.recentSessions.length > 0
  );
}

export function buildStudentReportMarkdown(input: StudentReportInput): string {
  const out: string[] = [];
  const usesTraining = usesGeneralTraining(input) || !input.mir;
  const planDaysLeft =
    input.isPaid ? daysBetween(input.generatedAt, input.planExpiresAt) : null;

  out.push(`# Informe de estudio · ${input.name}`);
  out.push(`_Método Q · generado el ${formatDate(input.generatedAt)}_`);

  out.push("", "## Perfil");
  out.push(`- Universidad objetivo: ${input.university ?? "—"}`);
  out.push(`- Especialidad objetivo: ${input.specialty ?? "—"}`);
  out.push(
    `- Plan: ${input.plan}${
      input.isPaid
        ? ` (del ${formatDate(input.planStartedAt)} al ${formatDate(input.planExpiresAt)}${
            planDaysLeft !== null ? `; ${planDaysLeft >= 0 ? `le quedan ${planDaysLeft} días` : `venció hace ${-planDaysLeft} días`}` : ""
          })`
        : ""
    }`,
  );
  out.push(`- Registro: ${formatDate(input.createdAt)}`);
  out.push(`- Última actividad: ${formatDate(input.lastActiveAt)} (${input.activityLabel})`);

  if (!usesTraining) {
    out.push(
      "",
      "_Este alumno solo usa el módulo MIR: no ha respondido preguntas del entrenamiento general, por eso el informe se centra en el MIR._",
    );
  }

  if (usesTraining) {
    out.push("", "## Hábito de estudio");
    out.push(`- Racha actual: ${pluralDays(input.streakCount)}`);
    out.push(`- Días con la meta cumplida en los últimos 30: ${input.studiedDaysLast30}`);
    out.push(`- Preguntas respondidas en los últimos 7 días: ${input.questionsLast7Days}`);
    out.push(`- Preguntas respondidas en total: ${input.totalQuestionsAnswered}`);
    out.push(`- Acierto acumulado: ${input.cumulativeScore !== null ? `${input.cumulativeScore} %` : "—"}`);
    if (input.avgResponseTime > 0) {
      out.push(`- Tiempo medio por pregunta: ${Math.round(input.avgResponseTime)} s`);
    }
    if (input.unfinished?.unsavedAnswers) {
      out.push(
        `- Respuestas que no quedaron guardadas (sesiones dejadas a medias, aprox.): ${input.unfinished.unsavedAnswers}`,
      );
    }
    if (input.unfinished?.lastUnfinishedAt) {
      out.push(
        `- Última sesión dejada a medias: ${formatDate(input.unfinished.lastUnfinishedAt)} (respondió preguntas después de su última sesión guardada)`,
      );
    }
    if (input.habitDays.length > 0) {
      out.push(
        `- Últimos ${input.habitDays.length} días (del más antiguo a hoy; ✓ meta cumplida, ½ parcial, ✗ sin estudiar, · hoy aún sin estudiar, – antes del plan): ${habitLine(input.habitDays)}`,
      );
    }

    out.push("", "## Banco de entrenamiento");
    out.push(...describeCoverage(input.coverage));

    const subjects = input.subjects
      .filter((subject) => subject.questionCount >= MIN_SUBJECT_QUESTIONS)
      .sort(
        (a, b) =>
          percent(b.seen, b.questionCount) - percent(a.seen, a.questionCount) || b.questionCount - a.questionCount,
      );
    if (subjects.length > 0) {
      out.push("", `### Avance por materia (materias con ${MIN_SUBJECT_QUESTIONS} o más preguntas)`);
      out.push(
        table(
          ["Materia", "Preguntas en el banco", "Vistas", "% visto", "Le quedan"],
          subjects.map((subject) => [
            subject.label,
            subject.questionCount,
            subject.seen,
            `${percent(subject.seen, subject.questionCount)} %`,
            subject.questionCount - subject.seen,
          ]),
        ),
      );
    }
  }

  const areas = areaRows(input.areaStats);
  if (areas.length > 0) {
    out.push("", `## Rendimiento por área (de menor a mayor acierto; mínimo ${MIN_AREA_ANSWERS} respuestas)`);
    out.push(table(["Área", "Respondidas", "Aciertos", "Fallos", "% acierto"], areas));
  }

  if (input.strengths.length > 0 || input.weaknesses.length > 0) {
    out.push("", "## Fortalezas y debilidades detectadas por la plataforma");
    out.push(`- Fortalezas: ${input.strengths.length > 0 ? input.strengths.join(", ") : "—"}`);
    out.push(`- Debilidades: ${input.weaknesses.length > 0 ? input.weaknesses.join(", ") : "—"}`);
  }

  if (input.simulacros) {
    const done = input.simulacros.items.filter((item) => item.completed).length;
    out.push("", `## Simulacros (${input.simulacros.track}): ${done} de ${input.simulacros.items.length} publicados hechos`);
    if (input.simulacros.items.length > 0) {
      out.push(
        table(
          ["Simulacro", "Estado", "Puntaje", "Fecha"],
          input.simulacros.items.map((item) => [
            item.label,
            item.completed ? "Hecho" : "Pendiente",
            item.scorePercentage !== null ? `${item.scorePercentage} %` : "—",
            formatDate(item.completedAt),
          ]),
        ),
      );
    }
  }

  if (input.recentSessions.length > 0) {
    out.push("", "## Sesiones recientes");
    out.push(
      table(
        ["Fecha", "Tipo", "Puntaje", "Aciertos", "Fallos"],
        input.recentSessions.map((session) => [
          formatDate(session.fechaIso),
          session.sessionLabel,
          `${session.scorePercentage} %`,
          session.correctAnswers,
          session.wrongAnswers,
        ]),
      ),
    );
  }

  if (input.mir) {
    const { habit } = input.mir;
    out.push("", "## MIR");
    out.push("", "### Hábito de estudio MIR");
    out.push(`- Racha MIR actual: ${pluralDays(habit.streakCount)}`);
    out.push(`- Respuestas MIR en los últimos 7 días: ${habit.answersLast7}`);
    out.push(
      `- Respuestas MIR en los últimos 14 días: ${habit.answersLast14}${
        habit.correctLast14 !== null && habit.answersLast14 > 0
          ? ` (${percent(habit.correctLast14, habit.answersLast14)} % de acierto)`
          : ""
      }`,
    );
    out.push(`- Respuestas MIR registradas en total (con repeticiones): ${habit.totalAnswered}`);
    if (habit.activeDays.length > 0) {
      out.push(
        `- Últimos ${habit.activeDays.length} días (del más antiguo a hoy; ✓ estudió MIR, ✗ no): ${habit.activeDays
          .map((active) => (active ? "✓" : "✗"))
          .join(" ")}`,
      );
    }

    out.push("", "### Banco MIR");
    out.push(...describeCoverage(input.mir.coverage));

    if (input.mir.simulacros.length > 0) {
      const done = input.mir.simulacros.filter((item) => item.completed).length;
      out.push("", `### Simulacros MIR: ${done} de ${input.mir.simulacros.length} hechos`);
      out.push(
        table(
          ["Simulacro", "Estado", "Puntaje", "Fecha"],
          input.mir.simulacros.map((item) => [
            item.label,
            item.completed ? "Hecho" : "Pendiente",
            item.scorePercentage !== null ? `${item.scorePercentage} %` : "—",
            formatDate(item.completedAt),
          ]),
        ),
      );
    }

    for (const challenge of input.mir.challenges) {
      out.push("", `### Reto: ${challenge.title}`);
      out.push(
        challenge.completedDays === 0
          ? "- No lo ha empezado."
          : `- ${challenge.completedDays} de ${challenge.totalDays} días hechos (empezó el ${formatDate(
              challenge.startedOn ? `${challenge.startedOn}T12:00:00` : null,
            )}); ${challenge.correct}/${challenge.total} aciertos${
              challenge.percent !== null ? ` (${challenge.percent} %)` : ""
            }`,
      );
    }

    const mirAreas = areaRows(input.mir.specialties);
    if (mirAreas.length > 0) {
      out.push("", "### Acierto MIR por especialidad (de menor a mayor)");
      out.push(
        "_Una pregunta de varias especialidades cuenta en cada una, y las repetidas suman cada vez: sirve para comparar áreas, no son conteos exactos._",
      );
      out.push(table(["Especialidad", "Respondidas", "Aciertos", "Fallos", "% acierto"], mirAreas));
    }
  }

  out.push("", "## Qué quiero analizar");
  out.push(
    "Soy el administrador de Método Q, una plataforma de preparación para el examen de residencia médica. " +
      "Con este informe ayúdame a: (1) saber si este alumno corre riesgo de aburrirse o de no renovar el plan; " +
      "(2) proponer actividades nuevas para mantenerlo enganchado (lotes de preguntas, simulacros, retos o repasos) " +
      "según cuánto banco le queda y en qué materias va más avanzado; y (3) priorizar las áreas en las que más falla.",
  );

  return out.join("\n");
}

// ---------------------------------------------------------------------------
// Informe general (todos los alumnos)
// ---------------------------------------------------------------------------

export type GroupReportStudent = {
  name: string;
  university: string | null;
  plan: string;
  activityLabel: string;
  coverage: BankCoverage;
  simulacros: { completed: number; published: number; track: string } | null;
};

export type GroupReportInput = {
  generatedAt: string;
  trainingBankSize: number;
  students: GroupReportStudent[];
  universities: {
    label: string;
    studentCount: number;
    activeCount: number;
    urgentCount: number;
    averagePercent: number;
  }[];
  subjects: SubjectCoverageRow[];
  simulacroTracks: {
    label: string;
    published: number;
    studentCount: number;
    allDoneCount: number;
    almostDoneCount: number;
  }[];
  mir: { bankSize: number; students: GroupReportStudent[]; subjects: SubjectCoverageRow[] };
};

/** Máximo de materias que entran en el informe general. */
const GROUP_REPORT_SUBJECTS = 30;

function projection(coverage: BankCoverage): string {
  if (coverage.cycle > 1) return `Terminó el banco (vuelta ${coverage.cycle})`;
  if (coverage.remaining === 0) return "Banco completo";
  return coverage.daysLeft === null ? "Sin ritmo" : formatDaysLeft(coverage.daysLeft);
}

function studentRows(students: GroupReportStudent[], withSimulacros: boolean): (string | number)[][] {
  return students.map((student) => [
    student.name,
    student.university ?? "—",
    student.plan,
    student.activityLabel,
    `${student.coverage.seen}/${student.coverage.bankSize} (${student.coverage.percent} %)`,
    student.coverage.dailyPace > 0 ? `${student.coverage.dailyPace}/día` : "—",
    projection(student.coverage),
    ...(withSimulacros
      ? [student.simulacros ? `${student.simulacros.completed}/${student.simulacros.published}` : "—"]
      : []),
  ]);
}

function subjectRows(subjects: SubjectCoverageRow[]): (string | number)[][] {
  return subjects
    .filter((subject) => subject.questionCount >= MIN_SUBJECT_QUESTIONS)
    .slice(0, GROUP_REPORT_SUBJECTS)
    .map((subject) => [
      subject.label,
      subject.questionCount,
      subject.exhaustedCount,
      subject.nearlyExhaustedCount,
      `${subject.averagePercent} %`,
      subject.leaderName ? `${subject.leaderName} (${subject.maxPercent} %)` : "—",
    ]);
}

export function buildGroupReportMarkdown(input: GroupReportInput): string {
  const out: string[] = [];
  const studentsWithProgress = input.students.filter(
    (student) => student.coverage.seen > 0 || student.coverage.cycle > 1,
  );

  out.push("# Informe general del banco de preguntas · Método Q");
  out.push(`_Generado el ${formatDate(input.generatedAt)}_`);
  out.push("", "## Resumen");
  out.push(`- Banco de entrenamiento compartido: ${input.trainingBankSize} preguntas`);
  out.push(`- Alumnos con avance en el banco: ${studentsWithProgress.length}`);
  out.push(
    `- Alumnos con el banco agotado o casi: ${
      input.students.filter((s) => s.coverage.level === "repitiendo" || s.coverage.level === "critico").length
    }`,
  );
  out.push(`- Banco MIR: ${input.mir.bankSize} preguntas; alumnos MIR: ${input.mir.students.length}`);

  if (input.students.length > 0) {
    out.push("", "## Alumnos (de más a menos urgente)");
    out.push(
      table(
        ["Alumno", "Universidad", "Plan", "Actividad", "Banco visto", "Ritmo", "Se queda sin preguntas", "Simulacros hechos"],
        studentRows(input.students, true),
      ),
    );
  }

  if (input.universities.length > 0) {
    out.push("", "## Por universidad");
    out.push(
      table(
        ["Universidad", "Alumnos", "Activos", "Agotado o casi", "Media vista"],
        input.universities.map((row) => [
          row.label,
          row.studentCount,
          row.activeCount,
          row.urgentCount,
          `${row.averagePercent} %`,
        ]),
      ),
    );
  }

  const subjects = subjectRows(input.subjects);
  if (subjects.length > 0) {
    out.push("", `## Materias más gastadas (las ${GROUP_REPORT_SUBJECTS} primeras con ${MIN_SUBJECT_QUESTIONS}+ preguntas)`);
    out.push(table(["Materia", "Preguntas", "Alumnos que la terminaron", "Alumnos ≥ 70 %", "Media vista", "Más avanzado"], subjects));
  }

  if (input.simulacroTracks.length > 0) {
    out.push("", "## Simulacros por universidad");
    out.push(
      table(
        ["Pista", "Publicados", "Alumnos de pago", "Sin pendientes", "Con 1 o ninguno pendiente"],
        input.simulacroTracks.map((row) => [
          row.label,
          row.published,
          row.studentCount,
          row.allDoneCount,
          row.almostDoneCount,
        ]),
      ),
    );
  }

  if (input.mir.students.length > 0) {
    out.push("", "## MIR");
    out.push(
      table(
        ["Alumno", "Universidad", "Plan", "Actividad", "Banco visto", "Ritmo", "Se queda sin preguntas"],
        studentRows(input.mir.students, false),
      ),
    );
    const mirSubjects = subjectRows(input.mir.subjects);
    if (mirSubjects.length > 0) {
      out.push("", "### Especialidades MIR más gastadas");
      out.push(table(["Especialidad", "Preguntas", "La terminaron", "≥ 70 %", "Media vista", "Más avanzado"], mirSubjects));
    }
  }

  out.push("", "## Qué quiero analizar");
  out.push(
    "Soy el administrador de Método Q, una plataforma de preparación para el examen de residencia médica. " +
      "Con este informe ayúdame a decidir qué contenido crear primero (materias, lotes de preguntas, simulacros), " +
      "qué alumnos necesitan atención para no aburrirse ni dejar de pagar, y qué actividades nuevas proponer a cada grupo.",
  );

  return out.join("\n");
}
