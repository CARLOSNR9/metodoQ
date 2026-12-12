import { describe, expect, it } from "vitest";
import {
  buildGroupReportMarkdown,
  buildStudentReportMarkdown,
  estimateUnfinishedSessions,
  type StudentReportInput,
} from "@/lib/admin/student-report";
import { computeBankCoverage } from "@/lib/training/bank-coverage";

const bankIds = new Set(Array.from({ length: 100 }, (_, i) => `q${i}`));
const coverage = computeBankCoverage({
  seenIds: Array.from({ length: 90 }, (_, i) => `q${i}`),
  bankIds,
  recentAnswered: 70,
});

const base: StudentReportInput = {
  generatedAt: "2026-12-10T12:00:00.000Z",
  name: "Juliana | Perez",
  university: "Universidad del Valle (Univalle)",
  specialty: "Dermatología",
  plan: "Pro",
  isPaid: true,
  planStartedAt: "2026-11-18T12:00:00.000Z",
  planExpiresAt: "2026-12-20T12:00:00.000Z",
  createdAt: null,
  lastActiveAt: "2026-12-06T12:00:00.000Z",
  activityLabel: "Inactivo",
  streakCount: 0,
  studiedDaysLast30: 12,
  questionsLast7Days: 40,
  totalQuestionsAnswered: 900,
  cumulativeScore: 61,
  avgResponseTime: 0,
  habitDays: [],
  coverage,
  subjects: [
    { label: "Dermatología", questionCount: 20, seen: 20 },
    { label: "Psiquiatría", questionCount: 10, seen: 4 },
    { label: "Tema suelto", questionCount: 1, seen: 1 },
  ],
  areaStats: [
    { area: "Pediatría", correct: 2, wrong: 8 },
    { area: "Cardiología", correct: 9, wrong: 1 },
    { area: "Casi nada", correct: 1, wrong: 0 },
  ],
  strengths: ["Cardiología"],
  weaknesses: ["Pediatría"],
  simulacros: {
    track: "Univalle",
    items: [
      { label: "Simulacro #1", completed: true, scorePercentage: 72, completedAt: "2026-11-20T12:00:00.000Z" },
      { label: "Simulacro #2", completed: false, scorePercentage: null, completedAt: null },
    ],
  },
  recentSessions: [],
  mir: null,
};

describe("buildStudentReportMarkdown", () => {
  const text = buildStudentReportMarkdown(base);

  it("incluye la cobertura del banco, la proyección y los días de plan", () => {
    expect(text).toContain("Preguntas vistas: 90 de 100 (90 %)");
    expect(text).toContain("se queda sin preguntas nuevas en ≈ 2 días");
    expect(text).toContain("le quedan 10 días");
    expect(text).toContain("Simulacros (Univalle): 1 de 2 publicados hechos");
  });

  it("ordena las áreas de menor a mayor acierto y omite las de pocas respuestas", () => {
    expect(text.indexOf("| Pediatría | 10 | 2 | 8 | 20 % |")).toBeGreaterThan(-1);
    expect(text.indexOf("Pediatría | 10")).toBeLessThan(text.indexOf("Cardiología | 10"));
    expect(text).not.toContain("Casi nada");
  });

  it("deja fuera los temas sueltos y no rompe las tablas con barras verticales", () => {
    expect(text).toContain("| Dermatología | 20 | 20 | 100 % | 0 |");
    expect(text).not.toContain("Tema suelto");
    expect(text).toContain("# Informe de estudio · Juliana | Perez");
  });

  it("usa singular para una racha de 1 día y explica el símbolo de hoy", () => {
    const md = buildStudentReportMarkdown({ ...base, streakCount: 1 });
    expect(md).toContain("- Racha actual: 1 día\n");
    expect(buildStudentReportMarkdown(base)).toContain("- Racha actual: 0 días");
  });

  it("explica cuando el alumno ya terminó el banco", () => {
    const repeating = buildStudentReportMarkdown({
      ...base,
      coverage: computeBankCoverage({ seenIds: [], bankIds, recentAnswered: 0, completedCycles: 1 }),
    });
    expect(repeating).toContain("Ya terminó el banco completo 1 vez");
  });
});

