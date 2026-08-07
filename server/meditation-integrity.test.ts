import { readFileSync } from "node:fs";
import vm from "node:vm";
import { describe, expect, it } from "vitest";
import { dateKeyInTimeZone } from "../shared/date";
import { emmanuelIndex } from "./data/emmanuelIndex";

function loadStaticData() {
  const source = `${readFileSync(new URL("../docs/med-data.js", import.meta.url), "utf8")}
result = { KARDEC, VERSES };`;
  const context: Record<string, unknown> = {};
  vm.createContext(context);
  vm.runInContext(source, context);
  return context.result as {
    KARDEC: Array<{ c: string; t: string }>;
    VERSES: Array<{
      ab: string;
      c: number;
      v: number;
      emm: Array<{ code: string; t: string; source: string; url: string }>;
    }>;
  };
}

describe("integridade da meditação diária", () => {
  it("usa a data de São Paulo e não muda o dia às 21h", () => {
    expect(dateKeyInTimeZone(new Date("2026-08-08T00:30:00.000Z"))).toBe("2026-08-07");
    expect(dateKeyInTimeZone(new Date("2026-08-08T03:30:00.000Z"))).toBe("2026-08-08");
  });

  it("mantém as referências estáticas sincronizadas com o índice canônico", () => {
    const { VERSES } = loadStaticData();
    expect(new Set(VERSES.map((entry) => `${entry.ab}:${entry.c}:${entry.v}`)).size).toBe(VERSES.length);

    for (const entry of VERSES) {
      const expected = (emmanuelIndex[entry.ab]?.[entry.c]?.[entry.v] ?? [])
        .filter((ref) => ref.code)
        .map((ref) => ref.code)
        .sort();
      expect(entry.emm.map((ref) => ref.code).sort()).toEqual(expected);
    }
  });

  it("não associa mais todos os textos de Kardec ao tema geral do capítulo", () => {
    const html = readFileSync(new URL("../docs/meditacao.html", import.meta.url), "utf8");
    expect(html).not.toContain("renderEmm(KEMM[k.c]");
    expect(html).toContain("renderEmm(exactEmmanuelRefs(k.t))");
  });

  it("possui correspondência exata para a casa construída sobre a rocha", () => {
    const { VERSES } = loadStaticData();
    const exact = VERSES.find((entry) => entry.ab === "mt" && entry.c === 7 && entry.v === 24);
    const wrong = VERSES.find((entry) => entry.ab === "mt" && entry.c === 22 && entry.v === 14);

    expect(exact?.emm.some((ref) => ref.code === "Pn.09")).toBe(true);
    expect(exact?.emm.some((ref) => ref.code === "Le.56")).toBe(true);
    expect(exact?.emm.map((ref) => ref.code)).not.toEqual(wrong?.emm.map((ref) => ref.code));
  });
});
