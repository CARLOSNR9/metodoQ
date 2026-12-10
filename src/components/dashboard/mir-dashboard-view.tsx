"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookMarked,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Dumbbell,
  GalleryHorizontalEnd,
  Globe2,
  Layers,
  ListChecks,
  Map as MapIcon,
  MapPin,
  Plane,
  Sparkles,
  Stethoscope,
  Timer,
  TrendingUp,
  Trophy,
} from "lucide-react";
import {
  MIR_EXAM_EDITIONS,
  buildMirSimulacroHref,
  getMirAttempt,
  getMirSimulacroProgressMap,
  type MirExamAttempt,
  type MirExamEdition,
  type MirSimulacroProgress,
} from "@/lib/training/mir-convocatoria";
import { getMirDailyPlan, type MirDailyPlan } from "@/lib/training/mir-daily-plan";
import { getDueMirReviewIds, getMirReviewDeck } from "@/lib/training/mir-review";
import { formatMirNet, getMirNet } from "@/lib/training/mir-scoring";
import { getMirStreakInfo, type MirStreakInfo } from "@/lib/training/mir-streak";
import type { MirWeekSummary } from "@/lib/training/mir-weekly";
import { getDaysUntilMirExam } from "@/lib/mir/config";
import { MirStreakStrip } from "./mir-streak-strip";
import { MirAchievementsCard } from "./mir-achievements";
import { MirDailyPlanCard } from "./mir-daily-plan-card";
import { MirDoctorMascot } from "./mir-doctor-mascot";
import { MirMasteryCard } from "./mir-mastery-map";
import { MirNetCurveCard } from "./mir-net-curve";
import { MirProgressChart } from "./mir-progress-chart";
import { MirPearlOfTheDayCard } from "./mir-pearls";
import { MirSpainRoadmap } from "./mir-spain-roadmap";
import { MirWeeklyCard } from "./mir-weekly-card";
import { MirBiostatWeekCard } from "./mir-biostat-week-view";
import { MirWeeklyRankingCard } from "./mir-weekly-ranking";

type MirDashboardViewProps = {
  userId: string;
  greetingName: string;
};

const CURIOSITIES = [
  {
    icon: ClipboardList,
    title: "9.676 plazas",
    detail: "de Medicina en la convocatoria MIR 2027 (12.850 en total, todas las áreas sanitarias).",
  },
  {
    icon: Timer,
    title: "4h 30 min",
    detail: "de examen: 200 preguntas tipo test + 10 de reserva, un único acierto por pregunta.",
  },
  {
    icon: MapPin,
    title: "+1.800 km",
    detail: "es la distancia máxima que puede separar tu plaza de Madrid: hospitales en Canarias también ofertan formación MIR.",
  },
  {
    icon: Building2,
    title: "1 examen, 1 día",
    detail: "se aplica el mismo sábado, a la misma hora, en todas las sedes de España.",
  },
];

const isOfficialEdition = (edition: MirExamEdition) => /^MIR-\d{4}-OFICIAL/.test(edition.code);

/**
 * Tarjeta de un simulacro. Cambia de color según el estado: verde si ya se
 * entregó alguna vez, ámbar con barra de avance si hay uno a medias (se
 * retoma donde se dejó) y neutra si aún no se ha empezado.
 */
