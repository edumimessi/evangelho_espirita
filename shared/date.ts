export const APP_TIME_ZONE = "America/Sao_Paulo";

/** Retorna uma chave YYYY-MM-DD estável no fuso oficial do projeto. */
export function dateKeyInTimeZone(
  date: Date = new Date(),
  timeZone: string = APP_TIME_ZONE
): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const values = Object.fromEntries(
    parts
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value])
  );

  return `${values.year}-${values.month}-${values.day}`;
}
