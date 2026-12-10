import { getFirebaseAdminDb } from "@/lib/server/firebase-admin";
import { getLocalQuestionBank } from "@/lib/questions/local-bank";
import { MIR_QUESTIONS } from "@/lib/training/mir-convocatoria";
import { formatSpecialtyLabel, getQuestionSpecialtyKeys } from "@/lib/training/mir-practice";
import {
  COVERAGE_LEVEL_ORDER,
  COVERAGE_PACE_WINDOW_DAYS,
  buildSubjectCoverage,
  computeBankCoverage,
  formatSubjectLabel,
  getSubjectKey,
  type BankCoverage,
  type CoverageStudent,
  type SubjectCoverageRow,
} from "@/lib/training/bank-coverage";
import {
  getUserConvocatoriaSchedule,
  type ConvocatoriaTrack,
} from "@/lib/training/convocatorias";
import {
  isUccPastoUniversity,
  isUdeaUniversity,
  isUmngUniversity,
  isUnalUniversity,
  isUnivalleUniversity,
} from "@/lib/diagnostic/university-match";
import { resolveActivityStatus, type ActivityStatus } from "@/lib/activity-status";
import { normalizeUserRole } from "@/lib/roles";
import type { TrainingQuestion } from "@/lib/questions/types";

/** Tipos de sesión que sacan preguntas del banco de entrenamiento (y las marcan como vistas). */
const TRAINING_SESSION_TYPES = new Set(["training", "simulacro", "diagnostico"]);

type BankQuestion = Pick<TrainingQuestion, "id" | "topic" | "university">;

/**
 * El mismo banco que usa el entrenamiento del alumno (`getActiveQuestions`):
 * el banco del código más las preguntas activas creadas en Firestore.
 */
export async function getTrainingBankForCoverage(): Promise<BankQuestion[]> {
  const byId = new Map<string, BankQuestion>();
  for (const question of await getLocalQuestionBank()) {
    byId.set(question.id, { id: question.id, topic: question.topic, university: question.university });
  }

  try {
    const snap = await getFirebaseAdminDb()
      .collection("questions")
      .where("active", "==", true)
      .select("id", "topic", "university")
      .get();
    for (const doc of snap.docs) {
      const data = doc.data();
      const id = String(data.id ?? doc.id);
      if (byId.has(id)) continue;
      byId.set(id, {
        id,
        topic: String(data.topic ?? "General"),
        university: data.university ? String(data.university) : undefined,
      });
    }
  } catch (error) {
    console.warn("[admin] Preguntas de Firestore no disponibles; cobertura solo con el banco del código.", error);
  }

  return [...byId.values()];
}

let mirBankIdsCache: Set<string> | null = null;

export function getMirBankIds(): Set<string> {
  mirBankIdsCache ??= new Set(MIR_QUESTIONS.map((question) => question.id));
  return mirBankIdsCache;
}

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

function paceWindowStart(now = Date.now()): number {
  return now - COVERAGE_PACE_WINDOW_DAYS * 24 * 60 * 60 * 1000;
}

/**
 * Preguntas del banco de entrenamiento respondidas por cada alumno en la
 * ventana de ritmo (sin repasos, píldoras ni convocatorias, que no gastan banco).
 */
export async function getRecentTrainingAnswersByUser(): Promise<Map<string, number>> {
  const byUser = new Map<string, number>();
  try {
    const snap = await getFirebaseAdminDb()
      .collection("results")
      .where("fecha", ">=", new Date(paceWindowStart()))
      .select("userId", "sessionType", "correctAnswers", "wrongAnswers")
      .get();
    for (const doc of snap.docs) {
      const data = doc.data();
      const sessionType = String(data.sessionType ?? "training");
      if (!TRAINING_SESSION_TYPES.has(sessionType)) continue;
      const userId = String(data.userId ?? "");
      if (!userId) continue;
      const answered = Number(data.correctAnswers ?? 0) + Number(data.wrongAnswers ?? 0);
      byUser.set(userId, (byUser.get(userId) ?? 0) + answered);
    }
  } catch (error) {
    console.warn("[admin] No se pudo calcular el ritmo de estudio reciente.", error);
  }
  return byUser;
}

