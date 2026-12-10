"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Check, ChevronRight, Lock, Sigma, Trophy } from "lucide-react";
import {
  BIOSTAT_DAYS,
  BIOSTAT_DAY_QUESTIONS,
  BIOSTAT_FINAL_DAY_QUESTIONS,
  BIOSTAT_SPECIALTY_KEY,
  BIOSTAT_WEEK_DAYS,
  EMPTY_BIOSTAT_PROGRESS,
  getUnlockedBiostatDay,
  pickBiostatDayQuestions,
  summarizeBiostatProgress,
  type BiostatDay,
  type BiostatWeekProgress,
} from "@/lib/training/mir-biostat-week";
import { getBiostatWeekProgress, recordBiostatDay } from "@/lib/training/mir-biostat-week-store";
import { getMirPracticeHistory } from "@/lib/training/mir-study-log";
import type { MirPracticeHistory } from "@/lib/training/mir-practice";
import { getLocalDateKey } from "@/lib/results";
import type { TrainingQuestion } from "@/lib/questions/types";
import { MirPracticeSession } from "./mir-practice-session";

const EMPTY_HISTORY: MirPracticeHistory = { seen: new Set(), wrong: new Set() };

function addDaysToKey(key: string, days: number): Date {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day + days);
}

function formatUnlockDate(startedOn: string | null, day: number): string {
  if (!startedOn) return day === 2 ? "Se abre al día siguiente de empezar" : `Se abre ${day - 1} días después de empezar`;
  const date = addDaysToKey(startedOn, day - 1);
  const tomorrow = addDaysToKey(getLocalDateKey(new Date()), 1);
  if (getLocalDateKey(date) === getLocalDateKey(tomorrow)) return "Se abre mañana";
  return `Se abre el ${date.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "short" })}`;
}

type ActiveDay = { day: BiostatDay; questions: TrainingQuestion[]; runId: number };

/**
 * «Semana de Bioestadística»: 7 días de Estadística y epidemiología MIR. Cada
 * día abre un tema con su cápsula y un bloque de preguntas oficiales.
 */
