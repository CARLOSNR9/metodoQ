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

import { summarizeExplanation } from "@/components/demo/explanation-text";

describe("summarizeExplanation", () => {
  it("deja el inicio del cuerpo (como mucho dos bloques), sin trampa ni profe", () => {
    expect(summarizeExplanation(MIR)).toBe("La paciente tiene **sepsis**:\n\n- Lactato alto.\n- Hipotensión.");
  });

  it("corta un párrafo largo al final de una oración", () => {
    const first = "Primera oración con suficiente contenido clínico para quedarse sola en el resumen, porque ya pasa del mínimo de caracteres.";
    const long = `${first} ${first} ${"Tercera oración muy larga ".repeat(10)}fin. Cuarta.`;
    expect(summarizeExplanation(long)).toBe(`${first} ${first}`);
  });

  it("si la primera oración es muy corta, suma la siguiente aunque pase el límite", () => {
    const second = `Según las guías, ${"el tratamiento con macrólidos es inadecuado para el feto ".repeat(5)}y se trata.`;
    const text = `Este es un escenario de alto riesgo para Sífilis Congénita. ${second} Tercera oración.`;
    expect(summarizeExplanation(text)).toBe(`Este es un escenario de alto riesgo para Sífilis Congénita. ${second}`);
  });

  it("no suma una segunda oración desmesurada", () => {
    const huge = `${"Segunda oración muy larga ".repeat(30)}fin.`;
    expect(summarizeExplanation(`Primera oración corta. ${huge}`)).toBe("Primera oración corta.");
  });

  it("si el primer párrafo es muy corto, suma el segundo", () => {
    const univalle =
      "Enfermedad sospechada: Pénfigo vulgar.\n\nDato decisivo: inicio en la mucosa oral + ampollas flácidas.\n\nLos anticuerpos IgG contra la desmogleína 3 rompen la unión entre queratinocitos.\n\n**Trampa del examen:** x.";
    expect(summarizeExplanation(univalle)).toBe(
      "Enfermedad sospechada: Pénfigo vulgar.\n\nDato decisivo: inicio en la mucosa oral + ampollas flácidas.",
    );
  });

  it("una explicación de un solo párrafo queda igual", () => {
    expect(summarizeExplanation("Texto corto y completo.")).toBe("Texto corto y completo.");
  });
});
