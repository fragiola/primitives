import "@angular/compiler";
import { globSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
    Component,
    Input,
    provideZonelessChangeDetection,
    signal,
} from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
    BrowserTestingModule,
    platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Button } from "@fragiola/primitives-angular/button";
import { ColorSwatch } from "@fragiola/primitives-angular/color-swatch";
import { FieldsetRoot } from "@fragiola/primitives-angular/fieldset";
import { writeHostAttributes } from "@fragiola/primitives-angular/internal";
import { ListboxGroup } from "@fragiola/primitives-angular/listbox";
import { Separator } from "@fragiola/primitives-angular/separator";
import { Toggle } from "@fragiola/primitives-angular/toggle";
import { afterEach, describe, expect, it } from "vitest";

// The directives compiled at run time (JIT): their signal inputs are declared as Angular's JIT
// transform declares them (`tests/toolbar.test.ts`)
const declareSignalInput = Input as unknown as (options: {
    isSignal: true;
    alias: string;
    required: false;
}) => (target: object, key: string) => void;
const inputs: [object, [string, string][]][] = [
    [
        Button.prototype,
        [
            ["disabled", "disabled"],
            ["nativeButton", "nativeButton"],
            ["type", "type"],
        ],
    ],
    [Toggle.prototype, [["nativeButton", "nativeButton"]]],
    [Separator.prototype, [["decorative", "decorative"]]],
    [FieldsetRoot.prototype, [["disabled", "disabled"]]],
    [
        ColorSwatch.prototype,
        [
            ["color", "color"],
            ["ariaLabel", "aria-label"],
        ],
    ],
];
for (const [target, names] of inputs) {
    for (const [name, alias] of names) {
        declareSignalInput({ isSignal: true, alias, required: false })(
            target,
            name,
        );
    }
}

TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
afterEach(() => TestBed.resetTestingModule());

/** Runs the effects, after the observer's records of the last writes. */
async function settle(): Promise<void> {
    await Promise.resolve();
    TestBed.tick();
    await Promise.resolve();
    TestBed.tick();
}

// #158: the consumer's own attribute wins over the part's, static or bound, as in React and Vue
describe("writeHostAttributes", () => {
    function part(
        element: HTMLElement,
        value: () => string | null,
        join = false,
    ) {
        TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection()],
        });
        document.body.append(element);
        TestBed.runInInjectionContext(() =>
            writeHostAttributes(
                element,
                { "aria-describedby": value },
                join ? { join: ["aria-describedby"] } : {},
            ),
        );
    }

    it("writes the part's value while the consumer gives none, and removes it with the value", async () => {
        const element = document.createElement("div");
        const value = signal<string | null>("a");
        part(element, value);
        await settle();
        expect(element.getAttribute("aria-describedby")).toBe("a");
        value.set("b");
        await settle();
        expect(element.getAttribute("aria-describedby")).toBe("b");
        value.set(null);
        await settle();
        expect(element.hasAttribute("aria-describedby")).toBe(false);
        element.remove();
    });

    it("leaves a consumer's value given before or after its first run, and gives the attribute back on null", async () => {
        const element = document.createElement("div");
        // a binding applied before the part's first run
        element.setAttribute("aria-describedby", "own");
        const value = signal<string | null>("a");
        part(element, value);
        await settle();
        expect(element.getAttribute("aria-describedby")).toBe("own");
        value.set("b");
        await settle();
        expect(element.getAttribute("aria-describedby")).toBe("own");
        // the binding changes, then goes back to `null`
        element.setAttribute("aria-describedby", "own-2");
        await settle();
        expect(element.getAttribute("aria-describedby")).toBe("own-2");
        element.removeAttribute("aria-describedby");
        await settle();
        expect(element.getAttribute("aria-describedby")).toBe("b");
        // a binding applied after a part's write
        element.setAttribute("aria-describedby", "own-3");
        value.set("c");
        await settle();
        expect(element.getAttribute("aria-describedby")).toBe("own-3");
        element.remove();
    });

    it("takes a server-written value equal to the part's as its own", async () => {
        const element = document.createElement("div");
        element.setAttribute("aria-describedby", "a");
        const value = signal<string | null>("a");
        part(element, value);
        await settle();
        value.set("b");
        await settle();
        expect(element.getAttribute("aria-describedby")).toBe("b");
        element.remove();
    });

    it("joins an id list: the consumer's, static or bound, then the part's", async () => {
        const element = document.createElement("div");
        const value = signal<string | null>(null);
        part(element, value, true);
        await settle();
        expect(element.hasAttribute("aria-describedby")).toBe(false);
        value.set("tip");
        await settle();
        expect(element.getAttribute("aria-describedby")).toBe("tip");
        element.setAttribute("aria-describedby", "own");
        await settle();
        expect(element.getAttribute("aria-describedby")).toBe("own tip");
        value.set(null);
        await settle();
        expect(element.getAttribute("aria-describedby")).toBe("own");
        element.removeAttribute("aria-describedby");
        value.set("tip");
        await settle();
        expect(element.getAttribute("aria-describedby")).toBe("tip");
        element.remove();
    });
});