export function MirBiostatWeekView({ userId }: { userId: string }) {
  const [progress, setProgress] = useState<BiostatWeekProgress | null>(null);
  const [history, setHistory] = useState<MirPracticeHistory | null>(null);
  const [selectedDay, setSelectedDay] = useState<BiostatDay | null>(null);
  const [active, setActive] = useState<ActiveDay | null>(null);
  const runCounter = useRef(0);

  const loadHistory = useCallback(() => {
    getMirPracticeHistory(userId)
      .then(setHistory)
      .catch(() => setHistory(EMPTY_HISTORY));
  }, [userId]);

  useEffect(() => {
    getBiostatWeekProgress(userId).then(setProgress);
    loadHistory();
  }, [userId, loadHistory]);

  if (!progress || !history) {
    return <div className="h-64 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]" />;
  }

  const unlockedDay = getUnlockedBiostatDay(progress.startedOn, getLocalDateKey(new Date()));
  const summary = summarizeBiostatProgress(progress);
  const isComplete = summary.completedDays >= BIOSTAT_WEEK_DAYS;

  if (active) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setActive(null)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al reto
        </button>
        <MirPracticeSession
          key={active.runId}
          userId={userId}
          questions={active.questions}
          eyebrow={`Semana de Bioestadística · Día ${active.day.day}: ${active.day.title}`}
          source="practice"
          onSaved={async (result) => {
            loadHistory();
            if (result.total === 0) return;
            try {
              setProgress(await recordBiostatDay(userId, progress, active.day.day, result));
            } catch (error) {
              console.error("No se pudo guardar el día del reto.", error);
            }
          }}
          onRestart={() => {
            setActive(null);
            setSelectedDay(null);
          }}
          restartLabel="Volver al reto"
        />
      </div>
    );
  }

  function startDay(day: BiostatDay) {
    const questions = pickBiostatDayQuestions(day.day, history ?? EMPTY_HISTORY);
    setActive({ day, questions, runId: ++runCounter.current });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/mir"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Panel MIR
      </Link>

      <header className="rounded-2xl border border-mq-premium-gold/30 bg-gradient-to-br from-mq-premium-gold/15 to-transparent p-6">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-mq-premium-gold">Reto de la semana</p>
        <h1 className="mt-2 flex items-center gap-2 text-2xl font-black text-white">
          <Sigma className="h-6 w-6 text-mq-premium-gold" aria-hidden />
          Semana de Bioestadística
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
          Estadística y epidemiología da unas 10 preguntas en cada MIR y es de las que más puntos regalan
          cuando se domina. Un tema por día con lo esencial y {BIOSTAT_DAY_QUESTIONS} preguntas oficiales;
          el último día, un repaso de {BIOSTAT_FINAL_DAY_QUESTIONS} con tus fallos.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
          <span className="rounded-lg bg-white/10 px-2.5 py-1 text-white">
            {summary.completedDays}/{BIOSTAT_WEEK_DAYS} días
          </span>
          {summary.percent !== null ? (
            <span className="rounded-lg bg-mq-premium-gold/15 px-2.5 py-1 text-mq-premium-gold">
              {summary.correct}/{summary.total} aciertos ({summary.percent} %)
            </span>
          ) : null}
        </div>
      </header>

      {isComplete ? (
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5">
          <Trophy className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" aria-hidden />
          <div>
            <p className="text-sm font-bold text-white">¡Completaste la Semana de Bioestadística!</p>
            <p className="mt-1 text-xs text-slate-300">
              Sigue con las preguntas que fallaste para fijarlas antes del examen.
            </p>
            <Link
              href={`/dashboard/mir/practica?especialidad=${encodeURIComponent(BIOSTAT_SPECIALTY_KEY)}&filtro=falladas`}
              className="mt-3 inline-flex items-center gap-1 text-xs font-black text-mq-premium-gold hover:underline"
            >
              Practicar mis fallos de estadística
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      ) : null}

      <ol className="space-y-3">
        {BIOSTAT_DAYS.map((day) => {
          const result = progress.days[day.day];
          const unlocked = day.day <= unlockedDay;
          const isOpen = selectedDay?.day === day.day;
          return (
            <li
              key={day.day}
              className={`rounded-2xl border p-4 ${
                result
                  ? "border-emerald-400/25 bg-emerald-400/[0.06]"
                  : unlocked
                    ? "border-white/15 bg-white/[0.04]"
                    : "border-white/10 bg-white/[0.02] opacity-70"
              }`}
            >
              <div className="flex items-center gap-4">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-black ${
                    result
                      ? "bg-emerald-400/20 text-emerald-300"
                      : unlocked
                        ? "bg-mq-premium-gold/20 text-mq-premium-gold"
                        : "bg-white/[0.06] text-slate-500"
                  }`}
                >
                  {result ? <Check className="h-5 w-5" /> : unlocked ? day.day : <Lock className="h-4 w-4" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">Día {day.day}</p>
                  <p className="text-sm font-bold text-white">{day.title}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {result
                      ? `${result.correct}/${result.total} aciertos`
                      : unlocked
                        ? day.focus
                        : formatUnlockDate(progress.startedOn, day.day)}
                  </p>
                </div>
                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => setSelectedDay(isOpen ? null : day)}
                    className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-black transition ${
                      result
                        ? "border border-white/15 text-slate-200 hover:border-white/30"
                        : "bg-mq-premium-gold text-[#0A1F44] hover:brightness-110"
                    }`}
                  >
                    {isOpen ? "Cerrar" : result ? "Repetir" : "Empezar"}
                  </button>
                ) : null}
              </div>

              {isOpen ? (
                <div className="mt-4 rounded-xl border border-white/10 bg-[#0A1F44]/40 p-4">
                  <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-mq-premium-gold">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden />
                    Lo esencial de hoy
                  </p>
                  <ul className="mt-3 space-y-2">
                    {day.capsule.map((line) => (
                      <li key={line} className="flex gap-2 text-sm leading-relaxed text-slate-200">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mq-premium-gold" aria-hidden />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => startDay(day)}
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-mq-premium-gold px-5 text-sm font-black text-[#0A1F44] hover:brightness-110"
                  >
                    {day.day === BIOSTAT_WEEK_DAYS
                      ? `Hacer el repaso final (${BIOSTAT_FINAL_DAY_QUESTIONS} preguntas)`
                      : `Responder ${BIOSTAT_DAY_QUESTIONS} preguntas`}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Tarjeta del panel MIR que invita al reto y muestra el avance. */
export function MirBiostatWeekCard({ userId }: { userId: string }) {
  const [progress, setProgress] = useState<BiostatWeekProgress>(EMPTY_BIOSTAT_PROGRESS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    getBiostatWeekProgress(userId).then((value) => {
      setProgress(value);
      setLoaded(true);
    });
  }, [userId]);

  if (!loaded) return null;
  const summary = summarizeBiostatProgress(progress);
  const unlockedDay = getUnlockedBiostatDay(progress.startedOn, getLocalDateKey(new Date()));
  const isComplete = summary.completedDays >= BIOSTAT_WEEK_DAYS;
  const nextDay = isComplete
    ? null
    : BIOSTAT_DAYS.find((day) => day.day <= unlockedDay && !progress.days[day.day]) ?? null;

  return (
    <Link
      href="/dashboard/mir/reto-bioestadistica"
      className="group flex items-center gap-4 rounded-2xl border border-mq-premium-gold/30 bg-gradient-to-r from-mq-premium-gold/15 to-transparent p-5 transition hover:border-mq-premium-gold/60"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mq-premium-gold/20">
        <Sigma className="h-5 w-5 text-mq-premium-gold" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-mq-premium-gold">Reto de la semana</p>
        <p className="text-sm font-bold text-white">Semana de Bioestadística</p>
        <p className="mt-0.5 text-xs text-slate-400">
          {isComplete
            ? `¡Completada! ${summary.percent ?? 0} % de aciertos.`
            : summary.completedDays === 0
              ? "7 días, un tema por día. Empieza hoy con medidas de frecuencia."
              : nextDay
                ? `Día ${nextDay.day} disponible: ${nextDay.title.toLowerCase()} · llevas ${summary.completedDays}/${BIOSTAT_WEEK_DAYS}.`
                : `Llevas ${summary.completedDays}/${BIOSTAT_WEEK_DAYS}. Mañana se abre el siguiente día.`}
        </p>
      </div>
      <ChevronRight className="h-5 w-5 shrink-0 text-mq-premium-gold transition group-hover:translate-x-0.5" />
    </Link>
  );
}
