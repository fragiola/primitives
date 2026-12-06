import { describe, expect, it } from "vitest";
import {
    addDays,
    addMonths,
    dayOfWeek,
    daysInMonth,
    startOfWeek,
} from "../../src/date/date-math.ts";
import { monthGrid } from "../../src/date/month-grid.ts";
import {
    fromIsoDate,
    plainDate,
    toIsoDate,
    toLocalDate,
} from "../../src/date/plain-date.ts";

// Issue #139: a year from 0 to 99 is that year (spec/date-field.md, "Typing": `26` is the year
// 26), never 19xx as `Date.UTC` and the `Date` constructor read it
describe("the years 0 to 99", () => {
    const date = { year: 26, month: 11, day: 23 };

    it("round-trip through the ISO text", () => {
        expect(fromIsoDate("0026-11-23")).toEqual(date);
        expect(fromIsoDate(toIsoDate(date))).toEqual(date);
        expect(plainDate(99, 12, 31)).toEqual({ year: 99, month: 12, day: 31 });
        expect(plainDate(0, 1, 1)).toEqual({ year: 0, month: 1, day: 1 });
    });

    it("add days and months, across a month and a year", () => {
        expect(addDays(date, 1)).toEqual({ year: 26, month: 11, day: 24 });
        expect(addDays(date, 8)).toEqual({ year: 26, month: 12, day: 1 });
        expect(addDays({ year: 26, month: 12, day: 31 }, 1)).toEqual({
            year: 27,
            month: 1,
            day: 1,
        });
        expect(addMonths(date, 2)).toEqual({ year: 27, month: 1, day: 23 });
        expect(addDays({ year: 99, month: 12, day: 31 }, 1)).toEqual({
            year: 100,
            month: 1,
            day: 1,
        });
    });

    it("have the month lengths of their own leap years", () => {
        // year 0 and year 4 are leap years; 1900 and 1999 are not, 1904 is
        expect(daysInMonth(0, 2)).toBe(29);
        expect(daysInMonth(4, 2)).toBe(29);
        expect(daysInMonth(96, 2)).toBe(29);
        expect(daysInMonth(99, 2)).toBe(28);
        expect(daysInMonth(26, 12)).toBe(31);
    });

    it("have the weekdays of the proleptic Gregorian calendar", () => {
        // 0026-11-23 is a Monday (1926-11-23 was a Tuesday)
        expect(dayOfWeek(date)).toBe(1);
        // the Gregorian calendar repeats every 400 years
        expect(dayOfWeek(date)).toBe(
            dayOfWeek({ year: 2026, month: 11, day: 23 }),
        );
        expect(startOfWeek(date, 0)).toEqual({ year: 26, month: 11, day: 22 });
    });

    it("fill a month grid with dates of the same years", () => {
        const weeks = monthGrid(26, 11, 0);
        const days = weeks.flat();
        expect(days[0]).toEqual({ year: 26, month: 11, day: 1 });
        expect(days.every((day) => day.year === 26)).toBe(true);
    });

    it("keep their year as a local Date", () => {
        const local = toLocalDate(date);
        expect(local.getFullYear()).toBe(26);
        expect(local.getMonth()).toBe(10);
        expect(local.getDate()).toBe(23);
        expect(local.getHours()).toBe(0);
        expect(toLocalDate({ year: 2026, month: 11, day: 23 })).toEqual(
            new Date(2026, 10, 23),
        );
    });
});
