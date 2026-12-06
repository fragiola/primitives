/**
 * The decimals `value` is written with, exponent notation included (`1e-7` has 7, `2.5e-7` 8):
 * what a sum of such numbers is rounded to, to drop its floating-point noise.
 */
export function decimalsOf(value: number): number {
    if (!Number.isFinite(value)) {
        return 0;
    }
    const text = String(value);
    const exponent = /e-(\d+)$/.exec(text);
    if (exponent !== null) {
        return (
            Number(exponent[1]) +
            (text.split(".")[1]?.split("e")[0] ?? "").length
        );
    }
    return (text.split(".")[1] ?? "").length;
}
