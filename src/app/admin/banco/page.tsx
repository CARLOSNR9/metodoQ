import Link from "next/link";
import { Activity } from "lucide-react";
import { PanelSection } from "@/components/admin/panel-section";
import { StaffDataPending } from "@/components/admin/staff-data-pending";
import { ActivityBadge } from "@/components/admin/student-activity-view";
import { BankCoverageBar } from "@/components/admin/bank-coverage-bar";
import { ReportExportButton } from "@/components/admin/report-export-button";
import { requireStaffArea } from "@/lib/server/staff-session";
import {
  getBankCoverageReport,
  type BankCoverageReport,
  type CoverageStudentRow,
  type UniversityCoverageRow,
} from "@/lib/server/bank-coverage-admin";
import {
  COVERAGE_WARNING_PERCENT,
  MIN_SUBJECT_QUESTIONS,
  formatDaysLeft,
  type SubjectCoverageRow,
} from "@/lib/training/bank-coverage";
import { getPlanDisplayName } from "@/lib/plans/config";

export const dynamic = "force-dynamic";

/** Filas de materias visibles antes de «Ver todas». */
const SUBJECTS_PREVIEW = 15;
const STUDENTS_PREVIEW = 15;

export default async function AdminBankCoveragePage() {
  if (!(await requireStaffArea("admin"))) return <StaffDataPending />;

  let report: BankCoverageReport | null = null;
  let loadError: string | null = null;
  try {
    report = await getBankCoverageReport();
  } catch (error) {
    console.error("[admin] bank coverage report", error);
    loadError = "No se pudo calcular la cobertura del banco. Revisa la conexión con Firestore.";
  }

  return (
    <>
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mq-accent">
          Contenido
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Banco y necesidades de contenido
        </h1>
        <p className="mt-3 max-w-3xl text-sm text-slate-500 sm:text-base">
          Cuánto del banco ha visto cada alumno, cuándo se quedará sin preguntas nuevas y qué
          materias y simulacros conviene crear primero. El entrenamiento no repite preguntas hasta
          que el alumno termina el banco; a partir de ahí empieza a verlas de nuevo.
        </p>
        <div className="mt-4">
          <ReportExportButton target={{ kind: "group" }} label="Copiar / descargar informe general para IA" />
        </div>
      </header>

      {loadError || !report ? (
        <p className="mt-6 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-700">
          {loadError ?? "Sin datos."}
        </p>
      ) : (
        <ReportBody report={report} />
      )}
    </>
  );
}

function ReportBody({ report }: { report: BankCoverageReport }) {
  const urgentStudents = report.students.filter(
    (student) => student.coverage.level === "repitiendo" || student.coverage.level === "critico",
  );
  const watchStudents = report.students.filter(
    (student) => student.coverage.level !== "sin_datos",
  );
  const exhaustedSubjects = report.subjects.filter(
    (subject) => subject.exhaustedCount > 0 && subject.questionCount >= MIN_SUBJECT_QUESTIONS,
  );
  const studentsWithoutSimulacros = report.students.filter(
    (student) =>
      student.simulacros !== null &&
      student.simulacros.published > 0 &&
      student.simulacros.completed >= student.simulacros.published,
  );

  return (
    <>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard
          label="Banco de entrenamiento"
          value={report.trainingBankSize}
          hint="preguntas (código + creadas en el panel)"
        />
        <SummaryCard
          label="Banco agotado o casi"
          value={urgentStudents.length}
          hint={`alumnos (≥ 90 % visto o < 1 semana)`}
          tone={urgentStudents.length > 0 ? "danger" : "neutral"}
        />
        <SummaryCard
          label="Materias agotadas"
          value={exhaustedSubjects.length}
          hint={`materias (≥ ${MIN_SUBJECT_QUESTIONS} preguntas) que algún alumno ya terminó`}
          tone={exhaustedSubjects.length > 0 ? "warning" : "neutral"}
        />
        <SummaryCard
          label="Sin simulacros pendientes"
          value={studentsWithoutSimulacros.length}
          hint="alumnos de pago que ya hicieron todos"
          tone={studentsWithoutSimulacros.length > 0 ? "warning" : "neutral"}
        />
      </div>

      <PanelSection
        title="Alumnos que se quedan sin preguntas primero"
        description={`Ordenados por urgencia. El ritmo es la media de preguntas de entrenamiento al día en los últimos ${report.paceWindowDays} días.`}
        className="mt-12"
      >
        <StudentsTable students={watchStudents} showSimulacros />
      </PanelSection>

      <PanelSection
        title="Por universidad"
        description="Cómo va cada grupo en el banco de entrenamiento compartido."
        className="mt-12"
      >
        <UniversitiesTable rows={report.universities} />
      </PanelSection>

      <PanelSection
        title="Materias: qué contenido crear"
        description={`Primero las materias que algún alumno ya terminó o lleva por encima del ${COVERAGE_WARNING_PERCENT} %. Pocas preguntas y mucho avance = crear un lote nuevo de esa materia. Los temas sueltos (menos de ${MIN_SUBJECT_QUESTIONS} preguntas) van al final.`}
        className="mt-12"
      >
        <SubjectsTable rows={report.subjects} />
      </PanelSection>

      <PanelSection
        title="Simulacros"
        description="Simulacros (convocatorias) publicados por universidad y cuántos alumnos de pago ya los hicieron todos."
        className="mt-12"
      >
        <SimulacrosTable report={report} />
      </PanelSection>

      <PanelSection
        title={`MIR (${report.mir.bankSize} preguntas)`}
        description="Banco MIR aparte: preguntas contestadas en práctica, repaso o simulacro."
        className="mt-12"
      >
        {report.mir.students.length === 0 ? (
          <EmptyState text="Nadie usa todavía el módulo MIR." />
        ) : (
          <>
            <StudentsTable students={report.mir.students} />
            <SubjectsTable rows={report.mir.subjects} subjectLabel="Especialidad" />
          </>
        )}
      </PanelSection>
    </>
  );
}

