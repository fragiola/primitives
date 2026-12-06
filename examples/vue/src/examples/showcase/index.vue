<script setup lang="ts">
import { Accordion } from "@fragiola/primitives-vue/accordion";
import { Avatar } from "@fragiola/primitives-vue/avatar";
import { Calendar, type PlainDate } from "@fragiola/primitives-vue/calendar";
import { Checkbox } from "@fragiola/primitives-vue/checkbox";
import { Collapsible } from "@fragiola/primitives-vue/collapsible";
import { Dialog } from "@fragiola/primitives-vue/dialog";
import { Field } from "@fragiola/primitives-vue/field";
import { Label } from "@fragiola/primitives-vue/label";
import { Menu } from "@fragiola/primitives-vue/menu";
import { Meter } from "@fragiola/primitives-vue/meter";
import { NumberField } from "@fragiola/primitives-vue/number-field";
import { OTPField } from "@fragiola/primitives-vue/otp-field";
import { Pagination } from "@fragiola/primitives-vue/pagination";
import { PasswordInput } from "@fragiola/primitives-vue/password-input";
import { Progress } from "@fragiola/primitives-vue/progress";
import { Radio } from "@fragiola/primitives-vue/radio";
import { RadioGroup } from "@fragiola/primitives-vue/radio-group";
import { Rating } from "@fragiola/primitives-vue/rating";
import { SegmentedControl } from "@fragiola/primitives-vue/segmented-control";
import { Select } from "@fragiola/primitives-vue/select";
import { Slider } from "@fragiola/primitives-vue/slider";
import { Switch } from "@fragiola/primitives-vue/switch";
import { Tabs } from "@fragiola/primitives-vue/tabs";
import { TagsInput } from "@fragiola/primitives-vue/tags-input";
import { Toggle } from "@fragiola/primitives-vue/toggle";
import { ToggleGroup } from "@fragiola/primitives-vue/toggle-group";
import { Tooltip } from "@fragiola/primitives-vue/tooltip";
import { computed, ref } from "vue";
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
const SLOTS = [1, 2, 3, 4, 5, 6];
const QUESTIONS = [
    {
        question: "Does it ship any CSS?",
        answer: "No. The primitives render behaviour and ARIA; every class on this page is the example's.",
    },
    {
        question: "Which frameworks does it support?",
        answer: "React, Vue and Angular, each written natively from the same spec.",
    },
    {
        question: "Is it accessible?",
        answer: "Each component follows its WAI-ARIA pattern: roles, keyboard and focus.",
    },
    {
        question: "Can I use only one component?",
        answer: "Yes. Every component is its own entry, so an app ships only what it imports.",
    },
    {
        question: "How do I style a state?",
        answer: "Through data attributes such as data-open, data-checked and data-disabled.",
    },
    {
        question: "Does it render on a server?",
        answer: "Yes. Every component renders on a server and hydrates in the browser.",
    },
    {
        question: "Is there a date library inside?",
        answer: "No. Dates are plain values and the locale comes from Intl.",
    },
    {
        question: "Do overlays trap focus?",
        answer: "A modal dialog does; a popover, a menu and a tooltip do not.",
    },
    {
        question: "How is it tested?",
        answer: "One conformance suite runs against the three frameworks.",
    },
];
const PAGE_SIZE = 3;
const PRIORITIES = [
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
];
const LABELS = ["design", "docs"];
const STAR =
    "M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7-6.3-3.8-6.3 3.8 1.7-7L2 9.5l7.1-.6z";
/** A star's name: "1 star", "2 stars", ... */
const starName = (index: number) => (index === 1 ? "1 star" : `${index} stars`);

const day = ref<PlainDate | null>(null);
const status = ref("Enter the code we sent you.");
const page = ref(1);
const questions = computed(() =>
    QUESTIONS.slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE),
);
const score = ref(4);

