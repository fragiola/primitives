<div align="center" id="top">
  <img src=".github/assets/cover.png" width="900" alt="Primitives" />

  <a href="https://fragiola.com/primitives/examples">Demo</a> &#xa0; | &#xa0; <a href="https://fragiola.com/primitives/docs/getting-started/introduction">Docs</a> &#xa0; | &#xa0; <a href="https://www.npmjs.com/package/@fragiola/primitives">npm</a>
</div>

<div align="center">
  <h1>Primitives</h1>
  <h3>Headless, accessible UI primitives, natively in React, Vue and Angular: the behaviour and the ARIA, styled by you.</h3>
</div>

<p align="center">
  <a href="https://github.com/fragiola/primitives/fork" target="_blank">
    <img src="https://img.shields.io/github/forks/fragiola/primitives?" alt="Badge showing the total of project forks"/>
  </a>

  <a href="https://github.com/fragiola/primitives/stargazers" target="_blank">
    <img src="https://img.shields.io/github/stars/fragiola/primitives?" alt="Badge showing the total of project stars"/>
  </a>

  <a href="https://github.com/fragiola/primitives/commits/main" target="_blank">
    <img src="https://img.shields.io/github/commit-activity/m/fragiola/primitives?" alt="Badge showing average commit frequency per month"/>
  </a>

  <a href="https://github.com/fragiola/primitives/commits/main" target="_blank">
    <img src="https://img.shields.io/github/last-commit/fragiola/primitives?" alt="Badge showing when the last commit was made"/>
  </a>

  <a href="https://github.com/fragiola/primitives/issues" target="_blank">
    <img src="https://img.shields.io/github/issues/fragiola/primitives?" alt="Badge showing the total of project issues"/>
  </a>

  <a href="https://github.com/fragiola/primitives/pulls" target="_blank">
    <img src="https://img.shields.io/github/issues-pr/fragiola/primitives?" alt="Badge showing the total of project pull-requests"/>
  </a>

  <a href="https://www.npmjs.com/package/@fragiola/primitives" target="_blank">
    <img src="https://img.shields.io/npm/v/@fragiola/primitives?color=cb3837" alt="Badge showing the published package version"/>
  </a>

  <a href="https://www.npmjs.com/package/@fragiola/primitives" target="_blank">
    <img src="https://img.shields.io/npm/dm/@fragiola/primitives?color=cb3837" alt="Badge showing the package downloads per month"/>
  </a>

  <a href="https://github.com/fragiola/primitives/blob/main/LICENSE" target="_blank">
    <img src="https://img.shields.io/github/license/fragiola/primitives?color=f85149" alt="Badge showing project license type"/>
  </a>
</p>

<p align="center">
  <a href="#dart-about">About</a> &#xa0; | &#xa0;
  <a href="#sparkles-features">Features</a> &#xa0; | &#xa0;
  <a href="#card_index_dividers-components">Components</a> &#xa0; | &#xa0;
  <a href="#package-packages">Packages</a> &#xa0; | &#xa0;
  <a href="#inbox_tray-installation">Installation</a> &#xa0; | &#xa0;
  <a href="#wrench-usage">Usage</a> &#xa0; | &#xa0;
  <a href="https://fragiola.com/primitives/docs/getting-started/introduction">Docs</a> &#xa0; | &#xa0;
  <a href="#hammer_and_wrench-development">Development</a> &#xa0; | &#xa0;
  <a href="#memo-license">License</a>
</p>

## :dart: About ##

Every app needs the same dialogs, menus, tabs, comboboxes and date pickers, and each one has to get the keyboard, the focus and the ARIA right. **Component libraries ship that behaviour glued to their own look, and most of them live in one framework only.** 😩

**Fragiola Primitives is a library of headless, accessible UI primitives that ships the same catalog with the same behaviour in React, Vue and Angular.** Each component has one spec (its anatomy, API, states, keyboard and focus), and each framework package implements it natively, in that framework's idioms: there is no shared core to adapt. They share only the spec, a framework-free DOM toolkit and one conformance suite. 🧩

**It ships behaviour, accessibility and composable parts, and no CSS, icons or text.** State is exposed as `data-*` attributes and ARIA, and every element names its part with `data-primitives-part`, so Tailwind, plain CSS or anything else styles it. You ship the look. 🎨

&#xa0;

https://github.com/user-attachments/assets/2b3384fc-f3cb-4386-a85e-f93e693e5ec3

## :sparkles: Features ##

- :jigsaw: **86 components**: overlays, menus, navigation, forms, dates, colors, files and more, in each of the three frameworks.

- :scroll: **One spec, three native implementations**: React takes props and `ref`, Vue takes `v-model` and slots, Angular takes standalone directives and two-way bindings.

