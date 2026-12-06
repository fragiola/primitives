import { Component, signal } from "@angular/core";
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
    NumberFieldDecrement,
    NumberFieldGroup,
    NumberFieldIncrement,
    NumberFieldInput,
    NumberFieldRoot,
} from "@fragiola/primitives-angular/number-field";
import {
    ProgressIndicator,
    ProgressLabel,
    ProgressRoot,
    ProgressTrack,
    ProgressValue,
} from "@fragiola/primitives-angular/progress";
import { RadioIndicator, RadioRoot } from "@fragiola/primitives-angular/radio";
import { RadioGroup } from "@fragiola/primitives-angular/radio-group";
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
const MEMBERS = [
    { initials: "AL", name: "Ada Lovelace" },
    { initials: "GH", name: "Grace Hopper" },
    { initials: "KJ", name: "Katherine Johnson" },
];

// A few of the primitives on one page, the way an app composes them: a calendar, a form of five
// controls, tabs over a progress bar, a toggle group and avatars, a menu, a tooltip and a modal
// dialog, then a radio group and a checkbox. Each keeps the keyboard, focus and ARIA of its own
// pattern.
@Component({
    selector: "example-showcase",
    imports: [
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

    protected weekKey(week: readonly PlainDate[]): string {
        return week.map(iso).join();
    }

    protected status(): string {
        const day = this.day();
        return day === null ? "Choose a day." : `Launching ${format(day)}`;
    }
}
