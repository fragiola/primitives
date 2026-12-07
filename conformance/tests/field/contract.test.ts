import { expect, type Locator, type Page, test } from "@playwright/test";
import { expectNoFalseStates, part, parts } from "../../src/contract.ts";
import { resetForm } from "../../src/form.ts";
import { openScenario } from "../../src/scenario.ts";

// spec/field.md: anatomy, state attributes, ARIA wiring, the integration contract
const FIELD_STATES = [
    "invalid",
    "valid",
    "dirty",
    "touched",
    "filled",
    "focused",
    "disabled",
] as const;

/** The field states present on an element, in the spec's order. */
async function fieldStates(locator: Locator): Promise<string[]> {
    return locator.evaluate(
        (element, names) =>
            names.filter((name) => element.hasAttribute(`data-${name}`)),
        [...FIELD_STATES],
    );
}

/** Every field part of the field with this root, and its control, carry `states`. */
async function expectStates(
    elements: readonly Locator[],
    states: readonly string[],
): Promise<void> {
    for (const element of elements) {
        await expect.poll(() => fieldStates(element)).toEqual([...states]);
    }
}

/** Each element has every state of `present` and none of `absent`. */
async function expectHas(
    elements: readonly Locator[],
    present: readonly string[],
    absent: readonly string[],
): Promise<void> {
    for (const element of elements) {
        await expect
            .poll(async () => {
                const states = await fieldStates(element);
                return (
                    present.every((name) => states.includes(name)) &&
                    absent.every((name) => !states.includes(name))
                );
            })
            .toBe(true);
    }
}

const roots = (page: Page) => part(page, "field", "root");

test("field / basic: parts, ids and the ARIA wiring", async ({ page }) => {
    await openScenario(page, "/field/basic");
    await expect(roots(page)).toHaveCount(2);
    const field = roots(page).nth(0);
    const label = part(field, "field", "label");
    const control = part(field, "field", "control");
    const description = part(field, "field", "description");
    await expect(label).toHaveJSProperty("tagName", "LABEL");
    await expect(control).toHaveJSProperty("tagName", "INPUT");
    await expect(description).toHaveJSProperty("tagName", "P");
    await expect(part(field, "field", "error")).toHaveCount(0);

    const controlId = await control.getAttribute("id");
    const labelId = await label.getAttribute("id");
    const descriptionId = await description.getAttribute("id");
    expect(controlId).toBeTruthy();
    expect(labelId).toBeTruthy();
    expect(descriptionId).toBeTruthy();
    await expect(label).toHaveAttribute("for", controlId as string);
    await expect(control).toHaveAttribute("aria-labelledby", labelId as string);
    await expect(control).toHaveAttribute(
        "aria-describedby",
        descriptionId as string,
    );
    await expect(control).toHaveAttribute("name", "email");
    await expect(control).not.toHaveAttribute("aria-invalid");

    await page.getByRole("button", { name: "Submit" }).click();
    const error = part(field, "field", "error");
    await expect(error).toHaveCount(1);
    await expect(error).toHaveJSProperty("tagName", "DIV");
    const errorId = await error.getAttribute("id");
    expect(errorId).toBeTruthy();
    await expect(control).toHaveAttribute(
        "aria-describedby",
        `${descriptionId} ${errorId}`,
    );
    await expect(control).toHaveAttribute("aria-invalid", "true");
    await expectNoFalseStates(parts(page, "field"));
});

test("field / basic: the field states on every part", async ({ page }) => {
    await openScenario(page, "/field/basic");
    const field = roots(page).nth(0);
    const control = part(field, "field", "control");
    const fieldParts = [
        field,
        part(field, "field", "label"),
        control,
        part(field, "field", "description"),
    ];
    await expectStates(fieldParts, []);

    await control.focus();
    await expectStates(fieldParts, ["focused"]);
    await page.keyboard.type("a");
    await expectStates(fieldParts, ["dirty", "filled", "focused"]);
    await page.keyboard.press("Backspace");
    await expectStates(fieldParts, ["focused"]);
    await page.keyboard.press("Tab");
    await expectStates(fieldParts, ["touched"]);

    await page.getByRole("button", { name: "Submit" }).click();
    await expectStates(
        [...fieldParts, part(field, "field", "error")],
        ["invalid", "touched", "focused"],
    );
    await control.fill("ada@example.com");
    await expectStates(fieldParts, [
        "valid",
        "dirty",
        "touched",
        "filled",
        "focused",
    ]);
    await expectNoFalseStates(parts(page, "field"));
});

test("field / basic: a disabled field", async ({ page }) => {
    await openScenario(page, "/field/basic");
    const field = roots(page).nth(1);
    const control = part(field, "field", "control");
    await expect(control).toBeDisabled();
    await expect(control).toHaveAttribute("name", "nickname");
    // the consumer's own aria-labelledby wins over the field's label (bound in Angular's fixture)
    await expect(part(field, "field", "label")).toHaveAttribute(
        "id",
        "nickname-label",
    );
    await expect(control).toHaveAttribute(
        "aria-labelledby",
        "nickname-label nickname-description",
    );
    await expect(control).toHaveAccessibleName(
        "Nickname Shown on your profile.",
    );
    await expectStates(
        [
            field,
            part(field, "field", "label"),
            control,
            part(field, "field", "description"),
        ],
        ["disabled"],
    );
});

