import { Accordion } from "@fragiola/primitives-react/accordion";
import { Avatar } from "@fragiola/primitives-react/avatar";
import { Calendar, type PlainDate } from "@fragiola/primitives-react/calendar";
import { Checkbox } from "@fragiola/primitives-react/checkbox";
import { Collapsible } from "@fragiola/primitives-react/collapsible";
import { Dialog } from "@fragiola/primitives-react/dialog";
import { Field } from "@fragiola/primitives-react/field";
import { Label } from "@fragiola/primitives-react/label";
import { Menu } from "@fragiola/primitives-react/menu";
import { Meter } from "@fragiola/primitives-react/meter";
import { NumberField } from "@fragiola/primitives-react/number-field";
import { OTPField } from "@fragiola/primitives-react/otp-field";
import { Pagination } from "@fragiola/primitives-react/pagination";
import { PasswordInput } from "@fragiola/primitives-react/password-input";
import { Progress } from "@fragiola/primitives-react/progress";
import { Radio } from "@fragiola/primitives-react/radio";
import { RadioGroup } from "@fragiola/primitives-react/radio-group";
import { Rating } from "@fragiola/primitives-react/rating";
import { SegmentedControl } from "@fragiola/primitives-react/segmented-control";
import { Select } from "@fragiola/primitives-react/select";
import { Slider } from "@fragiola/primitives-react/slider";
import { Switch } from "@fragiola/primitives-react/switch";
import { Tabs } from "@fragiola/primitives-react/tabs";
import { TagsInput } from "@fragiola/primitives-react/tags-input";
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
const STAR =
    "M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7-6.3-3.8-6.3 3.8 1.7-7L2 9.5l7.1-.6z";
/** A star's name: "1 star", "2 stars", ... */
const starName = (index: number) => (index === 1 ? "1 star" : `${index} stars`);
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

/** Signing in: an email, a password that can be shown, and a six-digit code. */
function SignIn() {
    const [status, setStatus] = useState("Enter the code we sent you.");
    return (
        <section aria-labelledby="sign-in" className={styles.card}>
            <h2 id="sign-in" className={styles.heading}>
                Sign in
            </h2>
            <form
                className={styles.signIn}
                onSubmit={(event) => {
                    event.preventDefault();
                    const data = new FormData(event.currentTarget);
                    setStatus(`Signed in as ${String(data.get("email"))}.`);
                }}
            >
                <div className={styles.stack}>
                    <label htmlFor="email" className={styles.label}>
                        Email
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="username"
                        defaultValue="ada@example.com"
                        className={styles.email}
                    />
                </div>
                <div className={styles.stack}>
                    <label htmlFor="password" className={styles.label}>
                        Password
                    </label>
                    <PasswordInput.Root
                        id="password"
                        name="password"
                        className={styles.passwordInput.root}
                    >
                        <PasswordInput.Input
                            autoComplete="current-password"
                            className={styles.passwordInput.input}
                        />
                        <PasswordInput.VisibilityTrigger
                            aria-label="Show password"
                            className={styles.passwordInput.visibilityTrigger}
                        >
                            <svg
                                className={styles.passwordInput.show}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                aria-hidden="true"
                            >
                                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                                <circle cx="12" cy="12" r="3" />
                            </svg>
                            <svg
                                className={styles.passwordInput.hide}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                aria-hidden="true"
                            >
                                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                                <path d="M3 3l18 18" />
                            </svg>
                        </PasswordInput.VisibilityTrigger>
                    </PasswordInput.Root>
                </div>
                <div className={styles.stack}>
                    <Label
                        id="code-label"
                        htmlFor="code"
                        className={styles.label}
                    >
                        Verification code
                    </Label>
                    <OTPField.Root
                        id="code"
                        length={6}
                        aria-labelledby="code-label"
                        onValueComplete={(code) =>
                            setStatus(`Code ${code} entered.`)
                        }
                        className={styles.otpField.root}
                    >
                        {SLOTS.map((slot) => (
                            <OTPField.Input
                                key={slot}
                                aria-label={`Digit ${slot} of 6`}
                                className={styles.otpField.input}
                            />
                        ))}
                    </OTPField.Root>
                </div>
                <button type="submit" className={styles.submit}>
                    Sign in
                </button>
                <p role="status" className={styles.text}>
                    {status}
                </p>
            </form>
        </section>
    );
}

/** Questions three at a time: an accordion, and the pager that chooses its page. */
function Faq() {
    const [page, setPage] = useState(1);
    const questions = QUESTIONS.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    return (
        <section aria-labelledby="faq" className={styles.card}>
            <h2 id="faq" className={styles.heading}>
                Questions
            </h2>
            <Accordion.Root
                defaultValue={[QUESTIONS[0]?.question ?? ""]}
                className={styles.accordion.root}
            >
                {questions.map((item) => (
                    <Accordion.Item
                        key={item.question}
                        value={item.question}
                        className={styles.accordion.item}
                    >
                        <Accordion.Header className={styles.accordion.header}>
                            <Accordion.Trigger
                                className={styles.accordion.trigger}
                            >
                                {item.question}
                            </Accordion.Trigger>
                        </Accordion.Header>
                        <Accordion.Panel className={styles.accordion.panel}>
                            <p className={styles.text}>{item.answer}</p>
                        </Accordion.Panel>
                    </Accordion.Item>
                ))}
            </Accordion.Root>
            <Pagination.Root
                aria-label="Questions pages"
                total={QUESTIONS.length}
                pageSize={PAGE_SIZE}
                page={page}
                onPageChange={setPage}
                className={styles.pagination.root}
            >
                {({ items }) => (
                    <div className={styles.pagination.list}>
                        <Pagination.Previous
                            aria-label="Previous page"
                            className={styles.pagination.control}
                        >
                            ‹
                        </Pagination.Previous>
                        {items.map((item) =>
                            item.type === "page" ? (
                                <Pagination.Item
                                    key={item.value}
                                    value={item.value}
                                    className={styles.pagination.item}
                                >
                                    {item.value}
                                </Pagination.Item>
                            ) : (
                                <Pagination.Ellipsis
                                    key={item.position}
                                    className={styles.pagination.ellipsis}
                                >
                                    …
                                </Pagination.Ellipsis>
                            ),
                        )}
                        <Pagination.Next
                            aria-label="Next page"
                            className={styles.pagination.control}
                        >
                            ›
                        </Pagination.Next>
                    </div>
                )}
            </Pagination.Root>
        </section>
    );
}

