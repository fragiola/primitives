<script setup lang="ts">
import { Avatar } from "@fragiola/primitives-vue/avatar";
import { Calendar, type PlainDate } from "@fragiola/primitives-vue/calendar";
import { Checkbox } from "@fragiola/primitives-vue/checkbox";
import { Dialog } from "@fragiola/primitives-vue/dialog";
import { Field } from "@fragiola/primitives-vue/field";
import { Label } from "@fragiola/primitives-vue/label";
import { Menu } from "@fragiola/primitives-vue/menu";
import { NumberField } from "@fragiola/primitives-vue/number-field";
import { Progress } from "@fragiola/primitives-vue/progress";
import { Radio } from "@fragiola/primitives-vue/radio";
import { RadioGroup } from "@fragiola/primitives-vue/radio-group";
import { Select } from "@fragiola/primitives-vue/select";
import { Slider } from "@fragiola/primitives-vue/slider";
import { Switch } from "@fragiola/primitives-vue/switch";
import { Tabs } from "@fragiola/primitives-vue/tabs";
import { Toggle } from "@fragiola/primitives-vue/toggle";
import { ToggleGroup } from "@fragiola/primitives-vue/toggle-group";
import { Tooltip } from "@fragiola/primitives-vue/tooltip";
import { ref } from "vue";
import { styles } from "./styles.ts";

const pad = (value: number) => String(value).padStart(2, "0");
/** `2026-11-24`: a row's key. */
const iso = (date: PlainDate) =>
    `${date.year}-${pad(date.month)}-${pad(date.day)}`;
/** `Nov 24, 2026`: the chosen day. */
const format = (date: PlainDate) =>
    new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(
        new Date(date.year, date.month - 1, date.day),
    );

const PLANS = [
    { value: "free", label: "Free" },
    { value: "pro", label: "Pro" },
    { value: "team", label: "Team" },
];
const GIGABYTES = { style: "unit", unit: "gigabyte" } as const;
const VIEWS = [
    { value: "list", label: "List" },
    { value: "board", label: "Board" },
    { value: "timeline", label: "Timeline" },
];
const ALERTS = [
    { value: "all", label: "All activity" },
    { value: "mentions", label: "Mentions only" },
    { value: "none", label: "Nothing" },
];
const MEMBERS = [
    { initials: "AL", name: "Ada Lovelace" },
    { initials: "GH", name: "Grace Hopper" },
    { initials: "KJ", name: "Katherine Johnson" },
];

const day = ref<PlainDate | null>(null);

// A few of the primitives on one page, the way an app composes them: a calendar, a form of five
// controls, tabs over a progress bar, a toggle group and avatars, a menu, a tooltip and a modal
// dialog, then a radio group and a checkbox. Each keeps the keyboard, focus and ARIA of its own
// pattern.
</script>

