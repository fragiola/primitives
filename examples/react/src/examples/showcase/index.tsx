import { Avatar } from "@fragiola/primitives-react/avatar";
import { Calendar, type PlainDate } from "@fragiola/primitives-react/calendar";
import { Checkbox } from "@fragiola/primitives-react/checkbox";
import { Dialog } from "@fragiola/primitives-react/dialog";
import { Field } from "@fragiola/primitives-react/field";
import { Label } from "@fragiola/primitives-react/label";
import { Menu } from "@fragiola/primitives-react/menu";
import { NumberField } from "@fragiola/primitives-react/number-field";
import { Progress } from "@fragiola/primitives-react/progress";
import { Radio } from "@fragiola/primitives-react/radio";
import { RadioGroup } from "@fragiola/primitives-react/radio-group";
import { Select } from "@fragiola/primitives-react/select";
import { Slider } from "@fragiola/primitives-react/slider";
import { Switch } from "@fragiola/primitives-react/switch";
import { Tabs } from "@fragiola/primitives-react/tabs";
import { Toggle } from "@fragiola/primitives-react/toggle";
import { ToggleGroup } from "@fragiola/primitives-react/toggle-group";
import { Tooltip } from "@fragiola/primitives-react/tooltip";
import { useState } from "react";
import { styles } from "./styles.ts";

const pad = (value: number) => String(value).padStart(2, "0");
/** `2026-11-24`: a row key. */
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

/** A launch day: a month to move through with the arrows, and the day chosen under it. */
function LaunchDate() {
    const [day, setDay] = useState<PlainDate | null>(null);
    return (
        <section aria-labelledby="launch" className={styles.card}>
            <h2 id="launch" className={styles.heading}>
                Launch date
            </h2>
            <Calendar.Root
                value={day}
                onValueChange={setDay}
                locale="en-US"
                className={styles.calendar.root}
            >
                <div className={styles.calendarHeader}>
                    <Calendar.PrevButton
                        aria-label="Previous month"
                        className={styles.calendar.prevButton}
                    >
                        ‹
                    </Calendar.PrevButton>
                    <Calendar.Heading className={styles.calendar.heading} />
                    <Calendar.NextButton
                        aria-label="Next month"
                        className={styles.calendar.nextButton}
                    >
                        ›
                    </Calendar.NextButton>
                </div>
                <Calendar.Grid className={styles.calendar.grid}>
                    <Calendar.GridHeader>
                        {(weekday) => (
                            <Calendar.HeaderCell
                                key={weekday.index}
                                weekday={weekday}
                                className={styles.calendar.headerCell}
                            />
                        )}
                    </Calendar.GridHeader>
                    <Calendar.GridBody>
                        {(week) => (
                            <Calendar.Row
                                key={week.map(iso).join()}
                                week={week}
                            >
                                {(date) => (
                                    <Calendar.Cell
                                        key={iso(date)}
                                        date={date}
                                        className={styles.calendar.cell}
                                    />
                                )}
                            </Calendar.Row>
                        )}
                    </Calendar.GridBody>
                </Calendar.Grid>
            </Calendar.Root>
            <p role="status" className={styles.status}>
                {day === null ? "Choose a day." : `Launching ${format(day)}`}
            </p>
        </section>
    );
}