test("field / validation: several messages render as a list", async ({
    page,
}) => {
    await openScenario(page, "/field/validation");
    const password = page.getByRole("textbox", { name: "Password" });
    await password.fill("abc");
    await page.keyboard.press("Tab");
    const field = roots(page).filter({ has: password });
    const error = part(field, "field", "error");
    await expect(error.locator("ul > li")).toHaveCount(2);
    await expectStates(
        [field, error],
        ["invalid", "dirty", "touched", "filled"],
    );
    await expectNoFalseStates(parts(page, "field"));
});

test("field / controls: the integrated controls take the field's ids, name and states", async ({
    page,
}) => {
    await openScenario(page, "/field/controls");
    await expect(roots(page)).toHaveCount(3);

    const [terms, fruit, volume] = [0, 1, 2].map((index) =>
        roots(page).nth(index),
    ) as [Locator, Locator, Locator];

    const checkbox = part(terms, "checkbox", "root");
    const termsLabel = part(terms, "field", "label");
    await expect(termsLabel).toHaveAttribute(
        "for",
        (await checkbox.getAttribute("id")) as string,
    );
    await expect(checkbox).toHaveAttribute(
        "aria-labelledby",
        (await termsLabel.getAttribute("id")) as string,
    );
    await expect(part(terms, "checkbox", "input")).toHaveAttribute(
        "name",
        "terms",
    );

    const trigger = part(fruit, "select", "trigger");
    const fruitLabel = part(fruit, "field", "label");
    await expect(fruitLabel).toHaveAttribute(
        "for",
        (await trigger.getAttribute("id")) as string,
    );
    await expect(trigger).toHaveAttribute(
        "aria-labelledby",
        (await fruitLabel.getAttribute("id")) as string,
    );
    await expect(part(fruit, "select", "input")).toHaveAttribute(
        "name",
        "fruit",
    );

    const slider = part(volume, "slider", "root");
    const thumb = part(volume, "slider", "thumb");
    const volumeLabel = part(volume, "field", "label");
    const volumeLabelId = (await volumeLabel.getAttribute("id")) as string;
    await expect(volumeLabel).not.toHaveAttribute("for");
    await expect(slider).toHaveAttribute("aria-labelledby", volumeLabelId);
    await expect(thumb).toHaveAttribute("aria-labelledby", volumeLabelId);
    await expect(thumb).toHaveAttribute(
        "aria-describedby",
        (await part(volume, "field", "description").getAttribute(
            "id",
        )) as string,
    );
    await expect(part(volume, "slider", "input")).toHaveAttribute(
        "name",
        "volume",
    );

    await expectStates([checkbox, trigger], []);
    await expectStates([slider], ["filled"]);

    await page.getByRole("button", { name: "Submit" }).click();
    // which control the failed submission focuses last is not part of the contract
    await expectHas([terms, checkbox, fruit, trigger], ["invalid"], ["valid"]);
    await expectHas([volume, slider], ["valid", "filled"], ["invalid"]);

    await checkbox.click();
    await expectHas(
        [terms, checkbox],
        ["valid", "dirty", "filled", "focused"],
        ["invalid"],
    );
    await thumb.focus();
    await expectHas([terms, checkbox], ["touched"], ["focused"]);
    await expectHas([volume, slider], ["focused"], ["dirty"]);
    await page.keyboard.press("ArrowRight");
    await expectHas([volume, slider], ["dirty", "filled", "focused"], []);
    await expectNoFalseStates(
        page.locator(
            '[data-primitives-part^="field-"], [data-primitives-part^="checkbox-"], [data-primitives-part^="select-"], [data-primitives-part^="slider-"]',
        ),
    );

    // a form reset returns the values to their defaults, not the fields' states (spec/field.md,
    // check 6): still dirty and touched, only `filled` follows the value
    await resetForm(page);
    await expect(checkbox).toHaveAttribute("aria-checked", "false");
    await expect(thumb).toHaveAttribute("aria-valuenow", "50");
    await expectHas(
        [terms, checkbox],
        ["valid", "dirty", "touched"],
        ["invalid", "filled"],
    );
    await expectHas([volume, slider], ["dirty", "filled"], []);
});

