import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ExplanationText, parseExplanation } from "@/components/demo/explanation-text";

const MIR = `La paciente tiene **sepsis**:
- Lactato alto.
- Hipotensión.

Secuencia:
1. Cultivos.
2. Antibiótico.

**TRAMPA DEL EXAMEN:** Pedir la tomografía primero.

**EXPLICACIÓN DEL PROFE BY DR Q:**
Dr., el reloj manda.`;

describe("parseExplanation", () => {
  it("separa párrafos, listas y los bloques de trampa y profe", () => {
    const sections = parseExplanation(MIR);
    expect(sections.map((s) => s.tone)).toEqual(["default", "trap", "professor"]);
    const [body, trap, professor] = sections;
    expect(body.blocks.map((b) => b.kind)).toEqual(["paragraph", "list", "paragraph", "list"]);
    expect(body.blocks[1]).toEqual({ kind: "list", ordered: false, items: ["Lactato alto.", "Hipotensión."] });
    expect(body.blocks[3]).toEqual({ kind: "list", ordered: true, items: ["Cultivos.", "Antibiótico."] });
    expect(trap.blocks).toEqual([{ kind: "paragraph", lines: ["Pedir la tomografía primero."] }]);
    expect(professor.blocks).toEqual([{ kind: "paragraph", lines: ["Dr., el reloj manda."] }]);
  });

  it("acepta el formato de Univalle (Trampa del examen en minúsculas) y texto de una línea", () => {
    expect(parseExplanation("**Trampa del examen:** confundirla.")[0].tone).toBe("trap");
    expect(parseExplanation("Solo una frase.")).toEqual([
      { tone: "default", blocks: [{ kind: "paragraph", lines: ["Solo una frase."] }] },
    ]);
  });
});

describe("ExplanationText", () => {
  it("renderiza listas y negritas en vez de un bloque corrido", () => {
    const html = renderToStaticMarkup(createElement(ExplanationText, { text: MIR }));
    expect(html).toContain("<ul");
    expect(html).toContain("<ol");
    expect(html).toContain("<strong");
    expect(html).toContain("Trampa del examen");
    expect(html).not.toContain("**");
  });
});
