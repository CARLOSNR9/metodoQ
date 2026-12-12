import { getFirebaseAdminDb } from "@/lib/server/firebase-admin";
import { getAdminStudentActivity } from "@/lib/server/student-activity";
import {
  TRACK_LABELS,
  computeUserMirCoverage,
  getBankCoverageReport,
  getConvocatoriaTrackForUniversity,
  getPublishedEditionCodes,
  getRecentDateKeys,
  getStudentDateKey,
  getTrainingBankForCoverage,
  sumByDay,
  readSeenQuestionIds,
} from "@/lib/server/bank-coverage-admin";
import {
  buildGroupReportMarkdown,
  buildStudentReportMarkdown,
  estimateUnfinishedSessions,
  type MirChallengeSummary,
  type MirHabit,
  type ReportAreaStat,
  type ReportSimulacro,
  type ReportSubjectProgress,
} from "@/lib/admin/student-report";
import {
  COVERAGE_PACE_WINDOW_DAYS,
  computeBankCoverage,
  formatSubjectLabel,
  getSubjectKey,
} from "@/lib/training/bank-coverage";
import { getConvocatoriaDisplayTitle } from "@/lib/training/convocatorias";
import { MIR_EXAM_EDITIONS, type MirExamAttempt } from "@/lib/training/mir-convocatoria";
import {
  BIOSTAT_WEEK_DAYS,
  BIOSTAT_WEEK_ID,
  parseBiostatProgress,
  summarizeBiostatProgress,
} from "@/lib/training/mir-biostat-week";
import { formatSpecialtyLabel } from "@/lib/training/mir-practice";
import { getActivityStatusLabel } from "@/lib/activity-status";
import { getPlanDisplayName } from "@/lib/plans/config";

/** Tipos de sesión que gastan preguntas del banco de entrenamiento. */
const TRAINING_SESSION_TYPES = new Set(["training", "simulacro", "diagnostico"]);
/** Sesiones que marcan sus preguntas como vistas al responderlas (ver shouldTrackQuestionCycle). */
const SEEN_TRACKED_SESSION_TYPES = new Set(["training", "simulacro", "convocatoria"]);

type ResultLite = {
  id: string;
  sessionType: string;
  convocatoriaEdition: string | null;
  answered: number;
  scorePercentage: number;
  time: number | null;
};

function toTime(value: unknown): number | null {
  if (!value) return null;
  if (typeof value === "string") {
    const time = new Date(value).getTime();
    return Number.isNaN(time) ? null : time;
  }
  if (typeof (value as { toDate?: () => Date }).toDate === "function") {
    return (value as { toDate: () => Date }).toDate().getTime();
  }
  return null;
}

async function getUserResults(uid: string): Promise<ResultLite[]> {
  const snap = await getFirebaseAdminDb().collection("results").where("userId", "==", uid).get();
  return snap.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      sessionType: String(data.sessionType ?? "training"),
      convocatoriaEdition: data.convocatoriaEdition ? String(data.convocatoriaEdition) : null,
      answered: Number(data.correctAnswers ?? 0) + Number(data.wrongAnswers ?? 0),
      scorePercentage: Number(data.scorePercentage ?? 0),
      time: toTime(data.fecha),
    };
  });
}

function readAreaStats(raw: unknown): ReportAreaStat[] {
  if (!raw || typeof raw !== "object") return [];
  return Object.entries(raw as Record<string, { correct?: unknown; wrong?: unknown }>).map(
    ([key, value]) => ({
      area: formatSubjectLabel(key),
      correct: Number(value?.correct ?? 0),
      wrong: Number(value?.wrong ?? 0),
    }),
  );
}

function readMirSpecialtyStats(raw: unknown): ReportAreaStat[] {
  if (!raw || typeof raw !== "object") return [];
  return Object.entries(raw as Record<string, { answered?: unknown; correct?: unknown }>).map(
    ([key, value]) => {
      const answered = Number(value?.answered ?? 0);
      const correct = Number(value?.correct ?? 0);
      return { area: formatSpecialtyLabel(key), correct, wrong: Math.max(answered - correct, 0) };
    },
  );
}

function buildSimulacroItems(
  codes: string[],
  data: Record<string, unknown>,
  results: ResultLite[],
): ReportSimulacro[] {
  const attempts = (data.convocatoriaAttempts ?? {}) as Record<
    string,
    { scorePercentage?: unknown; completedAt?: unknown } | undefined
  >;
  return codes.map((code) => {
    const attempt = attempts[code];
    if (attempt) {
      const completedAt = toTime(attempt.completedAt);
      return {
        label: getConvocatoriaDisplayTitle(code),
        completed: true,
        scorePercentage: typeof attempt.scorePercentage === "number" ? attempt.scorePercentage : null,
        completedAt: completedAt !== null ? new Date(completedAt).toISOString() : null,
      };
    }
    const latest = results
      .filter((result) => result.convocatoriaEdition === code)
      .sort((a, b) => (b.time ?? 0) - (a.time ?? 0))[0];
    return {
      label: getConvocatoriaDisplayTitle(code),
      completed: Boolean(latest),
      scorePercentage: latest ? latest.scorePercentage : null,
      completedAt: latest?.time ? new Date(latest.time).toISOString() : null,
    };
  });
}

