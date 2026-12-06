import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { type Component, h } from "vue";
import * as primitives from "../src/index.ts";

/** Every component the package exports, by its public name (`Dialog.Root`, `DirectionProvider`). */
function exportedComponents(): [string, Component][] {
    const isComponent = (value: unknown): value is Component =>
        typeof value === "object" && value !== null && "setup" in value;
    return Object.entries(primitives).flatMap(([name, value]) => {
        if (isComponent(value)) {
            return [[name, value] as [string, Component]];
        }
        if (typeof value !== "object" || value === null) {
            return [];
        }
        return Object.entries(value)
            .filter((entry): entry is [string, Component] =>
                isComponent(entry[1]),
            )
            .map(([part, component]): [string, Component] => [
                `${name}.${part}`,
                component,
            ]);
    });
}

/** The parts the spec says render no element, mountable without an enclosing Root. */
const ELEMENT_LESS_ROOTS: [string, Component][] = [
    ["Dialog.Root", primitives.Dialog.Root],
    ["AlertDialog.Root", primitives.AlertDialog.Root],
    ["Drawer.Root", primitives.Drawer.Root],
    ["Popover.Root", primitives.Popover.Root],
    ["HoverCard.Root", primitives.HoverCard.Root],
    ["Tooltip.Provider", primitives.Tooltip.Provider],
    ["Tooltip.Root", primitives.Tooltip.Root],
    ["Menu.Root", primitives.Menu.Root],
    ["ContextMenu.Root", primitives.ContextMenu.Root],
    ["Toast.Provider", primitives.Toast.Provider],
    ["Autocomplete.Root", primitives.Autocomplete.Root],
    ["Combobox.Root", primitives.Combobox.Root],
    ["Select.Root", primitives.Select.Root],
    ["CascadeSelect.Root", primitives.CascadeSelect.Root],
    ["DatePicker.Root", primitives.DatePicker.Root],
    ["MonthPicker.Root", primitives.MonthPicker.Root],
    ["DirectionProvider", primitives.DirectionProvider],
];

afterEach(() => {
    vi.restoreAllMocks();
});

describe("parts that render no element (spec/README.md, API mapping)", () => {
    it("every exported component declares inheritAttrs: false (element parts merge the attributes themselves, element-less parts drop them)", () => {
        const components = exportedComponents();
        expect(components.length).toBeGreaterThan(400);
        const inheriting = components
            .filter(
                ([, component]) =>
                    (component as { inheritAttrs?: boolean }).inheritAttrs !==
                    false,
            )
            .map(([name]) => name);
        expect(inheriting).toEqual([]);
    });

    it.each(ELEMENT_LESS_ROOTS)(
        "%s: its attributes do not reach its single child element",
        (_, Part) => {
            // a compiled slot (`_: 1`) that returns one vnode: the Root's render returns that element,
            // which Vue's fallthrough would give the Root's attributes
            const wrapper = mount({
                render: () =>
                    h(
                        Part,
                        { "data-slot": "root", class: "root" },
                        {
                            default: () => h("div", { "data-slot": "child" }),
                            _: 1,
                        },
                    ),
            });
            const child = wrapper.get("div");
            expect(child.attributes("data-slot")).toBe("child");
            expect(child.classes()).not.toContain("root");
            wrapper.unmount();
        },
    );

    it.each(ELEMENT_LESS_ROOTS)(
        "%s: several children with attributes give no warning",
        (_, Part) => {
            const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
            const wrapper = mount(Part, {
                attrs: { "data-slot": "root" },
                slots: { default: () => [h("span"), h("span")] },
            });
            expect(
                warn.mock.calls.filter((call) =>
                    String(call[0]).includes("Extraneous non-props attributes"),
                ),
            ).toEqual([]);
            wrapper.unmount();
        },
    );
});
