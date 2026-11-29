"use server";

import type { ConvocatoriaOverrideMap } from "@/lib/questions/convocatoria-overrides";
import type { TrainingQuestion } from "@/lib/questions/types";
import { getAllRepositoryQuestions } from "@/lib/questions/local-bank";
import {
  adminApplyQuestionCorrections,
  adminGetQuestionCorrections,
} from "@/lib/server/question-corrections-admin";

const MAX_IDS = 400;

/**
 * Correcciones editoriales vigentes para las preguntas de una sesión (repaso
 * de simulacros y convocatorias). El contenido de las preguntas ya viaja en el
 * bundle del cliente, así que solo se devuelven las versiones corregidas.
 */
export async function getQuestionCorrectionsAction(
  questionIds: string[],
): Promise<ConvocatoriaOverrideMap> {
  if (!Array.isArray(questionIds) || questionIds.length === 0) return {};
  const ids = questionIds
    .filter((id): id is string => typeof id === "string" && id.length > 0 && id.length < 200)
    .slice(0, MAX_IDS);
  try {
    return await adminGetQuestionCorrections(ids);
  } catch (error) {
    console.error("getQuestionCorrectionsAction", error);
    return {};
  }
}

/**
 * Versión vigente del código (con las correcciones del panel aplicadas) de
 * preguntas que en Firestore solo existen como copia importada sin editar.
 * Entrenar carga esas copias desde Firestore porque su banco local no incluye
 * los simulacros; sin esto, las correcciones del repositorio nunca llegaban.
 */
export async function getRepositoryQuestionsAction(
  questionIds: string[],
): Promise<TrainingQuestion[]> {
  if (!Array.isArray(questionIds) || questionIds.length === 0) return [];
  const wanted = new Set(
    questionIds
      .filter((id): id is string => typeof id === "string" && id.length > 0 && id.length < 200)
      .slice(0, MAX_IDS),
  );
  let found: TrainingQuestion[];
  try {
    const repository = await getAllRepositoryQuestions();
    found = repository.filter((question) => wanted.has(question.id));
  } catch (error) {
    console.error("getRepositoryQuestionsAction", error);
    return [];
  }
  if (found.length === 0) return [];
  try {
    const { questions } = await adminApplyQuestionCorrections(found);
    return questions;
  } catch (error) {
    // Sin acceso a las correcciones, la versión del código sigue siendo mejor
    // que la copia antigua de Firestore.
    console.error("getRepositoryQuestionsAction corrections", error);
    return found;
  }
}