function SummaryCard({
  label,
  value,
  hint,
  tone = "neutral",
}: {
  label: string;
  value: number;
  hint: string;
  tone?: "neutral" | "warning" | "danger";
}) {
  const valueColor =
    tone === "danger" ? "text-rose-600" : tone === "warning" ? "text-amber-600" : "text-slate-900";
  return (
    <article className="rounded-xl border border-slate-200 bg-white-raised p-5 shadow-lg">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{label}</p>
      <p className={`mt-3 text-3xl font-semibold sm:text-4xl ${valueColor}`}>{value}</p>
      <p className="mt-1 text-xs text-slate-500">{hint}</p>
    </article>
  );
}

function EmptyState({ text }: { text: string }) {
  return <p className="text-sm text-slate-500">{text}</p>;
}

const TABLE_CLASS = "w-full text-left text-[13px]";
const HEAD_ROW_CLASS = "border-b border-slate-200 text-[11px] uppercase tracking-wide text-slate-500";
const ROW_CLASS = "border-b border-slate-100 align-middle hover:bg-slate-50/60";

function StudentsTable({
  students,
  showSimulacros = false,
}: {
  students: Omit<CoverageStudentRow, "simulacros">[] | CoverageStudentRow[];
  showSimulacros?: boolean;
}) {
  if (students.length === 0) {
    return <EmptyState text="Ningún alumno ha empezado el banco todavía." />;
  }

  const preview = students.slice(0, STUDENTS_PREVIEW);
  const rest = students.slice(STUDENTS_PREVIEW);

  const renderRows = (rows: typeof students) =>
    rows.map((student) => (
      <tr key={student.uid} className={ROW_CLASS}>
        <td className="max-w-[220px] py-2.5 pr-3">
          <p className="truncate font-medium text-slate-900">{student.name}</p>
          <p className="truncate text-xs text-slate-500">{student.email}</p>
        </td>
        <td className="max-w-[160px] py-2.5 pr-3 text-xs text-slate-500">
          <span className="line-clamp-2">{student.university ?? "—"}</span>
        </td>
        <td className="py-2.5 pr-3 text-xs text-slate-500 whitespace-nowrap">
          {getPlanDisplayName(student.plan)}
        </td>
        <td className="py-2.5 pr-3 whitespace-nowrap">
          <ActivityBadge status={student.activityStatus} />
        </td>
        <td className="py-2.5 pr-3">
          <BankCoverageBar coverage={student.coverage} />
        </td>
        <td className="py-2.5 pr-3 text-xs text-slate-500 whitespace-nowrap">
          {student.coverage.dailyPace > 0 ? `${student.coverage.dailyPace}/día` : "—"}
        </td>
        {showSimulacros ? (
          <td className="py-2.5 pr-3 text-xs whitespace-nowrap">
            <SimulacroProgress simulacros={(student as CoverageStudentRow).simulacros} />
          </td>
        ) : null}
        <td className="py-2.5 text-right">
          <Link
            href={`/admin/usuarios/${student.uid}`}
            title="Ver actividad de estudio"
            aria-label="Actividad"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-mq-accent/40 text-mq-accent transition hover:bg-mq-accent/10"
          >
            <Activity size={14} />
          </Link>
        </td>
      </tr>
    ));

  const header = (
    <thead>
      <tr className={HEAD_ROW_CLASS}>
        <th className="pb-3 pr-3 font-semibold">Alumno</th>
        <th className="pb-3 pr-3 font-semibold">Universidad</th>
        <th className="pb-3 pr-3 font-semibold">Plan</th>
        <th className="pb-3 pr-3 font-semibold">Estado</th>
        <th className="pb-3 pr-3 font-semibold">Banco</th>
        <th className="pb-3 pr-3 font-semibold">Ritmo</th>
        {showSimulacros ? <th className="pb-3 pr-3 font-semibold">Simulacros</th> : null}
        <th className="pb-3 font-semibold" />
      </tr>
    </thead>
  );

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white-raised p-4 shadow-sm">
      <table className={TABLE_CLASS}>
        {header}
        <tbody>{renderRows(preview)}</tbody>
      </table>
      {rest.length > 0 ? (
        <details className="mt-3">
          <summary className="cursor-pointer text-xs font-medium text-mq-accent">
            Ver los otros {rest.length} alumnos
          </summary>
          <table className={`${TABLE_CLASS} mt-2`}>
            <tbody>{renderRows(rest)}</tbody>
          </table>
        </details>
      ) : null}
    </div>
  );
}

