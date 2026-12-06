import { expect, type FrameLocator, type Page, test } from "@playwright/test";
import {
    axeViolations,
    collectErrors,
    EMBED_BASE,
    openHosted,
    part,
    promoted,
    requireExamples,
} from "../helpers.ts";

// showcase: seven cards that compose the primitives. First row: a calendar; a form of a text
// field, a select, a number field, a slider and a switch; tabs over a progress bar, a toggle group
// and avatars, with a menu, a tooltip and a modal dialog; a radio group and a checkbox. Second
// row: a password input and a one-time code; an accordion and its pager; a rating, a tags input,
// a segmented control, a meter and a collapsible. It is taller than fragiola.com's live preview
// on purpose: the preview's stage scrolls it (Epic #151). Each component's behaviour has its own
// spec: this one checks that they work side by side on one page. Today is fixed at Friday
// 2026-11-20, as in the conformance suite.

const TODAY = new Date(2026, 10, 20, 10, 0, 0);
const fullDate = (day: number) =>
    new Intl.DateTimeFormat("en-US", { dateStyle: "full" }).format(
        new Date(2026, 10, day),
    );
const cell = (frame: FrameLocator | Page, day: number) =>
    frame.getByRole("gridcell", { name: fullDate(day), exact: true });

test.beforeEach(async ({ page }) => {
    await page.clock.setFixedTime(TODAY);
});

test("shows the seven cards, each with its primitives", async ({ page }) => {
    const errors = collectErrors(page);
    const frame = await openHosted(page, { id: "showcase" });
    for (const name of [
        "Launch date",
        "New workspace",
        "Team",
        "Notifications",
        "Sign in",
        "Questions",
        "Feedback",
    ]) {
        await expect(frame.getByRole("region", { name })).toBeVisible();
    }
    for (const name of [
        "calendar-root",
        "field-control",
        "select-trigger",
        "number-field-input",
        "slider-thumb",
        "switch-root",
        "tabs-tab",
        "progress-root",
        "toggle-group-root",
        "menu-trigger",
        "tooltip-trigger",
        "dialog-trigger",
        "radio-root",
        "checkbox-root",
        "password-input-input",
        "otp-field-input",
        "accordion-trigger",
        "pagination-item",
        "rating-item",
        "tags-input-input",
        "segmented-control-item",
        "meter-root",
        "collapsible-trigger",
    ]) {
        await expect(frame.locator(part(name)).first()).toBeVisible();
    }
    expect(errors).toEqual([]);
});

test("the calendar chooses a day, by pointer and by keyboard", async ({
    page,
}) => {
    const frame = await openHosted(page, { id: "showcase" });
    await expect(
        frame.getByRole("grid", { name: "November 2026" }),
    ).toBeVisible();
    await expect(frame.getByText("Choose a day.")).toBeVisible();
    await cell(frame, 24).click();
    await expect(cell(frame, 24)).toHaveAttribute("data-selected", "");
    await expect(frame.getByText("Launching Nov 24, 2026")).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Enter");
    await expect(frame.getByText("Launching Nov 25, 2026")).toBeVisible();
    await frame.getByRole("button", { name: "Next month" }).click();
    await expect(
        frame.getByRole("grid", { name: "December 2026" }),
    ).toBeVisible();
});

test("the form's controls change their values", async ({ page }) => {
    const frame = await openHosted(page, { id: "showcase" });
    const name = frame.getByLabel("Name", { exact: true });
    await expect(name).toHaveValue("Analytical Engine");

    // the select: the list opens on the chosen plan, the arrows and Enter choose another
    const plan = frame.getByRole("combobox", { name: "Plan" });
    await expect(plan).toHaveText("Pro");
    await plan.click();
    await expect(frame.getByRole("option", { name: "Pro" })).toHaveAttribute(
        "aria-selected",
        "true",
    );
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(frame.getByRole("listbox")).toHaveCount(0);
    await expect(plan).toHaveText("Team");
    expect(await promoted(page)).toBe(false);

    // the number field steps by its buttons
    const seats = frame.getByRole("spinbutton", { name: "Seats" });
    await expect(seats).toHaveValue("5");
    await frame.getByRole("button", { name: "More seats" }).click();
    await expect(seats).toHaveValue("6");

    // the slider steps with the arrows and writes its value in gigabytes
    const storage = frame.getByRole("slider", { name: "Storage" });
    await expect(storage).toHaveAttribute("aria-valuenow", "40");
    await storage.focus();
    await page.keyboard.press("ArrowRight");
    await expect(storage).toHaveAttribute("aria-valuenow", "41");
    await expect(frame.locator(part("slider-value"))).toHaveText("41 GB");

    // the switch toggles with Space
    const updates = frame.getByRole("switch", { name: "Email me updates" });
    await expect(updates).toHaveAttribute("aria-checked", "true");
    await updates.focus();
    await page.keyboard.press("Space");
    await expect(updates).toHaveAttribute("aria-checked", "false");
});

