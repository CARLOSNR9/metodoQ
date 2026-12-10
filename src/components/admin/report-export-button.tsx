"use client";

import { useRef, useState } from "react";
import { Check, ClipboardCopy, Download, FileText, Printer, X } from "lucide-react";
import { getGroupReportAction, getStudentReportAction } from "@/app/admin/report-actions";
import { getFirebaseAuth } from "@/lib/firebase";

type ReportTarget =
  | { kind: "student"; userId: string; name: string }
  | { kind: "group" };

type ReportExportButtonProps = {
  target: ReportTarget;
  /** «icon»: botón cuadrado para la fila del directorio; «button»: botón con texto. */
  variant?: "icon" | "button";
  label?: string;
};

function slugify(value: string): string {
  return (
    value
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "alumno"
  );
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function ReportExportButton({ target, variant = "button", label }: ReportExportButtonProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const title =
    target.kind === "student" ? `Informe de ${target.name}` : "Informe general del banco";
  const fileBase =
    target.kind === "student"
      ? `informe-${slugify(target.name)}-${new Date().toISOString().slice(0, 10)}`
      : `informe-banco-${new Date().toISOString().slice(0, 10)}`;

  async function openReport() {
    setOpen(true);
    setCopied(false);
    setError("");
    setText("");
    setLoading(true);
    try {
      const idToken = (await getFirebaseAuth().currentUser?.getIdToken()) ?? "";
      const result =
        target.kind === "student"
          ? await getStudentReportAction(target.userId, idToken)
          : await getGroupReportAction(idToken);
      if (result.error !== undefined) setError(result.error);
      else setText(result.text);
    } catch {
      setError("No se pudo generar el informe. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Respaldo para navegadores sin acceso al portapapeles.
      textareaRef.current?.select();
      document.execCommand("copy");
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  }

  function download() {
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${fileBase}.md`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function printPdf() {
    const win = window.open("", "_blank", "width=900,height=1000");
    if (!win) {
      setError("El navegador bloqueó la ventana de impresión. Permite las ventanas emergentes.");
      return;
    }
    win.document.write(
      `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(fileBase)}</title>` +
        `<style>body{font-family:ui-sans-serif,system-ui,sans-serif;margin:32px;color:#0f172a}` +
        `pre{white-space:pre-wrap;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;line-height:1.5}</style>` +
        `</head><body><pre>${escapeHtml(text)}</pre></body></html>`,
    );
    win.document.close();
    win.focus();
    win.print();
  }

  const buttonLabel = label ?? (target.kind === "student" ? "Informe para IA" : "Copiar informe general");

  return (
    <>
      {variant === "icon" ? (
        <button
          type="button"
          onClick={openReport}
          title="Informe para copiar a la IA o descargar"
          aria-label="Informe"
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-mq-accent hover:text-mq-accent"
        >
          <FileText size={14} />
        </button>
      ) : (
        <button
          type="button"
          onClick={openReport}
          className="inline-flex items-center gap-2 rounded-lg border border-mq-accent/40 bg-white px-3 py-2 text-sm font-medium text-mq-accent transition hover:bg-mq-accent/10"
        >
          <FileText size={16} />
          {buttonLabel}
        </button>
      )}

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <div className="flex max-h-[90vh] w-full max-w-3xl flex-col rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Cópialo y pégalo en tu asistente de IA para analizarlo, o descárgalo. No incluye
                  correos ni datos de contacto.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X size={18} />
              </button>
            </div>

            {error ? (
              <p className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-700">
                {error}
              </p>
            ) : null}

            {loading ? (
              <div className="flex min-h-[200px] items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-mq-accent border-t-transparent" />
              </div>
            ) : text ? (
              <textarea
                ref={textareaRef}
                readOnly
                value={text}
                className="mt-4 min-h-[320px] flex-1 resize-none rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-xs leading-relaxed text-slate-800"
              />
            ) : null}

            <div className="mt-4 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                disabled={!text}
                onClick={printPdf}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:text-slate-900 disabled:opacity-40"
              >
                <Printer size={16} />
                Guardar en PDF
              </button>
              <button
                type="button"
                disabled={!text}
                onClick={download}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:text-slate-900 disabled:opacity-40"
              >
                <Download size={16} />
                Descargar (.md)
              </button>
              <button
                type="button"
                disabled={!text}
                onClick={copy}
                className="inline-flex items-center gap-2 rounded-lg bg-mq-accent px-4 py-2 text-sm font-semibold text-mq-accent-foreground disabled:opacity-40"
              >
                {copied ? <Check size={16} /> : <ClipboardCopy size={16} />}
                {copied ? "¡Copiado!" : "Copiar informe"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
