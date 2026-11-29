import {
  addDoc,
  collection,
  getDocs,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase";
import { getLocalQuestionBank } from "@/lib/questions/local-bank";
import { DR_Q_MULTISPECIALTY_QUESTIONS } from "@/data/dr-q-multispecialty-questions";
import { enrichQuestionsWithTheoryPills } from "@/lib/questions/enrich-theory-pills";
import type { TrainingQuestion } from "./types";

const COLLECTION = "questions";

function mapDocToQuestion(docId: string, data: Record<string, unknown>): TrainingQuestion {
  const logicalId = String(data.id ?? docId);

  return {
    id: logicalId,
    topic: String(data.topic ?? "General"),
    statement: String(data.statement ?? ""),
    options: (data.options as TrainingQuestion["options"]) ?? [],
    correctOptionId: String(data.correctOptionId ?? "A"),
    explanation: String(data.explanation ?? ""),
    keyPoints: (data.keyPoints as string[]) ?? [],
    difficulty: (data.difficulty as TrainingQuestion["difficulty"]) ?? "medium",
    tags: (data.tags as string[]) ?? [],
    active: data.active !== false,
    examArea: data.examArea ? String(data.examArea) : undefined,
    university: data.university ? String(data.university) : undefined,
    theoryUrl: data.theoryUrl ? String(data.theoryUrl) : undefined,
    theoryContent: data.theoryContent ? String(data.theoryContent) : undefined,
  };
}

/** Preguntas activas: Firestore + banco local (código) sin duplicar por id. */
const REPOSITORY_CHUNK = 400;

async function fetchRepositoryVersions(ids: string[]): Promise<TrainingQuestion[]> {
  if (ids.length === 0) return [];
  try {
    const { getRepositoryQuestionsAction } = await import(
      "@/app/actions/question-corrections-actions"
    );
    const chunks: string[][] = [];
    for (let i = 0; i < ids.length; i += REPOSITORY_CHUNK) {
      chunks.push(ids.slice(i, i + REPOSITORY_CHUNK));
    }
    const results = await Promise.all(chunks.map((chunk) => getRepositoryQuestionsAction(chunk)));
    return results.flat();
  } catch (error) {
    console.warn("Repository versions unavailable, keeping Firestore copies.", error);
    return [];
  }
}

export async function getActiveQuestions(): Promise<TrainingQuestion[]> {
  const localBank = [
    ...await getLocalQuestionBank(),
    ...DR_Q_MULTISPECIALTY_QUESTIONS,
  ];

  try {
    const db = getFirebaseDb();
    const q = query(collection(db, COLLECTION), where("active", "==", true));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      return localBank;
    }

    const byId = new Map<string, TrainingQuestion>();
    for (const question of localBank) {
      byId.set(question.id, question);
    }
    const uneditedCopies: string[] = [];
    for (const docItem of snapshot.docs) {
      const data = docItem.data();
      const question = mapDocToQuestion(docItem.id, data);
      // Una copia importada del banco en código que nadie editó (sin
      // `updatedAt`) no debe tapar la versión del código: si no, las
      // correcciones hechas en el repositorio nunca llegan al estudiante.
      // Solo las preguntas editadas en el panel o creadas en Firestore
      // reemplazan a la del código.
      if (byId.has(question.id) && !data.updatedAt) continue;
      if (!data.updatedAt) uneditedCopies.push(question.id);
      byId.set(question.id, question);
    }

    // Las copias sin editar de preguntas de simulacros (que no están en el banco
    // local) se cambian por la versión vigente del repositorio.
    for (const question of await fetchRepositoryVersions(uneditedCopies)) {
      byId.set(question.id, question);
    }

    return enrichQuestionsWithTheoryPills(Array.from(byId.values()));
  } catch (error) {
    console.warn("Firestore questions unavailable, using local bank.", error);
    return localBank;
  }
}

export async function createQuestion(
  input: Omit<TrainingQuestion, "id">,
): Promise<string> {
  const db = getFirebaseDb();
  const docRef = await addDoc(collection(db, COLLECTION), {
    ...input,
    active: input.active !== false,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function seedFallbackQuestionsToFirestore(): Promise<number> {
  const existing = await getDocs(collection(getFirebaseDb(), COLLECTION));
  if (existing.size > 0) {
    return 0;
  }

  let count = 0;
  for (const question of await getLocalQuestionBank()) {
    await createQuestion({ ...question, active: true });
    count += 1;
  }
  return count;
}
