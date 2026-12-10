"use server";

import { verifyStaffCaller } from "@/lib/server/verify-staff";
import {
  getGroupReportMarkdown,
  getStudentReportMarkdown,
} from "@/lib/server/student-report-admin";

type ReportResult = { text: string; error?: undefined } | { text?: undefined; error: string };

async function requireAdmin(idToken: string | null | undefined): Promise<string | null> {
  const caller = await verifyStaffCaller(idToken);
  if (!caller.ok) return caller.error;
  if (!caller.isAdmin) return "Solo administradores pueden generar informes.";
  return null;
}

/** Informe de un alumno en Markdown, para copiarlo o descargarlo. */
export async function getStudentReportAction(
  userId: string,
  idToken: string | null | undefined,
): Promise<ReportResult> {
  const authError = await requireAdmin(idToken);
  if (authError) return { error: authError };
  if (!userId) return { error: "Usuario no válido." };

  try {
    const text = await getStudentReportMarkdown(userId);
    return text ? { text } : { error: "No se encontró el alumno." };
  } catch (error) {
    console.error("[admin] student report", error);
    return { error: "No se pudo generar el informe. Inténtalo de nuevo." };
  }
}

/** Informe general del banco (todos los alumnos) en Markdown. */
export async function getGroupReportAction(
  idToken: string | null | undefined,
): Promise<ReportResult> {
  const authError = await requireAdmin(idToken);
  if (authError) return { error: authError };

  try {
    return { text: await getGroupReportMarkdown() };
  } catch (error) {
    console.error("[admin] group report", error);
    return { error: "No se pudo generar el informe general. Inténtalo de nuevo." };
  }
}
