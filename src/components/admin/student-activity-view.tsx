import Link from "next/link";
import { Check, CheckCircle2, ClipboardCheck, Clock, Flame, Minus, X } from "lucide-react";
import {
  formatRelativeLastActive,
  getActivityStatusLabel,
  type ActivityStatus,
} from "@/lib/activity-status";
import { getPlanDisplayName } from "@/lib/plans/config";
import { getRoleLabel, normalizeUserRole } from "@/lib/roles";
import type { AdminStudentActivity } from "@/lib/server/student-activity";
import type { DailyHabitDay } from "@/lib/training/daily-activity";
import { ReportExportButton } from "@/components/admin/report-export-button";

const STATUS_STYLES: Record<ActivityStatus, string> = {
  activo: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  riesgo: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  inactivo: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  sin_datos: "bg-slate-100 text-slate-500 border-slate-200",
};

function ActivityBadge({ status }: { status: ActivityStatus }) {
  return (
    <span
      className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-semibold ${STATUS_STYLES[status]}`}
    >
      {getActivityStatusLabel(status)}
    </span>
  );
}

function HabitDayPill({ day }: { day: DailyHabitDay }) {
  const studied = day.status === "studied";
  const missed = day.status === "missed";
  const partial = day.status === "partial";
  const pending = day.status === "today_pending";

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-all ${
          studied
            ? "border-emerald-500/40 bg-emerald-500/20 text-emerald-300"
            : missed
              ? "border-rose-500/30 bg-rose-500/10 text-rose-400"
              : partial || pending
                ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                : "border-slate-200 bg-white/[0.03] text-slate-500"
        }`}
        title={
          studied
            ? `${day.questionsCount}/${day.minQuestions} preguntas — meta cumplida`
            : partial
              ? `${day.questionsCount}/${day.minQuestions} — meta no cumplida`
              : missed
                ? "Sin actividad"
                : pending
                  ? day.questionsCount > 0
                    ? `${day.questionsCount}/${day.minQuestions} hoy`
                    : `Meta: ${day.minQuestions} preguntas`
                  : "Antes del plan"
        }
      >
        {studied ? (
          <Check size={20} strokeWidth={3} />
        ) : missed ? (
          <X size={20} strokeWidth={3} />
        ) : partial ? (
          <Minus size={20} strokeWidth={3} />
        ) : pending && day.questionsCount > 0 ? (
          <span className="text-[10px] font-black leading-none">
            {day.questionsCount}/{day.minQuestions}
          </span>
        ) : (
          <span className="text-xs font-bold">{day.dayNumber}</span>
        )}
      </div>
      <span
        className={`text-[10px] font-bold uppercase tracking-wider ${
          day.isToday ? "text-mq-accent" : "text-slate-500"
        }`}
      >
        {day.isToday ? "Hoy" : day.weekdayShort}
      </span>
    </div>
  );
}

function MetricCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string | number;
  hint?: string;
}) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white-raised p-5 shadow-lg">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-slate-900">{value}</p>
      {hint ? <p className="mt-1 text-xs text-slate-500">{hint}</p> : null}
    </article>
  );
}