export function readSeenQuestionIds(data: Record<string, unknown>): string[] {
  const raw = data.seenQuestionIds;
  return Array.isArray(raw) ? raw.filter((id): id is string => typeof id === "string") : [];
}

/** Preguntas MIR contestadas alguna vez (claves de «Mi estudio»). */
export function readMirSeenIds(data: Record<string, unknown>): string[] {
  const log = data.mirStudyLog;
  return log && typeof log === "object" ? Object.keys(log as Record<string, unknown>) : [];
}

/**
 * Fecha YYYY-MM-DD en Colombia: la misma clave diaria que usa el navegador de
 * los alumnos (`getLocalDateKey`) para `mirAnsweredByDay` y `mirActiveDates`.
 */
export function getStudentDateKey(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Bogota",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** Claves de los últimos `days` días, de la más antigua a hoy. */
export function getRecentDateKeys(days: number, now = Date.now()): string[] {
  return Array.from({ length: days }, (_, index) =>
    getStudentDateKey(new Date(now - (days - 1 - index) * 24 * 60 * 60 * 1000)),
  );
}

/** Suma un mapa día → número sobre las fechas dadas. */
export function sumByDay(raw: unknown, keys: readonly string[]): number {
  if (!raw || typeof raw !== "object") return 0;
  const map = raw as Record<string, unknown>;
  return keys.reduce((sum, key) => sum + Math.max(0, Number(map[key] ?? 0) || 0), 0);
}

/**
 * Preguntas MIR respondidas en la ventana de ritmo. Usa el conteo diario
 * (`mirAnsweredByDay`); sin él, cuenta las preguntas cuya última respuesta
 * cae en la ventana («Mi estudio»).
 */
export function countRecentMirAnswers(data: Record<string, unknown>, now = Date.now()): number {
  if (data.mirAnsweredByDay && typeof data.mirAnsweredByDay === "object") {
    return sumByDay(data.mirAnsweredByDay, getRecentDateKeys(COVERAGE_PACE_WINDOW_DAYS, now));
  }
  const log = data.mirStudyLog as Record<string, { answeredAt?: unknown }> | undefined;
  if (!log || typeof log !== "object") return 0;
  const from = paceWindowStart(now);
  let count = 0;
  for (const entry of Object.values(log)) {
    const time = toTime(entry?.answeredAt);
    if (time !== null && time >= from) count += 1;
  }
  return count;
}

export function computeUserTrainingCoverage(
  data: Record<string, unknown>,
  bankIds: ReadonlySet<string>,
  recentAnswered: number,
): BankCoverage {
  return computeBankCoverage({
    seenIds: readSeenQuestionIds(data),
    bankIds,
    recentAnswered,
    completedCycles: Number(data.questionCycleCount ?? 0),
  });
}

export function computeUserMirCoverage(data: Record<string, unknown>): BankCoverage | null {
  const hasMirAccess = Boolean((data.mirAccess as { active?: boolean } | undefined)?.active);
  const seen = readMirSeenIds(data);
  if (!hasMirAccess && seen.length === 0) return null;
  return computeBankCoverage({
    seenIds: seen,
    bankIds: getMirBankIds(),
    recentAnswered: countRecentMirAnswers(data),
  });
}

// ---------------------------------------------------------------------------
// Informe «Banco y contenido»
// ---------------------------------------------------------------------------

export type UniversityGroupKey = "UCC" | "UDEA" | "UNIVALLE" | "UMNG" | "UNAL" | "OTRA";

const UNIVERSITY_GROUP_LABELS: Record<UniversityGroupKey, string> = {
  UCC: "UCC Pasto",
  UDEA: "UdeA",
  UNIVALLE: "Univalle",
  UMNG: "UMNG",
  UNAL: "UNAL",
  OTRA: "Otra / sin universidad",
};

export function getUniversityGroup(university: string | null | undefined): UniversityGroupKey {
  if (isUnivalleUniversity(university)) return "UNIVALLE";
  if (isUdeaUniversity(university)) return "UDEA";
  if (isUmngUniversity(university)) return "UMNG";
  if (isUccPastoUniversity(university)) return "UCC";
  if (isUnalUniversity(university)) return "UNAL";
  return "OTRA";
}

/** Misma regla que `/dashboard/convocatorias`: lo que no es Univalle, UdeA o UMNG usa la pista UCC. */
export const TRACK_LABELS: Record<ConvocatoriaTrack, string> = {
  UCC: "UCC",
  UMNG: "UMNG",
  UNIVALLE: "Univalle",
  UDEA: "UdeA",
};

export function getConvocatoriaTrackForUniversity(university: string | null | undefined): ConvocatoriaTrack {
  if (isUnivalleUniversity(university)) return "UNIVALLE";
  if (isUdeaUniversity(university)) return "UDEA";
  if (isUmngUniversity(university)) return "UMNG";
  return "UCC";
}

export type CoverageStudentRow = {
  uid: string;
  name: string;
  email: string;
  plan: string;
  university: string | null;
  universityGroup: UniversityGroupKey;
  activityStatus: ActivityStatus;
  coverage: BankCoverage;
  simulacros: { completed: number; published: number; track: ConvocatoriaTrack } | null;
};

export type UniversityCoverageRow = {
  key: UniversityGroupKey;
  label: string;
  studentCount: number;
  activeCount: number;
  /** Alumnos que ya agotaron el banco o están a punto. */
  urgentCount: number;
  averagePercent: number;
  leader: CoverageStudentRow | null;
  /** Alumno que antes se quedará sin preguntas (null si nadie tiene ritmo). */
  soonest: CoverageStudentRow | null;
};

export type SimulacroTrackRow = {
  track: ConvocatoriaTrack;
  label: string;
  published: number;
  studentCount: number;
  /** Alumnos que ya hicieron todos los simulacros publicados. */
  allDoneCount: number;
  /** Alumnos con 1 o ningún simulacro pendiente. */
  almostDoneCount: number;
};

export type MirCoverageReport = {
  bankSize: number;
  students: (Omit<CoverageStudentRow, "simulacros">)[];
  subjects: SubjectCoverageRow[];
};

export type BankCoverageReport = {
  generatedAt: string;
  trainingBankSize: number;
  paceWindowDays: number;
  students: CoverageStudentRow[];
  universities: UniversityCoverageRow[];
  subjects: SubjectCoverageRow[];
  simulacroTracks: SimulacroTrackRow[];
  mir: MirCoverageReport;
};

export function getDisplayName(data: Record<string, unknown>): string {
  const name = typeof data.displayName === "string" ? data.displayName.trim() : "";
  if (name && name !== "—") return name;
  return String(data.email ?? "").split("@")[0] || "Sin nombre";
}

export function readUniversity(data: Record<string, unknown>): string | null {
  if (typeof data.goalUniversity === "string" && data.goalUniversity.trim()) return data.goalUniversity;
  if (typeof data.university === "string" && data.university.trim()) return data.university;
  return null;
}

function countCompletedSimulacros(
  publishedCodes: readonly string[],
  data: Record<string, unknown>,
  convocatoriaResultCodes: ReadonlySet<string>,
): number {
  const attempts = (data.convocatoriaAttempts ?? {}) as Record<string, unknown>;
  return publishedCodes.filter((code) => Boolean(attempts[code]) || convocatoriaResultCodes.has(code)).length;
}

/** Ediciones con preguntas y ya habilitadas para el alumno. */
export function getPublishedEditionCodes(track: ConvocatoriaTrack, planStartedAt: string | null, now: number): string[] {
  return getUserConvocatoriaSchedule(track, planStartedAt)
    .filter((edition) => {
      if (edition.questions.length === 0) return false;
      // UCC y UMNG: publicadas = abiertas. UdeA y Univalle se habilitan por fecha.
      if (track === "UCC" || track === "UMNG") return true;
      const opensAt = new Date(edition.examDate.length <= 10 ? `${edition.examDate}T00:00:00` : edition.examDate);
      return Number.isNaN(opensAt.getTime()) || opensAt.getTime() <= now;
    })
    .map((edition) => edition.code);
}

async function getConvocatoriaResultCodesByUser(): Promise<Map<string, Set<string>>> {
  const byUser = new Map<string, Set<string>>();
  try {
    const snap = await getFirebaseAdminDb()
      .collection("results")
      .where("sessionType", "==", "convocatoria")
      .select("userId", "convocatoriaEdition")
      .get();
    for (const doc of snap.docs) {
      const data = doc.data();
      const userId = String(data.userId ?? "");
      const code = data.convocatoriaEdition ? String(data.convocatoriaEdition) : "";
      if (!userId || !code) continue;
      const codes = byUser.get(userId) ?? new Set<string>();
      codes.add(code);
      byUser.set(userId, codes);
    }
  } catch (error) {
    console.warn("[admin] No se pudieron leer los simulacros completados.", error);
  }
  return byUser;
}

function sortByUrgency<T extends { coverage: BankCoverage }>(rows: T[]): T[] {
  return rows.sort(
    (a, b) =>
      COVERAGE_LEVEL_ORDER[a.coverage.level] - COVERAGE_LEVEL_ORDER[b.coverage.level] ||
      (a.coverage.daysLeft ?? Number.POSITIVE_INFINITY) - (b.coverage.daysLeft ?? Number.POSITIVE_INFINITY) ||
      b.coverage.percent - a.coverage.percent,
  );
}

function isUrgent(coverage: BankCoverage): boolean {
  return coverage.level === "repitiendo" || coverage.level === "critico";
}

export async function getBankCoverageReport(): Promise<BankCoverageReport> {
  const now = Date.now();
  const [usersSnap, trainingBank, recentByUser, convocatoriaResults] = await Promise.all([
    getFirebaseAdminDb().collection("users").get(),
    getTrainingBankForCoverage(),
    getRecentTrainingAnswersByUser(),
    getConvocatoriaResultCodesByUser(),
  ]);

  const bankIds = new Set(trainingBank.map((question) => question.id));
  const students: CoverageStudentRow[] = [];
  const subjectStudents: CoverageStudent[] = [];
  const mirStudents: MirCoverageReport["students"] = [];
  const mirSubjectStudents: CoverageStudent[] = [];

  for (const doc of usersSnap.docs) {
    const data = doc.data() as Record<string, unknown>;
    if (normalizeUserRole(String(data.role ?? "student")) !== "student") continue;

    const name = getDisplayName(data);
    const university = readUniversity(data);
    const plan = String(data.plan ?? "FREE");
    const activityStatus = resolveActivityStatus(
      data.lastActiveAt as Parameters<typeof resolveActivityStatus>[0],
    );
    const base = {
      uid: doc.id,
      name,
      email: String(data.email ?? ""),
      plan,
      university,
      universityGroup: getUniversityGroup(university),
      activityStatus,
    };

    const seen = readSeenQuestionIds(data);
    const coverage = computeUserTrainingCoverage(data, bankIds, recentByUser.get(doc.id) ?? 0);
    const isPaid = plan !== "FREE";
    const hasTrainingActivity = coverage.seen > 0 || coverage.cycle > 1;

    if (hasTrainingActivity || isPaid) {
      let simulacros: CoverageStudentRow["simulacros"] = null;
      if (isPaid) {
        const track = getConvocatoriaTrackForUniversity(university);
        const published = getPublishedEditionCodes(
          track,
          data.planStartedAt ? String(data.planStartedAt) : null,
          now,
        );
        simulacros = {
          track,
          published: published.length,
          completed: countCompletedSimulacros(published, data, convocatoriaResults.get(doc.id) ?? new Set()),
        };
      }
      students.push({ ...base, coverage, simulacros });
      if (hasTrainingActivity) {
        subjectStudents.push({ uid: doc.id, name, seenIds: new Set(seen) });
      }
    }

    const mirCoverage = computeUserMirCoverage(data);
    if (mirCoverage) {
      mirStudents.push({ ...base, coverage: mirCoverage });
      if (mirCoverage.seen > 0) {
        mirSubjectStudents.push({ uid: doc.id, name, seenIds: new Set(readMirSeenIds(data)) });
      }
    }
  }

  sortByUrgency(students);
  sortByUrgency(mirStudents);

  return {
    generatedAt: new Date(now).toISOString(),
    trainingBankSize: bankIds.size,
    paceWindowDays: COVERAGE_PACE_WINDOW_DAYS,
    students,
    universities: buildUniversityRows(students),
    subjects: buildSubjectCoverage({
      bank: trainingBank,
      subjectOf: (question) => ({
        key: getSubjectKey(question.topic),
        label: formatSubjectLabel(question.topic),
      }),
      students: subjectStudents,
    }),
    simulacroTracks: buildSimulacroTrackRows(students),
    mir: {
      bankSize: getMirBankIds().size,
      students: mirStudents,
      subjects: buildSubjectCoverage({
        bank: MIR_QUESTIONS,
        subjectOf: (question) => {
          const primary = getQuestionSpecialtyKeys(question)[0];
          return primary ? { key: primary, label: formatSpecialtyLabel(primary) } : null;
        },
        students: mirSubjectStudents,
      }),
    },
  };
}

function buildUniversityRows(students: CoverageStudentRow[]): UniversityCoverageRow[] {
  const groups = new Map<UniversityGroupKey, CoverageStudentRow[]>();
  for (const student of students) {
    const list = groups.get(student.universityGroup) ?? [];
    list.push(student);
    groups.set(student.universityGroup, list);
  }

  return [...groups.entries()]
    .map(([key, rows]) => {
      const withProgress = rows.filter((row) => row.coverage.seen > 0 || row.coverage.cycle > 1);
      const leader =
        [...rows].sort(
          (a, b) => b.coverage.cycle - a.coverage.cycle || b.coverage.percent - a.coverage.percent,
        )[0] ?? null;
      const soonest =
        rows
          .filter((row) => row.coverage.daysLeft !== null && row.coverage.cycle === 1)
          .sort((a, b) => a.coverage.daysLeft! - b.coverage.daysLeft!)[0] ?? null;
      return {
        key,
        label: UNIVERSITY_GROUP_LABELS[key],
        studentCount: rows.length,
        activeCount: rows.filter((row) => row.activityStatus === "activo" || row.activityStatus === "riesgo").length,
        urgentCount: rows.filter((row) => isUrgent(row.coverage)).length,
        averagePercent:
          withProgress.length > 0
            ? Math.round(withProgress.reduce((sum, row) => sum + row.coverage.percent, 0) / withProgress.length)
            : 0,
        leader: leader && (leader.coverage.seen > 0 || leader.coverage.cycle > 1) ? leader : null,
        soonest,
      };
    })
    .sort((a, b) => b.urgentCount - a.urgentCount || b.studentCount - a.studentCount);
}

function buildSimulacroTrackRows(students: CoverageStudentRow[]): SimulacroTrackRow[] {
  const byTrack = new Map<ConvocatoriaTrack, NonNullable<CoverageStudentRow["simulacros"]>[]>();
  for (const student of students) {
    if (!student.simulacros) continue;
    const list = byTrack.get(student.simulacros.track) ?? [];
    list.push(student.simulacros);
    byTrack.set(student.simulacros.track, list);
  }

  return [...byTrack.entries()]
    .map(([track, rows]) => ({
      track,
      label: TRACK_LABELS[track],
      published: Math.max(0, ...rows.map((row) => row.published)),
      studentCount: rows.length,
      allDoneCount: rows.filter((row) => row.published > 0 && row.completed >= row.published).length,
      almostDoneCount: rows.filter((row) => row.published > 0 && row.published - row.completed <= 1).length,
    }))
    .sort((a, b) => b.allDoneCount - a.allDoneCount || b.studentCount - a.studentCount);
}