/** Una racha sigue vigente solo si el último día con actividad fue hoy o ayer. */
function isStreakAlive(lastActiveKey: string | null | undefined, now: number): boolean {
  if (!lastActiveKey) return false;
  const today = getStudentDateKey(new Date(now));
  const yesterday = getStudentDateKey(new Date(now - 24 * 60 * 60 * 1000));
  return lastActiveKey === today || lastActiveKey === yesterday;
}

function readMirHabit(data: Record<string, unknown>, now: number): MirHabit {
  const last14 = getRecentDateKeys(14, now);
  const last7 = last14.slice(-7);
  const activeDates = new Set(
    Array.isArray(data.mirActiveDates) ? data.mirActiveDates.filter((key): key is string => typeof key === "string") : [],
  );
  const answeredByDay = (data.mirAnsweredByDay ?? {}) as Record<string, unknown>;
  for (const key of last14) {
    if (Number(answeredByDay[key] ?? 0) > 0) activeDates.add(key);
  }

  const lastActive = typeof data.mirStreakLastActiveDate === "string" ? data.mirStreakLastActiveDate : null;
  const streakAlive = isStreakAlive(lastActive, now);

  const correctByDay = data.mirCorrectByDay as Record<string, unknown> | undefined;
  const hasCorrect = Boolean(correctByDay) && last14.some((key) => key in (correctByDay ?? {}));

  return {
    streakCount: streakAlive ? Number(data.mirStreakCount ?? 0) : 0,
    activeDays: last14.map((key) => activeDates.has(key)),
    answersLast7: sumByDay(answeredByDay, last7),
    answersLast14: sumByDay(answeredByDay, last14),
    correctLast14: hasCorrect ? sumByDay(correctByDay, last14) : null,
    totalAnswered: Object.values(answeredByDay).reduce<number>((sum, value) => sum + Math.max(0, Number(value) || 0), 0),
  };
}

function readMirAttempts(data: Record<string, unknown>): Map<string, MirExamAttempt> {
  const attempts = new Map<string, MirExamAttempt>();
  // Intentos antiguos quedaron en campos literales «mirAttempts.<código>».
  for (const [field, value] of Object.entries(data)) {
    if (field.startsWith("mirAttempts.") && value && typeof value === "object") {
      attempts.set(field.slice("mirAttempts.".length), value as MirExamAttempt);
    }
  }
  for (const [code, value] of Object.entries((data.mirAttempts ?? {}) as Record<string, MirExamAttempt>)) {
    if (value && typeof value === "object") attempts.set(code, value);
  }
  return attempts;
}

function buildMirSimulacros(data: Record<string, unknown>): ReportSimulacro[] {
  const attempts = readMirAttempts(data);
  return MIR_EXAM_EDITIONS.map((edition) => {
    const attempt = attempts.get(edition.code);
    const completedAt = attempt ? toTime(attempt.completedAt) : null;
    return {
      label: edition.label,
      completed: Boolean(attempt),
      scorePercentage: attempt && typeof attempt.scorePercentage === "number" ? attempt.scorePercentage : null,
      completedAt: completedAt !== null ? new Date(completedAt).toISOString() : null,
    };
  });
}

function buildMirChallenges(data: Record<string, unknown>): MirChallengeSummary[] {
  const challenges = (data.mirChallenges ?? {}) as Record<string, unknown>;
  const progress = parseBiostatProgress(challenges[BIOSTAT_WEEK_ID]);
  const summary = summarizeBiostatProgress(progress);
  return [
    {
      title: "Semana de Bioestadística",
      completedDays: summary.completedDays,
      totalDays: BIOSTAT_WEEK_DAYS,
      correct: summary.correct,
      total: summary.total,
      percent: summary.percent,
      startedOn: progress.startedOn,
    },
  ];
}

