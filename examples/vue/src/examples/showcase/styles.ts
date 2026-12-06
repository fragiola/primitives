import { accordion } from "examples-shared/recipes/accordion";
import { avatar } from "examples-shared/recipes/avatar";
import { calendar } from "examples-shared/recipes/calendar";
import { checkbox } from "examples-shared/recipes/checkbox";
import { collapsible } from "examples-shared/recipes/collapsible";
import { dialog } from "examples-shared/recipes/dialog";
import { field } from "examples-shared/recipes/field";
import { label } from "examples-shared/recipes/label";
import { menu } from "examples-shared/recipes/menu";
import { meter } from "examples-shared/recipes/meter";
import { numberField } from "examples-shared/recipes/number-field";
import { otpField } from "examples-shared/recipes/otp-field";
import { pagination } from "examples-shared/recipes/pagination";
import { passwordInput } from "examples-shared/recipes/password-input";
import { progress } from "examples-shared/recipes/progress";
import { radio, radioGroup } from "examples-shared/recipes/radio-group";
import { rating } from "examples-shared/recipes/rating";
import { segmentedControl } from "examples-shared/recipes/segmented-control";
import { select } from "examples-shared/recipes/select";
import { BUTTON } from "examples-shared/recipes/shared";
import { slider } from "examples-shared/recipes/slider";
import { switchControl } from "examples-shared/recipes/switch";
import { tabs } from "examples-shared/recipes/tabs";
import { tagsInput } from "examples-shared/recipes/tags-input";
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
    passwordInput: {
        ...passwordInput,
        visibilityTrigger: passwordInput["visibility-trigger"],
    },
    otpField,
    accordion: { ...accordion, root: `${accordion.root} w-full` },
    pagination,
    rating,
    // the field and the segmented control take the card's width instead of the recipes' fixed one
    tagsInput: {
        ...tagsInput,
        root: `${tagsInput.root} w-full`,
        control: tagsInput.control.replace("w-80", "min-w-0 flex-1"),
        tagText: tagsInput["tag-text"],
        tagRemove: tagsInput["tag-remove"],
        tagInput: tagsInput["tag-input"],
        clearTrigger: tagsInput["clear-trigger"],
    },
    segmentedControl: {
        ...segmentedControl,
        root: segmentedControl.root.replace("w-80", "w-full"),
        itemText: segmentedControl["item-text"],
    },
    meter,
    collapsible: {
        ...collapsible,
        root: `${collapsible.root} w-full`,
        trigger: `${collapsible.trigger} w-full justify-between`,
    },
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
    email: "h-(--pr-control-height) w-56 rounded-control border border-palette-line bg-palette-base px-3 text-palette-contrast outline-hidden focus-visible:outline-solid focus-visible:outline-(length:--pr-focus-width) focus-visible:outline-offset-2 focus-visible:outline-palette-ring",
    submit: "inline-flex h-(--pr-control-height) items-center rounded-control bg-palette-contrast px-4 font-medium text-palette-base outline-hidden focus-visible:outline-solid focus-visible:outline-(length:--pr-focus-width) focus-visible:outline-offset-2 focus-visible:outline-palette-ring",
    text: "text-palette-accent/85",
    signIn: "flex flex-col items-start gap-3",
};