test("field / more-controls: the group and the pickers take the field's ids, name and states", async ({
    page,
}) => {
    await openScenario(page, "/field/more-controls", { today: true });
    await expect(roots(page)).toHaveCount(3);
    const [toppings, arrival, stay] = [0, 1, 2].map((index) =>
        roots(page).nth(index),
    ) as [Locator, Locator, Locator];

    // the group is the field's control: named and described, no `for` on a group
    const group = part(toppings, "checkbox-group", "root");
    const toppingsLabel = part(toppings, "field", "label");
    await expect(toppingsLabel).not.toHaveAttribute("for");
    await expect(group).toHaveAttribute(
        "aria-labelledby",
        (await toppingsLabel.getAttribute("id")) as string,
    );
    await expect(group).toHaveAttribute(
        "aria-describedby",
        (await part(toppings, "field", "description").getAttribute(
            "id",
        )) as string,
    );
    // its checkboxes take the field's name, each with its own value, and stay unlabelled by it
    const inputs = part(toppings, "checkbox", "input");
    await expect(inputs).toHaveCount(3);
    for (const index of [0, 1, 2]) {
        await expect(inputs.nth(index)).toHaveAttribute("name", "toppings");
        await expect(
            part(toppings, "checkbox", "root").nth(index),
        ).not.toHaveAttribute("aria-labelledby");
    }

    for (const [field, component, id] of [
        [arrival, "date-picker", "arrival-trigger"],
        [stay, "date-range-picker", "stay-trigger"],
    ] as const) {
        const trigger = part(field, component, "trigger");
        const label = part(field, "field", "label");
        // the trigger keeps the consumer's id (static, or bound in Angular's fixture), and the
        // label points at it
        await expect(trigger).toHaveAttribute("id", id);
        await expect(label).toHaveAttribute("for", id);
        // the label, then the trigger's own content (WCAG 2.5.3: its text stays in its name)
        await expect(trigger).toHaveAttribute(
            "aria-labelledby",
            `${await label.getAttribute("id")} ${id}`,
        );
        const input = part(field, component, "input");
        await expect(input).toHaveAttribute(
            "name",
            component === "date-picker" ? "arrival" : "stay",
        );
        await expect(input).toHaveAttribute("required", "");
        await expect(trigger).toHaveAttribute("data-required", "");
    }

    await expectStates([group], []);
    await page.getByRole("button", { name: "Submit" }).click();
    await expectHas(
        [toppings, group, arrival, part(arrival, "date-picker", "trigger")],
        ["invalid"],
        ["valid"],
    );
    await page.getByRole("checkbox", { name: "Ham", exact: true }).click();
    await expectHas(
        [toppings, group],
        ["valid", "dirty", "filled", "focused"],
        ["invalid"],
    );
    await expectNoFalseStates(
        page.locator(
            '[data-primitives-part^="field-"], [data-primitives-part^="checkbox-"], [data-primitives-part^="date-"]',
        ),
    );
});

test("field / settings: the radio group and the switch take the field's ids, name and states", async ({
    page,
}) => {
    await openScenario(page, "/field/settings");
    await expect(roots(page)).toHaveCount(2);
    const [contact, alerts] = [0, 1].map((index) => roots(page).nth(index)) as [
        Locator,
        Locator,
    ];

    // the group is the field's control: named and described, no `for` on a group
    const group = part(contact, "radio-group", "root");
    const contactLabel = part(contact, "field", "label");
    await expect(contactLabel).not.toHaveAttribute("for");
    await expect(group).toHaveAttribute(
        "aria-labelledby",
        (await contactLabel.getAttribute("id")) as string,
    );
    await expect(group).toHaveAttribute(
        "aria-describedby",
        (await part(contact, "field", "description").getAttribute(
            "id",
        )) as string,
    );
    // its radios take the field's name, each with its own value, and stay unlabelled by it
    const inputs = part(contact, "radio", "input");
    await expect(inputs).toHaveCount(2);
    for (const index of [0, 1]) {
        await expect(inputs.nth(index)).toHaveAttribute("name", "contact");
        await expect(inputs.nth(index)).toHaveAttribute("required", "");
        await expect(
            part(contact, "radio", "root").nth(index),
        ).not.toHaveAttribute("aria-labelledby");
    }

    // the switch is labelable: the label points at it
    const root = part(alerts, "switch", "root");
    const alertsLabel = part(alerts, "field", "label");
    await expect(alertsLabel).toHaveAttribute(
        "for",
        (await root.getAttribute("id")) as string,
    );
    await expect(root).toHaveAttribute(
        "aria-labelledby",
        (await alertsLabel.getAttribute("id")) as string,
    );
    await expect(part(alerts, "switch", "input")).toHaveAttribute(
        "name",
        "alerts",
    );
    await expect(part(alerts, "switch", "unchecked-input")).toHaveAttribute(
        "name",
        "alerts",
    );

    await expectStates([group, root], []);
    await page.getByRole("button", { name: "Submit" }).click();
    await expectHas([contact, group], ["invalid"], ["valid"]);
    await page.getByRole("radio", { name: "Phone", exact: true }).click();
    await expectHas(
        [contact, group],
        ["valid", "dirty", "filled", "focused"],
        ["invalid"],
    );
    await page.getByRole("switch", { name: "Email alerts" }).click();
    await expectHas([alerts, root], ["dirty", "filled", "focused"], []);
    // focus left the group: touched
    await expectHas([contact, group], ["touched"], ["focused"]);
    await resetForm(page);
    await expect(part(alerts, "switch", "unchecked-input")).toHaveCount(1);
    await expectNoFalseStates(
        page.locator(
            '[data-primitives-part^="field-"], [data-primitives-part^="radio"], [data-primitives-part^="switch-"]',
        ),
    );
});
