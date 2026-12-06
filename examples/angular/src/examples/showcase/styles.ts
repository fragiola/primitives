import { avatar } from "examples-shared/recipes/avatar";
import { calendar } from "examples-shared/recipes/calendar";
import { checkbox } from "examples-shared/recipes/checkbox";
import { dialog } from "examples-shared/recipes/dialog";
import { field } from "examples-shared/recipes/field";
import { label } from "examples-shared/recipes/label";
import { menu } from "examples-shared/recipes/menu";
import { numberField } from "examples-shared/recipes/number-field";
import { progress } from "examples-shared/recipes/progress";
import { radio, radioGroup } from "examples-shared/recipes/radio-group";
import { select } from "examples-shared/recipes/select";
import { BUTTON } from "examples-shared/recipes/shared";
import { slider } from "examples-shared/recipes/slider";
import { switchControl } from "examples-shared/recipes/switch";
import { tabs } from "examples-shared/recipes/tabs";
import { toggle } from "examples-shared/recipes/toggle";
import { toggleGroup } from "examples-shared/recipes/toggle-group";
import { tooltip } from "examples-shared/recipes/tooltip";

// The example's classes: each component's recipe under its name (one string per part), then the
// page itself: the grid of cards, a card, and the rows inside the cards.
export const styles = {
    calendar: {
        ...calendar,
        prevButton: calendar["prev-button"],
        nextButton: calendar["next-button"],
        headerCell: calendar["header-cell"],
    },
    field,
    label: label.root,
    select: { ...select, itemIndicator: select["item-indicator"] },
    numberField,
    // the label and the value sit above the track here, so they take the card's own classes
    slider: {
        ...slider,
        root: "flex flex-col gap-1 data-disabled:opacity-50",
        label: "font-medium",
        value: "tabular-nums text-palette-accent",
    },
    switch: switchControl,
    tabs: {
        ...tabs,
        root: `${tabs.root} w-full`,
        panel: `${tabs.panel} ${tabs.motion} flex flex-col items-start gap-3 py-1`,
    },
    progress,
    toggleGroup: toggleGroup.root,
    toggle: toggle.root,
    avatar,
    radioGroup: radioGroup.root,
    radio,
    // the indicator draws a check
    checkbox: {
        ...checkbox,
        indicator: `${checkbox.indicator} after:content-['✓']`,
    },
    menu,
    tooltip,
    dialog,
    grid: "grid w-full grid-cols-[repeat(auto-fit,minmax(min(18rem,100%),1fr))] gap-4 font-primitives text-(length:--pr-size) text-palette-contrast",
    column: "flex min-w-0 flex-col gap-4",
    card: "flex min-w-0 grow flex-col items-start gap-3 rounded-popup border border-palette-line p-4",
    heading: "font-semibold",
    calendarHeader: "flex items-center justify-between gap-2",
    status: "text-palette-accent/85",
    stack: "flex flex-col items-start gap-1",
    row: "flex items-center gap-2",
    between: "flex w-full items-center justify-between gap-2",
    members: "flex flex-col gap-2",
    actions: "flex flex-wrap items-center gap-2",
    button: BUTTON,
    form: "flex flex-col gap-(--pr-gap)",
    dialogField: "flex flex-col gap-1 font-medium",
    input: "h-(--pr-control-height) px-2 rounded-control border border-palette-line bg-palette-base text-palette-contrast font-normal outline-hidden focus-visible:outline-solid focus-visible:outline-(length:--pr-focus-width) focus-visible:outline-palette-ring",
    dialogActions: "flex justify-end gap-2",
};