test("the tabs switch panels, and the toggle group presses one view", async ({
    page,
}) => {
    const frame = await openHosted(page, { id: "showcase" });
    const overview = frame.getByRole("tab", { name: "Overview" });
    const members = frame.getByRole("tab", { name: "Members" });
    await expect(overview).toHaveAttribute("aria-selected", "true");
    await expect(
        frame.getByRole("progressbar", { name: "Storage used" }),
    ).toHaveAttribute("aria-valuenow", "128");

    const board = frame.getByRole("button", { name: "Board" });
    await board.click();
    await expect(board).toHaveAttribute("aria-pressed", "true");
    await expect(
        frame.getByRole("button", { name: "List", exact: true }),
    ).toHaveAttribute("aria-pressed", "false");

    await overview.focus();
    await page.keyboard.press("ArrowRight");
    await expect(members).toBeFocused();
    await expect(members).toHaveAttribute("aria-selected", "true");
    await expect(frame.getByText("Grace Hopper")).toBeVisible();
    await expect(frame.locator(part("avatar-fallback"))).toHaveCount(3);
});

test("the radio group chooses one answer with the arrows; the checkbox toggles", async ({
    page,
}) => {
    const frame = await openHosted(page, { id: "showcase" });
    const group = frame.getByRole("radiogroup", { name: "Notifications" });
    const mentions = group.getByRole("radio", { name: "Mentions only" });
    const nothing = group.getByRole("radio", { name: "Nothing" });
    await expect(mentions).toHaveAttribute("aria-checked", "true");
    await mentions.focus();
    await page.keyboard.press("ArrowDown");
    await expect(nothing).toBeFocused();
    await expect(nothing).toHaveAttribute("aria-checked", "true");
    await expect(mentions).toHaveAttribute("aria-checked", "false");

    const summary = frame.getByRole("checkbox", { name: "Weekly summary" });
    await expect(summary).toHaveAttribute("aria-checked", "true");
    await summary.click();
    await expect(summary).toHaveAttribute("aria-checked", "false");
});

test("the sign-in card shows the password and reports a complete code", async ({
    page,
}) => {
    const frame = await openHosted(page, { id: "showcase" });
    const password = frame.getByLabel("Password", { exact: true });
    await password.fill("s3cret");
    await expect(password).toHaveAttribute("type", "password");
    await frame.getByRole("button", { name: "Show password" }).click();
    await expect(password).toHaveAttribute("type", "text");

    // typing a digit moves to the next slot; the sixth completes the code
    await frame.getByRole("textbox", { name: "Digit 1 of 6" }).focus();
    await page.keyboard.type("12345");
    await expect(
        frame.getByRole("textbox", { name: "Digit 6 of 6" }),
    ).toBeFocused();
    await page.keyboard.type("6");
    await expect(frame.getByText("Code 123456 entered.")).toBeVisible();
});

test("the accordion opens one answer at a time, and the pager changes its questions", async ({
    page,
}) => {
    const frame = await openHosted(page, { id: "showcase" });
    const first = frame.getByRole("button", { name: "Does it ship any CSS?" });
    const second = frame.getByRole("button", {
        name: "Which frameworks does it support?",
    });
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "true");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(
        frame.getByText("React, Vue and Angular, each written natively"),
    ).toBeVisible();

    const pages = frame.getByRole("navigation", { name: "Questions pages" });
    await pages.getByRole("button", { name: "Next page" }).click();
    await expect(
        frame.getByRole("button", { name: "Can I use only one component?" }),
    ).toBeVisible();
    await expect(first).toHaveCount(0);
    await expect(pages.locator("[aria-current=page]")).toHaveText("2");
});