/** Informe de un alumno en Markdown, o null si no existe. */
export async function getStudentReportMarkdown(uid: string): Promise<string | null> {
  const db = getFirebaseAdminDb();
  const [student, userSnap, trainingBank, results] = await Promise.all([
    getAdminStudentActivity(uid),
    db.collection("users").doc(uid).get(),
    getTrainingBankForCoverage(),
    getUserResults(uid),
  ]);
  if (!student || !userSnap.exists) return null;

  const data = (userSnap.data() ?? {}) as Record<string, unknown>;
  const now = Date.now();
  const windowStart = now - COVERAGE_PACE_WINDOW_DAYS * 24 * 60 * 60 * 1000;
  const recentAnswered = results
    .filter((result) => TRAINING_SESSION_TYPES.has(result.sessionType) && (result.time ?? 0) >= windowStart)
    .reduce((sum, result) => sum + result.answered, 0);

  const seen = new Set(readSeenQuestionIds(data));
  const bankIds = new Set(trainingBank.map((question) => question.id));
  const coverage = computeBankCoverage({
    seenIds: seen,
    bankIds,
    recentAnswered,
    completedCycles: Number(data.questionCycleCount ?? 0),
  });

  const trackedResults = results.filter((result) => SEEN_TRACKED_SESSION_TYPES.has(result.sessionType));
  const unfinished = estimateUnfinishedSessions({
    seenCount: seen.size,
    savedTrackedAnswers: trackedResults.reduce((sum, result) => sum + result.answered, 0),
    completedCycles: Number(data.questionCycleCount ?? 0),
    lastAnsweredAt: toTime(data.lastQuestionSeenAt),
    lastSavedAt: trackedResults.reduce<number | null>(
      (latest, result) => (result.time !== null && (latest === null || result.time > latest) ? result.time : latest),
      null,
    ),
  });

  const subjects = new Map<string, ReportSubjectProgress>();
  for (const question of trainingBank) {
    const key = getSubjectKey(question.topic);
    const entry = subjects.get(key) ?? { label: formatSubjectLabel(question.topic), questionCount: 0, seen: 0 };
    entry.questionCount += 1;
    if (seen.has(question.id)) entry.seen += 1;
    subjects.set(key, entry);
  }

  const isPaid = student.plan !== "FREE";
  let simulacros: Parameters<typeof buildStudentReportMarkdown>[0]["simulacros"] = null;
  if (isPaid) {
    const track = getConvocatoriaTrackForUniversity(student.goalUniversity);
    const codes = getPublishedEditionCodes(track, student.planStartedAt, now);
    simulacros = { track: TRACK_LABELS[track], items: buildSimulacroItems(codes, data, results) };
  }

  const mirCoverage = computeUserMirCoverage(data);

  return buildStudentReportMarkdown({
    generatedAt: new Date(now).toISOString(),
    name: student.displayName !== "—" ? student.displayName : student.email.split("@")[0] || "Alumno",
    university: student.goalUniversity,
    specialty: student.goalSpecialty,
    plan: getPlanDisplayName(student.plan),
    isPaid,
    planStartedAt: student.planStartedAt,
    planExpiresAt: student.planExpiresAt,
    createdAt: student.createdAt,
    lastActiveAt: student.lastActiveAt,
    activityLabel: getActivityStatusLabel(student.activityStatus),
    streakCount: isStreakAlive(student.streakLastTrainingDate, now) ? student.streakCount : 0,
    studiedDaysLast30: student.studiedDaysLast30,
    questionsLast7Days: student.questionsLast7Days,
    totalQuestionsAnswered: student.totalQuestionsAnswered,
    cumulativeScore: student.cumulativeScore,
    avgResponseTime: student.avgResponseTime,
    habitDays: student.habitDays,
    unfinished,
    coverage,
    subjects: [...subjects.values()],
    areaStats: readAreaStats(data.topicStats),
    strengths: student.strengths,
    weaknesses: student.weaknesses,
    simulacros,
    recentSessions: student.recentSessions.slice(0, 10),
    mir: mirCoverage
      ? {
          coverage: mirCoverage,
          specialties: readMirSpecialtyStats(data.mirSpecialtyStats),
          habit: readMirHabit(data, now),
          simulacros: buildMirSimulacros(data),
          challenges: buildMirChallenges(data),
        }
      : null,
  });
}

/** Informe de todos los alumnos (el de /admin/banco) en Markdown. */
export async function getGroupReportMarkdown(): Promise<string> {
  const report = await getBankCoverageReport();
  const toStudent = (student: (typeof report.students)[number] | (typeof report.mir.students)[number]) => ({
    name: student.name,
    university: student.university,
    plan: getPlanDisplayName(student.plan),
    activityLabel: getActivityStatusLabel(student.activityStatus),
    coverage: student.coverage,
    simulacros:
      "simulacros" in student && student.simulacros
        ? { ...student.simulacros, track: TRACK_LABELS[student.simulacros.track] }
        : null,
  });

  return buildGroupReportMarkdown({
    generatedAt: report.generatedAt,
    trainingBankSize: report.trainingBankSize,
    students: report.students.map(toStudent),
    universities: report.universities,
    subjects: report.subjects,
    simulacroTracks: report.simulacroTracks,
    mir: {
      bankSize: report.mir.bankSize,
      students: report.mir.students.map(toStudent),
      subjects: report.mir.subjects,
    },
  });
}