@Component({
    selector: "test-consumer-attributes",
    imports: [
        Button,
        Toggle,
        Separator,
        FieldsetRoot,
        ListboxGroup,
        ColorSwatch,
    ],
    template: `
        <button button id="static-type" type="submit">Save</button>
        <button button id="bound-type" [attr.type]="type()">Send</button>
        <span button id="static-role" [nativeButton]="false" role="menuitem">Open</span>
        <span button id="bound-role" [nativeButton]="false" [attr.role]="role()">Close</span>
        <span toggle id="toggle-role" [nativeButton]="false" [attr.role]="role()">Bold</span>
        <div separator id="separator-static" role="presentation"></div>
        <div separator id="separator-bound" [attr.role]="role()"></div>
        <fieldset fieldsetRoot id="fieldset" [attr.aria-labelledby]="labelledBy()"></fieldset>
        <div listboxGroup id="group-static" aria-labelledby="own-heading"></div>
        <div listboxGroup id="group-bound" [attr.aria-labelledby]="labelledBy()"></div>
        <div colorSwatch id="swatch" color="#ff0000" [attr.aria-label]="label()"></div>
    `,
})
class ConsumerAttributes {
    readonly type = signal<string | null>("reset");
    readonly role = signal<string | null>("switch");
    readonly labelledBy = signal<string | null>("heading");
    readonly label = signal<string | null>("Red");
}

describe("the parts' host attributes", () => {
    it("keep the consumer's role, type, aria-label and aria-labelledby, static or bound", async () => {
        TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection()],
        });
        const fixture = TestBed.createComponent(ConsumerAttributes);
        const root = fixture.nativeElement as HTMLElement;
        document.body.append(root);
        await fixture.whenStable();
        await settle();
        const attribute = (id: string, name: string) =>
            root.querySelector(`#${id}`)?.getAttribute(name) ?? null;
        expect(attribute("static-type", "type")).toBe("submit");
        expect(attribute("bound-type", "type")).toBe("reset");
        expect(attribute("static-role", "role")).toBe("menuitem");
        expect(attribute("bound-role", "role")).toBe("switch");
        expect(attribute("toggle-role", "role")).toBe("switch");
        expect(attribute("separator-static", "role")).toBe("presentation");
        expect(attribute("separator-bound", "role")).toBe("switch");
        expect(attribute("fieldset", "aria-labelledby")).toBe("heading");
        expect(attribute("group-static", "aria-labelledby")).toBe(
            "own-heading",
        );
        expect(attribute("group-bound", "aria-labelledby")).toBe("heading");
        expect(attribute("swatch", "aria-label")).toBe("Red");

        // a later change of the binding wins too; one that goes back to `null` gives the
        // attribute back to the part
        const { componentInstance } = fixture;
        componentInstance.type.set("submit");
        componentInstance.role.set(null);
        componentInstance.label.set(null);
        await fixture.whenStable();
        await settle();
        expect(attribute("bound-type", "type")).toBe("submit");
        expect(attribute("bound-role", "role")).toBe("button");
        expect(attribute("toggle-role", "role")).toBe("button");
        expect(attribute("separator-bound", "role")).toBe("separator");
        expect(attribute("swatch", "aria-label")).toBe("rgb(255, 0, 0)");
        root.remove();
    });
});

// #158: a part's `role`, `type` and naming ARIA go through `writeHostAttributes`, never a host
// binding, which Angular applies over the consumer's own binding of the same attribute
describe("the Angular parts", () => {
    it("bind no role, type, aria-label, aria-labelledby or aria-describedby on their host", () => {
        const root = resolve(import.meta.dirname, "..");
        const pattern =
            /"\[attr\.(role|type|aria-label|aria-labelledby|aria-describedby)\]"/g;
        const found = globSync("*/**/*.ts", { cwd: root })
            .filter(
                (file) =>
                    !/^(tests|dist|node_modules)\//.test(file) &&
                    !file.endsWith(".d.ts"),
            )
            .flatMap((file) =>
                [
                    ...readFileSync(`${root}/${file}`, "utf8").matchAll(
                        pattern,
                    ),
                ].map((match) => `${file}: ${match[0]}`),
            );
        expect(found).toEqual([]);
    });
});
