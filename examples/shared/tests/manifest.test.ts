// Adapted from Tree (fragiola/tree, examples/shared/tests/manifest.test.ts), same author and
// licence.
import {
    mkdirSync,
    mkdtempSync,
    readFileSync,
    rmSync,
    writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
    collectFiles,
    examplesApp,
    fileOf,
    importsOf,
} from "../scripts/examples-lib.ts";
import { loadersSource } from "../scripts/generate.ts";
import { buildManifest } from "../scripts/manifest.ts";
import {
    ENTRY_FILES,
    FRAMEWORKS,
    PRIMITIVES_PACKAGES,
    ROUTER_PACKAGES,
    TOOLKIT_PACKAGE,
} from "../src/framework.ts";

// A framework's manifest (contract §5.3): every example with its files, entry first, its own
// files then the recipes it imports (shown as `_recipes/`), stored once, verbatim.

/** The recipes an example imports besides its own component's (the picker's calendar). */
const MORE_RECIPES: Record<string, readonly string[]> = {
    // built on Dialog's and Menu's recipes, as the components are on their parts
    "alert-dialog": ["_recipes/dialog.ts"],
    "context-menu": ["_recipes/menu.ts"],
    drawer: ["_recipes/dialog.ts"],
    "drawer-side-panel": ["_recipes/dialog.ts"],
    "navigation-menu": ["_recipes/popover.ts"],
    "date-picker": ["_recipes/calendar.ts", "_recipes/field.ts"],
    // the date and time fields' Field (TimeField's own recipe is DateField's)
    "date-field": ["_recipes/field.ts"],
    "time-field": ["_recipes/field.ts"],
    // the range's Field; the typed picker's segments, popup, calendar and Field (Epic #76)
    "date-range-field": ["_recipes/field.ts"],
    "date-picker-input": [
        "_recipes/calendar.ts",
        "_recipes/date-field.ts",
        "_recipes/field.ts",
    ],
    // the calendar variants (Epic #79): a preset's picker and calendar, a month or year
    // picker's popup, the calendar's root and buttons, its Field
    "calendar-preset": ["_recipes/date-picker.ts"],
    "month-picker": [
        "_recipes/calendar.ts",
        "_recipes/date-picker.ts",
        "_recipes/field.ts",
    ],
    "year-range-picker": ["_recipes/calendar.ts", "_recipes/date-picker.ts"],
    // calendar systems and time zones (Epic #82): the Persian calendar's DateField and its Field,
    // the zoned DateField's Field
    "calendar-system": ["_recipes/date-field.ts", "_recipes/field.ts"],
    "date-field-time-zone": ["_recipes/field.ts"],
    // the HSL editor (Epic #99): the wheel, the slider and the field beside the area's recipe
    "color-editor": [
        "_recipes/color-field.ts",
        "_recipes/color-slider.ts",
        "_recipes/color-wheel.ts",
    ],
    // the theme color picker (Epic #101): its popup and every control bound to the picker
    "color-picker": [
        "_recipes/color-area.ts",
        "_recipes/color-field.ts",
        "_recipes/color-picker-popover.ts",
        "_recipes/color-slider.ts",
        "_recipes/color-swatch-picker.ts",
        "_recipes/color-swatch.ts",
    ],
    // the command menu's Dialog (Epic #104); the place picker's Field
    command: ["_recipes/dialog.ts"],
    "cascade-select": ["_recipes/field.ts"],
    // the attachments field's Field (Epic #106)
    "file-upload": ["_recipes/field.ts"],
    fieldset: ["_recipes/checkbox.ts", "_recipes/field.ts"],
    form: ["_recipes/field.ts"],
    // the toggles of a ToggleGroup, the ToggleGroups of a Toolbar, the menus of a Menubar
    "toggle-group": ["_recipes/toggle.ts"],
    toolbar: ["_recipes/toggle-group.ts", "_recipes/toggle.ts"],
    menubar: ["_recipes/menu.ts"],
    // the Label that names the field (Label has no example of its own: these show it)
    // the transfer list's move buttons
    listbox: ["_recipes/button.ts"],
    "number-field": ["_recipes/label.ts"],
    "otp-field": ["_recipes/label.ts"],
    "radio-group": [
        "_recipes/button.ts",
        "_recipes/field.ts",
        "_recipes/form.ts",
        "_recipes/switch.ts",
    ],
};