function SimulacroProgress({ simulacros }: { simulacros: CoverageStudentRow["simulacros"] }) {
  if (!simulacros) return <span className="text-slate-500">—</span>;
  if (simulacros.published === 0) {
    return <span className="text-slate-500">Ninguno publicado</span>;
  }
  const pending = simulacros.published - simulacros.completed;
  const color =
    pending <= 0 ? "text-rose-600" : pending === 1 ? "text-amber-600" : "text-slate-900";
  return (
    <span className={color} title={`Pista ${simulacros.track}`}>
      {simulacros.completed}/{simulacros.published}
      <span className="text-slate-500">
        {pending <= 0 ? " · sin pendientes" : ` · ${pending} pendiente${pending === 1 ? "" : "s"}`}
      </span>
    </span>
  );
}

function UniversitiesTable({ rows }: { rows: UniversityCoverageRow[] }) {
  if (rows.length === 0) return <EmptyState text="Sin alumnos con actividad o plan de pago." />;
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white-raised p-4 shadow-sm">
      <table className={TABLE_CLASS}>
        <thead>
          <tr className={HEAD_ROW_CLASS}>
            <th className="pb-3 pr-3 font-semibold">Universidad</th>
            <th className="pb-3 pr-3 font-semibold">Alumnos</th>
            <th className="pb-3 pr-3 font-semibold">Activos</th>
            <th className="pb-3 pr-3 font-semibold">Agotado o casi</th>
            <th className="pb-3 pr-3 font-semibold">Media vista</th>
            <th className="pb-3 pr-3 font-semibold">Más avanzado</th>
            <th className="pb-3 font-semibold">Se queda sin preguntas antes</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className={ROW_CLASS}>
              <td className="py-2.5 pr-3 font-medium text-slate-900">{row.label}</td>
              <td className="py-2.5 pr-3 text-slate-900">{row.studentCount}</td>
              <td className="py-2.5 pr-3 text-slate-500">{row.activeCount}</td>
              <td className={`py-2.5 pr-3 ${row.urgentCount > 0 ? "font-semibold text-rose-600" : "text-slate-500"}`}>
                {row.urgentCount}
              </td>
              <td className="py-2.5 pr-3 text-slate-900">{row.averagePercent} %</td>
              <td className="py-2.5 pr-3 text-xs">
                {row.leader ? (
                  <>
                    <p className="font-medium text-slate-900">{row.leader.name}</p>
                    <p className="text-slate-500">
                      {row.leader.coverage.cycle > 1
                        ? `Terminó el banco · ciclo ${row.leader.coverage.cycle}`
                        : `${row.leader.coverage.percent} % visto`}
                    </p>
                  </>
                ) : (
                  <span className="text-slate-500">—</span>
                )}
              </td>
              <td className="py-2.5 text-xs">
                {row.soonest ? (
                  <>
                    <p className="font-medium text-slate-900">{row.soonest.name}</p>
                    <p className="text-slate-500">
                      {formatDaysLeft(row.soonest.coverage.daysLeft)} · quedan {row.soonest.coverage.remaining}
                    </p>
                  </>
                ) : (
                  <span className="text-slate-500">Sin ritmo reciente</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SubjectsTable({
  rows,
  subjectLabel = "Materia",
}: {
  rows: SubjectCoverageRow[];
  subjectLabel?: string;
}) {
  if (rows.length === 0) return <EmptyState text="Sin materias en el banco." />;
  const preview = rows.slice(0, SUBJECTS_PREVIEW);
  const rest = rows.slice(SUBJECTS_PREVIEW);

  const renderRows = (list: SubjectCoverageRow[]) =>
    list.map((row) => {
      const level =
        row.exhaustedCount > 0 ? "critico" : row.nearlyExhaustedCount > 0 ? "atencion" : "ok";
      return (
        <tr key={row.key} className={ROW_CLASS}>
          <td className="py-2 pr-3 font-medium text-slate-900">{row.label}</td>
          <td className="py-2 pr-3 text-slate-900">{row.questionCount}</td>
          <td className={`py-2 pr-3 ${row.exhaustedCount > 0 ? "font-semibold text-rose-600" : "text-slate-500"}`}>
            {row.exhaustedCount}
          </td>
          <td className={`py-2 pr-3 ${row.nearlyExhaustedCount > 0 ? "text-amber-600" : "text-slate-500"}`}>
            {row.nearlyExhaustedCount}
          </td>
          <td className="py-2 pr-3 text-slate-500">{row.averagePercent} %</td>
          <td className="py-2 pr-3 text-xs">
            {row.leaderName ? (
              <span>
                <span className="text-slate-900">{row.leaderName}</span>
                <span className="text-slate-500"> · {row.maxPercent} %</span>
              </span>
            ) : (
              <span className="text-slate-500">—</span>
            )}
          </td>
          <td className="py-2 text-xs">
            {level === "ok" ? (
              <span className="text-slate-500">—</span>
            ) : level === "critico" ? (
              <span className="text-[11px] font-semibold text-rose-600">Agotada</span>
            ) : (
              <span className="text-[11px] font-semibold text-amber-600">Por agotarse</span>
            )}
          </td>
        </tr>
      );
    });

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white-raised p-4 shadow-sm">
      <table className={TABLE_CLASS}>
        <thead>
          <tr className={HEAD_ROW_CLASS}>
            <th className="pb-3 pr-3 font-semibold">{subjectLabel}</th>
            <th className="pb-3 pr-3 font-semibold">Preguntas</th>
            <th className="pb-3 pr-3 font-semibold" title="Alumnos que ya vieron todas las preguntas">
              La terminaron
            </th>
            <th className="pb-3 pr-3 font-semibold" title={`Alumnos con ≥ ${COVERAGE_WARNING_PERCENT} % visto`}>
              ≥ {COVERAGE_WARNING_PERCENT} %
            </th>
            <th className="pb-3 pr-3 font-semibold">Media vista</th>
            <th className="pb-3 pr-3 font-semibold">Más avanzado</th>
            <th className="pb-3 font-semibold">Aviso</th>
          </tr>
        </thead>
        <tbody>{renderRows(preview)}</tbody>
      </table>
      {rest.length > 0 ? (
        <details className="mt-3">
          <summary className="cursor-pointer text-xs font-medium text-mq-accent">
            Ver las otras {rest.length}
          </summary>
          <table className={`${TABLE_CLASS} mt-2`}>
            <tbody>{renderRows(rest)}</tbody>
          </table>
        </details>
      ) : null}
    </div>
  );
}

function SimulacrosTable({ report }: { report: BankCoverageReport }) {
  if (report.simulacroTracks.length === 0) {
    return <EmptyState text="No hay alumnos de pago con simulacros asignados." />;
  }
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white-raised p-4 shadow-sm">
      <table className={TABLE_CLASS}>
        <thead>
          <tr className={HEAD_ROW_CLASS}>
            <th className="pb-3 pr-3 font-semibold">Pista</th>
            <th className="pb-3 pr-3 font-semibold">Publicados</th>
            <th className="pb-3 pr-3 font-semibold">Alumnos de pago</th>
            <th className="pb-3 pr-3 font-semibold">Sin pendientes</th>
            <th className="pb-3 font-semibold">Con 1 o ninguno pendiente</th>
          </tr>
        </thead>
        <tbody>
          {report.simulacroTracks.map((row) => (
            <tr key={row.track} className={ROW_CLASS}>
              <td className="py-2.5 pr-3 font-medium text-slate-900">{row.label}</td>
              <td className="py-2.5 pr-3 text-slate-900">{row.published}</td>
              <td className="py-2.5 pr-3 text-slate-500">{row.studentCount}</td>
              <td className={`py-2.5 pr-3 ${row.allDoneCount > 0 ? "font-semibold text-rose-600" : "text-slate-500"}`}>
                {row.allDoneCount}
              </td>
              <td className={`py-2.5 ${row.almostDoneCount > 0 ? "text-amber-600" : "text-slate-500"}`}>
                {row.almostDoneCount}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
