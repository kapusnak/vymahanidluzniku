/**
 * Dynamický počet let od zahájení činnosti.
 *
 * Modul je záměrně bez závislostí na frameworku — lze zkopírovat
 * do jiného projektu (Next.js, React, Node, vanilla JS po kompilaci).
 *
 * Výpočet: aktuální kalendářní rok − rok zahájení (např. 2026 − 2000 = 26).
 *
 * V Next.js App Router nastavte na stránce / layoutu
 * `export const revalidate = 86400`, aby se text po Novém roce
 * přepočítal i bez redeploye (ISR).
 */

/** Rok zahájení činnosti (výchozí pro tento web). */
export const ACTIVITY_START_YEAR = 2000

/**
 * Vrátí počet let zkušeností k danému datu.
 *
 * @param startYear - Rok zahájení činnosti (výchozí: {@link ACTIVITY_START_YEAR})
 * @param referenceDate - Referenční datum (výchozí: teď; vhodné i pro testy)
 */
export function getYearsOfExperience(
  startYear: number = ACTIVITY_START_YEAR,
  referenceDate: Date = new Date(),
): number {
  const years = referenceDate.getFullYear() - startYear
  return Math.max(0, years)
}

/**
 * České skloňování „rok / roky / let“ podle čísla.
 *
 * @example
 * czechYearsWord(1)  // "rok"
 * czechYearsWord(2)  // "roky"
 * czechYearsWord(5)  // "let"
 * czechYearsWord(26) // "let"
 */
export function czechYearsWord(years: number): string {
  const n = Math.abs(Math.trunc(years))
  const lastTwo = n % 100
  const lastOne = n % 10

  if (lastTwo >= 11 && lastTwo <= 14) return "let"
  if (lastOne === 1) return "rok"
  if (lastOne >= 2 && lastOne <= 4) return "roky"
  return "let"
}

/**
 * Formátovaný text, např. „26 let“.
 */
export function formatYearsOfExperience(
  startYear: number = ACTIVITY_START_YEAR,
  referenceDate: Date = new Date(),
): string {
  const years = getYearsOfExperience(startYear, referenceDate)
  return `${years} ${czechYearsWord(years)}`
}
