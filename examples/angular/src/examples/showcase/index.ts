import { NgTemplateOutlet } from "@angular/common";
import { Component, computed, signal } from "@angular/core";
import {
    AccordionHeader,
    AccordionItem,
    AccordionPanel,
    AccordionRoot,
    AccordionTrigger,
} from "@fragiola/primitives-angular/accordion";
import {
    AvatarFallback,
    AvatarRoot,
} from "@fragiola/primitives-angular/avatar";
import {
    CalendarCell,
    CalendarGrid,
    CalendarGridBody,
    CalendarGridHeader,
    CalendarHeaderCell,
    CalendarHeading,
    CalendarNextButton,
    CalendarPrevButton,
    CalendarRoot,
    CalendarRow,
    type PlainDate,
} from "@fragiola/primitives-angular/calendar";
import {
    CheckboxIndicator,
    CheckboxRoot,
} from "@fragiola/primitives-angular/checkbox";
import {
    CollapsiblePanel,
    CollapsibleRoot,
    CollapsibleTrigger,
} from "@fragiola/primitives-angular/collapsible";
import {
    DialogBackdrop,
    DialogClose,
    DialogDescription,
    DialogPopup,
    DialogPortal,
    DialogRoot,
    DialogTitle,
    DialogTrigger,
} from "@fragiola/primitives-angular/dialog";
import {
    FieldControl,
    FieldLabel,
    FieldRoot,
} from "@fragiola/primitives-angular/field";
import { Label } from "@fragiola/primitives-angular/label";
import {
    MenuItem,
    MenuPopup,
    MenuPortal,
    MenuPositioner,
    MenuRoot,
    MenuSeparator,
    MenuTrigger,
} from "@fragiola/primitives-angular/menu";
import {
    MeterIndicator,
    MeterLabel,
    MeterRoot,
    MeterTrack,
    MeterValue,
} from "@fragiola/primitives-angular/meter";
import {
    NumberFieldDecrement,
    NumberFieldGroup,
    NumberFieldIncrement,
    NumberFieldInput,
    NumberFieldRoot,
} from "@fragiola/primitives-angular/number-field";
import {
    OTPFieldInput,
    OTPFieldRoot,
} from "@fragiola/primitives-angular/otp-field";
import {
    PaginationEllipsis,
    PaginationItem,
    PaginationNext,
    PaginationPrevious,
    type PaginationRangeItem,
    PaginationRoot,
} from "@fragiola/primitives-angular/pagination";
import {
    PasswordInputInput,
    PasswordInputRoot,
    PasswordInputVisibilityTrigger,
} from "@fragiola/primitives-angular/password-input";
import {
    ProgressIndicator,
    ProgressLabel,
    ProgressRoot,
    ProgressTrack,
    ProgressValue,
} from "@fragiola/primitives-angular/progress";
import { RadioIndicator, RadioRoot } from "@fragiola/primitives-angular/radio";
import { RadioGroup } from "@fragiola/primitives-angular/radio-group";
import { RatingItem, RatingRoot } from "@fragiola/primitives-angular/rating";
import {
    SegmentedControlIndicator,
    SegmentedControlItem,
    SegmentedControlItemText,
    SegmentedControlRoot,
} from "@fragiola/primitives-angular/segmented-control";
import {
    SelectItem,
    SelectItemIndicator,
    SelectList,
    SelectPopup,
    SelectPortal,
    SelectPositioner,
    SelectRoot,
    SelectTrigger,
    SelectValue,
} from "@fragiola/primitives-angular/select";
import {
    SliderControl,
    SliderIndicator,
    SliderLabel,
    SliderRoot,
    SliderThumb,
    SliderTrack,
    SliderValue,
} from "@fragiola/primitives-angular/slider";
import { SwitchRoot, SwitchThumb } from "@fragiola/primitives-angular/switch";
import {
    TabsIndicator,
    TabsList,
    TabsPanel,
    TabsRoot,
    TabsTab,
} from "@fragiola/primitives-angular/tabs";
import {
    TagsInputClearTrigger,
    TagsInputControl,
    TagsInputInput,
    TagsInputRoot,
    TagsInputTag,
    TagsInputTagRemove,
    TagsInputTagText,
} from "@fragiola/primitives-angular/tags-input";
import { Toggle } from "@fragiola/primitives-angular/toggle";
import { ToggleGroup } from "@fragiola/primitives-angular/toggle-group";
import {
    TooltipArrow,
    TooltipPopup,
    TooltipPortal,
    TooltipPositioner,
    TooltipRoot,
    TooltipTrigger,
} from "@fragiola/primitives-angular/tooltip";
import { styles } from "./styles.ts";

