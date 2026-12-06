import { describe, expect, it } from "vitest";
import {
    fractionAlong,
    moveThumb,
    nearestThumb,
    snapToStep,
    thumbBounds,
    valueAtFraction,
    valueToPercent,
} from "../../src/range/range-math.ts";

const range = { min: 0, max: 100, step: 1 };

describe("snapToStep", () => {
    it("snaps to min + n × step and clamps", () => {
        expect(snapToStep(42.4, range)).toBe(42);
        expect(snapToStep(42.5, range)).toBe(43);
        expect(snapToStep(-3, range)).toBe(0);
        expect(snapToStep(130, range)).toBe(100);
        expect(snapToStep(17, { min: 5, max: 50, step: 10 })).toBe(15);
    });

    it("removes floating-point noise", () => {
        expect(
            snapToStep(0.30000000000000004, { min: 0, max: 1, step: 0.1 }),
        ).toBe(0.3);
        expect(snapToStep(0.7, { min: 0, max: 1, step: 0.1 })).toBe(0.7);
    });
});

describe("valueToPercent and valueAtFraction", () => {
    it("map a value to a percent and back", () => {
        expect(valueToPercent(25, 0, 200)).toBe(12.5);
        expect(valueToPercent(5, 5, 5)).toBe(0);
        expect(valueAtFraction(0.3, range)).toBe(30);
        expect(valueAtFraction(1.4, range)).toBe(100);
        expect(valueAtFraction(-1, range)).toBe(0);
    });
});

describe("fractionAlong", () => {
    const rect = { left: 24, top: 100, width: 200, height: 200 };
    it("runs from the inline start, or from the bottom", () => {
        expect(fractionAlong(rect, { x: 84, y: 0 }, "horizontal", false)).toBe(
            0.3,
        );
        expect(fractionAlong(rect, { x: 84, y: 0 }, "horizontal", true)).toBe(
            0.7,
        );
        expect(fractionAlong(rect, { x: 0, y: 150 }, "vertical", false)).toBe(
            0.75,
        );
        expect(
            fractionAlong(
                { ...rect, width: 0 },
                { x: 1, y: 1 },
                "horizontal",
                false,
            ),
        ).toBe(0);
    });
});

describe("thumbBounds and moveThumb", () => {
    const options = { ...range, minStepsBetweenValues: 10 };
    it("keep the minimum distance between thumbs", () => {
        expect(thumbBounds([20, 80], 0, options)).toEqual({ min: 0, max: 70 });
        expect(thumbBounds([20, 80], 1, options)).toEqual({
            min: 30,
            max: 100,
        });
        expect(thumbBounds([50], 0, options)).toEqual({ min: 0, max: 100 });
        expect(moveThumb([20, 80], 0, 95, options)).toEqual([70, 80]);
        expect(moveThumb([20, 80], 1, 3, options)).toEqual([20, 30]);
        expect(moveThumb([20, 80], 1, 95.4, options)).toEqual([20, 95]);
    });
});

describe("nearestThumb", () => {
    it("is the closest thumb; on a tie, the side the press is on", () => {
        expect(nearestThumb([20, 80], 95)).toBe(1);
        expect(nearestThumb([20, 80], 5)).toBe(0);
        expect(nearestThumb([50, 50], 60)).toBe(1);
        expect(nearestThumb([50, 50], 40)).toBe(0);
        expect(nearestThumb([50], 0)).toBe(0);
    });
});

// Issue #138: the values are `min + n × step` inside `[min, max]`, whatever the decimals of `min`
// and of `step`
describe("a min with more decimals than the step", () => {
    const halves = { min: 0.5, max: 10.5, step: 1 };

    it("snaps to min + n × step, never to the step's own grid", () => {
        expect(snapToStep(1.5, halves)).toBe(1.5);
        expect(snapToStep(3.4, halves)).toBe(3.5);
        expect(snapToStep(0.75, { min: 0.25, max: 5.25, step: 0.5 })).toBe(
            0.75,
        );
    });

    it("stays inside the bounds", () => {
        expect(snapToStep(99, halves)).toBe(10.5);
        expect(snapToStep(-99, halves)).toBe(0.5);
        expect(valueAtFraction(0, halves)).toBe(0.5);
        expect(valueAtFraction(1, halves)).toBe(10.5);
        // a max with decimals of its own is kept as it is
        expect(snapToStep(99, { min: 0, max: 10.75, step: 1 })).toBe(10.75);
    });

    it("moves a thumb and bounds its neighbours on the same grid", () => {
        const options = { ...halves, minStepsBetweenValues: 1 };
        expect(moveThumb([0.5], 0, 3.4, options)).toEqual([3.5]);
        expect(thumbBounds([2.5, 6.5], 0, options)).toEqual({
            min: 0.5,
            max: 5.5,
        });
        expect(thumbBounds([2.5, 6.5], 1, options)).toEqual({
            min: 3.5,
            max: 10.5,
        });
    });
});

describe("a step written with an exponent", () => {
    const tiny = { min: 0, max: 1e-6, step: 1e-7 };

    it("keeps its decimals", () => {
        expect(snapToStep(3e-7, tiny)).toBe(3e-7);
        expect(snapToStep(3.4e-7, tiny)).toBe(3e-7);
        expect(valueAtFraction(0.5, tiny)).toBe(5e-7);
    });

    it("still drops the floating-point noise of a decimal step", () => {
        expect(snapToStep(0.3, { min: 0, max: 1, step: 0.1 })).toBe(0.3);
        expect(snapToStep(0.7, { min: 0.1, max: 1, step: 0.2 })).toBe(0.7);
    });
});
