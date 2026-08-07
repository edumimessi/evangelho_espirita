/**
 * Sincroniza os 130 versículos selecionados da página estática com o índice
 * canônico usado pelo servidor. Execute com:
 *   pnpm exec tsx scripts/sync-static-emmanuel.mjs
 */
import { readFile, writeFile } from "node:fs/promises";
import vm from "node:vm";
import { emmanuelIndex } from "../server/data/emmanuelIndex.ts";

const fileUrl = new URL("../docs/med-data.js", import.meta.url);
const source = await readFile(fileUrl, "utf8");
const match = source.match(/const VERSES=(\[[\s\S]*?\]);\nconst NOMES=/);

if (!match) throw new Error("Não foi possível localizar VERSES em docs/med-data.js");

const selectedVerses = vm.runInNewContext(`(${match[1]})`);
const syncedVerses = selectedVerses.map((entry) => ({
  ab: entry.ab,
  c: entry.c,
  v: entry.v,
  emm: (emmanuelIndex[entry.ab]?.[entry.c]?.[entry.v] ?? [])
    .filter((ref) => ref.code)
    .map((ref) => ({
      t: ref.title,
      code: ref.code,
      source: ref.source,
      url: ref.txUrl || ref.url,
    })),
}));

const replacement = `const VERSES=${JSON.stringify(syncedVerses)};\nconst NOMES=`;
await writeFile(fileUrl, source.replace(match[0], replacement), "utf8");

console.log(`Sincronizados ${syncedVerses.length} versículos com o índice canônico.`);