/** The examples that show a component under another id (a second Menu example). */
const RECIPE_OF: Record<string, string> = {
    "carousel-tabbed": "carousel",
    "color-editor": "color-area",
    "menu-view-options": "menu",
    "drawer-side-panel": "drawer",
    "toast-promise": "toast",
    // TimeField is built on DateField's parts: DateField's recipe styles it
    "time-field": "date-field",
    // DateRangeField's recipe is in DateField's file; the typed picker's in DatePicker's
    "date-range-field": "date-field",
    "date-picker-input": "date-picker",
    // a MultipleCalendar has the Calendar's parts, a preset's recipe is in the Calendar's file,
    // the month and year pickers' grids are the MonthCalendar's
    "multiple-calendar": "calendar",
    "calendar-preset": "calendar",
    "month-picker": "month-calendar",
    "year-range-picker": "month-calendar",
    // a Calendar in a calendar system; a DateField in a time zone
    "calendar-system": "calendar",
    "date-field-time-zone": "date-field",
    // a virtual part is its component's part: its component's recipe styles it
    "select-virtual": "select",
    "combobox-virtual": "combobox",
    // a second FileUpload example (Epic #106)
    "file-upload-avatar": "file-upload",
};

/**
 * The examples whose recipes need none of the recipes' shared pieces (no focusable part, or a
 * focus ring of their own: the tags).
 */
const WITHOUT_SHARED: ReadonlySet<string> = new Set([
    "aspect-ratio",
    "avatar",
    "meter",
    "tag-group",
]);

/**
 * The examples that compose several components and have no recipe of their own: every recipe they
 * import.
 */
const COMPOSED: Record<string, readonly string[]> = {
    showcase: [
        "_recipes/accordion.ts",
        "_recipes/avatar.ts",
        "_recipes/calendar.ts",
        "_recipes/checkbox.ts",
        "_recipes/collapsible.ts",
        "_recipes/dialog.ts",
        "_recipes/field.ts",
        "_recipes/label.ts",
        "_recipes/menu.ts",
        "_recipes/meter.ts",
        "_recipes/number-field.ts",
        "_recipes/otp-field.ts",
        "_recipes/pagination.ts",
        "_recipes/password-input.ts",
        "_recipes/progress.ts",
        "_recipes/radio-group.ts",
        "_recipes/rating.ts",
        "_recipes/segmented-control.ts",
        "_recipes/select.ts",
        "_recipes/slider.ts",
        "_recipes/switch.ts",
        "_recipes/tabs.ts",
        "_recipes/tags-input.ts",
        "_recipes/toggle-group.ts",
        "_recipes/toggle.ts",
        "_recipes/tooltip.ts",
    ],
};

/** The examples whose frame grows with their content (`layout: "flow"`). */
const FLOW: ReadonlySet<string> = new Set(["showcase"]);

/** The examples that render their links through the framework's router, so they install it too. */
const ROUTER_EXAMPLES: ReadonlySet<string> = new Set(["link", "breadcrumbs"]);

/** The examples that import a toolkit entry themselves, so they install the toolkit too. */
const TOOLKIT_EXAMPLES: ReadonlySet<string> = new Set([
    "calendar-system",
    "date-field-time-zone",
    "color-editor",
    "color-picker",
]);