/** A workspace's settings: a text field, a select, a number field, a slider and a switch. */
function WorkspaceForm() {
    return (
        <section aria-labelledby="workspace" className={styles.card}>
            <h2 id="workspace" className={styles.heading}>
                New workspace
            </h2>
            <Field.Root name="name" className={styles.field.root}>
                <Field.Label className={styles.field.label}>Name</Field.Label>
                <Field.Control
                    defaultValue="Analytical Engine"
                    className={styles.field.control}
                />
            </Field.Root>
            <div className={styles.stack}>
                <label htmlFor="plan" className={styles.label}>
                    Plan
                </label>
                <Select.Root items={PLANS} defaultValue="pro" name="plan">
                    <Select.Trigger id="plan" className={styles.select.trigger}>
                        <Select.Value className={styles.select.value} />
                    </Select.Trigger>
                    <Select.Portal>
                        <Select.Positioner className={styles.select.positioner}>
                            <Select.Popup className={styles.select.popup}>
                                <Select.List className={styles.select.list}>
                                    {PLANS.map((plan) => (
                                        <Select.Item
                                            key={plan.value}
                                            value={plan.value}
                                            className={styles.select.item}
                                        >
                                            {plan.label}
                                            <Select.ItemIndicator
                                                className={
                                                    styles.select.itemIndicator
                                                }
                                            >
                                                ✓
                                            </Select.ItemIndicator>
                                        </Select.Item>
                                    ))}
                                </Select.List>
                            </Select.Popup>
                        </Select.Positioner>
                    </Select.Portal>
                </Select.Root>
            </div>
            <div className={styles.stack}>
                <Label htmlFor="seats" className={styles.label}>
                    Seats
                </Label>
                <NumberField.Root
                    id="seats"
                    defaultValue={5}
                    min={1}
                    max={50}
                    className={styles.numberField.root}
                >
                    <NumberField.Group className={styles.numberField.group}>
                        <NumberField.Decrement
                            aria-label="Fewer seats"
                            className={styles.numberField.decrement}
                        >
                            −
                        </NumberField.Decrement>
                        <NumberField.Input
                            className={styles.numberField.input}
                        />
                        <NumberField.Increment
                            aria-label="More seats"
                            className={styles.numberField.increment}
                        >
                            +
                        </NumberField.Increment>
                    </NumberField.Group>
                </NumberField.Root>
            </div>
            <Slider.Root
                defaultValue={40}
                format={GIGABYTES}
                locale="en-US"
                className={styles.slider.root}
            >
                <div className={styles.between}>
                    <Slider.Label className={styles.slider.label}>
                        Storage
                    </Slider.Label>
                    <Slider.Value className={styles.slider.value} />
                </div>
                <Slider.Control className={styles.slider.control}>
                    <Slider.Track className={styles.slider.track}>
                        <Slider.Indicator className={styles.slider.indicator} />
                    </Slider.Track>
                    <Slider.Thumb className={styles.slider.thumb} />
                </Slider.Control>
            </Slider.Root>
            <div className={styles.row}>
                <Switch.Root
                    id="updates"
                    defaultChecked
                    className={styles.switch.root}
                >
                    <Switch.Thumb className={styles.switch.thumb} />
                </Switch.Root>
                <label htmlFor="updates">Email me updates</label>
            </div>
        </section>
    );
}

