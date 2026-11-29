type FallbackTheoryOption = {
  id: string;
  label: string;
  text?: string;
  incorrectFeedback?: string;
};

const TRAP_MARKER = /^\s*\*{0,2}\s*trampa del examen\s*:?\s*\*{0,2}\s*:?\s*/i;
const PROFESSOR_LINE = /^\s*\*{0,2}\s*explicaci[oó]n del profe(?: by dr\.? q)?\.?\s*:?\s*\*{0,2}\s*:?\s*/i;

const plain = (text: string) => text.replace(/\*\*(.+?)\*\*/g, "$1").trim();

/** Separa la explicación del banco en cuerpo, trampa y explicación del profe. */
function splitExplanation(explanation: string) {
  const body: string[] = [];
  let trap = "";
  let professor = "";
  for (const chunk of explanation.trim().split(/\n\s*\n+/)) {
    if (TRAP_MARKER.test(chunk)) trap = plain(chunk.replace(TRAP_MARKER, ""));
    else if (PROFESSOR_LINE.test(chunk)) professor = plain(chunk.replace(PROFESSOR_LINE, ""));
    else if (chunk.trim()) body.push(plain(chunk));
  }
  return { body, trap, professor };
}

/** Viñetas «• », «* » y numeradas pasan a «- » para que la píldora las pinte como lista. */
const asBullets = (text: string) =>
  text
    .split("\n")
    .map((line) => line.replace(/^\s*(?:[•*]|\d+[.)])\s+/, "- "))
    .join("\n");

/** Separa en bloques distintos el texto corrido y las listas que lo siguen. */
function splitRuns(chunk: string): string[] {
  const runs: string[][] = [];
  for (const line of chunk.split("\n").filter((l) => l.trim())) {
    const isBullet = line.trim().startsWith("- ");
    const last = runs[runs.length - 1];
    const lastIsBullet = last?.[0]?.trim().startsWith("- ");
    if (last && lastIsBullet === isBullet) last.push(line.trim());
    else runs.push([line.trim()]);
  }
  return runs.map((run) => run.join("\n"));
}

/**
 * Píldora de respaldo para preguntas sin `theoryContent`. Usa la misma
 * estructura que la teoría del profe (qué está ocurriendo, la clave, por qué
 * fallan las otras opciones, la trampa y las perlas) armada con la
 * explicación, la retroalimentación por opción y los puntos clave.
 */
export function buildFallbackTheoryContent(input: {
  explanation?: string;
  keyPoints?: string[];
  options?: FallbackTheoryOption[];
  correctOptionId?: string;
}): string | undefined {
  const explanation = input.explanation?.trim();
  if (!explanation) return undefined;

  const { body, trap, professor } = splitExplanation(explanation);
  const blocks: string[] = [];

  blocks.push(professor ? `EXPLICACIÓN DEL PROFE BY DR Q.\n${professor}` : "EXPLICACIÓN DEL PROFE BY DR Q.");

  if (body.length > 0) {
    blocks.push("¿Qué está ocurriendo realmente?");
    for (const chunk of body) blocks.push(...splitRuns(asBullets(chunk)));
  }

  const correct = (input.options ?? []).find((option) => option.id === input.correctOptionId);
  if (correct?.text?.trim()) {
    blocks.push(`Clave: La respuesta correcta es la opción ${correct.label}: ${plain(correct.text)}`);
  }

  const distractors = (input.options ?? []).filter(
    (option) => option.id !== input.correctOptionId && option.incorrectFeedback?.trim(),
  );
  if (distractors.length > 0) {
    blocks.push(
      `¿Por qué fallan las otras opciones?\n${distractors
        .map((option) => `- Opción ${option.label}: ${plain(option.incorrectFeedback!)}`)
        .join("\n")}`,
    );
  }

  if (trap) blocks.push(`Trampa del examen:\n${trap}`);

  const keyPoints = (input.keyPoints ?? []).map((point) => plain(point)).filter(Boolean);
  if (keyPoints.length > 0) {
    blocks.push("PERLAS DE EXAMEN");
    blocks.push(keyPoints.map((point) => `- ${point}`).join("\n"));
  }

  return blocks.join("\n\n");
}

const PROFESSOR_MARKER = /\*\*\s*EXPLICACI[OÓ]N DEL PROFE BY DR\.? Q\s*:?\s*\*\*/i;

/**
 * Convierte la explicación (con marcas `**…**` de los bancos) en bloques que
 * la píldora sabe pintar: «Trampa del examen» como advertencia y la explicación
 * del profe como su propio bloque, sin asteriscos sueltos ni encabezados vacíos.
 */
export function formatExplanationForTheory(explanation: string): string {
  const hasProfessorSection = PROFESSOR_MARKER.test(explanation);
  const body = explanation
    .replace(PROFESSOR_MARKER, "EXPLICACIÓN DEL PROFE BY DR Q.")
    .replace(/\*\*\s*Trampa del examen\s*:\s*\*\*/gi, "Trampa del examen:")
    .replace(/\*\*(.+?)\*\*/g, "$1");

  // Sin sección propia del profe, toda la explicación va bajo ese encabezado
  // (en el mismo bloque, para que el recuadro no quede vacío).
  return hasProfessorSection ? body : `EXPLICACIÓN DEL PROFE BY DR Q.\n${body}`;
}
