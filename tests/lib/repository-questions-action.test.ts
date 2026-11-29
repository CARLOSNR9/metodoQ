import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/server/question-corrections-admin", () => ({
  adminGetQuestionCorrections: vi.fn(async () => ({})),
  adminApplyQuestionCorrections: vi.fn(async () => {
    throw new Error("sin credenciales");
  }),
}));

import { getRepositoryQuestionsAction } from "@/app/actions/question-corrections-actions";

describe("getRepositoryQuestionsAction", () => {
  it("devuelve la versión del código de una pregunta de simulacro aunque fallen las correcciones", async () => {
    const [question] = await getRepositoryQuestionsAction(["ucc-conv-2025-06-21-11"]);
    expect(question?.id).toBe("ucc-conv-2025-06-21-11");
    expect(question?.explanation).toContain("TRAMPA DEL EXAMEN");
  });

  it("ignora entradas inválidas o desconocidas", async () => {
    expect(await getRepositoryQuestionsAction([])).toEqual([]);
    expect(await getRepositoryQuestionsAction(["no-existe", "" as string])).toEqual([]);
  });
});
