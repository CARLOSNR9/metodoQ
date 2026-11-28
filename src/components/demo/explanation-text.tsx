import type { ReactNode } from "react";

/**
 * Explicación de una pregunta con su formato: párrafos, listas ("- ", "• ",
 * "1. "), negritas (**texto**) y los bloques «Trampa del examen» y
 * «Explicación del profe by Dr Q» destacados. Sin esto el texto se veía como
 * un solo bloque corrido.
 */

type Block =
  | { kind: "paragraph"; lines: string[] }
  | { kind: "list"; ordered: boolean; items: string[] };

type Section = { tone: "default" | "trap" | "professor"; blocks: Block[] };

const BULLET = /^\s*(?:[-•*])\s+/;
const NUMBERED = /^\s*\d+[.)]\s+/;
const TRAP = /^\s*\*{0,2}trampa del examen:?\*{0,2}:?\s*/i;
const PROFESSOR = /^\s*\*{0,2}explicaci[oó]n del profe(?: by dr\.? q)?\.?:?\*{0,2}:?\s*/i;

function renderInline(text: string): ReactNode[] {
  return text.split(/(\*\*.*?\*\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-bold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function toBlocks(chunk: string): Block[] {
  const blocks: Block[] = [];
  for (const raw of chunk.split("\n")) {
    const line = raw.trimEnd();
    if (!line.trim()) continue;
    const bullet = BULLET.test(line);
    const numbered = NUMBERED.test(line);
    const last = blocks[blocks.length - 1];
    if (bullet || numbered) {
      const item = line.replace(bullet ? BULLET : NUMBERED, "");
      if (last?.kind === "list" && last.ordered === numbered) last.items.push(item);
      else blocks.push({ kind: "list", ordered: numbered, items: [item] });
    } else if (last?.kind === "paragraph") {
      last.lines.push(line.trim());
    } else {
      blocks.push({ kind: "paragraph", lines: [line.trim()] });
    }
  }
  return blocks;
}

export function parseExplanation(text: string): Section[] {
  const sections: Section[] = [];
  for (const chunk of text.trim().split(/\n\s*\n+/)) {
    let tone: Section["tone"] = "default";
    let body = chunk.trim();
    if (TRAP.test(body)) {
      tone = "trap";
      body = body.replace(TRAP, "");
    } else if (PROFESSOR.test(body)) {
      tone = "professor";
      body = body.replace(PROFESSOR, "");
    }
    const blocks = toBlocks(body);
    if (!blocks.length && tone === "default") continue;
    const last = sections[sections.length - 1];
    if (tone === "default" && last?.tone === "default") last.blocks.push(...blocks);
    else sections.push({ tone, blocks });
  }
  return sections;
}

function renderBlocks(blocks: Block[]) {
  return blocks.map((block, index) => {
    if (block.kind === "list") {
      const ListTag = block.ordered ? "ol" : "ul";
      return (
        <ListTag
          key={index}
          className={`space-y-1 pl-5 ${block.ordered ? "list-decimal" : "list-disc"} marker:text-mq-accent`}
        >
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ListTag>
      );
    }
    return (
      <p key={index}>
        {block.lines.map((line, lineIndex) => (
          <span key={lineIndex}>
            {lineIndex > 0 ? <br /> : null}
            {renderInline(line)}
          </span>
        ))}
      </p>
    );
  });
}

export function ExplanationText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const sections = parseExplanation(text ?? "");
  return (
    <div className={`space-y-3 ${className}`}>
      {sections.map((section, index) => {
        if (section.tone === "trap") {
          return (
            <div
              key={index}
              className="space-y-2 rounded-xl border border-amber-500/30 bg-amber-50 p-4"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Trampa del examen
              </p>
              {renderBlocks(section.blocks)}
            </div>
          );
        }
        if (section.tone === "professor") {
          return (
            <div
              key={index}
              className="space-y-2 rounded-xl border border-mq-accent/30 bg-mq-accent/5 p-4"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-mq-accent">
                Explicación del profe by Dr Q
              </p>
              {renderBlocks(section.blocks)}
            </div>
          );
        }
        return <div key={index} className="space-y-3">{renderBlocks(section.blocks)}</div>;
      })}
    </div>
  );
}
