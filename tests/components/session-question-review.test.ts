import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("@/components/demo/report-question-modal", () => ({ ReportQuestionModal: () => null }));
vi.mock("@/components/demo/theory-deep-dive-panel", () => ({ TheoryDeepDivePanel: () => null }));

import { SessionQuestionReview } from "@/components/demo/session-question-review";
import type { TrainingQuestion } from "@/lib/questions/types";

const question: TrainingQuestion = {
  id: "q-1",
  topic: "Reumatología",
  statement: "Enunciado de prueba",
  options: [
    { id: "A", label: "A", text: "Correcta" },
    { id: "B", label: "B", text: "Incorrecta", incorrectFeedback: "Por qué falla B." },
  ],
  correctOptionId: "A",
  explanation: "Explicación corta.",
  keyPoints: ["Punto clave."],
};

const render = (q: TrainingQuestion) =>
  renderToStaticMarkup(
    createElement(SessionQuestionReview, {
      sessionQuestions: [q],
      answersByQuestionId: { [q.id]: "B" },
      defaultExpandedIndex: 1,
      userId: "user-1",
    }),
  );

describe("SessionQuestionReview", () => {
  it("ofrece la explicación del profe para guardar en Mi Estudio", () => {
    const html = render({ ...question, theoryContent: "EXPLICACIÓN DEL PROFE BY DR Q.\nTeoría." });
    expect(html).toContain("Explicación del profe");
    expect(html).toContain("guárdala en Mi Estudio");
  });

  it("arma una píldora de respaldo si la pregunta no tiene teoría propia", () => {
    expect(render(question)).toContain("guárdala en Mi Estudio");
  });
});