function EditionLink({
  edition,
  lastAttempt,
  progress,
  compact = false,
}: {
  edition: MirExamEdition;
  lastAttempt: MirExamAttempt | null | undefined;
  progress: MirSimulacroProgress | undefined;
  /** Tarjeta pequeña para la cuadrícula de exámenes oficiales: título corto y datos debajo. */
  compact?: boolean;
}) {
  const answered = progress ? Object.keys(progress.answersByQuestionId ?? {}).length : 0;
  const progressTotal = progress?.questionIds.length || edition.questionCount;
  const isDone = Boolean(lastAttempt);
  const action = progress
    ? "Continuar"
    : lastAttempt
      ? `${formatMirNet(getMirNet(lastAttempt.correctAnswers, lastAttempt.wrongAnswers))} netas`
      : "Hacer";
  const meta = progress
    ? `${answered}/${progressTotal} respondidas`
    : `${edition.questionCount} preg. · ${edition.minutes} min`;
  const tone = progress
    ? "border-amber-300/40 bg-amber-300/[0.07] hover:border-amber-300/70"
    : isDone
      ? "border-emerald-400/40 bg-emerald-400/[0.08] hover:border-emerald-400/70"
      : "border-white/10 bg-white/[0.03] hover:border-mq-premium-gold/40";
  const label = compact ? edition.label.replace(/ oficial$/i, "") : edition.label;
  return (
    <Link
      href={buildMirSimulacroHref(edition.code)}
      aria-label={`${label}${progress ? `, a medias: ${answered} de ${progressTotal} respondidas` : isDone ? ", completado" : ""}`}
      className={`block h-full rounded-xl border px-3 py-2 transition ${tone}`}
    >
      <span className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1.5">
          {isDone && !progress ? <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" /> : null}
          <span className="truncate text-sm font-bold text-white">{label}</span>
        </span>
        <span
          className={`shrink-0 text-xs font-black ${
            progress ? "text-amber-200" : isDone ? "text-emerald-300" : "text-mq-premium-gold"
          }`}
        >
          {action}
        </span>
      </span>
      <span className="block truncate text-[11px] text-slate-400">{meta}</span>
      {progress ? (
        <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-white/[0.08]">
          <span
            className="block h-full rounded-full bg-amber-300"
            style={{ width: `${progressTotal > 0 ? (answered / progressTotal) * 100 : 0}%` }}
          />
        </span>
      ) : null}
    </Link>
  );
}

/**
 * Dashboard del módulo MIR: bienvenida, cuenta regresiva al examen, racha,
 * plan de hoy, preguntas, ranking y curva de aciertos de la semana, accesos libres a práctica, repaso de
 * errores, tarjetas de repaso y simulacro, curva de netas por simulacro, mapa de dominio por especialidad,
 * camino a España con la perla del día Colombia vs España, logros y datos curiosos. Tema oscuro/dorado, deliberadamente distinto del resto
 * de Método Q (enfocado en exámenes colombianos).
 */
export function MirDashboardView({ userId, greetingName }: MirDashboardViewProps) {
  const hasContent = MIR_EXAM_EDITIONS.some((edition) => edition.questions.length > 0);
  const officialEditions = MIR_EXAM_EDITIONS.filter((edition) => isOfficialEdition(edition));
  const ownEditions = MIR_EXAM_EDITIONS.filter((edition) => !isOfficialEdition(edition));
  const daysUntilExam = getDaysUntilMirExam();

  const [streak, setStreak] = useState<MirStreakInfo>({ count: 0, lastActiveDate: null, activeDates: [] });
  const [attemptsByEdition, setAttemptsByEdition] = useState<Record<string, MirExamAttempt | null>>({});
  const [dueReviewCount, setDueReviewCount] = useState(0);
  const [progressByEdition, setProgressByEdition] = useState<Record<string, MirSimulacroProgress>>({});
  const [today, setToday] = useState<{ plan: MirDailyPlan; week: MirWeekSummary } | null>(null);

  useEffect(() => {
    let cancelled = false;

    getMirStreakInfo(userId).then((info) => {
      if (!cancelled) setStreak(info);
    });

    getMirSimulacroProgressMap(userId).then((progress) => {
      if (!cancelled) setProgressByEdition(progress);
    });

    getMirReviewDeck(userId).then((deck) => {
      if (!cancelled) setDueReviewCount(getDueMirReviewIds(deck).length);
    });

    getMirDailyPlan(userId).then((result) => {
      if (!cancelled) setToday(result);
    });

    Promise.all(
      MIR_EXAM_EDITIONS.map((edition) =>
        getMirAttempt(userId, edition.code).then((attempt) => [edition.code, attempt] as const),
      ),
    ).then((entries) => {
      if (!cancelled) setAttemptsByEdition(Object.fromEntries(entries));
    });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  return (
    <div className="space-y-6">
      <header className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-6 sm:p-8">
        <p className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-mq-premium-gold">
          <Globe2 className="h-3.5 w-3.5" />
          Módulo internacional
          <span aria-hidden className="ml-1">🇪🇸</span>
          <span aria-hidden>🇨🇴</span>
        </p>
        <h1 className="mt-2 text-2xl font-black text-white sm:text-3xl">
          Bienvenido, {greetingName}
        </h1>
        <p className="mt-1 text-sm text-slate-300">
          De Colombia a España: este es tu centro de mando para el examen MIR.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-mq-premium-gold/25 bg-mq-premium-gold/[0.06] p-5">
            <p className="text-[11px] font-bold uppercase tracking-wide text-slate-300">
              Examen MIR 2027
            </p>
            <p className="mt-1 text-4xl font-black text-mq-premium-gold">
              {daysUntilExam}
              <span className="text-base font-bold text-slate-300"> días</span>
            </p>
            <p className="mt-1 text-xs text-slate-400">Sábado 23 de enero de 2027</p>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <div className="min-w-0">
              <MirStreakStrip streakCount={streak.count} activeDates={new Set(streak.activeDates)} />
              <p className="mt-3 text-xs font-semibold text-slate-400">
                {streak.count === 0 ? "¡Empieza hoy tu primera sesión!" : "No rompas la racha hoy."}
              </p>
            </div>
            <MirDoctorMascot className="hidden h-24 w-[4.5rem] shrink-0 sm:block" />
          </div>
        </div>
      </header>

      {hasContent ? (
        <section>
          <div className="mb-3 flex items-center gap-2">
            <ListChecks className="h-4 w-4 text-mq-premium-gold" />
            <h2 className="text-sm font-black uppercase tracking-wide text-white">Tu plan de hoy</h2>
          </div>
          <div className="space-y-4">
            <MirDailyPlanCard plan={today?.plan ?? null} />
            <MirBiostatWeekCard userId={userId} />
          </div>
        </section>
      ) : null}

      {hasContent ? (
        <section>
          <div className="mb-3 flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-mq-premium-gold" />
            <h2 className="text-sm font-black uppercase tracking-wide text-white">Tu semana</h2>
          </div>
          <div className="space-y-4">
            <MirWeeklyCard week={today?.week ?? null} dailyTarget={today?.plan.pace.dailyTarget} />
            <MirWeeklyRankingCard userId={userId} />
            <MirProgressChart userId={userId} />
          </div>
        </section>
      ) : null}

      <section>
        <div className="mb-3 flex items-center gap-2">
          <Dumbbell className="h-4 w-4 text-mq-premium-gold" />
          <h2 className="text-sm font-black uppercase tracking-wide text-white">Entrena</h2>
        </div>
        {hasContent ? (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <Stethoscope className="h-5 w-5 text-mq-premium-gold" />
                <h3 className="mt-3 text-lg font-bold text-white">Práctica</h3>
                <p className="mt-1 text-sm text-slate-300">Bloques de 10 preguntas · corrección al instante</p>
                <Link
                  href="/dashboard/mir/practica"
                  className="mt-4 inline-flex min-h-10 items-center justify-center rounded-xl bg-mq-premium-gold px-5 text-sm font-black text-[#0A1F44] transition hover:brightness-110"
                >
                  Practicar ahora
                </Link>
                <p className="mt-2 text-[11px] text-slate-500">
                  Elige Cardiología, Neumología, Pediatría… o un bloque mixto.
                </p>
              </article>
              <article
                className={`rounded-2xl border p-6 ${
                  dueReviewCount > 0
                    ? "border-mq-premium-gold/40 bg-mq-premium-gold/[0.06]"
                    : "border-white/10 bg-white/[0.04]"
                }`}
              >
                <Layers className="h-5 w-5 text-mq-premium-gold" />
                <h3 className="mt-3 text-lg font-bold text-white">Repaso de errores</h3>
                <p className="mt-1 text-sm text-slate-300">
                  {dueReviewCount > 0
                    ? `${dueReviewCount} ${dueReviewCount === 1 ? "pregunta pendiente" : "preguntas pendientes"} hoy`
                    : "Nada pendiente hoy"}
                </p>
                <Link
                  href="/dashboard/mir/repaso"
                  className={`mt-4 inline-flex min-h-10 items-center justify-center rounded-xl px-5 text-sm font-black transition ${
                    dueReviewCount > 0
                      ? "bg-mq-premium-gold text-[#0A1F44] hover:brightness-110"
                      : "border border-white/20 text-white hover:border-white/40"
                  }`}
                >
                  {dueReviewCount > 0 ? "Repasar ahora" : "Ver mi repaso"}
                </Link>
                <p className="mt-2 text-[11px] text-slate-500">
                  Tus fallos vuelven a los 1, 3 y 7 días hasta que los domines.
                </p>
              </article>
              <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <GalleryHorizontalEnd className="h-5 w-5 text-mq-premium-gold" />
                <h3 className="mt-3 text-lg font-bold text-white">Tarjetas de repaso</h3>
                <p className="mt-1 text-sm text-slate-300">Puntos clave en rondas de 10 tarjetas</p>
                <Link
                  href="/dashboard/mir/tarjetas"
                  className="mt-4 inline-flex min-h-10 items-center justify-center rounded-xl border border-white/20 px-5 text-sm font-black text-white transition hover:border-white/40"
                >
                  Repasar tarjetas
                </Link>
                <p className="mt-2 text-[11px] text-slate-500">
                  Ideal para el móvil: recuerda, gira y autoevalúate.
                </p>
              </article>
              <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <BookMarked className="h-5 w-5 text-mq-premium-gold" />
                <h3 className="mt-3 text-lg font-bold text-white">Mi estudio</h3>
                <p className="mt-1 text-sm text-slate-300">Repasa leyendo las preguntas que ya contestaste</p>
                <Link
                  href="/dashboard/mir/estudio"
                  className="mt-4 inline-flex min-h-10 items-center justify-center rounded-xl border border-white/20 px-5 text-sm font-black text-white transition hover:border-white/40"
                >
                  Ver mi estudio
                </Link>
                <p className="mt-2 text-[11px] text-slate-500">
                  Tu respuesta, la correcta y la explicación de cada una.
                </p>
              </article>
            </div>
            <Link
              href="/dashboard/mir/ultra-resumenes"
              className="flex flex-col gap-3 rounded-2xl border border-mq-premium-gold/30 bg-gradient-to-r from-[#1d4ed8]/60 to-white/[0.04] p-6 transition hover:border-mq-premium-gold/60 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-mq-premium-gold" />
                <div>
                  <h3 className="text-lg font-bold text-white">Ultra resúmenes MIR</h3>
                  <p className="text-sm text-slate-300">
                    Lo que más cae en el MIR, por especialidad y nivel de rentabilidad
                  </p>
                </div>
              </div>
              <span className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-xl bg-mq-premium-gold px-5 text-sm font-black text-[#0A1F44]">
                Ver resúmenes
              </span>
            </Link>
            <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex items-center gap-3">
                <Timer className="h-5 w-5 text-mq-premium-gold" />
                <div>
                  <h3 className="text-lg font-bold text-white">Simulacros</h3>
                  <p className="text-sm text-slate-300">Cronometrados al ritmo real del MIR</p>
                </div>
              </div>
              <p className="mt-5 text-[11px] font-black uppercase tracking-wide text-slate-400">
                Simulacros Método Q
              </p>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {ownEditions.map((edition) => (
                  <li key={edition.code}>
                    <EditionLink
                      edition={edition}
                      lastAttempt={attemptsByEdition[edition.code]}
                      progress={progressByEdition[edition.code]}
                    />
                  </li>
                ))}
              </ul>
              {officialEditions.length > 0 ? (
                <>
                  <p className="mt-5 text-[11px] font-black uppercase tracking-wide text-slate-400">
                    Exámenes MIR oficiales
                  </p>
                  <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                    {officialEditions.map((edition) => (
                      <li key={edition.code}>
                        <EditionLink
                          edition={edition}
                          lastAttempt={attemptsByEdition[edition.code]}
                          progress={progressByEdition[edition.code]}
                          compact
                        />
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <span aria-hidden className="h-2 w-2 rounded-full bg-emerald-400" />
                      Completado
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span aria-hidden className="h-2 w-2 rounded-full bg-amber-300" />
                      A medias: sigue donde lo dejaste
                    </span>
                  </p>
                </>
              ) : null}
            </article>
          </div>
        ) : (
          <div className="rounded-[2rem] border border-dashed border-white/20 bg-white/[0.02] p-10 text-center">
            <p className="text-sm font-semibold text-slate-300">
              Tu acceso al módulo MIR está activo. El banco de preguntas se está cargando y estará
              disponible aquí en los próximos días.
            </p>
          </div>
        )}
      </section>

      {hasContent ? (
        <section>
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-mq-premium-gold" />
            <h2 className="text-sm font-black uppercase tracking-wide text-white">Tu evolución en simulacros</h2>
          </div>
          <MirNetCurveCard userId={userId} />
        </section>
      ) : null}

      {hasContent ? (
        <section>
          <div className="mb-3 flex items-center gap-2">
            <MapIcon className="h-4 w-4 text-mq-premium-gold" />
            <h2 className="text-sm font-black uppercase tracking-wide text-white">Tu dominio por especialidad</h2>
          </div>
          <MirMasteryCard userId={userId} />
        </section>
      ) : null}

      <section>
        <div className="mb-3 flex items-center gap-2">
          <Plane className="h-4 w-4 text-mq-premium-gold" />
          <h2 className="text-sm font-black uppercase tracking-wide text-white">Tu camino a España</h2>
        </div>
        <div className="space-y-4">
          <MirPearlOfTheDayCard />
          <MirSpainRoadmap userId={userId} />
        </div>
      </section>

      {hasContent ? (
        <section>
          <div className="mb-3 flex items-center gap-2">
            <Trophy className="h-4 w-4 text-mq-premium-gold" />
            <h2 className="text-sm font-black uppercase tracking-wide text-white">Logros de la doctora</h2>
          </div>
          <MirAchievementsCard userId={userId} />
        </section>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CURIOSITIES.map((fact) => (
          <div key={fact.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <fact.icon className="h-5 w-5 text-mq-premium-gold" />
            <p className="mt-3 text-lg font-black text-white">{fact.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{fact.detail}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
