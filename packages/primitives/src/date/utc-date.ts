/**
 * The `Date` at UTC midnight of a day, overflow normalized (`month` is 1–12, 13 is January of the
 * next year). The year is set, never given to `Date.UTC`, which reads 0–99 as 1900–1999: the
 * year 26 is the year 26 (spec/date-field.md, "Typing").
 */
export function utcDate(year: number, month: number, day: number): Date {
    const date = new Date(0);
    date.setUTCFullYear(year, month - 1, day);
    return date;
}