describe("alumno que solo usa el MIR", () => {
  const mirOnly = buildStudentReportMarkdown({
    ...base,
    isPaid: false,
    plan: "Gratis",
    totalQuestionsAnswered: 0,
    coverage: computeBankCoverage({ seenIds: [], bankIds, recentAnswered: 0 }),
    simulacros: null,
    mir: {
      coverage: computeBankCoverage({ seenIds: Array.from({ length: 48 }, (_, i) => `q${i}`), bankIds, recentAnswered: 588 }),
      specialties: [{ area: "Estadística y epidemiología", correct: 11, wrong: 31 }],
      habit: {
        streakCount: 5,
        activeDays: [false, true, true, true, true, true, true, false, true, true, true, true, true, true],
        answersLast7: 290,
        answersLast14: 588,
        correctLast14: 353,
        totalAnswered: 1500,
      },
      simulacros: [
        { label: "Simulacro 1", completed: true, scorePercentage: 61, completedAt: "2026-12-01T12:00:00.000Z" },
        { label: "Simulacro 2", completed: false, scorePercentage: null, completedAt: null },
      ],
      challenges: [
        { title: "Semana de Bioestadística", completedDays: 2, totalDays: 7, correct: 12, total: 20, percent: 60, startedOn: "2026-12-09" },
      ],
    },
  });

  it("oculta el entrenamiento general y muestra el hábito MIR", () => {
    expect(mirOnly).toContain("solo usa el módulo MIR");
    expect(mirOnly).not.toContain("## Banco de entrenamiento");
    expect(mirOnly).not.toContain("## Hábito de estudio\n");
    expect(mirOnly).toContain("- Racha MIR actual: 5 días");
    expect(mirOnly).toContain("- Respuestas MIR en los últimos 14 días: 588 (60 % de acierto)");
    expect(mirOnly).toContain("✗ ✓ ✓ ✓ ✓ ✓ ✓ ✗ ✓");
  });

  it("incluye simulacros MIR y el reto de bioestadística", () => {
    expect(mirOnly).toContain("### Simulacros MIR: 1 de 2 hechos");
    expect(mirOnly).toContain("| Simulacro 1 | Hecho | 61 % |");
    expect(mirOnly).toContain("- 2 de 7 días hechos");
    expect(mirOnly).toContain("12/20 aciertos (60 %)");
  });
});

describe("buildGroupReportMarkdown", () => {
  it("lista los alumnos con su proyección", () => {
    const text = buildGroupReportMarkdown({
      generatedAt: base.generatedAt,
      trainingBankSize: 100,
      students: [{ name: "Juliana", university: "Univalle", plan: "Pro", activityLabel: "Activo", coverage, simulacros: { completed: 1, published: 2, track: "Univalle" } }],
      universities: [],
      subjects: [],
      simulacroTracks: [],
      mir: { bankSize: 1867, students: [], subjects: [] },
    });
    expect(text).toContain("| Juliana | Univalle | Pro | Activo | 90/100 (90 %) | 5/día | ≈ 2 días | 1/2 |");
    expect(text).toContain("Alumnos con el banco agotado o casi: 1");
  });
});

describe("sesiones dejadas a medias", () => {
  const dec6 = Date.parse("2026-12-06T15:00:00Z");
  const nov30 = Date.parse("2026-11-30T15:00:00Z");

  it("cuenta lo respondido que no aparece en ninguna sesión guardada", () => {
    const result = estimateUnfinishedSessions({
      seenCount: 17,
      savedTrackedAnswers: 0,
      completedCycles: 0,
      lastAnsweredAt: dec6,
      lastSavedAt: null,
    });
    expect(result).toEqual({ unsavedAnswers: 17, lastUnfinishedAt: new Date(dec6).toISOString() });
  });

  it("no avisa si la última respuesta pertenece a la última sesión guardada", () => {
    expect(
      estimateUnfinishedSessions({
        seenCount: 15,
        savedTrackedAnswers: 15,
        completedCycles: 0,
        lastAnsweredAt: dec6,
        lastSavedAt: dec6 + 30_000,
      }),
    ).toBeNull();
  });

  it("tras reiniciar el banco solo usa la fecha", () => {
    const result = estimateUnfinishedSessions({
      seenCount: 3,
      savedTrackedAnswers: 900,
      completedCycles: 1,
      lastAnsweredAt: dec6,
      lastSavedAt: nov30,
    });
    expect(result).toEqual({ unsavedAnswers: null, lastUnfinishedAt: new Date(dec6).toISOString() });
  });

  it("lo muestra en el hábito de estudio", () => {
    const md = buildStudentReportMarkdown({
      ...base,
      unfinished: { unsavedAnswers: 17, lastUnfinishedAt: new Date(dec6).toISOString() },
    });
    expect(md).toContain("- Respuestas que no quedaron guardadas (sesiones dejadas a medias, aprox.): 17");
    expect(md).toContain("- Última sesión dejada a medias: 6 de dic de 2026");
  });
});
