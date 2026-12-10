import { describe, expect, it } from "vitest";
import {
  BIOSTAT_DAYS,
  BIOSTAT_FINAL_DAY_QUESTIONS,
  BIOSTAT_DAY_QUESTIONS,
  getBiostatPool,
  getBiostatQuestionDay,
  getUnlockedBiostatDay,
  parseBiostatProgress,
  pickBiostatDayQuestions,
  summarizeBiostatProgress,
} from "@/lib/training/mir-biostat-week";

const noHistory = { seen: new Set<string>(), wrong: new Set<string>() };
const fixedRandom = () => 0.42;

describe("temas de la Semana de Bioestadística", () => {
  it("clasifica por tema, de lo más específico a lo más general", () => {
    expect(getBiostatQuestionDay({ topic: "ANÁLISIS DE SENSIBILIDAD EN FARMACOECONOMÍA" })).toBe(7);
    expect(getBiostatQuestionDay({ topic: "VALOR PREDICTIVO POSITIVO" })).toBe(2);
    expect(getBiostatQuestionDay({ topic: "CÁLCULO DEL NNT" })).toBe(3);
    expect(getBiostatQuestionDay({ topic: "ESTUDIO DE PREVALENCIA" })).toBe(4);
    expect(getBiostatQuestionDay({ topic: "RIESGO DE SESGO EN LOS ENSAYOS CLÍNICOS" })).toBe(6);
    expect(getBiostatQuestionDay({ topic: "BIOEQUIVALENCIA" })).toBe(5);
    expect(getBiostatQuestionDay({ topic: "DENSIDAD DE INCIDENCIA" })).toBe(1);
  });

  it("todos los días tienen cápsula y el banco tiene preguntas para cada tema", () => {
    const pool = getBiostatPool();
    expect(pool.length).toBeGreaterThanOrEqual(90);
    for (const day of BIOSTAT_DAYS) {
      expect(day.capsule.length).toBeGreaterThan(0);
      expect(pool.some((question) => getBiostatQuestionDay(question) === day.day)).toBe(true);
    }
  });
});

describe("pickBiostatDayQuestions", () => {
  it("da primero las no vistas del tema del día", () => {
    const picked = pickBiostatDayQuestions(2, noHistory, { random: fixedRandom });
    expect(picked).toHaveLength(BIOSTAT_DAY_QUESTIONS);
    expect(picked.every((question) => getBiostatQuestionDay(question) === 2)).toBe(true);
    expect(new Set(picked.map((q) => q.id)).size).toBe(picked.length);
  });

  it("completa con otros temas cuando el del día no alcanza", () => {
    const picked = pickBiostatDayQuestions(1, noHistory, { random: fixedRandom });
    expect(picked).toHaveLength(BIOSTAT_DAY_QUESTIONS);
    expect(picked.filter((q) => getBiostatQuestionDay(q) === 1)).toHaveLength(7);
  });

  it("evita las ya vistas y prioriza las falladas cuando no quedan nuevas", () => {
    const theme = getBiostatPool().filter((q) => getBiostatQuestionDay(q) === 3);
    const history = { seen: new Set(theme.map((q) => q.id)), wrong: new Set([theme[0].id]) };
    const picked = pickBiostatDayQuestions(3, history, { random: fixedRandom });
    expect(picked[0].id).toBe(theme[0].id);
    expect(picked.slice(1).every((q) => !history.seen.has(q.id))).toBe(true);
  });

  it("el repaso final empieza por los fallos de cualquier tema", () => {
    const wrongIds = getBiostatPool().slice(0, 3).map((q) => q.id);
    const history = { seen: new Set(wrongIds), wrong: new Set(wrongIds) };
    const picked = pickBiostatDayQuestions(7, history, { random: fixedRandom });
    expect(picked).toHaveLength(BIOSTAT_FINAL_DAY_QUESTIONS);
    expect(new Set(picked.slice(0, 3).map((q) => q.id))).toEqual(new Set(wrongIds));
  });
});

describe("progreso", () => {
  it("desbloquea un día por día desde el inicio, hasta el 7", () => {
    expect(getUnlockedBiostatDay(null, "2026-12-10")).toBe(1);
    expect(getUnlockedBiostatDay("2026-12-10", "2026-12-10")).toBe(1);
    expect(getUnlockedBiostatDay("2026-12-10", "2026-12-12")).toBe(3);
    expect(getUnlockedBiostatDay("2026-12-28", "2027-01-02")).toBe(6);
    expect(getUnlockedBiostatDay("2026-12-01", "2026-12-30")).toBe(7);
  });

  it("lee el progreso guardado y lo resume", () => {
    const progress = parseBiostatProgress({
      startedOn: "2026-12-10",
      days: { "1": { correct: 7, total: 10, completedAt: "x" }, "2": { correct: 5, total: 10 }, "9": { correct: 1, total: 1 } },
    });
    expect(Object.keys(progress.days)).toEqual(["1", "2"]);
    expect(summarizeBiostatProgress(progress)).toEqual({ completedDays: 2, correct: 12, total: 20, percent: 60 });
    expect(parseBiostatProgress(undefined)).toEqual({ startedOn: null, days: {} });
  });
});