- :wheelchair: **Accessible by default**: the WAI-ARIA Authoring Practices first, with their roles, keyboard maps, focus trap, inert page and roving tab stop.

- :art: **Styled by you**: no CSS, no class names, no text; every part can be replaced with `render`.

- :scissors: **Only what you import**: one entry per component and per toolkit mechanism, ESM only, no side effects.

- :test_tube: **One conformance suite**: the same behaviour, contract and screenshot tests run against all three frameworks.

- :date: **Dates and times**: calendars, pickers and segmented date and time fields in 13 calendar systems and any time zone.

- :ballot_box_with_check: **Forms**: Field, Fieldset and Form label, describe and validate any control, and show the server's errors.

- :left_right_arrow: **Right-to-left**: arrow keys, sliders and positioned popups follow the reading direction.

- :computer: **Server rendering**: every component renders on the server and hydrates without a mismatch, in each framework.

## :card_index_dividers: Components ##

Today, 86 components in React, Vue and Angular ([`spec/`](spec)), stages 0, 1, 2, 3 and 4 complete (stage 5, the niche components, comes only on demand):

| Group | Components |
| --- | --- |
| Overlays | **Dialog**, **AlertDialog**, **Drawer**, **Popover**, **Tooltip**, **HoverCard**, **Menu** (checkbox and radio items, submenus), **ContextMenu** |
| Notifications | **Toast** (on the toolkit's toast queue, which a plain module can import) |
| Navigation and disclosure | **Tabs**, **NavigationMenu**, **Pagination**, **Collapsible**, **Accordion** |
| Forms | **Field**, **Fieldset**, **Form**, **Button**, **Checkbox** and **CheckboxGroup**, **RadioGroup** and **Radio**, **Switch**, **Slider**, **Select**, **Combobox**, **Autocomplete**, **Listbox** (on the collections mechanism) |
| Virtual and async lists | **ListboxVirtual**, **SelectVirtual**, **ComboboxVirtual**, **AutocompleteVirtual** (opt-in entries on the toolkit's virtualizer), and each framework's async list |
| Inputs | **Label**, **NumberField** (localized text, held buttons, scrub), **OTPField** |
| Dates | **Calendar**, **RangeCalendar**, **DatePicker**, **DateRangePicker**, **DateField**, **TimeField**, **DateRangeField** and **TimeRangeField** (typed in segments, on the toolkit's segment editing and time values), and the pickers' opt-in typed input (**DatePickerInput**, **DateRangePickerInput**); the multiple-date **MultipleCalendar**, **CalendarPreset**, **MonthCalendar**, **YearCalendar** (and their ranges), **MonthPicker**, **YearPicker** (and their ranges) and a calendar's day, month and year views (**CalendarView**); every one of them in 13 calendar systems and the date-time fields and pickers in time zones (the toolkit's `/calendar-systems` and `/time-zone`, injected, computed on `Intl`) |
| Tags and choices | **TagGroup** (a grid of removable, selectable tags), **TagsInput** (tags typed, pasted, edited in place; a form control), **SegmentedControl** (a radio group with a moving Indicator), **Rating** (stars in whole or half steps) |
| Text inputs | **PasswordInput** (a toggle button shows the text, keeping the caret), **SearchField** (Escape and a clear button), **Editable** (a text edited in place, its modes and focus return), **Clipboard** (a copy button, its copied state and a polite announcement) |
| Navigation | **Link** (current and disabled, on your router's link, no router dependency), **Breadcrumbs** (the APG trail, a collapsed middle opening a Menu), **Steps** (a linear process with `aria-current="step"`), **Carousel** (the APG carousel, basic or tabbed, native scroll snapping and the rotation rules) |
| Color controls | **ColorSlider** (one channel along a gradient track), **ColorArea** (two channels on a 2D area, two APG sliders), **ColorWheel** (the hue on a ring, wrapping), **ColorField** (hex or one channel typed, committed on Enter and blur), on the toolkit's color model (`/color`: rgb, hsl and hsb with alpha) |
| Color pickers | **ColorSwatch** (a color over a checkerboard, an image), **ColorSwatchPicker** (a palette, the APG listbox in rows), **ColorPicker** (one color shared by the controls inside it, a format switch, the eyedropper; an inline picker bundles no overlay code), **ColorPickerPopover** (its opt-in popup) |
| Commands and cascades | **Command** (a command palette: the APG combobox with an always shown list of actions, its scorer, nested pages, and the opt-in **CommandVirtual** list), **CascadeSelect** (a select whose popup opens one list per level of a tree) |
| Files | **DropZone** (a drop target for files: drag, paste, or a press that opens the file dialog, with a polite announcement), **FileUpload** (a form control holding a list of files: the checks and their reasons, sizes, image previews, the native form through its hidden file input; the app uploads) |
| Toggles and bars | **Toggle**, **ToggleGroup**, **Toolbar**, **Menubar** (on Menu) |
| Display | **Progress**, **Meter**, **Avatar**, **Separator**, **ScrollArea** (native scrolling, custom scrollbars), **AspectRatio** |

Plus the [direction provider](spec/direction.md) and the render utilities. Stage 0 ported the cross-framework POC's components to production; stage 1 brought the production scope and Fragiola UI parity; stage 2 the consensus set; stage 3 the dates and times; stage 4 the differentiators, from TagGroup to FileUpload ([`docs/handoff.md`](docs/handoff.md) §5). The survey is in [`docs/catalog.md`](docs/catalog.md) and the decisions in [`docs/decisions.md`](docs/decisions.md).

## :package: Packages ##

| Package | Description | Version |
| --- | --- | --- |
| [`@fragiola/primitives`](packages/primitives) | The framework-free DOM toolkit: overlays, layers, focus, scroll lock, positioning, collections, dates and more, one entry per mechanism. | <img src="https://img.shields.io/npm/v/@fragiola/primitives?color=cb3837" alt="@fragiola/primitives version"/> |
| [`@fragiola/primitives-react`](packages/react) | The React primitives, one entry per component. | <img src="https://img.shields.io/npm/v/@fragiola/primitives-react?color=cb3837" alt="@fragiola/primitives-react version"/> |
| [`@fragiola/primitives-vue`](packages/vue) | The Vue primitives, one entry per component. | <img src="https://img.shields.io/npm/v/@fragiola/primitives-vue?color=cb3837" alt="@fragiola/primitives-vue version"/> |
| [`@fragiola/primitives-angular`](packages/angular) | The Angular standalone directives, one secondary entry point per component. | <img src="https://img.shields.io/npm/v/@fragiola/primitives-angular?color=cb3837" alt="@fragiola/primitives-angular version"/> |

## :inbox_tray: Installation ##

An app installs one package, the one for its framework: it brings the DOM toolkit with it, at the exact same version.

```bash
# React
$ pnpm add @fragiola/primitives-react

# Vue
$ pnpm add @fragiola/primitives-vue

# Angular
$ pnpm add @fragiola/primitives-angular
```

Each component is imported from its own entry (`@fragiola/primitives-react/dialog`, `@fragiola/primitives-vue/tabs`, `@fragiola/primitives-angular/dialog`).

* Peer dependencies: `react` and `react-dom` ^19, `vue` ^3.5, or `@angular/core` ^22 (zoneless);
* Every package is ESM only, with no CSS to import.

## :wrench: Usage ##

A dialog is a Root that holds its state, a Trigger, a Portal, and the Backdrop and Popup it moves to the end of `body`. Focus, Escape, the backdrop and the inert page are handled; every class name is yours.

```tsx
import { Dialog } from "@fragiola/primitives-react/dialog";

export function EditProfile() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="h-9 px-3 rounded-md border">Edit profile</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 bg-black/40 transition-opacity data-starting-style:opacity-0 data-ending-style:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 start-1/2 -translate-1/2 w-96 p-6 rounded-xl bg-white">
          <Dialog.Title className="text-lg font-semibold">Edit profile</Dialog.Title>
          <Dialog.Description className="opacity-85">Change how others see you.</Dialog.Description>
          <label>
            Name
            <input defaultValue="Ada Lovelace" />
          </label>
          <Dialog.Close className="h-9 px-3 rounded-md border">Save</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
```

The same dialog in Vue and Angular, the guides and the API of every component are in the [documentation](https://fragiola.com/primitives/docs/getting-started/introduction). Every example runs live on [fragiola.com](https://fragiola.com/primitives/examples).

## :hammer_and_wrench: Development ##

Requires [Node](https://nodejs.org) 24 or newer and [pnpm](https://pnpm.io) 12.

```bash
# Clone this project
$ git clone https://github.com/fragiola/primitives

# Access
$ cd primitives

# Install dependencies
$ pnpm install

# Every fixture's dev server
$ pnpm dev

# The site's embeds on http://localhost:5191
$ pnpm site:dev

# Lint, format and the source layout
$ pnpm check
$ pnpm typecheck

# Unit and component tests
$ pnpm test

# Build every package (with the type declaration and bundle checks)
$ pnpm build

# The packed packages: publint and attw
$ pnpm check:package

# The conformance suite, every framework
$ pnpm conformance
```

Releasing is a merge: see [`docs/releasing.md`](docs/releasing.md). Contributors and agents: read [AGENTS.md](AGENTS.md) first.

## :memo: License ##

This project is licensed under the MIT License. For more details, please refer to the [LICENSE](LICENSE) file.


Made with :heart: by <a href="https://github.com/fragiola" target="_blank">Fragiola</a>

&#xa0;

<a href="#top">Back to top</a>
