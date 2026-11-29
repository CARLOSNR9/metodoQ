import { describe, expect, it } from "vitest";
import { buildFallbackTheoryContent } from "@/lib/questions/fallback-theory";

describe("buildFallbackTheoryContent", () => {
  it("arma la píldora con la estructura del profe", () => {
    const content = buildFallbackTheoryContent({
      explanation:
        "La paciente tiene **sepsis**.\nManejo:\n1. Cultivos.\n2. Antibiótico.\n\n**TRAMPA DEL EXAMEN:** Pedir TAC primero.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDr., el reloj manda.",
      keyPoints: ["Punto uno", "  "],
      options: [
        { id: "A", label: "A", text: "TAC.", incorrectFeedback: "A no aplica." },
        { id: "B", label: "B", text: "Antibiótico y **líquidos**.", incorrectFeedback: "No debería salir." },
        { id: "C", label: "C", text: "Nada." },
      ],
      correctOptionId: "B",
    });

    expect(content).toBe(
      [
        "EXPLICACIÓN DEL PROFE BY DR Q.\nDr., el reloj manda.",
        "¿Qué está ocurriendo realmente?",
        "La paciente tiene sepsis.\nManejo:",
        "- Cultivos.\n- Antibiótico.",
        "Clave: La respuesta correcta es la opción B: Antibiótico y líquidos.",
        "¿Por qué fallan las otras opciones?\n- Opción A: A no aplica.",
        "Trampa del examen:\nPedir TAC primero.",
        "PERLAS DE EXAMEN",
        "- Punto uno",
      ].join("\n\n"),
    );
    expect(content).not.toContain("**");
    expect(content).not.toContain("#");
  });

  it("no arma nada sin explicación", () => {
    expect(buildFallbackTheoryContent({ explanation: "  ", keyPoints: ["x"] })).toBeUndefined();
  });
});

import { formatExplanationForTheory } from "@/lib/questions/fallback-theory";

describe("formatExplanationForTheory", () => {
  it("convierte las marcas del banco en bloques sin asteriscos", () => {
    const text = formatExplanationForTheory(
      "Enfermedad: X.\n\n**Trampa del examen:** creer Y.\n\n**EXPLICACIÓN DEL PROFE BY DR Q:**\nDoc, haz Z.",
    );
    expect(text).not.toContain("**");
    expect(text).toContain("Trampa del examen: creer Y.");
    expect(text).toContain("EXPLICACIÓN DEL PROFE BY DR Q.\nDoc, haz Z.");
    expect(text.startsWith("Enfermedad: X.")).toBe(true);
  });

  it("sin sección del profe, la explicación va dentro de su encabezado (no queda vacío)", () => {
    expect(formatExplanationForTheory("Texto **clave** simple.")).toBe(
      "EXPLICACIÓN DEL PROFE BY DR Q.\nTexto clave simple.",
    );
  });
});