function formatConvocatoriaDate(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("es-CO", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ConvocatoriaStatusSection({
  convocatoria,
}: {
  convocatoria: NonNullable<AdminStudentActivity["convocatoria"]>;
}) {
  const completed = convocatoria.status === "completed";

  return (
    <section
      className={`mt-8 rounded-xl border p-6 shadow-xl ${
        completed
          ? "border-emerald-500/25 bg-emerald-500/[0.06]"
          : "border-amber-500/25 bg-amber-500/[0.06]"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
              completed
                ? "bg-emerald-500/15 text-emerald-300"
                : "bg-amber-500/15 text-amber-300"
            }`}
          >
            <ClipboardCheck size={22} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mq-accent">
              Convocatoria UCC
            </p>
            <h2 className="mt-1 text-lg font-semibold text-slate-900">
              {convocatoria.editionLabel} · {convocatoria.editionCode}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Simulacro oficial de {convocatoria.questionCount} preguntas · 1 intento
            </p>
          </div>
        </div>

        {completed ? (
          <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
            <CheckCircle2 size={14} />
            Completó
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-300">
            <Clock size={14} />
            Pendiente
          </span>
        )}
      </div>

      {completed ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
              Puntaje
            </p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">
              {convocatoria.scorePercentage}%
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
              Respuestas
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-900">
              {convocatoria.correctAnswers}✓ / {convocatoria.wrongAnswers}✗
            </p>
            <p className="mt-1 text-xs text-slate-500">
              de {convocatoria.questionCount} preguntas
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
              Fecha
            </p>
            <p className="mt-2 text-sm font-medium text-slate-900">
              {formatConvocatoriaDate(convocatoria.completedAt)}
            </p>
          </div>
        </div>
      ) : (
        <p className="mt-6 text-sm text-slate-500">
          Este usuario aún no ha completado el simulacro de la convocatoria activa.
        </p>
      )}

      <Link
        href="/admin/convocatorias"
        className="mt-5 inline-block text-xs font-semibold text-mq-accent hover:underline"
      >
        Ver seguimiento general →
      </Link>
    </section>
  );
}

type StudentActivityViewProps = {
  student: AdminStudentActivity;
};

export function StudentActivityView({ student }: StudentActivityViewProps) {
  const displayName =
    student.displayName !== "—" ? student.displayName : student.email.split("@")[0];

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <header>
          <Link
            href="/admin/usuarios"
            className="text-xs font-medium text-mq-accent hover:underline"
          >
            ← Volver al directorio
          </Link>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-mq-accent">
            Actividad del estudiante
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {displayName}
          </h1>
          <p className="mt-2 text-sm text-slate-500">{student.email}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span>{getPlanDisplayName(student.plan)}</span>
            <span className="text-slate-900/30">·</span>
            <span>{getRoleLabel(normalizeUserRole(student.role))}</span>
            {student.goalUniversity ? (
              <>
                <span className="text-slate-900/30">·</span>
                <span>{student.goalUniversity}</span>
              </>
            ) : null}
            {student.goalSpecialty ? (
              <>
                <span className="text-slate-900/30">·</span>
                <span>{student.goalSpecialty}</span>
              </>
            ) : null}
          </div>
        </header>
        <div className="flex flex-col items-end gap-3">
          <ActivityBadge status={student.activityStatus} />
          <ReportExportButton
            target={{ kind: "student", userId: student.uid, name: displayName }}
            label="Copiar / descargar informe para IA"
          />
        </div>
      </div>

      {student.convocatoria ? (
        <ConvocatoriaStatusSection convocatoria={student.convocatoria} />
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Última actividad"
          value={formatRelativeLastActive(student.lastActiveAt)}
        />
        <MetricCard
          label="Racha actual"
          value={student.streakCount}
          hint={
            student.streakLastTrainingDate
              ? `Último día: ${student.streakLastTrainingDate}`
              : undefined
          }
        />
        <MetricCard
          label="Preguntas totales"
          value={student.totalQuestionsAnswered}
          hint={`${student.questionsLast7Days} en los últimos 7 días`}
        />
        <MetricCard
          label="% acumulado"
          value={student.cumulativeScore != null ? `${student.cumulativeScore}%` : "—"}
          hint={`${student.attemptsCount} sesiones`}
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Días con meta cumplida (30d)"
          value={student.studiedDaysLast30}
        />
        <MetricCard
          label="Tiempo respuesta prom."
          value={student.avgResponseTime > 0 ? `${student.avgResponseTime}s` : "—"}
        />
      </div>

      <section className="mt-10 rounded-xl border border-slate-200 bg-white-raised p-6 shadow-xl">
        <div className="flex items-center gap-2">
          <Flame size={18} className="text-mq-accent" />
          <h2 className="text-lg font-semibold text-slate-900">Hábito de estudio — últimos 14 días</h2>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          Verde = meta diaria cumplida · Ámbar = actividad parcial o pendiente hoy · Rojo = sin
          actividad
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
          {student.habitDays.map((day) => (
            <HabitDayPill key={day.dateKey} day={day} />
          ))}
        </div>
      </section>

      {(student.strengths.length > 0 || student.weaknesses.length > 0) && (
        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          {student.strengths.length > 0 ? (
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5">
              <h3 className="text-sm font-semibold text-emerald-300">Fortalezas</h3>
              <ul className="mt-3 space-y-1 text-sm text-slate-500">
                {student.strengths.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {student.weaknesses.length > 0 ? (
            <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-5">
              <h3 className="text-sm font-semibold text-rose-300">Debilidades</h3>
              <ul className="mt-3 space-y-1 text-sm text-slate-500">
                {student.weaknesses.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      )}

      <section className="mt-10 rounded-xl border border-slate-200 bg-white-raised p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-slate-900">Sesiones recientes</h2>
        <p className="mt-1 text-sm text-slate-500">Últimas 20 sesiones registradas en Firestore.</p>

        {student.recentSessions.length === 0 ? (
          <p className="mt-6 text-sm text-slate-500">Este usuario aún no tiene sesiones guardadas.</p>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="pb-3 pr-3">Fecha</th>
                  <th className="pb-3 pr-3">Tipo</th>
                  <th className="pb-3 pr-3">Preguntas</th>
                  <th className="pb-3">Rendimiento</th>
                </tr>
              </thead>
              <tbody>
                {student.recentSessions.map((session) => (
                  <tr key={session.id} className="border-b border-white/5">
                    <td className="py-3 pr-3 text-slate-500 whitespace-nowrap">
                      {session.fechaLabel}
                    </td>
                    <td className="py-3 pr-3 text-slate-900">{session.sessionLabel}</td>
                    <td className="py-3 pr-3 text-slate-500">
                      {session.correctAnswers + session.wrongAnswers} (
                      {session.correctAnswers}✓ / {session.wrongAnswers}✗)
                    </td>
                    <td className="py-3 font-medium text-slate-900">{session.scorePercentage}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

export { ActivityBadge, STATUS_STYLES };