function signIn(event: Event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget as HTMLFormElement);
    status.value = `Signed in as ${String(data.get("email"))}.`;
}

// Many of the primitives on one page, the way an app composes them. First row: a calendar, a form
// of five controls, tabs over a progress bar, a toggle group and avatars, a menu, a tooltip and a
// modal dialog, a radio group and a checkbox. Second row: a password input and a one-time code, an
// accordion with its pager, then a rating, a tags input, a segmented control, a meter and a
// collapsible. Each keeps the keyboard, focus and ARIA of its own pattern.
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

        <!-- Signing in: an email, a password that can be shown, and a six-digit code. -->
        <section aria-labelledby="sign-in" :class="styles.card">
            <h2 id="sign-in" :class="styles.heading">Sign in</h2>
            <form :class="styles.signIn" @submit="signIn">
                <div :class="styles.stack">
                    <label for="email" :class="styles.label">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autocomplete="username"
                        value="ada@example.com"
                        :class="styles.email"
                    />
                </div>
                <div :class="styles.stack">
                    <label for="password" :class="styles.label">Password</label>
                    <PasswordInput.Root id="password" name="password" :class="styles.passwordInput.root">
                        <PasswordInput.Input autocomplete="current-password" :class="styles.passwordInput.input" />
                        <PasswordInput.VisibilityTrigger aria-label="Show password" :class="styles.passwordInput.visibilityTrigger">
                            <svg
                                :class="styles.passwordInput.show"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                aria-hidden="true"
                            >
                                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                                <circle cx="12" cy="12" r="3" />
                            </svg>
                            <svg
                                :class="styles.passwordInput.hide"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                aria-hidden="true"
                            >
                                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                                <path d="M3 3l18 18" />
                            </svg>
                        </PasswordInput.VisibilityTrigger>
                    </PasswordInput.Root>
                </div>
                <div :class="styles.stack">
                    <Label id="code-label" for="code" :class="styles.label">Verification code</Label>
                    <OTPField.Root
                        id="code"
                        :length="6"
                        aria-labelledby="code-label"
                        :class="styles.otpField.root"
                        @value-complete="(code: string) => (status = `Code ${code} entered.`)"
                    >
                        <OTPField.Input v-for="slot in SLOTS" :key="slot" :aria-label="`Digit ${slot} of 6`" :class="styles.otpField.input" />
                    </OTPField.Root>
                </div>
                <button type="submit" :class="styles.submit">Sign in</button>
                <p role="status" :class="styles.text">{{ status }}</p>
            </form>
        </section>

        <!-- Questions three at a time: an accordion, and the pager that chooses its page. -->
        <section aria-labelledby="faq" :class="styles.card">
            <h2 id="faq" :class="styles.heading">Questions</h2>
            <Accordion.Root :default-value="[QUESTIONS[0]?.question ?? '']" :class="styles.accordion.root">
                <Accordion.Item
                    v-for="item in questions"
                    :key="item.question"
                    :value="item.question"
                    :class="styles.accordion.item"
                >
                    <Accordion.Header :class="styles.accordion.header">
                        <Accordion.Trigger :class="styles.accordion.trigger">{{ item.question }}</Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Panel :class="styles.accordion.panel">
                        <p :class="styles.text">{{ item.answer }}</p>
                    </Accordion.Panel>
                </Accordion.Item>
            </Accordion.Root>
            <Pagination.Root
                v-model:page="page"
                aria-label="Questions pages"
                :total="QUESTIONS.length"
                :page-size="PAGE_SIZE"
                :class="styles.pagination.root"
            >
                <template #default="{ items }">
                    <div :class="styles.pagination.list">
                        <Pagination.Previous aria-label="Previous page" :class="styles.pagination.control">‹</Pagination.Previous>
                        <template v-for="item in items" :key="item.type === 'page' ? item.value : item.position">
                            <Pagination.Item v-if="item.type === 'page'" :value="item.value" :class="styles.pagination.item">{{ item.value }}</Pagination.Item>
                            <Pagination.Ellipsis v-else :class="styles.pagination.ellipsis">…</Pagination.Ellipsis>
                        </template>
                        <Pagination.Next aria-label="Next page" :class="styles.pagination.control">›</Pagination.Next>
                    </div>
                </template>
            </Pagination.Root>
        </section>

        <!-- A review: stars, labels typed as tags, a priority, the quota and a section that folds. -->
        <section aria-labelledby="feedback" :class="styles.card">
            <h2 id="feedback" :class="styles.heading">Feedback</h2>
            <div :class="styles.stack">
                <span id="score-label" :class="styles.label">Your rating</span>
                <Rating.Root v-slot="{ items }" v-model:value="score" aria-labelledby="score-label" :class="styles.rating.root">
                    <Rating.Item v-for="index in items" :key="index" :index="index" :aria-label="starName(index)" :class="styles.rating.item">
                        <svg :class="styles.rating.star" viewBox="0 0 24 24" aria-hidden="true"><path :d="STAR" /></svg>
                        <span :class="styles.rating.fill" aria-hidden="true">
                            <svg :class="styles.rating.star" viewBox="0 0 24 24" aria-hidden="true"><path :d="STAR" /></svg>
                        </span>
                    </Rating.Item>
                </Rating.Root>
            </div>
            <div :class="styles.stack">
                <label for="labels" :class="styles.label">Labels</label>
                <TagsInput.Root v-slot="{ value }" :default-value="LABELS" :class="styles.tagsInput.root">
                    <TagsInput.Control :class="styles.tagsInput.control">
                        <!-- a tag is its place in the value -->
                        <TagsInput.Tag v-for="(tag, index) in value" :key="index" :index="index" :class="styles.tagsInput.tag">
                            <TagsInput.TagText :class="styles.tagsInput.tagText">{{ tag }}</TagsInput.TagText>
                            <TagsInput.TagRemove :aria-label="`Remove ${tag}`" :class="styles.tagsInput.tagRemove">×</TagsInput.TagRemove>
                        </TagsInput.Tag>
                        <TagsInput.Input id="labels" :class="styles.tagsInput.input" />
                    </TagsInput.Control>
                    <TagsInput.ClearTrigger aria-label="Clear labels" :class="styles.tagsInput.clearTrigger">×</TagsInput.ClearTrigger>
                </TagsInput.Root>
            </div>
            <div :class="styles.stack">
                <span id="priority-label" :class="styles.label">Priority</span>
                <SegmentedControl.Root aria-labelledby="priority-label" default-value="medium" :class="styles.segmentedControl.root">
                    <SegmentedControl.Item v-for="priority in PRIORITIES" :key="priority.value" :value="priority.value" :class="styles.segmentedControl.item">
                        <SegmentedControl.ItemText :class="styles.segmentedControl.itemText">{{ priority.label }}</SegmentedControl.ItemText>
                    </SegmentedControl.Item>
                    <SegmentedControl.Indicator :class="styles.segmentedControl.indicator" />
                </SegmentedControl.Root>
            </div>
            <Meter.Root :value="384" :max="512" :format="GIGABYTES" :class="styles.meter.root">
                <Meter.Label :class="styles.meter.label">Quota</Meter.Label>
                <Meter.Value :class="styles.meter.value" />
                <Meter.Track :class="styles.meter.track"><Meter.Indicator :class="styles.meter.indicator" /></Meter.Track>
            </Meter.Root>
            <Collapsible.Root default-open :class="styles.collapsible.root">
                <Collapsible.Trigger :class="styles.collapsible.trigger">Details</Collapsible.Trigger>
                <Collapsible.Panel :class="styles.collapsible.panel">
                    <p :class="styles.text">The quota resets on the first day of each month.</p>
                </Collapsible.Panel>
            </Collapsible.Root>
        </section>
    </div>
</template>