<template>
    <div :class="styles.grid">
        <!-- A launch day: a month to move through with the arrows, and the day chosen under it. -->
        <section aria-labelledby="launch" :class="styles.card">
            <h2 id="launch" :class="styles.heading">Launch date</h2>
            <Calendar.Root v-model:value="day" locale="en-US" :class="styles.calendar.root">
                <div :class="styles.calendarHeader">
                    <Calendar.PrevButton aria-label="Previous month" :class="styles.calendar.prevButton">‹</Calendar.PrevButton>
                    <Calendar.Heading :class="styles.calendar.heading" />
                    <Calendar.NextButton aria-label="Next month" :class="styles.calendar.nextButton">›</Calendar.NextButton>
                </div>
                <Calendar.Grid :class="styles.calendar.grid">
                    <Calendar.GridHeader v-slot="{ weekday }">
                        <Calendar.HeaderCell :key="weekday.index" :weekday="weekday" :class="styles.calendar.headerCell" />
                    </Calendar.GridHeader>
                    <Calendar.GridBody v-slot="{ week }">
                        <Calendar.Row :key="week.map(iso).join()" :week="week" v-slot="{ date }">
                            <Calendar.Cell :key="iso(date)" :date="date" :class="styles.calendar.cell" />
                        </Calendar.Row>
                    </Calendar.GridBody>
                </Calendar.Grid>
            </Calendar.Root>
            <p role="status" :class="styles.status">{{ day === null ? "Choose a day." : `Launching ${format(day)}` }}</p>
        </section>

        <!-- A workspace's settings: a text field, a select, a number field, a slider and a switch. -->
        <section aria-labelledby="workspace" :class="styles.card">
            <h2 id="workspace" :class="styles.heading">New workspace</h2>
            <Field.Root name="name" :class="styles.field.root">
                <Field.Label :class="styles.field.label">Name</Field.Label>
                <Field.Control default-value="Analytical Engine" :class="styles.field.control" />
            </Field.Root>
            <div :class="styles.stack">
                <label for="plan" :class="styles.label">Plan</label>
                <Select.Root :items="PLANS" default-value="pro" name="plan">
                    <Select.Trigger id="plan" :class="styles.select.trigger"><Select.Value :class="styles.select.value" /></Select.Trigger>
                    <Select.Portal>
                        <Select.Positioner :class="styles.select.positioner">
                            <Select.Popup :class="styles.select.popup">
                                <Select.List :class="styles.select.list">
                                    <Select.Item v-for="plan in PLANS" :key="plan.value" :value="plan.value" :class="styles.select.item">{{ plan.label }}<Select.ItemIndicator :class="styles.select.itemIndicator">✓</Select.ItemIndicator></Select.Item>
                                </Select.List>
                            </Select.Popup>
                        </Select.Positioner>
                    </Select.Portal>
                </Select.Root>
            </div>
            <div :class="styles.stack">
                <Label for="seats" :class="styles.label">Seats</Label>
                <NumberField.Root id="seats" :default-value="5" :min="1" :max="50" :class="styles.numberField.root">
                    <NumberField.Group :class="styles.numberField.group">
                        <NumberField.Decrement aria-label="Fewer seats" :class="styles.numberField.decrement">−</NumberField.Decrement>
                        <NumberField.Input :class="styles.numberField.input" />
                        <NumberField.Increment aria-label="More seats" :class="styles.numberField.increment">+</NumberField.Increment>
                    </NumberField.Group>
                </NumberField.Root>
            </div>
            <Slider.Root :default-value="40" :format="GIGABYTES" locale="en-US" :class="styles.slider.root">
                <div :class="styles.between">
                    <Slider.Label :class="styles.slider.label">Storage</Slider.Label>
                    <Slider.Value :class="styles.slider.value" />
                </div>
                <Slider.Control :class="styles.slider.control">
                    <Slider.Track :class="styles.slider.track"><Slider.Indicator :class="styles.slider.indicator" /></Slider.Track>
                    <Slider.Thumb :class="styles.slider.thumb" />
                </Slider.Control>
            </Slider.Root>
            <div :class="styles.row">
                <Switch.Root id="updates" default-checked :class="styles.switch.root"><Switch.Thumb :class="styles.switch.thumb" /></Switch.Root>
                <label for="updates">Email me updates</label>
            </div>
        </section>

        <div :class="styles.column">
            <!-- The team: tabs over its usage and its members, then a menu, a tooltip and a dialog. -->
            <section aria-labelledby="team" :class="styles.card">
                <h2 id="team" :class="styles.heading">Team</h2>
                <Tabs.Root default-value="overview" :class="styles.tabs.root">
                    <Tabs.List aria-label="Team" :class="styles.tabs.list">
                        <Tabs.Tab value="overview" :class="styles.tabs.tab">Overview</Tabs.Tab>
                        <Tabs.Tab value="members" :class="styles.tabs.tab">Members</Tabs.Tab>
                        <Tabs.Indicator :class="styles.tabs.indicator" />
                    </Tabs.List>
                    <div :class="styles.tabs.panels">
                        <Tabs.Panel value="overview" :class="styles.tabs.panel">
                            <Progress.Root :value="128" :max="512" :format="GIGABYTES" :class="styles.progress.root">
                                <Progress.Label :class="styles.progress.label">Storage used</Progress.Label>
                                <Progress.Value :class="styles.progress.value" />
                                <Progress.Track :class="styles.progress.track"><Progress.Indicator :class="styles.progress.indicator" /></Progress.Track>
                            </Progress.Root>
                            <ToggleGroup aria-label="View" :default-value="['list']" :class="styles.toggleGroup">
                                <Toggle v-for="view in VIEWS" :key="view.value" :value="view.value" :class="styles.toggle">{{ view.label }}</Toggle>
                            </ToggleGroup>
                        </Tabs.Panel>
                        <Tabs.Panel value="members" :class="styles.tabs.panel">
                            <ul :class="styles.members">
                                <li v-for="member in MEMBERS" :key="member.name" :class="styles.row"><Avatar.Root :class="styles.avatar.root"><Avatar.Fallback :class="styles.avatar.fallback">{{ member.initials }}</Avatar.Fallback></Avatar.Root>{{ member.name }}</li>
                            </ul>
                        </Tabs.Panel>
                    </div>
                </Tabs.Root>
                <div :class="styles.actions">
                    <Menu.Root>
                        <Menu.Trigger :class="styles.menu.trigger">Options</Menu.Trigger>
                        <Menu.Portal>
                            <Menu.Positioner :side-offset="4" :class="styles.menu.positioner">
                                <Menu.Popup :class="styles.menu.popup">
                                    <Menu.Item :class="styles.menu.item">Rename</Menu.Item>
                                    <Menu.Item :class="styles.menu.item">Duplicate</Menu.Item>
                                    <Menu.Separator :class="styles.menu.separator" />
                                    <Menu.Item disabled :class="styles.menu.item">Archive</Menu.Item>
                                </Menu.Popup>
                            </Menu.Positioner>
                        </Menu.Portal>
                    </Menu.Root>
                    <Tooltip.Root>
                        <Tooltip.Trigger :class="styles.tooltip.trigger">Copy link</Tooltip.Trigger>
                        <Tooltip.Portal>
                            <Tooltip.Positioner :side-offset="8" :class="styles.tooltip.positioner">
                                <Tooltip.Popup :class="styles.tooltip.popup">
                                    <Tooltip.Arrow :class="styles.tooltip.arrow" />
                                    Copies the invite link
                                </Tooltip.Popup>
                            </Tooltip.Positioner>
                        </Tooltip.Portal>
                    </Tooltip.Root>
                    <Dialog.Root>
                        <Dialog.Trigger :class="styles.dialog.trigger">Invite</Dialog.Trigger>
                        <Dialog.Portal>
                            <Dialog.Backdrop :class="styles.dialog.backdrop" />
                            <Dialog.Popup :class="styles.dialog.popup">
                                <Dialog.Title :class="styles.dialog.title">Invite a teammate</Dialog.Title>
                                <Dialog.Description :class="styles.dialog.description">
                                    They get an email with a link to join the team.
                                </Dialog.Description>
                                <div :class="styles.form">
                                    <label :class="styles.dialogField">
                                        Email
                                        <input type="email" :class="styles.input" value="grace@example.com" />
                                    </label>
                                </div>
                                <div :class="styles.dialogActions">
                                    <Dialog.Close :class="styles.dialog.close">Cancel</Dialog.Close>
                                    <Dialog.Close :class="styles.dialog.close">Send invite</Dialog.Close>
                                </div>
                            </Dialog.Popup>
                        </Dialog.Portal>
                    </Dialog.Root>
                </div>
            </section>

            <!-- What the team hears about: one radio of three, and a checkbox. -->
            <section aria-labelledby="notifications" :class="styles.card">
                <h2 id="notifications" :class="styles.heading">Notifications</h2>
                <RadioGroup aria-labelledby="notifications" default-value="mentions" :class="styles.radioGroup">
                    <div v-for="alert in ALERTS" :key="alert.value" :class="styles.row">
                        <Radio.Root :id="alert.value" :value="alert.value" :class="styles.radio.root"><Radio.Indicator :class="styles.radio.indicator" /></Radio.Root>
                        <label :for="alert.value">{{ alert.label }}</label>
                    </div>
                </RadioGroup>
                <div :class="styles.row">
                    <Checkbox.Root id="summary" default-checked :class="styles.checkbox.root"><Checkbox.Indicator :class="styles.checkbox.indicator" /></Checkbox.Root>
                    <label for="summary">Weekly summary</label>
                </div>
            </section>
        </div>
    </div>
</template>