/** A review: stars, labels typed as tags, a priority, the quota and a section that folds. */
function Feedback() {
    const [score, setScore] = useState(4);
    return (
        <section aria-labelledby="feedback" className={styles.card}>
            <h2 id="feedback" className={styles.heading}>
                Feedback
            </h2>
            <div className={styles.stack}>
                <span id="score-label" className={styles.label}>
                    Your rating
                </span>
                <Rating.Root
                    aria-labelledby="score-label"
                    value={score}
                    onValueChange={setScore}
                    className={styles.rating.root}
                >
                    {({ items }) =>
                        items.map((index) => (
                            <Rating.Item
                                key={index}
                                index={index}
                                aria-label={starName(index)}
                                className={styles.rating.item}
                            >
                                <svg
                                    className={styles.rating.star}
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path d={STAR} />
                                </svg>
                                <span
                                    className={styles.rating.fill}
                                    aria-hidden="true"
                                >
                                    <svg
                                        className={styles.rating.star}
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path d={STAR} />
                                    </svg>
                                </span>
                            </Rating.Item>
                        ))
                    }
                </Rating.Root>
            </div>
            <div className={styles.stack}>
                <label htmlFor="labels" className={styles.label}>
                    Labels
                </label>
                <TagsInput.Root
                    defaultValue={["design", "docs"]}
                    className={styles.tagsInput.root}
                >
                    {({ value }) => (
                        <>
                            <TagsInput.Control
                                className={styles.tagsInput.control}
                            >
                                {value.map((tag, index) => (
                                    <TagsInput.Tag
                                        // biome-ignore lint/suspicious/noArrayIndexKey: a tag is its place in the value
                                        key={index}
                                        index={index}
                                        className={styles.tagsInput.tag}
                                    >
                                        <TagsInput.TagText
                                            className={styles.tagsInput.tagText}
                                        >
                                            {tag}
                                        </TagsInput.TagText>
                                        <TagsInput.TagRemove
                                            aria-label={`Remove ${tag}`}
                                            className={
                                                styles.tagsInput.tagRemove
                                            }
                                        >
                                            ×
                                        </TagsInput.TagRemove>
                                    </TagsInput.Tag>
                                ))}
                                <TagsInput.Input
                                    id="labels"
                                    className={styles.tagsInput.input}
                                />
                            </TagsInput.Control>
                            <TagsInput.ClearTrigger
                                aria-label="Clear labels"
                                className={styles.tagsInput.clearTrigger}
                            >
                                ×
                            </TagsInput.ClearTrigger>
                        </>
                    )}
                </TagsInput.Root>
            </div>
            <div className={styles.stack}>
                <span id="priority-label" className={styles.label}>
                    Priority
                </span>
                <SegmentedControl.Root
                    aria-labelledby="priority-label"
                    defaultValue="medium"
                    className={styles.segmentedControl.root}
                >
                    {PRIORITIES.map((priority) => (
                        <SegmentedControl.Item
                            key={priority.value}
                            value={priority.value}
                            className={styles.segmentedControl.item}
                        >
                            <SegmentedControl.ItemText
                                className={styles.segmentedControl.itemText}
                            >
                                {priority.label}
                            </SegmentedControl.ItemText>
                        </SegmentedControl.Item>
                    ))}
                    <SegmentedControl.Indicator
                        className={styles.segmentedControl.indicator}
                    />
                </SegmentedControl.Root>
            </div>
            <Meter.Root
                value={384}
                max={512}
                format={GIGABYTES}
                className={styles.meter.root}
            >
                <Meter.Label className={styles.meter.label}>Quota</Meter.Label>
                <Meter.Value className={styles.meter.value} />
                <Meter.Track className={styles.meter.track}>
                    <Meter.Indicator className={styles.meter.indicator} />
                </Meter.Track>
            </Meter.Root>
            <Collapsible.Root defaultOpen className={styles.collapsible.root}>
                <Collapsible.Trigger className={styles.collapsible.trigger}>
                    Details
                </Collapsible.Trigger>
                <Collapsible.Panel className={styles.collapsible.panel}>
                    <p className={styles.text}>
                        The quota resets on the first day of each month.
                    </p>
                </Collapsible.Panel>
            </Collapsible.Root>
        </section>
    );
}

// Many of the primitives on one page, the way an app composes them. First row: a calendar, a form
// of five controls, tabs over a progress bar, a toggle group and avatars, a menu, a tooltip and a
// modal dialog, a radio group and a checkbox. Second row: a password input and a one-time code, an
// accordion with its pager, then a rating, a tags input, a segmented control, a meter and a
// collapsible. Each keeps the keyboard, focus and ARIA of its own pattern.
export default function Showcase() {
    return (
        <div className={styles.grid}>
            <LaunchDate />
            <WorkspaceForm />
            <div className={styles.column}>
                <Team />
                <Notifications />
            </div>
            <SignIn />
            <Faq />
            <Feedback />
        </div>
    );
}
