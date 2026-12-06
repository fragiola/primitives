import type { ExampleMeta } from "../meta-types.ts";

export default {
    title: "Showcase",
    description:
        "A few of the primitives on one page, the way an app composes them: a calendar, a form with a text field, a select, a number field, a slider and a switch, tabs over a progress bar, a toggle group and avatars, a menu, a tooltip and a modal dialog, then a radio group and a checkbox.",
    category: "overview",
    order: 1,
    features: [
        "Calendar",
        "Field",
        "Select",
        "NumberField",
        "Slider",
        "Switch",
        "Tabs",
        "Progress",
        "ToggleGroup",
        "Avatar",
        "RadioGroup",
        "Checkbox",
        "Menu",
        "Tooltip",
        "Dialog",
    ],
    docs: "/docs/getting-started/introduction",
    layout: "flow",
    height: 520,
} satisfies ExampleMeta;
