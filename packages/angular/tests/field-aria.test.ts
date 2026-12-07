import "@angular/compiler";
import { provideZonelessChangeDetection, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
    BrowserTestingModule,
    platformBrowserTesting,
} from "@angular/platform-browser/testing";
import {
    type FieldControlBinding,
    writeFieldAria,
} from "@fragiola/primitives-angular/field";
import { afterEach, describe, expect, it } from "vitest";

TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
afterEach(() => TestBed.resetTestingModule());

/** Runs the effects, after the observer's records of the last writes. */
async function settle(): Promise<void> {
    await Promise.resolve();
    TestBed.tick();
    await Promise.resolve();
    TestBed.tick();
}

// writeFieldAria reads only `inField` of the binding
const IN_FIELD = { inField: true } as FieldControlBinding;

/** A control's element inside a field labelled by `label`, written by writeFieldAria. */
function control(element = document.createElement("input")) {
    TestBed.configureTestingModule({
        providers: [provideZonelessChangeDetection()],
    });
    document.body.append(element);
    const label = signal<string | null>("label-1");
    TestBed.runInInjectionContext(() =>
        writeFieldAria(IN_FIELD, element, {
            "aria-labelledby": label,
        }),
    );
    return { element, label };
}

// #156, spec/field.md "Integration contract" item 1: the consumer's own attribute wins over the
// field's, static or bound, as in React and Vue
describe("writeFieldAria", () => {
    it("writes the field's value while the consumer gives none", async () => {
        const { element, label } = control();
        await settle();
        expect(element.getAttribute("aria-labelledby")).toBe("label-1");
        label.set("label-2");
        await settle();
        expect(element.getAttribute("aria-labelledby")).toBe("label-2");
        label.set(null);
        await settle();
        expect(element.hasAttribute("aria-labelledby")).toBe(false);
        element.remove();
    });

    it("leaves a consumer's bound attribute, applied after its first run and changed later", async () => {
        const { element, label } = control();
        await settle();
        // a `[attr.aria-labelledby]` binding, applied after the directive's first effect run
        element.setAttribute("aria-labelledby", "own");
        await settle();
        expect(element.getAttribute("aria-labelledby")).toBe("own");
        label.set("label-2");
        await settle();
        expect(element.getAttribute("aria-labelledby")).toBe("own");
        element.setAttribute("aria-labelledby", "own-2");
        await settle();
        expect(element.getAttribute("aria-labelledby")).toBe("own-2");
        // the binding goes back to `null`: the field's value returns
        element.removeAttribute("aria-labelledby");
        await settle();
        expect(element.getAttribute("aria-labelledby")).toBe("label-2");
        element.remove();
    });

    it("takes a server-written value equal to the field's as its own", async () => {
        const element = document.createElement("input");
        // a server render wrote the field's label id
        element.setAttribute("aria-labelledby", "label-1");
        const { label } = control(element);
        await settle();
        expect(element.getAttribute("aria-labelledby")).toBe("label-1");
        label.set("label-2");
        await settle();
        expect(element.getAttribute("aria-labelledby")).toBe("label-2");
        element.remove();
    });
});