const pad = (value: number) => String(value).padStart(2, "0");
/** `2026-11-24`: a day's key. */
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

// Many of the primitives on one page, the way an app composes them. First row: a calendar, a form
// of five controls, tabs over a progress bar, a toggle group and avatars, a menu, a tooltip and a
// modal dialog, a radio group and a checkbox. Second row: a password input and a one-time code, an
// accordion with its pager, then a rating, a tags input, a segmented control, a meter and a
// collapsible. Each keeps the keyboard, focus and ARIA of its own pattern.
@Component({
    selector: "example-showcase",
    imports: [
        NgTemplateOutlet,
        PasswordInputRoot,
        PasswordInputInput,
        PasswordInputVisibilityTrigger,
        OTPFieldRoot,
        OTPFieldInput,
        AccordionRoot,
        AccordionItem,
        AccordionHeader,
        AccordionTrigger,
        AccordionPanel,
        PaginationRoot,
        PaginationItem,
        PaginationEllipsis,
        PaginationPrevious,
        PaginationNext,
        RatingRoot,
        RatingItem,
        TagsInputRoot,
        TagsInputControl,
        TagsInputTag,
        TagsInputTagText,
        TagsInputTagRemove,
        TagsInputInput,
        TagsInputClearTrigger,
        SegmentedControlRoot,
        SegmentedControlItem,
        SegmentedControlItemText,
        SegmentedControlIndicator,
        MeterRoot,
        MeterLabel,
        MeterValue,
        MeterTrack,
        MeterIndicator,
        CollapsibleRoot,
        CollapsibleTrigger,
        CollapsiblePanel,
        CalendarRoot,
        CalendarPrevButton,
        CalendarHeading,
        CalendarNextButton,
        CalendarGrid,
        CalendarGridHeader,
        CalendarHeaderCell,
        CalendarGridBody,
        CalendarRow,
        CalendarCell,
        FieldRoot,
        FieldLabel,
        FieldControl,
        SelectRoot,
        SelectTrigger,
        SelectValue,
        SelectPortal,
        SelectPositioner,
        SelectPopup,
        SelectList,
        SelectItem,
        SelectItemIndicator,
        Label,
        NumberFieldRoot,
        NumberFieldGroup,
        NumberFieldInput,
        NumberFieldIncrement,
        NumberFieldDecrement,
        SliderRoot,
        SliderLabel,
        SliderValue,
        SliderControl,
        SliderTrack,
        SliderIndicator,
        SliderThumb,
        SwitchRoot,
        SwitchThumb,
        TabsRoot,
        TabsList,
        TabsTab,
        TabsIndicator,
        TabsPanel,
        ProgressRoot,
        ProgressLabel,
        ProgressValue,
        ProgressTrack,
        ProgressIndicator,
        Toggle,
        ToggleGroup,
        AvatarRoot,
        AvatarFallback,
        MenuRoot,
        MenuTrigger,
        MenuPortal,
        MenuPositioner,
        MenuPopup,
        MenuItem,
        MenuSeparator,
        TooltipRoot,
        TooltipTrigger,
        TooltipPortal,
        TooltipPositioner,
        TooltipPopup,
        TooltipArrow,
        DialogRoot,
        DialogTrigger,
        DialogPortal,
        DialogBackdrop,
        DialogPopup,
        DialogTitle,
        DialogDescription,
        DialogClose,
        RadioGroup,
        RadioRoot,
        RadioIndicator,
        CheckboxRoot,
        CheckboxIndicator,
    ],
    template: `
        <div [class]="styles.grid">
            <!-- A launch day: a month to move through with the arrows, and the day chosen under it. -->
            <section aria-labelledby="launch" [class]="styles.card">
                <h2 id="launch" [class]="styles.heading">Launch date</h2>
                <div calendarRoot [(value)]="day" locale="en-US" [class]="styles.calendar.root">
                    <div [class]="styles.calendarHeader">
                        <button calendarPrevButton aria-label="Previous month" [class]="styles.calendar.prevButton">‹</button>
                        <h2 calendarHeading #heading="calendarHeading" [class]="styles.calendar.heading">{{ heading.month() }}</h2>
                        <button calendarNextButton aria-label="Next month" [class]="styles.calendar.nextButton">›</button>
                    </div>
                    <table calendarGrid [class]="styles.calendar.grid">
                        <thead calendarGridHeader #header="calendarGridHeader">
                            <tr>
                                @for (weekday of header.weekdays(); track weekday.index) {
                                    <th calendarHeaderCell [weekday]="weekday" [class]="styles.calendar.headerCell">{{ weekday.short }}</th>
                                }
                            </tr>
                        </thead>
                        <tbody calendarGridBody #body="calendarGridBody">
                            @for (week of body.weeks(); track weekKey(week)) {
                                <tr calendarRow>
                                    @for (date of week; track iso(date)) {
                                        <td calendarCell #cell="calendarCell" [date]="date" [class]="styles.calendar.cell">{{ cell.dayNumber() }}</td>
                                    }
                                </tr>
                            }
                        </tbody>
                    </table>
                </div>
                <p role="status" [class]="styles.status">{{ status() }}</p>
            </section>

            <!-- A workspace's settings: a text field, a select, a number field, a slider and a switch. -->
            <section aria-labelledby="workspace" [class]="styles.card">
                <h2 id="workspace" [class]="styles.heading">New workspace</h2>
                <div fieldRoot [name]="'name'" [class]="styles.field.root">
                    <label fieldLabel [class]="styles.field.label">Name</label>
                    <input fieldControl value="Analytical Engine" [class]="styles.field.control" />
                </div>
                <div [class]="styles.stack">
                    <label for="plan" [class]="styles.label">Plan</label>
                    <ng-container selectRoot [items]="plans" defaultValue="pro" name="plan">
                        <button selectTrigger id="plan" [class]="styles.select.trigger"><span selectValue [class]="styles.select.value"></span></button>
                        <ng-container *selectPortal>
                            <div selectPositioner [class]="styles.select.positioner">
                                <div selectPopup [class]="styles.select.popup">
                                    <div selectList [class]="styles.select.list">
                                        @for (plan of plans; track plan.value) {
                                            <div selectItem [value]="plan.value" [class]="styles.select.item">{{ plan.label }}<span *selectItemIndicator [class]="styles.select.itemIndicator">✓</span></div>
                                        }
                                    </div>
                                </div>
                            </div>
                        </ng-container>
                    </ng-container>
                </div>
                <div [class]="styles.stack">
                    <label label for="seats" [class]="styles.label">Seats</label>
                    <div numberFieldRoot [id]="'seats'" [defaultValue]="5" [min]="1" [max]="50" [class]="styles.numberField.root">
                        <div numberFieldGroup [class]="styles.numberField.group">
                            <button numberFieldDecrement aria-label="Fewer seats" [class]="styles.numberField.decrement">−</button>
                            <input numberFieldInput [class]="styles.numberField.input" />
                            <button numberFieldIncrement aria-label="More seats" [class]="styles.numberField.increment">+</button>
                        </div>
                    </div>
                </div>
                <div sliderRoot [defaultValue]="40" [format]="gigabytes" locale="en-US" [class]="styles.slider.root">
                    <div [class]="styles.between">
                        <div sliderLabel [class]="styles.slider.label">Storage</div>
                        <output sliderValue [class]="styles.slider.value"></output>
                    </div>
                    <div sliderControl [class]="styles.slider.control">
                        <div sliderTrack [class]="styles.slider.track"><div sliderIndicator [class]="styles.slider.indicator"></div></div>
                        <div sliderThumb [class]="styles.slider.thumb"></div>
                    </div>
                </div>
                <div [class]="styles.row">
                    <button switchRoot id="updates" defaultChecked [class]="styles.switch.root"><span switchThumb [class]="styles.switch.thumb"></span></button>
                    <label for="updates">Email me updates</label>
                </div>
            </section>

            <div [class]="styles.column">
                <!-- The team: tabs over its usage and its members, then a menu, a tooltip and a dialog. -->
                <section aria-labelledby="team" [class]="styles.card">
                    <h2 id="team" [class]="styles.heading">Team</h2>
                    <div tabsRoot defaultValue="overview" [class]="styles.tabs.root">
                        <div tabsList aria-label="Team" [class]="styles.tabs.list">
                            <button tabsTab value="overview" [class]="styles.tabs.tab">Overview</button>
                            <button tabsTab value="members" [class]="styles.tabs.tab">Members</button>
                            <span *tabsIndicator [class]="styles.tabs.indicator"></span>
                        </div>
                        <div [class]="styles.tabs.panels">
                            <div *tabsPanel="'overview'" [class]="styles.tabs.panel">
                                <div progressRoot [value]="128" max="512" [format]="gigabytes" [class]="styles.progress.root">
                                    <span progressLabel [class]="styles.progress.label">Storage used</span>
                                    <span progressValue [class]="styles.progress.value"></span>
                                    <div progressTrack [class]="styles.progress.track"><div progressIndicator [class]="styles.progress.indicator"></div></div>
                                </div>
                                <div toggleGroup aria-label="View" [defaultValue]="initialView" [class]="styles.toggleGroup">
                                    @for (view of views; track view.value) {
                                        <button toggle [value]="view.value" [class]="styles.toggle">{{ view.label }}</button>
                                    }
                                </div>
                            </div>
                            <div *tabsPanel="'members'" [class]="styles.tabs.panel">
                                <ul [class]="styles.members">
                                    @for (member of members; track member.name) {
                                        <li [class]="styles.row">
                                            <span avatarRoot [class]="styles.avatar.root"><span *avatarFallback [class]="styles.avatar.fallback">{{ member.initials }}</span></span>
                                            {{ member.name }}
                                        </li>
                                    }
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div [class]="styles.actions">
                        <ng-container menuRoot>
                            <button menuTrigger [class]="styles.menu.trigger">Options</button>
                            <ng-container *menuPortal>
                                <div menuPositioner [sideOffset]="4" [class]="styles.menu.positioner">
                                    <div menuPopup [class]="styles.menu.popup">
                                        <div menuItem [class]="styles.menu.item">Rename</div>
                                        <div menuItem [class]="styles.menu.item">Duplicate</div>
                                        <div menuSeparator [class]="styles.menu.separator"></div>
                                        <div menuItem [disabled]="true" [class]="styles.menu.item">Archive</div>
                                    </div>
                                </div>
                            </ng-container>
                        </ng-container>
                        <ng-container tooltipRoot>
                            <button tooltipTrigger [class]="styles.tooltip.trigger">Copy link</button>
                            <ng-container *tooltipPortal>
                                <div tooltipPositioner [sideOffset]="8" [class]="styles.tooltip.positioner">
                                    <div tooltipPopup [class]="styles.tooltip.popup">
                                        <div tooltipArrow [class]="styles.tooltip.arrow"></div>
                                        Copies the invite link
                                    </div>
                                </div>
                            </ng-container>
                        </ng-container>
                        <ng-container dialogRoot>
                            <button dialogTrigger [class]="styles.dialog.trigger">Invite</button>
                            <ng-container *dialogPortal>
                                <div dialogBackdrop [class]="styles.dialog.backdrop"></div>
                                <div dialogPopup [class]="styles.dialog.popup">
                                    <h2 dialogTitle [class]="styles.dialog.title">Invite a teammate</h2>
                                    <p dialogDescription [class]="styles.dialog.description">They get an email with a link to join the team.</p>
                                    <div [class]="styles.form">
                                        <label [class]="styles.dialogField">
                                            Email
                                            <input type="email" [class]="styles.input" value="grace@example.com" />
                                        </label>
                                    </div>
                                    <div [class]="styles.dialogActions">
                                        <button dialogClose [class]="styles.dialog.close">Cancel</button>
                                        <button dialogClose [class]="styles.dialog.close">Send invite</button>
                                    </div>
                                </div>
                            </ng-container>
                        </ng-container>
                    </div>
                </section>

                <!-- What the team hears about: one radio of three, and a checkbox. -->
                <section aria-labelledby="notifications" [class]="styles.card">
                    <h2 id="notifications" [class]="styles.heading">Notifications</h2>
                    <div radioGroup aria-labelledby="notifications" defaultValue="mentions" [class]="styles.radioGroup">
                        @for (alert of alerts; track alert.value) {
                            <div [class]="styles.row">
                                <button radioRoot [id]="alert.value" [value]="alert.value" [class]="styles.radio.root"><span *radioIndicator [class]="styles.radio.indicator"></span></button>
                                <label [for]="alert.value">{{ alert.label }}</label>
                            </div>
                        }
                    </div>
                    <div [class]="styles.row">
                        <button checkboxRoot id="summary" defaultChecked [class]="styles.checkbox.root"><span *checkboxIndicator [class]="styles.checkbox.indicator"></span></button>
                        <label for="summary">Weekly summary</label>
                    </div>
                </section>
            </div>

            <!-- Signing in: an email, a password that can be shown, and a six-digit code. -->
            <section aria-labelledby="sign-in" [class]="styles.card">
                <h2 id="sign-in" [class]="styles.heading">Sign in</h2>
                <form [class]="styles.signIn" (submit)="signIn($event)">
                    <div [class]="styles.stack">
                        <label for="email" [class]="styles.label">Email</label>
                        <input id="email" name="email" type="email" autocomplete="username" value="ada@example.com" [class]="styles.email" />
                    </div>
                    <div [class]="styles.stack">
                        <label for="password" [class]="styles.label">Password</label>
                        <div passwordInputRoot [id]="'password'" [name]="'password'" [class]="styles.passwordInput.root">
                            <input passwordInputInput autocomplete="current-password" [class]="styles.passwordInput.input" />
                            <button passwordInputVisibilityTrigger aria-label="Show password" [class]="styles.passwordInput.visibilityTrigger">
                                <svg [attr.class]="styles.passwordInput.show" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                                    <circle cx="12" cy="12" r="3" />
                                </svg>
                                <svg [attr.class]="styles.passwordInput.hide" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                                    <path d="M3 3l18 18" />
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div [class]="styles.stack">
                        <label label id="code-label" for="code" [class]="styles.label">Verification code</label>
                        <div otpFieldRoot [id]="'code'" [length]="6" aria-labelledby="code-label" (valueComplete)="signInStatus.set('Code ' + $event.value + ' entered.')" [class]="styles.otpField.root">
                            @for (slot of slots; track slot) {
                                <input otpFieldInput [attr.aria-label]="'Digit ' + slot + ' of 6'" [class]="styles.otpField.input" />
                            }
                        </div>
                    </div>
                    <button type="submit" [class]="styles.submit">Sign in</button>
                    <p role="status" [class]="styles.text">{{ signInStatus() }}</p>
                </form>
            </section>

            <!-- Questions three at a time: an accordion, and the pager that chooses its page. -->
            <section aria-labelledby="faq" [class]="styles.card">
                <h2 id="faq" [class]="styles.heading">Questions</h2>
                <div accordionRoot [defaultValue]="openQuestion" [class]="styles.accordion.root">
                    @for (item of questions(); track item.question) {
                        <div accordionItem [value]="item.question" [class]="styles.accordion.item">
                            <h3 accordionHeader [class]="styles.accordion.header">
                                <button accordionTrigger [class]="styles.accordion.trigger">{{ item.question }}</button>
                            </h3>
                            <div *accordionPanel [class]="styles.accordion.panel">
                                <p [class]="styles.text">{{ item.answer }}</p>
                            </div>
                        </div>
                    }
                </div>
                <nav paginationRoot #pager="paginationRoot" aria-label="Questions pages" [total]="questionCount" [pageSize]="pageSize" [(page)]="page" [class]="styles.pagination.root">
                    <div [class]="styles.pagination.list">
                        <button paginationPrevious aria-label="Previous page" [class]="styles.pagination.control">‹</button>
                        @for (item of pager.items(); track pageKey(item)) {
                            @if (item.type === "page") {
                                <button paginationItem [value]="item.value" [class]="styles.pagination.item">{{ item.value }}</button>
                            } @else {
                                <span paginationEllipsis [class]="styles.pagination.ellipsis">…</span>
                            }
                        }
                        <button paginationNext aria-label="Next page" [class]="styles.pagination.control">›</button>
                    </div>
                </nav>
            </section>

            <!-- A review: stars, labels typed as tags, a priority, the quota and a section that folds. -->
            <section aria-labelledby="feedback" [class]="styles.card">
                <h2 id="feedback" [class]="styles.heading">Feedback</h2>
                <ng-template #star>
                    <svg [attr.class]="styles.rating.star" viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="starPath" /></svg>
                    <span [class]="styles.rating.fill" aria-hidden="true"><svg [attr.class]="styles.rating.star" viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="starPath" /></svg></span>
                </ng-template>
                <div [class]="styles.stack">
                    <span id="score-label" [class]="styles.label">Your rating</span>
                    <div ratingRoot #rating="ratingRoot" aria-labelledby="score-label" [(value)]="score" [class]="styles.rating.root">
                        @for (index of rating.items(); track index) {
                            <button ratingItem [index]="index" [attr.aria-label]="starName(index)" [class]="styles.rating.item"><ng-container *ngTemplateOutlet="star" /></button>
                        }
                    </div>
                </div>
                <div [class]="styles.stack">
                    <label for="labels" [class]="styles.label">Labels</label>
                    <div tagsInputRoot #tags="tagsInputRoot" [defaultValue]="initialLabels" [class]="styles.tagsInput.root">
                        <div tagsInputControl [class]="styles.tagsInput.control">
                            @for (tag of tags.tags(); track $index) {
                                <div tagsInputTag [index]="$index" [class]="styles.tagsInput.tag">
                                    <span tagsInputTagText [class]="styles.tagsInput.tagText">{{ tag }}</span>
                                    <button tagsInputTagRemove [attr.aria-label]="'Remove ' + tag" [class]="styles.tagsInput.tagRemove">×</button>
                                </div>
                            }
                            <input tagsInputInput id="labels" [class]="styles.tagsInput.input" />
                        </div>
                        <button tagsInputClearTrigger aria-label="Clear labels" [class]="styles.tagsInput.clearTrigger">×</button>
                    </div>
                </div>
                <div [class]="styles.stack">
                    <span id="priority-label" [class]="styles.label">Priority</span>
                    <div segmentedControlRoot aria-labelledby="priority-label" defaultValue="medium" [class]="styles.segmentedControl.root">
                        @for (priority of priorities; track priority.value) {
                            <button segmentedControlItem [value]="priority.value" [class]="styles.segmentedControl.item"><span segmentedControlItemText [class]="styles.segmentedControl.itemText">{{ priority.label }}</span></button>
                        }
                        <span *segmentedControlIndicator [class]="styles.segmentedControl.indicator"></span>
                    </div>
                </div>
                <div meterRoot [value]="384" [max]="512" [format]="gigabytes" [class]="styles.meter.root">
                    <span meterLabel [class]="styles.meter.label">Quota</span>
                    <span meterValue [class]="styles.meter.value"></span>
                    <div meterTrack [class]="styles.meter.track"><div meterIndicator [class]="styles.meter.indicator"></div></div>
                </div>
                <div collapsibleRoot [defaultOpen]="true" [class]="styles.collapsible.root">
                    <button collapsibleTrigger [class]="styles.collapsible.trigger">Details</button>
                    <div *collapsiblePanel [class]="styles.collapsible.panel">
                        <p [class]="styles.text">The quota resets on the first day of each month.</p>
                    </div>
                </div>
            </section>
        </div>
    `,
})
export default class Showcase {
    protected readonly styles = styles;
    protected readonly iso = iso;
    protected readonly plans = PLANS;
    protected readonly gigabytes = GIGABYTES;
    protected readonly views = VIEWS;
    protected readonly initialView = ["list"];
    protected readonly alerts = ALERTS;
    protected readonly members = MEMBERS;
    protected readonly day = signal<PlainDate | null>(null);
    protected readonly slots = SLOTS;
    protected readonly signInStatus = signal("Enter the code we sent you.");
    protected readonly questionCount = QUESTIONS.length;
    protected readonly pageSize = PAGE_SIZE;
    protected readonly openQuestion = [QUESTIONS[0]?.question ?? ""];
    protected readonly page = signal(1);
    protected readonly questions = computed(() =>
        QUESTIONS.slice((this.page() - 1) * PAGE_SIZE, this.page() * PAGE_SIZE),
    );
    protected readonly starPath = STAR;
    protected readonly starName = starName;
    protected readonly score = signal(4);
    protected readonly initialLabels = ["design", "docs"];
    protected readonly priorities = PRIORITIES;

    protected signIn(event: Event): void {
        event.preventDefault();
        const data = new FormData(event.target as HTMLFormElement);
        this.signInStatus.set(`Signed in as ${String(data.get("email"))}.`);
    }

    protected pageKey(item: PaginationRangeItem): string | number {
        return item.type === "page" ? item.value : item.position;
    }

    protected weekKey(week: readonly PlainDate[]): string {
        return week.map(iso).join();
    }

    protected status(): string {
        const day = this.day();
        return day === null ? "Choose a day." : `Launching ${format(day)}`;
    }
}