/** The team: tabs over its usage and its members, then a menu, a tooltip and a dialog. */
function Team() {
    return (
        <section aria-labelledby="team" className={styles.card}>
            <h2 id="team" className={styles.heading}>
                Team
            </h2>
            <Tabs.Root defaultValue="overview" className={styles.tabs.root}>
                <Tabs.List aria-label="Team" className={styles.tabs.list}>
                    <Tabs.Tab value="overview" className={styles.tabs.tab}>
                        Overview
                    </Tabs.Tab>
                    <Tabs.Tab value="members" className={styles.tabs.tab}>
                        Members
                    </Tabs.Tab>
                    <Tabs.Indicator className={styles.tabs.indicator} />
                </Tabs.List>
                <div className={styles.tabs.panels}>
                    <Tabs.Panel value="overview" className={styles.tabs.panel}>
                        <Progress.Root
                            value={128}
                            max={512}
                            format={GIGABYTES}
                            className={styles.progress.root}
                        >
                            <Progress.Label className={styles.progress.label}>
                                Storage used
                            </Progress.Label>
                            <Progress.Value className={styles.progress.value} />
                            <Progress.Track className={styles.progress.track}>
                                <Progress.Indicator
                                    className={styles.progress.indicator}
                                />
                            </Progress.Track>
                        </Progress.Root>
                        <ToggleGroup
                            aria-label="View"
                            defaultValue={["list"]}
                            className={styles.toggleGroup}
                        >
                            {VIEWS.map((view) => (
                                <Toggle
                                    key={view.value}
                                    value={view.value}
                                    className={styles.toggle}
                                >
                                    {view.label}
                                </Toggle>
                            ))}
                        </ToggleGroup>
                    </Tabs.Panel>
                    <Tabs.Panel value="members" className={styles.tabs.panel}>
                        <ul className={styles.members}>
                            {MEMBERS.map((member) => (
                                <li key={member.name} className={styles.row}>
                                    <Avatar.Root className={styles.avatar.root}>
                                        <Avatar.Fallback
                                            className={styles.avatar.fallback}
                                        >
                                            {member.initials}
                                        </Avatar.Fallback>
                                    </Avatar.Root>
                                    {member.name}
                                </li>
                            ))}
                        </ul>
                    </Tabs.Panel>
                </div>
            </Tabs.Root>
            <div className={styles.actions}>
                <Menu.Root>
                    <Menu.Trigger className={styles.menu.trigger}>
                        Options
                    </Menu.Trigger>
                    <Menu.Portal>
                        <Menu.Positioner
                            sideOffset={4}
                            className={styles.menu.positioner}
                        >
                            <Menu.Popup className={styles.menu.popup}>
                                <Menu.Item className={styles.menu.item}>
                                    Rename
                                </Menu.Item>
                                <Menu.Item className={styles.menu.item}>
                                    Duplicate
                                </Menu.Item>
                                <Menu.Separator
                                    className={styles.menu.separator}
                                />
                                <Menu.Item
                                    disabled
                                    className={styles.menu.item}
                                >
                                    Archive
                                </Menu.Item>
                            </Menu.Popup>
                        </Menu.Positioner>
                    </Menu.Portal>
                </Menu.Root>
                <Tooltip.Root>
                    <Tooltip.Trigger className={styles.tooltip.trigger}>
                        Copy link
                    </Tooltip.Trigger>
                    <Tooltip.Portal>
                        <Tooltip.Positioner
                            sideOffset={8}
                            className={styles.tooltip.positioner}
                        >
                            <Tooltip.Popup className={styles.tooltip.popup}>
                                <Tooltip.Arrow
                                    className={styles.tooltip.arrow}
                                />
                                Copies the invite link
                            </Tooltip.Popup>
                        </Tooltip.Positioner>
                    </Tooltip.Portal>
                </Tooltip.Root>
                <Dialog.Root>
                    <Dialog.Trigger className={styles.dialog.trigger}>
                        Invite
                    </Dialog.Trigger>
                    <Dialog.Portal>
                        <Dialog.Backdrop className={styles.dialog.backdrop} />
                        <Dialog.Popup className={styles.dialog.popup}>
                            <Dialog.Title className={styles.dialog.title}>
                                Invite a teammate
                            </Dialog.Title>
                            <Dialog.Description
                                className={styles.dialog.description}
                            >
                                They get an email with a link to join the team.
                            </Dialog.Description>
                            <div className={styles.form}>
                                <label className={styles.dialogField}>
                                    Email
                                    <input
                                        type="email"
                                        className={styles.input}
                                        defaultValue="grace@example.com"
                                    />
                                </label>
                            </div>
                            <div className={styles.dialogActions}>
                                <Dialog.Close className={styles.dialog.close}>
                                    Cancel
                                </Dialog.Close>
                                <Dialog.Close className={styles.dialog.close}>
                                    Send invite
                                </Dialog.Close>
                            </div>
                        </Dialog.Popup>
                    </Dialog.Portal>
                </Dialog.Root>
            </div>
        </section>
    );
}

/** What the team hears about: one radio of three, and a checkbox. */
function Notifications() {
    return (
        <section aria-labelledby="notifications" className={styles.card}>
            <h2 id="notifications" className={styles.heading}>
                Notifications
            </h2>
            <RadioGroup
                aria-labelledby="notifications"
                defaultValue="mentions"
                className={styles.radioGroup}
            >
                {ALERTS.map((alert) => (
                    <div key={alert.value} className={styles.row}>
                        <Radio.Root
                            id={alert.value}
                            value={alert.value}
                            className={styles.radio.root}
                        >
                            <Radio.Indicator
                                className={styles.radio.indicator}
                            />
                        </Radio.Root>
                        <label htmlFor={alert.value}>{alert.label}</label>
                    </div>
                ))}
            </RadioGroup>
            <div className={styles.row}>
                <Checkbox.Root
                    id="summary"
                    defaultChecked
                    className={styles.checkbox.root}
                >
                    <Checkbox.Indicator className={styles.checkbox.indicator} />
                </Checkbox.Root>
                <label htmlFor="summary">Weekly summary</label>
            </div>
        </section>
    );
}

// A few of the primitives on one page, the way an app composes them: a calendar, a form of five
// controls, tabs over a progress bar, a toggle group and avatars, a menu, a tooltip and a modal
// dialog, then a radio group and a checkbox. Each keeps the keyboard, focus and ARIA of its own
// pattern.
export default function Showcase() {
    return (
        <div className={styles.grid}>
            <LaunchDate />
            <WorkspaceForm />
            <div className={styles.column}>
                <Team />
                <Notifications />
            </div>
        </div>
    );
}