describe("the manifest", () => {
    for (const framework of FRAMEWORKS) {
        it(`of ${framework} lists every example with the files it is made of`, async () => {
            const app = examplesApp(framework);
            const manifest = await buildManifest(app);
            expect(manifest.examples.map((example) => example.id)).toEqual([
                "showcase",
                "dialog",
                "popover",
                "tooltip",
                "menu",
                "alert-dialog",
                "menu-view-options",
                "context-menu",
                "drawer",
                "drawer-side-panel",
                "menubar",
                "hover-card",
                "toast",
                "toast-promise",
                "command",
                "tabs",
                "navigation-menu",
                "pagination",
                "link",
                "breadcrumbs",
                "steps",
                "collapsible",
                "accordion",
                "field",
                "checkbox",
                "slider",
                "select",
                "combobox",
                "autocomplete",
                "listbox",
                "select-virtual",
                "combobox-virtual",
                "fieldset",
                "form",
                "radio-group",
                "switch",
                "button",
                "toggle",
                "toggle-group",
                "toolbar",
                "number-field",
                "otp-field",
                "tag-group",
                "tags-input",
                "segmented-control",
                "rating",
                "password-input",
                "search-field",
                "editable",
                "color-editor",
                "color-picker",
                "cascade-select",
                "file-upload",
                "file-upload-avatar",
                "date-picker",
                "calendar",
                "date-field",
                "time-field",
                "date-range-field",
                "date-picker-input",
                "multiple-calendar",
                "calendar-preset",
                "month-picker",
                "year-range-picker",
                "calendar-system",
                "date-field-time-zone",
                "progress",
                "meter",
                "avatar",
                "separator",
                "scroll-area",
                "aspect-ratio",
                "clipboard",
                "carousel",
                "carousel-tabbed",
            ]);
            for (const example of manifest.examples) {
                const entry = ENTRY_FILES[framework];
                expect(example.files).toEqual([
                    `${example.id}/${entry}`,
                    `${example.id}/styles.ts`,
                    // its component's recipe and the recipes' shared files, in name order
                    ...[
                        ...(COMPOSED[example.id] ?? [
                            `_recipes/${RECIPE_OF[example.id] ?? example.id}.ts`,
                        ]),
                        ...(MORE_RECIPES[example.id] ?? []),
                        "_recipes/recipe.ts",
                        ...(WITHOUT_SHARED.has(example.id)
                            ? []
                            : ["_recipes/shared.ts"]),
                    ].sort(),
                ]);
                expect(example.packages).toEqual([
                    PRIMITIVES_PACKAGES[framework],
                    // a calendar system or a time zone it injects: the toolkit too
                    ...(TOOLKIT_EXAMPLES.has(example.id)
                        ? [TOOLKIT_PACKAGE]
                        : []),
                    // its links rendered through the router: the router too
                    ...(ROUTER_EXAMPLES.has(example.id)
                        ? [ROUTER_PACKAGES[framework]]
                        : []),
                ]);
                expect(example.registry).toEqual([]);
                expect(example.layout).toBe(
                    FLOW.has(example.id) ? "flow" : "fill",
                );
                expect(example.height).toBeGreaterThan(0);
                for (const file of example.files) {
                    expect(manifest.files[file]?.content).toBe(
                        readFileSync(fileOf(app, file), "utf-8"),
                    );
                }
            }
            // used by both examples: shared
            expect(manifest.files["_recipes/shared.ts"]?.shared).toBe(true);
            expect(manifest.files["dialog/styles.ts"]?.shared).toBeUndefined();
            expect(
                manifest.files[`dialog/${ENTRY_FILES[framework]}`]?.lang,
            ).toBe(ENTRY_FILES[framework].split(".").pop());
        });
    }

    it("refuses an import that leaves the examples, or does not resolve", () => {
        const root = mkdtempSync(join(tmpdir(), "examples-react-"));
        try {
            const app = examplesApp("react", root);
            mkdirSync(join(app.examplesDir, "leaves"), { recursive: true });
            mkdirSync(join(app.examplesDir, "broken"), { recursive: true });
            writeFileSync(join(app.src, "outside.ts"), "export const x = 1;\n");
            writeFileSync(
                join(app.examplesDir, "leaves", "index.tsx"),
                'import { x } from "../../outside.ts";\n',
            );
            writeFileSync(
                join(app.examplesDir, "broken", "index.tsx"),
                'import { y } from "./nope.ts";\n',
            );
            expect(() => collectFiles(app, "leaves")).toThrow(
                /leaves src\/examples/,
            );
            expect(() => collectFiles(app, "broken")).toThrow(
                /cannot resolve "\.\/nope\.ts"/,
            );
        } finally {
            rmSync(root, { recursive: true, force: true });
        }
    });

    it("reads static, re-exported and dynamic imports, not strings", () => {
        expect(
            importsOf(
                [
                    'import { a } from "./a.ts";',
                    'export { b } from "./b.ts";',
                    'import type { C } from "c";',
                    'const d = import("./d.ts");',
                    "const text = \"import x from 'nope'\";",
                ].join("\n"),
            ),
        ).toEqual(["./a.ts", "./b.ts", "c", "./d.ts"]);
    });
});

describe("the loaders", () => {
    it("import each example's entry lazily, with its layout", async () => {
        const source = loadersSource("vue", [
            {
                id: "dialog",
                files: [],
                meta: {
                    title: "t",
                    description: "d",
                    category: "overlays",
                    order: 1,
                    features: [],
                },
            },
        ]);
        expect(source).toContain('import type { Component } from "vue";');
        expect(source).toContain(
            'load: () => import("../examples/dialog/index.vue")',
        );
        expect(source).toContain('layout: "fill"');
    });
});
