import { describe, expect, it } from "vitest";
import { buildGroupReportMarkdown, buildStudentReportMarkdown, type StudentReportInput } from "@/lib/admin/student-report";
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

  it("explica cuando el alumno ya terminó el banco", () => {
    const repeating = buildStudentReportMarkdown({
      ...base,
      coverage: computeBankCoverage({ seenIds: [], bankIds, recentAnswered: 0, completedCycles: 1 }),
    });
    expect(repeating).toContain("Ya terminó el banco completo 1 vez");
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
