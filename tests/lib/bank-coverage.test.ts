import { describe, expect, it } from "vitest";
import {
  buildSubjectCoverage,
  computeBankCoverage,
  formatDaysLeft,
  formatSubjectLabel,
  getSubjectKey,
} from "@/lib/training/bank-coverage";

const bank = (n: number) => new Set(Array.from({ length: n }, (_, i) => `q${i}`));
const seen = (n: number) => Array.from({ length: n }, (_, i) => `q${i}`);

describe("computeBankCoverage", () => {
  it("cuenta solo las vistas que están en el banco y proyecta los días restantes", () => {
    const coverage = computeBankCoverage({
      seenIds: [...seen(40), "otra-pregunta"],
      bankIds: bank(100),
      recentAnswered: 70, // 5 al día en 14 días
    });
    expect(coverage).toMatchObject({
      bankSize: 100,
      seen: 40,
      remaining: 60,
      percent: 40,
      cycle: 1,
      dailyPace: 5,
      daysLeft: 12,
      level: "atencion", // quedan < 21 días
    });
  });

  it("sin ritmo reciente no proyecta fecha y depende solo del porcentaje", () => {
    expect(computeBankCoverage({ seenIds: seen(30), bankIds: bank(100), recentAnswered: 0 })).toMatchObject({
      daysLeft: null,
      level: "ok",
    });
    expect(computeBankCoverage({ seenIds: seen(75), bankIds: bank(100), recentAnswered: 0 }).level).toBe(
      "atencion",
    );
    expect(computeBankCoverage({ seenIds: seen(92), bankIds: bank(100), recentAnswered: 0 }).level).toBe(
      "critico",
    );
  });

  it("marca como crítico a quien se queda sin preguntas en una semana", () => {
    const coverage = computeBankCoverage({ seenIds: seen(50), bankIds: bank(100), recentAnswered: 140 });
    expect(coverage.daysLeft).toBe(5);
    expect(coverage.level).toBe("critico");
  });

  it("quien ya terminó el banco está repitiendo, aunque el ciclo nuevo vaya por el principio", () => {
    const coverage = computeBankCoverage({
      seenIds: seen(5),
      bankIds: bank(100),
      recentAnswered: 14,
      completedCycles: 1,
    });
    expect(coverage.cycle).toBe(2);
    expect(coverage.level).toBe("repitiendo");
  });

  it("sin preguntas vistas queda como sin empezar", () => {
    expect(computeBankCoverage({ seenIds: [], bankIds: bank(10), recentAnswered: 0 }).level).toBe("sin_datos");
  });
});

describe("materias", () => {
  it("agrupa variantes de mayúsculas, tildes y subtemas", () => {
    expect(getSubjectKey("DERMATOLOGÍA - PSORIASIS")).toBe(getSubjectKey("Dermatología"));
    expect(getSubjectKey("GINECOLOGÍA Y OBSTETRICIA")).toBe(getSubjectKey("Ginecología y Obstetricia"));
    expect(getSubjectKey("")).toBe("general");
    expect(formatSubjectLabel("MEDICINA DEL DEPORTE - TENDINOPATÍA AQUILIANA")).toBe("Medicina del deporte");
  });

  it("ordena primero las materias que algún alumno ya terminó", () => {
    const questions = [
      { id: "d1", topic: "Dermatología" },
      { id: "d2", topic: "DERMATOLOGÍA - ACNÉ" },
      { id: "c1", topic: "Cardiología" },
      { id: "c2", topic: "Cardiología" },
      { id: "c3", topic: "Cardiología" },
    ];
    const rows = buildSubjectCoverage({
      bank: questions,
      subjectOf: (q) => ({ key: getSubjectKey(q.topic), label: formatSubjectLabel(q.topic) }),
      students: [
        { uid: "a", name: "Ana", seenIds: new Set(["d1", "d2", "c1"]) },
        { uid: "b", name: "Beto", seenIds: new Set(["d1"]) },
      ],
    });

    expect(rows.map((row) => row.label)).toEqual(["Dermatología", "Cardiología"]);
    expect(rows[0]).toMatchObject({
      questionCount: 2,
      exhaustedCount: 1,
      nearlyExhaustedCount: 1,
      averagePercent: 75,
      maxPercent: 100,
      leaderName: "Ana",
    });
    expect(rows[1]).toMatchObject({ exhaustedCount: 0, maxPercent: 33, leaderName: "Ana" });
  });

  it("deja al final los temas sueltos con pocas preguntas", () => {
    const questions = [
      { id: "x1", topic: "Cardiología pediátrica" },
      ...Array.from({ length: 6 }, (_, i) => ({ id: `n${i}`, topic: "Neurología" })),
    ];
    const rows = buildSubjectCoverage({
      bank: questions,
      subjectOf: (q) => ({ key: getSubjectKey(q.topic), label: formatSubjectLabel(q.topic) }),
      students: [{ uid: "a", name: "Ana", seenIds: new Set(["x1", "n0"]) }],
    });
    expect(rows.map((row) => row.label)).toEqual(["Neurología", "Cardiología pediátrica"]);
  });
});

describe("formatDaysLeft", () => {
  it("formatea la proyección", () => {
    expect(formatDaysLeft(null)).toBe("—");
    expect(formatDaysLeft(0)).toBe("Hoy");
    expect(formatDaysLeft(1)).toBe("≈ 1 día");
    expect(formatDaysLeft(12)).toBe("≈ 12 días");
    expect(formatDaysLeft(400)).toBe("> 1 año");
  });
});
