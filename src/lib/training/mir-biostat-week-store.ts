import { doc, getDoc, setDoc } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase";
import { getLocalDateKey } from "@/lib/results";
import {
  BIOSTAT_WEEK_ID,
  EMPTY_BIOSTAT_PROGRESS,
  parseBiostatProgress,
  type BiostatWeekProgress,
} from "@/lib/training/mir-biostat-week";

export async function getBiostatWeekProgress(userId: string): Promise<BiostatWeekProgress> {
  try {
    const snap = await getDoc(doc(getFirebaseDb(), "users", userId));
    const challenges = snap.data()?.mirChallenges as Record<string, unknown> | undefined;
    return parseBiostatProgress(challenges?.[BIOSTAT_WEEK_ID]);
  } catch (error) {
    console.error("No se pudo leer la Semana de Bioestadística.", error);
    return EMPTY_BIOSTAT_PROGRESS;
  }
}

/**
 * Guarda el resultado de un día. El primer día completado fija la fecha de
 * inicio, desde la que se desbloquea un día nuevo cada día.
 */
export async function recordBiostatDay(
  userId: string,
  progress: BiostatWeekProgress,
  day: number,
  result: { correct: number; total: number },
): Promise<BiostatWeekProgress> {
  const startedOn = progress.startedOn ?? getLocalDateKey(new Date());
  const entry = { ...result, completedAt: new Date().toISOString() };
  await setDoc(
    doc(getFirebaseDb(), "users", userId),
    { mirChallenges: { [BIOSTAT_WEEK_ID]: { startedOn, days: { [String(day)]: entry } } } },
    { merge: true },
  );
  return { startedOn, days: { ...progress.days, [day]: entry } };
}
