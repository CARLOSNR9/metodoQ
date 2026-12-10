import { Repeat } from "lucide-react";
import {
  formatDaysLeft,
  getCoverageLevelLabel,
  type BankCoverage,
  type CoverageLevel,
} from "@/lib/training/bank-coverage";

const BAR_STYLES: Record<CoverageLevel, string> = {
  ok: "bg-emerald-500",
  atencion: "bg-amber-500",
  critico: "bg-rose-500",
  repitiendo: "bg-violet-500",
  sin_datos: "bg-slate-300",
};

const TEXT_STYLES: Record<CoverageLevel, string> = {
  ok: "text-emerald-600",
  atencion: "text-amber-600",
  critico: "text-rose-600",
  repitiendo: "text-violet-600",
  sin_datos: "text-slate-500",
};

export function CoverageLevelBadge({ level }: { level: CoverageLevel }) {
  return (
    <span className={`text-[11px] font-semibold ${TEXT_STYLES[level]}`}>
      {getCoverageLevelLabel(level)}
    </span>
  );
}

/** Línea de proyección: «Se agota en ≈ 12 días», «Repitiendo · ciclo 2»… */
export function describeCoverageProjection(coverage: BankCoverage): string {
  if (coverage.level === "repitiendo") {
    return `Terminó el banco · ciclo ${coverage.cycle}`;
  }
  if (coverage.remaining === 0) return "Banco completo";
  if (coverage.daysLeft === null) return "Sin ritmo reciente";
  return `Se agota en ${formatDaysLeft(coverage.daysLeft)}`;
}

function buildTitle(coverage: BankCoverage, label: string) {
  const pace =
    coverage.dailyPace > 0 ? `${coverage.dailyPace} preguntas/día (últimos 14 días)` : "sin ritmo reciente";
  return (
    `${label}: ${coverage.seen} de ${coverage.bankSize} preguntas vistas (${coverage.percent} %) · ` +
    `quedan ${coverage.remaining} · ${pace}` +
    (coverage.cycle > 1 ? ` · ya terminó el banco ${coverage.cycle - 1} vez/veces` : "")
  );
}

type BankCoverageBarProps = {
  coverage: BankCoverage;
  /** Etiqueta corta delante (p. ej. «MIR»). */
  tag?: string;
  label?: string;
};

export function BankCoverageBar({ coverage, tag, label = "Banco" }: BankCoverageBarProps) {
  const width = coverage.level === "repitiendo" ? 100 : coverage.percent;
  return (
    <div className="min-w-[150px]" title={buildTitle(coverage, tag ?? label)}>
      <div className="flex items-center gap-1.5 text-[12px] text-slate-900">
        {tag ? (
          <span className="rounded bg-mq-premium-gold/15 px-1 text-[9px] font-bold uppercase tracking-wide text-mq-premium-gold">
            {tag}
          </span>
        ) : null}
        {coverage.level === "repitiendo" ? (
          <Repeat size={12} className="text-violet-600" aria-hidden />
        ) : null}
        <span className="font-medium">{coverage.percent} %</span>
        <span className="text-[11px] text-slate-500">
          {coverage.seen}/{coverage.bankSize}
        </span>
      </div>
      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${BAR_STYLES[coverage.level]}`}
          style={{ width: `${Math.min(100, Math.max(width, coverage.seen > 0 ? 2 : 0))}%` }}
        />
      </div>
      <p className={`mt-0.5 text-[11px] ${TEXT_STYLES[coverage.level]}`}>
        {describeCoverageProjection(coverage)}
      </p>
    </div>
  );
}
