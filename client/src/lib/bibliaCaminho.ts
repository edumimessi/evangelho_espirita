// Monta links DIRECIONADOS para o site bibliadocaminho.com.
//
// A busca no site NÃO deve ser genérica (índice/home): cada versículo tem uma
// URL exata. O padrão (documentado em pesquisa-biblia-caminho.md) é:
//   Novo Testamento:   https://bibliadocaminho.com/ocaminho/TRP/{Livro}/{Livro}{Cap}.html#V{Versiculo}
//   Antigo Testamento: https://bibliadocaminho.com/ocaminho/VTP/{Livro}/{Livro}{Cap}.html#V{Versiculo}
// Ex.: Mateus 5:17 -> .../TRP/Mt/Mt05.html#V17 ; Salmos 23:1 -> .../VTP/Sl/Sl23.html#V1
//
// O capítulo é preenchido com no mínimo 2 dígitos (Mt05, Sl119).
// Livros de um só capítulo não têm número no arquivo (Abd.html, Flm.html,
// 2Jo.html, 3Jo.html, Jud.html).
//
// Atenção: o site trocou a extensão .htm por .html (verificado em 2026-12-04);
// as URLs antigas .htm passaram a dar 404.

const SITE = "https://bibliadocaminho.com/ocaminho";

// Índice do ESE — usado só como fallback quando não há mapeamento do livro.
export const BIBLIA_CAMINHO_INDEX = `${SITE}/TKP/Ev/EvIndex.html`;

type BookEntry = { folder: "TRP" | "VTP"; name: string; single?: boolean };

const vtp = (name: string, single = false): BookEntry => ({ folder: "VTP", name, single });
const trp = (name: string, single = false): BookEntry => ({ folder: "TRP", name, single });

// Abreviação interna (seed) -> pasta/abreviação usada pela Bíblia do Caminho.
// Todas verificadas com HTTP 200 em 2026-12-04.
const BOOK_MAP: Record<string, BookEntry> = {
  // Antigo Testamento (pasta VTP)
  gn: vtp("Gn"), ex: vtp("Ex"), lv: vtp("Lv"), nm: vtp("Nm"), dt: vtp("Dt"),
  js: vtp("Js"), jz: vtp("Jz"), rt: vtp("Rt"), "1sm": vtp("1Sm"), "2sm": vtp("2Sm"),
  "1rs": vtp("1Rs"), "2rs": vtp("2Rs"), "1cr": vtp("1Cr"), "2cr": vtp("2Cr"), ed: vtp("Ed"),
  ne: vtp("Ne"), et: vtp("Et"), jo2: vtp("Job"), sl: vtp("Sl"), pv: vtp("Pv"),
  ec: vtp("Ec"), ct: vtp("Ct"), is: vtp("Is"), jr: vtp("Jr"), lm: vtp("Lm"),
  ez: vtp("Ez"), dn: vtp("Dn"), os: vtp("Os"), jl: vtp("Jl"), am: vtp("Am"),
  ob: vtp("Abd", true), jn: vtp("Jn"), mq: vtp("Mq"), na: vtp("Na"), hc: vtp("Hc"),
  sf: vtp("Sf"), ag: vtp("Ag"), zc: vtp("Zc"), ml: vtp("Ml"),
  // Novo Testamento (pasta TRP)
  mt: trp("Mt"), mc: trp("Mc"), lc: trp("Lc"), jo: trp("Jo"), at: trp("At"),
  rm: trp("Rom"), "1co": trp("1Cor"), "2co": trp("2Cor"), gl: trp("Gal"), ef: trp("Ef"),
  fp: trp("Flp"), cl: trp("Col"), "1ts": trp("1Tes"), "2ts": trp("2Tes"),
  "1tm": trp("1Tim"), "2tm": trp("2Tim"), tt: trp("Tt"), fm: trp("Flm", true),
  hb: trp("Heb"), tg: trp("Tg"), "1pe": trp("1Pe"), "2pe": trp("2Pe"),
  "1jo": trp("1Jo"), "2jo": trp("2Jo", true), "3jo": trp("3Jo", true),
  jd: trp("Jud", true), ap: trp("Apoc"),
};

/**
 * URL direta para um versículo específico na Bíblia do Caminho.
 * Retorna a URL do índice (fallback) se o livro não estiver mapeado, para
 * nunca gerar um link quebrado.
 */
export function bibliaCaminhoVerseUrl(
  bookAbbrev: string | undefined,
  chapter: number | undefined,
  verse?: number
): string {
  const book = bookAbbrev ? BOOK_MAP[bookAbbrev.toLowerCase()] : undefined;
  if (!book || !chapter) return BIBLIA_CAMINHO_INDEX;

  const file = book.single ? book.name : `${book.name}${String(chapter).padStart(2, "0")}`;
  const anchor = verse ? `#V${verse}` : "";
  return `${SITE}/${book.folder}/${book.name}/${file}.html${anchor}`;
}

/**
 * URL do texto de um comentário de Emmanuel (pasta TX) a partir do código
 * do índice. Ex.: "Fv.18" -> TX/Fv/Fv18.html ; "Oee1.C25" -> TX/Oee1/Oee1C25.html ;
 * "Nli.P1C17" -> TX/Nli/NliP1C17.html ; "Eev.10.1" -> TX/Eev/Eev10.1.html ;
 * "Opc.02.It3" -> TX/Opc/Opc02.html#It3.
 */
export function bibliaCaminhoCommentUrl(code: string | null | undefined): string | null {
  const m = /^([A-Za-zç]+\d?)\.(.+)$/.exec(code || "");
  if (!m) return null;
  const book = m[1];
  let rest = m[2];
  let anchor = "";
  const it = /^(.*)\.(It\d+)$/.exec(rest);
  if (it) {
    rest = it[1];
    anchor = `#${it[2]}`;
  }
  // Exceção do próprio site: este capítulo ainda está em .htm.
  const ext = code === "Cvv.20" ? "htm" : "html";
  return `${SITE}/TX/${book}/${book}${rest}.${ext}${anchor}`;
}