test("the feedback card rates, adds a label, sets a priority and folds its details", async ({
    page,
}) => {
    const frame = await openHosted(page, { id: "showcase" });
    const stars = frame.getByRole("radiogroup", { name: "Your rating" });
    await expect(stars.getByRole("radio", { name: "4 stars" })).toBeChecked();
    await stars.getByRole("radio", { name: "2 stars" }).click();
    await expect(stars.getByRole("radio", { name: "2 stars" })).toBeChecked();

    const labels = frame.getByLabel("Labels", { exact: true });
    await labels.fill("bug");
    await page.keyboard.press("Enter");
    await expect(frame.locator(part("tags-input-tag"))).toHaveCount(3);
    await frame.getByRole("button", { name: "Remove design" }).click();
    await expect(frame.locator(part("tags-input-tag"))).toHaveCount(2);

    const priority = frame.getByRole("radiogroup", { name: "Priority" });
    await expect(priority.getByRole("radio", { name: "Medium" })).toBeChecked();
    await priority.getByRole("radio", { name: "Medium" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(priority.getByRole("radio", { name: "High" })).toBeChecked();

    await expect(frame.getByRole("meter", { name: "Quota" })).toHaveAttribute(
        "aria-valuenow",
        "384",
    );

    const details = frame.getByRole("button", { name: "Details" });
    await expect(details).toHaveAttribute("aria-expanded", "true");
    await details.click();
    await expect(details).toHaveAttribute("aria-expanded", "false");
    await expect(
        frame.getByText("The quota resets on the first day of each month."),
    ).toBeHidden();
});

test("the menu opens on its first item and closes on Escape; the tooltip describes its button", async ({
    page,
}) => {
    const frame = await openHosted(page, { id: "showcase" });
    const options = frame.getByRole("button", { name: "Options" });
    await options.focus();
    await page.keyboard.press("Enter");
    await expect(frame.getByRole("menu")).toBeVisible();
    await expect(frame.getByRole("menuitem", { name: "Rename" })).toBeFocused();
    await expect(
        frame.getByRole("menuitem", { name: "Archive" }),
    ).toHaveAttribute("aria-disabled", "true");
    await page.keyboard.press("Escape");
    await expect(frame.getByRole("menu")).toHaveCount(0);
    await expect(options).toBeFocused();

    // keyboard focus opens the tooltip with no delay
    await page.keyboard.press("Tab");
    const copy = frame.getByRole("button", { name: "Copy link" });
    await expect(copy).toBeFocused();
    await expect(frame.getByRole("tooltip")).toHaveText(
        "Copies the invite link",
    );
    await page.keyboard.press("Escape");
    await expect(frame.getByRole("tooltip")).toHaveCount(0);
});

test("the dialog is modal and promoted over the page while it is open", async ({
    page,
}) => {
    const errors = collectErrors(page);
    const frame = await openHosted(page, { id: "showcase" });
    const trigger = frame.getByRole("button", {
        name: "Invite",
        exact: true,
    });
    const before = await trigger.boundingBox();
    expect(await promoted(page)).toBe(false);

    await trigger.click();
    const dialog = frame.getByRole("dialog", { name: "Invite a teammate" });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("aria-modal", "true");
    await expect(dialog.getByLabel("Email", { exact: true })).toBeFocused();
    await expect.poll(() => promoted(page)).toBe(true);
    // the frame covers the viewport, and the example stays where it was
    const box = await page.getByTestId("frame").boundingBox();
    expect(box).toMatchObject({ x: 0, y: 0, ...page.viewportSize() });
    const during = await trigger.boundingBox();
    expect(during?.x).toBeCloseTo(before?.x ?? Number.NaN, 0);
    expect(during?.y).toBeCloseTo(before?.y ?? Number.NaN, 0);

    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await expect.poll(() => promoted(page)).toBe(false);
    expect(errors).toEqual([]);
});

test("outgrows the live preview's stage, and is one column on a narrow screen", async ({
    page,
}) => {
    requireExamples("showcase");
    // a landing's width: two rows of three columns, taller than fragiola.com's stage (about
    // 720px, the tallest slide), which scrolls it
    await page.setViewportSize({ width: 1152, height: 800 });
    await page.goto(`${EMBED_BASE}?id=showcase`);
    const root = page.getByTestId("example-root");
    await expect(root).toBeVisible();
    // the cards: an open accordion panel is a region too
    const cards = page.locator("section");
    await expect(cards).toHaveCount(7);
    const wide = await Promise.all(
        [0, 1, 2].map((index) => cards.nth(index).boundingBox()),
    );
    expect(new Set(wide.map((box) => box?.y)).size).toBe(1);
    expect((await root.boundingBox())?.height).toBeGreaterThanOrEqual(840);

    // a phone: one column, nothing wider than the screen
    await page.setViewportSize({ width: 360, height: 800 });
    const narrow = await Promise.all(
        [0, 1, 2, 3, 4, 5, 6].map((index) => cards.nth(index).boundingBox()),
    );
    expect(new Set(narrow.map((box) => box?.x)).size).toBe(1);
    expect(
        await page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
    ).toBe(true);
});

test("axe finds no violation, at rest and with the dialog open", async ({
    page,
}) => {
    requireExamples("showcase");
    await page.goto(`${EMBED_BASE}?id=showcase`);
    await expect(page.getByRole("region", { name: "Team" })).toBeVisible();
    expect(await axeViolations(page)).toEqual([]);
    await page.getByRole("button", { name: "Invite", exact: true }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    expect(await axeViolations(page)).toEqual([]);
});
